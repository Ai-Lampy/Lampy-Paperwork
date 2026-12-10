'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),D=require('../js/distro-catalogue.js'),Core=require('../js/project-core.js');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8'),raw=JSON.parse(fs.readFileSync(path.join(root,'json/distro_options.json'),'utf8')),catalogue=D.normalise(raw),copy=v=>JSON.parse(JSON.stringify(v));
function source(name){const start=html.search(new RegExp('(?:async )?function '+name+'\\('));assert(start>=0,name);for(let end=html.indexOf('}',start);end>=0;end=html.indexOf('}',end+1)){const text=html.slice(start,end+1);try{new Function('return ('+text+')');return text}catch{}}throw Error(name)}
function configured(index=0,name='A'){return D.configure({id:name,name,voltage:'230V',input:'200A P/Lock - 3P + N + E',auxGroups:[],outputGroups:[],feed:null},catalogue.distroType[index],catalogue)}
function optional(d,connector){const o=d.catalogue.type.outputs.find(o=>o.connector===connector||o.connectorOptions?.includes(connector));D.addOptional(d,o,connector,()=>({meta:{},labels:[{},{},{}]}),text=>({text}));return o}
assert.deepEqual(catalogue.distroType.map(t=>t.socapexes),[12,8,6,4,2]);assert.equal(catalogue.distroType[0].weightKg,149);assert.equal(catalogue.distroType[1].weightKg,null);
for(const [index,definition] of raw.distroType.entries()){
 assert(!Object.hasOwn(definition,'inputConnector') && !Object.hasOwn(definition,'inputConnectorOptions'));
 const connectors=Object.keys(definition.inputBreakers),type=catalogue.distroType[index];
 assert.deepEqual(type.inputConnectorOptions || [type.inputConnector],connectors);
 assert.equal(configured(index).inputConnector,connectors[0]);
}
const oldCatalogue=copy(raw);
oldCatalogue.distroType[0].inputConnector='PowerLock 3P + N + E';
oldCatalogue.distroType[0].inputBreakers=[{type:'MCB',currentA:63}];
oldCatalogue.distroType[2].inputConnectorOptions=Object.keys(oldCatalogue.distroType[2].inputBreakers);
delete oldCatalogue.distroType[2].inputBreakers;
const oldTypes=D.normalise(oldCatalogue).distroType;
assert.deepEqual(oldTypes[0].inputBreakers,oldCatalogue.distroType[0].inputBreakers);
assert.deepEqual(oldTypes[2].inputConnectorOptions,catalogue.distroType[2].inputConnectorOptions);
for(let i=0;i<5;i++){
 const d=configured(i);assert.equal(D.availableMappings(d).includes('soca_per_phase'),[0,2].includes(i));
 optional(d,'True 1');optional(d,'16A CEE Form');const batch=3;
 assert.equal(d.auxGroups.length*3,batch*2);assert.equal(d.auxGroups[0].connector,'True 1');assert.equal(d.auxGroups.at(-1).connector,'16A CEE Form');
 assert.deepEqual(d.auxGroups.flatMap(g=>g.labels.map(l=>l.top)),Array.from({length:batch*2},(_,n)=>'Aux Out '+(n+1)));
 for(const [mode,sequence] of Object.entries({alternating:[0,1,2,0,1,2],paired:[0,0,1,1,2,2],soca_per_phase:[0,0,0,0,0,0]})){
  d.wayMapping=mode;assert.deepEqual(Array.from({length:6},(_,n)=>D.phaseIndex(d,n)),sequence);
  assert.deepEqual(Array.from({length:12},(_,n)=>D.phaseIndex(d,n,true)),Array.from({length:12},(_,n)=>mode==='paired'?Math.floor(n%6/2):n%3));
  assert.equal(Core.phaseIndex({...d,input:'32A 1ø'},8),0);
 }
}
assert.equal(D.phaseIndex({phasing:'Single Phase'},6),1);assert.equal(D.phaseIndex({phasing:'Single Phase'},6,true),0);
assert.equal(D.phaseIndex({phasing:'Three Phase'},4),1);
for(const mutate of [r=>r.socapexWayMappings.push(r.socapexWayMappings[0]),r=>r.distroType[0].outputs[0].totalCircuits=71,r=>r.distroType[0].outputs[1].phaseSource.reference='missing',r=>r.distroType[0].outputs[0].defaultWayMapping='missing',r=>r.socapexWayMappings[0].mapping.L2.ways=[1,2,5]]){const invalid=copy(raw);mutate(invalid);assert.throws(()=>D.normalise(invalid))}
const a=configured(0,'A'),b=configured(2,'B'),c=configured(2,'C'),e=configured(2,'E');
for(let i=0;i<14;i++)optional(a,'63A 3Ph CEE Form');optional(b,'63A 3Ph CEE Form');
assert.equal(D.outlets(a).length,14);assert.equal(new Set(D.outlets(a).map(o=>o.id)).size,14);assert.equal(D.outlets(a).at(-1).name,'63/3ø Output 14');
b.inputConnector='63A 3Ph CEE Form';c.inputConnector='63A 3Ph CEE Form';e.inputConnector='63A 3Ph CEE Form';
b.feed={distroId:a.id,outletId:D.outlets(a)[0].id,adaptor:false};c.feed={distroId:b.id,outletId:D.outlets(b)[0].id,adaptor:false};e.feed={distroId:a.id,outletId:D.outlets(a)[1].id,adaptor:false};
let all=[a,b,c,e];for(const d of all)assert.equal(D.connectionError(d,d.feed,all),'');
assert.equal(D.rootDistro(c,all),a);assert.match(D.connectionError(a,{distroId:b.id,outletId:D.outlets(b)[0].id},[a,b]),/circular/);
assert.match(D.connectionError(e,b.feed,all),/already/);assert.match(D.connectionError({...b,voltage:'208V'},b.feed,all),/voltages/);
assert.match(D.connectionError({...b,inputConnector:'PowerLock 3P + N + E'},b.feed,all),/adaptor/);
assert.equal(D.connectionError({...b,inputConnector:'PowerLock 3P + N + E'},{...b.feed,adaptor:true},all),'');
assert.match(D.connectionError(b,{...b.feed,outletId:'missing'},all),/missing/);
const own=d=>({p1:{A:1,B:2,C:3,E:4}[d.id],p2:1,p3:2});assert.deepEqual(D.totals(a,all,own),{p1:10,p2:4,p3:8});assert.deepEqual(D.totals(b,all,own),{p1:5,p2:2,p3:4});
assert(Number.isNaN(D.totals(a,all,d=>d===c?{p1:NaN,p2:0,p3:0}:own(d)).p1));
b.input='32A 3ø';assert(D.warnings(b,all,{p1:40,p2:0,p3:0}).some(s=>s.includes('32 A')));
assert.equal(D.rootDistro(c,[e,c,b,a]),a);assert.equal(D.totals(a,[e,c,b,a],own).p1,10);
const cxt=vm.createContext({console,Math,Number,Array,Map,Set,JSON,LampyCore:Core,LampyDistro:D,crypto:require('node:crypto').webcrypto,DEFAULT_FONT:'Georgia',normaliseBlankColour:v=>v||'',defaultColour:()=>'',normaliseRearFormat:v=>v||{},defaultRearFormat:()=>({}),normaliseWayTextFormat:v=>v,projectDefaultVoltage:()=>230,distroCatalogueError:'',distroOptions:catalogue,app:{distros:all,labels:[],socaMeta:[],socaNames:[]},distroDraft:null,distroDraftSupplyId:'',distroDraftFeedNotice:'',activeSingleDistro:null});
const add=(...names)=>names.forEach(name=>vm.runInContext(source(name),cxt));
add('blankLabel','normaliseLabel','normaliseAuxGroup','blankOutputLabel','normaliseOutputLabel','normaliseOutputGroup','groupedOutputGroups','normaliseRcbo','normaliseDistro','optionDefault','createDistroDraft','escapeHtml','escapeAttr','escapeJsAttr','auxGroupCount','outputLabelCount','distroCatalogueType','distroSelectOptions','distroFeedRoot','distroAssignedSupply','assignedPowerSupplyId','distroFeedValue','distroFeedOptions','distroAdaptorPresentation','distroAdaptorNoteMarkup','distroSettingsMarkup','rcboOptionsMarkup','commitDistroFeed');
cxt.distroTypeForCount=n=>n+' Socapex';let info={powerSupplies:[{id:'supply',name:'Supply',input:'200A 3ø',distros:[0]}],powerAuxSheets:{},powerSheets:{}};cxt.ensureProjectInfo=()=>info;
let roundTrip=cxt.normaliseDistro(copy(a));assert.equal(roundTrip.outputGroups[0].qty,14);assert.deepEqual(copy(D.outlets(roundTrip)),copy(D.outlets(a)));assert.deepEqual(copy(roundTrip.catalogue),copy(a.catalogue));assert.equal(cxt.normaliseDistro(copy(c)).feed.outletId,c.feed.outletId);
const legacy=cxt.normaliseDistro({count:8,type:'Saved Custom',phasing:'Single Phase',outputGroups:[{type:'Custom',qty:12,labels:Array.from({length:12},(_,i)=>({text:'Keep '+i}))}],auxGroups:[{labels:[{top:'Keep'},{},{}]}]});assert.equal(legacy.count,8);assert.equal(legacy.wayMapping,'soca_per_phase');assert.equal(legacy.catalogue,null);assert.equal(legacy.outputGroups[0].labels.length,12);assert.equal(legacy.auxGroups[0].labels[0].top,'Keep');
assert.match(cxt.distroSelectOptions(['PowerLock 3P + N + E'],''),/^<option value="" selected>Select an option<\/option>/);
const savedMeta=copy(a.catalogue);catalogue.distroType[0].weightKg=999;assert.deepEqual(copy(cxt.normaliseDistro(a).catalogue),savedMeta);catalogue.distroType[0].weightKg=149;
vm.runInContext(fs.readFileSync(path.join(root,'js/power-schematic.js'),'utf8'),cxt);
{
 const distros = [configured(0,'D1'), configured(1,'D2'), configured(0,'D3')];
 const settings = cxt.normaliseDistro({...distros[1], schematicFeed:'direct', breakerList:'12 × RCD 63 A'});
 assert.equal(settings.schematicFeed,'direct');
 assert.equal(settings.breakerList,'12 × RCD 63 A');
 const sc = vm.createContext({app:{distros,socaNames:[]}, LampyDistro:D, distroOptions:catalogue, normaliseRcbo:cxt.normaliseRcbo,
   ensureProjectInfo:()=>({file:{projectName:'Example'},powerSupplies:[{name:'House',distros:[0,1,2]}]}),
   powerSheetRowsForRange:range=>Array.from({length:range.count*6},(_,i)=>({fixIds:[i===7?'101':'']})),
   normalisePowerSheetRow:row=>row, powerAuxRowsForRange:()=>[],
   cleanSocaName:(_,i)=>'Soca '+i, escapeAttr:cxt.escapeAttr, escapeHtml:cxt.escapeHtml});
 vm.runInContext(fs.readFileSync(path.join(root,'js/power-schematic.js'),'utf8'),sc);
 vm.runInContext(source('powerPdfActiveSocaIndexes'),sc);
 sc.view={classList:{add(){}},querySelector:()=>({addEventListener(){}})};
 sc.ranges=distros.map((d,idx)=>({d,idx,start:2*idx,count:2}));
 const draw=()=>{vm.runInContext('LampyPowerSchematic.render(view,ranges)',sc);return sc.view.innerHTML};
 const original=copy(distros);
 const linked=draw();
 assert.match(linked,/D1<\/b><small>Powerlock LOOPED out/);
 assert.match(linked,/D2<\/b><small>Powerlock LOOPED out/);
 assert.equal((linked.match(/class="psRoute"/g)||[]).length,1);
 assert.equal((linked.match(/class="psStage"/g)||[]).length,3);
 assert.equal((linked.match(/class="psProtection"/g)||[]).length,3);
 assert.equal((linked.match(/class="psBranch psOutput"><span class="psLead"><span class="psCable"/g)||[]).length,3);
 assert(!linked.includes('<table'));assert.deepEqual(copy(distros),original);
 Object.assign(distros[1],{schematicFeed:'direct',breakerList:'12 × RCD 63 A\nMCB <main>'});
 const split=draw();
 assert(!split.includes('D1</b><small>Powerlock LOOPED out'));assert(split.includes('D2</b><small>Powerlock LOOPED out'));
 assert.match(split,/12 × RCD 63 A<\/li><li>MCB &lt;main&gt;/);
 assert.equal((split.match(/class="psRoute"/g)||[]).length,2);
 assert(linked.includes('Soca 1</b>') && !linked.includes('Soca 0</b>'));
 optional(distros[0],'True 1');optional(distros[0],'63A 3Ph CEE Form');
 optional(distros[0],'63A 3Ph CEE Form');
 sc.powerAuxRowsForRange=()=>[{watts:['200']},{include:true,watts:[]},{watts:[]}];
 const aux=draw();assert(aux.includes('Aux Out 1</b>') && aux.includes('Aux Out 2</b>'));
 assert(!aux.includes('Aux Out 3</b>') && !aux.includes('63/3ø Output 1</b>'));
 distros[0].auxGroups[0].labels[2].bottom='Audio desk';
 distros[0].outputGroups[0].labels[0].text='Video rack';
 distros[2].feed={distroId:'D1',outletId:D.outlets(distros[0])[1].id};
 const active=draw();assert(active.includes('Audio desk') && active.includes('Video rack'));
 assert(active.includes('63/3ø Output 2</b>') && active.includes('Feeds <a href="#ps-distro-2">D3</a>'));
 for (const device of ['MCB 63A C 3P+N','Variable RCD with key switch']) {
   const entry='<li>63A 3Ph CEE Form — 1 × '+device+'</li>';
   assert(!aux.includes(entry),'Unused 63A output should hide '+device);
   assert(active.includes(entry),'Active 63A output should show '+device);
 }

 const model72=configured(0,'72-way breaker check');
 sc.app.distros=[model72];
 sc.ranges=[{d:model72,idx:0,start:0,count:model72.count}];
 const auxOutput=optional(model72,'16A CEE Form');
 const threePhaseOutput=optional(model72,'32A 3Ph CEE Form');
 model72.outputGroups[0].labels[0].text='Video rack';
 const socapex=model72.catalogue.type.outputs.find(output=>output.id==='socapex');
 for(const output of [socapex,auxOutput,threePhaseOutput]) assert.equal(output.breakers[0].residualCurrentMa,30);
 assert.equal(threePhaseOutput.breakers[0].currentA,32);
 for(const amps of [10,16]){
   model72.rcbo=amps+' Amp RCBO';
   const rendered=draw();
   const auxRating=auxOutput.breakers[0].currentA;
   const auxAmps=auxRating==='selectedRCBO'?amps:auxRating;
   assert(rendered.includes('<li>Socapex ways — 72 × RCBO '+amps+'A C 1P+N 30mA</li>'));
   assert(rendered.includes('<li>16A CEE Form — '+auxOutput.quantity+' × RCBO '+(auxAmps?auxAmps+'A ':'')+'C 1P+N 30mA</li>'));
   assert(rendered.includes('<li>32A 3Ph CEE Form — '+threePhaseOutput.quantity+' × RCBO 32A C 3P+N 30mA</li>'));
 }

 // Reopen earlier stock snapshots with the current protection list; keep project overrides.
 const output63=optional(model72,'63A 3Ph CEE Form');
 model72.outputGroups.at(-1).labels[0].text='Tour feed';
 const variable=output63.breakers.pop();
 const mcb='<li>63A 3Ph CEE Form — 1 × MCB 63A C 3P+N</li>';
 const rcd='<li>63A 3Ph CEE Form — 1 × Variable RCD with key switch</li>';
 socapex.breakers[0].residualCurrentMa='30mA';
 auxOutput.breakers[0].quantity='installedWays';
 threePhaseOutput.breakers[0].quantity='installedWays';
 threePhaseOutput.breakers[0].currentA='32 Amp';
 const savedBefore=copy(model72);
 const reopened=draw();
 for (const line of [mcb,rcd,'32A 3Ph CEE Form — 1 × RCBO 32A','16A CEE Form — 6 × RCBO']) assert(reopened.includes(line));
 assert(!reopened.includes('30mAmA'));
 assert.deepEqual(copy(model72),savedBefore);
 output63.breakers.push({...variable,type:'Variable RCB with key switch'});
 assert(draw().includes(rcd));
 output63.breakers[0].currentA=50;
 assert(draw().includes('MCB 50A C 3P+N') && !draw().includes(mcb));

 // The protection inventory uses installed hardware even when only one way is patched.
 for (const [i,type] of catalogue.distroType.entries()) {
   const model=configured(i,'Inventory check');
   sc.app.distros=[model];sc.ranges=[{d:model,idx:0,start:0,count:1}];
   assert.deepEqual(Object.keys(type.inputBreakers).sort(),[...(type.inputConnectorOptions || [type.inputConnector])].sort());
   for(const group of [...Object.values(type.inputBreakers),...type.outputs.map(output=>output.breakers)]) {
     assert(Array.isArray(group));
     for(const spec of group) assert(Object.hasOwn(spec,'Type') && !Object.hasOwn(spec,'curve'));
   }
   for(const amps of [10,16]){
     model.rcbo=amps+' Amp RCBO';
     model.breakerList='Existing note';
     const rendered=draw();
     assert(rendered.includes('Socapex ways — '+type.socapexes*6+' × RCBO '+amps+'A C 1P+N'));
     assert(rendered.includes('Existing note') && !rendered.includes('class="psBranch psOutput"'));
   }
 }
 // Older snapshots can read newly filled fields without modifying the saved project.
 const archived=configured(0,'Archive');sc.app.distros=[archived];sc.ranges=[{d:archived,idx:0,start:0,count:1}];
 const type=archived.catalogue.type;delete type.inputBreakers;
 for (const output of type.outputs) delete output.breakers;
 const current=copy(catalogue);sc.distroOptions=current;
 current.distroType[0].inputBreakers=[{type:'MCCB',currentA:400,poles:'3P'}];
 const auxDefinition=current.distroType[0].outputs.find(o=>o.connectorOptions?.includes('True 1'));
 auxDefinition.breakers=[{type:'RCBO',quantity:3,currentA:16,Type:'C',poles:'1P+N',residualCurrentMa:30}];
 assert(!draw().includes('True 1 —'));
 optional(archived,'True 1');
 const before=copy(archived),filled=draw();
 assert(filled.includes('Input — MCCB 400A 3P'));
 assert(filled.includes('Socapex ways — 72 × RCBO 16A C 1P+N'));
 assert(filled.includes('True 1 — 3 × RCBO 16A C 1P+N 30mA'));
 assert.deepEqual(copy(archived),before);
 type.inputBreakers=[{type:'RCBO',currentA:10,curve:'B'}];
 assert(draw().includes('Input — RCBO 10A B'));
 type.inputBreakers[0].Type='D';assert(draw().includes('Input — RCBO 10A D'));

 const selectable=configured(2,'Selectable inputs');
 sc.app.distros=[selectable];sc.ranges=[{d:selectable,idx:0,start:0,count:1}];
 for(const connector of selectable.catalogue.type.inputConnectorOptions){
   selectable.catalogue.type.inputBreakers[connector]=[];
 }
 const inputs=current.distroType[2].inputBreakers;
 inputs['Power Lock 3P + N + E']=[];
 inputs['63A 3Ph CEE Form']=[{type:'MCB',currentA:63}];
 inputs['125A 3Ph CEE Form']=[{type:'MCCB',currentA:125},{type:'RCD',residualCurrentMa:30}];
 const inputLines=()=>[...draw().matchAll(/<li>Input — ([^<]+)<\/li>/g)].map(m=>m[1]);
 assert.deepEqual(inputLines(),['MCB 63A']);
 selectable.inputConnector='125A 3Ph CEE Form';
 assert.deepEqual(inputLines(),['MCCB 125A','RCD 30mA']);
 selectable.inputConnector='PowerLock 3P + N + E';
 assert.deepEqual(inputLines(),[]);
 selectable.catalogue.type.inputBreakers['Power Lock 3P + N + E']=[{type:'Saved MCCB'}];
 assert.deepEqual(inputLines(),['Saved MCCB']);

}
// Both panes expose only the approved configuration fields, with catalogue output actions.
for(let i=0;i<5;i++)for(const draft of [false,true]){
 const d=configured(i),before=copy(d),markup=cxt.distroSettingsMarkup(d,draft),attribute=draft?'data-distro-draft':'data-single-distro';
 assert.deepEqual([...markup.matchAll(new RegExp(attribute+'="([^"]+)"','g'))].map(m=>m[1]),['name','type','wayMapping','inputConnector','rcbo','breakerList']);
 const labels=['Distro Name','Distro Type','Phase Mapping','Input Connector','Include P/Lock Adaptor?','>Supply</label>','>RCBO</label>','Additional Outputs','Aux Out Type','3ø Outs'];
 let previous=-1;for(const label of labels){const position=markup.indexOf(label);assert(position>previous,label);previous=position}
 for(const removed of ['Number of Socapexes','Input Supply','Feed Source','Circuit Voltage','Dimensions','Weight',' × Aux Outlets • ','readonly'])assert(!markup.includes(removed),removed);
 for(const key of ['name','supply','rcbo'])assert(markup.includes('<div class="full"><label for="'+(draft?'newDistro':'editDistro')+'-'+key+'">'));
 const definitions=d.catalogue.type.outputs.filter(o=>o.optional);
 assert.equal((markup.match(/data-distro-add=/g)||[]).length,definitions.length);
 for(const o of definitions)assert(markup.includes(o.phaseSource?'Add 3 Aux Outs':'Add '+o.quantity+' × '+o.connector));
 assert(markup.includes('No Source Assigned'));assert(markup.includes('value="supply:supply"'));assert(markup.includes('value="output:'));
 assert.deepEqual(copy(d),before,'Rendering must preserve hidden settings and outputs');
}
assert(!html.includes('outputQtyCustom'));assert(!html.includes('id="sheetStatus"'));
assert(!source('renderSingleDistroSettings').includes('toggleSingleDistroTableC3'));
assert(source('renderSingleDistroSettings').includes('distroSettingsMarkup(d,false)'));assert(source('renderDistroCards').includes('distroSettingsMarkup(distroDraft,true)'));
assert(html.includes('.distroSettingsLayout{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))'));
assert(html.includes('@media(max-width:480px){.distroSettingsLayout{grid-template-columns:minmax(0,1fr)}}'));
assert(cxt.distroSettingsMarkup(configured(4),true).includes('Add 3 Aux Outs'));
assert(!cxt.distroSettingsMarkup(configured(4),true).includes('Add 1 × 125A'));
for(const draft of [true,false]){const controls=cxt.distroSettingsMarkup(configured(0),draft);for(const rating of [32,63,125]){assert(controls.includes('>Add 1 × '+rating+'/3ø</button>'));assert(controls.includes('title="Add 1 × '+rating+'A 3Ph'));}assert(controls.includes('>P/Lock Adaptor?</button>'));assert(controls.includes('aria-label="Include P/Lock Adaptor?"'));}
assert(html.includes('.distroSettingsLayout .distroPlockControl{align-self:end}'));assert(html.includes('.distroSettingsLayout .btn{min-width:0;white-space:nowrap}'));assert(!html.includes('.distroSettingsLayout .btn{white-space:normal}'));
let saves=0,renders=0,alerts=[];cxt.persist=()=>saves++;cxt.render=()=>renders++;cxt.alert=m=>alerts.push(m);cxt.confirm=()=>true;cxt.ensureSocaData=()=>{};cxt.syncDistroSocapexCounts=(render,save)=>{assert.equal(render,false);assert.equal(save,false)};cxt.closeDistroSettings=()=>{cxt.distroDraft=null};cxt.renderDistroCards=()=>{};
add('saveDistroDraft','reviewedDistroFeed','distroChangeType','updateDistroDraftField','distroConnectionProblems','updateDistroField','removeDistro','removeOutputGroup','powerDistroConfiguration','blankPhaseTotals','addPhaseTotals','powerDistroOwnPhaseTotals','powerSheetPhaseTotals','powerSupplyTotals','powerSupplyWarningEntries','powerSupplyWarningMarkup','formatPhaseAmps','distroCardPhaseTotalsMarkup','supplyCardPhaseTotalsMarkup','phaseTotalsMarkup','powerSupplyCardMarkup','powerPhaseConnectorGraphic','powerPhaseLinkedGroupMarkup','distroTreeMarkup','powerFeedOverview','powerSuppliesMarkup','powerPhaseTotalsOverviewMarkup','powerPdfAssignedSupply','powerPdfDistroSummaryMarkup','preparePowerPdfTotals');
// A visible name edit and final creation retain all hidden catalogue/default data.
const hiddenDraft=cxt.createDistroDraft(),hiddenBefore=copy(hiddenDraft);cxt.distroDraft=hiddenDraft;
cxt.updateDistroDraftField({dataset:{distroDraft:'name'},value:'Renamed draft'});
assert.deepEqual(copy(cxt.distroDraft),{...hiddenBefore,name:'Renamed draft'});
const editBefore=copy(a),editSaves=saves;cxt.updateDistroField(0,{dataset:{distro:'name'},value:'Renamed saved'});
assert.deepEqual(copy(a),{...editBefore,name:'Renamed saved'});assert.equal(saves,editSaves+1);a.name=editBefore.name;saves=0;
const before=copy(cxt.app);cxt.distroDraft=cxt.createDistroDraft();const hiddenSaved=copy(cxt.distroDraft);assert.deepEqual(copy(cxt.app),before);assert.equal(saves,0);assert.equal(cxt.distroDraft.count,12);cxt.distroDraftSupplyId='supply:supply';cxt.saveDistroDraft();assert.equal(saves,1);assert.equal(cxt.app.distros.length,5);for(const key of ['input','voltage','count','catalogue'])assert.deepEqual(copy(cxt.app.distros[4][key]),hiddenSaved[key]);assert(info.powerSupplies[0].distros.includes(4));cxt.saveDistroDraft();assert.equal(saves,1);
cxt.distroCatalogueError='Invalid catalogue';assert.equal(cxt.createDistroDraft(),null);assert(cxt.distroSettingsMarkup(a,false).includes('role="alert"'));cxt.distroCatalogueError='';
cxt.app.distros=all=[a,b,c,e];info.powerSupplies[0].distros=[0];cxt.commitDistroFeed(b,'supply:supply',null);assert.equal(b.feed,null);assert(info.powerSupplies[0].distros.includes(1));b.feed={distroId:a.id,outletId:D.outlets(a)[0].id,adaptor:false};cxt.commitDistroFeed(b,'output:'+a.id+':'+b.feed.outletId,b.feed);assert(!info.powerSupplies[0].distros.includes(1));
cxt.distroRanges=()=>all.map((d,idx)=>({d,idx}));cxt.powerDistroOwnPhaseTotals=r=>own(r.d);assert.deepEqual(copy(cxt.powerSupplyTotals(info.powerSupplies[0],cxt.distroRanges())),{p1:10,p2:4,p3:8});
const live=cxt.powerPhaseTotalsOverviewMarkup(cxt.distroRanges());
// A distro page shows one card for its own feed load, including downstream loads, never its supply tree.
for(const range of cxt.distroRanges()){
 const pdf=cxt.powerPdfDistroSummaryMarkup(range,cxt.distroRanges());
 assert.equal(pdf,'<section class="powerPdfDistroSummary">'+cxt.phaseTotalsMarkup(range.d.name,cxt.powerSheetPhaseTotals(range))+'</section>');
 assert.equal((pdf.match(/class="powerPhaseSummary"/g)||[]).length,1);
 assert(!pdf.includes('powerPhaseConnectorGraphic'));assert(!pdf.includes('data-open-supply'));assert(!pdf.includes('<strong>Supply</strong>'));
}
const childPdf=cxt.powerPdfDistroSummaryMarkup(cxt.distroRanges()[1],cxt.distroRanges());
assert(childPdf.includes('5.00 A'));assert(!childPdf.includes('10.00 A'));
cxt.document={createElement:()=>({})};
const pdf=cxt.preparePowerPdfTotals(cxt.distroRanges()).innerHTML;
for(const text of ['A','B','C','E','A - 63/3ø','data-power-phase-links="2"']){assert(live.includes(text));assert(pdf.includes(text))}
assert(live.includes('data-open-supply'));assert(!pdf.includes('data-open-supply'));assert.equal((pdf.match(/powerPhaseConnectorGraphic/g)||[]).length,3);
cxt.document={createElement:()=>({})};assert.equal(cxt.preparePowerPdfTotals(cxt.distroRanges()).innerHTML,cxt.powerFeedOverview(cxt.distroRanges(),false));
info.powerSupplies=[];assert(cxt.powerPhaseTotalsOverviewMarkup(cxt.distroRanges()).includes('Unassigned Distros'));
let snapshot=copy(a);cxt.confirm=()=>false;assert.equal(cxt.distroChangeType(a,catalogue.distroType[4].value),false);assert.deepEqual(copy(a),snapshot);
cxt.confirm=()=>true;assert(cxt.distroChangeType(a,catalogue.distroType[4].value));assert.equal(a.count,2);assert.equal(b.feed,null);assert.equal(e.feed,null);assert(c.feed);assert.equal(a.outputGroups.length,0);
assert(source('powerPdfDomPdfBytes').includes('.powerFeedLabel,.powerFeedWarning'));assert(source('fitPowerPhaseLinkedGroup').includes(':scope > .powerPhaseConnectorGraphic'));assert(source('fitPowerPhaseLinkedGroup').includes('geometry.height/=scale'));assert(source('fitPowerPhaseLinkedGroups').includes('.reverse()'));
assert(!source('distroChangeType').includes('generated'));assert(!source('saveDistroDraft').includes('syncGeneratedLabelSnapshot'));
console.log('PASS: V51.4 catalogue quantities, mappings, persistent metadata, draft saves, feed graphs, totals, adapters and shared live/PDF trees.');
// Deletion, cancellation, stale selections and actual pane cleanup.
const p1=configured(0,'parent'),p2=configured(2,'child'),p3=configured(2,'grandchild');optional(p1,'63A 3Ph CEE Form');optional(p2,'63A 3Ph CEE Form');p2.inputConnector=p3.inputConnector='63A 3Ph CEE Form';p2.feed={distroId:p1.id,outletId:D.outlets(p1)[0].id};p3.feed={distroId:p2.id,outletId:D.outlets(p2)[0].id};
cxt.app.distros=[p1,p2,p3];all=cxt.app.distros;info.powerSupplies=[];cxt.app.collapsed={soca:new Set(),previews:new Set()};cxt.outputGroup=(d,g)=>d.outputGroups[g];cxt.outputPreviewKey=(d,g)=>d+'_'+g;cxt.closeSingleDistroSettings=()=>{};cxt.cleanupPowerSupplyDistroIndexes=()=>{};cxt.renderSingleDistroSettings=()=>{};
let initial=copy(all),savedBefore=saves;cxt.confirm=()=>false;cxt.removeOutputGroup(0,0);assert.deepEqual(copy(all),initial);assert.equal(saves,savedBefore);
cxt.confirm=()=>true;cxt.removeOutputGroup(0,0);assert.equal(p2.feed,null);assert(p3.feed);assert.equal(saves,savedBefore+1);assert.equal(p2.outputGroups.length,1);
cxt.removeDistro(1);assert.equal(p3.feed,null);assert.equal(cxt.app.distros.length,2);assert.equal(saves,savedBefore+2);
const pane={classList:{remove:()=>{},add:()=>{}}};cxt.$=()=>pane;add('closeDistroSettings');cxt.distroDraft=cxt.createDistroDraft();initial=copy(cxt.app);cxt.closeDistroSettings();assert.equal(cxt.distroDraft,null);assert.deepEqual(copy(cxt.app),initial);assert.equal(saves,savedBefore+2);
cxt.distroDraft=cxt.createDistroDraft();cxt.distroDraft.feed={distroId:'removed',outletId:'removed'};cxt.saveDistroDraft();assert.equal(saves,savedBefore+2);assert(alerts.at(-1).includes('missing'));
// Retain Aux names after deleting an earlier batch and then adding again.
const numbered=configured();optional(numbered,'True 1');optional(numbered,'True 1');numbered.auxGroups.splice(0,1);optional(numbered,'True 1');const names=numbered.auxGroups.flatMap(g=>g.labels.map(l=>l.top));assert.equal(new Set(names).size,names.length);assert.equal(names.at(-1),'Aux Out 9');
// Persisted connections are validated before project loading commits state.
assert.throws(()=>Core.validateProject({distros:[{id:'bad',count:1,feed:{distroId:'missing',outletId:'missing'}}]}),/missing/);
const rootFeed=configured(0,'root'),childFeed=configured(2,'child');optional(rootFeed,'63A 3Ph CEE Form');childFeed.inputConnector='63A 3Ph CEE Form';childFeed.feed={distroId:rootFeed.id,outletId:D.outlets(rootFeed)[0].id};assert.doesNotThrow(()=>Core.validateProject({distros:[rootFeed,childFeed]}));
// Connector positioning uses immediate cards, accounting for a scaled ancestor.
add('powerPhaseConnectorGeometry','fitPowerPhaseLinkedGroup');
function element(){return {attrs:{},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]},toggleAttribute(k,v){if(v)this.attrs[k]='';else delete this.attrs[k]}}}
const supplyLine=element(),trunk=element(),branches=[0,1].map(()=>{const line=element(),arrow=element();return {...element(),line,arrow,querySelector:q=>q==='line'?line:arrow}}),svg={style:{},...element(),querySelector:q=>q.includes('supply-line')?supplyLine:trunk,querySelectorAll:()=>branches};
const cardRect=[{top:110,height:30},{top:150,height:50}],cards=cardRect.map(r=>({matches:()=>false,getBoundingClientRect:()=>r}));
const group={offsetWidth:600,dataset:{},getBoundingClientRect:()=>({top:100,height:110,width:300}),querySelector:q=>q.includes('Graphic')?svg:{getBoundingClientRect:()=>({top:125,height:40})},querySelectorAll:()=>cards};
cxt.fitPowerPhaseLinkedGroup(group);assert.deepEqual(branches.map(b=>b.line.attrs.y1),[50,150]);assert.equal(supplyLine.attrs.y1,90);assert.equal(trunk.attrs.y1,50);assert.equal(trunk.attrs.y2,150);assert.equal(svg.style.height,'220px');
// V51.6 live output deletion reuses the confirmed, feed-aware group removal.
assert(source('powerOutputSheetMarkup').includes('data-power-remove-output="${groupIndex}"'));
assert(source('powerOutputSheetMarkup').includes('data-power-remove-output-index="${index}"'));
assert(source('renderPowerSheetView').includes('removeSingleOutput(range.idx,Number(button.dataset.powerRemoveOutput),Number(button.dataset.powerRemoveOutputIndex))'));
assert(source('preparePowerPdfView').includes("view.querySelectorAll('.powerOutletAction').forEach(cell=>cell.remove())"));
assert(source('bindDistroSettings').includes('preservePowerViewScroll(()=>{if(draft)renderDistroCards()'));
// Simulate the page and pane collapsing during a rebuild and subsequent layout frames.
const frames=[],scrollElement=(parent=null)=>({parentElement:parent,isConnected:true,scrollLeft:3,scrollTop:480,style:{minHeight:''},offsetHeight:900,firstElementChild:{},scrollTo(p){this.scrollLeft=p.left;this.scrollTop=p.top;assert.equal(p.behavior,'instant')}});
const outer=scrollElement(),sheetScroll=scrollElement(outer),paneScroll=scrollElement();let wx=7,wy=800;
const scrollContext=vm.createContext({Map,window:{get scrollX(){return wx},get scrollY(){return wy},scrollTo(p){wx=p.left;wy=p.top;assert.equal(p.behavior,'instant')}},document:{querySelectorAll:()=>[paneScroll]},$:()=>sheetScroll,activeSheetTab:'powerSheet',activePowerDistro:0,requestAnimationFrame:fn=>frames.push(fn),prepareLiveResponsiveTargets:()=>{},fitLiveResponsiveLayouts:()=>{},fitPowerPhaseLinkedGroups:()=>{}});
vm.runInContext(source('preservePowerViewScroll'),scrollContext);
scrollContext.preservePowerViewScroll(()=>{assert.equal(sheetScroll.style.minHeight,'900px');sheetScroll.firstElementChild={};outer.scrollTop=sheetScroll.scrollTop=paneScroll.scrollTop=0;wy=0});
assert.equal(wy,800);assert.equal(wx,7);for(const el of [outer,sheetScroll,paneScroll])assert.equal(el.scrollTop,480);assert.equal(sheetScroll.style.minHeight,'');
while(frames.length){wy=0;frames.shift()();assert.equal(wy,800)}
scrollContext.preservePowerViewScroll(()=>{});scrollContext.activeSheetTab='home';wy=40;frames.shift()();assert.equal(wy,40,'Do not restore a stale page after navigation');
assert.throws(()=>scrollContext.preservePowerViewScroll(()=>{throw Error('Cancelled update')}),/Cancelled/);assert.equal(sheetScroll.style.minHeight,'');
// Inclusion commits once and retains colours, with rendering inside the scroll guard.
let includeSaves=0,includeRenders=0,inGuard=false,retained=0;const includeRows=[{include:false}];
const includeContext=vm.createContext({parseInt,powerAuxRowsForRange:()=>includeRows,retainPowerAuxColourSettings:()=>retained++,persist:()=>includeSaves++,distroRanges:()=>[],preservePowerViewScroll:fn=>{inGuard=true;fn();inGuard=false},renderPowerSheetView:()=>{assert(inGuard);includeRenders++}});
vm.runInContext(source('togglePowerAuxInclude'),includeContext);const includeButton={dataset:{powerAuxInclude:'0'},closest:()=>({})};
includeContext.togglePowerAuxInclude({},includeButton);assert(includeRows[0].include);includeContext.togglePowerAuxInclude({},includeButton);assert(!includeRows[0].include);assert.equal(includeSaves,2);assert.equal(includeRenders,2);assert.equal(retained,2);
console.log('PASS: V51.6 output deletion controls, PDF exclusion, scroll restoration and Include save-once behaviour.');
// Colour commits must use the same scroll guard before any preview/layout update.
scrollContext.activeSheetTab='powerSheet';wx=7;wy=800;
let colourCommits=0,colourRenders=0;
scrollContext.updateSocaMeta=()=>{colourCommits++;wy=0};
scrollContext.distroRanges=()=>[];
scrollContext.renderPowerSheetView=()=>{colourRenders++;sheetScroll.firstElementChild={};wy=0};
vm.runInContext(source('updatePowerSocaColour'),scrollContext);
for(const key of ['c1','c2','c3']){
 scrollContext.updatePowerSocaColour({dataset:{powerSocaColour:'0',powerSocaColourKey:key}});
 assert.equal(wy,800);assert.equal(wx,7);
 while(frames.length){wy=0;frames.shift()();assert.equal(wy,800)}
}
assert.equal(colourCommits,3);assert.equal(colourRenders,3);
scrollContext.updatePowerSocaColour({dataset:{powerSocaColour:'bad',powerSocaColourKey:'c1'}});
assert.equal(colourCommits,3);
let pickerFocus,hidden=0;const pickerEvents=[];
const pickerInput={disabled:false,focus:options=>{pickerFocus=options},dispatchEvent:event=>pickerEvents.push(event.type)};
const pickerContext=vm.createContext({document:{activeElement:null},activeColourInput:pickerInput,Event:class{constructor(type){this.type=type}},colourInputAllowsBlank:()=>true,styleColourTextInput:()=>{},colourInputFallback:()=>'',colourTextToHex:value=>value,setColourTextInput:(input,value)=>input.value=value,hideColourMenu:()=>hidden++});
vm.runInContext(source('chooseColourOption'),pickerContext);
for(const value of ['Red','']){pickerContext.chooseColourOption(value);assert.equal(pickerFocus.preventScroll,true);assert.equal(pickerInput.value,value)}
assert.deepEqual(pickerEvents,['input','change','input','change']);assert.equal(hidden,2);
console.log('PASS: three Power Socapex colours preserve scroll through rebuild/layout frames; palette selection and clearing focus without scrolling.');
// V51.7 single-row deletion preserves sibling outlets, labels, identities and feeds.
add('removeSingleOutput','removeAuxGroup','sortedPowerOutputGroups');
const deletionParent=configured(0,'delete-parent'),deletionChild=configured(2,'delete-child'),otherChild=configured(2,'other-child');
for(let i=0;i<3;i++)optional(deletionParent,'63A 3Ph CEE Form');
deletionParent.outputGroups=copy(deletionParent.outputGroups.map(g=>cxt.normaliseOutputGroup(g)));
const outputIds=D.outlets(deletionParent).map(o=>o.id);deletionChild.feed={distroId:deletionParent.id,outletId:outputIds[1]};otherChild.feed={distroId:deletionParent.id,outletId:outputIds[2]};
cxt.app.distros=[deletionParent,deletionChild,otherChild];const siblings=copy(deletionParent.outputGroups[0].labels);let priorSaves=saves;
cxt.confirm=()=>false;cxt.removeSingleOutput(0,0,1);assert.deepEqual(copy(deletionParent.outputGroups[0].labels),siblings);assert.equal(saves,priorSaves);assert(deletionChild.feed);
let prompt='';cxt.confirm=message=>{prompt=message;return true};cxt.removeSingleOutput(0,0,1);
assert(prompt.includes('delete-child'));assert(!prompt.includes('other-child'));assert.equal(deletionChild.feed,null);assert.equal(otherChild.feed.outletId,outputIds[2]);
assert.equal(saves,priorSaves+1);assert.equal(deletionParent.outputGroups[0].qty,2);assert.deepEqual(copy(deletionParent.outputGroups[0].labels),[siblings[0],siblings[2]]);
assert.deepEqual(copy(cxt.normaliseDistro(deletionParent).outputGroups[0].labels),[siblings[0],siblings[2]]);
cxt.removeSingleOutput(0,0,0);assert.equal(deletionParent.outputGroups[0].qty,1);cxt.removeSingleOutput(0,0,0);assert.equal(deletionParent.outputGroups.length,0);assert.equal(otherChild.feed,null);
priorSaves=saves;cxt.removeSingleOutput(0,0,0);assert.equal(saves,priorSaves);
const ordered={outputGroups:[{type:'125/3ø'},{type:'32/3ø'},{type:'Custom'},{type:'63/3ø'},{type:'32/3ø',connector:'32A 3Ph CEE Form'}]},beforeOrder=copy(ordered);
assert.deepEqual(copy(cxt.sortedPowerOutputGroups(ordered).map(o=>o.groupIndex)),[1,4,3,0,2]);assert.deepEqual(ordered,beforeOrder);
// Rendered output order retains original edit/delete indexes; every row has its own action.
const rowContext=vm.createContext({escapeHtml:cxt.escapeHtml,escapeAttr:cxt.escapeAttr,outputGroupCount:d=>d.outputGroups.length,outputGroup:(d,g)=>d.outputGroups[g],powerExtraLabelCellMarkup:()=>'<td>Label</td>',powerExtraColourCellMarkup:()=>'<td>Colours</td>'});
vm.runInContext(source('sortedPowerOutputGroups')+';'+source('powerOutputSheetMarkup'),rowContext);
const rowGroups=beforeOrder.outputGroups.map((g,i)=>({...g,qty:i===0?2:1,labels:Array.from({length:i===0?2:1},()=>({text:'Keep'}))}));
const rowMarkup=rowContext.powerOutputSheetMarkup({idx:0,d:{outputGroups:rowGroups}});
assert.deepEqual([...rowMarkup.matchAll(/data-power-remove-output="(\d+)"/g)].map(m=>Number(m[1])),[1,4,3,0,0,2]);assert.equal((rowMarkup.match(/data-power-remove-output-index=/g)||[]).length,6);
assert(!rowMarkup.includes('output group'));assert(source('powerSheetAuxRowMarkup').includes('rowspan="3"'));assert(source('powerSheetAuxRowMarkup').includes('way===0?'));
assert(source('renderPowerSheetView').includes('removeAuxGroup(range.idx,Number(button.dataset.powerRemoveAux))'));
// Aux group deletion removes only its three load rows and labels, and saves once.
const auxD=configured();optional(auxD,'True 1');optional(auxD,'True 1');cxt.app.distros=[auxD];const auxBefore=copy(auxD.auxGroups),loadRows=Array.from({length:12},(_,i)=>({id:i,include:true,watts:[i]}));
info.powerAuxSheets={'0':copy(loadRows)};cxt.powerSheetKey=()=> '0';cxt.auxPreviewKey=(d,g)=>d+'_'+g;priorSaves=saves;cxt.confirm=()=>false;cxt.removeAuxGroup(0,1);assert.equal(saves,priorSaves);assert.deepEqual(copy(auxD.auxGroups),auxBefore);
cxt.confirm=()=>true;cxt.removeAuxGroup(0,1);assert.equal(saves,priorSaves+1);assert.deepEqual(copy(auxD.auxGroups),[auxBefore[0],...auxBefore.slice(2)]);assert.deepEqual(copy(info.powerAuxSheets['0']),[...loadRows.slice(0,3),...loadRows.slice(6)]);
console.log('PASS: V51.7 per-output deletion, sibling feed retention, rating ordering and three-outlet Aux deletion.');
// V51.8 adaptor guidance uses connector identity rather than supply current rating.
for(const value of ['32A 3ø','32A 3Ph CEE Form','32/3ø'])assert.equal(D.connectorPresentation(value).label,'32/3ø');
assert.equal(D.connectorKey('200A Powerlock 3P + N + E'),D.connectorKey('PowerLock 3P + N + E'));assert.equal(D.connectorPresentation('Custom / Multiple Supply Required'),null);
const feedParent=configured(0,'source'),feedChild=configured(2,'receiver');optional(feedParent,'32A 3Ph CEE Form');feedChild.inputConnector='63A 3Ph CEE Form';
cxt.app.distros=[feedParent];info.powerSupplies=[{id:'known',name:'Known',input:'32A 3ø',distros:[]},{id:'unknown',input:'Custom / Multiple Supply Required',distros:[]}];
const feedValue='output:source:'+D.outlets(feedParent)[0].id;let confirmCount=0;cxt.confirm=()=>{confirmCount++;return false};
assert.equal(cxt.reviewedDistroFeed(feedChild,feedValue).adaptor,true);assert.equal(confirmCount,0);
assert.equal(cxt.distroAdaptorPresentation(feedChild,feedValue).note,'Adaptor Required - 32/3ø > 63/3ø');
assert.equal(cxt.distroAdaptorPresentation(feedChild,'supply:known').description,'32/3ø > 63/3ø');
assert(cxt.distroAdaptorPresentation(feedChild,'supply:unknown').unknown);assert.equal(cxt.distroAdaptorPresentation(feedChild,''),null);
const matching={...feedChild,inputConnector:'32A 3Ph CEE Form'};assert.equal(cxt.reviewedDistroFeed(matching,feedValue).adaptor,false);assert.equal(cxt.distroAdaptorNoteMarkup(matching,feedValue),'');
assert(cxt.distroAdaptorNoteMarkup(feedChild,feedValue).includes('32/3ø &gt; 63/3ø'));
// Changing a draft resets only draft outputs and silently clears an invalid source.
cxt.distroDraft=cxt.createDistroDraft();optional(cxt.distroDraft,'True 1');cxt.distroDraft.feed=cxt.reviewedDistroFeed(cxt.distroDraft,feedValue);cxt.distroDraftSupplyId=feedValue;
const projectBefore=copy(cxt.app),saveBeforeDraft=saves;cxt.distroChangeType(cxt.distroDraft,catalogue.distroType[4].value,true);
assert.equal(confirmCount,0);assert.equal(cxt.distroDraft.auxGroups.length,0);assert.equal(cxt.distroDraft.count,2);assert.deepEqual(copy(cxt.app),projectBefore);assert.equal(saves,saveBeforeDraft);
const alertBefore=alerts.length;cxt.distroDraft.voltage='208V';cxt.distroChangeType(cxt.distroDraft,catalogue.distroType[0].value,true);
assert.equal(cxt.distroDraft.feed,null);assert.equal(cxt.distroDraftSupplyId,'');assert(cxt.distroDraftFeedNotice.includes('voltages'));assert.equal(alerts.length,alertBefore);assert.equal(confirmCount,0);
assert(cxt.distroSettingsMarkup(cxt.distroDraft,true).includes(cxt.distroDraftFeedNotice));
// Existing saved configurations still require destructive-change confirmation.
cxt.distroDraft=null;const savedType=copy(feedParent);assert.equal(cxt.distroChangeType(feedParent,catalogue.distroType[4].value),false);assert.equal(confirmCount,1);assert.deepEqual(copy(feedParent),savedType);
assert(html.includes('#distroSettingsModal .btn,#singleDistroSettingsModal .btn{height:35px;min-height:35px;font-size:14px;line-height:1;font-weight:800;'));
// Mixed connector group headings and the legacy fallback survive export preparation.
const auxContext=vm.createContext({powerAuxRowsForRange:()=>Array.from({length:9},()=>({include:false})),powerSheetAuxRowMarkup:()=>'<tr></tr>',escapeHtml:cxt.escapeHtml});
vm.runInContext(source('powerAuxSheetMarkup'),auxContext);const auxMarkup=auxContext.powerAuxSheetMarkup({d:{auxGroups:[{connector:'16A CEE Form'},{connector:'True 1'},{}]}});
for(const heading of ['Aux Outlets - 16A CEE Form','Aux Outlets - True 1','Aux Outlets - Connector unspecified'])assert(auxMarkup.includes(heading));
assert.equal((auxMarkup.match(/powerAuxGroupBlock/g)||[]).length,3);assert(source('preparePowerPdfView').includes("if(!block.querySelector('.powerAuxSheet'))block.remove()"));
assert(source('powerPdfDomPdfBytes').includes(".powerAuxGroupBlock>h3,.powerOutputSection>h3"));
// Execute export composition: one local card per distro and one final supply overview, for every supply count.
{
 let ranges=[],supplies=[],records=[],finished=0,fanOutCalls=0;
 const pages={set innerHTML(value){assert.equal(value,'');records=[]}};
 const pdfContext=vm.createContext({
  powerPdfMode:'power',powerPdfShowUnusedSocas:false,
  $:id=>id==='powerPdfPages'?pages:{},syncPowerPdfUnusedSocaControl:()=>{},
  distroRanges:()=>ranges,powerPdfPaperDimensions:()=>({}),
  ensureProjectInfo:()=>({powerSupplies:supplies}),
  powerPdfSourceViews:()=>ranges.map(range=>({range,view:{cloneNode:()=>({})}})),
  trimSocaPageColumns:()=>{},
  powerSheetRowsForRange:range=>Array.from({length:range.count*6},()=>({fixIds:["1"]})),powerPdfActiveSocaIndexes:range=>range.active, powerPdfContentWouldOverflow:()=>false,fitPowerPdfContent:()=>{},
  powerHasActiveAuxRows:range=>range.aux,outputGroupCount:d=>d.outputs||0,
  preparePowerPdfView:(view,range,group,count,showTotals,rowMode='soca')=>{
   assert.equal(showTotals,false);return {kind:rowMode,id:range.d.id,group:Array.from(group),querySelector:()=>({})};
  },
  appendPowerPdfPreviewPage:(host,d,view,options)=>{
   const record={kind:options.totals?'totals':view.kind,view,options};records.push(record);return record;
  },
  appendPowerPdfDistroSummary:(host,d,page,range)=>{records.push({kind:'distro',id:range.d.id});return page},
  appendEmptyPowerPdfPage:()=>records.push({kind:'empty'}),
  document:{createElement:()=>({})},powerFeedOverview:input=>JSON.stringify(input.map(range=>range.d.id)),
  powerPdfHeaderMarkup:()=>({}),finishPowerPdfPreview:()=>finished++,renderFanOutPdfPreview:()=>fanOutCalls++
 });
 // Also load the old predicate when present so this regression demonstrates the former single-supply omission.
 if(html.includes('function powerPdfNeedsTotalsPage('))vm.runInContext(source('powerPdfNeedsTotalsPage'),pdfContext);
 for(const name of ['preparePowerPdfTotals','appendSocaPdfPages','renderPowerPdfPreview'])vm.runInContext(source(name),pdfContext);
 for(const supplyCount of [0,1,2])for(const showUnused of [false,true]){
  supplies=Array.from({length:supplyCount},()=>({}));pdfContext.powerPdfShowUnusedSocas=showUnused;
  ranges=[{idx:0,d:{id:'A',outputs:1},count:9,active:[0,1,2,3,4,8],aux:true},{idx:1,d:{id:'B'},count:2,active:[],aux:true},{idx:2,d:{id:'C'},count:0,active:[],aux:false}];
  pdfContext.renderPowerPdfPreview();
  assert.equal(records.filter(record=>record.kind==='totals').length,1,'Exactly one supply overview');
  assert.equal(records.at(-1).kind,'totals','Supply overview follows every distro and extras page');
  assert.equal(records.at(-1).view.innerHTML,'["A","B","C"]');
  assert.equal(records.at(-1).options.extraClass,'powerPdfTotalsPage');assert.equal(records.at(-1).options.fullHeader,true);
  assert.deepEqual(records.filter(record=>record.kind==='distro').map(record=>record.id),['A','B','C']);
  assert.equal(records.filter(record=>record.kind==='extras').length,2);
  const aRows=records.filter(record=>record.kind==='soca'&&record.view.id==='A');
  assert.equal(aRows.length,showUnused?3:2);assert.equal(aRows[0].options.fullHeader,true);assert(aRows.slice(1).every(record=>!record.options.fullHeader));
  assert.deepEqual(aRows.flatMap(record=>record.view.group),showUnused?[0,1,2,3,4,5,6,7,8]:[0,1,2,3,4,8]);
 }
 // A change in load does not split the selected Socapexes into separate tables.
 ranges=[{idx:0,d:{id:'mixed'},count:5,active:[0,1,2,3,4]}];
 pdfContext.renderPowerPdfPreview();
 assert.deepEqual(records.filter(r=>r.kind==='soca').map(r=>r.view.group),[[0,1,2,3],[4]]);
 ranges=[];pdfContext.renderPowerPdfPreview();assert.deepEqual(records.map(record=>record.kind),['empty']);
 const before=records;pdfContext.powerPdfMode='fanOut';pdfContext.renderPowerPdfPreview();assert.equal(fanOutCalls,1);assert.equal(records,before);assert.equal(finished,8);
}
// Dropping the last, denser Socapex during pagination must narrow the same table again.
{
 const ctx=vm.createContext({});
 vm.runInContext(source('trimSocaPageColumns'),ctx);
 function fields(selector){
  const roles=['fixId','fixType','position','watts'];
  const groups=Object.fromEntries(roles.map(role=>[selector(role),Array.from({length:4},()=>({remove(){this.removed=true}}))]));
  return {querySelectorAll:key=>(groups[key]||[]).filter(cell=>!cell.removed)};
 }
 const body=[1,2,1,3].flatMap(count=>Array.from({length:6},()=>({...fields(role=>'.'+role+'Col'),dataset:{pdfFixtureCount:String(count)}})));
 const table={...fields(role=>'col[data-power-width-column="'+role+'"]'),tHead:fields(role=>'.'+role+'Col'),tBodies:[{rows:body}],dataset:{pdfSlots:'4'},pdfSizedWidth:1024};
 for(const count of [3,2,1]){
  ctx.trimSocaPageColumns(table);
  assert.equal(table.dataset.pdfSlots,String(count));assert.equal(table.pdfSizedWidth,undefined);
  for(const role of ['fixId','fixType','position','watts']){
   assert.equal(table.querySelectorAll('col[data-power-width-column="'+role+'"]').length,count);
   assert.equal(table.tHead.querySelectorAll('.'+role+'Col').length,count);
   assert(body.every(row=>row.querySelectorAll('.'+role+'Col').length===count));
  }
  body.splice(count===3?18:6);
 }
}
console.log('PASS: distro-only phase cards and one final supply overview for zero, one or multiple supplies, paginated Socapex, extras and empty exports.');
console.log('PASS: V51.8 three-outlet batches, inline adaptor guidance, quiet draft types, connector headings and final Supply PDF totals.');
// Catalogue load failures clear old choices and keep creation disabled.
add('normaliseDistroOptions','loadDistroOptions');cxt.distroDraft=null;cxt.activeSingleDistro=null;cxt.DISTRO_OPTIONS_URL='json/distro_options.json';cxt.$=()=>({textContent:''});cxt.console={warn:()=>{}};cxt.fetchJSONWithFallback=async()=>{throw Error('Unreadable catalogue')};
(async()=>{await cxt.loadDistroOptions();assert.match(cxt.distroCatalogueError,/Unreadable catalogue/);assert.equal(cxt.distroOptions.distroType.length,0);assert.equal(cxt.createDistroDraft(),null);cxt.fetchJSONWithFallback=async()=>raw;await cxt.loadDistroOptions();assert.equal(cxt.distroCatalogueError,'');assert.equal(cxt.createDistroDraft().count,12);console.log('PASS: V51.4 output deletion, draft cancellation, stale feeds, load validation and measured scaled connectors.');})().catch(error=>{console.error(error);process.exitCode=1});
