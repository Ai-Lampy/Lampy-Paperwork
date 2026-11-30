import Core from '../js/patch-sharing-core.js';
const PREFIX='/paperwork/account-api/shares',MAX_BYTES=1024*1024;
class Failure extends Error{constructor(status,message){super(message);this.status=status}}
function fail(status,message){throw new Failure(status,message)}
const hash=async value=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))),x=>x.toString(16).padStart(2,'0')).join('');
function expiryTime(value){
 if(value===null)return null;
 if(!Number.isSafeInteger(value)||value<=Date.now()||value>253402300799000||value%1000!==0)fail(400,'Choose a future expiry date.');
 return value;
}
function checkViewerAccess(share,expiresAt){
 if(share.revoked)fail(410,'This sharing link has been revoked.');
 if(expiresAt!==null&&expiresAt<=Date.now())fail(410,'This sharing link has expired.');
}
// Only the owner credential can reproduce the additional viewer tokens.
const extraToken=(owner,id,slot,generation)=>hash('lampy-viewer-link:'+id+':'+slot+':'+owner+(generation?':'+generation:''));
async function ownerLinks(links,owner,id){
 const visible=[];
 for(const [index,link] of links.entries()){
  if(!link.hash)continue;
  const slot=index+1,item={slot,name:link.name||'',expiresAt:link.expiresAt,latestApproval:link.latestApproval||null};
  if(index||link.generation)item.token=await extraToken(owner,id,slot,link.generation);
  visible.push(item);
 }
 return visible;
}
function primaryMeta(link){
 return JSON.stringify({name:link.name||'',generation:link.generation,latestApproval:link.latestApproval});
}
function publishExpiry(value,existing){
 return value===existing?existing:expiryTime(value);
}
async function body(request){
 const reader=request.body?.getReader();if(!reader)fail(400,'Missing request.');let length=0,chunks=[];
 try{while(true){const {value,done}=await reader.read();if(done)break;length+=value.length;if(length>MAX_BYTES){await reader.cancel();fail(413,'The shared patch must be smaller than 1 MiB.')}chunks.push(value)}}finally{reader.releaseLock()}
 const bytes=new Uint8Array(length);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length}
 try{return JSON.parse(new TextDecoder().decode(bytes))}catch{fail(400,'Invalid JSON.')}
}
async function rate(db,key,limit,period=60000){
 const now=Math.floor(Date.now()/period);
 const result=await db.prepare('INSERT INTO patch_rate_limits(key,window,count) VALUES(?,?,1) ON CONFLICT(key) DO UPDATE SET window=excluded.window,count=CASE WHEN window=excluded.window THEN count+1 ELSE 1 END RETURNING count').bind(key,now).first();
 if(result.count>limit)fail(429,'Too many requests. Try again shortly.');
}
function publicNote(row,authorHash){return {colourKey:row.author_hash?.slice(0,12),mine:!!authorHash&&row.author_hash===authorHash,revision:row.revision,seq:row.seq,scope:row.fixture_id===''?'patch':'fixture',parentSeq:row.parent_seq??null,authorType:row.author_type||'viewer',fixtureId:row.fixture_id,fixtureLabel:row.fixture_label,name:row.name,jobRole:row.job_role,body:row.body,version:row.version,createdAt:row.created_at}}
export default {async fetch(request,env){
 const headers={'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'};
 try{
  const origin=request.headers.get('Origin'),allowed=(env.ALLOWED_ORIGINS||'https://ailampy.com').split(',').map(x=>x.trim());
  if(origin&&!allowed.includes(origin))fail(403,'Origin not allowed.');
  if(origin){headers['Access-Control-Allow-Origin']=origin;headers.Vary='Origin'}
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{...headers,'Access-Control-Allow-Methods':'GET,POST,PUT,DELETE,OPTIONS','Access-Control-Allow-Headers':'Content-Type,X-Lampy-Owner,X-Lampy-Share,X-Lampy-Author'}});
  const url=new URL(request.url),prefix=env.SHARE_PREFIX||PREFIX;
  if(url.pathname==='/signed-out')return new Response(null,{status:303,headers:{...headers,Location:env.APP_URL||'https://ailampy.com/paperwork/'}});
  if(!url.pathname.startsWith(prefix+'/'))fail(410,'Sign-in and account services have been retired.');
  const parts=url.pathname.slice(prefix.length+1).split('/'),id=parts[0];if(!Core.ID.test(id)||parts.length>2)fail(404,'Shared patch not found.');
  const db=env.AUTH_DB;if(!db)fail(503,'Patch sharing is not configured.');
  const write=request.method!=='GET';if(write&&(!origin||!request.headers.get('Content-Type')?.startsWith('application/json')))fail(403,'Use the Lampy Paperwork sharing controls.');
  const owner=request.headers.get('X-Lampy-Owner'),viewer=request.headers.get('X-Lampy-Share');
  if((owner&&!Core.TOKEN.test(owner))||(viewer&&!Core.TOKEN.test(viewer)))fail(403,'Invalid sharing link.');
  const credential=owner||viewer;if(!credential)fail(403,'A sharing link is required.');
  const digest=await hash(credential),now=Date.now();
  let share=await db.prepare('SELECT * FROM patch_shares WHERE id=?').bind(id).first();
  if(request.method==='POST'&&parts.length===1&&!share){
   if(!owner)fail(403,'Open the project in its owner browser.');const input=await body(request);
   if(!Core.TOKEN.test(input.viewerToken)||input.viewerToken===owner)fail(400,'Invalid viewer token.');
   const expiresAt=expiryTime(input.expiresAt??null),snapshot=Core.snapshot(input.snapshot),encoded=JSON.stringify(snapshot);if(new TextEncoder().encode(encoded).length>800000)fail(413,'This patch is too large to share.');
   // Bound anonymous use on the free plan. IP values are hashed and never stored raw.
   await rate(db,'create-global',100,3600000);
   await db.prepare("DELETE FROM patch_rate_limits WHERE key LIKE 'create:%' AND window<?").bind(Math.floor(now/3600000)-1).run();
   await rate(db,'create:'+await hash(request.headers.get('CF-Connecting-IP')||'local'),10,3600000);
   const created=await db.prepare('INSERT OR IGNORE INTO patch_shares(id,owner_hash,viewer_hash,snapshot,created_at,updated_at,expires_at) SELECT ?,?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM patch_shares)<200').bind(id,digest,await hash(input.viewerToken),encoded,now,now,expiresAt).run();
   if(!created.meta.changes){share=await db.prepare('SELECT * FROM patch_shares WHERE id=?').bind(id).first();if(!share||share.owner_hash!==digest)fail(409,'Sharing capacity reached or link identity already exists.')}else share=await db.prepare('SELECT * FROM patch_shares WHERE id=?').bind(id).first();
  }
  if(!share)fail(404,'Shared patch not found.');
  const links=[{...JSON.parse(share.primary_link_meta),hash:share.viewer_hash,expiresAt:share.expires_at},...JSON.parse(share.extra_links)];
  const slot=owner?1:links.findIndex(link=>link.hash===digest)+1;
  if(owner?digest!==share.owner_hash:!slot)fail(404,'Shared patch not found.');
  const link=links[slot-1],pending=JSON.parse(share.extension_requests);
  if(!owner)checkViewerAccess(share,link.expiresAt);
  async function saveLinks(){
   const result=await db.prepare('UPDATE patch_shares SET viewer_hash=?,primary_link_meta=?,expires_at=?,extra_links=?,extension_requests=?,link_revision=link_revision+1 WHERE id=? AND link_revision=? AND revoked=0').bind(links[0].hash,primaryMeta(links[0]),links[0].expiresAt,JSON.stringify(links.slice(1)),JSON.stringify(pending),id,share.link_revision).run();
   if(!result.meta.changes)fail(409,'Link settings changed. Refresh and try again.');
  }
  const ok=data=>new Response(JSON.stringify(data),{headers});
  if(parts[1]==='extensions'&&request.method==='POST'){
   if(owner)fail(403,'Use a viewer link to request an extension.');
   const input=await body(request),requested=expiryTime(input.expiresAt);
   if(!link.expiresAt||!requested||requested<=link.expiresAt)fail(400,'Choose a date later than the current expiry.');
   if(pending[slot])return ok({pending:true});
   const name=typeof input.name==='string'?input.name.trim():'',role=typeof input.role==='string'?input.role.trim():'';
   if(!name||!role||name.length>120||role.length>120)fail(400,'Enter your name and job role.');
   await rate(db,'extensions:'+id,12);
   pending[slot]={id:crypto.randomUUID(),slot,name,role,expiresAt:requested};
   checkViewerAccess(share,link.expiresAt);await saveLinks();return ok({pending:true});
  }
  const authorKey=request.headers.get('X-Lampy-Author');
  if(authorKey&&!Core.TOKEN.test(authorKey))fail(403,'Invalid note author credential.');
  const authorHash=!owner&&authorKey?await hash(id+':'+authorKey):null;
  if(request.method==='GET'&&parts.length===1||request.method==='POST'&&parts.length===1&&owner){
   const reset=url.searchParams.has('epoch')&&Number(url.searchParams.get('epoch'))!==share.note_epoch;
   const after=reset?0:Math.max(0,Number(url.searchParams.get('after'))||0);
   const notes=await db.prepare('SELECT * FROM patch_notes WHERE share_id=? AND deleted=0 AND seq>? ORDER BY seq LIMIT 251').bind(id,after).all();
   if(!owner)checkViewerAccess(share,link.expiresAt);
   return new Response(JSON.stringify({id,expiresAt:link.expiresAt,...(owner?{links:await ownerLinks(links,owner,id),linkRevision:share.link_revision,extensions:Object.values(pending)}:{extensionPending:!!pending[slot]}),serverNow:Date.now(),noteEpoch:share.note_epoch,reset,version:share.version,revoked:!!share.revoked,readSeq:owner?share.read_seq:undefined,...(url.searchParams.get('snapshotVersion')===String(share.version)?{}:{snapshot:JSON.parse(share.snapshot)}),more:notes.results.length>250,notes:notes.results.slice(0,250).map(row=>publicNote(row,authorHash))}),{headers});
  }
  if(request.method==='POST'&&parts[1]==='notes'){
   const input=Core.note(await body(request));
   if(owner&&!input.parentSeq)fail(403,'Use the viewer link to add notes.');
   if(share.revoked)fail(410,'This sharing link has been revoked.');
   const authorType=owner?'owner':'viewer';
   const prior=await db.prepare('SELECT * FROM patch_notes WHERE share_id=? AND request_id=?').bind(id,input.requestId).first();
   if(prior){if(prior.deleted||prior.author_hash!==authorHash)fail(409,'This note request has already been used.');if(prior.fixture_id!==input.fixtureId||(prior.parent_seq??null)!==(input.parentSeq??null)||(prior.author_type||'viewer')!==authorType||prior.body!==input.body||prior.name!==input.name||prior.job_role!==input.jobRole||prior.version!==input.version)fail(409,'This note request has already been used.');return new Response(JSON.stringify(publicNote(prior,authorHash)),{headers})}
   if(input.version!==share.version)fail(409,'The owner published a new patch. Refresh before sending your note.');
   const parent=input.parentSeq?await db.prepare('SELECT * FROM patch_notes WHERE share_id=? AND seq=?').bind(id,input.parentSeq).first():null;
   if(input.parentSeq&&(!parent||parent.deleted||parent.fixture_id!==input.fixtureId))fail(400,'Choose an existing comment in this thread.');
   const fixture=input.scope==='patch'?null:JSON.parse(share.snapshot).fixtures.find(row=>row.id===input.fixtureId);if(!parent&&input.scope!=='patch'&&!fixture)fail(400,'Fixture is not in this shared patch.');
   const label=parent?.fixture_label||(input.scope==='patch'?'General patch note':fixture.fixId+' · '+fixture.fixture);
   await rate(db,'notes:'+id,30);
   const result=await db.prepare('INSERT OR IGNORE INTO patch_notes(share_id,request_id,fixture_id,fixture_label,name,job_role,body,version,created_at,parent_seq,author_type,author_hash) SELECT ?,?,?,?,?,?,?,?,?,?,?,? WHERE (? IS NULL OR EXISTS(SELECT 1 FROM patch_notes WHERE share_id=? AND seq=? AND deleted=0)) AND EXISTS(SELECT 1 FROM patch_shares WHERE id=? AND version=? AND revoked=0 AND (?=1 OR (link_revision=? AND (? IS NULL OR ?>unixepoch()*1000)))) AND (SELECT COUNT(*) FROM patch_notes WHERE share_id=?)<10000 AND (SELECT COUNT(*) FROM patch_notes)<50000').bind(id,input.requestId,input.fixtureId,label,input.name,input.jobRole,input.body,input.version,now,input.parentSeq??null,authorType,authorHash,input.parentSeq??null,id,input.parentSeq??null,id,input.version,owner?1:0,share.link_revision,link.expiresAt,link.expiresAt,id).run();
   if(!result.meta.changes)fail(409,'Patch changed or the note limit was reached. Refresh and try again.');
   const saved=await db.prepare('SELECT * FROM patch_notes WHERE share_id=? AND request_id=?').bind(id,input.requestId).first();return new Response(JSON.stringify(publicNote(saved,authorHash)),{status:201,headers});
  }
  if(parts[1]==='notes'&&['PUT','DELETE'].includes(request.method)){
   const input=await body(request),remove=request.method==='DELETE';
   if(!Number.isSafeInteger(input.seq)||!Number.isSafeInteger(input.revision))fail(400,'Choose a saved note.');
   const row=await db.prepare('SELECT * FROM patch_notes WHERE share_id=? AND seq=?').bind(id,input.seq).first();
   if(!row||row.deleted)fail(404,'Note has been removed.');
   if(!(owner&&remove)&&!(authorHash&&authorHash===row.author_hash))fail(403,'You can only change your own notes.');
   const text=remove?'':input.body;
   if(typeof text!=='string'||(!remove&&!text.trim())||text.length>2000)fail(400,'Enter a note of up to 2,000 characters.');
   await rate(db,'notes:'+id,30);
   const result=await db.prepare('UPDATE patch_notes SET body=?,deleted=?,revision=revision+1 WHERE share_id=? AND seq=? AND revision=? AND deleted=0 AND EXISTS(SELECT 1 FROM patch_shares WHERE id=? AND (?=1 OR (revoked=0 AND link_revision=? AND (? IS NULL OR ?>unixepoch()*1000))))').bind(text.trim(),remove?1:0,id,input.seq,input.revision,id,owner?1:0,share.link_revision,link.expiresAt,link.expiresAt).run();
   if(!result.meta.changes)fail(409,'This note changed. Refresh before trying again.');
   return new Response(JSON.stringify({ok:true}),{headers});
  }
  if(!owner)fail(403,'Only the project owner can manage this patch.');
  const input=await body(request);
  if(request.method==='POST'&&parts[1]==='links'){
   if(share.revoked)fail(410,'This share was revoked.');
   const next=input.slot;
   if(!Number.isInteger(next)||next<1||next>3)fail(400,'Choose a viewer link slot from 1 to 3.');
   const adding=!links[next-1]?.hash;
   if(adding){
    const free=links.findIndex(entry=>!entry.hash);
    if(next!==(free<0?links.length+1:free+1)||input.linkRevision!==share.link_revision)fail(409,'Link settings changed. Reopen sharing.');
    const generation=crypto.randomUUID();
    links[next-1]={generation,hash:await hash(await extraToken(owner,id,next,generation)),expiresAt:null};
    await saveLinks();
   }else if(input.linkRevision!==share.link_revision-1)fail(409,'Link settings changed. Reopen sharing.');
   return ok({links:await ownerLinks(links,owner,id),linkRevision:share.link_revision+Number(adding)});
  }else if(request.method==='DELETE'&&parts[1]==='links'){
   const index=input.slot-1;
   if(!Number.isInteger(input.slot)||index<0||index>=links.length||!links[index].hash||input.linkRevision!==share.link_revision)fail(409,'Link settings changed. Reopen sharing.');
   links[index]={hash:'',expiresAt:null};delete pending[input.slot];await saveLinks();
   return ok({linkRevision:share.link_revision+1});
  }else if(request.method==='PUT'&&parts[1]==='extensions'){
   if(!Number.isInteger(input.slot)||input.slot<1||input.slot>links.length||typeof input.requestId!=='string')fail(400,'Choose a pending request.');
   const item=pending[input.slot];
   if(!item||item.id!==input.requestId||!['approve','decline'].includes(input.decision))fail(409,'This request is no longer pending.');
   if(input.decision==='approve'){
    const granted=links[item.slot-1];granted.expiresAt=expiryTime(item.expiresAt);
    granted.latestApproval={approvedAt:Date.now(),expiresAt:granted.expiresAt};
   }
   delete pending[item.slot];await saveLinks();
  }else if(request.method==='PUT'&&parts[1]==='expiry'){
   const expiresAt=expiryTime(input.expiresAt);
   if(!link.hash)fail(404,'Viewer link was deleted.');
   if((input.previousExpiresAt??null)!==link.expiresAt)fail(409,'Link settings changed. Reopen sharing to see the current expiry.');
   link.expiresAt=expiresAt;if(pending[1]&&(expiresAt===null||expiresAt>=pending[1].expiresAt))delete pending[1];await saveLinks();
  }else if(request.method==='PUT'&&parts[1]==='snapshot'){
   if(share.revoked)fail(410,'Create a new share after revoking a link.');
   const snapshot=JSON.stringify(Core.snapshot(input.snapshot));if(new TextEncoder().encode(snapshot).length>800000)fail(413,'This patch is too large to share.');
   if(input.expiries!==undefined){
    const active=links.filter(entry=>entry.hash);
    if(input.names!==undefined&&(!Array.isArray(input.names)||input.names.length!==active.length||input.names.some(name=>typeof name!=='string'||name.length>100)))fail(400,'Use up to 100 characters for each link name.');
    if(input.linkRevision!==share.link_revision||!Array.isArray(input.expiries)||input.expiries.length!==active.length)fail(409,'Link settings changed. Reopen sharing before publishing.');
    active.forEach((entry,i)=>{
     const slot=links.indexOf(entry)+1;
     if(input.names)entry.name=input.names[i].trim();
     entry.expiresAt=publishExpiry(input.expiries[i],entry.expiresAt);
     if(pending[slot]&&(entry.expiresAt===null||entry.expiresAt>=pending[slot].expiresAt))delete pending[slot];
    });
   }
   const result=await db.prepare('UPDATE patch_shares SET snapshot=?,version=version+1,primary_link_meta=?,expires_at=?,extra_links=?,extension_requests=?,link_revision=link_revision+1,updated_at=? WHERE id=? AND version=? AND link_revision=? AND revoked=0').bind(snapshot,primaryMeta(links[0]),links[0].expiresAt,JSON.stringify(links.slice(1)),JSON.stringify(pending),now,id,Number(input.version)||0,share.link_revision).run();
   if(!result.meta.changes)fail(409,'Another owner window changed this patch. Refresh and try again.');
  }else if(request.method==='POST'&&parts[1]==='revoke')await db.prepare('UPDATE patch_shares SET revoked=1,updated_at=? WHERE id=?').bind(now,id).run();
  else if(request.method==='POST'&&parts[1]==='read')await db.prepare('UPDATE patch_shares SET read_seq=MAX(read_seq,MIN(?,COALESCE((SELECT MAX(seq) FROM patch_notes WHERE share_id=?),0))) WHERE id=?').bind(Math.max(0,Number(input.seq)||0),id,id).run();
  else fail(404,'Sharing action not found.');
  return new Response(JSON.stringify({ok:true}),{headers});
 }catch(error){return new Response(JSON.stringify({error:error instanceof Failure?error.message:error instanceof TypeError?'Invalid sharing request.':'Patch sharing is unavailable. Try again shortly.'}),{status:error.status|| (error.message?.startsWith('Share ')||error.message?.startsWith('Each shared')||error.message?.startsWith('Enter your')?400:503),headers})}
}};
