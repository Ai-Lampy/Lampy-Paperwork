// Prefer localStorage, then move embedded files or the entire snapshot to IndexedDB.
(function(root){
 'use strict';
 const marker='browserGdtfBundle';
 let current=null, generation=0;
 function transaction(mode,action){
  return new Promise((resolve,reject)=>{
   const open=root.indexedDB.open('lampy-paperwork-gdtf-v1',1);
   open.onupgradeneeded=()=>open.result.createObjectStore('bundles',{autoIncrement:true});
   open.onerror=()=>reject(open.error);
   open.onsuccess=()=>{
    const db=open.result;
    try{
     const tx=db.transaction('bundles',mode),request=action(tx.objectStore('bundles'));
     tx.oncomplete=()=>{db.close();resolve(request.result)};
     tx.onabort=()=>{db.close();reject(tx.error||Error('Attachment transaction aborted'))};
    }catch(error){db.close();reject(error)}
   };
  });
 }
 function discard(id){if(id)transaction('readwrite',store=>store.delete(id)).catch(error=>console.warn('Could not remove unused project data',error))}
 function quota(error){return error?.name==='QuotaExceededError'||error?.name==='NS_ERROR_DOM_QUOTA_REACHED'}
 function sameFiles(files){
  return current?.files&&Object.keys(files).length===Object.keys(current.files).length&&Object.entries(files).every(([name,data])=>current.files[name]===data);
 }
 function save(storage,key,payload){
  const revision=++generation,project=payload.app||payload,files=Object.create(null),metadata={};
  for(const [name,file] of Object.entries(project.gdtfFiles||{})){
   if(file.base64)files[name]=file.base64;
   metadata[name]={...file,base64:''};
  }
  const previous=current;
  const compact={...project,gdtfFiles:metadata};
  const envelope=payload.app?{...payload,app:compact}:compact;
  function publish(text,bundle){
   storage.setItem(key,text);
   current=bundle;
   if(previous?.id!==bundle?.id)discard(previous?.id);
   return true;
  }
  const names=Object.keys(files);
  const withFiles=(record,id)=>JSON.stringify({...record,[marker]:{id,names}});
  const reuse=sameFiles(files);
  if(reuse){
   try{return publish(withFiles(envelope,current.id),current)}catch(error){if(!quota(error))throw error}
  }
  // Freeze the exact bytes before yielding. Never replace the previous save until
  // the new record is committed and the project is still current in this tab.
  const text=JSON.stringify(payload);
  if(previous?.snapshot===text&&storage.getItem(key)===previous.pointer)return true;
  if(!reuse){
   try{return publish(text,null)}catch(error){if(!quota(error))throw error}
  }
  const priorValue=storage.getItem(key);
  const stale=()=>revision!==generation||storage.getItem(key)!==priorValue;
  async function spill(){
   if(names.length&&!reuse){
    const frozen=JSON.stringify(envelope);
    const id=await transaction('readwrite',store=>store.add(files));
    try{
     if(stale()){discard(id);return false}
     return publish(withFiles(JSON.parse(frozen),id),{id,files});
    }catch(error){discard(id);if(!quota(error))throw error}
   }
   const id=await transaction('readwrite',store=>store.add(text));
   try{
    const stored=await transaction('readonly',store=>store.get(id));
    if(stored!==text)throw Error('Could not verify the saved project');
    if(stale()){discard(id);return false}
    // Reuse the existing marker so older readers reject an unfamiliar save
    // instead of interpreting the pointer as a blank project.
    const pointer=JSON.stringify({[marker]:{id,kind:'project',names:[]}});
    return publish(pointer,{id,snapshot:text,pointer});
   }catch(error){discard(id);throw error}
  }
  return spill();
 }
 function restore(payload){
  const ref=payload[marker];
  if(!ref)return payload;
  if(!Number.isSafeInteger(ref.id)||ref.id<1||!Array.isArray(ref.names))throw Error('Invalid project storage reference');
  if(ref.kind==='project'&&!ref.names.length){
   return transaction('readonly',store=>store.get(ref.id)).then(snapshot=>{
    if(typeof snapshot!=='string')throw Error('Missing saved project');
    const project=JSON.parse(snapshot);
    if(!project||typeof project!=='object'||Array.isArray(project)||project[marker])throw Error('Invalid saved project');
    current={id:ref.id,snapshot,pointer:JSON.stringify(payload)};
    return project;
   });
  }
  if(!ref.names.length||ref.kind)throw Error('Invalid embedded GDTF reference');
  return transaction('readonly',store=>store.get(ref.id)).then(files=>{
   const metadata=(payload.app||payload).gdtfFiles;
   for(const name of ref.names){
    if(!Object.hasOwn(metadata,name)||!files||!Object.hasOwn(files,name)||!files[name])throw Error('Missing embedded GDTF: '+name);
    metadata[name].base64=files[name];
   }
   current={id:ref.id,files};delete payload[marker];return payload;
  });
 }
 root.LampyProjectStorage={save,restore,cancel(){generation++}};
})(globalThis);
