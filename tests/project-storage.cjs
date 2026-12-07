'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {IDBFactory}=require('fake-indexeddb');
const source=fs.readFileSync(path.join(__dirname,'../js/project-storage.js'),'utf8');
const indexedDB=new IDBFactory();
function session(db=indexedDB){
 const context=vm.createContext({indexedDB:db,console});
 vm.runInContext(source,context);
 return context.LampyProjectStorage;
}
(async()=>{
 let value='',refuseMarker=false;
 const quota=Object.assign(new Error('Full'),{name:'QuotaExceededError'});
 const storage={getItem:()=>value,setItem(key,text){if(text.length>1500||refuseMarker)throw quota;value=text}};
 const small={labels:[],gdtfFiles:{}},bytes=Buffer.alloc(4096,123).toString('base64');
 const project={labels:[],gdtfFiles:{'Spot.gdtf':{base64:bytes},'Wash.gdtf':{base64:bytes.slice(4)}}};
 const writer=session();assert.equal(writer.save(storage,'p',small),true);
 const prior=value;
 const pending=writer.save(storage,'p',project);assert.equal(value,prior);
 assert.equal(await pending,true);const first=JSON.parse(value).browserGdtfBundle.id;
 const reader=session();assert.deepEqual(JSON.parse(JSON.stringify(await reader.restore(JSON.parse(value)))),project);
 const envelope={app:project,fixturePatchReference:{custom:true}};
 assert.equal(reader.save(storage,'p',envelope),true);assert.equal(JSON.parse(value).browserGdtfBundle.id,first);
 const complete=value;assert.deepEqual(await session().restore(JSON.parse(value)),envelope);
 const changed=structuredClone(project);changed.gdtfFiles['Spot.gdtf'].base64=bytes.slice(8);
 const stale=reader.save(storage,'p',changed);reader.cancel();assert.equal(await stale,false);assert.equal(value,complete);
 const race=reader.save(storage,'p',changed);value='another tab';assert.equal(await race,false);assert.equal(value,'another tab');value=complete;
 refuseMarker=true;await assert.rejects(reader.save(storage,'p',changed),/Full/);refuseMarker=false;assert.equal(value,complete);
 await assert.rejects(session({}).save(storage,'p',changed));assert.equal(value,complete);
 assert.deepEqual(await session().restore(JSON.parse(value)),envelope);
 const missing=JSON.parse(value);missing.browserGdtfBundle.id+=10000;
 await assert.rejects(session().restore(missing),/Missing embedded GDTF/);
 assert.equal(await reader.save(storage,'p',changed),true);
 assert.deepEqual(await session().restore(JSON.parse(value)),changed);
 console.log('PASS: GDTF spillover, complete envelopes, byte reuse, missing bundles, stale writes, other-tab changes and preservation after storage failure.');
})().catch(error=>{console.error(error);process.exitCode=1});
