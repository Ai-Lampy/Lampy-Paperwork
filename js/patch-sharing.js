(function(root){
 'use strict';
 const core=root.LampyShareCore,match=location.hash.match(/^#patch-view=([a-zA-Z0-9_-]{1,100})\.([a-f0-9]{64})$/),isViewer=location.hash.startsWith('#patch-view=');
 const API=new URL('./js/patch-sharing-config.json',location.href),KEY='lampy-patch-share-owners-v1';
 let bridge,base,projectKey='',connection=null,state=null,polling=false,loadedVersion=0,notes=[],viewerError='',viewerPending=false,header,status,viewerName='',viewerRole='';
 const collapsedNotes=new Set();
 let expiryTimer=null,viewerDeadline=null,viewerExpiry=null,extensionPending=false,approvalDialog=null;
 let patchUpdateNotice,updateMessage,inlineEditor=null,viewerRead=null,pendingRelease='',resume=null;
 const releaseManifest=new URL('./js/app-version.json',location.href).href;
 const resumeKey=match?'lampy-patch-view-resume:'+match[1]:null;
 const drafts=new Map(),replyDrafts=new Map();let summaryPane=null,summaryKind='',generalDock=null,generalPopup=null,generalAnchor=null,generalDraft=null;
 const viewer=isViewer&&match?{id:match[1],token:match[2]}:null;
 let registry={};try{const saved=JSON.parse(localStorage.getItem(KEY)||'{}');if(saved&&typeof saved==='object'&&!Array.isArray(saved))registry=saved}catch{}
 const el=(tag,text='',className='')=>{const node=document.createElement(tag);node.textContent=text;if(className)node.className=className;return node};
 function button(label,run,className='btn'){const node=el('button',label,className);node.type='button';node.onclick=async()=>{node.disabled=true;try{await run()}catch(error){showError(error.name==='TimeoutError'||error.name==='AbortError'?Error('The sharing service took too long to respond. Try again.'):error instanceof TypeError?Error('Could not reach the sharing service. Check your connection and try again.'):error)}finally{node.disabled=false}};return node}
 function showError(error){const hostDialog=document.querySelector('dialog.shareDialog[open]'),container=hostDialog||status||dialog('Patch sharing');let host=container.querySelector('.shareError');if(!host){host=el('p','','shareError');container.append(host)}host.textContent=error.message||String(error);host.setAttribute('role','alert')}
 function saveRegistry(){localStorage.setItem(KEY,JSON.stringify(registry))}
 function useProject(key){if(isViewer)return;if(key!==projectKey){approvalDialog?.close();closeInlineEditor();collapsedNotes.clear();closeSummary();replyDrafts.clear()}projectKey=core.ID.test(key||'')?key:crypto.randomUUID();connection=registry[projectKey]||null;state=null;notes=[];if(bridge)refresh().catch(()=>{})}
 function viewerLink(connection,token=connection.viewer){const url=new URL(location.href);url.search='';url.hash='patch-view='+connection.id+'.'+token;return url.href}
 let authorKey;
 function viewerAuthorKey(){
  if(authorKey)return authorKey;
  const key='lampy-share-author:'+viewer.id;
  try{
   const saved=localStorage.getItem(key);if(core.TOKEN.test(saved))return authorKey=saved;
   authorKey=core.token();localStorage.setItem(key,authorKey);
  }catch{authorKey||=core.token()}
  return authorKey;
 }
 const expiredLinkMessage='This link has expired, please contact the project owner for an extension or new link';
 const removedLinkMessage='This link no longer exists, please contact the project owner to receive a new link to the Fixture Patch';
 const serviceUpdateMessage='Patch sharing is unavailable because the server still requires account sign-in. The Cloudflare sharing Worker needs updating. You do not need to sign in.';
 async function request(connection,action='',method='GET',data){
  if(!base){const response=await fetch(API,{cache:'no-store',signal:AbortSignal.timeout(20000)});if(!response.ok)throw Error('Could not load patch sharing configuration.');const config=await response.json();base=new URL(config.apiURL);if(base.protocol!=='https:'&&!['127.0.0.1','localhost'].includes(base.hostname))throw Error('Patch sharing requires HTTPS.')}
  const token=connection.owner||connection.token;if(!core.TOKEN.test(token))throw Error('Invalid sharing link.');
  const response=await fetch(new URL(connection.id+(action.startsWith('?')?action:action?'/'+action:''),base),{method,credentials:'omit',cache:'no-store',headers:{[connection.owner?'X-Lampy-Owner':'X-Lampy-Share']:token,...(isViewer?{'X-Lampy-Author':viewerAuthorKey()}:{}),...(data?{'Content-Type':'application/json'}:{})},body:data?JSON.stringify(data):undefined,signal:AbortSignal.timeout(20000)});
  if(response.status===401||response.redirected){const error=Error(serviceUpdateMessage);error.status=response.status;throw error}
  let value;try{value=await response.json()}catch{throw Error('The sharing service returned an unexpected response. Check the Cloudflare Worker and API-path configuration.')}
  if(!response.ok){
   let message=value.error||'Patch sharing failed.';
   if(isViewer){
    if(response.status===410&&message==='This sharing link has expired.')message=expiredLinkMessage;
    else if((response.status===410&&message==='This sharing link has been revoked.')||(response.status===404&&(method==='GET'||message==='Shared patch not found.')))message=removedLinkMessage;
    if(method!=='GET'&&(message===expiredLinkMessage||message===removedLinkMessage))closeViewerAccess(message);
   }
   const error=Error(message);error.status=response.status;throw error;
  }
  return value;
 }
 async function readState(target,previous=[]){
  let cached=state?.id===target.id&&state.snapshot?state:null;
  let merged=null,after=previous.reduce((max,n)=>Math.max(max,n.seq),0),epoch=state?.noteEpoch;
  for(let page=0;page<41;page++){
   const query=new URLSearchParams({after:String(after)});
   if(epoch!=null)query.set('epoch',String(epoch));
   if(cached)query.set('snapshotVersion',String(cached.version));
   const result=await request(target,'?'+query);
   if(result.snapshot)cached=result;
   else if(cached?.version===result.version)result.snapshot=cached.snapshot;
   else if(isViewer)throw Error('Published patch snapshot is unavailable.');
   if(result.reset){merged=new Map();after=0}
   epoch=result.noteEpoch;
   if(result.notes.length){
    merged||=new Map(previous.map(note=>[note.seq,note]));
    for(const note of result.notes){merged.set(note.seq,note);after=Math.max(after,note.seq)}
   }
   if(!result.more)return {...result,notes:merged?[...merged.values()].sort((a,b)=>a.seq-b.seq):previous};
  }
  throw Error('Too many notes to load. Please try again.');
 }
 function noteCard(note,withReplies=true){
  const card=el('div','','shareNote'+(note.parentSeq?' shareNoteReply':''));
  card.dataset.noteSeq=String(note.seq);
  card.style.background=core.colour(note.colourKey||note.name.trim().toLowerCase());
  const header=el('strong',note.name+' · '+note.jobRole);
  const date=noteDate(note);
  if(date)header.append(el('time',' · '+date,'shareNoteDate'));
  const controls=el('div','','shareNoteControls');
  const toggle=button('Hide',()=>{
   if(collapsedNotes.has(note.seq))collapsedNotes.delete(note.seq);
   else collapsedNotes.add(note.seq);
   document.querySelectorAll('.shareNote[data-note-seq="'+note.seq+'"]').forEach(node=>setNoteCollapsed(node,collapsedNotes.has(note.seq)));
   bridge?.resizePatch?.();
  },'shareCollapseButton');
  if(!state?.revoked&&(isViewer||connection?.owner)){
   const reply=button('Reply',()=>openInlineEditor(card,note,'reply'),'shareReplyButton');
   reply.setAttribute('aria-label','Reply to note from '+note.name);
   controls.append(reply);
  }
  if(isViewer&&note.mine)controls.append(button('Edit',()=>openInlineEditor(card,note,'edit'),'shareEditButton'));
  if(connection?.owner||isViewer&&note.mine)controls.append(button('Delete',async()=>{
   if(connection?.owner||confirm('Delete this note? Its replies will stay in the thread.'))await mutateNote(note,'DELETE');
  },'shareDeleteButton'));
  controls.append(toggle);
  card.append(header,el('span',note.body,'shareNoteBody'),controls);
  setNoteCollapsed(card,collapsedNotes.has(note.seq));
  if(withReplies){
   const parents=new Map([[note.seq,card]]),threads=new Map();
   for(const item of notes){
    const parent=parents.get(item.parentSeq);if(!parent)continue;
    let thread=threads.get(item.parentSeq);
    if(!thread){thread=el('div','','shareReplies');parent.append(thread);threads.set(item.parentSeq,thread)}
    const child=noteCard(item,false);thread.append(child);parents.set(item.seq,child);
   }
  }
  return card;
 }
 async function mutateNote(note,method,body){
  const target=isViewer?viewer:connection;
  try{await request(target,'notes',method,{seq:note.seq,revision:note.revision,body})}
  finally{
   while(polling)await new Promise(resolve=>setTimeout(resolve,25));
   if(target===(isViewer?viewer:connection))await refresh();
  }
 }
 function closeInlineEditor(){
  if(!inlineEditor)return;
  inlineEditor.host.remove();inlineEditor=null;
 }
 function openInlineEditor(card,note,action){
  const current=inlineEditor;
  if(current?.host.parentElement===card&&current.action===action){current.host.querySelector('textarea')?.focus();return}
  if(current?.host.querySelector('[aria-busy="true"]'))return;
  closeInlineEditor();closeGeneralNote();
  const host=el('div','','shareInlineEditor');host.dataset.action=action;
  const editor={host,seq:note.seq,action,pane:card.closest('.shareSummaryPane')};
  inlineEditor=editor;
  const close=()=>{if(inlineEditor===editor){closeInlineEditor();decorate()}};
  const cancel=button('Cancel',()=>{if(host.querySelector('[aria-busy="true"]'))return;if(action==='reply')replyDrafts.delete(note.seq);close()},'shareInlineCancel');
  host.onclick=event=>event.stopPropagation();
  host.onkeydown=event=>{event.stopPropagation();if(event.key==='Escape'){event.preventDefault();cancel.click()}};
  card.append(host);
  if(action==='reply'){
   noteComposer(host,{parent:note,done:close});host.querySelector('form').append(cancel);return;
  }
  const form=el('form'),field=el('textarea','','shareComposeText'),message=el('p','','shareError'),save=el('button','Save','btn primary');
  field.setAttribute('aria-label','Note text');field.value=note.body;field.required=true;field.rows=3;field.maxLength=2000;
  message.setAttribute('role','status');save.type='submit';
  form.onsubmit=async event=>{
   event.preventDefault();if(save.disabled)return;
   if(!field.value.trim()){message.textContent='Enter a note before saving.';field.focus();return}
   field.readOnly=true;save.disabled=cancel.disabled=true;form.setAttribute('aria-busy','true');
   try{await mutateNote(note,'PUT',field.value);close()}
   catch(error){message.textContent=error.message}
   finally{field.readOnly=false;save.disabled=cancel.disabled=false;form.removeAttribute('aria-busy')}
  };
  field.onkeydown=event=>{if(event.key==='Enter'&&(event.ctrlKey||event.metaKey)&&!event.isComposing){event.preventDefault();form.requestSubmit()}};
  form.append(field,message,save,cancel);host.append(form);field.focus();
 }
 function restoreInlineEditor(){
  if(!inlineEditor||inlineEditor.host.isConnected)return;
  const {host,seq,pane}=inlineEditor;
  const scope=pane||document.querySelector('.fixturePatchView');
  scope?.querySelector('.shareNote[data-note-seq="'+seq+'"]')?.append(host);
 }
 function noteDate(note){
  if(!note.createdAt)return '';
  const date=new Date(note.createdAt);
  return Number.isFinite(date.getTime())?date.toLocaleDateString('en-GB',{day:'2-digit',month:'2-digit',year:'2-digit'}):'';
 }
 function setNoteCollapsed(card,collapsed){
  card.dataset.collapsed=String(collapsed);
  const toggle=card.querySelector('.shareCollapseButton');
  toggle.textContent=collapsed?'Show':'Hide';
  toggle.setAttribute('aria-expanded',String(!collapsed));
 }
 function noteHeading(note){return [note.name,note.jobRole,noteDate(note)].filter(Boolean).join(' · ')}
 function pdfNoteCards(items){
  if(!items.length)return '';
  const host=el('div','','shareNotes'),cards=new Map();
  for(const note of items){
   const card=el('div','','shareNote'+(note.parentSeq?' shareNoteReply':''));
   card.style.background=core.colour(note.colourKey||note.name.trim().toLowerCase());
   card.append(el('strong',noteHeading(note)),el('span',note.body,'shareNoteBody'));
   cards.set(note.seq,card);
   const parent=cards.get(note.parentSeq);
   if(!parent){host.append(card);continue}
   let thread=parent.querySelector('.shareReplies');
   if(!thread){thread=el('div','','shareReplies');parent.append(thread)}
   thread.append(card);
  }
  return host.outerHTML;
 }
 function notesFor(id){return notes.filter(note=>note.fixtureId===id&&!note.parentSeq)}
 function noteText(id){return notes.filter(note=>note.fixtureId===id).map(note=>(note.parentSeq?'Reply — ':'')+note.name+' ('+note.jobRole+(noteDate(note)?' · '+noteDate(note):'')+'): '+note.body).join('\n')}
 function noteMarkup(id){const host=el('div');notesFor(id).forEach(note=>host.append(noteCard(note)));return host.innerHTML}
 function generalNotes(){return notes.filter(note=>(note.scope==='patch'||note.fixtureId==='')&&!note.parentSeq)}
 function renderGeneralNotes(scope=document){if(summaryKind==='ownerNotes'&&!summaryPane?.querySelector('.shareInlineEditor'))openSummary('ownerNotes');const patch=scope.querySelector?.('.fixturePatchView');if(!patch)return;const items=generalNotes();
  if(isViewer){
   const toolbar=patch.querySelector('.fixturePatchToolbarLeft');
   const existing=toolbar?.querySelector('.shareNotesPaneButton');
   if(items.length&&!existing)toolbar?.append(button('Notes',()=>openSummary('notes'),'btn shareNotesPaneButton'));
   if(!items.length)existing?.remove();
   if(summaryKind==='notes'&&summaryPane&&!summaryPane.querySelector('.shareInlineEditor'))openSummary('notes');
   return;
  }
  let section=patch.querySelector('.shareGeneralNotes');if(!items.length){section?.remove();return}if(!section){section=el('section','','shareGeneralNotes');patch.append(section)}if(section.querySelector('.shareInlineEditor'))return;section.replaceChildren(el('h2','General patch notes'));items.forEach(note=>section.append(noteCard(note)))}
 function allDrafts(){return [...drafts.values(),...replyDrafts.values(),generalDraft].filter(Boolean)}
 function newNoteDraft(){return {body:'',requestId:crypto.randomUUID(),version:isViewer?loadedVersion:state?.version,error:'',sending:false,payload:null}}
 function noteIdentity(){if(isViewer)return {name:viewerName,role:viewerRole};try{const saved=JSON.parse(sessionStorage.getItem('lampy-share-identity:'+connection?.id)||'null');if(saved)return saved}catch{}return bridge.ownerIdentity?.()||{name:'',role:''}}
 function noteComposer(host,{parent=null,done}){
  const draft=parent?(replyDrafts.get(parent.seq)||newNoteDraft()):(generalDraft||newNoteDraft());if(parent)replyDrafts.set(parent.seq,draft);else generalDraft=draft;
  if(!draft.body.trim()&&!draft.sending){draft.version=isViewer?loadedVersion:state?.version;draft.payload=null}
  const identity=noteIdentity(),form=el('form'),fields={},identityRow=el('div','','shareIdentity'),field=el('textarea','','shareComposeText'),message=el('p','','shareError'),submit=el('button',parent?'Post reply':'Post note','btn primary');
  if(!identity.name?.trim()||!identity.role?.trim())for(const [key,label] of [['name','Name'],['role','Job Role']]){const wrapper=el('label',label),input=el('input');input.name=key;input.required=true;input.maxLength=120;input.value=identity[key]||'';wrapper.append(input);identityRow.append(wrapper);fields[key]=input}
  field.rows=4;field.maxLength=2000;field.required=true;field.value=draft.body;field.setAttribute('aria-label',parent?'Reply':'General patch note');field.placeholder=parent?'Write your reply…':'Add a general patch note…';submit.type='submit';message.setAttribute('role','status');
  const sync=()=>{form.setAttribute('aria-busy',String(draft.sending));field.readOnly=draft.sending;submit.disabled=draft.sending;message.textContent=draft.sending?'Sending…':draft.error;message.hidden=!message.textContent};draft.sync=sync;
  field.oninput=()=>{draft.body=field.value;draft.error='';sync()};field.onkeydown=event=>{if(event.key==='Enter'&&(event.ctrlKey||event.metaKey)&&!event.isComposing){event.preventDefault();form.requestSubmit()}};
  form.onsubmit=async event=>{event.preventDefault();if(draft.sending)return;draft.body=field.value;const target=isViewer?viewer:connection,name=(fields.name?.value||identity.name||'').trim(),role=(fields.role?.value||identity.role||'').trim();
   try{const payload=core.note({requestId:draft.requestId,scope:parent?(parent.scope||'fixture'):'patch',fixtureId:parent?.fixtureId||'',parentSeq:parent?.seq,name,jobRole:role,body:draft.body,version:draft.version});
    if(draft.payload&&JSON.stringify({...payload,requestId:''})!==JSON.stringify({...draft.payload,requestId:''})){draft.requestId=crypto.randomUUID();payload.requestId=draft.requestId}draft.payload=payload;draft.sending=true;sync();
    const saved=await request(target,'notes','POST',payload);if(target!==(isViewer?viewer:connection))return;if(!notes.some(note=>note.seq===saved.seq))notes.push(saved);try{sessionStorage.setItem('lampy-share-identity:'+(isViewer?viewer.id:connection.id),JSON.stringify({name,role}))}catch{}if(isViewer){viewerName=name;viewerRole=role}draft.body='';draft.error='';draft.payload=null;draft.requestId=crypto.randomUUID();draft.version=isViewer?loadedVersion:state?.version;decorate(document);updateViewerStatus();done();
   }catch(error){if(target!==(isViewer?viewer:connection))return;draft.error=error.message+' Your text is kept here.';if(error.status===409){await refresh().catch(()=>{});if(!isViewer){draft.version=state?.version;draft.requestId=crypto.randomUUID();draft.payload=null}}}finally{draft.sending=false;sync()}
  };
  form.append(identityRow,field,message,submit);host.append(form);sync();(fields.name||field).focus();return field;
 }
 function closeGeneralNote(){generalPopup?.remove();generalPopup=null;generalDock?.querySelector('button')?.setAttribute('aria-expanded','false')}
 function openGeneralNote(){
  if(!state)return;if(!viewerName.trim()||!viewerRole.trim()){guidance(openGeneralNote);return}if(generalPopup){closeGeneralNote();return}
  generalPopup=el('section','','shareGeneralNotePopup');generalPopup.setAttribute('role','dialog');generalPopup.setAttribute('aria-label','General patch note');const heading=el('div','','shareGeneralNoteHeading');heading.append(el('h2','General patch note'),button('×',closeGeneralNote,'close'));generalPopup.append(heading);
  generalDock.append(generalPopup);generalDock.querySelector('button')?.setAttribute('aria-expanded','true');noteComposer(generalPopup,{done:closeGeneralNote});generalPopup.onkeydown=event=>{if(event.key==='Escape'){event.stopPropagation();closeGeneralNote();generalDock.querySelector('button')?.focus()}};positionGeneralNote();
 }
 function positionGeneralNote(){
  const box=generalAnchor?.getBoundingClientRect?.();if(!generalDock||!box)return;const width=document.documentElement.clientWidth||window.innerWidth,height=window.innerHeight,top=Math.max(12,Math.min(box.top,height-54)),right=Math.max(12,width-box.right);generalDock.style.top=top+'px';generalDock.style.right=right+'px';
  if(generalPopup){const popupWidth=Math.min(380,width-24),buttonHeight=generalDock.getBoundingClientRect().height,popupTop=top+buttonHeight+8,above=height-popupTop<180&&top>height/2;generalPopup.style.width=popupWidth+'px';generalPopup.style.right=Math.min(right,Math.max(12,width-popupWidth-12))+'px';generalPopup.style.top=above?'auto':popupTop+'px';generalPopup.style.bottom=above?height-top+8+'px':'auto';generalPopup.style.maxHeight=Math.max(100,above?top-20:height-popupTop-12)+'px'}
 }
 function mountGeneralNote(anchor){generalAnchor=anchor;if(!generalDock){generalDock=el('div','','shareGeneralNoteDock');const add=button('+ Note',openGeneralNote,'btn primary shareGeneralNoteButton');add.setAttribute('aria-expanded','false');add.setAttribute('aria-haspopup','dialog');generalDock.append(add);document.body.append(generalDock)}generalDock.hidden=false;positionGeneralNote();window.requestAnimationFrame?.(positionGeneralNote)}
 function decorate(scope=document){
  if(inlineEditor&&!notes.some(note=>note.seq===inlineEditor.seq))closeInlineEditor();
  renderGeneralNotes(scope);
  scope.querySelectorAll('.fixturePatchView [data-patch-row]').forEach(row=>{
   const cell=row.querySelector('[data-patch-column="notes"]');if(!cell)return;
   const old=cell.querySelector('.shareNotes');if(old?.querySelector('.shareInlineEditor'))return;const list=el('div','','shareNotes');notesFor(row.dataset.patchRow).forEach(note=>list.append(noteCard(note)));
   if(old)old.replaceWith(list);else cell.append(list);
   if(isViewer){attachNoteEditor(cell,row.dataset.patchRow)}
  });
  restoreInlineEditor();bridge?.resizePatch?.();
  const nav=document.querySelector('[data-sheet-tab="fixturePatch"]');if(nav){nav.querySelector('.shareBadge')?.remove();nav.removeAttribute('aria-description');const count=notes.filter(note=>note.authorType!=='owner'&&note.seq>(state?.readSeq||0)).length;if(count){const badge=el('span',String(count),'shareBadge');badge.title=count+' unread viewer notes';nav.setAttribute('aria-description',badge.title);(nav.querySelector('.appNavigationIcon')||nav).append(badge)}}
 }
 function dialog(title,dismissOutside=false){document.querySelector('dialog.shareDialog')?.close();const d=el('dialog','','shareDialog');const heading=el('h2',title);d.append(heading);
  if(isViewer&&state&&title!=='Request an extension')heading.append(expiryBadge('dialog'));
  if(dismissOutside){
   d.setAttribute('closedby','any');
   if(!('closedBy' in d)){
    const outside=event=>{const box=d.getBoundingClientRect();return event.target===d&&(event.clientX<box.left||event.clientX>=box.right||event.clientY<box.top||event.clientY>=box.bottom)};
    let startedOutside=false;
    d.addEventListener('pointerdown',event=>{startedOutside=outside(event)});
    d.addEventListener('click',event=>{if(startedOutside&&outside(event))d.close();startedOutside=false});
   }
  }else d.append(button('Close',()=>d.close()));
  d.addEventListener('close',()=>d.remove());document.body.append(d);d.showModal();return d}
 function linkField(d,label,value,copyLabel,removeLink){
  const block=el('div','','shareLinkBlock'),heading=el('div','','shareLinkHeading'),input=el('input','','shareLink'),status=el('span','','shareCopyStatus');input.readOnly=true;input.value=value;input.onclick=()=>input.select();input.setAttribute('aria-label',label+' URL');heading.append(el('strong',label));if(removeLink)heading.append(removeLink);status.setAttribute('role','status');
  const copy=button(copyLabel,async()=>{status.textContent='';try{if(!navigator.clipboard?.writeText)throw Error('Clipboard unavailable');await navigator.clipboard.writeText(value)}catch{input.focus();input.select();if(!document.execCommand?.('copy'))throw Error('Automatic copying was blocked. The link is selected; use Copy to copy it.')}status.textContent='Copied';});
  const actions=el('div','','shareCopyActions');actions.append(copy,status);block.append(heading,input,actions);d.append(block);return {block,heading,actions};
 }

 async function refresh(){
  if(isViewer)return refreshViewer();const current=connection,key=projectKey;if(!current||polling)return;polling=true;
  try{const result=await readState(current,notes);if(key!==projectKey||current!==connection)return;const repaint=result.notes!==notes||result.readSeq!==state?.readSeq||result.revoked!==state?.revoked;
   state=result;notes=result.notes;if(repaint)decorate();document.querySelector('dialog.shareDialog[open]')?.syncLinkApprovals?.(result);showExtensionApproval()}finally{polling=false}
 }
 function dateFieldValue(date){
  return [String(date.getFullYear()).padStart(4,'0'),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
 }
 function expiryControl(dialog,expiresAt){
  const section=el('div','','shareExpiry'),label=el('label','Link expiry date (optional)'),date=el('input');date.type='date';
  const tomorrow=new Date();tomorrow.setDate(tomorrow.getDate()+1);date.min=dateFieldValue(tomorrow);
  let original=expiresAt?dateFieldValue(new Date(expiresAt)):'';
  date.value=original;
  const clear=button('❌',()=>{date.value='';date.focus()},'shareClearExpiry');clear.setAttribute('aria-label','Clear expiry date');
  const controls=el('div','','shareExpiryControls'),receipt=el('small','','shareExpiryApproval');
  label.append(date);controls.append(label,clear);section.append(controls,receipt);dialog.append(section);
  return {
   read(){
    if(date.value===original&&!date.validity?.badInput)return expiresAt;
    if(!date.value&&!date.validity?.badInput)return null;
    if(!date.reportValidity())throw Error('Choose a future date or clear the expiry.');
    return new Date(date.value+'T00:00:00').getTime();
   },
   sync(link){
    const approval=link.latestApproval;
    receipt.hidden=!approval;
    if(approval){
     const at=new Date(approval.approvedAt),options={dateStyle:'medium',timeStyle:'long'};
     receipt.textContent='Extension approved '+at.toLocaleString(undefined,options)+' · Granted until '+new Date(approval.expiresAt).toLocaleString(undefined,options);
    }
    if(expiresAt===link.expiresAt)return true;
    if(date.value!==original||date.validity?.badInput)return false;
    expiresAt=link.expiresAt;original=expiresAt?dateFieldValue(new Date(expiresAt)):'';date.value=original;return true;
   }
  };
 }
 async function create(){
  const snapshot=await prepareSnapshot();
  // Save tokens before the request: retrying a lost response uses the same identity.
  if(!connection||state?.revoked){collapsedNotes.clear();connection={id:crypto.randomUUID(),owner:core.token(),viewer:core.token()};registry[projectKey]=connection;saveRegistry();bridge.persist()}
  const current=connection,key=projectKey,result=await request(current,'','POST',{viewerToken:current.viewer,snapshot});
  if(key!==projectKey||current!==connection)return;state=result;notes=state.notes;await ownerDialog();
 }
 async function ownerDialog(){
  const d=dialog('Share Fixture Patch',true),current=connection,key=projectKey;
  if(current){const loading=el('p','Loading shared patch…');loading.setAttribute('role','status');d.append(loading);
   try{const result=await readState(current,notes);if(key!==projectKey||current!==connection||!d.open)return;state=result;notes=result.notes;decorate()}
   catch(error){if(!d.open)return;if(key!==projectKey||current!==connection){d.close();return}if(error.status===404)state=null;else{const message=el('p',error.message||'Could not load sharing details.','shareError');message.setAttribute('role','alert');d.append(message,button('Try again',ownerDialog,'btn primary'));return}}
   finally{loading.remove()}
  }
  if(key!==projectKey||current!==connection||!d.open){if(d.open)d.close();return}
  d.append(el('p','Viewers can filter the patch, export a PDF, view summaries and add notes. Project logos, Console Info and patch notes are included. Fixture data stays read-only. Ordinary project edits do not change the shared snapshot.'));
  if(!current||!state||state.revoked){
   d.append(button(state?.revoked?'Create new viewer link':'Create viewer link',create,'btn primary'));return;
  }
  const rows=el('div','','shareLinkRows'),editors=new Map(),version=state.version;
  let revision=state.linkRevision;
  const hint=el('small','Make current patch live saves link names and expiry dates. Dates expire at 00:00 ('+Intl.DateTimeFormat().resolvedOptions().timeZone+').');
  const actions=el('div','','shareActions');
  const add=button('Create another link',async()=>{
   const slot=[1,2,3].find(n=>!editors.has(n));
   const result=await request(current,'links','POST',{slot,linkRevision:revision});
   if(!d.open||current!==connection)return;
   appendLink(result.links.find(item=>item.slot===slot));revision=result.linkRevision;updateActions();
  });
  const publish=button('Make current patch live',async()=>{
   if(!state.links?.every(link=>typeof link.name==='string'))throw Error('Update the sharing Worker before publishing link names.');
   const ordered=[...editors.entries()].sort(([a],[b])=>a-b).map(([,editor])=>editor);
   const expiries=ordered.map(editor=>editor.expiry.read()),names=ordered.map(editor=>editor.name.value.trim());
   if(!confirm('Publish the current Fixture Patch and these link settings?'))return;
   await request(current,'snapshot','PUT',{version,snapshot:await prepareSnapshot(),expiries,names,linkRevision:revision});
   if(current===connection&&d.open)await ownerDialog();
  },'btn primary');
  function updateActions(){
   hint.hidden=publish.hidden=!editors.size;add.hidden=editors.size>=3;
   add.textContent=editors.size?'Create another link':'Create viewer link';
  }
  function appendLink(link){
   const title='Viewer link '+link.slot;
   const remove=button('Delete link',async()=>{
    if(!confirm('Delete '+(name.value.trim()||title)+'? Its URL will stop working.'))return;
    const result=await request(current,'links','DELETE',{slot:link.slot,linkRevision:revision});
    if(!d.open||current!==connection)return;
    revision=result.linkRevision;block.remove();editors.delete(link.slot);updateActions();
   });
   const {block,heading,actions:copyActions}=linkField(rows,title,viewerLink(current,link.token||current.viewer),'Copy viewer link',remove);
   const name=el('input','','shareLinkName');name.type='text';name.maxLength=100;name.value=link.name||'';name.placeholder='Link name';name.setAttribute('aria-label',title+' name');heading.append(name);
   const expiry=expiryControl(copyActions,link.expiresAt);expiry.sync(link);
   editors.set(link.slot,{name,expiry,savedLink:link});
  }
  d.syncLinkApprovals=result=>{
   if(result.linkRevision<revision||result.version!==version||result.revoked||result.links?.length!==editors.size)return;
   let canPublish=true;
   for(const link of result.links){
    const editor=editors.get(link.slot);
    if(!editor||link.token!==editor.savedLink.token||link.name!==editor.savedLink.name)return;
    if(!editor.expiry.sync(link))canPublish=false;
   }
   if(canPublish)revision=result.linkRevision;
  };
  actions.append(add,publish);d.append(rows,hint,actions);
  (state.links||[{slot:1,expiresAt:state.expiresAt??null}]).forEach(appendLink);updateActions();
 }
 function showExtensionApproval(){
  const item=state?.extensions?.[0],current=connection;
  if(approvalDialog&&approvalDialog.dataset.request!==item?.id)approvalDialog.close();
  if(!item||approvalDialog?.open||state.revoked)return;
  const d=el('dialog','','shareApprovalDialog');approvalDialog=d;d.dataset.request=item.id;
  d.append(el('h2','Link extension request'),el('p',item.name+' · '+item.role+' requests access to '+(state.links?.find(link=>link.slot===item.slot)?.name||'viewer link '+item.slot)+' until '+new Date(item.expiresAt).toLocaleString()+'.'));
  async function resolve(decision){
   try{
    await request(current,'extensions','PUT',{slot:item.slot,requestId:item.id,decision});
    d.close();if(current===connection)await refresh();
   }catch(error){message.textContent=error.message}
  }
  const message=el('p','','shareError');message.setAttribute('role','status');
  d.append(button('Approve extension',()=>resolve('approve'),'btn primary'),button('Decline',()=>resolve('decline')),message);
  d.addEventListener('close',()=>{d.remove();if(approvalDialog===d)approvalDialog=null});
  document.body.append(d);d.showModal();
 }
 function expiryBadge(placement){
  const badge=button('',requestExtension,'btn shareExpiryBadge');
  badge.dataset.expiryPlacement=placement;paintExpiry(badge);return badge;
 }
 function paintExpiry(badge){
  const remaining=viewerDeadline===null?0:Math.max(0,viewerDeadline-Date.now());
  const urgent=remaining>0&&remaining<=12*3600000;
  badge.hidden=badge.dataset.expiryPlacement==='toolbar'&&!urgent;
  badge.classList.toggle('shareCountdown',urgent);badge.disabled=!viewerExpiry;
  const seconds=Math.ceil(remaining/1000),pad=n=>String(n).padStart(2,'0');
  badge.textContent=urgent?'◷ '+pad(Math.floor(seconds/3600))+':'+pad(Math.floor(seconds/60)%60)+':'+pad(seconds%60):viewerExpiry?'Expires '+new Date(viewerExpiry).toLocaleString():'No expiry';
  badge.title=viewerExpiry?'Link expires '+new Date(viewerExpiry).toLocaleString()+' · Request an extension':'This link has no expiry date.';
 }
 function requestExtension(){
  if(!viewerExpiry)return;
  const d=dialog('Request an extension',true);
  if(extensionPending){d.append(el('p','An extension request is waiting for the owner.'));return}
  const form=el('form'),fields={};
  for(const [key,label,value] of [['name','Name',viewerName],['role','Job role',viewerRole],['date','Requested expiry date','']]){
   const wrap=el('label',label),field=el('input');field.name=key;field.required=true;field.value=value;
   if(key==='date'){
    field.type='date';const next=new Date(viewerExpiry);next.setDate(next.getDate()+1);field.min=dateFieldValue(next);field.value=field.min;
   }else field.maxLength=120;
   wrap.append(field);form.append(wrap);fields[key]=field;
  }
  const submit=el('button','Send request','btn primary');submit.type='submit';form.append(submit);d.append(form);
  form.onsubmit=async event=>{
   event.preventDefault();if(submit.disabled)return;submit.disabled=true;
   try{await request(viewer,'extensions','POST',{name:fields.name.value,role:fields.role.value,expiresAt:new Date(fields.date.value+'T00:00:00').getTime()});extensionPending=true;form.replaceWith(el('p','Request sent to the patch owner.'))}
   catch(error){showError(error)}finally{submit.disabled=false}
  };
 }
 async function ownerNotes(){
  if(!connection)throw Error('Create a shared patch first.');
  document.querySelector('dialog.shareDialog[open]')?.close();
  openSummary('ownerNotes');await refresh();
 }
 function toolbar(){const wrap=el('div','','shareActions');wrap.append(button('Share patch',ownerDialog),button('Viewer notes',ownerNotes));return wrap}
 function decorateOwner(){if(isViewer)return;const toolbarHost=document.querySelector('.fixturePatchToolbarActions');if(toolbarHost&&!toolbarHost.querySelector('[data-share-toolbar]')){const buttons=toolbar();buttons.dataset.shareToolbar='1';toolbarHost.append(buttons)}decorate()}
 function closeSummary(){if(inlineEditor?.pane)closeInlineEditor();summaryPane?.remove();summaryPane=null;summaryKind=''}
 function closeSummaryOnOutsideClick(event){if(summaryPane&&!summaryPane.contains(event.target)&&!event.target.closest?.('dialog.shareDialog'))closeSummary()}
 function openSummary(kind){
  summaryKind=kind;if(!summaryPane){summaryPane=el('aside','','frontEditorPane fixtureSummaryPane shareSummaryPane');summaryPane.setAttribute('aria-label','Patch summary');document.body.append(summaryPane)}
  summaryPane.dataset.summary=kind;
  const scroll=summaryPane.querySelector('.frontEditorBody')?.scrollTop||0;
  summaryPane.replaceChildren();const head=el('div','','frontEditorHead'),body=el('div','','frontEditorBody');head.append(el('h2',kind==='ownerNotes'?'Viewer Notes':kind==='notes'?'Notes':kind==='fixtures'?'Fixture Summary':'Position Summary'),button('×',closeSummary,'close'));summaryPane.append(head,body);
  if(kind==='ownerNotes'){
   summaryPane.setAttribute('aria-label','Viewer notes');
   if(!notes.length)body.append(el('p','No viewer notes yet.'));
   const bySeq=new Map(notes.map(note=>[note.seq,note]));
   for(const note of notes.slice().sort((a,b)=>b.createdAt-a.createdAt||b.seq-a.seq)){
    const parent=bySeq.get(note.parentSeq);
    body.append(el('strong',note.fixtureLabel+(parent?' · Reply to '+parent.name:'')),noteCard(note,false));
   }
   if(notes.length)head.insertBefore(button('Mark notes read',async()=>{
    await request(connection,'read','POST',{seq:Math.max(...notes.map(n=>n.seq))});await refresh();
   }),head.lastChild);
   summaryPane.classList.add('open');body.scrollTop=scroll;return;
  }
  if(kind==='notes'){summaryPane.setAttribute('aria-label','General patch notes');generalNotes().forEach(note=>body.append(noteCard(note)));summaryPane.classList.add('open');return}
  summaryPane.setAttribute('aria-label','Patch summary');
  body.innerHTML=kind==='fixtures'?bridge.fixtureSummary():bridge.positionSummary();body.querySelectorAll('[onclick]').forEach(n=>n.removeAttribute('onclick'));
  if(kind==='fixtures')body.querySelectorAll('[data-fixture-type]').forEach(control=>{control.onclick=()=>{closeSummary();bridge.filterFixtureType(control.dataset.fixtureType)}});
  body.querySelectorAll('.homeFixtureInfoButton').forEach(n=>{const card=el('div','','homeFixtureInfoButton');card.innerHTML=n.innerHTML;card.querySelector('.homeDistroMeta:last-child')?.remove();n.replaceWith(card)});summaryPane.classList.add('open');
 }
 function renderViewer(){
  if(!bridge)return;const sheet=document.getElementById('sheet');sheet.replaceChildren();
  if(!state){if(generalDock)generalDock.hidden=true;closeGeneralNote();sheet.append(el('p',viewerError||'Loading shared patch…'));summaryPane?.remove();summaryPane=null;return}
  bridge.renderPatch();const patch=sheet.querySelector('.fixturePatchView');if(patch){
   patch.querySelector('.fixturePatchToolbarLeft')?.replaceChildren(button('Fixture Summary',()=>openSummary('fixtures')),button('Position Summary',()=>openSummary('positions')));
   const actions=el('div','','fixturePatchToolbarActions sheetToolbarActions');const help=el('div','','shareActions');help.append(button('How it works',guidance));const noteAnchor=el('span','','shareGeneralNoteAnchor');actions.append(expiryBadge('toolbar'),button('Export',bridge.exportPatch,'btn primary'),help,noteAnchor);patch.querySelector('.fixturePatchToolbarRight')?.replaceChildren(actions);mountGeneralNote(noteAnchor);
   patch.querySelectorAll('.fixturePatchGroupGear,.fixturePatchLock').forEach(n=>{n.disabled=true;n.setAttribute('tabindex','-1');n.setAttribute('aria-hidden','true');n.removeAttribute('onclick')});patch.querySelectorAll('.fixturePatchTable input,.fixturePatchTable select').forEach(n=>n.disabled=true);
   const details=el('details','','sharePatchDetails'),body=el('div','','sharePatchDetailsBody');details.append(el('summary','Console Info & Notes'));body.innerHTML=bridge.controlMarkup(state.snapshot.control);const items=state.snapshot.summaryNotes||[];if(items.some(note=>note.trim())){body.append(el('h3','Notes'));const list=el(state.snapshot.summaryNoteStyle==='numbered'?'ol':'ul');items.filter(note=>note.trim()).forEach(note=>list.append(el('li',note)));body.append(list)}patch.append(details);details.append(body);
  }
  decorate(sheet);if(summaryPane&&summaryKind!=='notes')openSummary(summaryKind);
 }
 function guidance(onContinue){
  const d=dialog('Using the shared Fixture Patch',true),list=el('ol'),form=el('form'),identity=el('div','','shareIdentity');
  for(const text of ['Use the patch toolbar to sort, filter and choose columns. Fixture Summary and Position Summary open beside the patch.','Choose Export to download a PDF. Fixture details are read-only.','Enter your name and job role below to add notes. Click a fixture’s Notes cell and type. Press Enter or leave the cell to send; Shift+Enter adds a new line. Hover over an existing note to reply. Use + Note for general patch notes. Your name and job role appear with each note.'])list.append(el('li',text));
  const fields={};for(const [key,label,value] of [['name','Name',viewerName],['role','Job Role',viewerRole]]){const wrapper=el('label',label),input=el('input');input.name=key;input.value=value;input.maxLength=120;input.required=true;input.autocomplete=key==='name'?'name':'organization-title';wrapper.append(input);identity.append(wrapper);fields[key]=input}
  const submit=el('button','Continue','btn primary');submit.type='submit';form.append(identity,submit);form.onsubmit=event=>{event.preventDefault();for(const input of Object.values(fields)){input.value=input.value.trim();if(!input.value){input.reportValidity();input.focus();return}}viewerName=fields.name.value;viewerRole=fields.role.value;try{sessionStorage.setItem('lampy-share-identity:'+viewer?.id,JSON.stringify({name:viewerName,role:viewerRole}))}catch{}d.close();if(typeof onContinue==='function')onContinue()};
  d.append(list,form);fields.name.focus();return d;
 }
 function updateViewerStatus(){
  if(!status)return;status.replaceChildren();if(viewerError&&state)status.append(el('p',viewerError,'shareError'));
  const showNotice=Boolean(state&&(viewerPending||pendingRelease));
  updateMessage.textContent=pendingRelease?'A viewer update is available (V'+pendingRelease+').':'A new Fixture Patch is available.';
  if(patchUpdateNotice.hidden===showNotice){
   patchUpdateNotice.hidden=!showNotice;
   if(showNotice)patchUpdateNotice.showPopover?.();
   else patchUpdateNotice.hidePopover?.();
  }
  if(!state)return;
  const ids=new Set(state.snapshot.fixtures.map(row=>row.id));for(const [id,draft] of drafts){if(draft.body.trim()&&!ids.has(id)){const box=el('div','','shareOrphanDraft'),field=el('textarea');field.readOnly=true;field.value=draft.body;field.setAttribute('aria-label','Unsent note for removed fixture');box.append(el('p','A fixture was removed from the updated patch. Copy your unsent note before dismissing it.'),field,button('Dismiss draft',()=>{drafts.delete(id);updateViewerStatus()}));status.append(box)}}
 }
 function viewerTabTitle(name){
  // A leading word joiner keeps Safari from abbreviating a matching editor/viewer pair.
  return '\u2060'+name+' ~ Fixture Patch';
 }
 function closeViewerAccess(message){
  if(expiryTimer!==null)clearTimeout(expiryTimer);
  expiryTimer=null;viewerDeadline=null;viewerExpiry=null;extensionPending=false;viewerError=message;loadedVersion=0;state=null;notes=[];viewerPending=false;
  closeInlineEditor();closeSummary();closeGeneralNote();document.querySelector('dialog.shareDialog[open]')?.close();
  bridge?.closeViewerTools?.();renderViewer();updateViewerStatus();
 }
 function checkViewerDeadline(){
  document.querySelectorAll('.shareExpiryBadge').forEach(paintExpiry);
  if(viewerDeadline===null)return;
  if(expiryTimer!==null)clearTimeout(expiryTimer);
  const remaining=viewerDeadline-Date.now();
  if(remaining<=0){closeViewerAccess(expiredLinkMessage);return}
  expiryTimer=setTimeout(checkViewerDeadline,remaining<=12*3600000?Math.min(remaining,1000):Math.min(remaining-12*3600000,2147483647));
 }
 function scheduleViewerExpiry(result,started){
  if(expiryTimer!==null)clearTimeout(expiryTimer);
  expiryTimer=null;
  viewerExpiry=result.expiresAt??null;extensionPending=!!result.extensionPending;
  const received=Date.now();
  const clocksAgree=result.serverNow>=started&&result.serverNow<=received;
  viewerDeadline=result.expiresAt==null?null:clocksAgree?result.expiresAt:received+(result.expiresAt-result.serverNow);
  checkViewerDeadline();
 }
 function refreshViewer(force=false){
  if(viewerRead)return force?viewerRead.then(()=>refreshViewer(true)):viewerRead;
  viewerRead=readViewer(force).finally(()=>{viewerRead=null});
  return viewerRead;
 }
 async function readViewer(force){
  polling=true;
  try{if(!viewer)throw Error('This viewer link is incomplete or invalid. Ask the owner for a new link.');const started=Date.now(),result=await readState(viewer,notes);scheduleViewerExpiry(result,started);if(result.expiresAt!=null&&viewerDeadline===null)return;viewerError='';if(loadedVersion&&loadedVersion!==result.version&&!force){viewerPending=true;const repaint=result.notes!==notes;notes=result.notes;state.noteEpoch=result.noteEpoch;if(repaint)decorate(document);updateViewerStatus();return}
   const updating=loadedVersion!==0&&loadedVersion!==result.version;
   function applySnapshot(){
    const preferences=resume?.preferences||(updating?bridge.capturePreferences():null);
    const position=resume?.position||(updating?bridge.capturePosition():null);
    state=result;notes=result.notes;document.title=viewerTabTitle(result.snapshot.title);
    bridge.load(result.snapshot,Boolean(updating||resume),preferences);loadedVersion=result.version;
    for(const draft of allDrafts()){
     if(draft.version!==loadedVersion){draft.version=loadedVersion;draft.requestId=crypto.randomUUID();draft.payload=null}
     if(draft.body.trim())draft.error='Patch updated. Review your note before sending.';
     draft.sync?.();
    }
    viewerPending=false;bridge.renderHeader();renderViewer();
    if(resume){
     if(resume.generalOpen)openGeneralNote();
     if(resume.pane)openSummary(resume.pane);
     resume=null;try{sessionStorage.removeItem(resumeKey)}catch{}
    }
    if(position)bridge.restorePosition(position);
   }
   if(!loadedVersion||updating){if(force)checkUpdateEditors();applySnapshot()}
   else{const repaint=result.notes!==notes||result.revoked!==state?.revoked;state=result;notes=result.notes;if(repaint)decorate(document)}
   updateViewerStatus();
  }catch(error){viewerError=error.message;if(error.status===404||error.status===410){closeViewerAccess(error.message);return}updateViewerStatus();if(!state)renderViewer()}finally{polling=false}
 }
 function attachNoteEditor(cell,id){
  if(cell.querySelector('.shareNoteEntry'))return;
  const draft=drafts.get(id)||{body:'',requestId:crypto.randomUUID(),version:loadedVersion,error:'',sending:false,payload:null};drafts.set(id,draft);
  const field=el('textarea','','shareNoteEntry'),message=el('span','','shareNoteStatus');field.rows=1;field.maxLength=2000;field.value=draft.body;field.setAttribute('aria-label','Note for fixture '+id);field.title='Type a note. Enter sends; Shift+Enter adds a line.';message.setAttribute('role','status');
  const resize=()=>{field.dataset.draft=String(!!draft.body)},sync=()=>{field.value=draft.body;field.readOnly=draft.sending;message.textContent=draft.sending?'Sending…':draft.error;message.hidden=!message.textContent;resize()};
  draft.sync=sync;
  field.onfocus=()=>{if(!viewerName.trim()||!viewerRole.trim()){guidance()}};
  field.oninput=()=>{draft.body=field.value;draft.error='';message.hidden=true;resize();bridge.resizePatch?.(cell.closest?.('.fixturePatchTable'))};
  const send=async()=>{
   if(draft.sending||!draft.body.trim())return;
   try{const payload=core.note({requestId:draft.requestId,fixtureId:id,name:viewerName,jobRole:viewerRole,body:draft.body,version:draft.version});
    // Keep the exact payload/key on uncertain retries; changed text is a new note request.
    if(draft.payload&&JSON.stringify({...payload,requestId:''})!==JSON.stringify({...draft.payload,requestId:''})){draft.requestId=crypto.randomUUID();payload.requestId=draft.requestId}draft.payload=payload;draft.sending=true;draft.sync();
    const saved=await request(viewer,'notes','POST',payload);if(!notes.some(n=>n.seq===saved.seq))notes.push(saved);draft.body='';draft.error='';draft.payload=null;draft.requestId=crypto.randomUUID();draft.version=loadedVersion;decorate(document);updateViewerStatus();bridge.resizePatch?.();
   }catch(error){draft.error=error.message+' Click the cell and press Enter to retry.';if(error.status===409){draft.error=error.message+' Your text is kept in this cell.';refreshViewer().catch(()=>{})}showError(error)}finally{draft.sending=false;draft.sync()}
  };
  field.onblur=send;field.onkeydown=event=>{if(event.key==='Enter'&&!event.shiftKey&&!event.isComposing){event.preventDefault();send().then(()=>{if(!draft.error)field.blur()})}};
  cell.onclick=event=>{if(event.target.closest?.('button,a,.shareInlineEditor'))return;if(event.target!==field)field.focus()};cell.append(field,message);sync();
 }
 async function prepareSnapshot(){
  const raw=await bridge.snapshot(),logos={};for(const [key,logo] of Object.entries(raw.logos||{})){const source=logo?.dataUrl||logo?.src;if(!source)continue;
   if(/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(source)&&source.length<=200000){logos[key]={name:logo.name||key,dataUrl:source};continue}
   const url=new URL(source,location.href);if(url.protocol!=='data:'&&(url.origin!==location.origin||!url.pathname.includes('/images/')))throw Error('The '+key+' logo must be a project image or a bundled logo.');
   if(url.protocol!=='data:'){const response=await fetch(url,{cache:'force-cache'});if(response.ok){const blob=await response.blob();if(/^image\/(png|jpeg|webp)$/.test(blob.type)&&blob.size<=150000){const dataUrl=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob)});if(dataUrl.length<=200000){logos[key]={name:logo.name||key,dataUrl};continue}}}}
   const image=new Image();await new Promise((resolve,reject)=>{const timeout=setTimeout(()=>reject(Error('Could not load the '+key+' logo. Try again.')),15000);image.onload=()=>{clearTimeout(timeout);resolve()};image.onerror=()=>{clearTimeout(timeout);reject(Error('Could not load the '+key+' logo.'))};image.src=source});
   if(image.naturalWidth*image.naturalHeight<=1000000){const original=document.createElement('canvas');original.width=image.naturalWidth;original.height=image.naturalHeight;original.getContext('2d').drawImage(image,0,0);const dataUrl=original.toDataURL('image/png');if(dataUrl.length<=200000){logos[key]={name:logo.name||key,dataUrl};continue}}
   const canvas=document.createElement('canvas'),scale=Math.min(1,600/image.naturalWidth,300/image.naturalHeight);canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);const dataUrl=canvas.toDataURL('image/webp',.85);if(dataUrl.length>200000)throw Error('The '+key+' logo is too large to share. Use a smaller project logo.');logos[key]={name:logo.name||key,dataUrl};
  }return core.snapshot({...raw,logos});
 }
 function restoreViewerSession(){
  const marker=new URL(location.href).searchParams.get('_lampy_update');
  if(!marker)return;
  try{
   const saved=JSON.parse(sessionStorage.getItem(resumeKey));
   if(!saved||saved.marker!==marker)return;
   resume=saved;
   for(const [id,draft] of saved.fixtures)drafts.set(id,{...newNoteDraft(),...draft});
   for(const [seq,draft] of saved.replies)replyDrafts.set(seq,{...newNoteDraft(),...draft});
   if(saved.general)generalDraft={...newNoteDraft(),...saved.general};
   saved.collapsed.forEach(seq=>collapsedNotes.add(seq));
   if(root.LampyUpdates.newerVersion(bridge.version,saved.release))pendingRelease=saved.release;
  }catch{resume=null}
 }
 function checkUpdateEditors(){
  if(allDrafts().some(draft=>draft.sending)||inlineEditor?.host.querySelector('[aria-busy="true"]'))throw Error('Wait for your note to finish sending.');
  if(inlineEditor?.action==='edit'&&inlineEditor.host.querySelector('textarea')?.value!==notes.find(n=>n.seq===inlineEditor.seq)?.body)throw Error('Save or cancel your note edit before loading the update.');
 }
 async function loadViewerUpdate(){
  checkUpdateEditors();
  const release=await root.LampyUpdates.publishedVersion(releaseManifest);
  if(!root.LampyUpdates.newerVersion(bridge.version,release)){
   pendingRelease='';await refreshViewer(true);return;
  }
  checkUpdateEditors();
  const url=new URL(root.LampyUpdates.freshURL(location.href)),marker=url.searchParams.get('_lampy_update');
  const draftData=({body,version,requestId,payload})=>({body,version,requestId,payload});
  const entered=map=>[...map].filter(([,draft])=>draft.body).map(([id,draft])=>[id,draftData(draft)]);
  const session={marker,release,position:bridge.capturePosition(),preferences:bridge.capturePreferences(),fixtures:entered(drafts),replies:entered(replyDrafts),general:generalDraft?.body?draftData(generalDraft):null,collapsed:[...collapsedNotes],pane:summaryKind,generalOpen:!!generalPopup};
  try{sessionStorage.setItem(resumeKey,JSON.stringify(session))}catch{throw Error('Could not keep your place and unsent notes in this tab. Free browser storage and try again.')}
  location.replace(url.href);
 }
 async function setup(options){
  bridge=options;
  const initialHash=location.hash;
  window.addEventListener('hashchange',()=>{
   if(location.hash!==initialHash&&(isViewer||location.hash.startsWith('#patch-view=')))location.reload();
  });
  document.addEventListener?.('click',closeSummaryOnOutsideClick,true);
  if(isViewer){document.addEventListener?.('visibilitychange',checkViewerDeadline,true);window.addEventListener('pageshow',checkViewerDeadline);window.addEventListener('focus',checkViewerDeadline);document.body.classList.add('shareViewerMode');document.body.classList.add('hasAppNavigation');const footerLink=document.querySelector('.appFooterBrandLink');if(footerLink){footerLink.removeAttribute('onclick');footerLink.href=location.href;footerLink.onclick=event=>{event.preventDefault();header?.scrollIntoView({behavior:'smooth'})}}header=document.querySelector('.topHeader');header.id='shareViewHeader';header.classList.add('shareViewerHeader');window.addEventListener('scroll',positionGeneralNote,true);window.addEventListener('resize',positionGeneralNote);
   patchUpdateNotice=el('aside','','appUpdateNotice sharePatchUpdateNotice');
   patchUpdateNotice.setAttribute('aria-label','Shared patch update');
   patchUpdateNotice.setAttribute('popover','manual');
   patchUpdateNotice.hidden=true;
   updateMessage=el('span','A new Fixture Patch is available.','updateMessage');
   updateMessage.setAttribute('role','status');
   const loadButton=button('Load updated patch',loadViewerUpdate,'btn primary');
   loadButton.onpointerdown=event=>{if(document.activeElement?.matches('.shareNoteEntry'))event.preventDefault()};
   patchUpdateNotice.append(updateMessage,loadButton,el('small','Keeps your unsent notes.'));
   document.body.prepend(patchUpdateNotice);
   status=el('div','','shareViewerStatus');header.after(status);restoreViewerSession();
   root.LampyUpdates.watch(bridge.version,version=>{pendingRelease=version;updateViewerStatus()},{manifestPath:releaseManifest});
   try{const identity=JSON.parse(sessionStorage.getItem('lampy-share-identity:'+viewer?.id)||'{}');viewerName=typeof identity.name==='string'?identity.name.slice(0,120):'';viewerRole=typeof identity.role==='string'?identity.role.slice(0,120):''}catch{}await refreshViewer();if(state&&(!viewerName.trim()||!viewerRole.trim()))guidance();
  }else{
   const recovery=button('Recover saved projects',()=>root.LampyLocalRecovery.show());document.getElementById('actionSidebar')?.append(recovery);
   await refresh().catch(()=>{});
  }
  setInterval(()=>{if(!document.hidden)refresh().catch(()=>{})},20000);window.addEventListener('focus',()=>refresh().catch(()=>{}));
 }
 return root.LampyPatchShare={isViewer,viewerTabTitle,setup,useProject,get projectKey(){if(!projectKey)projectKey=crypto.randomUUID();return projectKey},renderViewer,decorateOwner,noteMarkup,pdfNoteCards,noteHeading,get sharedNotes(){return notes.slice()},get exportNotes(){const hidden=new Set(collapsedNotes);return notes.filter(note=>{if(hidden.has(note.parentSeq))hidden.add(note.seq);return !hidden.has(note.seq)})},get snapshot(){return isViewer?state?.snapshot:null},noteText,ownerDialog,refresh,error:error=>{const d=dialog('Patch sharing');d.append(el('p',error.message||String(error),'shareError'))}};
})(globalThis);
