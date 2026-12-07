// Keep the current project in localStorage. Spill embedded files into IndexedDB
// only when the complete project exceeds localStorage's quota.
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
 function discard(id){if(id)transaction('readwrite',store=>store.delete(id)).catch(error=>console.warn('Could not remove unused GDTF bundle',error))}
 function sameFiles(files){
  return current&&Object.keys(files).length===Object.keys(current.files).length&&Object.entries(files).every(([name,data])=>current.files[name]===data);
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
  function publish(record,bundle){
   record[marker]={id:bundle.id,names:Object.keys(files)};
   storage.setItem(key,JSON.stringify(record));
   current=bundle;
   if(previous?.id!==bundle.id)discard(previous?.id);
   return true;
  }
  if(sameFiles(files))return publish(envelope,current);
  try{storage.setItem(key,JSON.stringify(payload))}
  catch(error){
   if(!(error.name==='QuotaExceededError'||error.name==='NS_ERROR_DOM_QUOTA_REACHED')||!Object.keys(files).length)throw error;
   // Freeze metadata before yielding. Project rows may be edited during the write.
   const frozen=JSON.stringify(envelope),priorValue=storage.getItem(key);
   return transaction('readwrite',store=>store.add(files)).then(id=>{
    try{
     if(revision!==generation||storage.getItem(key)!==priorValue){discard(id);return false}
     return publish(JSON.parse(frozen),{id,files});
    }catch(error){discard(id);throw error}
   });
  }
  current=null;discard(previous?.id);return true;
 }
 function restore(payload){
  const ref=payload[marker];
  if(!ref)return payload;
  if(!Number.isSafeInteger(ref.id)||!Array.isArray(ref.names)||!ref.names.length)throw Error('Invalid embedded GDTF reference');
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
