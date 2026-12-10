const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
// Documentation follows the current major release, including during point releases.
const root=require('path').resolve(__dirname,'..')+'/',html=fs.readFileSync(root+'index.html','utf8');
const documentationMajor=html.match(/const VERSION='([^']+)'/)[1].split('.')[0];
require('./release-documentation.cjs');
require('./global-interface.cjs');
const appVersion=html.match(/^const VERSION='([^']+)';$/m)?.[1];
assert(appVersion,'Application version declaration is missing');
function source(name){const start=html.search(new RegExp('(?:async )?function '+name+'\\('));assert(start>=0,name);for(let end=html.indexOf('}',start);end>=0;end=html.indexOf('}',end+1)){const s=html.slice(start,end+1);try{new Function('return ('+s+')');return s}catch{}}throw Error(name)}
const c=vm.createContext({console,TextEncoder,TextDecoder,Uint8Array,crypto:require('crypto').webcrypto,btoa,atob,VERSION:'32'});
function add(...names){for(const name of names)vm.runInContext(source(name),c)}
add('unmanagedSwitchReference','setUnmanagedSwitchVlan','networkDeviceAllowsIp','escapeJsAttr','safeEncodeURIComponent','deviceConfigSortHeader','deviceConfigTableSortState','deviceConfigHeaderKey');
vm.runInContext('const deviceConfigTableSorts=new Map();',c);
// V32.2 header/rack regression checks: bounds, recovery, scheduling and layout variants.
add('applicationTitleFontSize');
assert.equal(c.applicationTitleFontSize(1000,size=>size*10),28);
assert.equal(c.applicationTitleFontSize(50,size=>size*10),8);
assert(c.applicationTitleFontSize(200,size=>size*10)>=19.9&&c.applicationTitleFontSize(200,size=>size*10)<=20);
assert.equal(c.applicationTitleFontSize(280,size=>size*10),28);
assert.equal(c.applicationTitleFontSize(0,size=>size*10),8);
assert.match(html,/grid-template-columns:240px minmax\(0,1fr\) 400px/);
assert.match(html,/\.top \.topLogoGroup\{width:240px;max-width:100%\}/);
assert.match(html,/\.topActions\{display:grid;grid-template-columns:minmax\(0,165px\) max-content;[^}]*width:400px;[^}]*gap:4px/);
assert.match(html,/\.reportIssueBtn\{border:2px solid #111;[^}]*border-radius:60px;padding:8px 8px/);
assert.match(html,/\.tourLogoSlot\{[^}]*width:165px/);
assert.match(html,/\.topTitle h1\{[^}]*white-space:nowrap;[^}]*line-height:1\.05/);
assert.match(html,/@media\(max-width:900px\)\{\.top\{grid-template-columns:1fr/);
for(const [selector,columns] of [['.rackWorkspace','375px 690px 360px'],['.rackWorkspace.libraryClosed','1065px 360px'],['.rackWorkspace.settingsClosed','375px 1056px'],['.rackWorkspace.libraryClosed.settingsClosed','1400px']]){
 const rule=html.slice(html.indexOf(selector+'{')).split('}')[0];assert.equal(rule.split('grid-template-columns:')[1].split(';')[0],columns);
}
assert.match(html,/\.rackCard\{width:690px/);assert.match(html,/\.rackSettingsCard\{width:360px/);assert.match(html,/\.rackDeviceLibraryCard\{width:375px/);
assert.match(html,/\.rackWorkspaceHeader\{[^}]*grid-template-columns:minmax\(0,1fr\) minmax\(160px,1fr\) max-content/);
assert.match(html,/\.rackPopoutBody \.rackCard\{width:100%;height:calc\(100vh - 24px\)/);
const titleCallbacks=[],titleEvents=[],titleElement={parentElement:{clientWidth:200,getBoundingClientRect:()=>({left:100})},textContent:'Project ~ Home',style:{}};
const titleContext=vm.createContext({$:()=>titleElement,getComputedStyle:()=>({fontStyle:'normal',fontWeight:'700',fontFamily:'Arial',letterSpacing:'normal'}),document:{createElement:()=>({getContext:()=>({font:'',measureText(){return {width:parseFloat(this.font.split(' ')[2])*10}}})}),fonts:{ready:{then:fn=>titleEvents.push(fn)},addEventListener:(event,fn)=>titleEvents.push(fn)}},window:{addEventListener:(event,fn)=>titleEvents.push(fn)},ResizeObserver:class{constructor(fn){this.callback=fn}observe(element){this.element=element}},requestAnimationFrame:fn=>{titleCallbacks.push(fn);return titleCallbacks.length}});
vm.runInContext('let applicationTitleFitFrame=0,applicationTitleFitStarted=false,applicationTitleResizeObserver=null;',titleContext);
titleContext.document.documentElement={clientWidth:1000};titleContext.layoutTextMeasure=()=>()=>280;
for(const name of ['applicationTitleFontSize','applicationTitlePlacement','fitApplicationTitle','scheduleApplicationTitleFit'])vm.runInContext(source(name),titleContext);
titleContext.scheduleApplicationTitleFit();titleContext.scheduleApplicationTitleFit();assert.equal(titleCallbacks.length,1);assert.equal(titleEvents.length,3);
titleCallbacks[0]();assert(parseFloat(titleElement.style.fontSize)>=19.9);assert.equal(titleElement.title,'Project ~ Home');
titleElement.parentElement.clientWidth=500;titleContext.scheduleApplicationTitleFit();titleCallbacks[1]();assert.equal(titleElement.style.fontSize,'28px');
titleElement.parentElement.clientWidth=50;titleContext.scheduleApplicationTitleFit();titleCallbacks[2]();assert.equal(titleElement.style.fontSize,'8px');assert.equal(titleElement.style.whiteSpace,'normal');assert.equal(titleElement.style.overflow,'visible');
add('applicationTitlePlacement','consoleTableScale');
assert.deepEqual(JSON.parse(JSON.stringify(c.applicationTitlePlacement(100,800,1000,200))),{width:200,offset:300});
assert.deepEqual(JSON.parse(JSON.stringify(c.applicationTitlePlacement(100,300,1000,200))),{width:200,offset:50});
assert.equal(c.consoleTableScale([100,100],402),2);assert.equal(c.consoleTableScale([100,100],100),1);assert.equal(c.consoleTableScale([0,0],100),1);
for(const available of [1000,1600,2400]){const widths=[20,60,130,60,100,110,110,80,70,90,80,70,80,85,80,120],total=widths.reduce((a,b)=>a+b,0)+2,scale=c.consoleTableScale(widths,available);assert(Math.abs(total*scale-Math.max(total,available+2))<0.0001)}
assert.match(source('applyDeviceConfigTableWidths'),/control&&table\.dataset\.consoleTable==='true'\?String\(consoleTableScale/);
const scaleTable={dataset:{consoleTable:'true'},style:{},classList:{add(){}},querySelector:()=>({children:[{style:{}},{style:{}}]}),querySelectorAll:()=>[]},scaleContext=vm.createContext({});
for(const name of ['consoleTableScale','applyDeviceConfigTableWidths'])vm.runInContext(source(name),scaleContext);
scaleContext.applyDeviceConfigTableWidths({table:scaleTable,widths:[100,100],hidden:[false,false],available:402});assert.equal(scaleTable.style.width,'202px');assert.equal(scaleTable.style.zoom,'2');
scaleContext.applyDeviceConfigTableWidths({table:scaleTable,widths:[100,100],hidden:[false,false],available:100});assert.equal(scaleTable.style.zoom,'1');
scaleTable.dataset.consoleTable='false';scaleContext.applyDeviceConfigTableWidths({table:scaleTable,widths:[100,100],hidden:[false,false],available:402});assert.equal(scaleTable.style.zoom,'');
for(const removed of ['matchingConsoleVersion','colourCellMarkup','positionSummaryUsesColour3'])assert(!html.includes('function '+removed+'('));
console.log('PASS: V32.2 header fitting/scheduling and rack width variants (static/VM).');
vm.runInContext(html.split('\n').find(line=>line.startsWith('const CONSOLE_COLUMN_LIMITS=')),c);
add('consoleTableVersionSelect','consoleAvailableVersions','storedConsoleVersion','consoleVersionValue','consoleVersionForMode');
c.consoleRefForItem=item=>c.consoleReference?.consoles.find(ref=>ref.id===item.consoleId);
add('compactConsoleCapacityText','normaliseUniverseLimits','normaliseControlSoftwareModes','modeReference','parameterDataForMode','parameterCountFromData','parameterCountForReference','referenceCapacity','storedDeviceCapacity','parametersForStoredItem','universeCapacityLines','deviceCapacityLines','consoleCardCapacityText','controlTableCapacityText','totalControlNetworkParameters','totalControlNetworkParametersForMode','homeParametersAvailable');
const data=JSON.parse(fs.readFileSync(root+'json/consoles/avolites.json'));
const refs=data.devices.map(d=>({...d,softwareModes:c.normaliseControlSoftwareModes(d.softwareModes)}));
assert.equal(refs.length,10);assert.equal(new Set(refs.map(d=>d.id)).size,10);
const ma={id:'ma',manufacturer:'MA Lighting',softwareModes:[{name:'Mode 3',parameterCount:20480},{name:'Mode 2',parameterCount:8192}]};
c.consoleReference={consoles:[...refs,ma]};c.npuReference={npus:[{id:'npu',softwareModes:[{name:'Mode 3',parameterCount:4096}]}]};c.normaliseControlNetwork=d=>d;
for(const ref of refs){
 const cap=c.referenceCapacity(ref,'Titan'),raw=data.devices.find(d=>d.id===ref.id).softwareModes[0].universes;
 assert.equal(cap.kind,'universes');assert.equal(cap.systemLimit,raw.systemLimit);assert.equal(cap.onboardProcessing,raw.onboardProcessing);
 assert(fs.existsSync(root+ref.imageUrl));
 assert.equal(c.parametersForStoredItem({consoleId:ref.id,manufacturer:'Avolites',parameterCount:999999},'console'),0);
 for(const p of ref.ports){assert(Array.isArray(p.directions));assert(p.quantity>0);if(p.protocols)assert(p.protocols.every(v=>typeof v==='string'&&v.trim()))}
}
const d9=c.referenceCapacity(refs.find(d=>d.id==='avolites-d9-330'),'Titan'),d3=c.referenceCapacity(refs.find(d=>d.id==='avolites-d3-110'),'Titan');
assert.deepEqual(Array.from(c.universeCapacityLines(d9)),['System Limit: 64 universes','Onboard Processing: 32 universes','TNP: +16 processed universes each, capped at 64.','Backup and multi-user consoles do not add universe capacity.']);
assert.equal(c.controlTableCapacityText(d3),'24 universes');assert(c.universeCapacityLines(d3).includes('TNPs cannot increase the available universe count.'));
const avo={id:'a',consoleId:refs[2].id,manufacturer:'Avolites',parameterCount:99999,softwareMode:'Titan'},backup={...avo,id:'b',role:'backup'};
c.app={controlNetwork:{consoles:[avo,backup],npus:[]}};assert.equal(c.totalControlNetworkParameters(),0);assert.equal(c.homeParametersAvailable(),'—');
const main={id:'m',consoleId:'ma',softwareMode:'Mode 3'};c.app.controlNetwork.consoles.push(main);assert.equal(c.totalControlNetworkParameters(),20480);assert.equal(c.homeParametersAvailable(),20480);
c.app.controlNetwork.consoles.push({...main,id:'m2',role:'backup'});assert.equal(c.totalControlNetworkParameters(),20480);
c.app.controlNetwork.npus.push({id:'p',npuId:'npu',softwareMode:'Mode 3'});assert.equal(c.totalControlNetworkParameters(),24576);assert.equal(c.totalControlNetworkParametersForMode('Mode 3'),24576);
assert.equal(c.parametersForStoredItem({...avo,consoleId:'missing'},'console'),0);
assert.equal(c.parametersForStoredItem({...main,softwareMode:'Mode 2'},'console'),8192);
c.deviceConfigExpandedDevices=new Set();c.controlExpandedDevices=new Set();c.render=()=>{};c.ipDeviceOrderKey=d=>d.source+':'+d.id;c.compiledDeviceConfigDevices=()=>[{source:'console',id:'a'},{source:'npu',id:'p'}];c.activeControlNetworkTab='control';
add('deviceExpansionSet','toggleDeviceConfigDevice','expandAllControlDevices','collapseAllControlDevices');
c.toggleDeviceConfigDevice('console:a','control');assert(c.controlExpandedDevices.has('console:a'));assert.equal(c.deviceConfigExpandedDevices.size,0);
c.toggleDeviceConfigDevice('console:a');c.toggleDeviceConfigDevice('console:a','control');assert(c.deviceConfigExpandedDevices.has('console:a'));assert(!c.controlExpandedDevices.has('console:a'));
c.expandAllControlDevices();assert(c.controlExpandedDevices.has('npu:p'));assert(c.controlExpandedDevices.has('console:a'));c.collapseAllControlDevices();assert.equal(c.controlExpandedDevices.size,0);assert(c.deviceConfigExpandedDevices.has('console:a'));
c.toggleDeviceConfigDevice('console:a');assert.equal(c.deviceConfigExpandedDevices.size,0);assert.equal(c.controlExpandedDevices.size,0);
for(const name of ['clearProjectState','loadProjectPayload']){const body=source(name);assert(body.includes('controlExpandedDevices.clear()'));assert(body.includes('deviceConfigExpandedDevices.clear()'));assert(body.includes('controlOpenLocations.clear()'));assert(body.includes("controlTableSort={key:'name',direction:'asc'}"))}
for(const name of ['appPayload','projectFilePayload']){assert(!source(name).includes('ExpandedDevices'))}
vm.runInContext(html.split('\n').find(line=>line.startsWith('const DEVICE_CONFIG_WIDTH_DEFAULTS=')),c);
add('deviceConfigColumnLimits','calculateDeviceConfigWidths');
for(const width of [320,1280,1920]){const w=c.calculateDeviceConfigWidths(Array(13).fill(300),width,false);assert(w[6]>=110);assert(w[7]>=110);if(width>=1280)assert(Math.abs(w.reduce((sum,value)=>sum+value,0)-width)<0.001)}
for(const width of [320,1280,1920]){const w=c.calculateDeviceConfigWidths(Array(16).fill(300),width,true,[],true);assert.equal(w[5],110);assert.equal(w[6],110);assert(w[10]<=80)}
assert.deepEqual(JSON.parse(JSON.stringify(c.deviceConfigColumnLimits(1,false,false))),{min:45,max:70});assert.deepEqual(JSON.parse(JSON.stringify(c.deviceConfigColumnLimits(2,false,false))),{min:40,max:60});
assert.deepEqual(JSON.parse(JSON.stringify(c.deviceConfigColumnLimits(1,true,true))),{min:40,max:60});
assert(html.includes('@container homePositions (min-width:238px)'));assert(html.includes('@container homePositions (min-width:484px)'));assert(html.includes('grid-template-columns:repeat(4,minmax(0,1fr))'));assert(html.includes('text-align-last:center'));assert(html.includes('padding:2px 8px!important'));
Object.assign(c,{escapeHtml:v=>String(v??''),escapeAttr:v=>String(v??''),parameterDetailsMarkup:()=>'',controlReferencePreviewMarkup:()=>'',versionPairText:()=>'',consoleLibraryNetworkInfoMarkup:()=>'',controlDeviceSoftwareVersionText:()=>'',controlCardHeadingMarkup:()=>'',dmxPortTableMarkup:()=>'',controlCardMediaMarkup:()=>'',consoleRoleButtonsMarkup:()=>'',controlCardActionButtonsMarkup:()=>'',controlPositionStripMarkup:()=>'',ipVlanSetup:()=>({enabled:true})});
add('controlParameterMarkup','consoleLibraryInfoMarkup','consoleCardMarkup');
for(const markup of [c.controlParameterMarkup(refs[2],'Titan',''),c.consoleLibraryInfoMarkup(refs[2])]){assert(markup.includes('System Limit: 64'));assert(markup.includes('Onboard Processing: 32'));assert(!markup.includes('Parameters:'));assert(!markup.includes('99999'));assert(markup.includes('TNP'))}
assert(c.consoleCardMarkup(main,0).includes('Parameters: 20,480'));
const avoCard=c.consoleCardMarkup(avo,0);
assert.equal((avoCard.match(/Onboard Processing:/g)||[]).length,1);
assert(avoCard.includes('Onboard Processing: 32 universes'));
for(const forbidden of ['System Limit','TNP','Backup and multi-user','Parameters:'])assert(!avoCard.includes(forbidden));
assert.equal(c.controlTableCapacityText(d9),'32 universes');
assert.equal(c.controlTableCapacityText(d3),'24 universes');
assert.equal(c.consoleCardCapacityText({kind:'universes',onboardProcessing:null}),'Onboard Processing: —');
assert.equal(c.controlTableCapacityText({kind:'universes',onboardProcessing:null}),'—');
add('positionSummaryMarkup');c.controlPositionStripStyle=()=>'';
for(const n of [0,1,4,5,8,20]){c.positionSummaryRows=()=>Array.from({length:n},(_,i)=>({name:'Position '+i}));const m=c.positionSummaryMarkup();assert.equal((m.match(/class="homePositionStrip(?:\s|")/g)||[]).length,n);if(!n)assert(m.includes('No position summary yet'))}
Object.assign(c,{deviceConfigColumnAttr:()=>'',deviceConfigSort:{key:'name',direction:'asc'},controlTableSort:{key:'name',direction:'asc'},ipAddressSourceItem:()=>avo,deviceConfigSourceProtocol:()=>'',ipVlanCellStyle:()=>'',deviceConfigSegmentedInput:()=>'<div></div>',deviceConfigProtocolSelect:()=>'<select></select>',deviceConfigVlanSelect:()=>'<select></select>',deviceConfigDirectionSelect:()=>'<span>Output</span>',deviceConfigReference:()=>refs[2],canonicalDeviceRackPlacement:()=>null,controlLocationCellStyle:()=>'',modeOptionsMarkup:()=>'<option>Titan</option>'});
vm.runInContext(html.split('\n').find(line=>line.startsWith('const CONTROL_TABLE_SORT_KEYS=')),c);
add('deviceConfigNetworkPorts','deviceConfigNetworkParentMode','deviceConfigIsLuminex','deviceConfigPromotedNetworkPort','deviceConfigVisiblePorts','deviceConfigHasSecondaryInterface','deviceConfigHasChildren','deviceConfigFacingText','deviceConfigInput','deviceConfigLocationControl','deviceConfigRowWithLocation','deviceConfigRowWithEmptyLocation','deviceConfigParentRow','deviceConfigPortRow','deviceConfigInterfaceTwoRow','deviceConfigTableMarkup','controlTableCellAttrs','controlTableParentExtraCells','controlTableAppendCells','controlTableBlankExtraCells','controlSortHeader','controlDeviceConfigTableMarkup');
const dev={id:'a',source:'console',name:'D9 parent',interfaces:[],ports:[{id:'eth-1',category:'network',sub:'ETH 1'},{id:'dmx-1',category:'dmx',sub:'DMX 1'}]};
c.deviceConfigExpandedDevices.clear();c.controlExpandedDevices.clear();c.activeControlNetworkTab='control';c.controlExpandedDevices.add('console:a');
let control=c.controlDeviceConfigTableMarkup([dev]),config=c.deviceConfigTableMarkup([dev]);
assert.equal((control.match(/<tr\b/g)||[]).length,4);assert.equal((config.match(/<tr\b/g)||[]).length,2);
assert(control.includes("'console:a','control'"));assert(config.includes("'console:a','deviceConfig'"));assert(control.includes('>Capacity</th>'));assert(control.includes('32 Uni'));assert(!control.includes('System Limit:'));
c.deviceConfigExpandedDevices.add('console:a');c.controlExpandedDevices.clear();control=c.controlDeviceConfigTableMarkup([dev]);config=c.deviceConfigTableMarkup([dev]);assert.equal((control.match(/<tr\b/g)||[]).length,2);assert.equal((config.match(/<tr\b/g)||[]).length,3);assert(!config.includes('ETH 1'));assert(config.includes('DMX 1'));
for(const sourceType of ['console','npu','network']){const one={...dev,source:sourceType,ports:[dev.ports[0]],interfaces:[]};assert.equal(c.deviceConfigPromotedNetworkPort(one)?.id,'eth-1');assert.equal(c.deviceConfigVisiblePorts(one).length,0);assert.equal(c.deviceConfigHasChildren(one),false);assert(!c.deviceConfigParentRow(one,0).includes('deviceConfigTreeButton'))}
const multi={...dev,source:'network',ports:[dev.ports[0],{...dev.ports[0],id:'eth-2',sub:'ETH 2'}]};assert.equal(c.deviceConfigPromotedNetworkPort(multi),null);assert.equal(c.deviceConfigVisiblePorts(multi).length,2);assert(c.deviceConfigParentRow(multi,0).includes('<td class="deviceConfigIpCol"></td>'));assert(c.deviceConfigPortRow(multi,multi.ports[0],1).includes('data-dc-port-id="eth-1"'));
assert.equal(c.deviceConfigFacingText('rear'),'Rear');assert.equal(c.deviceConfigFacingText('side/end'),'Side / End');
const oldSegmented=c.deviceConfigSegmentedInput,oldProtocol=c.deviceConfigProtocolSelect,oldVlan=c.deviceConfigVlanSelect;c.deviceConfigSegmentedInput=(device,key)=>`<seg data-key="${key}"></seg>`;c.deviceConfigProtocolSelect=()=>'<protocol></protocol>';c.deviceConfigVlanSelect=()=>'<vlan></vlan>';
const managementBase={...multi,interfaces:[{slot:1,ip:'10.0.0.1',ipKey:'ip1',subnet:'255.255.255.0',subnetKey:'subnet1',vlan:'2',vlanKey:'vlan1'}],ports:multi.ports.map((port,index)=>({...port,facing:index?'rear':'front'}))},dmxNode={...managementBase,reference:{type:'DMX Node'}},networkSwitch={...managementBase,reference:{type:'Network Switch'}};
assert.equal(c.deviceConfigNetworkParentMode(dmxNode),'dmx-node');assert.equal(c.deviceConfigPromotedNetworkPort(dmxNode),null);assert.equal(c.deviceConfigVisiblePorts(dmxNode).length,2);assert.equal(c.deviceConfigHasSecondaryInterface({...dmxNode,interfaces:[...dmxNode.interfaces,{slot:2}]}),false);
const singleNode={...dmxNode,ports:[dmxNode.ports[0]]},singleSwitch={...networkSwitch,ports:[networkSwitch.ports[0]]};assert.equal(c.deviceConfigPromotedNetworkPort(singleNode)?.id,'eth-1');assert.equal(c.deviceConfigVisiblePorts(singleNode).length,0);assert.equal(c.deviceConfigPromotedNetworkPort(singleSwitch)?.id,'eth-1');assert.equal(c.deviceConfigVisiblePorts(singleSwitch).length,0);
const nodeParent=c.deviceConfigParentRow(dmxNode,0),singleNodeParent=c.deviceConfigParentRow(singleNode,0),switchParent=c.deviceConfigParentRow(networkSwitch,0),nodePort=c.deviceConfigPortRow(dmxNode,dmxNode.ports[0],1),switchPort=c.deviceConfigPortRow(networkSwitch,networkSwitch.ports[0],1),singleSwitchParent=c.deviceConfigParentRow(singleSwitch,0),luminexNode={...dmxNode,reference:{type:'DMX Node',manufacturer:'Luminex'}};assert(nodeParent.includes('<seg data-key="ip1">'));assert(nodeParent.includes('<protocol>'));assert(!nodeParent.includes('<vlan>'));assert(singleNodeParent.includes('<vlan>'));assert(switchParent.includes('<seg data-key="ip1">'));assert(!switchParent.includes('<protocol>'));assert(!switchParent.includes('<vlan>'));assert(!nodePort.includes('<seg'));assert(!nodePort.includes('<protocol>'));assert(!nodePort.includes('<vlan>'));assert(nodePort.includes('>Front<'));assert(switchPort.includes('<vlan>'));assert(singleSwitchParent.includes('<vlan>'));assert(c.deviceConfigPortRow(luminexNode,luminexNode.ports[0],1).includes('<vlan>'));
// Unmanaged switch parent and port rows cannot offer IP/subnet editors, including PDF source tables.
const unmanagedSwitch={...networkSwitch,reference:{id:'swisson-xes-8g',type:'Network Switch',supportsIpConfiguration:false}};
for(const view of ['deviceConfig','control']){
 assert(!c.deviceConfigParentRow(unmanagedSwitch,0,view).includes('<seg'));
 assert(!c.deviceConfigPortRow(unmanagedSwitch,unmanagedSwitch.ports[0],1,view).includes('<seg'));
 assert(!c.deviceConfigPortRow(unmanagedSwitch,unmanagedSwitch.ports[0],1,view).includes('<protocol>'));
 assert(!c.deviceConfigPortRow(unmanagedSwitch,unmanagedSwitch.ports[0],1,view).includes('<vlan>'));
 assert(c.deviceConfigParentRow(unmanagedSwitch,0,view).includes('<vlan>'));
}
assert.equal(c.networkDeviceAllowsIp({referenceId:'swisson-xes-8g'}),false);
assert.equal(c.networkDeviceAllowsIp({}, {supportsIpConfiguration:false}),false);
assert.equal(c.networkDeviceAllowsIp({}, {type:'Network Switch'}),true);
c.deviceConfigSegmentedInput=oldSegmented;c.deviceConfigProtocolSelect=oldProtocol;c.deviceConfigVlanSelect=oldVlan;
for(const [markup,count] of [[control,16],[config,14]])for(const [,row] of markup.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g))assert.equal((row.match(/<t[dh]\b/g)||[]).length,count);
assert(config.includes('>Location<'));assert(config.includes('deviceConfigFacingCol'));assert(config.includes('data-dc-key="location"'));assert(config.includes('data-dc-col="11"'));assert(config.includes('data-dc-col="12"'));
assert(!config.includes('minimum width'));assert(!config.includes('maximum width'));
const rackLocation=c.canonicalDeviceRackPlacement;c.canonicalDeviceRackPlacement=()=>({rack:{location:'Rack Room'}});assert(c.deviceConfigLocationControl(dev,'Ignored',0,11,'',true).includes('Managed by Rack Layout'));assert(c.deviceConfigLocationControl(dev,'Port Location',0,11,'eth-1',false).includes('data-dc-port-id="eth-1"'));c.canonicalDeviceRackPlacement=rackLocation;
const portContext=vm.createContext({normaliseVlan:value=>String(value||'0')});vm.runInContext(source('normaliseDeviceConfigPort'),portContext);assert.equal(portContext.normaliseDeviceConfigPort({id:'p',location:'Dimmer City'}).location,'Dimmer City');assert.equal(portContext.normaliseDeviceConfigPort({id:'p'}).location,'');
assert(source('deviceConfigPortsFor').includes("if(!Object.hasOwn(raw,'location')&&!(definition.category==='dmx'&&device.source==='network'))base.location=device.location||''"));
assert(source('updateDeviceConfigField').includes("if(key==='location'&&!portId)render()"));
assert(config.includes('deviceConfigDeleteButton'));assert(config.includes('❌'));assert(!control.includes('deviceConfigDeleteButton'));
assert.deepEqual(JSON.parse(JSON.stringify(vm.runInContext('DEVICE_CONFIG_WIDTH_DEFAULTS',c))),[[20,20],[45,70],[40,60],[100,130],[60,60],[100,180],[110,110],[110,110],[40,100],[40,100],[40,150],[80,120],[80,90],[110,180],[70,110],[80,120],[90,220],[34,34]]);
const directionContext=vm.createContext({escapeHtml:c.escapeHtml,escapeAttr:c.escapeAttr});vm.runInContext(source('connectorDefaultDirection'),directionContext);vm.runInContext(source('deviceConfigDirectionSelect'),directionContext);const directionDevice={source:'network',id:'n'};assert.equal(directionContext.connectorDefaultDirection('XLR-5 female','input'),'output');assert.equal(directionContext.connectorDefaultDirection('XLR-5 male','output'),'input');assert.equal(directionContext.connectorDefaultDirection('RJ45','network'),'network');assert(!directionContext.deviceConfigDirectionSelect(directionDevice,{id:'p',direction:'network',directions:['network']},0,9).includes('<select'));const bidirectional=directionContext.deviceConfigDirectionSelect(directionDevice,{id:'p',type:'XLR-5 female',direction:'',directions:['input','output']},0,9);assert(bidirectional.includes('<select'));assert(bidirectional.includes('>Input<'));assert(bidirectional.includes('>Output<'));assert(bidirectional.includes('value="output" selected'));assert(!bidirectional.includes('>Network<'));assert(directionContext.deviceConfigDirectionSelect(directionDevice,{id:'p',direction:'output',directions:[]},0,9).includes('>Bidirectional<'));
add('bytesToBase64','base64ToBytes','sha256Base64','packageProjectPayload','unpackProjectPayload');
(async()=>{const p={appVersion:'32',app:{controlNetwork:{consoles:[avo,backup,main],npus:[]}}};const out=await c.unpackProjectPayload(await c.packageProjectPayload(p));assert.equal(JSON.stringify(out),JSON.stringify(p));const located={app:{controlNetwork:{networkDevices:[{id:'n',deviceConfigPorts:[{id:'p',location:'Dimmer City'}]}]}}};const locatedOut=await c.unpackProjectPayload(await c.packageProjectPayload(located));assert.equal(locatedOut.app.controlNetwork.networkDevices[0].deviceConfigPorts[0].location,'Dimmer City');console.log('PASS: Avolites reference limits/images/ports; D9 and D3 TNP examples; mixed/backup/legacy totals; expansion isolation; 110px limits; UI capacity labels; position counts; project package round trip.');})().catch(e=>{console.error(e);process.exitCode=1});


// Inspect all inline styles, not just the intended four-column rule.
const styles=[...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(m=>m[1]).join('\n');
const rules=[...styles.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(m=>({selector:m[1].trim(),body:m[2]}));
const boxRules=rules.filter(r=>r.selector.split(',').some(s=>s.trim()==='.homePositionStrip'));
assert.equal(boxRules.length,1,'Keep Home box layout in one isolated rule');
const boxCss=Object.fromEntries(boxRules[0].body.split(';').filter(Boolean).map(d=>{const i=d.indexOf(':');return [d.slice(0,i).trim(),d.slice(i+1).trim()]}));
assert.equal(boxCss['grid-column'],'auto');assert.equal(boxCss['grid-row'],'auto');assert.equal(boxCss.height,'90px');assert.equal(boxCss.width,'auto');
assert.equal(boxCss['background-image'],'var(--pos-pattern,none)');
assert.equal(boxCss['background-color'],'var(--pos-base,#fff)');
assert(!source('positionSummaryMarkup').includes('class="controlPositionStrip'));
for(const r of rules.filter(r=>/\.homePositionStrip(?![\w-])/.test(r.selector))){
  assert(!/grid-column\s*:\s*1\s*\/\s*-1/.test(r.body),'Home boxes must not span the entire grid');
  assert(!/width\s*:\s*(700|1400)px/.test(r.body),'Home boxes must not inherit strip widths');
}
assert(styles.includes('@container homePositions (min-width:238px)'));
assert(styles.includes('@container homePositions (min-width:484px)'));
add('positionTextLineCount','fitHomePositionFont');
c.layoutTextMeasure=font=>text=>String(text).length*Number(/(\d+)px/.exec(font)[1])*.5;
const longName='Very long position name '.repeat(10);
c.positionSummaryRows=()=>[{name:longName}];assert(c.positionSummaryMarkup().includes('title="'+longName+'"'));
for(const width of [70,95,200]){const size=c.fitHomePositionFont(longName,width,78,'Cochin','900');assert(size>=12&&size<=32)}
assert.equal(c.fitHomePositionFont('FOH',200,78,'Cochin','900'),32);
for(const width of [237,238,483,484,700]){
 const cols=width>=484?4:width>=238?2:1;
 for(const count of [0,1,4,5,8]){
  const placements=Array.from({length:count},(_,i)=>({row:Math.floor(i/cols),column:i%cols}));
  assert(placements.every(p=>p.column<cols));if(count>cols)assert.equal(placements[cols].row,1);
 }
}
assert(source('homePanelMarkup').includes("collapsed?'homePanelCollapsed'"));
assert(source('renderHomeView').includes('onclick="openPositionMenu()"'));
assert(html.includes(`<title>Lampy Paperwork V${appVersion}</title>`));

// V32: capacity statistics and dashboard compatibility, without browser automation.
add('avolitesProjectConsoles','projectCapacityStats','avolitesUniversesAvailable','fixtureChannelCount','controlParameterSummaryMarkup','normaliseHomeLayout','factoryHomeLayout','homeStat','homeStatsMarkup');
for(const name of ['HOME_STAT_LAYOUT_IDS','HOME_SUMMARY_LAYOUT_IDS'])vm.runInContext(html.split('\n').find(line=>line.startsWith('const '+name+'=')),c);
const d3Console={...avo,id:'d3',consoleId:refs.find(ref=>ref.id==='avolites-d3-110').id,role:'master'};
const d9Console={...avo,id:'d9',role:''};
c.app={controlNetwork:{consoles:[d3Console,d9Console,backup],npus:[],racks:[]}};
assert.equal(c.avolitesUniversesAvailable(),24);
c.app.controlNetwork.consoles=[d9Console,{...d3Console,role:''},backup];assert.equal(c.avolitesUniversesAvailable(),32);
c.app.controlNetwork.consoles=[backup];assert.equal(c.avolitesUniversesAvailable(),'—');
c.app.controlNetwork.consoles=[{...d9Console,consoleId:'missing',role:'master'},d3Console];assert.equal(c.avolitesUniversesAvailable(),'—');
c.app.controlNetwork.consoles=[{...d9Console,consoleId:'missing',role:''}];assert.equal(c.avolitesUniversesAvailable(),'—');
for(const [channels,expected]of [[0,0],[1,1],[512,1],[513,2]])assert.equal(Math.ceil(c.fixtureChannelCount(channels?[{channels}]:[])/512),expected);
assert.equal(c.fixtureChannelCount([{channels:20},{channels:16}]),36);
assert.equal(c.fixtureChannelCount([{channels:20,parameterCount:1}]),20);
const legacyLayout={version:1,stats:[{id:'parameters-available',size:'wide',visible:false},{id:'fixtures',size:'standard',visible:true},{id:'parameters-required',size:'wide',visible:true}],summaries:[]};
const legacyBefore=JSON.stringify(legacyLayout),layout=c.normaliseHomeLayout(legacyLayout),ids=Array.from(layout.stats,item=>item.id);
assert.equal(JSON.stringify(legacyLayout),legacyBefore);
assert.deepEqual(ids,['fixtures','universes','consoles','parameters-required','channel-count','parameters-available','universes-available','distros','looms','data-racks']);
assert(!ids.includes('max-universes-required'));
assert.equal(layout.stats.find(item=>item.id==='parameters-available').visible,false);assert(layout.stats.every(item=>item.size==='standard'));
assert.equal(layout.summaries.at(-1).id,'revision-summary');assert.equal(layout.summaries.at(-1).size,'wide');
assert.equal(JSON.stringify(c.normaliseHomeLayout(layout)),JSON.stringify(layout));
const reordered=JSON.parse(JSON.stringify(layout));reordered.stats.unshift(reordered.stats.splice(reordered.stats.findIndex(item=>item.id==='channel-count'),1)[0]);reordered.stats[0].visible=false;
const renormalised=c.normaliseHomeLayout(reordered);assert.deepEqual(Array.from(renormalised.stats,item=>item.id),ids);assert.equal(renormalised.stats.find(item=>item.id==='channel-count').visible,false);
c.ensureHomeLayout=()=>layout;c.patchFixtureRows=()=>[{channels:513}];c.fixtureParametersRequired=()=>12;c.normaliseLooms=value=>Array.isArray(value)?value:[];c.app.looms=[];c.homeCustomising=false;c.homeLayoutControlsMarkup=()=>'';c.activeControlNetworkTab='consoles';
const renderStats=()=>c.homeStatsMarkup({universeCount:7,socapexCount:0},[],1);
c.app.controlNetwork.consoles=[d9Console];
let statsMarkup=renderStats();
assert(statsMarkup.includes('Channel Count'));assert(!statsMarkup.includes('Max Universes Required'));assert(statsMarkup.includes('Universes Available'));assert(!statsMarkup.includes('Parameters Required'));assert(!statsMarkup.includes('Parameters Available'));
assert(!statsMarkup.includes('Theoretical packed-channel estimate'));assert(statsMarkup.includes('homeStatValue">513</div>'));
assert(c.controlParameterSummaryMarkup().includes('Universes Available'));
c.app.controlNetwork.consoles.push(main);
statsMarkup=renderStats();assert(statsMarkup.includes('Parameters Required'));assert(statsMarkup.includes('Parameters Available'));assert(statsMarkup.includes('Universes Available'));
assert(c.controlParameterSummaryMarkup().includes('Mode 3 Parameters'));
c.app.controlNetwork.consoles=[main];statsMarkup=renderStats();assert(!statsMarkup.includes('Universes Available'));assert(!statsMarkup.includes('Channel Count'));assert(statsMarkup.includes('Parameters Available'));
c.app.controlNetwork.consoles=[];statsMarkup=renderStats();assert(!statsMarkup.includes('Universes Available'));assert(statsMarkup.includes('Parameters Required'));
c.app.controlNetwork.consoles=[d9Console];c.app.controlNetwork.npus=[{npuId:'npu',softwareMode:'Mode 3'}];assert(renderStats().includes('Parameters Available'));
assert.equal(JSON.stringify(layout),JSON.stringify(c.normaliseHomeLayout(legacyLayout)));
console.log('PASS: Master/Backup/missing-reference capacity, channel boundaries, mixed/empty projects, conditional statistics and legacy dashboard layouts.');

// V32: shared table context, manufacturer roles and canonical duplicate IPs.
add('consoleManufacturerKey','makeConsoleRoleUnique','canonicalIpEndpoints','duplicateIpKey','duplicateIpIndex','duplicateIpConflicts','duplicateIpFieldAlias','consoleHomeSummaryMarkup','controlNetworkSummaryMarkup','controlLocationGroups','controlEffectiveName','deviceConfigGroupTablesMarkup','ipDeviceInterfaces','updateCanonicalNetworkAlias');
const maMaster={...main,id:'ma-master',manufacturer:'MA Lighting',role:'master',softwareVersionValue:'MA-1'},maSecond={...maMaster,id:'ma-second',role:'backup'};
const avoMaster={...d9Console,id:'avo-master',role:'master',softwareVersionValue:'Titan-1'},avoSecond={...avoMaster,id:'avo-second',role:'backup'};
c.app.controlNetwork={consoles:[maMaster,maSecond,avoMaster,avoSecond],npus:[],networkDevices:[],racks:[]};
maSecond.role='master';c.makeConsoleRoleUnique(maSecond);assert.equal(maMaster.role,'backup');assert.equal(avoMaster.role,'master');
avoSecond.role='master';c.makeConsoleRoleUnique(avoSecond);assert.equal(avoMaster.role,'backup');assert.equal(maSecond.role,'master');
assert.equal(c.consoleManufacturerKey({manufacturer:' MA-Lighting '}),c.consoleManufacturerKey({manufacturer:'MA Lighting'}));
c.consoleVersionValue=version=>version.version;c.applyConsoleVersion=(item,version)=>item.syncedVersion=version.version;
assert.equal(maMaster.softwareVersionValue,'MA-1');assert.equal(avoMaster.softwareVersionValue,'Titan-1');assert(!html.includes('function syncConsolesToMasterVersion'));
assert(!Object.hasOwn(maSecond,'syncedVersion'));assert(!Object.hasOwn(avoSecond,'syncedVersion'));
c.positionSummaryRows=()=>[{name:'FOH'},{name:'Stage'}];c.positionKey=value=>String(value).trim().toLowerCase();c.titleCaseRevisionValue=(value,fallback='')=>value?value[0].toUpperCase()+value.slice(1):fallback;
c.deviceConfigPortsFor=()=>[{category:'network',protocol:'sACN',ip:'10.0.0.5'},{category:'network',protocol:'Art-Net',ip:'2.0.0.5'}];
Object.assign(avoSecond,{customName:'B Main',location:'FOH',softwareMode:'Titan'});
Object.assign(maSecond,{customName:'A Main',location:'FOH'});Object.assign(maMaster,{customName:'A Backup',location:'FOH'});Object.assign(avoMaster,{customName:'B Backup',location:'FOH'});
const summary=c.controlNetworkSummaryMarkup();
assert(summary.indexOf('A Main -')<summary.indexOf('B Main -'));assert(summary.indexOf('B Main -')<summary.indexOf('A Backup -'));
assert(summary.includes('Master - Titan'));assert(summary.includes('Location: FOH'));assert(summary.includes('Protocol 1: sACN · IP Address 1: 10.0.0.5'));
for(const forbidden of ['System Limit','Onboard Processing','TNP','Parameters:'])assert(!summary.includes(forbidden));
c.deviceConfigPortsFor=()=>[];const emptySummary=c.consoleHomeSummaryMarkup({id:'empty',name:'Model',manufacturer:'Maker'});assert(emptySummary.includes('— - —'));assert(emptySummary.includes('Location: —'));
const legacySummary=c.consoleHomeSummaryMarkup({...avoSecond,protocol1:'Art-Net',ip1:'2.0.0.8'});assert(legacySummary.includes('IP Address 1: 2.0.0.8'));

for(const available of [500,1280,2400]){const widths=c.calculateDeviceConfigWidths(Array(13).fill(300),available,false);assert(widths[6]>=110);assert(widths[7]>=110);if(available>=1280)assert(Math.abs(widths.reduce((sum,value)=>sum+value,0)-available)<0.001)}
for(const available of [500,1280,2400]){const widths=c.calculateDeviceConfigWidths(Array(16).fill(300),available,true);assert.equal(widths[5],110);assert.equal(widths[6],110);assert(widths[10]<=80);assert(widths[8]<=60)}
const deviceLimits=[[20,20],[45,70],[40,60],[100,130],[60,60],[100,180],[110,110],[110,110],[40,100],[40,100],[40,150],[80,120],[80,90],[110,180],[70,110],[80,120],[90,220],[34,34]];
deviceLimits.forEach(([min,max],index)=>assert.deepEqual(JSON.parse(JSON.stringify(c.deviceConfigColumnLimits(index,false))),{min,max}));
c.deviceConfigExpandedDevices.add('console:a');c.controlExpandedDevices.clear();
const dcConsole=c.controlDeviceConfigTableMarkup([dev],'deviceConfig');
assert(dcConsole.includes('data-table-view="deviceConfig"'));assert(dcConsole.includes("'console:a','deviceConfig'"));assert(dcConsole.includes("setDeviceConfigTableSort("));
for(const [,row]of dcConsole.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g))assert.equal((row.match(/<t[dh]\b/g)||[]).length,18);
assert(dcConsole.includes('data-dc-col="16"'));assert(dcConsole.includes('deviceConfigFacingCol'));
const mixedTables=c.deviceConfigGroupTablesMarkup([dev,{...dev,id:'n',source:'network'}]);assert.equal((mixedTables.match(/<table /g)||[]).length,2);
// Network renders NPUs through the rich table, not the generic network-device path.
{
 const saved={};for(const key of ['ipAddressSourceItem','deviceConfigSegmentedInput','deviceConfigSourceProtocol','deviceConfigProtocolSelect','modeOptionsMarkup','deviceConfigSortDevices'])saved[key]=c[key];
 const npuItem={id:'npu-test',npuId:'npu',customName:'NPU Stage',softwareMode:'Mode 3',ip:'10.1.2.3',subnet:'255.255.255.0',protocol:'MA-Net3',location:'Stage'};
 c.ipAddressSourceItem=()=>npuItem;
 c.deviceConfigSegmentedInput=(device,key,value)=>`<input data-key="${key}" value="${value||''}">`;
 c.deviceConfigSourceProtocol=()=>npuItem.protocol;
 c.deviceConfigProtocolSelect=(device,value)=>`<select><option>${value}</option></select>`;
 c.modeOptionsMarkup=(ref,mode)=>`<option>${mode}</option>`;
 const sorts=[];c.deviceConfigSortDevices=(items,key)=>{sorts.push(key);return items};
 const npuDevice={...dev,id:npuItem.id,source:'npu',name:npuItem.customName,type:'grandMA3 NPU M',interfaces:c.ipDeviceInterfaces(npuItem,'npu'),ports:[{id:'eth-a',category:'network',sub:'ETH 1',type:'EtherCON',ip:npuItem.ip,subnet:npuItem.subnet},{id:'eth-b',category:'network',sub:'ETH 2',type:'EtherCON'},{id:'dmx-a',category:'dmx',sub:'A',type:'XLR-5',patch:'12'}]};
 for(const expanded of [false,true]){
  if(expanded)c.deviceConfigExpandedDevices.add('npu:npu-test');else c.deviceConfigExpandedDevices.delete('npu:npu-test');
  const markup=c.deviceConfigGroupTablesMarkup([npuDevice],'stage');
  assert(markup.includes('data-device-config-table-key="stage:npu"'));
  assert(markup.includes('data-table-view="deviceConfig"'));
  assert(markup.includes('>Parameters</th>'));assert(markup.includes('Mode 3'));assert(markup.includes('4,096'));
  const parent=markup.match(/<tr class="deviceConfigParentRow"[^>]*>([\s\S]*?)<\/tr>/)[1];
  for(const value of ['10.1.2.3','255.255.255.0','MA-Net3'])assert(parent.includes(value));
  assert.equal((markup.match(/class="deviceConfigChildRow"/g)||[]).length,expanded?3:0);
  for(const [,row]of markup.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g))assert.equal((row.match(/<t[dh]\b/g)||[]).length,18);
 }
 const mixed=c.deviceConfigGroupTablesMarkup([dev,npuDevice,{...dev,id:'net-test',source:'network'}],'stage');
 assert.equal((mixed.match(/<table /g)||[]).length,3);assert(sorts.includes('stage:console')&&sorts.includes('stage:npu')&&sorts.includes('stage:devices'));
 assert.equal((mixed.match(/data-device-config-device="npu:npu-test"/g)||[]).length,1);
 c.deviceConfigExpandedDevices.delete('npu:npu-test');Object.assign(c,saved);
 console.log('PASS: Network NPU routing, independent sort keys, mode/capacity, visible parent addresses and expanded port geometry.');
}
assert(source('measureDeviceConfigTable').includes("table.dataset.tableView!=='deviceConfig'"));
assert(html.includes('.deviceConfigView .deviceConfigTable.deviceConfigMeasured .controlLocationCell{max-width:none}'));
const migrated=c.normaliseHomeLayout({stats:[{id:'max-universes-required',visible:true},{id:'channel-count',visible:false,size:'wide'}]});
assert(!migrated.stats.some(item=>item.id==='max-universes-required'));assert.equal(migrated.stats[0].id,'fixtures');assert.equal(migrated.stats.find(item=>item.id==='channel-count').visible,false);assert.equal(migrated.stats.find(item=>item.id==='channel-count').size,'standard');

const ipDevices=[
 {source:'console',id:'c',name:'Main',interfaces:[{slot:1,ipKey:'ip1',ip:'010.0.0.1'},{slot:2,ipKey:'ip2',ip:'10.0.0.2'}],ports:[{id:'eth1',category:'network',sub:'ETH 1',ip:'10.0.0.1'},{id:'eth2',category:'network',sub:'ETH 2',ip:'10.0.0.2'},{id:'eth3',category:'network',sub:'ETH 3',ip:'10.0.0.1'}]},
 {source:'network',id:'n',name:'Switch',interfaces:[{slot:1,ipKey:'ip1',ip:'010.000.000.001'}],ports:[]},
 {source:'npu',id:'p',name:'NPU',interfaces:[{slot:1,ipKey:'ip',ip:''}],ports:[]}
];
const endpoints=c.canonicalIpEndpoints(ipDevices),ipIndex=c.duplicateIpIndex(endpoints);
assert.equal(endpoints.length,5);assert.equal(ipIndex.byAddress.get('10.0.0.1').length,3);
assert.equal(c.duplicateIpConflicts(ipIndex,'console:c:ip1','10.0.0.1').length,2);
assert.equal(c.duplicateIpConflicts(ipIndex,'console:c:port:eth1','010.0.0.1').length,2);
assert.equal(c.duplicateIpConflicts(ipIndex,'console:c:ip2','10.0.0.2').length,0);
for(const bad of ['', '10.0.0','300.0.0.1','abc.0.0.1'])assert.equal(c.duplicateIpKey(bad),'');
assert.equal(c.duplicateIpFieldAlias({dataset:{dcSource:'console',dcId:'c',dcKey:'subnet',dcPortId:'eth1'}}),'');
assert.equal(c.duplicateIpFieldAlias({dataset:{ipSource:'console',ipId:'c',ipKey:'ip1'}}),'console:c:ip1');
ipDevices[0].ports[2].ip='10.0.0.3';ipDevices.splice(1,1);
assert.equal(c.duplicateIpConflicts(c.duplicateIpIndex(c.canonicalIpEndpoints(ipDevices)),'console:c:ip1','10.0.0.1').length,0);
c.deviceConfigDeviceByKey=()=>({ports:[{id:'p1',category:'network'},{id:'p2',category:'network'}]});
const aliasWrites=[];c.updateDeviceConfigPortField=(...args)=>{aliasWrites.push(args);return true};
assert.equal(c.updateCanonicalNetworkAlias('console','c','ip2','10.1.1.2'),true);assert.deepEqual(aliasWrites[0],['console','c','p2','ip','10.1.1.2']);
assert.equal(c.updateCanonicalNetworkAlias('console','c','role','master'),null);
assert(source('persist').includes('scheduleDuplicateIpWarnings()'));assert(source('render').includes('scheduleDuplicateIpWarnings()'));
assert(source('refreshDuplicateIpWarnings').includes("#sheet .ipSegmentedField"));
assert(source('showDuplicateIpNote').includes("note.setAttribute('role','tooltip')"));
console.log('PASS: V32 manufacturer Masters/version isolation, summaries/order, mixed table context, Device Config limits, statistic removal and duplicate-IP identity/alias checks.');
const singlePort=c.canonicalIpEndpoints([{source:'console',id:'single',interfaces:[{slot:1,ipKey:'ip1',ip:'1.1.1.1'},{slot:2,ipKey:'ip2',ip:'1.1.1.1'}],ports:[{id:'eth',category:'network',ip:'1.1.1.1'}]}]);
assert.equal(singlePort.length,1);assert.equal(c.duplicateIpConflicts(c.duplicateIpIndex(singlePort),'console:single:ip1','1.1.1.1').length,0);
// Exercise warning class/message refresh with a minimal DOM double (not a browser).
const field={dataset:{dcSource:'console',dcId:'c',dcKey:'ip',dcPortId:'eth1'},classes:new Set(),contains:()=>false,querySelectorAll:()=>field.octets};
field.octets='10.0.0.1'.split('.').map(value=>({value}));
field.classList={toggle:(name,on)=>on?field.classes.add(name):field.classes.delete(name)};
const warnDevices=[{source:'console',id:'c',name:'Main',interfaces:[],ports:[{id:'eth1',category:'network',ip:'10.0.0.1'}]},{source:'network',id:'n',name:'Other',interfaces:[{slot:1,ipKey:'ip1',ip:'10.0.0.1'}],ports:[]}];
const w=vm.createContext({document:{querySelectorAll:()=>[field],activeElement:null},compiledIpDevices:()=>warnDevices,deviceConfigPortsFor:device=>device.ports,hideDuplicateIpNote:()=>{},showDuplicateIpNote:()=>{},duplicateIpTarget:null,duplicateIpFrame:1,duplicateIpTimer:null,clearTimeout:()=>{}});
for(const name of ['duplicateIpKey','canonicalIpEndpoints','duplicateIpIndex','duplicateIpConflicts','duplicateIpFieldAlias','ipSegmentedState','refreshDuplicateIpWarnings'])vm.runInContext(source(name),w);
w.refreshDuplicateIpWarnings();assert(field.classes.has('ipDuplicate'));assert(field.dataset.duplicateIpMessage.includes('Other'));
warnDevices[1].interfaces[0].ip='10.0.0.2';w.refreshDuplicateIpWarnings();assert(!field.classes.has('ipDuplicate'));assert(!field.dataset.duplicateIpMessage);
warnDevices[1].interfaces[0].ip='10.0.0.1';field.octets[3].value='';w.refreshDuplicateIpWarnings();assert(!field.classes.has('ipDuplicate'));
console.log('PASS: warning refresh adds and clears red classes/messages, ignores incomplete edits and excludes unused legacy aliases.');

// V32: table scope, network routes and active project-error detection.
add('compactConsoleCapacityText','consoleCellFontSize','detectProjectErrors','reconcileProjectErrors','duplicateAddressKey');
assert.equal(c.compactConsoleCapacityText({kind:'parameters',parameters:20480}),'20,480');
assert.equal(c.compactConsoleCapacityText({kind:'universes',onboardProcessing:32}),'32 Uni');
assert.equal(c.controlTableCapacityText({kind:'parameters',parameters:4096}),'Parameters: 4,096');
assert.equal(c.consoleCellFontSize(40,60),12);assert.equal(c.consoleCellFontSize(120,60),9);assert.equal(c.consoleCellFontSize(100,90),10.8);
{const widths=c.calculateDeviceConfigWidths(Array(16).fill(250),1600,true,[],true);assert(widths[7]<=80);assert(widths[9]<=90)}
{const widths=c.calculateDeviceConfigWidths(Array(17).fill(250),1600,false,[],true);assert(widths[6]>=110);assert(widths[7]>=110)}
assert.equal(c.deviceConfigColumnLimits(7,true,false).min,90);
assert.equal(c.deviceConfigColumnLimits(8,false,false).max,100);
assert.equal(c.deviceConfigColumnLimits(10,false,false).max,150);
const goodPatch={id:'p1',fixId:'1',fixture:'Light',universe:'1',address:'1',channels:10,mode:'Standard'};
assert.equal(c.detectProjectErrors([],[],new Set()).length,0);
assert.equal(c.detectProjectErrors([],[goodPatch],new Set()).length,0);
const conflictPatch=[goodPatch,{...goodPatch,id:'p2',address:'5'}],detected=c.detectProjectErrors([],conflictPatch,new Set());
assert.equal(detected.length,2);assert(detected.some(error=>error.id==='fixture-id:1'));assert(detected.some(error=>error.id.startsWith('overlap:')));
assert.equal(c.detectProjectErrors([],conflictPatch,new Set(['p1|p2'])).length,1);
const bad=c.detectProjectErrors([],[{...goodPatch,universe:'',address:'0',channels:-1,mode:''}],new Set());
assert.equal(bad.length,4);assert.equal(new Set(bad.map(error=>error.id)).size,4);
assert(c.detectProjectErrors([],[{...goodPatch,address:510}],new Set()).some(error=>error.id==='range:p1'));
assert(c.detectProjectErrors([],[{...goodPatch,universe:'1x'}],new Set()).some(error=>error.id==='invalid:p1:universe'));
const duplicateEndpoints=[{key:'a',aliases:['a'],name:'A',port:'ETH 1',ip:'10.0.0.1'},{key:'b',aliases:['b'],name:'B',port:'ETH 1',ip:'010.0.0.001'},{key:'c',aliases:['c'],name:'C',port:'ETH 1',ip:'10.0..1'}];
const ipErrors=c.detectProjectErrors(duplicateEndpoints,[],new Set());assert.equal(ipErrors.length,2);
assert.equal(ipErrors.find(error=>error.id.startsWith('duplicate-ip:')).targets.length,2);
let order=0,errors=c.reconcileProjectErrors(new Map(),detected,()=>++order);
const initialOrder=errors.get('fixture-id:1').order;
errors=c.reconcileProjectErrors(errors,detected,()=>++order);assert.equal(order,2);assert.equal(errors.get('fixture-id:1').order,initialOrder);
errors=c.reconcileProjectErrors(errors,[],()=>++order);assert.equal(errors.size,0);
errors=c.reconcileProjectErrors(errors,detected,()=>++order);assert(errors.get('fixture-id:1').order>initialOrder);
assert(source('collectProjectErrors').includes('app.fixturePatch||[]'));assert(!source('collectProjectErrors').includes('patchSheets'));
assert(source('openProjectError').includes('deviceConfigExpandedDevices.add'));assert(source('openProjectError').includes("activePatchSheetId='master'"));
assert(source('openProjectError').includes('fixturePatchViewOptions.columns[column.key]=true'));
assert(source('clearProjectState').includes('resetProjectErrors()'));assert(source('loadProjectPayload').includes('resetProjectErrors()'));
assert(!html.includes('data-sheet-tab="deviceConfig"'));assert(!html.includes('data-sheet-tab="ipAddresses"'));assert(html.includes('data-sheet-tab="network"'));
const navigation=vm.createContext({commitFixturePatchUndo:()=>{},closePatchOops:()=>{},universeDragCancel:null,closePatchToolbarMenu:()=>{},activeNetworkSubTab:'deviceConfig',activeSheetTab:'home',activeControlNetworkTab:'consoles',controlViewMode:'card',activeDistroLabelTab:'labels',labelsHaveBeenGenerated:()=>false,render:()=>{},closeProjectErrorsMenu:()=>{},closeFrontEditorPane:()=>{},closeFanOutFormat:()=>{},closePatchFormatModal:()=>{},closeDeviceConfigFormat:()=>{},closeDeviceConfigColumns:()=>{},closeRackEditor:()=>{},closeSheetSubMenus:()=>{}});
for(const name of ['setSheetTab','activeApplicationPageName'])vm.runInContext(source(name),navigation);
navigation.setSheetTab('network');assert.equal(navigation.activeSheetTab,'deviceConfig');assert.equal(navigation.activeApplicationPageName(),'Network ~ Device Config');
navigation.setSheetTab('ipAddresses');assert.equal(navigation.activeSheetTab,'deviceConfig');assert.equal(navigation.activeApplicationPageName(),'Network ~ Device Config');
const menu={dataset:{},innerHTML:'',contains:()=>false},menuProject={ignoredProjectErrors:[]},menuContext=vm.createContext({projectErrors:new Map(),document:{activeElement:null},$:()=>menu,escapeAttr:c.escapeAttr,escapeHtml:c.escapeHtml,ensureProjectInfo:()=>menuProject});
for(const name of ['projectErrorToken','ignoredProjectErrorIds','orderedProjectErrors','activeProjectErrorList','updateProjectErrorsMenu'])vm.runInContext(source(name),menuContext);
menuContext.updateProjectErrorsMenu();assert(menu.innerHTML.includes('No active project errors'));assert(menu.innerHTML.includes('Show All Errors'));
for(let i=0;i<7;i++)menuContext.projectErrors.set(String(i),{id:String(i),description:'Error '+i,order:i});
menuContext.updateProjectErrorsMenu();assert.equal((menu.innerHTML.match(/data-error-key=/g)||[]).length,5);assert(menu.innerHTML.indexOf('Error 6')<menu.innerHTML.indexOf('Error 5'));assert(!menu.innerHTML.includes('Error 1'));
menuProject.ignoredProjectErrors=['6'];menu.dataset.content='';menuContext.updateProjectErrorsMenu();assert(!menu.innerHTML.includes('Error 6'));assert(menu.innerHTML.includes('Error 5'));
assert(source('handleProjectErrorsKeydown').includes("event.key==='Escape'"));assert(source('updateProjectErrorsPage').includes('groupedProjectErrors(visible)'));
for(const file of ['info_txt/welcome_message.json']){const doc=JSON.parse(fs.readFileSync(root+file));assert(doc.title.includes('V'+documentationMajor));assert(JSON.stringify(doc).toLowerCase().includes('browser'));assert(JSON.stringify(doc).length>300)}
console.log('PASS: V32 console-only caps/text fitting, Network routing, grouped errors, validation boundaries, recency/resolution, and current major-release JSON.');
assert.equal(menuContext.projectErrorToken("fixture-id:FOH's"),'fixture-id%3AFOH%27s');
navigation.setSheetTab('networkEquipment');assert.equal(navigation.activeNetworkSubTab,'deviceConfig');

// V32.2: independent, model-specific software and temporary shared width controls.
const versionRefs={ma:{softwareVersions:[{mode3:'2.5',mode2:'3.9'},{mode3:'2.4',mode2:'3.8'}]},avo:{softwareVersions:[{platform:'Titan',version:'19.2'},{platform:'Titan',version:'18.0'}]},empty:{softwareVersions:[]}};
const versionItems={m:{consoleId:'ma',softwareMode:'Mode 3',softwareVersionMode3:'2.4',softwareVersionMode2:'3.8'},a:{consoleId:'avo',softwareMode:'Titan',softwareVersionPlatform:'Titan',softwareVersionValue:'18.0'},u:{consoleId:'ma',softwareMode:'Mode 3',softwareVersionCustom:'Legacy 1'}};
const v=vm.createContext({consoleRefForItem:item=>versionRefs[item.consoleId],ipAddressSourceItem:(source,id)=>versionItems[id],updateCanonicalNetworkAlias:()=>null,canonicalDeviceRackPlacement:()=>null,syncRackMountedNetworkLocations:()=>{},scheduleRackPopoutWindowsSync:()=>{},escapeAttr:c.escapeAttr,escapeHtml:c.escapeHtml,controlTableCellAttrs:()=>'',subnetGlobalKeyForField:()=>''});
for(const name of ['storedConsoleVersion','consoleAvailableVersions','consoleVersionValue','consoleVersionForMode','applyConsoleVersion','controlDeviceSoftwareVersionText','consoleTableVersionSelect','updateCanonicalDeviceField','deviceConfigControlAcceptsValue','setDeviceConfigControlValue'])vm.runInContext(source(name),v);
assert.equal(v.controlDeviceSoftwareVersionText(versionItems.m),'2.4');assert.equal(v.controlDeviceSoftwareVersionText(versionItems.a),'18.0');
let softwareOptions=v.consoleTableVersionSelect({source:'console'},versionItems.m,0);
assert(softwareOptions.includes('<select'));assert(!softwareOptions.includes('<input'));assert(!softwareOptions.includes('Other'));assert(!softwareOptions.includes('19.2'));
assert.equal(v.updateCanonicalDeviceField('console','m','softwareVersion','19.2'),false);
assert.equal(v.updateCanonicalDeviceField('console','m','softwareVersion','2.5'),true);assert.equal(versionItems.m.softwareVersionMode3,'2.5');assert.equal(versionItems.m.softwareVersionMode2,'3.9');assert.equal(versionItems.a.softwareVersionValue,'18.0');
versionItems.m.softwareMode='Mode 2';assert.equal(v.controlDeviceSoftwareVersionText(versionItems.m),'3.9');assert.deepEqual(Array.from(v.consoleAvailableVersions(versionItems.m),entry=>entry.label),['3.9','3.8']);
softwareOptions=v.consoleTableVersionSelect({},versionItems.u,0);assert(softwareOptions.includes('Legacy 1 (Unavailable)'));assert(softwareOptions.includes('selected disabled'));assert.equal(versionItems.u.softwareVersionCustom,'Legacy 1');
assert(v.consoleTableVersionSelect({},{consoleId:'empty'},0).includes('No versions available'));
let writes=0;v.updateDeviceConfigField=()=>writes++;const select={dataset:{controlKey:'softwareVersion'},value:'2.4',options:[{value:'2.4',disabled:false},{value:'2.5',disabled:false},{value:'Legacy',disabled:true}]};
v.setDeviceConfigControlValue(select,'18.0');assert.equal(writes,0);assert.equal(select.value,'2.4');v.setDeviceConfigControlValue(select,'Legacy');assert.equal(writes,0);v.setDeviceConfigControlValue(select,'2.5');assert.equal(writes,1);
const protocolList={tagName:'SELECT',dataset:{},options:[{value:'sACN',disabled:false}]};assert.equal(v.deviceConfigControlAcceptsValue(protocolList,'sACN'),true);assert.equal(v.deviceConfigControlAcceptsValue(protocolList,'Art-Net'),false);
const vlanCell={style:{background:'old',color:'old'}},vlanSelect={style:{background:'old',color:'old'},closest:()=>vlanCell};
v.ipVlanById=value=>value==='1'?{colour:'#ff0000'}:null;v.contrastText=()=> '#ffffff';vm.runInContext(source('refreshDeviceConfigVlanColour'),v);
v.refreshDeviceConfigVlanColour(vlanSelect,'1');assert.equal(vlanSelect.style.background,'#ff0000');assert.equal(vlanCell.style.background,'#ff0000');v.refreshDeviceConfigVlanColour(vlanSelect,'0');assert.equal(vlanSelect.style.background,'');assert.equal(vlanCell.style.color,'');
const small=c.calculateDeviceConfigWidths(Array(16).fill(45),2400,true,[],true),large=c.calculateDeviceConfigWidths(Array(16).fill(180),2400,true,[],true);
assert(small[1]<large[1]);assert(small[2]<large[2]);assert(small[4]<large[4]);assert(small.reduce((sum,value)=>sum+value,0)<2400);
const fullDeviceConfig=c.calculateDeviceConfigWidths(Array(17).fill(45),2400,false,[],true);assert(Math.abs(fullDeviceConfig.reduce((sum,value)=>sum+value,0)-2400)<0.001);assert(fullDeviceConfig[6]>=110);assert(fullDeviceConfig[7]>=110);
assert(!html.includes('consoleWidthEditor'));
for(const removed of ['Copy Width Settings','deviceConfigWidthProfile','deviceConfigWidthEditorRow','copyDeviceConfigWidths','restoreDeviceConfigWidths'])assert(!html.includes(removed));
assert(source('networkDeviceConfigToolbarMarkup').includes("openVlanSetup()\">VLAN Setup"));
assert(source('renderDeviceConfigView').includes('deviceConfigFiltersPanel'));assert(source('renderDeviceConfigView').includes('activeFilters'));assert(source('renderDeviceConfigView').includes('deviceConfigFiltersOpen'));
assert(source('attachDeviceConfigTableEvents').includes('deviceConfigPointerSelectionCell===cell'));assert(source('attachDeviceConfigTableEvents').includes("event.target.tagName==='SELECT'&&event.key.startsWith('Arrow')&&!event.shiftKey"));assert(source('deviceConfigControlAcceptsValue').includes("control?.tagName==='SELECT'"));
assert.match(html,/\.deviceConfigFillHandle\{[^}]*pointer-events:auto;touch-action:none;z-index:30/);assert.match(html,/\.deviceConfigCellSelected\{[^}]*overflow:visible!important/);
assert(!source('renderIpAddressView').includes('openVlanSetup'));
assert(source('closeVlanSetup').includes("activeSheetTab==='deviceConfig'"));
assert(html.includes('#vlanSetupPane,.networkDeviceConfigToolbar,.deviceConfigToolbar,#colourMenu'));
assert(!source('renderDeviceConfigView').includes('Show/Hide Columns'));
assert(html.includes("function deviceConfigColumnVisible(key){if(key==='vlan'&&!ipVlanSetup().enabled)return false"));
assert(source('measureDeviceConfigTable').includes("querySelector('.deviceConfigColumnHeadings')"));
assert(!source('controlDeviceConfigTableMarkup').includes('data-device-config-width-editor'));
assert(html.indexOf('data-sheet-tab="network"')<html.indexOf('data-sheet-tab="rackLayout"'));
assert(!source('controlDeviceSoftwareVersionText').includes('masterConsoleVersion'));assert(!source('saveConsoleFromModal').includes('syncConsoles'));
assert(html.includes(`<title>Lampy Paperwork V${appVersion}</title>`));
const vlanLegendRule=html.slice(html.indexOf('.ipVlanLegendItem{')).split('}')[0];for(const declaration of ['flex:0 0 auto','width:max-content','max-width:100%','min-height:25px','display:flex','align-items:center','justify-content:center','padding:6px 8px','background:var(--vlan-colour,#fff)',"font-family:Cochin,'Times New Roman',Times,serif",'font-size:16px','font-weight:900','text-align:center','white-space:nowrap'])assert(vlanLegendRule.includes(declaration));
console.log('PASS: independent SW selections, model/mode restrictions, invalid paste, immediate VLAN styling and shared content-based widths.');
console.log('PASS: isolated Home grid placement, responsive CSS boundaries, 90px boxes, compact onboard displays and unchanged detailed capacity guidance.');

// V33.2 Device Config full-width sizing, Control limits, complete-address fitting and project-specific removal.
const finalLimits=[[20,20],[40,60],[80,130],[60,60],[40,180],[110,110],[110,110],[40,80],[40,70],[40,90],[40,80],[40,70],[40,80],[40,85],[40,80],[40,120]];
for(const available of [500,1280,3000]){
 const widths=c.calculateDeviceConfigWidths(Array(16).fill(300),available,true,[],true);
 finalLimits.forEach(([min,max],i)=>{assert(widths[i]>=min);assert(widths[i]<=max);assert.equal(c.deviceConfigColumnLimits(i,true,true).min,min);assert.equal(c.deviceConfigColumnLimits(i,true,true).max,max)});
}
for(const available of [1280,3000])assert(Math.abs(c.calculateDeviceConfigWidths(Array(17).fill(100),available,false,[],true).reduce((sum,value)=>sum+value,0)-available)<0.001);
for(const obsolete of ['consoleWidthEditor','consoleColumnWidths','copyConsoleWidths','restoreConsoleWidths'])assert(!html.includes(obsolete));
assert(source('measureConsoleCellText').includes('[...row.cells]'));assert(source('measureConsoleCellText').includes("ipSegmentedState(segmented).parts.join('.')"));
const projectA={skipConsoleRemovalConfirmation:false},projectB={skipConsoleRemovalConfirmation:false};
let activeProject=projectA,persisted=0,rendered=0;
const modalFields={consoleRemovalSkip:{checked:false},consoleRemovalCancel:{focus:()=>{}}};
const removal=vm.createContext({app:{controlNetwork:{consoles:[{id:'one',name:'One',deviceConfigPorts:[{id:'p',ip:'1.2.3.4'}]},{id:'two',name:'Two'}],npus:[{id:'npu'}]}},ensureProjectInfo:()=>activeProject,persist:()=>persisted++,render:()=>rendered++,controlExpandedDevices:new Set(['console:one']),deviceConfigExpandedDevices:new Set(['console:one']),pendingConsoleRemoval:null,$:id=>modalFields[id],document:{removeEventListener:()=>{},querySelector:()=>null},consoleRemovalFocus:()=>{}});
for(const name of ['deleteConsoleById','closeConsoleRemoval','confirmConsoleRemoval','handleConsoleRemovalKeydown','containConsoleRemovalFocus'])vm.runInContext(source(name),removal);
removal.pendingConsoleRemoval={id:'one',project:projectA};removal.closeConsoleRemoval(false);assert.equal(removal.app.controlNetwork.consoles.length,2);assert.equal(projectA.skipConsoleRemovalConfirmation,false);
removal.pendingConsoleRemoval={id:'one',project:projectA};removal.app.controlNetwork.consoles.reverse();modalFields.consoleRemovalSkip.checked=true;removal.confirmConsoleRemoval();
assert.deepEqual(Array.from(removal.app.controlNetwork.consoles,item=>item.id),['two']);assert.equal(projectA.skipConsoleRemovalConfirmation,true);assert.equal(removal.app.controlNetwork.npus.length,1);assert.equal(persisted,1);assert.equal(rendered,1);
activeProject=projectB;assert.equal(removal.deleteConsoleById('two',projectA,true),false);assert.equal(projectB.skipConsoleRemovalConfirmation,false);
assert.equal(removal.deleteConsoleById('missing',projectB,true),false);assert.equal(projectB.skipConsoleRemovalConfirmation,false);
removal.pendingConsoleRemoval={id:'two',project:projectA};removal.confirmConsoleRemoval();assert.equal(removal.app.controlNetwork.consoles.length,1);
assert(source('clearProjectState').includes('closeConsoleRemoval(false)'));assert(source('loadProjectPayload').includes('closeConsoleRemoval(false)'));
assert(source('removeConsole').includes('role="alertdialog"'));assert(source('removeConsole').includes('Do Not Show Again for This Project'));assert(source('removeConsole').includes('project.skipConsoleRemovalConfirmation===true'));
const pctx=vm.createContext({defaultProductionVisibility:()=>({}),defaultDeviceConfigColumns:()=>({}),DEFAULT_IP_VLANS:[],vlanTemplateRows:()=>[],normaliseFanOutFormat:()=>({}),normalisePowerFormat:()=>({}),normaliseIpAddressFormat:()=>({}),normaliseDeviceConfigFormat:()=>({}),normaliseVlanSetup:()=>({}),APP_FONT_OPTIONS:[{value:'Arial,Helvetica,sans-serif'}],PROJECT_DEFAULT_FONT:'Arial,Helvetica,sans-serif'});
vm.runInContext('const PDF_TITLE_SIZES=[10,12,14,16,18,20,22,24,26,28,30],PDF_FOOTER_SIZES=[5,6,7,8,9,10];',pctx);
pctx.LampyPdfFilenames=require('../js/pdf-filenames.js');
for(const name of ['normaliseDeviceConfigPdfPreferences','normaliseImportMatch','fixtureOverrideKey','normaliseFixtureOverrides','normaliseLabelPreview','positionGridNumber','normalisePositionSummaryFormat','defaultPdfTextStyle','defaultProjectSettings','normaliseProjectFont','normalisePdfTextStyle','normalisePdfSize','limitPdfTemplateLines','normaliseProjectSettings','projectJobTypes','normaliseProjectExtraFields','normaliseCustomProductionFields','normaliseProductionContacts','syncLightingVendorFields','defaultProjectInfo','normaliseProjectInfo'])vm.runInContext(source(name),pctx);
const customProductionRoundTrip=pctx.normaliseProjectInfo(JSON.parse(JSON.stringify({productionOrder:['production_stage','tourManager'],customProductionFields:[{id:'production_stage',name:'Stage Manager'}],production:{production_stage:'Alice'},productionVisible:{production_stage:false},productionContacts:{production_stage:[{id:'contact_stage',type:'email',value:'stage@example.test',visible:true}]}})));assert.equal(customProductionRoundTrip.production.production_stage,'Alice');assert.equal(customProductionRoundTrip.productionVisible.production_stage,false);assert.equal(customProductionRoundTrip.customProductionFields[0].id,'production_stage');assert.equal(customProductionRoundTrip.productionContacts.production_stage[0].id,'contact_stage');
assert.equal(pctx.defaultProjectInfo().skipConsoleRemovalConfirmation,false);assert.equal(pctx.normaliseProjectInfo({}).skipConsoleRemovalConfirmation,false);
assert.equal(pctx.normaliseProjectInfo({skipConsoleRemovalConfirmation:'true'}).skipConsoleRemovalConfirmation,false);
assert.equal(pctx.normaliseProjectInfo(JSON.parse(JSON.stringify({skipConsoleRemovalConfirmation:true}))).skipConsoleRemovalConfirmation,true);
assert(!source('settingsPayload').includes('skipConsoleRemovalConfirmation'));
console.log('PASS: V32.2 final bounds, editor removal, stable-ID deletion, cancel/stale-project safety and per-project preference normalization.');

// V33.3 Fixture Patch import and Position Summary preview.
const importContext=vm.createContext({});
for(const name of ['normaliseImportMatch','parsePatchImportUniAddress','patchImportMappedRows'])vm.runInContext(source(name),importContext);
for(const value of ['3/280',' 3 , 280 ','3-280','3.280'])assert.deepEqual(JSON.parse(JSON.stringify(importContext.parsePatchImportUniAddress(value))),{universe:'3',address:'280'});
for(const value of ['','3','3:280','0/280','3/0','3/513'])assert.deepEqual(JSON.parse(JSON.stringify(importContext.parsePatchImportUniAddress(value))),{universe:'',address:''});
importContext.patchImportState={headers:['Combined','Universe','Address','Fixture'],rows:[['3.280','','','Test'],['4/120','8','','Test'],['5-200','','240','Test'],['bad','','','Test']],mapping:{0:'uniAddress',1:'universe',2:'address',3:'fixture'}};
const mapped=JSON.parse(JSON.stringify(importContext.patchImportMappedRows()));
assert.deepEqual(mapped[0],{universe:'3',address:'280',fixture:'Test'});assert.deepEqual(mapped[1],{universe:'8',address:'120',fixture:'Test'});assert.deepEqual(mapped[2],{universe:'5',address:'240',fixture:'Test'});assert.deepEqual(mapped[3],{universe:'',address:'',fixture:'Test'});
const importFields=vm.runInNewContext(html.match(/const PATCH_IMPORT_FIELDS=\[(.*?)\n\];/s)[0]+';PATCH_IMPORT_FIELDS');
assert.equal(importFields.findIndex(field=>field.key==='uniAddress'),importFields.findIndex(field=>field.key==='address')+1);
assert(importFields.find(field=>field.key==='uniAddress').terms.includes('dmx address'));
const mappingContext=vm.createContext({});vm.runInContext(html.match(/const PATCH_IMPORT_FIELDS=\[(.*?)\n\];/s)[0],mappingContext);for(const name of ['normaliseImportKey','defaultPatchImportMapping'])vm.runInContext(source(name),mappingContext);
assert.deepEqual(JSON.parse(JSON.stringify(mappingContext.defaultPatchImportMapping(['Uni/Add','Universe','Address']))),{0:'uniAddress',1:'universe',2:'address'});
assert.equal(mappingContext.defaultPatchImportMapping(['DMX Address'])[0],'uniAddress');
assert(source('patchImportSuggestionResults').includes('query.length<3'));
const suggestionFilter={manufacturerSearch:'ab',fixtureSearch:'',activeSuggestion:'manufacturerSearch'},suggestionContext=vm.createContext({patchImportMatchFilter:()=>suggestionFilter,normaliseImportMatch:value=>String(value).replace(/\W/g,'').toLowerCase(),patchImportMatchManufacturers:()=>['Ayrton'],patchImportMatchFixtures:()=>[{manufacturer:'Ayrton',fixture:'Diablo'}]});vm.runInContext(source('patchImportSuggestionResults'),suggestionContext);assert.equal(suggestionContext.patchImportSuggestionResults('x','manufacturerSearch').length,0);suggestionFilter.manufacturerSearch='ayr';assert.deepEqual(Array.from(suggestionContext.patchImportSuggestionResults('x','manufacturerSearch')),['Ayrton']);suggestionFilter.activeSuggestion='fixtureSearch';suggestionFilter.fixtureSearch='dia';assert.equal(suggestionContext.patchImportSuggestionResults('x','fixtureSearch')[0].fixture,'Diablo');
assert(source('patchImportManualMatchMarkup').includes('role="combobox"'));assert(!source('patchImportManualMatchMarkup').includes('<select'));
assert(source('patchImportSuggestionKeydown').includes("'ArrowDown'"));assert(source('patchImportSuggestionKeydown').includes("'ArrowUp'"));assert(source('patchImportSuggestionKeydown').includes("'Enter'"));assert(source('patchImportSuggestionKeydown').includes("'Escape'"));
assert(source('choosePatchImportFixture').includes("filter.manufacturer+'||'+filter.fixtureSearch"));
assert(source('addPatchImportNewFixture').includes("wattsText===''?null"));assert(source('addPatchImportNewFixture').includes("weightText===''?null"));assert(!source('addPatchImportNewFixture').includes('!Number.isFinite(watts)||!Number.isFinite(weight)'));
assert(html.includes('id="positionPdfModal"'));for(const id of ['positionPdfPaperSize','positionPdfOrientation','positionPdfLayout','positionPdfPages','positionPdfInfo'])assert(html.includes('id="'+id+'"'));
assert(source('renderHomeView').includes('openPositionSummaryPreview()\">Export Summary'));
assert(source('renderPositionsView').includes('onclick="openPositionSummaryPreview()" style="scale:0.8;">Export Summary'));
const geometryContext=vm.createContext({ensureProjectInfo:()=>({positionSummaryFormat:{layout:'rectangles',grids:{rectangles:{columns:2,rows:6},boxes:{columns:4,rows:4}}}})});for(const name of ['positionGridNumber','positionSummaryGrid','positionSummaryGeometry'])vm.runInContext(source(name),geometryContext);
const paper={w:297,h:210};assert.equal(geometryContext.positionSummaryGeometry(paper,'rectangles').cols,2);assert.equal(geometryContext.positionSummaryGeometry(paper,'rectangles').rowsPerPage,6);assert.equal(geometryContext.positionSummaryGeometry(paper,'boxes').cols,4);assert.equal(geometryContext.positionSummaryGeometry(paper,'boxes').rowsPerPage,4);
assert(source('downloadPositionSummary').includes("pdfExportFilename('position')"));assert(source('openPositionSummaryPreview').includes("beginPdfLogoPreview('position','positionPdfModal')"));
assert.equal(pctx.defaultProjectInfo().positionSummaryFormat.layout,'rectangles');assert.equal(pctx.normaliseProjectInfo({positionSummaryFormat:{layout:'boxes'}}).positionSummaryFormat.layout,'boxes');assert.equal(pctx.normaliseProjectInfo({positionSummaryFormat:{layout:'invalid'}}).positionSummaryFormat.layout,'rectangles');
console.log('PASS: V33.3 linked import suggestions, combined Uni/Add parsing, optional loads and Position Summary preview layouts.');

// V33.4 patch cleanup, single-distro menus, Device Config controls and rack fitting.
assert(html.includes(`<title>Lampy Paperwork V${appVersion}</title>`));
assert(source('appPayload').includes('syncPositionsFromPatch()'));
assert(html.includes('>Delete Patch</button>'));assert(html.includes('>Delete Imported Patch</button>'));
assert(html.includes('.deviceConfigFillHandle{position:absolute;right:-10px;bottom:-10px;width:20px;height:20px'));
assert(html.includes('.deviceConfigDragging,.deviceConfigDragging *{cursor:ns-resize!important;user-select:none!important}'));
assert(source('attachDeviceConfigFillHandle').includes("pointercancel"));assert(source('attachDeviceConfigFillHandle').includes("deviceConfigDragging"));assert(source('attachDeviceConfigFillHandle').includes("activeTarget||targetAt(finishEvent)"));assert(source('attachDeviceConfigFillHandle').includes("deviceConfigControlAcceptsValue(control,deviceConfigControlValue(sourceControl))"));assert(source('attachDeviceConfigFillHandle').includes("[fromPoint,fromEvent].find"));
assert(source('deviceConfigPromotedNetworkPort').includes("ports.length===1"));assert(!source('deviceConfigPromotedNetworkPort').includes('deviceConfigNetworkParentMode'));
assert(source('deviceConfigParentRow').includes('data-device-config-tree'));assert(source('handleDeviceConfigTreeKeydown').includes("ArrowRight"));assert(source('handleDeviceConfigTreeKeydown').includes("ArrowLeft"));assert(source('focusDeviceConfigCell').includes("tree.focus()"));
const v334MenuContext=vm.createContext({activeSheetTab:'powerSheet',distroRanges:()=>v334MenuContext.ranges,ensureProjectInfo:()=>({powerSupplies:v334MenuContext.supplies}),setSheetTab:()=>{},activePowerSubTab:'calcs',activePowerDistro:0,activePatchSheetId:'master',normalisePatchSheets:()=>[],app:{controlNetwork:{npus:[],racks:[]}},supplies:[]});vm.runInContext(source('powerPhaseTotalsAvailable'),v334MenuContext);vm.runInContext(source('sheetSubMenuRoutes'),v334MenuContext);
v334MenuContext.ranges=[{idx:0,d:{name:'Main'}}];assert.deepEqual(JSON.parse(JSON.stringify(v334MenuContext.sheetSubMenuRoutes('powerSheet').map(item=>item.label))),['Power Calcs','Fan Outs','Power Schematic']);assert.deepEqual(JSON.parse(JSON.stringify(v334MenuContext.sheetSubMenuRoutes('fanOuts'))),[]);
v334MenuContext.ranges=[{idx:0,d:{name:'Main'}},{idx:1,d:{name:'B'}}];assert.deepEqual(JSON.parse(JSON.stringify(v334MenuContext.sheetSubMenuRoutes('powerSheet').map(item=>item.label))),['Power Calcs','Fan Outs','Power Schematic','Phase Totals']);
v334MenuContext.ranges=[{idx:0,d:{name:'Main'}}];v334MenuContext.supplies=[{},{}];assert(v334MenuContext.sheetSubMenuRoutes('powerSheet').map(item=>item.label).includes('Phase Totals'));
const deleteContext=vm.createContext({recordFixturePatchUndo:()=>{},app:{fixturePatch:[{location:'FOH'}],patchSheets:[{id:'import',rows:[{location:'LX'}]}],gdtfFiles:{fixture:{}},gdtfMatches:{match:{}}},repositoryGdtfBytes:new Map([['fixture',new Uint8Array()]]),ensureProjectInfo:()=>deleteContext.project,project:{positions:[{name:'FOH'},{name:'LX'},{name:'Manual'}]},patchFixtureRows:()=>deleteContext.app.fixturePatch,normalisePatchSheets:value=>value,positionKey:value=>String(value||'').trim().toLowerCase(),confirm:message=>{deleteContext.confirmation=message;return true},clearFixturePickerThumbnails:()=>deleteContext.thumbnailsCleared=true,selectedPatchRows:new Set(['a']),selectedPatchCells:new Set(['b']),selectedUnpatchIds:new Set(['c']),selectedPatchGroupEditIds:new Set(['d']),unlockedPatchGroups:new Set(['e']),duplicatePatchRows:new Set(['f']),duplicateAddressRows:new Set(['g']),confirmedDuplicateAddressKeys:new Set(['h']),fixturePatchUndoHistory:[{}],showPatchUndoList:true,pendingPatchAdds:[{}],activePatchSheetId:'import',activePatchCellChange:{},persist:()=>deleteContext.persisted=true,render:()=>deleteContext.rendered=true});
vm.runInContext(source('fixturePatchDataSummary'),deleteContext);vm.runInContext(source('deleteFixturePatch'),deleteContext);deleteContext.deleteFixturePatch();assert(deleteContext.confirmation.includes('complete Fixture Patch'));assert.equal(deleteContext.app.fixturePatch.length,0);assert.equal(deleteContext.app.patchSheets.length,0);assert.deepEqual(JSON.parse(JSON.stringify(deleteContext.project.positions)),[{name:'Manual'}]);assert.equal(deleteContext.repositoryGdtfBytes.size,0);assert(deleteContext.thumbnailsCleared&&deleteContext.persisted&&deleteContext.rendered);assert.equal(deleteContext.activePatchSheetId,'master');
const rackContext=vm.createContext({rackViewFor:()=> 'front'});vm.runInContext(source('rackAutoZoom'),rackContext);assert.equal(rackContext.rackAutoZoom({units:6,depthMm:700},680,'front',768),Math.floor(Math.min(680/1050,768/480)*1000)/1000);assert(rackContext.rackAutoZoom({units:24,depthMm:700},680,'front',768)<rackContext.rackAutoZoom({units:6,depthMm:700},680,'front',768));assert(source('observeRackCardAutoFit').includes('ResizeObserver'));assert(source('renderRackLayoutView').includes('observeRackCardAutoFit(view)'));
console.log('PASS: V33.4 complete patch deletion, single-distro menus, Device Config controls and measured rack fitting.');

// V33.5 position names merge across every project location source.
assert(html.includes(`<title>Lampy Paperwork V${appVersion}</title>`));
const v335=vm.createContext({app:{fixturePatch:[{location:'foh',colour1:'#ff0000',colour2:''}],controlNetwork:{consoles:[{location:'FOH ',deviceConfigPorts:[{location:'fOh'}]}],npus:[{location:'foh',deviceConfigPorts:[{location:'FOH'}]}],networkDevices:[{location:'FoH',portSettings:[{location:' foh '}]}],racks:[{location:'FOH',devices:[]}]}},normalisePosition:value=>({name:String(value?.name||value?.location||'').trim(),colour1:value?.colour1||'',colour2:value?.colour2||'',colour3:value?.colour3||''}),normaliseBlankColour:value=>String(value||'').trim(),ensureProjectInfo:()=>v335.project,project:{positions:[{name:'FOH',colour1:'',colour2:'#00ff00',colour3:''},{name:'foh',colour1:'#ff0000',colour2:'',colour3:'#0000ff'}]},patchFixtureRows:()=>v335.app.fixturePatch,syncRackMountedNetworkLocations:()=>v335.racksSynced=true});vm.runInContext(source('positionKey'),v335);vm.runInContext(source('positionLocationItems'),v335);vm.runInContext(source('syncPositionsFromPatch'),v335);vm.runInContext(source('updatePositionReferences'),v335);v335.syncPositionsFromPatch();assert.equal(v335.project.positions.filter(position=>position.name).length,1);assert.deepEqual(JSON.parse(JSON.stringify(v335.project.positions[0])),{name:'FOH',colour1:'#ff0000',colour2:'#00ff00',colour3:'#0000ff'});assert(v335.positionLocationItems().every(item=>!item.location||item.location==='FOH'));assert(v335.racksSynced);v335.updatePositionReferences('FOH','Front of House');assert(v335.positionLocationItems().every(item=>!item.location||item.location==='Front of House'));
console.log('PASS: V33.5 project-wide position merging and reference canonicalisation.');

// V33.6 Device Config parent deletion action.
assert(html.includes(`<title>Lampy Paperwork V${appVersion}</title>`));
assert(source('deviceConfigParentRow').includes('deviceConfigDeleteButton'));
assert(source('deviceConfigPortRow').includes('deviceConfigDeleteCol'));
assert(source('deviceConfigInterfaceTwoRow').includes('deviceConfigDeleteCol'));
assert(source('controlDeviceConfigTableMarkup').includes("view==='deviceConfig'?'<th class=\"deviceConfigDeleteCol\""));
assert(source('deleteDeviceConfigDevice').includes('rack.devices=(rack.devices||[]).filter'));
console.log('PASS: V33.6 Device Config parent delete action and rack-placement cleanup.');

// V33.6 white and uncoloured Position Summary text stays black.
assert(html.includes('color:var(--pos-text,#fff)'));
assert(hasCssDeclarations('.positionPdfItem.noColour span','color:#111;text-shadow:none'));
assert(source('controlPositionStripStyle').includes('colourSetPresentation(colours)'));
assert(html.includes('const PROJECT_LOGO_MAX_DIMENSION=800'));
assert(source('compactUploadedLogo').includes("canvas.toDataURL('image/jpeg',PROJECT_LOGO_JPEG_QUALITY)"));
assert(source('flushPersist').includes('LampyProjectStorage.save('));
assert(!html.includes('.patchPdfPreviewPage .fixturePatchTable .type{width:15%!important}'));
assert(source('applyPatchTableColumnWidths').includes('patchColumnContentWidth'));
console.log('PASS: V33.6 white and uncoloured position text uses black.');

// V33.8 keeps clean reviewed display labels separate from exact GDTF modes.
assert(html.includes(`<title>Lampy Paperwork V${appVersion}</title>`));
const modeContext=vm.createContext({normaliseAssetPath:v=>v||'',normaliseImportMatch:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]+/g,'')});
for(const name of ['normalisePatchMode','normaliseFixtureGdtf','normaliseFixtureModeAliases','fixtureModeKey','fixtureDisplayMode','fixtureCanonicalMode','normaliseFixtureList'])vm.runInContext(source(name),modeContext);
const ayrtonLibrary=JSON.parse(fs.readFileSync(root+'json/fixtures/ayrton.json','utf8')).fixtures,acmeLibrary=JSON.parse(fs.readFileSync(root+'json/fixtures/acme.json','utf8')).fixtures;
const domino=modeContext.normaliseFixtureList([ayrtonLibrary.find(item=>item.fixture==='Domino LT')])[0],rivale=modeContext.normaliseFixtureList([ayrtonLibrary.find(item=>item.fixture==='Rivale Profile')])[0],pixelLine=modeContext.normaliseFixtureList([acmeLibrary.find(item=>item.fixture==='Pixel Line Ip')])[0];
assert.equal(modeContext.fixtureCanonicalMode(domino,'Extended_540'),'Extended');assert.equal(modeContext.fixtureCanonicalMode(rivale,'Extended_540'),'Extended');assert.equal(modeContext.fixtureCanonicalMode(pixelLine,'Mode11 70DMX'),'Mode 11');
assert.equal(domino.modes.Extended.sourceMode,'Extended_540');assert.equal(rivale.modes.Extended.sourceMode,'Extended_540');assert.equal(pixelLine.modes['Mode 11'].sourceMode,'Mode11 70DMX');
const migrationContext=vm.createContext({normaliseImportMatch:modeContext.normaliseImportMatch,fixturePatchReference:{manufacturers:{Ayrton:[domino],ACME:[pixelLine]}},app:{fixturePatch:[{manufacturer:'Ayrton',fixture:'Domino LT',mode:'Extended_540',channels:70,gdtfMode:'Extended_540'}]},fixtureGdtfReference:(fixture,mode,channels)=>({gdtfSpec:'fixture.gdtf',gdtfMode:fixture.modes[mode].sourceMode,gdtfPath:'gdtf/'+channels}),normalisePatchSheets:value=>value,fixturePatchSelection:{manufacturer:'',fixture:'',mode:''},selectedPatchFixture:()=>null});
for(const name of ['normalisePatchMode','fixtureModeKey','fixtureDisplayMode','fixtureCanonicalMode','libraryFixtureForPatchRow','migratePatchModeNames'])vm.runInContext(source(name),migrationContext);
assert(migrationContext.migratePatchModeNames(migrationContext.app.fixturePatch));assert.deepEqual(JSON.parse(JSON.stringify(migrationContext.app.fixturePatch[0])),{manufacturer:'Ayrton',fixture:'Domino LT',mode:'Extended',channels:70,gdtfMode:'Extended_540',gdtfSpec:'fixture.gdtf',gdtfPath:'gdtf/70'});
const importModeContext=vm.createContext({normaliseImportMatch:modeContext.normaliseImportMatch,normalisePatchMode:modeContext.normalisePatchMode});vm.runInContext(source('patchImportExactModeName'),importModeContext);assert.equal(importModeContext.patchImportExactModeName(domino,{gdtfMode:'Extended_540',channels:70}),'Extended');
console.log('PASS: V33.8 reviewed mode labels, legacy migration and raw-GDTF import matching.');


// V33.11 shared export chrome and Project Owner details.
assert(html.includes(`<title>Lampy Paperwork V${appVersion}</title>`));
assert(source('patchSheetTabsMarkup').includes("if(!sheets.length)return ''"));
assert(source('defaultProjectInfo').includes("projectOwner:''"));
assert(source('defaultProjectInfo').includes("includeOwnerDetailsInPdfFooters:false"));
assert(source('normaliseProjectInfo').includes("base.file.includeOwnerDetailsInPdfFooters=base.file.includeOwnerDetailsInPdfFooters===true"));
assert(!source('renderGeneralSettings').includes('Project Owner'));
assert(source('renderFileInfo').includes('Include Project Owner Details in PDF Footers'));
assert(source('renderFileInfo').includes('Project Owner'));
assert(source('updateProjectFileField').includes("el.type==='checkbox'?el.checked:el.value"));
assert(source('projectInfoRevisionNotes').includes("projectOwner:'Project owner'"));
assert(html.includes('.pdfPageFooter{'));
assert(html.includes('font:7px/1.15 Arial,sans-serif'));
assert(html.includes('color:#9A9A9A'));
assert(source('createExportPage').includes('pdfPageFooterMarkup(documentName)'));
assert(source('createExportPage').includes('pdfLaterPageHeader'));
assert(source('renderPositionSummaryPreview').includes("createExportPage(d,pageIndex,'Position Summary')"));
assert(source('createPatchPdfPage').includes("createExportPage(d,pageIndex,'Fixture Patch')"));
assert(source('appendPowerPdfPreviewPage').includes('powerPdfDocumentName'));
assert(source('makeExportPageWithSection').includes("createExportPage(d,pageIndex,'Distro Labels')"));
assert(source('renderFixturePatchPdfPreview').includes('finalisePdfPageChrome'));
assert(source('finishPowerPdfPreview').includes('finalisePdfPageChrome'));
assert(source('renderExportPages').includes('finalisePdfPageChrome(exportPages)'));
assert(source('positionSummaryGeometry').includes('footerMm=12'));
const tabContext=vm.createContext({app:{patchSheets:[]},activePatchSheetId:'master',normalisePatchSheets:value=>value,patchSheetById:()=>null,patchFixtureRows:()=>[{id:'master'}],escapeHtml:value=>String(value),escapeJsAttr:value=>String(value)});
vm.runInContext(source('patchSheetTabsMarkup'),tabContext);assert.equal(tabContext.patchSheetTabsMarkup(),'');tabContext.app.patchSheets=[{id:'import',name:'Imported',diffs:{}}];assert(tabContext.patchSheetTabsMarkup().includes('>Patch <span'));
const footerProject={file:{projectName:'Arena Show',version:'2',versionDate:'',projectOwner:'Lighting Team',email:'crew@example.test',phoneNumber:'+44 7700 900000',includeOwnerDetailsInPdfFooters:true},projectSettings:{pdf:{footer:{left:'Page {page} of {pages}',centre:'{project} • Version {version}',right:'{owner}\n{email} \\ {phone}'}}}};const footerContext=vm.createContext({ensureProjectInfo:()=>footerProject,escapeHtml:value=>String(value),escapeAttr:value=>String(value),formatDisplayDate:value=>String(value||'')});
for(const name of ['pdfProductionContactFields','pdfLinkedFieldDefinitions','pdfLinkedTemplateValues','pdfTemplateValues','expandPdfTemplate','pdfPageFooterMarkup'])vm.runInContext(source(name),footerContext);
assert(footerContext.pdfPageFooterMarkup().includes('Lighting Team'));assert(footerContext.pdfPageFooterMarkup().includes('crew@example.test '+String.fromCharCode(92)+' +44 7700 900000'));assert(footerContext.pdfPageFooterMarkup().includes('Page 1 of 1'));assert(footerContext.pdfPageFooterMarkup().includes('Arena Show • Version 2'));
footerProject.file.includeOwnerDetailsInPdfFooters=false;assert(!footerContext.pdfPageFooterMarkup().includes('Lighting Team'));assert(!footerContext.pdfPageFooterMarkup().includes('crew@example.test'));assert(!footerContext.pdfPageFooterMarkup().includes('+44 7700 900000'));assert(footerContext.pdfPageFooterMarkup().includes('Page 1 of 1'));
console.log('PASS: V33.11 shared PDF chrome, owner details and single-master Patch tabs.');


// V34 Fixture Patch fixed min/max widths and responsive unlocked Mode editing.
assert(html.includes(`<title>Lampy Paperwork V${appVersion}</title>`));
assert(source('patchColumnWidthSetting').includes('PATCH_FIXED_COLUMN_WIDTHS'));
assert(source('patchColumnWidthSetting').includes('PATCH_COLUMN_WIDTHS'));
assert(source('patchColumnWidthSetting').includes('return {...setting}'));
assert(html.includes('location:{min:90,max:260}'));
assert(source('attachFixturePatchTableEvents').includes('fixturePatchCellSelected'));
assert(!source('attachFixturePatchTableEvents').includes('select[data-patch-field="mode"]'));
assert(source('updatePatchRowField').includes('patchCommittedMode'));
assert(source('reconcilePatchModeAddress').includes('addressFreeInRows(others,universe,address,channels)'));
assert(source('applyPatchField').includes('reconcilePatchModeAddress(row)'));
assert(!source('attachFixturePatchTableEvents').includes("event.target.tagName==='SELECT'&&event.key.startsWith('Arrow')&&!event.shiftKey"));
assert(source('attachFixturePatchFillHandle').includes('pointercancel'));
assert(html.includes('.fixturePatchFillHandle{position:absolute'));
assert(html.includes('.fixturePatchGroupUnlocked .fixturePatchTable input,.fixturePatchGroupUnlocked .fixturePatchTable select{'));
assert(!html.includes('fixturePatchWidthEditorRow'));
assert(!html.includes('Temporary Live Column Widths'));
assert(!html.includes('fixturePatchColumnWidths'));
assert(source('patchTableColgroup').includes('data-patch-column'));
assert(source('renderFixturePatchGroup').includes("patchTableColgroup(cols,!!sheet)"));
assert(source('patchPdfGroupElement').includes('patchTableColgroup(cols)'));
assert(source('fitPatchTableText').includes('fixturePatchEditableTable'));
assert(source('applyPatchTableColumnWidths').includes('measureContent=true'));assert(source('applyPatchTableColumnWidths').includes('live||measureContent'));assert(source('renderFixturePatchView').includes('applyPatchTableColumnWidths(sheet,!editable)'));assert(source('renderFixturePatchView').includes('if(!editable)fitPatchTableText(sheet)'));
assert(source('fitPatchTableText').includes('size>8'));
assert(source('fitPatchTableText').includes("el.style.whiteSpace='normal'"));
assert(source('fitPatchTableText').includes('size*1.1*3'));
assert(!source('defaultPatchViewOptions').includes('PATCH_COLUMN_WIDTHS'));
console.log('PASS: V34 Fixture Patch fixed min/max widths, responsive unlocked Mode editing, address reconciliation and three-line text fitting.');

// V34 consolidates Power navigation and summary presentation.
assert(html.includes(`<title>Lampy Paperwork V${appVersion}</title>`));
assert(html.includes("data-sheet-tab=\"powerSheet\" onclick=\"setSheetTab('powerSheet')\">Power</button>"));assert(!html.includes('data-sheet-tab="fanOuts"'));
assert(source('setSheetTab').includes("if(tab==='fanOuts'){activePowerSubTab='fanOuts';tab='powerSheet'}"));
assert(!html.includes('function powerSubTabsMarkup('));assert(source('sheetSubMenuRoutes').includes('Fan Outs'));assert(source('sheetSubMenuRoutes').includes('powerPhaseTotalsAvailable'));
assert(source('powerSuppliesMarkup').includes('powerFeedOverview'));assert(!source('powerSuppliesMarkup').includes('Calculated at circuit voltage'));
assert(source('fanOutActiveUnitSlots').includes('return active.length?active:[0,1,2,3]'));
assert(source('renderPowerSheetView').includes("activePowerSubTab==='fanOuts'"));assert(source('fanOutPdfSourceViews').includes("powerPdfSourceViews(ranges,true)"));
assert(html.includes('.powerSheetTable:not(.powerExtraSheet) thead th{border-top:2.5px solid #000}'));assert(html.includes('.powerSheetTable:not(.powerExtraSheet) thead th:nth-child(n+4):nth-child(-n+19){font-size:11px}'));
console.log('PASS: V34 Power navigation, linked supply cards, empty Fan Outs and main-table headers.');

// V34 Navigation and Toolbar Layout.
assert(html.includes("data-sheet-tab=\"distroLabels\" onclick=\"setSheetTab('distroLabels')\">Labels</button>"));
assert(!source('sheetSubMenuRoutes').includes('Power Calcs — ${name}'));
assert(!source('sheetSubMenuRoutes').includes('Fan Outs — ${name}'));
assert(source('distroLabelTabsMarkup').includes('distroLabelDistroTabs'));
assert(source('distroLabelTabsMarkup').includes('tableDistroTabs distroLabelTabs'));
assert(!source('distroLabelTabsMarkup').includes("fixtureNameModeControl('labels')"));
assert(!source('renderTableView').includes("view.appendChild(makeDistroTabs"));
assert(source('render').includes("labelDistroHost.appendChild(makeDistroTabs"));
assert(source('setTableDistro').includes('activeLabelDistro=idx'));assert(source('setLabelDistro').includes('activeTableDistro=idx'));
assert(source('activeApplicationPageName').includes('Labels ~ ${view}'));
assert(html.includes('.powerLinkedSummaryRow{display:flex;flex-wrap:nowrap'));
assert(html.includes('.btn{border:2px solid #000;background:rgb(217, 217, 217);border-radius:7px;padding:10px 12px;cursor:pointer}'));
assert(html.includes('.projectTab,.sheetTab{border:2px solid #000;background:#fff;border-radius:7px;padding:9px 14px;cursor:pointer;font-weight:700}'));
assert(html.includes('.projectTab.active,.sheetTab.active{background:rgb(0, 96, 210);color:rgb(255, 255, 255);border:2px solid #000}'));
assert(html.includes('.tableDistroTab.active{background:rgb(0, 96, 210);color:rgb(255, 255, 255);border:2px solid #000}'));
assert(html.includes('.distroLabelNav{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:space-between;background:rgb(185, 185, 185);border:2px solid rgb(0, 0, 0);border-radius:8px;margin:0 0 10px;padding:6px 10px;width:100%}'));
assert(html.includes('.sheetTabs{display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;width:100%;margin:0 0 10px;padding:10px;background:#b9b9b9;border:2px solid #000;border-radius:8px}'));
assert(html.includes('.tableDistroTabs{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 0}'));
assert(source('sheetSubMenuRoutes').includes("else if(tab==='distroLabels'){"));assert(!source('sheetSubMenuRoutes').includes('Front — ${name}'));
assert(source('fixtureNameMode').includes("['labels','fanOut'].includes(area)?'power':area"));
assert(source('buildDistroHeading').includes('distroPreviewHeadingControls'));assert(source('buildDistroHeading').includes('event.stopPropagation()'));
assert(!source('render').includes('+ Socapex'));
assert(html.includes('.btn.primary{background:#00a61d;color:#fff;border:2px solid #000;font-weight:700}'));
assert(html.includes('.btn.add{font-weight:800;font-size:14px;line-height:1;padding:8px;background:#00a61d;color:#fff;border:2px solid #000}'));
assert(html.includes('.projectTab,.sheetTab{border:2px solid #000;background:#fff;border-radius:7px;padding:9px 14px;cursor:pointer;font-weight:700}'));
console.log('PASS: V34 Power and Labels navigation, horizontal summary cards and shared toolbar styling.');

// V35 generated Labels remain deliberately separate from live Power data.
assert(html.includes(`<title>Lampy Paperwork V${appVersion}</title>`));
assert(source('defaultProjectInfo').includes('labelPreview:null'));
assert(source('normaliseProjectInfo').includes('base.labelPreview=normaliseLabelPreview(info.labelPreview)'));
assert(source('distroLabelTabsMarkup').includes("Generate Labels"));
assert(source('distroLabelTabsMarkup').includes("Update Labels"));
assert(!source('distroLabelTabsMarkup').includes('+ Distro'));
assert(source('setSheetTab').includes("tab==='distroLabels'&&!labelsHaveBeenGenerated()"));
assert(source('render').includes('Generate Labels to create this preview.'));
assert(source('syncPowerRowToRcboLabel').includes('labelsHaveBeenGenerated()&&!force'));assert(source('updatePowerAuxLabel').includes('if(!labelsHaveBeenGenerated())'));assert(source('updatePowerOutputLabel').includes('if(!labelsHaveBeenGenerated())'));
assert(source('generateLabels').includes('generatedAt:new Date().toISOString()'));assert(source('generateLabels').includes('data:generatedLabelData()'));assert(source('withGeneratedLabelPreview').includes('Object.assign(app,cloneProjectValue(preview.data))'));
assert(source('openExportLayout').includes("Generate Labels before exporting."));
assert(source('buildDistroHeading').includes('distroPreviewGeneratedAt'));
assert(!source('buildDistroHeading').includes('distroSummaryMeta'));
assert(html.includes('.networkDeviceConfigToolbar{display:flex;align-items:center;justify-content:space-between'));
assert(source('renderDeviceConfigView').includes('networkDeviceConfigToolbar'));
assert(!source('networkSubTabsMarkup').includes("['ipAddresses','IP Address’']"));
assert(!source('sheetSubMenuRoutes').includes("label:'IP Address’'"));
console.log('PASS: V35 generated Labels, frozen Power updates, headings and Network toolbar.');

// V35.1 Labels sizing, fixed rear Socapex presentation and active navigation styles.
assert(html.includes(`<title>Lampy Paperwork V${appVersion}</title>`));
assert(html.includes(".powerSocaNameText{position:absolute;inset:3px 6px;display:flex;align-items:center;justify-content:center;overflow:hidden;white-space:normal;overflow-wrap:normal;word-break:normal;text-align:center;line-height:1;cursor:text;-webkit-text-stroke-width:.5mm}"));
assert(html.includes(".rearLabelText{position:relative;z-index:1;max-width:100%;overflow:hidden;white-space:normal;overflow-wrap:normal;word-break:normal;-webkit-text-stroke-width:1.3mm!important}"));
assert(html.includes(".rearLabel{width:var(--rear-soca-w);height:var(--rear-aux-h);border:1.2mm solid rgb(17, 17, 17);border-radius:2mm;overflow:hidden;position:relative;display:flex;align-items:center;justify-content:center;text-align:center;font-family:var(--top-font);font-weight:800;font-size:14pt;line-height:1;padding:1mm;box-sizing:border-box}"));
assert(source('rearSocaBackground').includes('rearLabelBackground(rearSocaColours(meta))'));
assert(source('makeRearLabel').includes('rearSocaBackground(meta)'));
assert(source('updateRearSocaLabel').includes('rearLabelBackground(colours)'));
assert(source('fitRearText').includes('fitTextToBox(el,8)'));
assert(html.includes('.tableDistroTabs{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 0}'));
assert(html.includes('.tableDistroTabs.distroLabelTabs{display:flex;justify-content:center;gap:8px;align-items:center;flex-wrap:wrap;width:100%;margin:0 0 14px;padding:10px;background:rgb(185, 185, 185);border:2px solid rgb(0, 0, 0);border-radius:8px}'));
assert(html.includes('.distroLabelNav{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:space-between;background:rgb(185, 185, 185);border:2px solid rgb(0, 0, 0);border-radius:8px;margin:0 0 10px;padding:6px 10px;width:100%}'));
assert(html.includes('.tableDistroTab.active{background:rgb(0, 96, 210);color:rgb(255, 255, 255);border:2px solid #000}'));
assert(html.includes('.projectTab.active,.sheetTab.active{background:rgb(0, 96, 210);color:rgb(255, 255, 255);border:2px solid #000}'));
assert(html.includes('.btn{border:2px solid #000;background:rgb(217, 217, 217);border-radius:7px;padding:10px 12px;cursor:pointer}'));
console.log('PASS: V35.1 Labels presentation, per-Socapex rear colours and navigation styling.');

// V35.5 Power PDF and Fixture Patch colour-bubble corrections, plus V35.3 styling.
assert.equal(appVersion,'64.24');
assert(html.includes(`<title>Lampy Paperwork V${appVersion}</title>`));
assert(html.includes(".powerSheetTable{table-layout:auto!important;border-collapse:collapse;font-family:Georgia,'Times New Roman',serif;font-size:14px;border:2px solid #000}"));
assert(hasCssDeclarations('.powerSocaColourCol','width:50px!important;min-width:50px!important;max-width:50px!important') && hasCssDeclarations('.powerSheetTable .fixIdCol','width:70px!important;min-width:70px!important;max-width:70px!important'));
assert(html.includes('.powerSheetTable .fixIdCol{width:70px!important;min-width:70px!important;max-width:70px!important;font-weight:800;font-size:16px}'));
assert(source('colourInputStyle').includes('colourFieldPresentation(value)'));
assert(source('powerSocaColourCellMarkup').includes("'color powerSocaColourInput'")&&source('powerSocaColourCellMarkup').includes(',true,true)'));
assert(html.includes('.fixturePatchColour{font-weight:900;text-transform:uppercase;border:1px solid #000;-webkit-text-stroke-width:var(--colour-text-stroke-width,0)'));
assert(source('labelGenerationTimestamp').includes('Labels Generated At - ${two(date.getHours())}:${two(date.getMinutes())}, on ${two(date.getDate())}/${two(date.getMonth()+1)}/${String(date.getFullYear()).slice(-2)}'));
assert(source('powerSocaColourCellMarkup').includes('rowspan=\"2\"'));
assert(source('powerSheetRowMarkup').includes('powerSocaColourCellMarkup(socaIndex,way)'));
assert(source('renderPowerSheetView').includes('<th class=\"powerSocaColourCol powerHeaderTooltip\" scope=\"col\" aria-label=\"Colour\" data-column-label=\"Colour\" tabindex=\"0\"></th>'));
assert(source('updatePowerSocaColour').includes('updateSocaMeta(inp)'));
const socaNamingContext=vm.createContext({socaRangeForIndex:()=>({start:12,d:{}})});vm.runInContext(source('automaticSocaName'),socaNamingContext);assert.equal(socaNamingContext.automaticSocaName(12),'Soca 1');socaNamingContext.socaRangeForIndex=()=>({start:12,d:{catalogue:{type:{outputs:[{id:'socapex',outputNaming:{prefix:'Circuit',start:5}}]}}}});assert.equal(socaNamingContext.automaticSocaName(13),'Circuit 6');
assert(source('cleanSocaName').includes("'Socapex '+(idx+1)"));
assert(source('normaliseSocaMeta').includes('nameCustom:m.nameCustom===true'));
assert(!html.includes('id=\"labelFormatModal\"'));
assert(html.includes('id=\"labelFormatPane\" class=\"frontEditorPane labelFormatPane\"'));
assert(source('openLabelFormat').includes("$('labelFormatPane')?.classList.add('open')"));
assert(html.includes('.showHideColumnsButton{display:inline-flex!important;align-items:center;justify-content:center;text-align:center;line-height:1.1}'));
assert(source('drawPdfRearLabelStripeCanvas').includes('drawPdfStripeCanvas(canvas,colours,scale,30,.5)'));
assert(source('preparePdfSocaColourLayers').includes("[data-rear-label-colours]"));
assert(source('preparePowerPdfView').includes('.powerSocaColourCol'));
assert(!source('hideEmptyPowerPdfColumns').includes("header.classList.contains('powerSocaColourCol')"));
assert(html.includes('.fixturePatchTable .fixturePatchColour{height:35px!important;box-sizing:border-box;border:1px solid #000!important}'));
assert(source('distroPdfProjectHeader').includes('Distro Labels - ${escapeHtml(project)}'));
assert(source('makeExportSection').includes('.distroPreviewHeadingControls'));
assert(source('makeExportPageWithSection').includes('distroPdfProjectHeader()'));
console.log('PASS: V35.5 Power PDF and Fixture Patch bubble corrections, plus prior Labels PDF styling.');

// V35.6 keeps routine editing responsive as project size grows.
assert(html.includes("const AUTOSAVE_DELAY=700"));
assert(html.includes("const BACKGROUND_VALIDATION_DELAY=180"));
assert(source('persist').includes('AUTOSAVE_DELAY'));
assert(source('scheduleProjectValidation').includes('BACKGROUND_VALIDATION_DELAY'));
assert(source('scheduleDuplicateIpWarnings').includes('BACKGROUND_VALIDATION_DELAY'));
assert(source('normalisePatchFixture').includes('PATCH_FIXTURE_NORMALISED'));
assert(source('patchFixtureRows').includes("some(row=>!row?.[PATCH_FIXTURE_NORMALISED])"));
console.log('PASS: V35.6 cached Fixture Patch normalisation and debounced background work.');

// V35.7 Power colour-cell width, clean outline and blank empty state.
assert(source('powerSocaColourCellMarkup').includes("'color powerSocaColourInput','',true,true"));
console.log('PASS: V35.7 Power colour-cell width, readable outline and blank empty state.');

// V35.8 colours remain independent when Colour 1 is blank, including Rear Labels.
assert(source('rearSocaColours').includes('if(meta?.useC3===true)add(meta?.c3)'));
assert(source('makeRearLabel').includes('rearSocaColours(meta).join'));
assert(source('updateRearSocaLabel').includes('rearLabelColours=colours.join'));
assert(source('cssStripe').includes("positionColourBackground(colours,w,'mm','.3mm')"));
assert(source('drawPdfRearLabelStripeCanvas').includes('drawPdfStripeCanvas(canvas,colours,scale,30,.5)'));
const v358=vm.createContext({$:()=>({value:'4'}),escapeAttr:value=>String(value),normaliseHex:value=>String(value||'').toLowerCase(),colourTextToHex:value=>String(value||'')});
for(const name of ['rearSocaColours','outlinedStripeBandStops','positionStripeBands','positionColourBackground','rearLabelBackground','rearSocaBackground','cssStripe'])vm.runInContext(source(name),v358);
const independentColours={c1:'',c2:'#ff0000',c3:'#0000ff',useC2:true,useC3:true};
assert.deepEqual(JSON.parse(JSON.stringify(v358.rearSocaColours(independentColours))),['#ff0000','#0000ff']);
assert(v358.rearSocaBackground(independentColours).includes('#ff0000')&&v358.rearSocaBackground(independentColours).includes('#0000ff'));
assert(v358.cssStripe('',independentColours.c2,true,independentColours.c3,true).includes('#ff0000')&&v358.cssStripe('',independentColours.c2,true,independentColours.c3,true).includes('#0000ff'));
console.log('PASS: V35.8 independent Colour 2/3 rendering and Rear Label Colour 3 output.');

// V35.9 applies the Position Summary text rule to every editable colour field.
const v359=vm.createContext({colourTextToHex:value=>String(value||''),normaliseHex:value=>String(value||'')});
vm.runInContext(source('colourSetPresentation'),v359);
vm.runInContext(source('colourFieldPresentation'),v359);
assert.deepEqual(JSON.parse(JSON.stringify(v359.colourFieldPresentation(''))),{background:'#ffffff',text:'#111111',outline:'transparent',shadow:'none'});
assert.equal(v359.colourFieldPresentation('#ffffff').text,'#111111');
assert.equal(v359.colourFieldPresentation('#ffff00').text,'#ffffff');
assert.equal(v359.colourFieldPresentation('#ffff00').outline,'#000000');
assert(source('setColourTextInput').includes('applyColourFieldPresentation'));
assert(source('styleColourTextInput').includes('applyColourFieldPresentation'));
assert(source('stylePositionColourInput').includes('applyColourFieldPresentation'));
assert(source('colourInputControl').includes('text-shadow:none;--colour-text-outline:transparent'));
assert(source('patchColourCss').includes('colourFieldPresentation'));
assert(source('patchPdfColourMarkup').includes('colourFieldPresentation'));
console.log('PASS: V35.9 shared colour-field text and outline rule.');

// V35.10 applies the same contrast rule to position references and Labels.
const v3510=vm.createContext({colourTextToHex:value=>String(value||''),normaliseHex:value=>String(value||'')});
vm.runInContext(source('colourSetPresentation'),v3510);
assert.equal(v3510.colourSetPresentation([]).text,'#111111');
assert.equal(v3510.colourSetPresentation(['#ffffff']).outline,'transparent');
assert.equal(v3510.colourSetPresentation(['#ffffff','#ff0000']).text,'#ffffff');
assert.equal(v3510.colourSetPresentation(['#ffffff','#ff0000']).outline,'#000000');
assert(source('controlPositionStripStyle').includes('colourSetPresentation(colours)'));
assert(source('controlLocationCellStyle').includes('powerPositionCellStyle({positionColours:colours})'));
assert(source('powerPositionCellStyle').includes('colourSetPresentation(colours)'));
assert(source('powerSheetSlotResult').includes('savedPosition?.colour3'));
assert(source('networkPortPositionStyle').includes('--pos-text:#111;--pos-text-shadow:none'));
assert(source('networkPortLocationOptions').includes('colourSetPresentation(colours)'));
assert(source('makeLabel').includes('applyLabelColourRule(el,style)'));
assert(source('makeRearLabel').includes("applyBackgroundColourTextPresentation(text,rearSocaColours(meta),'1.3mm')"));
assert(source('makeRearAuxLabel').includes('applyBackgroundColourTextPresentation'));
assert(source('makeRearOutputLabel').includes('applyBackgroundColourTextPresentation'));
assert(source('applyFixIdColoursToLabel').includes('label.useC3'));
console.log('PASS: V35.10 shared position-reference and Labels contrast rule.');

// V35.11 unifies live page toolbars and uses Fixture Patch Home Stats in Control.
assert(html.includes('.sheetWrap .homeDashboardToolbar,.sheetWrap .fixturePatchToolbar,.sheetWrap .powerSheetToolbar,.sheetWrap .fanOutToolbar,.sheetWrap .controlNetworkToolbar,.sheetWrap .networkDeviceConfigToolbar,.sheetWrap .ipAddressToolbar,.sheetWrap .distroLabelNav,.sheetWrap .positionsToolbar,.sheetWrap .universeDetailToolbar,.sheetWrap .rackWorkspaceHeader{background:rgb(185,185,185);border:2px solid #000}'));
assert(html.includes('.controlParameterStats{display:flex;align-items:center;gap:6px;flex-wrap:wrap}'));
assert(source('controlParameterSummaryMarkup').includes('homeStat homeStatCompact controlParameterStat'));
assert(source('controlParameterSummaryMarkup').includes("row.mode+' Parameters'"));
console.log('PASS: V35.11 shared live-page toolbars and Control capacity Home Stats.');

// V35.12 keeps Power colour and position text legible without layered shadows.
assert(html.includes('.powerSheetTable .positionCol .powerPositionText,.fanOutTable .positionCol .powerPositionText{-webkit-text-stroke-width:var(--power-position-stroke-width,0);-webkit-text-stroke-color:var(--power-position-outline,transparent);paint-order:stroke fill;text-shadow:none!important}'));
assert(source('colourSetPresentation').includes("shadow:'none'"));
assert(source('powerPositionCellStyle').includes('--power-position-outline:${presentation.outline}'));
console.log('PASS: V35.12 Power colour and position text use one thin contrast outline without shadows.');

// V35.13 gives every multi-colour value a black outline.
assert.equal(v359.colourSetPresentation(['#ffff00','#a855f7']).outline,'#000000');
assert(source('controlPositionStripStyle').includes('--pos-text-outline:${presentation.outline}'));
assert(html.includes('.controlPositionName,.positionPdfItem span{-webkit-text-stroke-color:var(--pos-text-outline,transparent);paint-order:stroke fill;text-shadow:none!important}'));
console.log('PASS: V35.13 multi-colour values use a black text outline.');

// V35.14 scopes the 1.3 mm black outline to Position Summary only.
assert(html.includes('.homePositionStrip .controlPositionName,.positionPdfItem span{-webkit-text-stroke-width:1.3mm}'));
assert(source('applyBackgroundColourTextPresentation').includes("outlineWidth='.5mm'"));
console.log('PASS: V35.14 scopes the 1.3 mm black outline to Position Summary.');

// V35.14 keeps Power Calcs white text readable with its own 0.5 mm black outline.
// Only the empty swatch surface paints. The interactive colour editor stays accessible.
const swatchContext=vm.createContext({app:{socaMeta:[{c1:'Green',c2:'Blue',c3:''}]},escapeAttr:String,
  colourFieldPresentation:value=>({background:({Green:'#00ad00',Blue:'#0093e9'})[value]||'#ffffff'}),
  colourInputControl:(attrs,value)=>`<input ${attrs} value="${value}">`});
vm.runInContext(source('powerSocaColourCellMarkup'),swatchContext);
for(const [way,bg] of [[1,'#00ad00'],[3,'#0093e9'],[5,'#ffffff']]){
  const cell=swatchContext.powerSocaColourCellMarkup(0,way);
  assert(cell.includes(`style="background-color:${bg}"><input`));
  assert.equal(cell.replace(/<[^>]*>/g,''),'');
}
assert(hasCssDeclarations('.powerSocaSwatch>.powerSocaColourInput','opacity:0'));
assert(html.includes('.powerSocaSwatch:focus-within{outline:2px solid #2b78ff}'));
assert(html.includes('.powerSheetTable .positionCol .powerPositionText,.fanOutTable .positionCol .powerPositionText{-webkit-text-stroke-width:var(--power-position-stroke-width,0);-webkit-text-stroke-color:var(--power-position-outline,transparent);paint-order:stroke fill;text-shadow:none!important}'));
assert(html.includes('.powerSheetTable tbody .ampsCol,.powerSheetTable tbody .ampsCol input{-webkit-text-stroke-width:.5mm;-webkit-text-stroke-color:#000;paint-order:stroke fill}'));
assert(source('powerSheetRowMarkup').includes('--power-soca-outline:${socaPresentation.outline}'));
console.log('PASS: V35.14 Power Calcs white text uses a 0.5 mm black outline.');

// V36 uses JSON VLAN templates without replacing customised project settings.
assert.equal(appVersion,'64.24');
const vlanTemplateJson=JSON.parse(fs.readFileSync(root+'json/vlan_colour_options.json','utf8'));
const vlanContext=vm.createContext({
 DEFAULT_IP_VLANS:Array.from({length:11},(_,index)=>({id:String(index),name:['Untagged/MGMT','sACN','Art-Net','RoboCam'][index]||'',colour:['#ffffff','#e5b7b7','#b7cbe4','#ffd5b3'][index]||'#ffffff',selected:false})),
 vlanColourReference:[],vlanTemplateReference:{},
 normaliseVlanNumber:(value,fallback='0')=>String(value??fallback).trim()||String(fallback),
 normaliseHex:(value,fallback='#ffffff')=>/^#[0-9a-f]{6}$/i.test(String(value||'').trim())?String(value).trim():fallback,
 colourTextToHex:(value,fallback='#ffffff')=>/^#[0-9a-f]{6}$/i.test(String(value||'').trim())?String(value).trim():fallback,
 normaliseIpAddressValue:value=>String(value||''),app:{controlNetwork:{networkDevices:[]}}
});
for(const name of ['normaliseVlanColourReference','vlanTemplateName','vlanTemplateRows','vlanRowsEqual','vlanSetupCanAutoApply','normaliseVlanSetup','detectedVlanTemplateBrands'])vm.runInContext(source(name),vlanContext);
const vlanReference=vlanContext.normaliseVlanColourReference(vlanTemplateJson);vlanContext.vlanTemplateReference=vlanReference.templates;
assert.equal(vlanReference.templates.Generic.length,11);assert.equal(vlanReference.templates.Luminex.length,21);assert.equal(vlanReference.templates.Pathway.length,11);assert.deepEqual(JSON.parse(JSON.stringify(vlanReference.templates.Pathway.find(row=>row.id==='0'))),{id:'0',name:'Uplink',colour:'#FFFFFF'});assert(vlanReference.colours.some(colour=>colour.hex.toLowerCase()==='#ff40ff'));
vlanContext.app.controlNetwork.networkDevices=[{manufacturer:'luminex'}];assert.deepEqual(JSON.parse(JSON.stringify(vlanContext.detectedVlanTemplateBrands())),['Luminex']);
vlanContext.app.controlNetwork.networkDevices=[{manufacturer:'Luminex'},{manufacturer:'Pathway'}];assert.deepEqual(JSON.parse(JSON.stringify(vlanContext.detectedVlanTemplateBrands())),['Luminex','Pathway']);
const retained=vlanContext.normaliseVlanSetup({enabled:true,templateSource:'Luminex',templateCustomised:false,vlans:[{id:'0',name:'ISL',colour:'#ffffff',selected:true}]});assert.equal(retained.enabled,true);assert.equal(retained.vlans[0].selected,true);assert(vlanContext.vlanSetupCanAutoApply(retained));
const custom=vlanContext.normaliseVlanSetup({enabled:false,templateSource:'Pathway',templateCustomised:true,vlans:[{id:'1',name:'Tour VLAN',colour:'#123456',selected:true}]});assert.equal(custom.vlans[0].name,'Tour VLAN');assert.equal(custom.vlans[0].colour,'#123456');assert(!vlanContext.vlanSetupCanAutoApply(custom));
assert(source('applyVlanTemplate').includes('selectedById'));assert(source('applyVlanTemplate').includes('...setup'));assert(source('updateVlanSetupField').includes('templateCustomised=true'));assert(source('selectVlanColour').includes('templateCustomised=true'));assert(source('saveNetworkDeviceFromModal').includes('syncVlanTemplateDefaults()'));assert(source('removeNetworkEquipmentDevice').includes('syncVlanTemplateDefaults()'));assert(source('removeIpNetworkDevice').includes('syncVlanTemplateDefaults()'));assert(source('loadNetworkExpansionReference').includes('syncVlanTemplateDefaults()'));assert(!source('vlanTemplateControlsMarkup').includes("['automatic','Automatic']"));
console.log('PASS: V36 JSON VLAN templates, vendor detection, edit protection and retained VLAN state.');

// V36.1 keeps VLAN templates and Power text readable.
assert.equal(appVersion,'64.24');
assert(!source('vlanTemplateControlsMarkup').includes("['automatic','Automatic']"));assert(!source('setVlanTemplateChoice').includes("value==='automatic'"));assert(source('automaticVlanTemplate').includes("brands.length===1?brands[0]:'Generic'"));assert(!source('renderVlanSetupPane').includes('A non-empty Global Subnet is used for new devices'));
assert(source('powerPositionCellStyle').includes('--power-position-outline:${presentation.outline}'));assert(source('powerPositionCellStyle').includes("presentation.outline==='transparent'?'0':'.5mm'"));assert(html.includes('.powerSheetTable .positionCol .powerPositionText,.fanOutTable .positionCol .powerPositionText{-webkit-text-stroke-width:var(--power-position-stroke-width,0);-webkit-text-stroke-color:var(--power-position-outline,transparent);paint-order:stroke fill;text-shadow:none!important}'));
assert(source('powerPositionCellStyle').includes('presentation.outline'));
console.log('PASS: V36.1 always-visible VLAN template selection and Power text fitting.');

// V36.2 keeps VLAN Setup compact without template helper text.
assert.equal(appVersion,'64.24');
assert(html.includes('#vlanSetupPane label{display:block;font-size:13px;color:#333;font-weight:700;border:none;margin:0px;padding:0px}'));
assert(html.includes('.vlanSetupTable .vlanNumberCol{width:72px}'));
assert(html.includes('.vlanSetupTable .vlanColourCol{width:55px}'));
assert(html.includes('.vlanSetupTable .vlanUseCol{width:60px}'));
assert(html.includes('.vlanSetupTable th,.vlanSetupTable td{height:40px;'));
assert(html.includes('.vlanSetupTable input{height:32px!important;text-align:center}'));
assert(html.includes('.vlanSetupTable .vlanColourPicker summary{width:35px;height:25px}'));
assert(!source('vlanTemplateControlsMarkup').includes('Template changes preserve'));
console.log('PASS: V36.2 VLAN Setup labels, compact rows and column widths.');

// V36.3 refines VLAN Setup controls without changing VLAN data.
assert.equal(appVersion,'64.24');
assert(html.includes('.logoTitleRow{margin-bottom:0px}'));
assert(html.includes('.vlanGlobalSubnetCard .ipSegmentedField{border:none;border-radius:6px;background:#fff;padding:2px 5px}'));
assert(html.includes('#vlanSetupPane label{display:block;font-size:13px;color:#333;font-weight:700;border:none;margin:0px;padding:0px}'));
assert(html.includes('#vlanSetupPane #vlanTemplateChoice{height:30px}'));
assert(html.includes('.vlanSetupTable .vlanColourCol{width:55px}'));
assert(html.includes('.vlanSetupTable .vlanColourPicker summary{width:35px;height:25px}'));
assert(html.includes('.vlanSetupTable .vlanUseCol{width:60px}'));
assert(html.includes('.vlanSetupToggle{width:40px;height:30px;max-width:100%;box-sizing:border-box;display:inline-flex!important;align-items:center;justify-content:center;padding:2px 4px;font-size:16px;line-height:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:900;vertical-align:middle}'));
assert(html.includes('.vlanSetupTable .vlanNumberCol input{-moz-appearance:textfield;appearance:textfield}'));
assert(html.includes('.vlanTemplateCard{margin:0}.vlanTemplateCard .row{margin:0}'));
assert(source('vlanTemplateControlsMarkup').includes('vlanTemplateCard'));
console.log('PASS: V36.3 VLAN Setup selector, input and table controls.');

assert(html.includes('.deviceConfigDeleteButton{width:32px;height:20px;border:0;border-radius:4px;background:transparent;color:#c00000;font:900 18px/1 Arial,sans-serif;cursor:pointer}'));
console.log('PASS: V36.3 Device Config delete control dimensions.');

// V36.4 corrects Device Config's full trailing-column map so Mode is not starved by Role.
assert.equal(appVersion,'64.24');
assert(html.includes("const DEVICE_CONFIG_WIDTH_DEFAULTS=[[20,20],[45,70],[40,60],[100,130],[60,60],[100,180],[110,110],[110,110],[40,100],[40,100],[40,150],[80,120],[80,90],[110,180],[70,110],[80,120],[90,220],[34,34]];"));
console.log('PASS: V36.4 Device Config Role and Mode width allocation.');

// V36.5 keeps Control Table View focused and permits VLAN assignment on every switch port.
assert.equal(appVersion,'64.24');
assert(!source('renderConsolesTab').includes('openDeviceConfigColumns()'));
assert(!source('renderConsolesTab').includes('openDeviceConfigFormat()'));
assert(source('renderConsolesTab').includes('expandAllControlDevices()'));
assert(source('deviceConfigPortRow').includes("parentMode==='network-switch'"));
assert(source('deviceConfigParentRow').includes("parentMode!=='network-switch'||!!singlePort"));
console.log('PASS: V36.5 Control Table controls and Network Switch VLAN assignment.');

// V36.6 centres Home statistics, simplifies Power actions, and keeps locations on Device Config parents.
assert.equal(appVersion,'64.24');
assert(html.includes('.homeStats{grid-template-columns:repeat(auto-fit,115px)!important;justify-content:center}'));
assert(source('homeStatsMarkup').includes("'Universes Patched'"));
assert(html.includes('.btn.unpatch{border:2px solid #000}'));
const powerToolbarSource=source('powerSheetToolbarMarkup');
assert.equal(vm.runInNewContext(`(${powerToolbarSource})(true,"totals")`),'');
assert(!powerToolbarSource.includes('openFanOutFormat()'));
assert(!powerToolbarSource.includes('openPowerFormat()'));
assert(source('deviceConfigTableMarkup').includes('deviceConfigRowWithEmptyLocation(interfaceRow)'));
assert(source('deviceConfigTableMarkup').includes('deviceConfigRowWithEmptyLocation(deviceConfigPortRow'));
assert(source('deviceConfigRowWithEmptyLocation').includes('deviceConfigLocationCol"></td>'));
assert(html.includes('.controlNetworkView>.controlNetworkTabs{background:rgb(185,185,185);border:2px solid #000}'));
assert(html.includes('.rackWorkspaceHeader{background:#fff;border:2px solid #000}'));
console.log('PASS: V36.6 Home, Power, Device Config and Rack Layout updates.');

// V36.7 hides shared VLAN columns whenever the VLAN feature is disabled.
assert.equal(appVersion,'64.24');
assert(source('deviceConfigColumnVisible').includes("key==='vlan'&&!ipVlanSetup().enabled"));
assert(html.includes('.deviceConfigTable [hidden]{display:none!important}'));
assert(source('deviceConfigPortRow').includes("parentMode==='dmx-node'&&deviceConfigIsLuminex(device)"));
assert(source('deviceConfigVisiblePorts').includes("sort((a,b)=>(a.category==='network'?0:1)-(b.category==='network'?0:1))"));
console.log('PASS: V36.7 hides Device Config and Control VLAN columns when disabled.');

// V36.7 removes the redundant IP Address route while retaining a safe legacy redirect.
assert.equal(appVersion,'64.24');
assert(source('setSheetTab').includes("tab==='networkEquipment'||tab==='ipAddresses'"));
assert(!source('setSheetTab').includes("'deviceConfig','ipAddresses','distroLabels'"));
console.log('PASS: V36.7 removes the IP Address tab and redirects legacy routes.');

// V37 moves Global Subnet to Device Config and makes locations actionable groups.
assert.equal(appVersion,'64.24');
const deviceConfigViewSource=source('renderDeviceConfigView');
assert(!deviceConfigViewSource.includes('expandAllDeviceConfig()'));
assert(!deviceConfigViewSource.includes('collapseAllDeviceConfig()'));
assert(!deviceConfigViewSource.includes('openDeviceConfigFormat()'));
assert(source('networkDeviceConfigToolbarMarkup').includes('deviceConfigGlobalSubnetMarkup()'));
assert(deviceConfigViewSource.includes('deviceConfigLocationGroup'));
assert(!deviceConfigViewSource.includes('cell.hidden=false'));
assert(source('renderVlanSetupPane').includes("if(!setup.enabled){body.innerHTML='<div class=\"settingsCard full vlanSetupIntro\""));
assert(!source('renderVlanSetupPane').includes('globalSubnet='));
assert(source('syncDeviceConfigGlobalSubnetOverlay').includes('Apply to All Devices'));
assert(source('deleteDeviceConfigLocation').includes('Their rack placements will also be removed.'));
assert(source('deviceConfigLocationIsOpen').includes('deviceConfigOpenLocations.add(key)'));
assert(html.includes('.deviceConfigGlobalSubnetOverlay{position:fixed;z-index:100000'));
assert(html.includes('.sheetWrap.deviceConfigSubnetOpen{overflow:visible}'));
assert(!html.includes('.networkDeviceConfigToolbar{position:relative;z-index:50'));
assert(source('syncDeviceConfigGlobalSubnetOverlay').includes('document.body.appendChild(overlay)'));
assert(fs.readFileSync(root+'tests/BROWSER-CHECKLIST.md','utf8').startsWith('# V'+documentationMajor+' browser release checks'));
console.log('PASS: V37 Device Config locations, Global Subnet and disabled VLAN controls.');

// V37.3 Pathway devices expose protocols without Luminex-only processing-engine metadata.
const pathwayReference=JSON.parse(fs.readFileSync(root+'json/rack_devices/pathway.json','utf8'));
assert(pathwayReference.devices.every(device=>!Object.hasOwn(device,'processingEngines')));
assert(pathwayReference.devices.every(device=>Array.isArray(device.protocols)&&device.protocols.length));
console.log('PASS: V37.3 Pathway protocols are independent of Luminex processing engines.');

// V37.4 keeps VLAN controls in the pane header and removes the Automatic choice.
assert(source('vlanSetupPane').includes('vlanSetupHeadActions'));
assert(source('renderVlanSetupPane').includes("headerActions.innerHTML=setup.enabled?'<button class=\"btn danger\""));
assert(!source('vlanTemplateControlsMarkup').includes("['automatic','Automatic']"));
assert(source('vlanTemplateControlsMarkup').includes("[['Generic','Generic'],['Luminex','Luminex'],['Pathway','Pathway']]"));
console.log('PASS: V37.4 VLAN header control and Generic template choice.');

// V37.5 fixes pane layering, Global Subnet clipping, list drag-fill and Pathway protocol fallback.
assert.equal(appVersion,'64.24');
assert(source('renderDeviceConfigView').includes("classList.toggle('deviceConfigSubnetOpen',deviceConfigGlobalSubnetOpen)"));
assert(source('deviceConfigParentRow').includes('singlePort?.protocols?.length?singlePort.protocols:null'));
assert(source('attachDeviceConfigFillHandle').indexOf("const fromPoint=document.elementFromPoint")<source('attachDeviceConfigFillHandle').indexOf("fromEvent=pointerEvent.target"));
console.log('PASS: V37.5 Device Config overlays, list filling and Pathway protocols.');

// V37.6 shares DMX port positions between Device Config and Port Configuration.
assert.equal(appVersion,'64.24');
assert(source('deviceConfigPortsFor').includes("base.location=legacy?.location||''"));
assert(source('saveDeviceConfigPorts').includes('location:port.location'));
assert(source('deviceConfigTableMarkup').includes('deviceConfigRowWithPortLocation'));
assert(source('deviceConfigPortLocationSelect').includes('networkPortLocationOptions(port.location)'));
assert(source('deviceConfigPortLocationSelect').includes('updateDeviceConfigPortLocation(this)'));
assert(!source('deviceConfigGlobalSubnetMarkup').includes('openDeviceConfigPortConfiguration()'));assert(source('networkSubTabsMarkup').includes('Port Configuration'));
assert(source('rackPortConfigurationNavigationMarkup').includes('&lt; Previous'));
assert(source('rackPortConfigurationNavigationMarkup').includes('Next &gt;'));
assert(source('saveRackPortConfiguration').includes('location:setting.location'));
assert(!source('saveRackPortConfiguration').includes('deviceConfigPorts=[]'));
console.log('PASS: V37.6 Device Config DMX port positions and Port Configuration navigation.');

// V37.7 loads Generic on first VLAN activation and tracks native list cells by geometry.
assert.equal(appVersion,'64.24');
assert(source('enableVlans').includes("templateSource:'Generic'"));
assert(source('enableVlans').includes('await loadVlanColourReference()'));
assert(source('enableVlans').includes("templateMode:'manual'"));
assert(source('enableVlans').includes("vlanTemplateRows('Generic',selectedById)"));
assert(source('attachDeviceConfigFillHandle').includes('getBoundingClientRect()'));
assert(source('attachDeviceConfigFillHandle').includes("document.addEventListener('pointermove',move,true)"));
assert(source('attachDeviceConfigFillHandle').includes("document.removeEventListener('pointermove',move,true)"));
console.log('PASS: V37.7 Generic VLAN activation and native list-cell fill targeting.');

// V38 adds sequential DMX-port configuration and inline network-device setup.
assert.equal(appVersion,'64.24');
add('networkPortUniverseRange','shiftedNetworkPortUniverse');
assert.deepEqual(JSON.parse(JSON.stringify(c.networkPortUniverseRange(20,4))),{start:20,end:23,values:['20','21','22','23']});
assert.deepEqual(JSON.parse(JSON.stringify(c.networkPortUniverseRange('',3))),{start:1,end:3,values:['1','2','3']});
assert.equal(c.shiftedNetworkPortUniverse('',5),'6');
assert.equal(c.shiftedNetworkPortUniverse('',-10),'1');
assert.equal(c.shiftedNetworkPortUniverse('4',-5),'1');
assert.equal(c.shiftedNetworkPortUniverse('4',10),'14');
add('networkPortConfigurationRoot','updateNetworkPortQuickEnd','applyNetworkPortQuickConfig','updateNetworkPortSelectAll','toggleNetworkPortSelection','shiftSelectedNetworkPortUniverses');
const quickStart={value:'7'},quickEnd={value:''},quickAll={checked:false,indeterminate:false},quickUniverses=['','',''].map(value=>({value})),quickChecks=[false,false,false].map(checked=>({checked}));
const quickRows=quickUniverses.map((input,index)=>({querySelector:selector=>selector==='[data-network-port-select]'?quickChecks[index]:input}));
const quickRoot={querySelector:selector=>selector==='[data-network-port-quick-start]'?quickStart:selector==='[data-network-port-quick-end]'?quickEnd:selector==='[data-network-port-select-all]'?quickAll:null,querySelectorAll:selector=>selector==='[data-network-port-row]'?quickRows:selector==='[data-network-port-select]'?quickChecks:[]};
const quickControl={closest:()=>quickRoot};
c.applyNetworkPortQuickConfig(quickControl);assert.deepEqual(quickUniverses.map(input=>input.value),['7','8','9']);assert.equal(quickEnd.value,'9');
quickAll.closest=()=>quickRoot;quickAll.checked=true;c.toggleNetworkPortSelection(quickAll);assert(quickChecks.every(box=>box.checked));c.shiftSelectedNetworkPortUniverses(quickControl,5);assert.deepEqual(quickUniverses.map(input=>input.value),['12','13','14']);
quickChecks[1].checked=false;c.updateNetworkPortSelectAll(quickControl);assert.equal(quickAll.checked,false);assert.equal(quickAll.indeterminate,true);
const portMarkup=source('networkPortSettingsMarkup');
for(const required of ['Quick Config','data-network-port-quick-start','data-network-port-quick-end','Select All','data-network-port-select','&lt;&lt;&lt; 10','10 &gt;&gt;&gt;'])assert(portMarkup.includes(required));
assert(source('applyNetworkPortQuickConfig').includes('networkPortUniverseRange(start.value,rows.length)'));
assert(source('shiftSelectedNetworkPortUniverses').includes('selected?.checked'));
assert(source('deviceConfigGlobalSubnetMarkup').includes('>+ Device<'));
assert(source('networkDevicePickerMarkup').includes('Info &amp; Setup'));
assert(source('networkDevicePickerMarkup').includes('networkDeviceConfigurationMarkup(item,ref,false)'));
assert(source('networkDeviceConfigurationMarkup').includes("includePortConfiguration?networkPortSettingsMarkup(item,ref):''"));
assert(source('renderNetworkDeviceModal').includes('onclick="saveNetworkDeviceFromModal()">Add Device'));
assert(!source('renderNetworkDeviceModal').includes('openSelectedNetworkDeviceConfiguration()'));
const rackVlanDevice={source:'network',id:'node-1',ports:[{id:'net-front',category:'network',sub:'Network 1',facing:'front',vlan:'2'},{id:'net-rear',category:'network',sub:'Network 2',facing:'rear',vlan:'3'}]},savedRackVlans={};
const rackVlanContext=vm.createContext({normaliseVlan:value=>String(value||'0'),selectedIpVlans:()=>[{id:'2',name:'Control',colour:'#fff'},{id:'3',name:'Data',colour:'#fff'}],escapeAttr:value=>String(value??''),escapeHtml:value=>String(value??''),ipVlanCellStyle:()=>'',rackReferenceHasNetworkPort:()=>true,ipVlanSetup:()=>({enabled:true}),compiledDeviceConfigDevices:()=>[rackVlanDevice],deviceConfigNetworkPorts:device=>device.ports.filter(port=>port.category==='network'),deviceConfigFacingText:value=>value.charAt(0).toUpperCase()+value.slice(1),saveDeviceConfigPorts:(device,item,ports)=>{savedRackVlans.ports=ports}});
for(const name of ['unmanagedSwitchReference','setUnmanagedSwitchVlan','managedSwitchReference','rackVlanOptionsMarkup','rackDeviceNetworkPorts','rackDeviceVlanMarkup','saveRackDevicePortVlans'])vm.runInContext(source(name),rackVlanContext);
const rackVlanMarkup=rackVlanContext.rackDeviceVlanMarkup({kind:'network',item:{id:'node-1'},ref:{type:'DMX Node',portDetails:[{}]}});assert.equal((rackVlanMarkup.match(/data-rack-device-vlan-port=/g)||[]).length,2);assert(rackVlanMarkup.includes('Network 1 (Front)'));assert(rackVlanMarkup.includes('Network 2 (Rear)'));assert(!rackVlanMarkup.includes('data-rack-device-setting="vlan"'));
const rackVlanFields=[{dataset:{rackDeviceVlanPort:'net-front'},value:'3'},{dataset:{rackDeviceVlanPort:'net-rear'},value:'2'}];assert(rackVlanContext.saveRackDevicePortVlans({kind:'network',item:{id:'node-1'}},{querySelectorAll:()=>rackVlanFields}));assert.deepEqual(savedRackVlans.ports.map(port=>port.vlan),['3','2']);
console.log('PASS: V38 DMX Quick Config and inline Add Device setup.');

// V38.2 applies the supplied compact Add Device segmented fields and field order.
assert(html.includes('.ipSegmentedField{display:flex;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr);gap:3px;align-items:center;width:80%;font-family:inherit}'));
assert(html.includes('.consoleFormGrid .ipSegmentedField{height:45px;border:none;border-radius:6px;background:#fff;padding:2px 5px}'));
assert(html.includes('.ipSegmentedField input{min-width:0;width:80%!important;height:30px!important;border-radius:6px;background:transparent!important;padding:4px 1px!important;text-align:center!important;font-family:inherit;font-size:14px;font-weight:900}'));
const addDeviceSetupMarkup=source('networkDeviceConfigurationMarkup');
const addDeviceNetworkFieldOrder=['networkDeviceIp1','networkDeviceSubnet1','networkDeviceProtocol'].map(id=>addDeviceSetupMarkup.indexOf(id));
assert(addDeviceNetworkFieldOrder.every(index=>index>=0));
assert.deepEqual([...addDeviceNetworkFieldOrder].sort((a,b)=>a-b),addDeviceNetworkFieldOrder);
assert(addDeviceSetupMarkup.includes('networkDeviceLocationOptions\" value=\"${escapeAttr(item.location)}\" placeholder=\"Position\"></div>${networkFields}'));
for(const id of ['networkDeviceName','networkDeviceLocation','networkDeviceProtocol','networkDeviceNotes'])assert(addDeviceSetupMarkup.includes(`for="${id}"`));
console.log('PASS: V38.2 Add Device form sizing and field order.');

// V38.3 keeps Notes for existing-device editing only and applies the supplied form styles.
assert(html.includes('input[type=text],input[type=number],select,textarea{width:100%;height:35px;border:2px solid rgb(128,128,128);border-radius:6px;padding:8px;background:rgb(255,255,255);font-weight:800}textarea{min-height:35px}'));
assert(html.includes('.consoleLibraryInfoCard{border:1px solid #d9dee7;border-radius:7px;background:#fff;padding:9px;margin-bottom:10px}'));
assert(addDeviceSetupMarkup.includes("notesField=includePortConfiguration?`<div class=\"full\"><label for=\"networkDeviceNotes\">Notes</label>"));
assert(addDeviceSetupMarkup.includes('${notesField}${includePortConfiguration?networkPortSettingsMarkup(item,ref):\'\'}'));
console.log('PASS: V38.3 Add Device Notes visibility and supplied styles.');

// Guard against page CSS being written into a JavaScript export template.
const activeStyleStart=html.indexOf('<style'),activeStyleEnd=html.indexOf('</style>'),bodyStart=html.indexOf('<body'),sharedToolbarCss='/* V34 shared navigation and toolbar layout. */';
assert(activeStyleStart>=0&&activeStyleEnd>activeStyleStart&&activeStyleEnd<bodyStart,'Active stylesheet must precede the page body');
assert(html.slice(activeStyleStart,activeStyleEnd).includes(sharedToolbarCss),'Shared toolbar CSS must be in the active stylesheet');
assert.equal(html.split(sharedToolbarCss).length-1,1,'Shared toolbar CSS must occur exactly once');
console.log('PASS: shared toolbar CSS remains in the active stylesheet.');

// V39 Looms stores independent project data and offers vendor-aware catalogue editing.
assert.equal(appVersion,'64.24');
assert(html.includes('data-sheet-tab="looms"')&&html.indexOf('data-sheet-tab="rackLayout"')<html.indexOf('data-sheet-tab="looms"')&&html.indexOf('data-sheet-tab="looms"')<html.indexOf('data-sheet-tab="distroLabels"'));
assert(html.includes("const CABLE_CATALOGUE_MANIFEST_URL='json/cable/manifest.json';"));
const loomManifest=JSON.parse(fs.readFileSync(root+'json/cable/manifest.json','utf8'));
assert.equal(require('../js/cable-catalogue.js').manifest(loomManifest).length,15);
const loomContext=vm.createContext({LampyCableCatalogue:require('../js/cable-catalogue.js'),Date,Math,normaliseBlankColour:value=>String(value||'').trim(),crypto:{randomUUID:()=> 'uuid'}});
for(const name of ['loomId','normaliseLoomUnit','normaliseLoomLength','loomLengthText','normaliseLoomCable','normaliseLoom','normaliseLooms'])vm.runInContext(source(name),loomContext);
assert.deepEqual(JSON.parse(JSON.stringify(loomContext.normaliseLooms(undefined))),[]);
assert.equal(loomContext.loomLengthText('24','ft'),"24'");assert.equal(loomContext.loomLengthText('24','m'),'24m');
const expanded=loomContext.normaliseLoom({name:'Data',cables:[{cableType:'XLR-5',length:"24'",unit:'ft'},{cableType:'XLR-5',length:'24m',unit:'m'}]});
assert.equal(expanded.cables.length,2);assert.equal(expanded.cables[0].unit,'ft');assert.equal(expanded.cables[1].unit,'m');
assert(source('blankLoomDraft').includes('length:5'));
assert(source('saveLoomEditor').includes('Array.from({length:parseInt(row.quantity,10)}'));
assert(source('renderLoomEditor').includes('Add Loom &amp; Build More'));
assert(source('loomCardMarkup').includes('openLoomEditor')&&source('loomCardMarkup').includes('deleteLoom'));
assert(source('deleteLoomCable').includes('confirm('));
assert(source('attachLoomTableEvents').includes("'copy'")&&source('attachLoomTableEvents').includes("'paste'")&&source('attachLoomTableEvents').includes("'keydown'"));
assert(source('startLoomFill').includes('pointermove')&&source('startLoomFill').includes('persist()'));
assert(source('appPayload').includes('looms:normaliseLooms(app.looms)'));
assert(source('loadProjectPayload').includes('looms:normaliseLooms(candidate.looms)'));
assert(source('render').includes("if(activeSheetTab==='looms'){renderLoomsView();return}"));
console.log('PASS: V39 Looms catalogue, project migration, quantity expansion, editor actions and spreadsheet interactions.');

// V39.1 keeps Loom builder styling and the category-to-cable picker transition stable.
assert.equal(appVersion,'64.24');
assert(html.includes('.loomBuildTable th{background:rgb(185,185,185);color:#000;font-family:var(--project-subheader-font);font-weight:800}'));
assert(html.includes('.btn.add{font-weight:800;font-size:14px;line-height:1;padding:8px;background:#00a61d;color:#fff;border:2px solid #000}'));
assert(source('renderLoomEditor').includes('>+ Cable</button>'));
assert(html.includes('.loomTable th:last-child,.loomTable td:last-child{width:30px;min-width:30px;max-width:30px;padding:1px;border-right:none}'));
assert(html.includes('-webkit-text-stroke-width:var(--loom-title-stroke-width,.8mm);-webkit-text-stroke-color:#000;paint-order:stroke fill'));
const loomStyleContext=vm.createContext({Array,escapeAttr:value=>String(value),normaliseHex:value=>String(value||'').toLowerCase()});vm.runInContext(source('outlinedStripeBandStops'),loomStyleContext);vm.runInContext(source('loomHeadingBackground'),loomStyleContext);
assert.equal(loomStyleContext.loomHeadingBackground(['#00b311']),'#00b311');
assert(loomStyleContext.loomHeadingBackground(['#00b311','#ff0000']).includes('repeating-linear-gradient(135deg, #00b311 -2mm,#00b311 7mm, #ff0000 7mm,#ff0000 16mm)'));
assert(loomStyleContext.loomHeadingBackground(['#00b311','#ff0000','#0060d2']).includes('#0060d2 10mm,#0060d2 16mm'));
assert(source('chooseLoomCableOption').includes("showLoomCableMenu(input,category);return"));
assert(source('showLoomCableMenu').includes('event.stopPropagation();chooseLoomCableOption(button)'));
console.log('PASS: V39.1 Loom styling, three-colour headings and persistent catalogue selection.');

// V39.2 edits grouped Loom cables without discarding retained cable labels or notes.
assert.equal(appVersion,'64.24');
assert(html.includes('.loomCard.loomCardCollapsed .loomTable{display:none}'));
assert(html.includes('.loomBuildTable th:last-child,.loomBuildTable td:last-child{width:34px;padding:1px}'));
assert(source('renderLoomEditor').includes('style="margin-bottom:10px;"'));
assert(source('loomEditorRowMarkup').includes('loomBuilderDelete'));
assert(source('openLoomEditor').includes('rows:loomBuildRowsForLoom(loom)'));
assert(source('loomBuildRowsForLoom').includes('existingCableIds'));
assert(source('removeLoomBuilderRow').includes('splice'));
assert(source('reconcileLoomBuilderRows').includes('b.label||b.notes'));
assert(source('reconcileLoomBuilderRows').includes('loomCableFromBuilderRow(row)'));
assert(source('saveLoomEditor').includes('reconcileLoomBuilderRows(loom,rows)'));
assert(source('toggleLoomCard').includes('collapsedLoomCards'));
assert(source('loomCardMarkup').includes('onclick="toggleLoomCard'));
assert(source('loomCardMarkup').includes('onclick="event.stopPropagation()"'));
console.log('PASS: V39.2 grouped Loom editing, retained cable data and collapsible viewer cards.');

// V40 keeps Looms compact and provides a derived, category-organised Cable List.
assert.equal(appVersion,'64.24');
assert(html.includes('.loomGroup{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start;border-bottom:4px solid #9b9b9b;padding-bottom:10px}'));assert(html.includes('.loomCard{width:100%;border:2px solid #000'));
assert(html.includes('.loomTable{width:100%;border-collapse:collapse;table-layout:fixed;font-family:var(--project-body-font)}'));
assert(html.includes('.loomTable tbody td{height:20px;border:0}.loomTable tbody td[data-loom-cell],.loomTable tbody td.loomDeleteCell{border-bottom:1px dashed #9b9b9b}'));
assert(html.includes('font:800 12px/1 var(--project-body-font)'));
assert(html.includes('.loomCableMenuBack{border:1px solid #667085!important'));
assert(source('showLoomCableMenu').includes('data-loom-cable-back'));
assert(source('returnToLoomCableCategories').includes("showLoomCableMenu(input,'')"));
assert(source('setLoomSubTab').includes("tab==='cableList'"));
assert(source('renderLoomsView').includes('Cable List'));
assert(source('loomCableListGroups').includes("'Uncategorised'"));
assert(source('loomCableListGroups').includes('loomCableGroupKey(cable)'));
assert(source('loomCableListMarkup').includes('<th>Quantity</th><th>Looms</th>'));
assert(source('activeApplicationPageName').includes("'Looms ~ Cable List'"));
console.log('PASS: V40 compact Loom styling, category Back navigation and aggregate Cable List.');

// V40.1 places Loom navigation in its toolbar and compacts Loom card actions.
assert.equal(appVersion,'64.24');
assert(html.includes('.loomCardActions{grid-column:3;align-self:center;justify-self:end;display:flex;flex-direction:row;flex-wrap:nowrap;gap:4px;align-items:center;width:max-content;max-width:100%;white-space:nowrap;transform:scale(.8);transform-origin:right center}'));
assert(html.includes('.loomTable th{background:#8d8d8d;color:#fff'));
assert(html.includes('.loomCableListTable{width:100%;border-collapse:collapse;table-layout:fixed'));
assert(html.includes('.loomCableListTable th,.loomCableListTable td{width:25%;'));
assert(!source('renderLoomsView').includes('tableDistroTabs distroLabelTabs loomSubTabs'));
console.log('PASS: V40.1 Loom toolbar tabs, equal Cable List columns and compact card actions.');

// V40.2 keeps Loom navigation consistent between the page toolbar and main-tab hover menu.
assert.equal(appVersion,'64.24');
assert(html.includes('.loomsToolbar{display:flex;justify-content:space-between;gap:12px;align-items:center;border:2px solid #000;border-radius:8px;background:rgb(185,185,185);padding:2px 12px}'));
assert(html.includes('.loomSubTabs{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:10px}'));
assert(source('renderLoomsView').includes('<div class="loomsToolbar"><div>${tabs}</div>${activeLoomSubTab'));
assert(source('sheetSubMenuRoutes').includes("add('Looms'"));
assert(source('sheetSubMenuRoutes').includes("add('Cable List'"));
console.log('PASS: V40.2 Loom toolbar matches shared sub-tab navigation and main-tab hover routes.');

// V40.3 keeps extension Looms linked, ordered beside their parent and safely deletable.
assert.equal(appVersion,'64.24');
assert(html.includes('.loomsToolbar{display:flex;justify-content:space-between;gap:12px;align-items:center;border:2px solid #000;border-radius:8px;background:rgb(185,185,185);padding:2px 12px}'));
assert(html.includes('.loomCardHeading{cursor:pointer;position:relative;display:grid;grid-template-columns:minmax(0,160px) minmax(0,1fr) minmax(0,160px);align-items:center;gap:4px;height:40px;min-height:40px;max-height:55px;padding:0 4px'));
assert(html.includes('.loomGroup{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start;border-bottom:4px solid #9b9b9b;padding-bottom:10px}'));
assert(source('normaliseLoom').includes('parentLoomId'));
assert(source('normaliseLooms').includes('byId.has(loom.parentLoomId)'));
assert(source('openLoomExtensionEditor').includes('activeLoomExtensionParentId=parent.id'));
assert(source('saveLoomEditor').includes('parentLoomId=loomById(activeLoomExtensionParentId)?.id'));
assert(source('loomCardMarkup').includes('+ Ext')&&source('loomCardMarkup').includes('loomCardSubheading'));
assert(source('loomDisplayGroups').includes('flatMap(child=>[child,...expand(child)])'));
assert(source('deleteLoom').includes('linked extension')&&source('deleteLoom').includes("parentLoomId=''"));
console.log('PASS: V40.3 linked Loom extensions, grouped cards and delete choices.');

// V40.4 adds saved Loom end orientation and keeps every Extension in its Feeder's right-side stack.
assert.equal(appVersion,'64.24');
assert(html.includes('.loomCardSubheading{grid-column:1;align-self:center;justify-self:start;min-width:0;max-width:100%;flex:0 0 auto;white-space:nowrap;margin:0;padding:0 6px;text-align:left;font-family:var(--project-subheader-font);font-size:18px;font-weight:900;color:#000;background:#fefefe;border:1px solid #000;border-radius:30px}'));
assert(html.includes('.loomCardExtensionButton{flex:0 0 auto;inline-size:max-content;white-space:nowrap;padding:4px 6px;font-size:18px;font-weight:800}'));
assert(html.includes('.loomEndsTogetherRow td{color:#c00000;font-weight:900'));
assert(source('normaliseLoom').includes("endsTogether=['male','female']"));
assert(source('blankLoomDraft').includes("endsTogether:''"));
assert(source('renderLoomEditor').includes('Male Ends Together')&&source('renderLoomEditor').includes('Female Ends Together'));
assert(source('toggleLoomEndsTogether').includes("===value?'':value"));
assert(source('loomEndsTogetherRowMarkup').includes('loomEndsTogetherRow'));
assert(source('loomCardMarkup').includes("extension?'EXT':'Feeder'"));
assert(source('loomCardMarkup').includes("extension?'':`<button"));
assert(source('renderLoomsView').includes('loomExtensionStack'));
assert(source('saveLoomEditor').includes('loomDescendantIds(parentLoomId).forEach'));
assert(source('toggleLoomCard').includes('loomDescendantIds(id).forEach'));
console.log('PASS: V40.4 Loom end settings, Feeder/Extension layout and focussed extension creation.');

// V40.5 refines Loom cards and makes every supply warning a navigable Project Error.
assert.equal(appVersion,'64.24');
assert(html.includes('.loomCardHeading{cursor:pointer;position:relative;display:grid;grid-template-columns:minmax(0,160px) minmax(0,1fr) minmax(0,160px);align-items:center;gap:4px;height:40px;min-height:40px;max-height:55px;padding:0 4px'));
assert(html.includes('.loomCardActions{grid-column:3;align-self:center;justify-self:end;display:flex;flex-direction:row;flex-wrap:nowrap;gap:4px;align-items:center;width:max-content;max-width:100%;white-space:nowrap;transform:scale(.8);transform-origin:right center}'));
assert(html.includes('.loomCardActions .btn.danger{width:30px;height:30px;padding:4px;font-size:12px;line-height:1}'));
assert(html.includes('.loomTable tbody td{height:20px;border:0}.loomTable tbody td[data-loom-cell],.loomTable tbody td.loomDeleteCell{border-bottom:1px dashed #9b9b9b}'));
assert(html.includes('.loomEndsTogetherRow td{color:#c00000;font-weight:900;border-top:2px solid #000!important}'));
assert(source('loomCardMarkup').includes('aria-label="Delete Loom"')&&source('loomCardMarkup').includes('>Edit</button>'));
assert(source('powerSupplyWarningEntries').includes('incomplete-load')&&source('powerSupplyWarningEntries').includes('invalid-rating')&&source('powerSupplyWarningEntries').includes('overload'));
assert(source('collectProjectErrors').includes('collectPowerSupplyErrors(distroRanges())'));
assert(source('openProjectError').includes("target.kind==='power'")&&source('openProjectError').includes("activePowerSubTab='calcs'")&&source('openProjectError').includes('openPowerSupplyPane(supply.id)'));
console.log('PASS: V40.5 Loom refinement and Power supply Project Errors.');

// V40.6 uses the shared colour rule for Position Summary and Loom headings.
assert.equal(appVersion,'64.24');
const v406=vm.createContext({normaliseHex:value=>String(value||'').toLowerCase(),colourTextToHex:value=>String(value||''),loomHeadingBackground:()=>''});
vm.runInContext(source('colourSetPresentation'),v406);vm.runInContext(source('loomHeadingStyle'),v406);
assert.deepEqual(JSON.parse(JSON.stringify(v406.colourSetPresentation(['#FFFF3D']))),{colours:['#FFFF3D'],text:'#ffffff',outline:'#000000',shadow:'none'});
assert.equal(v406.colourSetPresentation(['#FFFFFF']).text,'#111111');
assert.equal(v406.colourSetPresentation(['#FFFFFF']).outline,'transparent');
assert(v406.loomHeadingStyle({colour1:'#FFFF3D'}).includes('--loom-text:#ffffff'));
assert(v406.loomHeadingStyle({colour1:'#ffffff'}).includes('--loom-title-stroke-width:0'));
assert(source('positionSummaryMarkup').includes('controlPositionStripStyle(position,true)'));
assert(source('positionPdfItemMarkup').includes('controlPositionStripStyle(row,true)'));
assert(source('controlPositionStripStyle').includes("positionSummary?'.5mm':'.3mm'"));
assert(html.includes('.loomCardHeading{cursor:pointer;position:relative;display:grid;grid-template-columns:minmax(0,160px) minmax(0,1fr) minmax(0,160px);align-items:center;gap:4px;height:40px;min-height:40px;max-height:55px;padding:0 4px'));
assert(html.includes('.loomCardSubheading{grid-column:1;align-self:center;justify-self:start;min-width:0;max-width:100%;flex:0 0 auto;white-space:nowrap;margin:0;padding:0 6px;text-align:left;font-family:var(--project-subheader-font);font-size:18px;font-weight:900;color:#000;background:#fefefe;border:1px solid #000;border-radius:30px}'));
assert(html.includes('.loomEndsTogetherRow td{color:#c00000;font-weight:900;border-top:2px solid #000!important}'));
const loomCardSource=source('loomCardMarkup');assert(loomCardSource.includes('>+ Ext</button>')&&loomCardSource.indexOf('>+ Ext</button>')<loomCardSource.indexOf('>Edit</button>'));assert(loomCardSource.includes("extension?'EXT':'Feeder'"));
console.log('PASS: V40.6 shared Position Summary and Loom heading colour rule.');

// V40.7 refines Loom pane controls, outside closing and full-height cable choices.
assert.equal(appVersion,'64.24');
assert(html.includes('.loomCardSubheading{grid-column:1;align-self:center;justify-self:start;min-width:0;max-width:100%;flex:0 0 auto;white-space:nowrap;margin:0;padding:0 6px;text-align:left;font-family:var(--project-subheader-font);font-size:18px;font-weight:900;color:#000;background:#fefefe;border:1px solid #000;border-radius:30px}'));
assert(html.includes('.loomBuildTable{width:100%;border-collapse:collapse;table-layout:fixed;margin-top:12px}'));
assert(html.includes('.loomBuildTable th:nth-child(1),.loomBuildTable td:nth-child(1){width:120px}'));
assert(html.includes('.loomBuildTable th:nth-child(3),.loomBuildTable td:nth-child(3){width:70px}'));
assert(html.includes('.loomBuildTable input[type=number]{appearance:textfield;-moz-appearance:textfield}'));
assert(html.includes('.loomEndsChoices{display:flex;gap:8px;flex-wrap:wrap;margin-top:9px;transform:scale(.8)'));
assert(html.includes('.loomCableMenu{position:absolute;z-index:30001;width:min(290px,calc(100vw - 24px));max-height:none;overflow:visible'));
const loomEditorSource=source('renderLoomEditor');
assert(loomEditorSource.indexOf('>+ Cable</button>')<loomEditorSource.indexOf('loomEndsChoices'));
assert(!loomEditorSource.includes("'<><button"));
assert(source('loomCardMarkup').includes("extension?'EXT':'Feeder'"));
assert(source('showLoomCableMenu').includes('positionLoomCableMenu(menu,input,rect)'));
assert(source('renderLoomsView').includes('data-open-loom-editor'));
assert(html.includes('data-open-loom-editor]'));
assert(html.includes("const loomEditorPane=$('loomEditorPane'),loomClickPath=e.composedPath?.()||[]"));
assert(html.includes('!loomClickPath.includes(loomEditorPane)'));
console.log('PASS: V40.7 Loom pane controls, full cable picker and outside close.');

// V40.7 keeps Fan Out body text readable independently of the saved table format.
assert.equal(appVersion,'64.24');
assert(html.includes('.fanOutTable tbody .fixIdCol .fanOutCellText{font-size:18px!important}'));
assert(html.includes('.fanOutTable tbody .fixTypeCol .fanOutCellText,.fanOutTable tbody .positionCol .fanOutCellText{font-size:14px!important}'));
console.log('PASS: V40.7 Fan Out body-cell font sizes.');

// V40.9 retains Control outlines and preserves valid Loom parent relationships when changing type.
assert.equal(appVersion,'64.24');
assert(html.includes('.controlNetworkView .consolePositionName{-webkit-text-stroke-width:.5mm;-webkit-text-stroke-color:var(--pos-text-outline,transparent);paint-order:stroke fill}'));
assert(html.includes('.controlLocationCell.positionStyled{font-family:Cochin'));
assert(!html.includes('-webkit-text-stroke-width:.1mm;-webkit-text-stroke-color:#000;paint-order:stroke fill}.controlLocationCell.positionStyled input'));
assert(html.includes('-webkit-text-stroke-width:var(--power-position-stroke-width,0)!important'));
assert(source('controlPositionStripMarkup').includes('controlPositionName consolePositionName'));
assert(source('loomEditorEligibleFeeders').includes('loomDescendantIds(loomId)'));
assert(source('renderLoomTypeControls').includes("['feeder','Feeder'],['ext','EXT']"));
assert(source('openLoomEditor').includes("loomType:loom.parentLoomId?'ext':'feeder'"));
assert(source('setLoomEditorType').includes("loomEditorDraft.loomType==='feeder'"));
assert(source('saveLoomEditor').includes("alert('Select a valid Feeder Loom.')"));
assert(source('saveLoomEditor').includes('loom.parentLoomId=parentLoomId'));
console.log('PASS: V40.9 Control outlines and Loom type editing.');

// V40.9 spaces the Loom editor consistently and orders Extension Looms by name.
assert.equal(appVersion,'64.24');
assert(html.includes('.loomsList{display:grid;gap:10px}'));
assert(html.includes('.loomGroup{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start;border-bottom:4px solid #9b9b9b;padding-bottom:10px}'));
assert(html.includes('.loomPaneActions{display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;margin-top:16px}'));
assert(html.includes('.loomTypeTabs{display:flex;gap:10px;flex-wrap:wrap;border-bottom:2px solid #9b9b9b;margin-bottom:10px}.loomTypeTabs .projectTab{padding:6px;margin-bottom:6px}'));
assert(source('loomNameCompare').includes("sensitivity:'base'"));
assert(source('loomDisplayGroups').includes('expand(parent).sort(loomNameCompare)'));
console.log('PASS: V40.9 Loom editor spacing and alphabetical Extension ordering.');

// V40.10 refines Loom borders, replaces the Home Socapex stat and makes Position colours authoritative.
assert.equal(appVersion,'64.24');
assert(html.includes('.tourLogoSlot{display:flex;align-items:center;justify-content:center;width:165px'));
assert(html.includes('.loomCardHeading{cursor:pointer;position:relative;display:grid;grid-template-columns:minmax(0,160px) minmax(0,1fr) minmax(0,160px);align-items:center;gap:4px;height:40px;min-height:40px;max-height:55px;padding:0 4px;background:var(--loom-background,#fff)'));
assert(html.includes('.loomTable th:first-child,.loomTable td:first-child{border-left:none}'));
assert(html.includes('.loomTable th:last-child,.loomTable td:last-child{width:30px;min-width:30px;max-width:30px;padding:1px;border-right:none}'));
assert(html.includes('.loomEndsTogetherRow td{color:#c00000;font-weight:900;border-top:2px solid #000!important}'));
assert(html.includes('.loomTable tbody td[data-loom-cell],.loomTable tbody td.loomDeleteCell{border-bottom:1px dashed #9b9b9b}'));
assert(html.includes("const HOME_STAT_LAYOUT_IDS=['fixtures','universes','consoles','parameters-required','channel-count','parameters-available','universes-available','distros','looms','data-racks']"));
assert(source('normaliseHomeLayout').includes("==='socapexes'?'looms'"));
assert(source('homeStatsMarkup').includes("looms:[normaliseLooms(app.looms).length,'Looms','looms']"));
assert(source('renderHomeView').includes("'fixture-info':{title:'Fixture Summary'"));
const v4010layout=vm.createContext({});
vm.runInContext("const HOME_STAT_LAYOUT_IDS=['fixtures','universes','consoles','parameters-required','channel-count','parameters-available','universes-available','distros','looms','data-racks'];const HOME_SUMMARY_LAYOUT_IDS=['fixture-info','position-summary','dmx-universes','console-network-summary','revision-summary'];",v4010layout);
vm.runInContext(source('normaliseHomeLayout'),v4010layout);
const migratedLoomLayout=JSON.parse(JSON.stringify(v4010layout.normaliseHomeLayout({stats:[{id:'socapexes',size:'wide',visible:false}],summaries:[]})));
assert.equal(migratedLoomLayout.stats.find(item=>item.id==='looms').size,'standard');assert.equal(migratedLoomLayout.stats.find(item=>item.id==='looms').visible,false);
const v4010=vm.createContext({app:{fixturePatch:[{location:'FOH',colour1:'#ff0000',colour2:'#0000ff'}],controlNetwork:{consoles:[],npus:[],networkDevices:[],racks:[]}},project:{positions:[{name:'foh',colour1:'',colour2:'#00ff00',colour3:''}]},normalisePosition:value=>({name:String(value?.name||value?.location||'').trim(),colour1:String(value?.colour1||''),colour2:String(value?.colour2||''),colour3:String(value?.colour3||'')}),normaliseBlankColour:value=>String(value||'').trim(),ensureProjectInfo:()=>v4010.project,patchFixtureRows:()=>v4010.app.fixturePatch,syncRackMountedNetworkLocations:()=>{}});
for(const name of ['positionKey','positionLocationItems','syncPositionsFromPatch'])vm.runInContext(source(name),v4010);
v4010.syncPositionsFromPatch();
assert.equal(v4010.app.fixturePatch[0].colour1,'');
assert.equal(v4010.app.fixturePatch[0].colour2,'#00ff00');
assert.equal(v4010.app.fixturePatch[0].location,'foh');
const v4010new=vm.createContext({app:{fixturePatch:[{location:'Deck',colour1:'#ff0000',colour2:'#0000ff'}],controlNetwork:{consoles:[],npus:[],networkDevices:[],racks:[]}},project:{positions:[]},normalisePosition:value=>value,normaliseBlankColour:value=>String(value||'').trim(),ensureProjectInfo:()=>v4010new.project,patchFixtureRows:()=>v4010new.app.fixturePatch,syncRackMountedNetworkLocations:()=>{}});
for(const name of ['positionKey','positionLocationItems','syncPositionsFromPatch'])vm.runInContext(source(name),v4010new);
v4010new.syncPositionsFromPatch();
assert.deepEqual(JSON.parse(JSON.stringify(v4010new.project.positions[0])),{name:'Deck',colour1:'#ff0000',colour2:'#0000ff',colour3:''});
assert(source('updatePatchRowField').includes("field==='address'||field==='universe'||field==='location'"));
console.log('PASS: V40.10 Loom borders, Home Loom summary, Position colour syncing and centred tour logo.');

// A saved position supplies Col 3 to older rows. Explicit white, blank and per-fixture choices survive sync.
v4010.project.positions[0].colour3='#0000ff';
delete v4010.app.fixturePatch[0].colour3;
v4010.syncPositionsFromPatch();
assert.equal(v4010.app.fixturePatch[0].colour3,'#0000ff');
for(const value of ['#ffffff','','#ff0000']){
 v4010.app.fixturePatch[0].colour3=value;v4010.syncPositionsFromPatch();
 assert.equal(v4010.app.fixturePatch[0].colour3,value);
}
const colourColumns=vm.createContext({
 PATCH_COLUMNS:[{key:'fixId'},...['colour1','colour2','colour3'].map(key=>({key,field:key,colour:true}))],
 fixturePatchViewOptions:{columns:{}},normaliseBlankColour:value=>String(value??'').trim()
});
for(const name of ['patchColumnDefinitions','patchColumnVisible','patchVisibleColumns'])vm.runInContext(source(name),colourColumns);
const groupColumns=rows=>Array.from(colourColumns.patchVisibleColumns(rows),col=>col.key);
assert.deepEqual(groupColumns([{colour1:' ',colour2:''}]),['fixId']);
assert.deepEqual(groupColumns([{colour3:'#ffffff'}]),['fixId','colour3']);
assert.deepEqual(groupColumns([{colour1:'red'},{colour2:'blue',colour3:'white'}]),['fixId','colour1','colour2','colour3']);
colourColumns.fixturePatchViewOptions.columns.colour3=false;
assert.deepEqual(groupColumns([{colour1:'red',colour3:'white'}]),['fixId','colour1']);
console.log('PASS: independent group colour columns, visibility preferences, legacy position colour inheritance and explicit fixture Col 3.');


// V41 retains unpatched fixtures and adds saved Active/Ignored error management.
assert.equal(appVersion,'64.24');
assert(source('loomViewerRowMarkup').includes('class="loomDeleteCell"'));
assert(source('fitLoomCardTitle').includes('size>22'));
assert(source('fitLoomCardTitle').includes('Math.min(55'));
assert(source('observeLoomCardTitles').includes('ResizeObserver'));
assert(html.includes('.fixturePatchDuplicateActions{display:flex;gap:12px'));
assert(source('showDuplicateFixWarning').includes('action.hidden=true'));
assert(source('buildPendingPatchAdds').includes("universe:universe===null?'':String(universe)"));
assert(!source('buildPatchImportRows').includes('assignNextAddresses'));
assert(source('applyPatchField').includes("row.universe=String(value||'').trim()?"));
assert(!source('updatePatchRowField').includes('assignNextAddresses'));
assert(!source('schedulePatchAddressValidation').includes('fillBlankPatchAddresses'));
assert(!source('updatePatchAddressSuggestion').includes('nextPatchSlot'));
assert(source('clearPatchFixtureAddresses').includes("row.universe='';row.address=''"));
assert(source('confirmUnpatchFixtures').includes('clearPatchFixtureAddresses'));
assert(source('renderPatchGroupEditModal').includes('Unpatch Fixtures'));
assert(source('renderPatchGroupEditModal').includes('Delete Fixtures'));
assert(source('deleteSelectedPatchGroupFixtures').includes('app.fixturePatch=patchFixtureRows().filter'));
assert(source('normaliseProjectInfo').includes('ignoredProjectErrors'));
assert(source('refreshProjectErrors').includes('retained=(project.ignoredProjectErrors||[]).filter'));
assert(source('updateProjectErrorsMenu').includes('activeProjectErrorList().slice(0,5)'));
assert(source('renderProjectErrorsPage').includes('Active'));
assert(source('renderProjectErrorsPage').includes('Ignored'));
assert(source('projectErrorGroupMarkup').includes('Select All'));
assert(source('applyProjectErrorBulkAction').includes("if(activeProjectErrorsTab==='ignored')"));
const v41patch=vm.createContext({modeMetaFor:()=>({}),fixtureGdtfReference:()=>({}),patchFixturesFor:()=>[],reconcilePatchModeAddress:()=>{}});vm.runInContext(source('applyPatchField'),v41patch);
const blankAddressRow={universe:'1',address:'1'};v41patch.applyPatchField(blankAddressRow,'universe','');v41patch.applyPatchField(blankAddressRow,'address','');assert.equal(blankAddressRow.universe,'');assert.equal(blankAddressRow.address,'');
const v41groups=vm.createContext({});for(const name of ['projectErrorPage','groupedProjectErrors'])vm.runInContext(source(name),v41groups);
const grouped=JSON.parse(JSON.stringify(v41groups.groupedProjectErrors([{id:'p',targets:[{kind:'power'}]},{id:'f',targets:[{kind:'patch'}]},{id:'i',targets:[{kind:'ip'}]}])));assert.deepEqual(grouped.map(item=>item[0]),['Fixture Patch','Device Config','Power']);
console.log('PASS: V41 Loom title fitting, retained unpatched fixtures and grouped Active/Ignored errors.');

// V41.1 keeps Loom titles centred without allowing title fitting to resize the side controls.
assert.equal(appVersion,'64.24');
assert(html.includes('.loomCardHeading{cursor:pointer;position:relative;display:grid;grid-template-columns:minmax(0,160px) minmax(0,1fr) minmax(0,160px);align-items:center;gap:4px;height:40px;min-height:40px;max-height:55px;padding:0 4px'));
assert(html.includes('.loomCardTitle{grid-column:2;align-self:stretch;min-width:0;max-width:100%;overflow:hidden;display:flex;align-items:center;justify-content:center}'));
assert(html.includes('.loomCardSubheading{grid-column:1;align-self:center;justify-self:start;min-width:0;max-width:100%;flex:0 0 auto;white-space:nowrap'));
assert(html.includes('.loomCardActions{grid-column:3;align-self:center;justify-self:end;display:flex;flex-direction:row;flex-wrap:nowrap;gap:4px;align-items:center;width:max-content;max-width:100%;white-space:nowrap'));
assert(html.includes('.loomCardExtensionButton{flex:0 0 auto;inline-size:max-content;white-space:nowrap;padding:4px 6px;font-size:18px;font-weight:800}'));
assert(html.includes('.loomCardActions .btn{flex:0 0 auto;white-space:nowrap;padding:4px 6px}'));
assert(source('fitLoomCardTitle').includes("heading.style.height='40px'"));
assert(source('fitLoomCardTitle').includes("title.style.fontSize='30px'"));
assert(source('fitLoomCardTitle').includes('size>22'));
assert(source('fitLoomCardTitle').includes('Math.min(55'));
assert(!source('fitLoomCardTitle').includes('loomCardActions'));
assert(!source('fitLoomCardTitle').includes('loomCardSubheading'));
console.log('PASS: V41.1 stable centred Loom headings and fixed side controls.');

// V41.1 groups fixture issues into selectable rows and places error controls in the tab toolbar.
assert(html.includes('.projectErrorsTabs .projectErrorsBulkActions{margin-left:auto}'));
assert(html.includes('.projectErrorsTabBadge{display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px'));
assert(html.includes('.projectErrorGroupHead{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:14px;border-bottom:2px solid #9b9b9b;padding:0 12px 8px 16px}'));
assert(html.includes('.projectErrorGroupSelect input,.projectErrorSelect input{width:auto;transform:scale(1.5)'));
assert(html.includes('.projectErrorGroupBody[hidden]{display:none!important}'));
assert(source('renderProjectErrorsPage').includes('projectErrorsActiveTabBadge'));
assert(source('renderProjectErrorsPage').includes('<div id="projectErrorsBulkActions" class="projectErrorsBulkActions"></div></div>'));
assert(source('projectErrorGroupMarkup').includes('projectErrorGroupToggle'));
assert(source('projectErrorGroupMarkup').includes('projectErrorDisplayRows(errors)'));
assert(source('toggleProjectErrorGroupCollapsed').includes('collapsedProjectErrorGroups'));
assert(source('updateProjectErrorsPage').includes('badge.textContent=String(active.length)'));
const v411errors=vm.createContext({});vm.runInContext(source('projectErrorDisplayRows'),v411errors);
const displayRows=JSON.parse(JSON.stringify(v411errors.projectErrorDisplayRows([
  {id:'missing:a:universe',targets:[{kind:'patch',id:'a'}]},
  {id:'missing:a:address',targets:[{kind:'patch',id:'a'}]},
  {id:'missing:b:address',targets:[{kind:'patch',id:'b'}]},
  {id:'power:x',targets:[{kind:'power',supplyId:'x'}]}
])));
assert.deepEqual(displayRows.map(row=>row.map(error=>error.id)),[['missing:a:universe','missing:a:address'],['missing:b:address'],['power:x']]);
console.log('PASS: V41.1 collapsible grouped Project Errors and toolbar bulk actions.');

// V41.1 gives every unlocked Fixture Patch field Loom-style keyboard navigation.
const patchTableEventsSource=source('attachFixturePatchTableEvents');
assert(patchTableEventsSource.includes("['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter','Tab']"));
assert(!patchTableEventsSource.includes('select[data-patch-field="mode"]'));
assert(!patchTableEventsSource.includes("event.target.tagName==='SELECT'"));
assert(source('focusFixturePatchCell').includes('field.select?.()'));
assert(source('focusFixturePatchCell').includes('fixturePatchKeyboardNavigating=true'));
assert(source('focusFixturePatchCell').includes('finally{fixturePatchKeyboardNavigating=false}'));
assert(source('updatePatchRowField').includes('finalise&&!fixturePatchKeyboardNavigating'));
let patchFocused='',patchSelected='',patchExtended=false;
const patchNavCells=[];
for(let row=0;row<2;row++)for(let col=0;col<2;col++){const key=`${row}:${col}`,control={dataset:{patchGridRow:String(row),patchGridCol:String(col),patchField:col===0?'left':'right'},focus:()=>{patchFocused=key},select:()=>{patchSelected=key}};patchNavCells.push({key,querySelector:()=>control})}
const patchNavContext=vm.createContext({fixturePatchKeyboardNavigating:false,fixturePatchEditableCells:()=>patchNavCells,selectFixturePatchCell:(cell,extend)=>{patchExtended=extend;patchSelected='cell:'+cell.key}});
vm.runInContext(source('focusFixturePatchCell'),patchNavContext);
patchNavContext.focusFixturePatchCell({},patchNavCells[0],'ArrowRight',false);assert.equal(patchFocused,'0:1');assert.equal(patchSelected,'0:1');assert.equal(patchExtended,false);
patchNavContext.focusFixturePatchCell({},patchNavCells[0],'ArrowDown',true);assert.equal(patchFocused,'1:0');assert.equal(patchSelected,'1:0');assert.equal(patchExtended,true);
assert.equal(patchNavContext.fixturePatchKeyboardNavigating,false);
console.log('PASS: V41.1 Loom-style Fixture Patch keyboard navigation across text and list cells.');

// V42 shares Fixture Summary, persists project fixture overrides and uses a compact Patch grid.
assert.equal(appVersion,'64.24');
assert(!source('renderProjectErrorsPage').includes('projectErrorsHeader'));
assert(!html.includes('.projectErrorsHeader{'));
assert(source('openProjectErrorsPage').includes('data-project-errors-tab'));
assert(!html.includes('function returnFromProjectErrors('));
assert(source('renderFixturePatchView').includes('patchToolbarMenuMarkup(rows.length>0,hasPatchData)'));assert(source('patchToolbarMenuMarkup').includes('data-open-fixture-summary')); 
assert(source('renderHomeView').includes("fixtureBody=fixtureSummaryMarkup(fixtureItem?.size==='wide')"));
assert(source('openFixtureSummaryPane').includes("pane.classList.add('open')"));
assert(source('closeFixtureSummaryPane').includes("pane.classList.remove('open')"));
assert(source('fixtureSummaryMarkup').includes('fixtureGdtfAvailableForRow'));
assert(source('attachFixturePatchTableEvents').includes('let editableColumn=0'));
assert(source('attachFixturePatchTableEvents').includes('control.dataset.patchGridCol=editableColumn++'));
assert(source('focusFixturePatchCell').includes('next.dataset.patchField===fieldName'));
assert(source('focusFixturePatchCell').includes('.sort((a,b)=>parseInt'));
assert(source('defaultProjectInfo').includes('fixtureOverrides:{}'));
assert(source('normaliseProjectInfo').includes('base.fixtureOverrides=normaliseFixtureOverrides'));
assert(source('revisionTrackedState').includes('fixtureOverrides:project.fixtureOverrides'));
assert(source('loadProjectPayload').includes('applyFixtureOverridesToProjectRows()'));
assert(source('saveFixtureInfoEditor').includes('normalisePatchSheets(app.patchSheets)'));
assert(source('saveFixtureInfoEditor').includes('project.fixtureOverrides[key]'));
assert(source('openFixtureInfoModal').includes('fixtureInfoHeroMarkup'));
assert(!source('fixtureInfoHeroMarkup').includes('Add GDTF File'));
assert(source('openFixtureInfoModal').includes('fixtureInfoStoredSource'));
const v42Overrides=vm.createContext({normaliseImportMatch:value=>String(value||'').trim().toLowerCase().replace(/[^a-z0-9]+/g,'')});
for(const name of ['fixtureOverrideKey','normaliseFixtureOverrides'])vm.runInContext(source(name),v42Overrides);
const normalisedOverrides=JSON.parse(JSON.stringify(v42Overrides.normaliseFixtureOverrides({legacy:{manufacturer:'Robe',fixture:'Mega Pointe',shortName:'MP',weight:'22.5',watts:'470'}})));
assert.deepEqual(normalisedOverrides['robe|megapointe'],{manufacturer:'Robe',fixture:'Mega Pointe',shortName:'MP',weight:22.5,watts:470});
console.log('PASS: V42 Fixture Summary, project fixture overrides, direct GDTF attachment and compact Patch navigation.');

// V42 keeps display controls with the Patch filters and gives every primary toolbar action one size.
const fixturePatchViewSource=source('renderFixturePatchView');
const patchControlsSource=source('patchControlsMarkup');
assert(!fixturePatchViewSource.includes("fixtureNameModeControl('patch')"));
assert(!fixturePatchViewSource.includes('openPatchFormatModal()'));
assert(patchControlsSource.includes("fixtureNameModeControl('patch')"));
assert(!patchControlsSource.includes('openPatchFormatModal()'));
assert(html.includes('.fixturePatchToolbarActions>.btn{display:inline-flex;align-items:center;justify-content:center;width:128px;height:42px;min-width:128px'));
console.log('PASS: V42 Fixture Patch controls and uniform toolbar actions.');

// V42.1 shares the Power Position presentation with Fan Out Position cells.
assert.equal(appVersion,'64.24');
assert(source('fanOutSlotCellsMarkup').includes('fanOutCellText powerFixTypeText powerPositionText'));
assert(source('fanOutSlotCellsMarkup').includes('powerPositionCellStyle(result)'));
assert(html.includes('.powerSheetTable .positionCol .powerPositionText,.fanOutTable .positionCol .powerPositionText{-webkit-text-stroke-width:var(--power-position-stroke-width,0);-webkit-text-stroke-color:var(--power-position-outline,transparent);paint-order:stroke fill;text-shadow:none!important}'));
assert(!html.includes('.fanOutTable .positionCol .fanOutCellText{-webkit-text-stroke:.35px'));
console.log('PASS: V42.1 Fan Out positions match Power Calculations.');

// V42.1 commits Patch positions once instead of creating one Position Summary entry per keystroke.
const patchPositionCommitSource=source('updatePatchRowField');
assert(patchPositionCommitSource.includes("if(field==='location'&&!finalise)return"));
assert(patchPositionCommitSource.includes("(field==='location'&&finalise)||field==='colour1'||field==='colour2'"));
const patchPositionRow={id:'fixture-1',location:'Existing Position'};
const patchPositionContext=vm.createContext({patchFixtureRows:()=>[patchPositionRow],patchGroupUnlocked:()=>true});
for(const name of ['patchPadlockRows','patchPadlockSession','updatePatchRowField'])vm.runInContext(source(name),patchPositionContext);
patchPositionContext.updatePatchRowField({dataset:{patchId:'fixture-1',patchField:'location'},value:'N'},false);
assert.equal(patchPositionRow.location,'Existing Position');
console.log('PASS: V42.1 Fixture Patch position creation waits for a committed value.');


// V43 fixes Home customisation and adds saved Position ordering and PDF grids.
assert.equal(appVersion,'64.24');
assert(html.includes('.projectSettingsView{width:min(1300px,100%)'));
assert(html.includes('.projectProductionFieldRow{display:grid;grid-template-columns:300px 100px'));
assert(source('homeStat').includes('draggable="false"'));
assert(!source('homeStat').includes('homeLayoutControlsMarkup'));
assert(source('homeLayoutControlsMarkup').includes("id==='revision-summary'"));
assert(source('homeLayoutControlsMarkup').includes("'Small':'Big'"));
assert(source('renderHomeView').includes("headerAction:homeCustomising?'':"));
assert(source('fixtureSummaryMarkup').includes('homeFixtureSummaryColumns'));
assert(source('renderPositionsView').includes('Sort By'));
assert(source('renderPositionsView').includes('movePositionRow'));
assert(!source('renderPositionsView').includes('closePositionMenu'));
assert(source('positionColourSortPart').includes('red:1,orange:2,yellow:3,gray:4'));
assert(source('movePositionRow').includes("sortBy='manual'"));
assert(source('normalisePositionSummaryFormat').includes("sortBy:['name','colour','manual']"));
assert(source('normalisePositionSummaryFormat').includes("rectangles:{columns:positionGridNumber(grids.rectangles?.columns,2,8),rows:positionGridNumber(grids.rectangles?.rows,6,12)}"));
assert(source('normalisePositionSummaryFormat').includes("boxes:{columns:positionGridNumber(grids.boxes?.columns,4,8),rows:positionGridNumber(grids.boxes?.rows,4,12)}"));
assert(html.includes('.positionPdfGrid.rectangles .positionPdfItem{aspect-ratio:3/.5}'));
assert(html.includes('.positionPdfGrid.boxes .positionPdfItem{aspect-ratio:2/1}'));
assert(source('positionSummaryGeometry').includes('footerMm=12'));
assert(source('renderPositionSummaryPreview').includes('geometry.leftMm'));
assert(source('positionSummaryPdfBytes').includes("#positionPdfPages .exportPage"));
assert(source('positionSummaryPdfBytes').includes('patchPdfPageToJpeg(page)'));
assert(source('positionSummaryPdfBytes').includes('buildPdfImageFile(images,d.ptW,d.ptH)'));
assert(source('pdfPageCaptureScale').includes('#positionPdfPages'));
assert(source('positionPdfHeaderMarkup').includes("join(' - ')"));
assert.deepEqual([...source('syncPdfPreviewLogoControls').matchAll(/\['(vendor|secondary)'/g)].map(match=>match[1]),['vendor','secondary']);
assert(source('exportRightLogoMarkup').includes('logoSource(project.logo)'));
assert(!source('exportRightLogoMarkup').includes('logos.tour'));
const v43Position=vm.createContext({colourDisplayName:value=>String(value||''),ensureProjectInfo:()=>({positionSummaryFormat:{layout:'rectangles',sortBy:'colour',grids:{rectangles:{columns:2,rows:6},boxes:{columns:4,rows:4}}}})});for(const name of ['positionGridNumber','positionSummaryGrid','positionColourSortPart','comparePositionColours','positionSummaryGeometry'])vm.runInContext(source(name),v43Position);
const greenOrder=[{name:'Green White',colour1:'Green',colour2:'White'},{name:'Green',colour1:'Green',colour2:''},{name:'Green Yellow',colour1:'Green',colour2:'Yellow'}].sort(v43Position.comparePositionColours).map(item=>item.name);assert.deepEqual(greenOrder,['Green','Green Yellow','Green White']);
const rectangleGeometry=v43Position.positionSummaryGeometry({w:297,h:210},'rectangles');assert.equal(rectangleGeometry.perPage,12);assert(rectangleGeometry.topMm>=rectangleGeometry.headerMm);assert(rectangleGeometry.topMm+rectangleGeometry.gridH<=210-rectangleGeometry.footerMm+0.001);
const boxGeometry=v43Position.positionSummaryGeometry({w:297,h:210},'boxes');assert.equal(boxGeometry.perPage,16);assert(boxGeometry.topMm+boxGeometry.gridH<=210-boxGeometry.footerMm+0.001);
assert.equal(pctx.normaliseProjectInfo({exportLogos:{tour:false}}).exportLogos.tour,true);
console.log('PASS: V43 Home customisation, mandatory Tour Logo, Position ordering and PDF grids.');

// V43.1 outlines white bands in every shared multi-colour Position background.
assert.equal(appVersion,'64.24');
const positionStripeContext=vm.createContext({escapeAttr:value=>String(value),normaliseHex:value=>String(value||'').toLowerCase()});
vm.runInContext(source('outlinedStripeBandStops'),positionStripeContext);
vm.runInContext(source('positionStripeBands'),positionStripeContext);
const outlinedWhiteBands=positionStripeContext.positionStripeBands(['#00b311','#ffffff','#ff0000']);
assert(outlinedWhiteBands.includes('#000 30px,#000 calc(30px + .5mm)'));
assert(outlinedWhiteBands.includes('#ffffff calc(30px + .5mm),#ffffff calc(60px - .5mm)'));
assert(source('controlPositionStripStyle').includes("positionStripeBands(colours,30,'px',positionSummary?'.5mm':'.3mm')"));
assert(source('drawPositionSummaryStripeFill').includes("colour==='#ffffff'"));
assert(source('drawPositionSummaryStripeFill').includes('whiteOutlineMm=.5'));
assert(source('drawPositionSummaryStripeFill').includes('whiteOutlineMm*PDF_MM_TO_PT'));
assert(source('drawPositionSummaryStripeFill').includes("whiteBands.forEach(points=>pdfPoly(doc,points,'S'))"));
console.log('PASS: V43.1 multi-colour Position white bands use a 0.5 mm black outline.');

// V43.2 applies the shared white-band outline to Loom headings.
assert.equal(appVersion,'64.24');
const outlinedLoomHeading=loomStyleContext.loomHeadingBackground(['#ff0000','#ffffff','#0060d2']);
assert(outlinedLoomHeading.includes('#000 4mm,#000 calc(4mm + .5mm)'));
assert(outlinedLoomHeading.includes('#ffffff calc(4mm + .5mm),#ffffff calc(10mm - .5mm)'));
console.log('PASS: V43.2 Looms outline white multi-colour bands.');

// V43.3 uses a 0.3 mm white-band outline for Power, Fan Outs and Socapex cells.
assert.equal(appVersion,'64.24');
const powerStripeContext=vm.createContext({escapeAttr:value=>String(value),normaliseHex:value=>String(value||'').toLowerCase(),$:()=>({value:'4'})});
vm.runInContext(source('outlinedStripeBandStops'),powerStripeContext);
vm.runInContext(source('positionStripeBands'),powerStripeContext);
vm.runInContext(source('powerMultiColourBackground'),powerStripeContext);
const powerWhiteBands=powerStripeContext.powerMultiColourBackground(['#ff0000','#ffffff','#0060d2']);
assert(powerWhiteBands.includes('#000 4mm,#000 calc(4mm + .3mm)'));
assert(powerWhiteBands.includes('#ffffff calc(4mm + .3mm),#ffffff calc(8mm - .3mm)'));
assert(source('powerPositionCellStyle').includes('powerMultiColourBackground(colours)'));
assert(source('powerSheetRowMarkup').includes('powerSocaMultiColourBackground(socaColourValues)'));
assert(source('fanOutRowMarkup').includes('powerSocaMultiColourBackground(socaColourValues)'));
assert(source('fanOutSlotCellsMarkup').includes('powerPositionCellStyle(result)'));
assert(source('drawPdfSocaStripeCanvas').includes('drawPdfStripeCanvas(canvas,colours,scale,stripeMm*96/25.4,.3)'));
assert(source('powerPdfDomPdfBytes').includes('stripeWidth*Math.SQRT2,0,.3,phase'));
console.log('PASS: V43.3 Power Calcs, Fan Outs and Socapex cells use 0.3 mm white-band outlines.');

// V43.4 renders every Power and Fan Out Position background through a PDF colour layer.
assert.equal(appVersion,'64.24');
assert(source('preparePdfSocaColourLayers').includes(".positionCol[data-power-position-colours]"));
assert(source('preparePdfSocaColourLayers').includes("drawPdfSocaStripeCanvas,'.powerPositionText,.powerExtraLabelText,input'"));
assert(source('preparePdfSocaColourLayers').includes("!text.matches('.powerSocaNameText')"));
assert(source('powerCalculationsPreviewPdfBytes').includes('patchPdfPageToJpeg(page)'));
assert(source('fanOutPreviewPdfBytes').includes('patchPdfPageToJpeg(page)'));
console.log('PASS: V43.4 Power Calcs and Fan Out PDFs retain every Position colour background.');

// V43.5 removes the Fixture Patch Format button while retaining the other filter actions.
assert.equal(appVersion,'64.24');
assert(!source('patchControlsMarkup').includes('openPatchFormatModal()'));
assert(source('patchControlsMarkup').includes("fixtureNameModeControl('patch')"));
assert(source('patchControlsMarkup').includes('openPatchColumnsModal()'));
assert(source('patchControlsMarkup').includes('clearPatchFilters()'));
assert(source('patchControlsMarkup').indexOf('clearPatchFilters()')<source('patchControlsMarkup').indexOf('openPatchColumnsModal()'));
const v435LoomContext=vm.createContext({colourTextToHex:value=>String(value||''),normaliseHex:value=>String(value||''),colourSetPresentation:values=>({text:values.length===1&&String(values[0]).toLowerCase()==='#ffffff'?'#111111':'#ffffff',outline:values.length===1&&String(values[0]).toLowerCase()==='#ffffff'?'transparent':'#000000'}),loomHeadingBackground:()=>''});
vm.runInContext(source('loomHeadingStyle'),v435LoomContext);
assert(v435LoomContext.loomHeadingStyle({colour1:'#ffffff'}).includes('--loom-title-stroke-width:0'));
assert(v435LoomContext.loomHeadingStyle({colour1:'#ff0000'}).includes('--loom-title-stroke-width:.8mm'));
assert(v435LoomContext.loomHeadingStyle({colour1:'#ffffff',colour2:'#ff0000'}).includes('--loom-title-stroke-width:.8mm'));
assert(html.includes('-webkit-text-stroke-width:var(--loom-title-stroke-width,.8mm)'));
console.log('PASS: V43.5 Fixture Patch controls and single-white Loom title presentation.');

// V45 Global Project Settings refinement.
assert(source('sheetSubMenuRoutes').includes("()=>openProjectSettings()"));
assert(!source('sheetSubMenuRoutes').includes('projectSettingsNavExpanded='));
assert(source('setSheetTab').includes("'projectSettings'"));
assert(source('renderProjectSettingsView').includes("['file','general','production','vendor','logo','exports']"));
assert(source('defaultProjectInfo').includes('projectSettings:'));
assert(source('normaliseProjectInfo').includes('normaliseProjectSettings(info.projectSettings)'));
assert(source('defaultProjectSettings').includes("dpi:450"));
assert(source('defaultProjectSettings').includes("left:'Page {page} of {pages}'"));
assert(source('beginPdfLogoPreview').includes('project.projectSettings?.pdf'));
assert(source('patchPdfPageToJpeg').includes('document.fonts?.ready'));
assert(source('createDistroDraft').includes("String(projectDefaultVoltage())+'V'"));
assert(source('normaliseLoomLength').includes("normaliseLoomUnit"));
assert(html.includes('--project-header-font'));
assert(html.includes('table thead th{font-family:var(--project-subheader-font)}'));
assert(html.includes('table tbody td,table tbody th,table tbody input,table tbody select,table tbody textarea{font-family:var(--project-body-font)}'));
assert(source('patchColumnDefaultFormat').includes("font:'var(--project-body-font)'"));
assert(source('patchHeaderFormatCss').includes("font:'var(--project-subheader-font)'"));
assert(source('fanOutFormatCss').includes('font-family:var(--project-body-font)'));
assert.equal(source('powerFormatCss').includes("fontFamily:'var(--project-body-font)'"),true);
assert(source('applyIpAddressFormat').includes("fontFamily='var(--project-subheader-font)'"));
assert(source('fontOptionsMarkup').includes('data-font-option="1"'));
assert(source('fontOptionsMarkup').includes('style="font-family:${escapeAttr(font.value)}"'));
assert(source('styleFontSelects').includes('select.style.fontFamily=select.value'));
assert(html.includes('projectSettingsPreview'));
assert(!html.includes('id="projectInfoModal"'));
for(const font of ['American Typewriter','Baskerville','Audiowide','Comic Sans MS','Noteworthy'])assert(html.includes(font));
assert(source('renderGeneralSettings').includes('Project Font'));
assert(!source('renderGeneralSettings').includes('Header Font'));
assert(!source('renderGeneralSettings').includes('Sub-header Font'));
assert(!source('renderGeneralSettings').includes('Project Owner'));
assert(source('renderFileInfo').includes('Project Owner'));
assert(source('updateProjectFont').includes('settings.typography.headerFont=font'));
assert(source('updateProjectFont').includes('settings.typography.subheaderFont=font'));
assert(source('updateProjectFont').includes('settings.typography.bodyFont=font'));
assert(source('normaliseProjectSettings').includes('typography.bodyFont'));
assert(source('renderProductionInfo').includes('Shown on Documents'));
assert(html.includes('.vendorLogoPreview{display:flex;align-items:center;justify-content:center'));
assert(html.includes('margin-inline:auto'));
assert(html.includes('--app-font:Arial,Helvetica,sans-serif'));
assert(html.includes('button,label,input,select,textarea,.projectTab,.sheetTab,.menuButton,.actionSidebar,.frontEditorPane,.modalCard,.projectSettingsView,.projectSettingsToolbar,[class*="Toolbar"]{font-family:var(--app-font)}'));
assert(html.includes('a.reportIssueBtn,.homeHero,.homeHero *,.homeGrid,.homeGrid *,.consoleControlCard,.consoleControlCard *,.npuControlCard,.npuControlCard *,.rackDeviceLibraryCard,.rackDeviceLibraryCard *,.rackSettingsCard,.rackSettingsCard *{font-family:var(--app-font)}'));
assert(source('npuCardMarkup').includes('controlCard npuControlCard'));
assert(!source('networkEquipmentCardMarkup').includes('npuControlCard'));
assert(source('renderExportSettings').includes("logoToggleButton('Vendor Logo'"));
assert(source('renderExportSettings').includes("logoToggleButton('2nd Logo'"));
assert(source('renderExportSettings').includes('pdfPageTitleControlsMarkup(first.title)'));
assert(source('renderExportSettings').includes('Remaining-page Header'));
assert(source('renderExportSettings').includes('headerTemplateControlMarkup'));
assert(source('renderExportSettings').includes('footerTemplateControlMarkup'));
assert(source('pdfTemplateControlMarkup').includes('Custom'));
assert(source('applyPdfProjectSettings').includes('size:Math.max(8,first.title.size-2)'));
assert(source('applyPdfProjectSettings').includes("set('--pdf-later-font',later.font)"));
assert(html.includes('padding:5mm 5mm 14mm'));
assert.equal(appVersion,'64.24');
console.log('PASS: V45 Project Font, Arial application controls, owner relocation, production layout and simplified PDF chrome.');

// V46 Fixture Patch update.
assert.equal(appVersion,'64.24');
assert(html.includes('.fixturePatchView{width:1400px;min-width:1400px;margin:0 auto}'));
assert(html.includes('.fixturePatchToolbar,.fixturePatchControlBody,.fixturePatchPage{width:1400px'));
assert(html.includes('.fixturePatchToolbarActions{scale:.9'));
assert(html.includes('.fixturePatchToolbarActions>.fixturePatchActionButton{width:110px!important'));
assert(source('patchOopsMarkup').includes('fixturePatchActionButton fixturePatchActionStrong'));
assert(source('defaultPatchViewOptions').includes('headerMainSize:18'));
assert(source('defaultPatchViewOptions').includes('headerSubSize:16'));
assert(source('defaultPatchViewOptions').includes('showSummary:true'));
assert(source('defaultPatchViewOptions').includes('showRevisionNotes:true'));
assert(source('normalisePatchViewOptions').includes('PATCH_LEGACY_DEFAULT_FONT'));
assert(source('normalisePatchViewOptions').includes('PATCH_TITLE_DEFAULT_FONT'));
assert(source('renderPatchOptionsModal').includes("confirmPatchFixture('close')"));
assert(source('renderPatchOptionsModal').includes("confirmPatchFixture('more')"));
assert(source('finishPatchAdd').includes("action==='more'"));
assert(source('showDuplicateFixWarning').includes('pendingPatchAddAction'));
assert(html.includes('<summary>Print Settings</summary>'));
assert(html.includes('id="patchPdfHeaderMainSize"'));
assert(html.includes('id="patchPdfHeaderSubSize"'));
assert(html.includes('id="patchPdfShowSummary"'));
assert(html.includes('id="patchPdfShowRevisionNotes"'));
assert(source('patchPdfGroupElement').includes('patchPdfExportColumns(group.items)'));
assert(source('fitPatchPdfScaledGroup').includes("table.style.width='100%'"));
assert(html.includes('.patchPdfScaledWrap{display:flow-root;width:100%}'));
assert(source('renderFixturePatchPdfPreview').includes("appendPatchPdfFrontPage(pages,d,groups,pdf)"));
assert(source('renderFixturePatchPdfPreview').includes('let patchState=null;groups.forEach(group=>{if(!patchState)patchState=appendPatchPdfPage'));
assert(source('renderFixturePatchPdfPreview').includes("appendPatchSupplementPages(pages,d,'revision'"));
assert(source('patchPdfRevisionRows').includes("revisionNoteCategory(note)==='Fixture Patch'"));
assert(source('patchPdfSupplementElement').includes('No Fixture Patch revision notes have been saved.'));
assert(source('renderFixturePatchPdfPreview').includes('finalisePdfPageChrome'));
console.log('PASS: V46 Fixture Patch layout, add workflows, saved output options and paginated PDF supplements.');

// V47 Power update.
assert.equal(appVersion,'64.24');
assert(html.includes('.powerSheetView{width:min(1400px,100%);max-width:1400px;min-width:0'));
assert(html.includes('.powerSheetToolbar{width:min(1400px,100%);max-width:1400px'));
assert(html.includes('.powerSheetToolbarActions>.powerPrimaryAction{font-size:14px;font-weight:800;padding:8px}'));
assert(html.includes('.powerSheetTable:not(.powerExtraSheet) .powerSocaColourCol{width:var(--power-colour-width,30px)!important'));
assert(html.includes('.powerPhaseSummary .phaseTotals{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important'));
assert(source('powerSheetToolbarMarkup').includes('powerPrimaryAction'));
const v47PowerContext=vm.createContext({patchFixtureRows:()=>[
  {fixId:'1',fixture:'Wash',shortName:'W',location:'Stage',colour1:'#ff0000',watts:100},
  {fixId:'2',fixture:'Wash',shortName:'W',location:'Stage',colour1:'#ff0000',watts:120},
  {fixId:'FX-1',fixture:'Spot',shortName:'S',location:'Truss',colour1:'#0000ff',watts:200}
],ensureProjectInfo:()=>({positions:[]}),positionKey:value=>String(value||'').toLowerCase(),colourTextToHex:(value,fallback)=>value||fallback,fixtureWatts:row=>row?.watts??null});
for(const name of ['powerFixIdTokens','fixturePatchByFixId','powerSheetSlotResult'])vm.runInContext(source(name),v47PowerContext);
for(const entry of ['1 & 2','1 + 2','1, 2','1 / 2','1 > 2','1 - 2'])assert.deepEqual(JSON.parse(JSON.stringify(v47PowerContext.powerFixIdTokens(entry))),['1','2']);
assert.deepEqual(JSON.parse(JSON.stringify(v47PowerContext.powerFixIdTokens('FX-1'))),['FX-1']);
let compound=v47PowerContext.powerSheetSlotResult('1 + 2',new Map([['1',1],['2',1]]));
assert.equal(compound.type,'Wash');assert.equal(compound.shortName,'W');assert.equal(compound.position,'Stage');assert.equal(compound.watts,220);assert.equal(compound.error,'');
compound=v47PowerContext.powerSheetSlotResult('1 / FX-1',new Map([['1',1],['fx-1',1]]));
assert.equal(compound.type,'Wash\nSpot');assert.equal(compound.position,'Stage\nTruss');assert.equal(compound.watts,300);
assert.equal(v47PowerContext.powerSheetSlotResult('1, 99',new Map()).error,'Fix ID 99 not found');
assert.equal(v47PowerContext.powerSheetSlotResult('1 & 1',new Map([['1',2]])).error,'Duplicate Fix ID');
assert(source('powerSheetDuplicateFixIds').includes('powerFixIdTokens(value)'));
assert(source('powerUsedFixIds').includes('powerFixIdTokens(value)'));
assert(source('updatePowerSheetFixId').includes('powerFixIdTokens(inp.value)'));
assert(source('fanOutSlotCellsMarkup').includes('powerSheetSlotResult(value)'));
assert(source('powerPdfHeaderMarkup').includes("documentName+' - '+projectName"));
assert(source('powerPdfHeaderMarkup').includes("supplyName+' - '+inputSupply"));
assert(source('appendSocaPdfPages').includes('fullHeader:start===0'));
assert(source('renderPowerPdfPreview').includes('appendPowerPdfDistroSummary'));
assert(source('renderPowerPdfPreview').includes('preparePowerPdfTotals(ranges)'));
assert(source('renderPowerPdfPreview').includes("extraClass:'powerPdfTotalsPage'"));
assert(source('createPowerPdfPage').includes('appendExportLogo(page,0)'));
assert(source('powerPdfContentLayout').includes('widthScale=maxW/naturalW'));
assert(source('powerPdfContentLayout').includes('heightScale=maxH/naturalH'));
assert(fs.readFileSync(root+'tests/BROWSER-CHECKLIST.md','utf8').startsWith('# V'+documentationMajor+' browser release checks'));
console.log('PASS: V47 compound Power Fix IDs, constrained layout, per-distro PDF headers and final Totals page.');

// V47.1 Power width distribution and compact Supply summary cards.
assert.equal(appVersion,'64.24');
const widthDefaultsSource=html.slice(html.indexOf('const POWER_COLUMN_WIDTH_DEFAULTS='),html.indexOf('let powerColumnWidthSettings=',html.indexOf('const POWER_COLUMN_WIDTH_DEFAULTS=')));
for(const key of ['colour','socapex','way','fixId','fixType','position','watts','amps'])assert(widthDefaultsSource.includes(`${key}:{label:`));
assert(!html.includes('function powerColumnWidthAdjusterMarkup'));
assert(!html.includes('function updatePowerColumnWidth'));
assert(!html.includes('function resetPowerColumnWidths'));
assert(!source('renderPowerSheetView').includes('powerColumnWidthAdjusterMarkup()'));
assert(source('renderPowerSheetView').includes('powerColumnWidthColgroup()'));
assert(!source('preparePowerPdfView').includes('.powerColumnWidthAdjuster'));
assert(source('powerPdfSourceViews').includes('view.cloneNode(true)'));
assert(!source('revisionTrackedState').includes('powerColumnWidthSettings'));
const powerWidthContext=vm.createContext({showPowerWatts:true,Object,Number,Math,Array});
vm.runInContext(widthDefaultsSource,powerWidthContext);
for(const name of ['powerDefaultColumnWidths','powerColumnTypeOrder','powerColumnTypeCount','normalisePowerColumnWidthSetting','distributePowerColumnWidths'])vm.runInContext(source(name),powerWidthContext);
const requestedPowerWidthLimits={colour:[30,40],socapex:[75,180],way:[20,30],fixId:[50,80],fixType:[60,190],position:[85,180],watts:[40,45],amps:[66,75]};
const configuredPowerWidths=powerWidthContext.powerDefaultColumnWidths();
for(const [key,[min,max]] of Object.entries(requestedPowerWidthLimits)){assert.equal(configuredPowerWidths[key].min,min);assert.equal(configuredPowerWidths[key].max,max)}
const distributed=powerWidthContext.distributePowerColumnWidths(powerWidthContext.powerDefaultColumnWidths(),1400,'fixType'),counts={colour:1,socapex:1,way:1,fixId:4,fixType:4,position:4,watts:4,amps:1};
const distributedTotal=Object.entries(counts).reduce((sum,[key,count])=>sum+(distributed[key].current*count),0);
assert(distributedTotal<=1410);for(const [key,item] of Object.entries(distributed)){assert(item.current>=item.min);assert(item.current<=item.max)}
const supplyCardContext=vm.createContext({escapeAttr:value=>String(value),escapeHtml:value=>String(value),powerSupplyTotals:()=>({p1:1,p2:2,p3:3}),formatPhaseAmps:value=>value+' A'});
for(const name of ['distroCardPhaseTotalsMarkup','supplyCardPhaseTotalsMarkup','powerSupplyCardMarkup'])vm.runInContext(source(name),supplyCardContext);
const compactSupply=supplyCardContext.powerSupplyCardMarkup({id:'s1',name:'Supply',input:'63A 3ø'},[]);
assert(compactSupply.includes('height:auto!important'));assert(compactSupply.includes('width:auto!important'));assert(compactSupply.includes('flex:0 0 auto!important'));assert(!compactSupply.includes('height:100px'));assert(!compactSupply.includes('width:275px'));assert(compactSupply.includes('63A 3ø'));assert(!compactSupply.includes('Distro A'));assert(!compactSupply.includes('Phase 1'));assert(!compactSupply.includes('Phase 2'));assert(!compactSupply.includes('Phase 3'));
assert(source('powerPhaseTotalsOverviewMarkup').includes('powerFeedOverview'));
assert(source('powerPdfDistroSummaryMarkup').includes('phaseTotalsMarkup'));
console.log('PASS: V47.2 requested Power width limits and matched Supply/Distro summary cards.');

// V47.3 automatic phase summaries, labelled blank headers and Power body typography.
assert.equal(appVersion,'64.24');
assert(html.includes('.powerPhaseSummary{width:auto!important;height:auto!important;min-height:0!important;padding:8px!important}'));
assert(html.includes('.powerSupplySummary{width:auto!important;min-width:0!important;padding-right:12px!important;border-right:2px solid #9b9b9b'));
const phaseSummarySource=source('phaseTotalsMarkup');
assert(phaseSummarySource.includes('width:auto;height:auto;padding:8px'));
assert(!phaseSummarySource.includes('height:100px'));
assert(!phaseSummarySource.includes('width:275px'));
assert(phaseSummarySource.includes('padding-right:12px;border-right:2px solid #9b9b9b'));
const powerRenderSource=source('renderPowerSheetView');
assert(powerRenderSource.includes('class="powerSocaColourCol powerHeaderTooltip" scope="col" aria-label="Colour" data-column-label="Colour" tabindex="0"></th>'));
assert(powerRenderSource.includes('class="wayCol powerHeaderTooltip" scope="col" aria-label="Way" data-column-label="Way" tabindex="0"></th>'));
assert(!powerRenderSource.includes('class="powerSocaColourCol">Colour</th>'));
assert(!powerRenderSource.includes('class="wayCol">Way</th>'));
const powerFormatSource=source('applyPowerTableFormat');
assert(powerFormatSource.includes("tbody .wayCol').forEach(element=>element.style.setProperty('font-size','12px','important')"));
assert(powerFormatSource.includes("tbody .fixIdCol input').forEach(element=>{element.style.setProperty('font-size','16px','important')"));
assert(powerFormatSource.includes("tbody .fixTypeCol .powerFixTypeText').forEach(element=>{element.style.setProperty('font-size','14px','important')"));
assert(powerFormatSource.includes("tbody .positionCol .powerFixTypeText').forEach(element=>{element.style.setProperty('font-size','14px','important')"));
assert(source('fitPowerFixTypeText').includes(".powerSheetTable:not([data-pdf-slots]) .fixTypeCol .powerFixTypeText:not(.powerPositionText)"));
assert(source('fitPowerFixTypeText').includes(".powerSheetTable:not([data-pdf-slots]) .positionCol .powerPositionText"));
for(const [key,[min,max]] of Object.entries(requestedPowerWidthLimits)){assert.equal(configuredPowerWidths[key].min,min);assert.equal(configuredPowerWidths[key].max,max)}
console.log('PASS: V47.3 Power summary dimensions, hidden labelled headers and exact body typography.');

// V47.4 three-position later-page headers and two-line page chrome.
assert.equal(appVersion,'64.24');
assert(html.includes('#projectExportsTab .settingsCard{margin-bottom:12px}'));
assert(html.includes('#projectExportsTab .vendorLogoControls{margin-bottom:8px;scale:.8;transform-origin:left center}'));
assert(html.includes('.projectSettingsHeaderTemplates,.projectSettingsFooterTemplates{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:10px}'));
assert(html.includes('.footerTemplateControl textarea{height:54px!important;min-height:54px!important;resize:none}'));
const exportSettingsSource=source('renderExportSettings');
assert(exportSettingsSource.includes('Remaining-page Header'));
assert(exportSettingsSource.includes('projectSettingsHeaderTemplates'));
assert(exportSettingsSource.includes("headerTemplateControlMarkup('left','Left',later.left)"));
assert(exportSettingsSource.includes("headerTemplateControlMarkup('centre','Centre',later.centre)"));
assert(exportSettingsSource.includes("headerTemplateControlMarkup('right','Right',later.right)"));
assert(!exportSettingsSource.includes('Header line 2 uses the Page Title style at 2 pt smaller.'));
assert(source('pdfTemplateControlMarkup').includes('textarea rows="2"'));
assert(source('pdfTemplateControlMarkup').includes('data-pdf-template-group'));
const v474SettingsContext=vm.createContext({APP_FONT_OPTIONS:[{value:'Arial,Helvetica,sans-serif'}],PROJECT_DEFAULT_FONT:'Arial,Helvetica,sans-serif'});
vm.runInContext('const PDF_TITLE_SIZES=[10,12,14,16,18,20,22,24,26,28,30],PDF_FOOTER_SIZES=[5,6,7,8,9,10];',v474SettingsContext);
v474SettingsContext.LampyPdfFilenames=require('../js/pdf-filenames.js');
for(const name of ['defaultPdfTextStyle','defaultProjectSettings','normaliseProjectFont','normalisePdfTextStyle','normalisePdfSize','limitPdfTemplateLines','normaliseProjectSettings'])vm.runInContext(source(name),v474SettingsContext);
assert.equal(v474SettingsContext.limitPdfTemplateLines('one\ntwo\nthree'),'one\ntwo');
const v474Defaults=JSON.parse(JSON.stringify(v474SettingsContext.normaliseProjectSettings({})));
assert.equal(v474Defaults.pdf.laterHeader.left,'');assert.equal(v474Defaults.pdf.laterHeader.centre,'{document}');assert.equal(v474Defaults.pdf.laterHeader.right,'');
const v474LegacyLeft=JSON.parse(JSON.stringify(v474SettingsContext.normaliseProjectSettings({pdf:{laterHeader:{align:'left'}}})));
assert.equal(v474LegacyLeft.pdf.laterHeader.left,'{document}');assert.equal(v474LegacyLeft.pdf.laterHeader.centre,'');
const v474LegacyRight=JSON.parse(JSON.stringify(v474SettingsContext.normaliseProjectSettings({pdf:{laterHeader:{align:'right'}}})));
assert.equal(v474LegacyRight.pdf.laterHeader.right,'{document}');assert.equal(v474LegacyRight.pdf.laterHeader.centre,'');
const v474Trimmed=JSON.parse(JSON.stringify(v474SettingsContext.normaliseProjectSettings({pdf:{laterHeader:{left:'a\nb\nc',centre:'centre',right:''},footer:{left:'1\n2\n3',centre:'',right:''}}})));
assert.equal(v474Trimmed.pdf.laterHeader.left,'a\nb');assert.equal(v474Trimmed.pdf.footer.left,'1\n2');
assert(source('pdfLaterPageHeaderMarkup').includes('data-pdf-header="left"'));
assert(source('pdfLaterPageHeaderMarkup').includes('data-pdf-header="centre"'));
assert(source('pdfLaterPageHeaderMarkup').includes('data-pdf-header="right"'));
assert(source('createExportPage').includes('if(pageIndex>0)'));
assert(source('createExportPage').includes("page.classList.add('pdfLaterPage')"));
assert(source('finalisePdfPageChrome').includes('settings.laterHeader.left'));
assert(source('finalisePdfPageChrome').includes('settings.laterHeader.centre'));
assert(source('finalisePdfPageChrome').includes('settings.laterHeader.right'));
assert(source('createPowerPdfPage').includes('createExportPage(d,pageIndex,documentName)'));
assert(source('createPowerPdfPage').includes("querySelector('.pdfLaterPageHeader')?.remove()"));
assert(source('fixturePatchDomPdfBytes').includes('.pdfLaterPageHeader span'));
assert(source('fixturePatchDomPdfBytes').includes('maxLines:isPageChrome?2:1'));
assert(source('powerPdfDomPdfBytes').includes('.pdfLaterPageHeader span'));
assert(source('powerPdfDomPdfBytes').includes('maxLines:2'));
console.log('PASS: V47.4 Export spacing, later-page headers, migration and two-line DOM/vector PDF chrome.');

// V47.5 reviewed Power widths and intrinsic Supply-card sizing.
assert.equal(appVersion,'64.24');
const v475WidthCurrent={colour:30,socapex:112,way:26,fixId:59,fixType:117,position:115,watts:45,amps:72};
for(const [key,current] of Object.entries(v475WidthCurrent))assert.equal(configuredPowerWidths[key].current,current);
for(const [css,current] of Object.entries({'--power-colour-width':30,'--power-socapex-width':112,'--power-way-width':26,'--power-fix-id-width':59,'--power-fix-type-width':117,'--power-position-width':115,'--power-watts-width':45,'--power-amps-width':72}))assert(html.includes(`var(${css},${current}px)`));
assert(source('powerPdfSourceViews').includes('view.cloneNode(true)'));
assert(html.includes('.powerSupplyCard{width:auto!important;height:auto!important;flex:0 0 auto!important'));
assert(!html.includes('.powerSupplyCard{width:275px!important;height:100px!important;min-height:100px!important'));
assert(html.includes('.powerSupplyCard .powerSupplySummary strong{font-size:18px!important;line-height:1;overflow:hidden;text-overflow:ellipsis;padding-bottom:4px}'));
assert(source('powerSupplyCardMarkup').includes('height:auto!important;width:auto!important'));
assert(source('powerSupplyCardMarkup').includes('flex:0 0 auto!important'));
assert(!source('powerSupplyCardMarkup').includes('height:100px'));
assert(!source('powerSupplyCardMarkup').includes('width:275px'));
assert(source('powerPdfDistroSummaryMarkup').includes('phaseTotalsMarkup'));
assert(source('powerPdfDistroSummaryMarkup').includes('phaseTotalsMarkup'));
console.log('PASS: V47.5 Power width defaults, PDF propagation and content-sized Supply cards.');

// V47.6 removes temporary controls and exposes reliable Colour/Way header labels.
assert.equal(appVersion,'64.24');
assert(!html.includes('powerColumnWidthAdjuster'));
assert(!source('renderPowerSheetView').includes('Temporary'));
assert(source('renderPowerSheetView').includes('powerSocaColourCol powerHeaderTooltip'));
assert(source('renderPowerSheetView').includes('wayCol powerHeaderTooltip'));
assert(source('renderPowerSheetView').includes('data-column-label="Colour"'));
assert(source('renderPowerSheetView').includes('data-column-label="Way"'));
assert(source('renderPowerSheetView').includes('aria-label="Colour"'));
assert(source('renderPowerSheetView').includes('aria-label="Way"'));
assert(source('renderPowerSheetView').includes('tabindex="0"'));
assert(html.includes('.powerHeaderTooltip::after{content:attr(data-column-label)'));
assert(html.includes('.powerHeaderTooltip:hover::after'));
assert(html.includes('.powerHeaderTooltip:focus-visible::after'));
console.log('PASS: V47.6 fixed Power widths and hover/focus labels for hidden Colour and Way headings.');

// V47.7 expands sparse Power tables and keeps full-title pages free of later-page chrome.
assert.equal(appVersion,'64.24');
assert(html.includes('.powerPdfDocumentHeader{display:grid!important;grid-auto-flow:row;row-gap:3px'));
assert(source('powerPdfContentLayout').includes("view?.style.setProperty('width','max-content','important')"));
assert(source('powerPdfContentLayout').includes("table.style.setProperty('width','max-content','important')"));
assert(source('fitPowerPdfContent').includes('layout.tablePage&&!layout.mainPowerTable?layout.widthScale'));
assert(source('powerPdfContentWouldOverflow').includes('layout.tablePage&&!layout.mainPowerTable?layout.widthScale'));
assert(source('createPowerPdfPage').includes("page.querySelector('.pdfLaterPageHeader')?.remove()"));
assert(source('createPowerPdfPage').includes("page.classList.remove('pdfLaterPage')"));
assert(source('createPowerPdfPage').includes('appendExportLogo(page,0)'));
console.log('PASS: V47.7 Power PDF heading spacing, sparse-table scaling and Distro-page header cleanup.');

// V47.8 reserves PDF chrome and widens sparse main Power columns without enlarging whole tables.
assert.equal(appVersion,'64.24');
assert(html.includes('.pdfUnifiedHeaderLeft,.pdfUnifiedHeaderRight{display:grid;align-items:center;align-content:center;min-width:0;min-height:0;margin-top:8px}'));
assert(html.includes('.pdfUnifiedHeader .lightingVendorLogo{margin:0 10px}'));
assert(html.includes('.pdfUnifiedHeader .pdfTourLogo{margin-top:0;margin-right:10px}'));
assert(html.includes('.powerPdfDocumentHeader{display:grid!important;grid-auto-flow:row;row-gap:3px'));
assert(html.includes('.exportPage.pdfLaterPage{padding-top:35px!important}'));
assert(!html.includes('.exportPage.pdfLaterPage{padding-top:14mm}'));
assert(source('hideEmptyPowerPdfColumns').includes("column.style.setProperty('display','none','important')"));
assert(source('powerPdfContentLayout').includes("page.querySelector('.pdfPageFooter')"));
assert(source('powerPdfContentLayout').includes('content.offsetTop'));
assert(source('powerPdfContentLayout').includes('footer.offsetTop'));
assert(source('powerPdfContentLayout').includes('footerTop-8'));
const v478WidthContext=vm.createContext({});
vm.runInContext(source('powerPdfFixtureWidths'),v478WidthContext);
for(const fanOut of [true,false])for(const watts of [false,true]){
  const widths=n=>v478WidthContext.powerPdfFixtureWidths(1260,n,watts,fanOut,{fixId:40,fixType:190,position:85});
  assert.deepEqual(widths(1),widths(2),'Single-fixture widths match the two-fixture layout');
  for(const slots of [2,3,4]){
    const w=widths(slots);
    assert(Math.abs(w.socapex+w.way+w.amps+slots*(w.fixId+w.fixType+w.position+w.watts)-1260)<.001);
  }
}
console.log('PASS: V47.8 PDF chrome spacing, footer protection and proportional sparse Power widths.');

// V47.9 keeps Power additions as drafts, shares outlet colours and combines PDF extras.
assert.equal(appVersion,'64.24');
assert(html.includes('id="distroSettingsModal" class="frontEditorPane hidden"'));
assert(html.includes('Save Distro'));
assert(html.includes('Save Supply'));
assert(source('addDistroCard').includes('distroDraft=createDistroDraft()'));
assert(!source('addDistroCard').includes('app.distros.push'));
assert(source('saveDistroDraft').includes('app.distros.push(saved)'));
assert(source('savePowerSupplyDraft').includes('info.powerSupplies.push(draft)'));
assert(source('closeDistroSettings').includes("distroDraft=null"));
assert(source('closePowerSupplyPane').includes("powerSupplyDraft=null"));
assert(source('powerAuxSheetMarkup').includes('aria-label="Way"'));
assert(source('powerSheetAuxRowMarkup').includes('powerExtraLabelCellMarkup'));
assert(source('powerOutputSheetMarkup').includes('<th class="powerOutputTypeCol">Type</th><th class="auxLabelCol">Label</th>'));
assert(!source('powerOutputSheetMarkup').includes('Output ${index+1}'));
assert(source('powerExtraLabelColours').includes('useC2'));
assert(source('powerExtraLabelColours').includes('useC3'));
assert(source('powerExtraLabelCellMarkup').includes('data-power-position-colours'));
assert(source('renderPowerPdfPreview').includes("'extras'"));
assert(!source('renderPowerPdfPreview').includes("'aux'"));
assert(!source('renderPowerPdfPreview').includes("'output'"));
assert(source('preparePowerPdfView').includes("rowMode==='extras'"));
console.log('PASS: V47.9 draft Power setup, shared outlet colours, simplified tables and combined PDF extras.');

// V47.10 refines Aux widths and moves colour controls to the end of each outlet row.
assert.equal(appVersion,'64.24');
assert(html.includes('.powerAuxSheet .auxLabelCol{width:auto!important;min-width:50px;max-width:200px'));
assert(html.includes('transform:scale(.7);transform-origin:center'));
assert(source('powerExtraColourCellMarkup').includes('powerExtraColourCol'));
assert(source('powerSheetAuxRowMarkup').indexOf('auxIncludeCol')<source('powerSheetAuxRowMarkup').indexOf('powerExtraColourCellMarkup'));
assert(source('powerOutputSheetMarkup').indexOf('powerExtraLabelCellMarkup')<source('powerOutputSheetMarkup').indexOf('powerExtraColourCellMarkup'));
assert(source('powerAuxSheetMarkup').includes('<th class="powerExtraColourCol">Colours</th>'));
assert(source('powerOutputSheetMarkup').includes('<th class="powerExtraColourCol">Colours</th>'));
assert(source('preparePowerPdfView').includes('.powerExtraColourCol'));
console.log('PASS: V47.10 Aux sizing, Include scaling and right-side outlet colour controls.');

// V47.11 displays three outlet colour fields; V48.4 removes its temporary width controls.
assert.equal(appVersion,'64.24');
assert(/\.powerAuxSheet \.auxNumberCol\{width:\d+px;font-weight:900\}/.test(html));
assert(html.includes('.powerAuxSheet thead .auxNumberCol{font-size:14px}'));
assert(html.includes('.powerAuxSheet tbody .auxNumberCol{font-size:14px}'));
assert(html.includes('.powerAuxIncludeBtn{width:60px!important;min-width:60px!important;height:42px!important;transform:scale(.7)'));
assert.equal((source('powerExtraColourCellMarkup').match(/field\('c[123]'\)/g)||[]).length,3);
assert(!html.includes('powerExtraWidthAdjuster'));
assert(!html.includes('powerExtraWidthSettings'));
console.log('PASS: V47.11 Aux Way sizing and three inline colour fields remain after adjuster removal.');

// V47.12 reviewed widths are now fixed by V48.4.
assert.equal(appVersion,'64.24');
assert(html.includes('.powerAuxSheet .auxNumberCol{width:25px;font-weight:900}'));
assert(!html.includes('.powerAuxSheet .auxNumberCol{width:25px;min-width'));
for(const rule of ['.powerAuxSheet .auxNumberCol{width:25px!important}', '.powerAuxSheet .auxLabelCol{width:125px!important}', '.powerAuxSheet .auxWattsCol{width:70px!important}', '.powerAuxSheet .ampsCol{width:70px!important}', '.powerAuxSheet .auxIncludeCol{width:70px!important}', '.powerOutputSheet .powerOutputTypeCol{width:70px!important}', '.powerOutputSheet .auxLabelCol{width:150px!important}', '.powerAuxSheet .powerExtraColourCol,.powerOutputSheet .powerExtraColourCol{width:200px!important}'])assert(html.includes(rule),rule);
console.log('PASS: V47.12 reviewed Aux and 3ø widths remain as fixed V48.4 rules.');

// V47.13 refines shared Aux and 3ø typography, controls and responsive fitting.
assert.equal(appVersion,'64.24');
assert(html.includes('.powerAuxSheet tbody .auxNumberCol{font-size:14px}'));
assert(source('powerAuxSheetMarkup').includes('class="auxNumberCol powerHeaderTooltip" scope="col" aria-label="Way" title="Way" data-column-label="Way" tabindex="0"></th>'));
assert(html.includes('.powerExtraLabelCell{position:relative;background:#fff;padding:3px!important}'));
assert(html.includes('-webkit-text-stroke-width:var(--power-extra-stroke,0)'));
assert(source('powerExtraLabelCellStyle').includes("outline==='transparent'?'0':'1mm'"));
const v4713FitSource=source('fitPowerExtraLabelText');
assert(v4713FitSource.includes('minimum=12,maximum=30'));
assert(v4713FitSource.includes('element.clientWidth-horizontalPadding-(stroke*2)'));
assert(v4713FitSource.includes('element.clientHeight-verticalPadding-(stroke*2)'));
assert(v4713FitSource.includes('powerSheetTextWidth(text,style,size)'));
assert(source('renderPowerSheetView').includes('fitPowerExtraLabelText(input)'));
assert(source('renderPowerSheetView').includes('runAfterProjectFontsReady'));
assert(source('powerPdfSourceViews').includes('fitPowerExtraLabelText(view)'));
assert(html.includes('.powerAuxSheet .auxWattsCol input[type=number]{appearance:textfield;-moz-appearance:textfield}'));
assert(html.includes('.powerAuxSheet tbody .auxWattsCol,.powerAuxSheet tbody .auxWattsCol input,.powerAuxSheet tbody .ampsCol,.powerAuxSheet tbody .auxIncludeCol,.powerAuxSheet tbody .powerExtraColourCol{padding:3px!important}'));
assert(html.includes('.powerExtraColourFields{display:grid;grid-template-columns:repeat(3,70px)'));
assert(html.includes('.powerExtraColourField{width:70px!important;min-width:70px!important;height:50px!important;border:2px solid #9b9b9b!important;border-radius:8px!important'));
console.log('PASS: V47.13 Aux and 3ø table styling and responsive label fitting.');

// V47.14 commits every visible Aux colour before Include rebuilds the table.
assert.equal(appVersion,'64.24');
const v4714Label={c1:'#111111',c2:'#222222',c3:'#333333',useC2:true,useC3:true};
const v4714Context=vm.createContext({auxLabel:()=>v4714Label,colourTextToHex:(value,fallback)=>({Red:'#ff0000',Blue:'#0000ff'}[value]||fallback)});
vm.runInContext(source('retainPowerAuxColourSettings'),v4714Context);
v4714Context.retainPowerAuxColourSettings({d:{}},0,{querySelectorAll:()=>[
  {dataset:{powerExtraColour:'c1'},value:'Red'},
  {dataset:{powerExtraColour:'c2'},value:'Blue'},
  {dataset:{powerExtraColour:'c3'},value:''}
]});
assert.deepEqual(v4714Label,{c1:'#ff0000',c2:'#0000ff',c3:'',useC2:true,useC3:false});
assert(source('togglePowerAuxInclude').includes("retainPowerAuxColourSettings(range,index,button.closest('tr'))"));
assert(!source('togglePowerAuxInclude').includes('powerExtraWidthSettings='));
console.log('PASS: V47.14 Aux Include toggles retain all colour settings.');

// V48 constrains every live page and scales approved primary content to the sheet width.
assert.equal(appVersion,'64.24');
assert(html.includes('--app-outer-gutter:clamp(12px,1.6666667vw,25px)'));
assert(html.includes('--app-inner-gutter:clamp(10px,1.3333333vw,20px)'));
assert(html.includes('width:calc(100vw - (2 * var(--app-outer-gutter)))'));
assert(html.includes('.previewPanel{padding:var(--app-inner-gutter);border:0'));
// V53 overrides the legacy outer/inner page gutters for the live sidebar workspace.
// Full-width desktop, compact and mobile sizing is covered by app-sidebar.cjs.
assert(html.includes('.liveResponsiveScaleContent{position:absolute;top:0;left:0;min-width:0;transform-origin:top left'));
assert(html.includes('.liveResponsiveScaleHost{position:relative;width:100%;max-width:100%;min-width:0;overflow:hidden'));
assert(html.includes('.liveResponsiveScaleHost{height:auto!important;overflow:visible!important}'));
assert(html.includes('.liveResponsiveScaleContent{position:static!important;width:auto!important;transform:none!important}'));
const v48Targets=html.slice(html.indexOf('const LIVE_RESPONSIVE_TARGETS='),html.indexOf('function liveResponsiveScaleValue(',html.indexOf('const LIVE_RESPONSIVE_TARGETS=')));
for(const expected of [
  "kind:'fixture',natural:1400,fill:true",
  "kind:'power',natural:1400,fill:true",
  "kind:'fanOut',natural:1250,fill:true",
  "kind:'rack',natural:0,fill:false",
  "kind:'labels',natural:1300,fill:true",
  "kind:'device',natural:1220,fill:false",
  "kind:'ip',natural:1250,fill:true",
  "kind:'tableView',natural:0,fill:false"
])assert(v48Targets.includes(expected),expected);
const v48Context=vm.createContext({Math,Number});
vm.runInContext(source('liveResponsiveScaleValue'),v48Context);
assert.equal(v48Context.liveResponsiveScaleValue(1410,1400,true),1410/1400);
assert.equal(v48Context.liveResponsiveScaleValue(700,1400,true),0.5);
assert.equal(v48Context.liveResponsiveScaleValue(1410,1220,false),1);
assert.equal(v48Context.liveResponsiveScaleValue(610,1220,false),0.5);
assert(source('observeResponsiveSheetElement').includes("window.addEventListener('resize',scheduleResponsiveSheetLayout)"));
assert(source('observeResponsiveSheetElement').includes("document.fonts?.addEventListener('loadingdone',scheduleResponsiveSheetLayout)"));
assert(source('observeResponsiveSheetElement').includes('new MutationObserver'));
assert(source('fitLiveResponsiveHost').includes("host.style.height=height+'px'"));
assert(source('render').includes("observeResponsiveSheetElement(sheet.closest('.sheetWrap')||sheet)"));
console.log('PASS: V48 browser-width gutters, full-width primary scaling, measured heights and print isolation.');

// V48.2 measures phase-card connectors from their rendered card centres.
assert.equal(appVersion,'64.24');
const v482PhaseMarkup=source('phaseTotalsMarkup');
const v482SupplyMarkup=source('powerSupplyCardMarkup');
assert(!v482PhaseMarkup.includes('Distro Phase Totals'));
assert(!v482SupplyMarkup.includes('supplyDistroNames'));
assert.equal((v482SupplyMarkup.match(/powerSupplyMeta/g)||[]).length,1);
assert(v482SupplyMarkup.includes("supply.input||'Input Supply not selected'"));
assert(html.includes('.powerSupplySummary{width:auto!important;min-width:0!important;padding-right:12px!important;border-right:2px solid #9b9b9b;box-sizing:border-box;margin-right:6px}'));
assert(html.includes('.powerSupplyCard,.powerSupplyCard *,.powerPhaseSummary,.powerPhaseSummary *{font-family:var(--project-body-font)}'));
assert(!html.includes('.homeGrid *,.powerSupplyCard,.powerSupplyCard *,.consoleControlCard'));
assert(html.includes('.powerPhaseLinkedGroup{display:grid;grid-template-columns:max-content 72px max-content;align-items:center;align-self:start;width:max-content;max-width:100%;height:auto;min-height:0'));
assert(html.includes('.powerPhaseConnectorGraphic{display:block;align-self:start;width:72px;height:auto;min-height:1px'));
const v482Context=vm.createContext({Math,Number,parseInt,Array});
vm.runInContext(source('powerPhaseConnectorGraphic'),v482Context);
vm.runInContext(source('powerPhaseLinkedGroupMarkup'),v482Context);
vm.runInContext(source('powerPhaseConnectorGeometry'),v482Context);
const singleLink=v482Context.powerPhaseLinkedGroupMarkup('<div>Supply</div>',['<div>Distro A</div>']);
const multiLink=v482Context.powerPhaseLinkedGroupMarkup('<div>Supply</div>',['<div>Distro A</div>','<div>Distro B</div>']);
assert(singleLink.includes('data-power-phase-links="1"'));
assert(singleLink.includes('aria-hidden="true"'));
assert(singleLink.includes('data-power-phase-trunk'));
assert(singleLink.includes('hidden'));
assert(multiLink.includes('data-power-phase-links="2"'));
assert(multiLink.includes('data-power-phase-branch="0"'));
assert(multiLink.includes('data-power-phase-branch="1"'));
assert.equal((multiLink.match(/<polygon/g)||[]).length,2);
assert.equal(v482Context.powerPhaseLinkedGroupMarkup('<div>Supply</div>',[]),'<div>Supply</div>');
const geometry=JSON.parse(JSON.stringify(v482Context.powerPhaseConnectorGeometry(
  {top:100,height:210},
  {top:160,height:90},
  [{top:110,height:60},{top:230,height:70}]
)));
assert.deepEqual(geometry,{height:210,supplyY:105,branchYs:[40,165],trunkStart:40,trunkEnd:165});
assert(source('fitPowerPhaseLinkedGroup').includes('getBoundingClientRect()'));
assert(source('fitPowerPhaseLinkedGroup').includes("svg.style.height='1px'"));
assert(source('fitPowerPhaseLinkedGroup').includes("svg.style.height=geometry.height+'px'"));
assert(source('fitPowerPhaseLinkedGroup').includes("line.setAttribute('y1',y)"));
assert(source('fitPowerPhaseLinkedGroup').includes("arrow.setAttribute('points'"));
assert(source('scheduleResponsiveSheetLayout').includes('fitPowerPhaseLinkedGroups(sheet)'));
assert(source('refreshPowerPhaseSummary').includes('scheduleResponsiveSheetLayout()'));
assert(source('renderPowerSheetView').includes('runAfterProjectFontsReady(scheduleResponsiveSheetLayout)'));
assert(source('powerSuppliesMarkup').includes('powerFeedOverview'));
assert(source('powerPhaseTotalsOverviewMarkup').includes('powerFeedOverview'));
assert(source('preparePowerPdfTotals').includes('powerFeedOverview'));
console.log('PASS: V48.2 tight phase-summary groups and measured per-card connector alignment.');

// V48.3 applies project typography and the requested Distro-tab presentation.
assert.equal(appVersion,'64.24');
assert(html.includes('.powerDistroTabs,.powerDistroTabs button{font-family:var(--project-body-font)}'));
assert(html.includes('.powerDistroTabWrap,.powerDistroTabWrap.active{border:2px solid #000;border-radius:8px}'));
assert(html.includes('.powerDistroTab.active{background:rgb(0,96,255);color:#fff;border-color:#000}'));
console.log('PASS: V48.3 Power Distro tab typography, borders and active presentation.');

// V48.4 fixes Aux and 3ø widths and carries linked phase summaries into Power PDF output.
assert.equal(appVersion,'64.24');
assert(!html.includes('powerExtraWidth'));
assert(source('powerPdfDistroSummaryMarkup').includes('phaseTotalsMarkup'));
assert(source('powerPdfDistroSummaryMarkup').includes('phaseTotalsMarkup'));
assert(source('preparePowerPdfTotals').includes('powerFeedOverview'));
// V51.9 behavioural tree-summary coverage is in distro-catalogue.cjs.
assert(html.includes('.powerPdfContent .powerPhaseLinkedGroup'));
assert(source('powerPdfContentLayout').includes('fitPowerPhaseLinkedGroups(content)'));
assert(source('powerPdfDrawPhaseConnectors').includes("querySelectorAll('line')"));
assert(source('powerPdfDrawPhaseConnectors').includes("querySelectorAll('polygon')"));
assert(source('powerPdfDrawPhaseConnectors').includes('pdfLine(doc'));
assert(source('powerPdfDrawPhaseConnectors').includes("pdfPoly(doc,points,'f')"));
assert(source('powerPdfDomPdfBytes').includes('powerPdfDrawPhaseConnectors(doc,pageRect,page,scaleX,scaleY)'));
assert(!source('renderFanOutPdfPreview').includes('powerPhaseLinkedGroupMarkup'));
console.log('PASS: V48.4 fixed outlet widths and linked Power PDF phase summaries.');

// V49 unifies Consoles and NPUs while keeping Control table state independent.
assert.equal(appVersion,'64.24');
assert(!html.includes('function controlSubTabsMarkup('));
assert(!html.includes('function setControlNetworkTab('));
assert(!source('sheetSubMenuRoutes').includes("tab==='controlNetwork'"));
assert(source('activeApplicationPageName').includes("return 'Control'"));
const unifiedControlSource=source('renderConsolesTab');
assert(unifiedControlSource.includes("controlUnifiedSectionMarkup('console')"));
assert(unifiedControlSource.includes("controlUnifiedSectionMarkup('npu')"));
assert(unifiedControlSource.indexOf("controlUnifiedSectionMarkup('console')")<unifiedControlSource.indexOf("controlUnifiedSectionMarkup('npu')"));
assert(source('controlCardsMarkup').includes("No ${type==='npu'?'NPUs':'consoles'} added yet."));
assert(source('controlTableGroupsMarkup').includes('controlEmptyState'));
assert(source('controlTableGroupsMarkup').includes('deviceConfigLocationGroup controlLocationGroup'));
assert(source('controlTableGroupsMarkup').includes('setControlLocationOpen'));
assert(source('expandAllControlDevices').includes("device.source==='console'||device.source==='npu'"));
assert(source('collapseAllControlDevices').includes("device.source==='console'||device.source==='npu'"));
assert(html.includes('.controlNetworkToolbar .powerSheetToolbarActions .btn{width:auto;min-width:0;padding:8px;font-family:var(--app-font);font-size:14px;font-weight:800}'));
assert(html.includes('.controlNetworkView .controlPositionName{font-family:var(--project-body-font)}'));
assert(source('controlDeviceConfigTableMarkup').includes('data-device-config-width-table="true"'));
assert(source('controlDeviceConfigTableMarkup').includes('setControlTableSort'));
assert(source('controlSortDevices').includes("controlTableSort.direction==='desc'?-1:1"));
assert(source('clearProjectState').includes('controlOpenLocations.clear()'));
assert(source('loadProjectPayload').includes('controlKnownLocations.clear()'));
assert(source('controlLocationCellStyle').includes('powerPositionCellStyle({positionColours:colours})'));
assert(source('controlLocationCellStyle').includes('colourSetPresentation(colours)'));
assert(source('controlLocationCellStyle').includes('--control-location-text:${presentation.text}'));
assert(source('controlLocationCellStyle').includes('powerPositionCellStyle({positionColours:colours})'));
assert(source('powerMultiColourBackground').includes("positionStripeBands(values,stripeWidth,'mm','.3mm')"));
assert(html.includes('-webkit-text-stroke-width:var(--power-position-stroke-width,0)!important'));
assert(html.includes('font-size:14px!important;font-weight:900!important;color:var(--control-location-text,inherit)!important'));
assert(!html.includes('.controlNetworkView .controlLocationCell.positionStyled input,.controlNetworkView .controlLocationCell.positionStyled select{-webkit-text-stroke-width:.1mm'));
assert(JSON.parse(fs.readFileSync(root+'info_txt/welcome_message.json')).title.includes('V'+documentationMajor));
assert(fs.readFileSync(root+'tests/BROWSER-CHECKLIST.md','utf8').startsWith('# V'+documentationMajor+' browser release checks'));
console.log('PASS: V49.2 unified Control and Position colour styling.');

// V49.2 unifies Position and Location colour rendering across DOM and PDF paths.
assert.equal(appVersion,'64.24');
const v492Colour=vm.createContext({
  escapeAttr:value=>String(value),
  normaliseHex:(value,fallback='')=>/^#[0-9a-f]{6}$/i.test(String(value||''))?String(value).toLowerCase():fallback,
  colourTextToHex:(value,fallback='')=>String(value||fallback)
});
for(const name of ['colourSetPresentation','outlinedStripeBandStops','positionStripeBands','positionColourBackground','rearLabelBackground'])vm.runInContext(source(name),v492Colour);
assert.deepEqual(JSON.parse(JSON.stringify(v492Colour.colourSetPresentation([]))),{colours:[],text:'#111111',outline:'transparent',shadow:'none'});
assert.equal(v492Colour.colourSetPresentation(['#ffffff']).text,'#111111');
assert.equal(v492Colour.colourSetPresentation(['#ffffff']).outline,'transparent');
for(const colours of [['#ff0000'],['#000000'],['#ffff3d','#ffffff'],['#ff0000','#ffffff','#0066cc']]){
  const presentation=v492Colour.colourSetPresentation(colours);
  assert.equal(presentation.text,'#ffffff');
  assert.equal(presentation.outline,'#000000');
}
assert.equal(v492Colour.rearLabelBackground(['#ffff3d','#ffffff']),'repeating-linear-gradient(135deg,#ffff3d 0px,#ffff3d 30px,#000 30px,#000 calc(30px + .5mm),#ffffff calc(30px + .5mm),#ffffff calc(60px - .5mm),#000 calc(60px - .5mm),#000 60px)');
assert.equal(v492Colour.rearLabelBackground(['#ff0000','#ffffff','#0066cc']),'repeating-linear-gradient(135deg,#ff0000 0px,#ff0000 30px,#000 30px,#000 calc(30px + .5mm),#ffffff calc(30px + .5mm),#ffffff calc(60px - .5mm),#000 calc(60px - .5mm),#000 60px,#0066cc 60px,#0066cc 90px)');
assert(source('controlPositionStripStyle').includes("positionSummary?'.5mm':'.3mm'"));
assert(source('powerMultiColourBackground').includes("positionStripeBands(values,stripeWidth,'mm','.3mm')"));
assert(source('cssStripe').includes("positionColourBackground(colours,w,'mm','.3mm')"));
assert(source('loomHeadingBackground').includes("outlinedStripeBandStops(values[1],4,10,'mm')"));
assert(source('rearLabelBackground').includes("positionColourBackground(colours,30,'px','.5mm')"));
assert(html.includes('.homePositionStrip .controlPositionName,.positionPdfItem span{-webkit-text-stroke-width:1.3mm'));
assert(html.includes('.controlPositionName{-webkit-text-stroke-width:.5mm'));
assert(html.includes('.controlNetworkView .consolePositionName{-webkit-text-stroke-width:.5mm'));
assert(html.includes('.deviceConfigPortLocationCell{background-color:var(--pos-base,#fff);background-image:var(--pos-pattern,none);color:var(--pos-text,#111);text-shadow:none;-webkit-text-stroke-width:.5mm'));
assert(html.includes('.fixturePatchColour{font-weight:900;text-transform:uppercase;border:1px solid #000;-webkit-text-stroke-width:var(--colour-text-stroke-width,0)'));
assert(html.includes('.patchPdfColourPill{display:flex;align-items:center;justify-content:center;min-height:7mm')&&html.includes('-webkit-text-stroke-width:var(--colour-text-stroke-width,0)'));
assert(source('powerExtraLabelCellStyle').includes("presentation.outline==='transparent'?'0':'1mm'"));
assert(source('loomHeadingStyle').includes("presentation.outline==='transparent'?'0':'.8mm'"));
assert(source('makeRearLabel').includes('rearSocaBackground(meta)'));
for(const name of ['makeRearAuxLabel','makeRearOutputLabel','updateRearSocaLabel','updateRearAuxLabel','updateRearOutputLabel'])assert(source(name).includes('rearLabelBackground'));
assert(source('preparePdfSocaColourLayers').includes('[data-front-label-colours]:not(.spareAuto)'));
assert(source('preparePdfSocaColourLayers').includes('[data-rear-label-colours]:not(.spareAuto)'));
assert(source('preparePdfSocaColourLayers').includes('drawPdfRearLabelStripeCanvas'));
assert(source('drawPdfRearLabelStripeCanvas').includes('drawPdfStripeCanvas(canvas,colours,scale,30,.5)'));
assert(source('drawPdfSocaStripeCanvas').includes('drawPdfStripeCanvas(canvas,colours,scale,stripeMm*96/25.4,.3)'));
assert(source('pdfDrawOutlinedPillText').includes('.5*PDF_MM_TO_PT'));
assert(source('pdfDrawOutlinedCellText').includes('strokeWidthMm*PDF_MM_TO_PT'));
assert(source('powerPdfDomPdfBytes').includes("strokeWidth=cell.classList.contains('powerExtraLabelCell')?1:.5"));
assert(source('powerPdfDomPdfBytes').includes("!cell.classList.contains('spareAuto')"));
assert(html.includes(':root{--label-w:18mm;--label-h:34mm'));
assert(html.includes('.label{width:var(--label-w);height:var(--label-h);border-radius:var(--radius);border:var(--border) solid var(--border-col);overflow:hidden;position:relative;background:#fff;color:#000;display:grid;grid-template-rows:1fr 1fr'));
assert(html.includes('.label .topHalf{font-size:var(--top-size);border-bottom:.35mm solid rgba(0,0,0,.6)'));
assert(html.includes('.gridLine{outline:.25mm solid #278aff;outline-offset:-.25mm}'));
assert(!html.includes('function projectYellowTextPresentation('));
assert(!html.includes('function positionSummaryColourPresentation('));
assert(!html.includes('function powerWhiteTextOutline('));
assert(!html.includes('function patchColourTextShadow('));
console.log('PASS: V49.2 unified live, preview, canvas and vector Position colour rendering.');

// V49.3 applies the shared stroke variables to editable colour fields.
assert.equal(appVersion,'64.24');
assert(html.includes('[data-colour-input]{-webkit-text-stroke:var(--colour-text-stroke-width,0) var(--colour-text-outline,transparent)!important;paint-order:stroke fill;text-shadow:none!important}'));
assert(source('renderPositionsView').includes("'positionMenuColour'"));
assert(source('colourInputControl').includes('data-colour-input="1"'));
assert(source('colourInputStyle').includes("--colour-text-outline:${style.outline}"));
assert(source('colourInputStyle').includes("style.outline==='transparent'?'0':'.5mm'"));
assert(source('applyColourFieldPresentation').includes("style.setProperty('--colour-text-stroke-width',style.outline==='transparent'?'0':'.5mm')"));
const v493Field=vm.createContext({colourTextToHex:value=>String(value||''),normaliseHex:value=>String(value||'').toLowerCase()});
vm.runInContext(source('colourSetPresentation'),v493Field);vm.runInContext(source('colourFieldPresentation'),v493Field);vm.runInContext(source('colourInputStyle'),v493Field);
assert(v493Field.colourInputStyle('#ffff3d').includes('color:#ffffff'));
assert(v493Field.colourInputStyle('#ffff3d').includes('--colour-text-outline:#000000'));
assert(v493Field.colourInputStyle('#ffff3d').includes('--colour-text-stroke-width:.5mm'));
assert(v493Field.colourInputStyle('#ffffff').includes('color:#111111'));
assert(v493Field.colourInputStyle('#ffffff').includes('--colour-text-outline:transparent'));
assert(v493Field.colourInputStyle('#ffffff').includes('--colour-text-stroke-width:0'));
console.log('PASS: V49.3 Position Card View and editable colour-field outlines.');

// V49.4 restores multi-colour Position Summary backgrounds in captured PDFs.
assert.equal(appVersion,'64.24');
assert(source('positionPdfItemMarkup').includes('positionSummaryColours(row)'));
assert(source('positionPdfItemMarkup').includes('data-position-summary-colours'));
assert(source('preparePdfSocaColourLayers').includes(".positionPdfItem[data-position-summary-colours]:not(.spareAuto)"));
assert(source('preparePdfSocaColourLayers').includes('cell.dataset.positionSummaryColours'));
assert(source('preparePdfSocaColourLayers').includes('drawPdfPositionSummaryStripeCanvas'));
assert(source('drawPdfPositionSummaryStripeCanvas').includes('drawPdfStripeCanvas(canvas,colours,scale,30,.5)'));
assert(source('positionSummaryPdfBytes').includes('patchPdfPageToJpeg(page)'));
const v494Position=vm.createContext({
  controlPositionStripStyle:()=>'--pos-pattern:test',
  positionSummaryColours:row=>[row.colour1,row.colour2,row.colour3].filter(Boolean),
  escapeAttr:value=>String(value),
  escapeHtml:value=>String(value)
});
vm.runInContext(source('positionPdfItemMarkup'),v494Position);
const v494YellowWhite=v494Position.positionPdfItemMarkup({name:'SR IMAG',colour1:'#ffff3d',colour2:'#ffffff',colour3:''});
const v494YellowLavender=v494Position.positionPdfItemMarkup({name:'SL IMAG',colour1:'#ffff3d',colour2:'#a855f7',colour3:''});
assert(v494YellowWhite.includes('data-position-summary-colours="#ffff3d,#ffffff"'));
assert(v494YellowLavender.includes('data-position-summary-colours="#ffff3d,#a855f7"'));
console.log('PASS: V49.4 Position Summary PDF multi-colour capture.');

// V50 applies the requested two-colour Socapex pattern everywhere it renders.
assert.equal(appVersion,'64.24');
const v495Soca=vm.createContext({
  $:()=>({value:'4'}),
  escapeAttr:value=>String(value),
  normaliseHex:(value,fallback='')=>/^#[0-9a-f]{6}$/i.test(String(value||''))?String(value).toLowerCase():fallback,
  positionStripeBands:()=>''
});
vm.runInContext(source('powerMultiColourBackground'),v495Soca);
vm.runInContext(source('powerSocaMultiColourBackground'),v495Soca);
assert.equal(v495Soca.powerSocaMultiColourBackground(['#ffff3d','#ffffff']),'repeating-linear-gradient(135deg,#000 -3mm,#000 calc(-3mm + 0.3mm),#ffffff calc(-3mm + 0.3mm),#ffffff calc(4mm - 0.3mm),#000 calc(4mm - .3mm),#000 4mm,#ffff3d 4mm,#ffff3d 10mm)');
assert.equal(v495Soca.powerSocaMultiColourBackground(['#ffffff','#ffff3d']),v495Soca.powerSocaMultiColourBackground(['#ffff3d','#ffffff']));
assert(source('powerSheetRowMarkup').includes('powerSocaMultiColourBackground(socaColourValues)'));
assert(source('fanOutRowMarkup').includes('powerSocaMultiColourBackground(socaColourValues)'));
assert(source('preparePdfSocaColourLayers').includes("drawPdfSocaNameStripeCanvas,'.powerSocaNameText'"));
assert(source('drawPdfSocaNameStripeCanvas').includes('secondWidth=7*pxPerMm'));
assert(source('drawPdfSocaNameStripeCanvas').includes('firstWidth=6*pxPerMm'));
assert(source('drawPdfSocaNameStripeCanvas').includes("colour==='#ffffff'"));
assert(source('drawPowerSocaStripeFill').includes('secondWidth=7*pxPerMm'));
assert(source('drawPowerSocaStripeFill').includes("doc.cmd.push(`${pdfPt(.3*PDF_MM_TO_PT)} w 1 j`)"));
assert(source('powerPdfDomPdfBytes').includes('if(styledSocaName)drawPowerSocaStripeFill'));
console.log('PASS: V50 Power Calcs, Fan Out and PDF Socapex two-colour pattern.');

// V50 updates Device Config navigation, table behaviour and PDF output.
assert.equal(appVersion,'64.24');
assert(source('networkDeviceConfigToolbarMarkup').includes('openDeviceConfigPdfPreview()'));
assert(!source('deviceConfigGlobalSubnetMarkup').includes('Port Configuration'));
assert(source('networkSubTabsMarkup').includes("['portConfiguration','Port Configuration']"));
assert(source('setNetworkSubTab').includes("activeNetworkSubTab=tab==='portConfiguration'"));
assert(source('renderDeviceConfigPortConfigurationView').includes('deviceConfigPortTabs'));
assert(source('selectDeviceConfigPortDevice').includes('commitDeviceConfigPortConfiguration()'));
assert(!source('saveDeviceConfigPortConfiguration').includes('activeNetworkSubTab='));
assert(!source('cancelDeviceConfigPortConfiguration').includes('commitDeviceConfigPortConfiguration'));
assert(source('deviceConfigRowWithLocation').includes('controlLocationCellStyle(actual)'));
assert(source('deviceConfigRowWithPortLocation').includes('controlLocationCellStyle(port.location)'));
assert(html.includes('.deviceConfigView .controlLocationCell.positionStyled'));
assert(html.includes('font-size:14px!important;font-weight:900!important;color:var(--control-location-text,inherit)!important'));
assert(html.includes('.deviceConfigToolbar .btn,.deviceConfigPortToolbar .btn{width:auto;min-width:0;padding:8px'));
assert(html.includes('.deviceConfigTable .deviceConfigStatusCol{width:20px!important;min-width:20px!important;max-width:20px!important'));
assert(html.includes('.deviceConfigTable .deviceConfigDeleteCol{width:34px!important;min-width:34px!important;max-width:34px!important'));
assert(source('deviceConfigGroupTablesMarkup').includes("`${groupKey}:console`"));
assert(source('deviceConfigGroupTablesMarkup').includes("`${groupKey}:devices`"));
assert(source('setDeviceConfigTableSort').includes('deviceConfigTableSortState(tableKey)'));
assert(source('clearProjectState').includes('deviceConfigTableSorts.clear()'));
assert(source('loadProjectPayload').includes('deviceConfigTableSorts.clear()'));
const v50Sort=vm.createContext({deviceConfigSortValue:(device,key)=>device[key]||''});
vm.runInContext('const deviceConfigTableSorts=new Map();',v50Sort);vm.runInContext(source('deviceConfigTableSortState'),v50Sort);vm.runInContext(source('deviceConfigSortDevices'),v50Sort);
vm.runInContext("deviceConfigTableSorts.set('room:console',{key:'name',direction:'desc'});deviceConfigTableSorts.set('room:devices',{key:'name',direction:'asc'})",v50Sort);
const sortInput=[{name:'A'},{name:'B'}];assert.deepEqual(JSON.parse(JSON.stringify(v50Sort.deviceConfigSortDevices(sortInput,'room:console').map(item=>item.name))),['B','A']);assert.deepEqual(JSON.parse(JSON.stringify(v50Sort.deviceConfigSortDevices(sortInput,'room:devices').map(item=>item.name))),['A','B']);
assert(source('syncDeviceConfigGlobalSubnetOverlay').includes('document.body.appendChild(overlay)'));
assert(source('syncDeviceConfigGlobalSubnetOverlay').includes("window.addEventListener('scroll'"));
assert(html.includes('.deviceConfigGlobalSubnetOverlay{position:fixed;z-index:100000'));
assert(source('deviceConfigPdfSourceGroups').includes('deviceConfigExpandedDevices.add'));
assert(source('deviceConfigPdfPrepareTable').includes('deviceConfigPdfEye'));
assert(source('deviceConfigPdfPrepareTable').includes('deviceConfigPdfExcluded'));
assert(source('deviceConfigPdfRowState').includes('collapsedParents.has(parentKey)'));
assert(source('toggleDeviceConfigPdfTree').includes('collapsedParents'));
assert(source('deviceConfigPdfVlanGridMarkup').includes('ipVlanLegendMarkup()'));
assert(source('buildDeviceConfigPdfPages').includes('deviceConfigPdfLocationHeading'));
assert(source('buildDeviceConfigPdfPages').includes('finalisePdfPageChrome(pages)'));
assert(source('deviceConfigPdfContentFits').includes("querySelector('.pdfPageFooter')"));
assert(source('deviceConfigPdfAssetsReady').includes('document.fonts?.ready'));
assert(source('deviceConfigPreviewPdfBytes').includes('patchPdfPageToJpeg(page)'));
console.log('PASS: V50 Device Config tables, Port Configuration, overlay and interactive PDF export.');

// V50.1 fixed-width allocation uses identities for both Device Config table shapes.
const v501Keys=['status','facing','sub','name','patch','type','ip','subnet','protocol','direction','vlan','location','notes','delete'];
const v501ConsoleKeys=[...v501Keys.slice(0,-2),'role','softwareMode','softwareVersion','capacity','notes','delete'];
for(const keys of [v501Keys,v501ConsoleKeys])for(const available of [320,1410,2400]){
  const widths=c.calculateDeviceConfigWidths(keys.map(()=>90),available,false,[],keys===v501ConsoleKeys,keys);
  assert.equal(widths[0],20);assert.equal(widths.at(-1),34);
  if(available>=1410)assert(Math.abs(widths.reduce((a,b)=>a+b,0)-available)<1e-6);
  const hidden=keys.map(key=>['vlan','type'].includes(key)),hiddenWidths=c.calculateDeviceConfigWidths(keys.map(()=>90),available,false,hidden,false,keys);
  hidden.forEach((value,index)=>{if(value)assert.equal(hiddenWidths[index],0)});assert.equal(hiddenWidths[0],20);assert.equal(hiddenWidths.at(-1),34);
}
assert.equal(c.deviceConfigHeaderKey({dataset:{},classList:['deviceConfigDeleteCol']}),'delete');
assert.equal(c.deviceConfigHeaderKey({dataset:{deviceConfigColumn:'softwareMode'},classList:[]}),'softwareMode');
assert(source('measureDeviceConfigTable').includes('headers.map(deviceConfigHeaderKey)'));
for(const key of ['location','role','softwareMode','softwareVersion','capacity'])assert(dcConsole.includes(`'${key}')`),'Missing Console sort action: '+key);
const v501Devices=[{source:'console',id:'one',name:'Zulu'},{source:'console',id:'two',name:'Alpha'}],v501Items={one:{role:'backup',softwareMode:'Z mode',softwareVersion:'10.0',capacity:200},two:{role:'master',softwareMode:'A mode',softwareVersion:'2.0',capacity:100}};
let sortSaves=0;const sortProject={deviceConfigTableSorts:{}};
const v501Sort=vm.createContext({app:{projectInfo:sortProject},ensureProjectInfo:()=>sortProject,persist:()=>sortSaves++,DEVICE_CONFIG_COLUMN_KEYS:['name'],deviceConfigTableSorts:new Map(),ipAddressSourceItem:(_,id)=>v501Items[id],deviceConfigReference:()=>null,controlDeviceSoftwareVersionText:item=>item.softwareVersion,storedDeviceCapacity:item=>item.capacity,compactConsoleCapacityText:value=>String(value),render:()=>{}});
for(const name of ['deviceConfigTableSortState','setDeviceConfigTableSort','deviceConfigSortDevices','deviceConfigSortValue'])vm.runInContext(source(name),v501Sort);
for(const key of ['softwareMode','softwareVersion','capacity']){v501Sort.setDeviceConfigTableSort('room:console',key);assert.deepEqual(Array.from(v501Sort.deviceConfigSortDevices(v501Devices,'room:console'),d=>d.id),['two','one']);assert.equal(v501Sort.deviceConfigTableSortState('room:devices').key,'name')}
v501Sort.setDeviceConfigTableSort('room:console','role');assert.deepEqual(Array.from(v501Sort.deviceConfigSortDevices(v501Devices,'room:console'),d=>d.id),['one','two']);

// Sort preferences survive a new cache and serialized project without leaking to other tables.
v501Sort.setDeviceConfigTableSort('room:console','role');
assert.equal(v501Sort.deviceConfigTableSortState('room:console').direction,'desc');
const sortsSaved=sortSaves;
v501Sort.app.projectInfo=JSON.parse(JSON.stringify(sortProject));v501Sort.deviceConfigTableSorts.clear();
assert.equal(v501Sort.deviceConfigTableSortState('room:console').key,'role');
assert.equal(v501Sort.deviceConfigTableSortState('room:console').direction,'desc');
assert.equal(v501Sort.deviceConfigTableSortState('room:devices').direction,'asc');
assert.equal(sortSaves,sortsSaved,'Reading preferences does not save');
v501Sort.app.projectInfo={};v501Sort.deviceConfigTableSorts.clear();
assert.equal(v501Sort.deviceConfigTableSortState('room:console').key,'name');
const sortNormal=pctx.normaliseProjectInfo({deviceConfigTableSorts:{one:{key:'ip',direction:'desc'},bad:{key:'oops',direction:'asc'},badDirection:{key:'name',direction:'sideways'}}});
assert.deepEqual(JSON.parse(JSON.stringify(sortNormal.deviceConfigTableSorts)),{one:{key:'ip',direction:'desc'}});
console.log('PASS: per-table Device Config sort persistence, reload, project isolation and invalid preference filtering.');

// Shared controls route to the correct preview without modifying Power controls.
const v501Routes=[],v501Controls={deviceConfigPdfPaperSize:{},deviceConfigPdfOrientation:{},powerPdfPaperSize:{value:'A0'},powerPdfOrientation:{value:'portrait'}};
const v501Route=vm.createContext({pdfPreviewLogoState:{mode:'deviceConfig',modalId:'deviceConfigPdfModal',logos:{vendor:true}},exportLogoAvailability:()=>({vendor:true}),syncPdfPreviewLogoControls:()=>{},renderDeviceConfigPdfPages:()=>v501Routes.push('device'),renderPowerPdfPreview:()=>v501Routes.push('power'),$:id=>v501Controls[id],document:{querySelector:()=>null}});
for(const name of ['togglePdfPreviewLogo','applyProjectPdfDefaultsToPreview','updatePdfPreviewDpi'])vm.runInContext(source(name),v501Route);
v501Route.togglePdfPreviewLogo('vendor');assert.deepEqual(v501Routes,['device']);
v501Route.applyProjectPdfDefaultsToPreview('deviceConfig',{paper:'A3',orientation:'landscape',dpi:450});assert.equal(v501Controls.deviceConfigPdfPaperSize.value,'A3');assert.equal(v501Controls.deviceConfigPdfOrientation.value,'landscape');assert.equal(v501Controls.powerPdfPaperSize.value,'A0');assert.equal(v501Controls.powerPdfOrientation.value,'portrait');
v501Route.updatePdfPreviewDpi({value:'150'});assert.equal(v501Route.pdfPreviewLogoState.dpi,150);assert.deepEqual(v501Routes,['device','device']);
assert(source('preparePdfPreviewFormatting').includes("mode==='deviceConfig'?'[data-device-config-pdf-zoom]'"));assert(source('organisePdfPreviewSidePane').includes("'deviceConfigPdfInfo'"));

// Exclusion never cascades, and collapsing a Review tree cannot alter print rows.
const v501Pdf=vm.createContext({});for(const name of ['deviceConfigPdfRowState','deviceConfigPdfRenderCurrent'])vm.runInContext(source(name),v501Pdf);
const v501Session={excludedRows:new Set(['table|parent:console:a']),collapsedParents:new Set(['table|parent:console:a'])};
assert.equal(v501Pdf.deviceConfigPdfRowState('table|parent:console:a','',v501Session,false).render,false);
assert.equal(v501Pdf.deviceConfigPdfRowState('table|port:console:a:1','table|parent:console:a',v501Session,false).render,false);
assert.equal(v501Pdf.deviceConfigPdfRowState('table|port:console:a:1','table|parent:console:a',v501Session,true).render,false);
assert.equal(v501Pdf.deviceConfigPdfRowState('table|parent:console:a','',v501Session,true).dimmed,true);
v501Session.collapsedParents.clear();assert.equal(v501Pdf.deviceConfigPdfRowState('table|port:console:a:1','table|parent:console:a',v501Session,true).render,true);
assert(source('preparePdfSocaColourLayers').includes(".deviceConfigPdfTable .controlLocationCell[data-power-position-colours]"));
assert(html.includes('.deviceConfigPdfTable .controlLocationCell,.deviceConfigPdfTable .controlLocationCell .deviceConfigPdfValue'));
assert(html.includes('font-size:14px!important;font-weight:900!important;height:34px!important'));
assert(source('deviceConfigPdfDisplayOnly').includes('controlLocationCellStyle(cell.textContent.trim())'));

// Small DOM test double: execute conversion and row preparation without a browser.
class V501Element{
  constructor(tag='div'){this.tagName=tag.toUpperCase();this.children=[];this.parentElement=null;this.attrs={};this.dataset={};this.style={setProperty:(k,v)=>{this.style[k]=v}};this.hidden=false;this.value='';this.text='';this.clientWidth=900;this.classList={contains:k=>this.className.split(' ').includes(k),add:(...keys)=>{this.className=[...new Set([...this.className.split(' ').filter(Boolean),...keys])].join(' ')},remove:k=>{this.className=this.className.split(' ').filter(x=>x!==k).join(' ')},toggle:(k,on)=>{if(on===undefined)on=!this.classList.contains(k);on?this.classList.add(k):this.classList.remove(k);return on}}}
  get className(){return this.attrs.class||''}set className(value){this.attrs.class=value}
  get textContent(){return this.text+this.children.map(child=>child.textContent).join('')}set textContent(value){this.text=String(value);this.children=[]}
  get attributes(){return Object.entries(this.attrs).map(([name,value])=>({name,value}))}
  setAttribute(key,value){this.attrs[key]=String(value);if(key.startsWith('data-'))this.dataset[key.slice(5).replace(/-([a-z])/g,(_,v)=>v.toUpperCase())]=String(value)}
  getAttribute(key){return this.attrs[key]??null}removeAttribute(key){delete this.attrs[key];if(key.startsWith('data-'))delete this.dataset[key.slice(5).replace(/-([a-z])/g,(_,v)=>v.toUpperCase())]}
  appendChild(child){child.remove();child.parentElement=this;this.children.push(child);return child}append(...children){children.forEach(child=>this.appendChild(child))}prepend(child){child.remove();child.parentElement=this;this.children.unshift(child)}
  remove(){if(this.parentElement){this.parentElement.children=this.parentElement.children.filter(child=>child!==this);this.parentElement=null}}
  replaceChildren(...children){this.children.forEach(child=>child.parentElement=null);this.children=[];this.append(...children)}replaceWith(other){const parent=this.parentElement,index=parent.children.indexOf(this);parent.children[index]=other;other.parentElement=parent;this.parentElement=null}
  matches(selector){selector=selector.trim();const not=selector.match(/:not\(([^)]+)\)/);if(not){if(this.matches(not[1]))return false;selector=selector.replace(not[0],'')}const attr=selector.match(/\[([^=\]]+)(?:="([^"]*)")?\]/);if(attr){const value=attr[1].startsWith('data-')?this.dataset[attr[1].slice(5).replace(/-([a-z])/g,(_,v)=>v.toUpperCase())]:this.getAttribute(attr[1]);if(value===undefined||value===null||(attr[2]!==undefined&&value!==attr[2]))return false;selector=selector.replace(attr[0],'')}const classes=selector.match(/\.[\w-]+/g)||[];if(classes.some(cls=>!this.classList.contains(cls.slice(1))))return false;const tag=selector.replace(/\.[\w-]+/g,'');return !tag||tag==='*'||this.tagName===tag.toUpperCase()}
  querySelectorAll(selector){const all=this.children.flatMap(child=>[child,...child.querySelectorAll('*')]);return all.filter(child=>selector.split(',').some(part=>{const pieces=part.trim().split(/\s+/);if(!child.matches(pieces.pop()))return false;let parent=child.parentElement;while(pieces.length){const wanted=pieces.pop();while(parent&&!parent.matches(wanted))parent=parent.parentElement;if(!parent)return false;parent=parent.parentElement}return true}))}
  querySelector(selector){return this.querySelectorAll(selector)[0]||null}
  get cells(){return this.children.filter(child=>['TD','TH'].includes(child.tagName))}get rows(){return this.querySelectorAll('tr')}get tBodies(){return this.children.filter(child=>child.tagName==='TBODY')}get tHead(){return this.children.find(child=>child.tagName==='THEAD')||null}
  cloneNode(deep=false){const copy=new V501Element(this.tagName);copy.attrs={...this.attrs};copy.dataset={...this.dataset};copy.hidden=this.hidden;copy.value=this.value;copy.type=this.type;copy.text=this.text;copy.selectedOptions=this.selectedOptions;copy.testHeight=this.testHeight;if(deep)this.children.forEach(child=>copy.appendChild(child.cloneNode(true)));return copy}
  insertAdjacentHTML(_,text){const node=new V501Element('div');node.textContent=text;this.append(node)}
}
const v501Doc={createElement:tag=>new V501Element(tag),body:new V501Element('body')},v501Dom=vm.createContext({document:v501Doc,positionForName:()=>null,colourTextToHex:v=>v,controlLocationCellStyle:()=>'',safeEncodeURIComponent:encodeURIComponent});
for(const name of ['deviceConfigPdfRowState','deviceConfigPdfDisplayOnly','deviceConfigPdfHideEmptyColumns','deviceConfigPdfDeviceTables','deviceConfigPdfPrepareTable'])vm.runInContext(source(name),v501Dom);
const v501Table=new V501Element('table');v501Table.dataset.deviceConfigTableKey='room:devices';const v501Head=new V501Element('thead'),v501HeadRow=new V501Element('tr');v501Head.append(v501HeadRow);v501HeadRow.append(new V501Element('th'));v501Table.append(v501Head);const v501Body=new V501Element('tbody');v501Table.append(v501Body);
function v501Row(id,parent='',tree=false){const row=new V501Element('tr');row.dataset.deviceConfigRowId=id;if(parent)row.dataset.deviceConfigParent=parent;const status=new V501Element('td');status.className='deviceConfigStatusCol';row.append(status);if(tree){const button=new V501Element('button');button.className='deviceConfigTreeButton';button.setAttribute('onclick','mutateProject()');status.append(button)}const cell=new V501Element('td'),input=new V501Element('input');input.value='Saved value';input.setAttribute('onchange','mutateProject()');input.setAttribute('data-dc-id','device');input.setAttribute('contenteditable','true');cell.append(input);row.append(cell);const del=new V501Element('td');del.className='deviceConfigDeleteCol';row.append(del);return row}
v501Body.append(v501Row('parent:network:a','',true),v501Row('port:network:a:p1','network:a'),v501Row('interface:network:a:2','network:a'));
const v501TreeSession={excludedRows:new Set(['room:devices|parent:network:a']),collapsedParents:new Set(['room:devices|parent:network:a'])};
const v501Review=v501Dom.deviceConfigPdfPrepareTable(v501Table,true,v501TreeSession),v501CollapsedPrint=v501Dom.deviceConfigPdfPrepareTable(v501Table,false,v501TreeSession);
assert.equal(v501CollapsedPrint.tBodies[0].rows.length,0);
const v501Print=v501Dom.deviceConfigPdfPrepareTable(v501Table,false,{...v501TreeSession,collapsedParents:new Set()});
assert.equal(v501Review.tBodies[0].rows.length,1);assert(v501Review.tBodies[0].rows[0].classList.contains('deviceConfigPdfExcluded'));assert.equal(v501Review.querySelectorAll('.deviceConfigPdfEye').length,1);
assert.equal(v501Print.tBodies[0].rows.length,2);assert.equal(v501Print.querySelectorAll('input,select,textarea,button').length,0);assert.equal(v501Print.querySelectorAll('[data-dc-id]').length,0);assert.equal(v501Print.querySelectorAll('[contenteditable]').length,0);assert.equal(v501Print.querySelectorAll('[onchange]').length,0);assert.equal(v501Print.querySelector('.deviceConfigPdfValue').textContent,'Saved value');assert.equal(v501Table.querySelectorAll('input').length,3,'Source project table remains editable');
v501TreeSession.collapsedParents.clear();const v501Expanded=v501Dom.deviceConfigPdfPrepareTable(v501Table,true,v501TreeSession);assert.equal(v501Expanded.querySelectorAll('.deviceConfigPdfEye').length,3);
// Selects and segmented addresses retain displayed values without any input handlers.
const v501Values=new V501Element('table'),v501Select=new V501Element('select');v501Select.selectedOptions=[{textContent:'VLAN 10 — Control'}];v501Values.append(v501Select);const v501Address=new V501Element('div');v501Address.className='ipSegmentedField';['10','0','0','42'].forEach((value,index)=>{const input=new V501Element('input');input.value=value;input.setAttribute('data-ip-octet',index);v501Address.append(input)});v501Values.append(v501Address);v501Dom.deviceConfigPdfDisplayOnly(v501Values);assert.deepEqual(v501Values.querySelectorAll('.deviceConfigPdfValue').map(node=>node.textContent),['VLAN 10 — Control','10.0.0.42']);
console.log('PASS: V50.1 identity widths, complete table sorting, PDF controls, inclusion and display-only rows.');

// Execute the paginator with deterministic measured row heights (no browser layout).
let v501Finalised=[],v501Oversized=0;
const v501PageHeight=page=>40+page.querySelectorAll('.deviceConfigPdfLocationHeading').length*10+page.querySelectorAll('.deviceConfigPdfTableWrap').length*10+page.querySelectorAll('tr[data-device-config-pdf-row-key]').reduce((sum,row)=>sum+(row.testHeight||20),0);
const v501Build=vm.createContext({document:v501Doc,deviceConfigPdfNaturalWidths:()=>[],deviceConfigPdfTableHeight:()=>{},deviceConfigPdfPrepareTable:v501Dom.deviceConfigPdfPrepareTable,deviceConfigPdfDeviceTables:v501Dom.deviceConfigPdfDeviceTables,deviceConfigPdfCreatePage:(host,d,index)=>{const page=new V501Element('div');page.className='exportPage';page.capacity=index?120:100;const documentHost=new V501Element('div');documentHost.className='deviceConfigPdfDocument';const grid=new V501Element('div');grid.className='ipVlanLegend';documentHost.append(grid);page.append(documentHost);host.append(page);return {page,documentHost}},deviceConfigPdfReserveChrome:()=>{},deviceConfigPdfTableColumns:()=>{},deviceConfigPdfContentFits:page=>v501PageHeight(page)<=page.capacity,deviceConfigPdfFitOversizedPage:state=>{state.full=true;v501Oversized++},finalisePdfPageChrome:pages=>{v501Finalised=pages;pages.forEach((page,index)=>{page.number=index+1;page.total=pages.length})}});
vm.runInContext(source('buildDeviceConfigPdfPages'),v501Build);
const v501Many=v501Table.cloneNode(true);v501Many.tBodies[0].replaceChildren(...Array.from({length:8},(_,i)=>v501Row(i===0?'parent:network:a':`port:network:a:${i}`,i?'network:a':'',!i)));
const v501ManyGroups=[{key:'room',location:'Front',tables:[v501Many]}],v501All={hiddenLocations:new Set(),excludedRows:new Set(),collapsedParents:new Set()},v501Host=new V501Element('div');
let v501Pages=v501Build.buildDeviceConfigPdfPages(v501Host,v501ManyGroups,{},v501All,false);assert.equal(v501Pages.length,1);assert.equal(v501Pages[0].querySelectorAll('tr[data-device-config-pdf-row-key]').length,8);assert(v501Pages[0].querySelector('.ipVlanLegend')&&v501Pages[0].querySelector('thead'));assert.equal(v501Pages[0].total,1);assert(v501Oversized>0,'An oversized device is scaled intact, never split');
v501All.excludedRows.add('room:devices|parent:network:a');v501Pages=v501Build.buildDeviceConfigPdfPages(new V501Element('div'),v501ManyGroups,{},v501All,false);assert.equal(v501Pages.flatMap(page=>page.querySelectorAll('tr[data-device-config-pdf-row-key]')).length,7);assert(!v501Pages.some(page=>page.querySelector('[data-device-config-pdf-row-key="room:devices|parent:network:a"]')));assert.equal(v501Pages.length,1,'Included children stay together even when the parent is excluded');
v501All.collapsedParents.add('room:devices|parent:network:a');const v501ReviewPages=v501Build.buildDeviceConfigPdfPages(new V501Element('div'),v501ManyGroups,{},v501All,true);assert.equal(v501ReviewPages.length,1);assert.equal(v501ReviewPages[0].querySelectorAll('.deviceConfigPdfEye').length,1);
// Collapse affects print composition, but does not rewrite per-row eye choices.
const collapseSession={hiddenLocations:new Set(),excludedRows:new Set(['room:devices|port:network:a:1']),collapsedParents:new Set(['room:devices|parent:network:a'])};
const collapseSnapshot=[...collapseSession.excludedRows];
let collapsedPrint=v501Build.buildDeviceConfigPdfPages(new V501Element('div'),v501ManyGroups,{},collapseSession,false);
assert.equal(collapsedPrint.length,1);
assert.deepEqual(Array.from(collapsedPrint[0].querySelectorAll('tr[data-device-config-pdf-row-key]'),row=>row.dataset.deviceConfigRowId),['parent:network:a']);
collapseSession.collapsedParents.clear();
collapsedPrint=v501Build.buildDeviceConfigPdfPages(new V501Element('div'),v501ManyGroups,{},collapseSession,false);
assert.equal(collapsedPrint[0].querySelectorAll('tr[data-device-config-pdf-row-key]').length,7);
assert.deepEqual([...collapseSession.excludedRows],collapseSnapshot);
assert(!collapsedPrint[0].querySelector('[data-device-config-pdf-row-key="room:devices|port:network:a:1"]'));
assert(source('deviceConfigPreviewPdfBytes').includes('session.printHost.querySelectorAll'));
console.log('PASS: Review collapse applies to Print Preview/download composition; expansion retains individual row exclusions.');
const v501Short=v501Table.cloneNode(true);v501Short.tBodies[0].replaceChildren(v501Row('parent:network:a'),v501Row('port:network:a:1','network:a'));const v501Next=v501Table.cloneNode(true);v501Next.tBodies[0].replaceChildren(v501Row('parent:network:b'));const v501Separate=v501Build.buildDeviceConfigPdfPages(new V501Element('div'),[{key:'one',location:'Front',tables:[v501Short]},{key:'two',location:'Rear',tables:[v501Next]}],{},{hiddenLocations:new Set(),excludedRows:new Set(),collapsedParents:new Set()},false);assert.equal(v501Separate.length,2);assert.equal(v501Separate[1].querySelector('.deviceConfigPdfLocationHeading').textContent,'Rear','A new table moved to the next page is not a continuation');

// Complete trees move together; devices that fit may still share a page.
const wholeSession={hiddenLocations:new Set(),excludedRows:new Set(),collapsedParents:new Set()};
const wholeTable=v501Table.cloneNode(true);
wholeTable.tBodies[0].replaceChildren(v501Row('parent:network:a'),v501Row('parent:network:b'),v501Row('port:network:b:1','network:b'),v501Row('interface:network:b:2','network:b'));
const wholePages=v501Build.buildDeviceConfigPdfPages(new V501Element('div'),[{key:'room',location:'Front',tables:[wholeTable]}],{},wholeSession,false);
assert.equal(wholePages.length,2);
assert.deepEqual(Array.from(wholePages,page=>page.querySelectorAll('tr[data-device-config-pdf-row-key]').map(row=>row.dataset.deviceConfigRowId)),[['parent:network:a'],['parent:network:b','port:network:b:1','interface:network:b:2']]);
assert(wholePages[1].querySelector('.deviceConfigPdfLocationHeading').textContent.includes('continued'));
assert(wholePages.every(page=>v501PageHeight(page)<=page.capacity));
wholeTable.tBodies[0].replaceChildren(v501Row('parent:network:a'),v501Row('parent:network:b'));
assert.equal(v501Build.buildDeviceConfigPdfPages(new V501Element('div'),[{key:'room',location:'Front',tables:[wholeTable]}],{},wholeSession,false).length,1);
console.log('PASS: complete device trees, ports and interfaces share pages or move intact, with excluded parents and oversized fitting.');
assert(source('deviceConfigPdfPrepareTable').includes('<svg width="12" height="12"'),'Review uses a visible eye icon');
v501All.hiddenLocations.add('room');const v501Empty=v501Build.buildDeviceConfigPdfPages(new V501Element('div'),v501ManyGroups,{},v501All,false);assert.equal(v501Empty.length,1);assert.equal(v501Empty[0].querySelectorAll('tr[data-device-config-pdf-row-key]').length,0);
console.log('PASS: V50.1 repeated VLAN/continuation headings, footer-safe pagination and non-cascading PDF inclusion.');

(async()=>{
  // Pagination waits until both fonts and images settle.
  let finishFonts,finishImage,ready=false;const readyContext=vm.createContext({document:{fonts:{ready:new Promise(resolve=>finishFonts=resolve)}},requestAnimationFrame:fn=>fn()});vm.runInContext(source('deviceConfigPdfAssetsReady'),readyContext);
  const wait=readyContext.deviceConfigPdfAssetsReady({offsetHeight:100,querySelectorAll:()=>[{decode:()=>new Promise(resolve=>finishImage=resolve)}]}).then(()=>ready=true);await Promise.resolve();assert.equal(ready,false);finishFonts();await Promise.resolve();assert.equal(ready,false);finishImage();await wait;assert.equal(ready,true);
  // A late, superseded render cannot replace pages created by a newer request.
  const waits=[],committed=[],raceSession={renderVersion:0,hiddenLocations:new Set(),excludedRows:new Set(),collapsedParents:new Set()};
  const race=vm.createContext({document:v501Doc,console,deviceConfigPdfSession:raceSession,deviceConfigPdfSourceGroups:()=>[],deviceConfigPdfDimensions:()=>({paper:'A4'}),deviceConfigPdfCreatePage:(stage)=>{const documentHost=new V501Element('div');stage.append(documentHost);return {documentHost}},deviceConfigPdfAssetsReady:()=>new Promise(resolve=>waits.push(resolve)),deviceConfigPdfLocationControls:()=>{},buildDeviceConfigPdfPages:host=>{const page=new V501Element('div');page.className='exportPage';host.append(page);return [page]},showDeviceConfigPdfView:()=>committed.push(raceSession.renderVersion),$:()=>null});
  for(const name of ['deviceConfigPdfRenderCurrent','renderDeviceConfigPdfPages'])vm.runInContext(source(name),race);
  const first=race.renderDeviceConfigPdfPages(),second=race.renderDeviceConfigPdfPages();waits[1]();await second;const accepted=raceSession.printHost;waits[0]();await first;assert.deepEqual(committed,[2]);assert.equal(raceSession.printHost,accepted);assert.equal(v501Doc.body.children.length,0,'Staging nodes are removed');
  // Download captures the exact existing Print Preview pages and restores Review.
  const printHost=new V501Element('div'),captured=[];const pageA=new V501Element('div'),pageB=new V501Element('div');pageA.className=pageB.className='exportPage';printHost.append(pageA,pageB);const exportSession={view:'review',pending:Promise.resolve(),printHost,dimensions:{ptW:800,ptH:600}},modal={inert:false},viewChanges=[];
  const capture=vm.createContext({deviceConfigPdfSession:exportSession,$:()=>modal,requestAnimationFrame:fn=>fn(),showDeviceConfigPdfView:()=>viewChanges.push(exportSession.view),patchPdfPageToJpeg:async page=>{captured.push(page);return page===pageA?'A':'B'},buildPdfImageFile:(images,w,h)=>({images,w,h})});vm.runInContext(source('deviceConfigPreviewPdfBytes'),capture);
  const result=await capture.deviceConfigPreviewPdfBytes();assert.deepEqual(captured,[pageA,pageB]);assert.deepEqual(Array.from(result.images),['A','B']);assert.equal(result.w,800);assert.equal(result.h,600);assert.deepEqual(viewChanges,['print','review']);assert.equal(modal.inert,false);assert.equal(exportSession.exporting,false);
  console.log('PASS: V50.1 font/image readiness, stale-render cancellation and identical Print Preview/download pages.');
})().catch(error=>{console.error(error);process.exitCode=1});


require('./patch-address-review.cjs');

require('./gdtf-parameters.cjs');
require('./non-dmx-fixtures.cjs');

require('./patch-summary-merged.cjs');

require('./patch-summary-notes.cjs');

require('./project-settings-fields.cjs');

// CSS consolidation can split declarations across rules without changing their selector.
function hasCssDeclarations(selector, declarations) {
  const css = html.match(/<style>([\s\S]*?)<\/style>/)[1].replace(/\/\*[\s\S]*?\*\//g, '');
  const bodies = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter(match => match[1].trim() === selector).map(match => match[2]);
  return declarations.split(';').filter(Boolean).every(declaration =>
    bodies.some(body => body.split(';').some(value => value.trim() === declaration.trim())));
}

// Audit: exercise the current Position Summary DOM/PDF route, not retired vector helpers.
for(const name of ["renderFanOutView","universeProcessingWithTnp","expandAllDeviceConfig","collapseAllDeviceConfig","drawPositionSummaryBlock","drawPositionSummaryHeader","updatePatchOptionsAfterAdd","repackPatchAddresses","pdfFooterContactMarkup","pdfDrawPositionText","pdfDrawText","positionSummaryPdfTextLayout"])assert(!html.includes('function '+name+'('));
const auditPositionContext=vm.createContext({ensureProjectInfo:()=>({file:{projectName:'Audit Show',version:'2',versionDate:''}}),formatDisplayDate:()=>'',escapeHtml:String,escapeAttr:String,controlPositionStripStyle:()=>'',positionSummaryColours:()=>[]});
for(const name of ['positionPdfHeaderMarkup','positionPdfItemMarkup'])vm.runInContext(source(name),auditPositionContext);
assert(auditPositionContext.positionPdfHeaderMarkup().includes('Position Summary - Audit Show'));
assert(auditPositionContext.positionPdfHeaderMarkup().includes('Version 2'));
assert(auditPositionContext.positionPdfItemMarkup({name:'FRONT TRUSS'}).includes('positionPdfItem noColour'));
assert(auditPositionContext.positionPdfItemMarkup({name:'FRONT TRUSS'}).includes('<span>FRONT TRUSS</span>'));
auditPositionContext.controlPositionStripStyle=()=> '--pos-text:#ffffff;--pos-text-outline:#000000';auditPositionContext.positionSummaryColours=()=>['#ff0000','#ffffff'];
const auditPositionItem=auditPositionContext.positionPdfItemMarkup({name:'SR TOWER/LX 3'});assert(auditPositionItem.includes('data-position-summary-colours="#ff0000,#ffffff"'));assert(auditPositionItem.includes('--pos-text-outline:#000000'));
assert(source('renderPositionSummaryPreview').includes('.map(positionPdfItemMarkup)'));assert(source('positionSummaryPdfBytes').includes('patchPdfPageToJpeg(page)'));
assert(source('finishPatchAdd').includes('closePatchOptionsModal()'));assert(source('finishPatchAdd').includes("if(action==='more')"));
assert(source('reconcilePatchModeAddress').includes('nextPatchSlotInRows(channels,universe,others,true)'));
console.log('PASS: retired legacy helpers absent; active capacity, expansion, footer and Position Summary paths remain covered.');

require("./vendor-contact.cjs");

require("./production-contacts.cjs");

require('./universe-detail.cjs');

require('./patch-history.cjs');

require('./distro-catalogue.cjs');

// Paperwork branding, app-specific information and sitemap stay outside exports.
{
 const footer=html.match(/<footer class="appFooter"[\s\S]*?<\/footer>/)?.[0];
 assert(footer);assert.equal((html.match(/id="sheetFooterHint"/g)||[]).length,1);
 assert(footer.includes('id="sheetFooterHint"'));assert(!/Tool Tracker|ailampy\.com\/tracker|appFooterGrid|appFooterMark/.test(footer));
 assert(html.includes('<div id="sheet" class="sheet" tabindex="-1"></div></div></div></div></div>\n<footer'));
 assert.match(html,/@media print\{\.appFooter,\.appInfoDialog\{display:none!important\}\}/);
 assert.match(html,/\.appFooter\{[^}]*background:#fff[^}]*var\(--app-font\)/);
 assert.match(html,/\.appFooter a:focus-visible,\.appFooter button:focus-visible\{outline:2px solid #0060ff/);
 assert.match(html,/@media\(max-width:540px\)\{\.appFooterStrip\{align-items:flex-start;flex-direction:column/);
 const footerCss=html.slice(html.indexOf('.appFooter{'),html.indexOf('@media print{.appFooter,'));
 assert(!/#19241e|#c5ef64|#35453b|#bac6bd/.test(footerCss));
 assert(footerCss.includes('border:2px solid #b9b9b9;border-radius:8px'));
 assert(footerCss.includes('padding:10px var(--app-inner-gutter)'));
 assert(footerCss.includes('min-height:24px'));assert(footerCss.includes('object-fit:contain;background:#fff'));
 const logo=fs.readFileSync(root+'images/branding/lampy-paperwork-logo.png');
 assert.equal(logo.readUInt32BE(16),2172);assert.equal(logo.readUInt32BE(20),724);
 assert.equal(require('crypto').createHash('sha256').update(logo).digest('hex'),'18cce3050b958bc157bd14d0aab7b2dfab266830bd3ec06bb7cd864583983610');
 assert(footer.includes('alt="Lampy Paperwork"'));
 assert(!/walkthrough/i.test(footer));
 for(const key of ['sitemap','disclaimers','privacy','copyright'])assert(footer.includes(`openAppInfo('${key}')`));
 for(const link of footer.matchAll(/<a[^>]+target="_blank"[^>]*>/g))assert(link[0].includes('rel="noopener noreferrer"'));
 assert(html.includes('onkeydown="event.stopPropagation()" onclick="dismissAppInfoBackdrop(event)"'));
 assert(html.includes('aria-labelledby="appInfoTitle"'));
 for(const phrase of ['not an electrical safety certificate','fixture models, modes, channel footprints','browser’s local storage','no project upload service','html2canvas','Third-party software and equipment data','© 2026 AI-Lampy &amp; MAndrews Lighting'])assert(html.includes(phrase),phrase);
 let route='',prevented=0,focused=0,scrolled=0,shows=0,closes=0;
 const sections=['sitemap','disclaimers','privacy','copyright','help'].map(key=>({dataset:{appInfo:key},hidden:true}));
 const title={textContent:'',focus:()=>focused++},sitemap={innerHTML:''},helpContent={textContent:''};
 const dialog={open:false,scrollTop:100,querySelectorAll:()=>sections,showModal(){this.open=true;shows++},close(){this.open=false;closes++},getBoundingClientRect:()=>({left:10,right:500,top:10,bottom:500})};
 const ctx=vm.createContext({
  activeApplicationPageName:()=> 'Power ~ Fan Outs',applicationPageHelp:()=> 'Review fan-out assignments.',
  escapeHtml:v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),
  $:id=>({appInfoDialog:dialog,appInfoTitle:title,appSitemap:sitemap,appPageHelp:helpContent,sheet:{focus:()=>focused++}}[id]),
  window:{scrollTo:opts=>{assert.equal(opts.top,0);scrolled++}},
  setSheetTab:tab=>route=tab,openProjectSettings:tab=>{ctx.activeProjectTab=tab;route='projectSettings'},openPositionMenu:()=>route='positions',openProjectErrorsPage:()=>route='errors',
  openUniverseDetailPage:()=>route='universeDetail',setNetworkSubTab:tab=>route='network:'+tab,
  activeSheetTab:'home',activePowerSubTab:'calcs',activeLoomSubTab:'looms',activeDistroLabelTab:'labels',activePatchSheetId:'master',activeUniverseDetail:'1',app:{patchSheets:[{id:'comparison1',name:'<script>Imported</script>'}],controlNetwork:{racks:[{id:'rack1',name:'Main Rack'}]}},
  normalisePatchSheets:v=>v,distroRanges:()=>[],powerPhaseTotalsAvailable:()=>true
 });
 ctx.liveViewScrollEpoch=0;vm.runInContext(source('cancelLiveViewScrollRestoration'),ctx);
 for(const name of ['sheetSubMenuRoutes','appSitemapGroups','renderAppSitemap','openAppInfo','closeAppInfo','dismissAppInfoBackdrop','navigateAppSitemap','navigateFromAppFooter'])vm.runInContext(source(name),ctx);
 for(const key of ['disclaimers','privacy','copyright','sitemap']){
  ctx.openAppInfo(key);assert(dialog.open);assert.equal(sections.filter(s=>!s.hidden).length,1);assert.equal(sections.find(s=>!s.hidden).dataset.appInfo,key);assert.equal(dialog.scrollTop,0);
 }
 assert.equal(shows,1);assert(sitemap.innerHTML.includes('&lt;script&gt;Imported&lt;/script&gt;'));assert(!sitemap.innerHTML.includes('<script>'));
 ctx.openAppInfo('help');assert.equal(title.textContent,'Help — Power ~ Fan Outs');assert.equal(helpContent.textContent,'Review fan-out assignments.');assert.equal(sections.filter(s=>!s.hidden).length,1);
 const beforeTitle=title.textContent;ctx.openAppInfo('invalid');assert.equal(title.textContent,beforeTitle);
 ctx.dismissAppInfoBackdrop({target:dialog,clientX:100,clientY:100});assert(dialog.open);
 ctx.dismissAppInfoBackdrop({target:dialog,clientX:0,clientY:0});assert(!dialog.open);assert.equal(closes,1);
 const groups=ctx.appSitemapGroups();assert.deepEqual(Array.from(groups,g=>g.title),['Project','Fixture Patch','Power','Control','Network','Rack Layout','Looms','Truck Pack','Labels','Project Settings']);
 assert.deepEqual(Array.from(groups[1].entries,e=>e.label),['Patch','<script>Imported</script>','Universe Detail','Position Summary']);
 assert.deepEqual(Array.from(groups[2].entries,e=>e.label),['Power Calcs','Fan Outs','Power Schematic','Phase Totals']);
 assert.deepEqual(Array.from(groups[4].entries,e=>e.label),['Device Config','Port Configuration']);
 assert.deepEqual(Array.from(groups.find(g=>g.title==='Labels').entries,e=>e.label),['Front RCBO Labels','Rear Labels','Table View']);
 for(let g=0;g<groups.length;g++)for(let i=0;i<groups[g].entries.length;i++){
  ctx.openAppInfo('sitemap');route='';ctx.navigateAppSitemap({preventDefault:()=>prevented++},String(g),String(i));assert(route,groups[g].entries[i].label);assert(!dialog.open);
 }
 assert.equal(ctx.activeProjectTab,'exports');assert.equal(ctx.activePatchSheetId,'comparison1');assert.equal(ctx.activeRackTabId,'rack1');
 assert.equal(ctx.activePowerSubTab,'totals');assert.equal(ctx.activeDistroLabelTab,'table');assert.equal(ctx.activeLoomSubTab,'cableList');
 assert.equal(scrolled,prevented);assert(focused>=prevented);
 ctx.navigateFromAppFooter({preventDefault(){}},'home');assert.equal(route,'home');
 route='unchanged';ctx.navigateAppSitemap({preventDefault(){}},99,99);assert.equal(route,'unchanged');
 console.log('PASS: supplied logo, app-specific information, native dialog controls, dynamic sitemap routes and print isolation');
}

require('./cable-catalogue.cjs');

require('./app-updates.cjs');

require('./app-sidebar.cjs');

require('./saving-navigation.cjs');

assert.deepEqual(Array.from(customProductionRoundTrip.productionOrder),['production_stage','tourManager']);

require('./loom-pdf.cjs');

require('./pdf-layout-regressions.cjs');

require('./patch-pdf-front-page.cjs');

require('./rack-device-display.cjs');
require('./fine-407-wash.cjs');

require('./pdf-file-settings.cjs');

require('./loom-colours.cjs');

// V56: review splits devices without changing stable row identities or source rows.
const reviewTwoDevices=v501Table.cloneNode(true);reviewTwoDevices.tBodies[0].append(v501Row('parent:network:b'),v501Row('port:network:b:p1','network:b'));
const reviewDeviceTables=v501Dom.deviceConfigPdfDeviceTables(reviewTwoDevices);
assert.equal(reviewDeviceTables.length,2);assert.deepEqual(Array.from(reviewDeviceTables,t=>t.tBodies[0].rows.length),[3,2]);assert.equal(reviewTwoDevices.tBodies[0].rows.length,5);
assert(reviewDeviceTables.every(t=>t.dataset.deviceConfigTableKey==='room:devices'));
const emptyColumnTable=v501Table.cloneNode(true);emptyColumnTable.tHead.rows[0].append(new V501Element('th'),new V501Element('th'));
emptyColumnTable.tBodies[0].rows.forEach(row=>{row.cells[2].textContent=''});v501Dom.deviceConfigPdfHideEmptyColumns(emptyColumnTable);
assert.equal(emptyColumnTable.tHead.rows[0].cells[0].hidden,false);assert.equal(emptyColumnTable.tHead.rows[0].cells[2].hidden,true);
const reviewRanges=vm.createContext({});for(const name of ['deviceConfigPdfRangeKeys','deviceConfigPdfSetRows'])vm.runInContext(source(name),reviewRanges);
const reviewKeys=['a','b','c','d'],reviewState={excludedRows:new Set()};
assert.deepEqual(Array.from(reviewRanges.deviceConfigPdfRangeKeys(reviewKeys,'d','b')),['b','c','d']);
reviewRanges.deviceConfigPdfSetRows(reviewState,reviewRanges.deviceConfigPdfRangeKeys(reviewKeys,'a','c'),true);assert.deepEqual([...reviewState.excludedRows],['a','b','c']);
reviewRanges.deviceConfigPdfSetRows(reviewState,['b','c'],false);assert.deepEqual([...reviewState.excludedRows],['a']);
assert.deepEqual(Array.from(reviewRanges.deviceConfigPdfRangeKeys(reviewKeys,'missing','d')),['d']);
assert.equal(source('deviceConfigPdfVlanGridMarkup'),'function deviceConfigPdfVlanGridMarkup(){return ipVlanLegendMarkup()}');
// Review must fit actual stage padding, including very wide paper on narrow screens.
{
 const stage={clientWidth:1000,clientHeight:700,scrollLeft:80},page={offsetWidth:800,offsetHeight:1100},info={dataset:{base:'Review'}},shell={style:{},querySelector:()=>page};page.style={};
 const ctx=vm.createContext({deviceConfigPdfSession:{view:'review'},deviceConfigPdfZoom:'fit',getComputedStyle:()=>({paddingLeft:'18px',paddingRight:'18px',paddingTop:'18px',paddingBottom:'18px'}),$:()=>info,document:{querySelector:selector=>selector.includes('.pdfPageStage')?stage:page,querySelectorAll:selector=>selector.includes('.exportPageShell')?[shell]:[]}});
 for(const name of ['scalePdfPageShells','updateDeviceConfigPdfZoom'])vm.runInContext(source(name),ctx);
 for(const [width,paperWidth] of [[1000,800],[320,4494],[1440,1123]]){
  stage.clientWidth=width;page.offsetWidth=paperWidth;ctx.updateDeviceConfigPdfZoom();
  assert(Math.abs(parseFloat(shell.style.width)-(width-38))<.001,'review page fits inside padded stage');assert.equal(stage.scrollLeft,0);assert(page.style.transform.startsWith('scale('));
 }
 ctx.deviceConfigPdfSession.view='print';ctx.deviceConfigPdfZoom='1.25';stage.scrollLeft=40;ctx.updateDeviceConfigPdfZoom();assert.equal(page.style.transform,'scale(1.25)');assert.equal(stage.scrollLeft,40,'manual Print Preview zoom remains scrollable');
 ctx.deviceConfigPdfZoom='fit';ctx.updateDeviceConfigPdfZoom();assert(parseFloat(shell.style.width)<=stage.clientWidth-36);assert.equal(stage.scrollLeft,0);
 assert(html.includes('#deviceConfigPdfPages .exportPageShell{overflow:hidden;margin-inline:auto}'));
 assert(html.includes('#deviceConfigPdfModal[inert] .exportPageShell{overflow:visible}'),'PDF capture must not clip the unscaled page to its preview wrapper');
 assert(html.includes('#deviceConfigPdfPages .exportPage{margin:0}'));
 assert(html.includes('#deviceConfigPdfModal.deviceConfigPdfReviewing .pdfPageStage{overflow-x:hidden;overflow-y:auto;scrollbar-gutter:stable both-edges}'));
}
assert(source('deviceConfigPdfModal').includes('deviceConfigPdfFinish'));assert(source('showDeviceConfigPdfView').includes('stage.scrollTop=scrollTop'));
assert(source('attachDeviceConfigPdfReviewEvents').includes('host.setPointerCapture(event.pointerId)'));
assert(source('attachDeviceConfigPdfReviewEvents').includes("host.addEventListener('pointercancel',clear)"));
console.log('PASS: V56 Device Config full-width Review, per-device blank columns, shared VLAN legend and reversible row ranges.');
// Exercise pointer commit/cancellation and keyboard Shift-range without a browser.
const reviewHandlers={},reviewModalHandlers={},reviewEventRows=['a','b','c'].map(key=>({dataset:{deviceConfigPdfRowKey:key},classList:{toggle(){},remove(){}}}));
let reviewEndpoint=reviewEventRows[0],reviewRenders=0,reviewCaptured=false;
const reviewStage={scrollTop:0,getBoundingClientRect:()=>({top:0,bottom:900})};
const reviewHost={querySelectorAll:()=>reviewEventRows,closest:()=>reviewStage,contains:row=>reviewEventRows.includes(row),addEventListener:(name,fn)=>reviewHandlers[name]=fn,setPointerCapture:()=>reviewCaptured=true,hasPointerCapture:()=>reviewCaptured,releasePointerCapture:()=>reviewCaptured=false};
const reviewModal={querySelector:()=>reviewHost,addEventListener:(name,fn)=>reviewModalHandlers[name]=fn};
const reviewInteractionSession={view:'review',excludedRows:new Set()};
const reviewEvents=vm.createContext({deviceConfigPdfSession:reviewInteractionSession,document:{querySelectorAll:()=>reviewEventRows,elementFromPoint:()=>({closest:()=>reviewEndpoint})},requestAnimationFrame:()=>1,cancelAnimationFrame(){},saveDeviceConfigPdfPreferences:()=>{},renderDeviceConfigPdfPages:()=>reviewRenders++});
for(const name of ['deviceConfigPdfRangeKeys','deviceConfigPdfSetRows','deviceConfigPdfVisibleRowKeys','toggleDeviceConfigPdfRow','attachDeviceConfigPdfReviewEvents'])vm.runInContext(source(name),reviewEvents);
reviewEvents.attachDeviceConfigPdfReviewEvents(reviewModal);
const reviewPointer=(row,extra={})=>({button:0,pointerId:1,clientX:10,clientY:100,preventDefault(){},target:{closest:selector=>selector==='.deviceConfigTreeButton'?null:row},...extra});
reviewHandlers.pointerdown(reviewPointer(reviewEventRows[0]));assert(reviewCaptured);assert.equal(reviewInteractionSession.excludedRows.size,0);
reviewEndpoint=reviewEventRows[2];reviewHandlers.pointerup(reviewPointer(reviewEventRows[2]));assert.deepEqual([...reviewInteractionSession.excludedRows],['a','b','c']);assert.equal(reviewRenders,1);
reviewHandlers.pointerdown(reviewPointer(reviewEventRows[0]));reviewHandlers.pointercancel();assert.equal(reviewRenders,1);assert.equal(reviewInteractionSession.excludedRows.size,3);
reviewEvents.toggleDeviceConfigPdfRow('a',{});reviewEvents.toggleDeviceConfigPdfRow('c',{shiftKey:true});assert.equal(reviewInteractionSession.excludedRows.size,0);assert.equal(reviewRenders,3);
console.log('PASS: Review drag saves inclusion once, cancellation changes nothing, and Shift restores ranges.');

// V56: row exclusions survive project serialization, reopening and Location changes.
let savedPdfCount=0;const savedPdfProject={deviceConfigPdf:{excludedRows:[],hiddenLocations:[]}},savedPdfSession={excludedRows:new Set(['old-room:devices|parent:network:a','old-room:devices|port:network:a:p1']),hiddenLocations:new Set(['old-room'])};
const savedPdfContext=vm.createContext({ensureProjectInfo:()=>savedPdfProject,deviceConfigPdfSession:savedPdfSession,persist:()=>savedPdfCount++});
for(const name of ['normaliseDeviceConfigPdfPreferences','saveDeviceConfigPdfPreferences','deviceConfigPdfSavedRows','deviceConfigPdfTableHeight'])vm.runInContext(source(name),savedPdfContext);
savedPdfContext.saveDeviceConfigPdfPreferences();savedPdfContext.saveDeviceConfigPdfPreferences();assert.equal(savedPdfCount,1);
const savedPdfReload=savedPdfContext.normaliseDeviceConfigPdfPreferences(JSON.parse(JSON.stringify(savedPdfProject.deviceConfigPdf)));
assert.deepEqual(Array.from(savedPdfReload.excludedRows),['parent:network:a','port:network:a:p1']);
const movedPdfTable=v501Table.cloneNode(true);movedPdfTable.dataset.deviceConfigTableKey='new-room:devices';
assert.deepEqual(Array.from(savedPdfContext.deviceConfigPdfSavedRows([{tables:[movedPdfTable]}],savedPdfReload.excludedRows)),['new-room:devices|parent:network:a','new-room:devices|port:network:a:p1']);
assert.equal(savedPdfContext.normaliseDeviceConfigPdfPreferences(null).excludedRows.length,0);
// Persist collapse/expand once, restore after reload and Location changes.
assert.equal(savedPdfContext.normaliseDeviceConfigPdfPreferences(null).collapsedParents.length,0);
let savedPdfRenders=0;savedPdfContext.renderDeviceConfigPdfPages=()=>savedPdfRenders++;
vm.runInContext(source('toggleDeviceConfigPdfTree'),savedPdfContext);
savedPdfSession.collapsedParents=new Set();
const collapseSaveStart=savedPdfCount;
savedPdfContext.toggleDeviceConfigPdfTree(encodeURIComponent('old-room:devices|parent:network:a'));
assert.equal(savedPdfCount,collapseSaveStart+1);assert.equal(savedPdfRenders,1);
const collapseReload=savedPdfContext.normaliseDeviceConfigPdfPreferences(JSON.parse(JSON.stringify(savedPdfProject.deviceConfigPdf)));
assert.deepEqual(Array.from(collapseReload.collapsedParents),['parent:network:a']);
assert.deepEqual(Array.from(savedPdfContext.deviceConfigPdfSavedRows([{tables:[movedPdfTable]}],collapseReload.collapsedParents)),['new-room:devices|parent:network:a']);
savedPdfContext.saveDeviceConfigPdfPreferences();assert.equal(savedPdfCount,collapseSaveStart+1);
savedPdfContext.toggleDeviceConfigPdfTree(encodeURIComponent('old-room:devices|parent:network:a'));
assert.equal(savedPdfCount,collapseSaveStart+2);assert.equal(savedPdfProject.deviceConfigPdf.collapsedParents.length,0);
assert.deepEqual(Array.from(savedPdfProject.deviceConfigPdf.excludedRows),['parent:network:a','port:network:a:p1']);
savedPdfSession.exporting=true;savedPdfContext.toggleDeviceConfigPdfTree(encodeURIComponent('old-room:devices|parent:network:a'));assert.equal(savedPdfCount,collapseSaveStart+2);
assert(source('openDeviceConfigPdfPreview').includes('collapsedParents:deviceConfigPdfSavedRows(deviceConfigPdfSourceGroups(),saved.collapsedParents)'));
console.log('PASS: collapsed PDF devices persist across serialization, reopening and Location moves; expansion saves once and retains exclusions.');
const scaledPdfWrap={style:{}};savedPdfContext.deviceConfigPdfTableHeight({offsetHeight:340,dataset:{pdfTableScale:'.5'}},scaledPdfWrap);assert.equal(scaledPdfWrap.style.height,'170px');
assert(source('openDeviceConfigPdfPreview').includes("view:'print'"));assert(!source('openDeviceConfigPdfPreview').includes("view:'review'"));
assert(source('normaliseProjectInfo').includes('base.deviceConfigPdf=normaliseDeviceConfigPdfPreferences(info.deviceConfigPdf)'));
assert(source('deviceConfigPdfNaturalWidths').includes('measure(cell.textContent.trim())+18'));
assert(source('deviceConfigPdfTableColumns').includes('scale=Math.min(1,width/total)'));
assert(source('buildDeviceConfigPdfPages').includes('deviceConfigPdfTableHeight(table,wrap)'));
assert(!html.includes('font-size:8px!important;height:22px!important'));
console.log('PASS: Device Config Print Preview default, persisted stable exclusions, save-once and scaled table heights.');

const naturalWidthContext=vm.createContext({document:v501Doc,deviceConfigHeaderKey:cell=>cell.dataset.deviceConfigColumn||'',deviceConfigColumnLimits:()=>({min:50}),getComputedStyle:()=>({fontWeight:'800',fontFamily:'Arial'}),layoutTextMeasure:()=>text=>text.length*7});
for(const name of ['deviceConfigPdfNaturalWidths','deviceConfigPdfTableColumns'])vm.runInContext(source(name),naturalWidthContext);
const naturalTable=v501Table.cloneNode(true);naturalTable.tHead.rows[0].append(new V501Element('th'),new V501Element('th'));
naturalTable.tHead.rows[0].cells[1].dataset.deviceConfigColumn='ip';naturalTable.tHead.rows[0].cells[2].hidden=true;naturalTable.tBodies[0].rows[0].cells[1].textContent='255.255.255.255';
const naturalWidths=naturalWidthContext.deviceConfigPdfNaturalWidths(naturalTable);assert.equal(naturalWidths[0],38);assert(naturalWidths[1]>=116);assert.equal(naturalWidths[2],0);
for(const available of [90,700,1500]){naturalWidthContext.deviceConfigPdfTableColumns(naturalTable,available,naturalWidths);assert.equal(Number(naturalTable.dataset.pdfTableScale),Math.min(1,available/naturalWidths.reduce((sum,v)=>sum+v,0)));}

require('./managed-switch-ports.cjs');

assert(html.includes('.controlNetworkTabs button{scale:0.85}'));

// Approved border preview settings, scoped to Device Config.
assert(html.includes(".deviceConfigView .deviceConfigLocationGroup { border: 2px solid #111111; }"));
assert(html.includes(".deviceConfigView .deviceConfigLocationTitle { border-bottom: 2px solid #111111; }"));
assert(html.includes(".deviceConfigView .deviceConfigTable { border: 0px none #111111; }"));
assert(html.includes(".deviceConfigView .deviceConfigTable thead th { border-left: 2px solid #111111; border-right: 2px solid #111111; }"));
assert(html.includes(".deviceConfigView .deviceConfigTable thead th { border-top: 1px solid #111111; border-bottom: 1px solid #111111; }"));
assert(html.includes(".deviceConfigView .deviceConfigTable tbody td { border-left: 1px dashed #bababa; border-right: 1px dashed #bababa; }"));
assert(html.includes(".deviceConfigView .deviceConfigTable tbody td { border-top: 1px solid #9b9b9b; border-bottom: 1px solid #9b9b9b; }"));
assert(html.includes(".deviceConfigView .deviceConfigTable tbody .deviceConfigParentRow td { border-top: 2px solid #111111; }"));
assert(html.includes(".deviceConfigView .deviceConfigLocationGroup { border-radius: 20px; }"));

// V56 shared Network toolbar and independent device selector bar.
{
 const ctx=vm.createContext({networkSubTabsMarkup:()=>'<nav>Network tabs</nav>',deviceConfigGlobalSubnetMarkup:()=>'<button>Global Subnet</button>'});
 vm.runInContext(source('networkDeviceConfigToolbarMarkup'),ctx);
 const toolbar=ctx.networkDeviceConfigToolbarMarkup();
 for(const text of ['networkDeviceConfigToolbar','Network tabs','deviceConfigToolbar','Global Subnet','VLAN Setup','Export'])assert(toolbar.includes(text));
 for(const name of ['renderDeviceConfigView','renderDeviceConfigPortConfigurationView'])assert(source(name).includes('${networkDeviceConfigToolbarMarkup()}'));
 assert(source('renderDeviceConfigPortConfigurationView').includes('${networkDeviceConfigToolbarMarkup()}<div class="deviceConfigPortToolbar" aria-label="Device selection"><div class="deviceConfigPortTabs"'));
 assert(html.includes('.controlNetworkTabs{column-gap:0;row-gap:2px}'));
 assert(html.includes('.controlNetworkTabs>button{margin-inline:-6px}'));
}

// V56.2: move visible Device Config groups without losing hidden/IP-only groups.
{
 let project={ipLocationOrder:['__foh__','hidden','__rack__:rack\'1','stage'],ipDeviceOrder:['keep']},saved='',renders=0;
 const devices=[{id:'foh',location:'FOH'},{id:'hidden',location:'Hidden',ipOnly:true},{id:'rack2',location:'Rack',rackId:"rack'1",rackVisualUnit:2},{id:'rack1',location:'Rack',rackId:"rack'1",rackVisualUnit:1},{id:'stage',location:'Stage'}];
 let filtered=devices.filter(d=>!d.ipOnly);
 const ctx=vm.createContext({ensureProjectInfo:()=>project,compiledIpDevices:()=>devices,compiledDeviceConfigDevices:all=>all===false?devices.filter(d=>!d.ipOnly):filtered,positionSummaryRows:()=>[],positionKey:v=>String(v).trim().toLowerCase(),isFohLocation:v=>v==='FOH',persist:()=>{saved=JSON.stringify(project)},render:()=>{renders++},escapeAttr:v=>String(v).replaceAll('"','&quot;'),deviceConfigExpandedDevices:new Set(['keep-open']),ipDeviceOrderKey:d=>d.id,deviceConfigGroupTablesMarkup:()=>'',document:{createElement:()=>({innerHTML:'',querySelectorAll:()=>[]})}});
 for(const name of ['safeEncodeURIComponent','ipLocationOrderKey','currentIpLocationOrder','ipAddressLocationGroups','deviceConfigGroups','moveDeviceConfigGroup','deviceConfigGroupOrderMarkup','deviceConfigPdfSourceGroups'])vm.runInContext(source(name),ctx);
 const keys=()=>Array.from(ctx.deviceConfigGroups(),g=>g.key),event={preventDefault(){this.prevented=true},stopPropagation(){this.stopped=true}};
 ctx.moveDeviceConfigGroup(event,ctx.safeEncodeURIComponent("__rack__:rack'1"),-1);
 assert(event.prevented&&event.stopped,'reorder must not toggle the group');
 assert.deepEqual(Array.from(project.ipLocationOrder),["__rack__:rack'1",'hidden','__foh__','stage']);
 assert.deepEqual(project.ipDeviceOrder,['keep'],'inside-group order stays intact');
 assert.deepEqual(Array.from(ctx.deviceConfigGroups()[0].items,d=>d.id),['rack1','rack2'],'rack unit order stays intact');
 project=JSON.parse(saved);assert.deepEqual(keys(),["__rack__:rack'1",'__foh__','stage'],'saved order survives reload');
 assert.deepEqual(Array.from(ctx.deviceConfigPdfSourceGroups(),g=>g.key),keys(),'PDF uses saved group order');assert.deepEqual([...ctx.deviceConfigExpandedDevices],['keep-open']);
 assert.deepEqual(Array.from(ctx.ipAddressLocationGroups(devices),g=>g.key),project.ipLocationOrder,'IP sheet shares the group order');
 ctx.moveDeviceConfigGroup(event,ctx.safeEncodeURIComponent("__rack__:rack'1"),-1);ctx.moveDeviceConfigGroup(event,'stage',1);ctx.moveDeviceConfigGroup(event,'missing',1);assert.equal(renders,1,'boundaries and missing keys do nothing');
 filtered=devices.filter(d=>d.id==='foh'||d.id==='stage');ctx.moveDeviceConfigGroup(event,'stage',-1);assert.deepEqual(Array.from(project.ipLocationOrder),["__rack__:rack'1",'hidden','stage','__foh__'],'filtered-out groups retain their positions');
 filtered=devices.filter(d=>!d.ipOnly);assert.deepEqual(keys(),["__rack__:rack'1",'stage','__foh__']);
 const group={key:"__rack__:rack'1",location:'Rack "A"'},markup=ctx.deviceConfigGroupOrderMarkup(group,0,1);assert.equal((markup.match(/disabled/g)||[]).length,2);assert(markup.includes('%27'));assert(markup.includes('Rack &quot;A&quot;'));assert(source('renderDeviceConfigView').includes('deviceConfigGroupOrderMarkup(group,index,groups.length)'));
 assert.deepEqual(Array.from(pctx.normaliseProjectInfo(JSON.parse(saved)).ipLocationOrder),Array.from(project.ipLocationOrder),'project-file loading preserves order before ensureProjectInfo runs');
 // Exercise the application's project normalization boundary on a saved order.
 for(const name of ['normalisePowerSupplyAssignments','ensureProjectInfo'])vm.runInContext(source(name),pctx);
 pctx.app={projectInfo:JSON.parse(JSON.stringify(project))};pctx.normalisedProjectInfoRef=null;
 assert.deepEqual(Array.from(pctx.ensureProjectInfo().ipLocationOrder),Array.from(project.ipLocationOrder));
 console.log('PASS: Device Config group ordering, filtered groups, rack order, saved project normalization and PDF ordering.');
}

require('./truck-pack.cjs');

require('./fixture-picker.cjs');

// Browser tab names follow the current project immediately, including rename and startup render.
{
 const ctx=vm.createContext({VERSION:appVersion,app:{projectInfo:{file:{projectName:'Tour One'}}},document:{title:''},patchUndoBatchDepth:1,patchUndoSaveRequested:false,ensureProjectInfo(){return this.app.projectInfo},updateApplicationChrome(){},refreshHomeIfActive(){},renderProjectSettingsPdfPreview(){},refreshOpenPdfPreview(){},activeSheetTab:'controlNetwork',activeControlNetworkTab:'racks',rackScrollRendering:false,$:()=>({querySelector:()=>({})}),renderRackKeepingScroll(){}});
 ctx.ensureProjectInfo=()=>ctx.app.projectInfo;
 for(const name of ['updateProjectTabTitle','persist','updateProjectFileField','render'])vm.runInContext(source(name),ctx);
 ctx.render();assert.equal(ctx.document.title,'Tour One');
 ctx.updateProjectFileField({dataset:{projectFile:'projectName'},type:'text',value:'Tour Two & <Crew>'});assert.equal(ctx.document.title,'Tour Two & <Crew>');
 ctx.updateProjectFileField({dataset:{projectFile:'projectName'},type:'text',value:'  '});assert.equal(ctx.document.title,'Lampy Paperwork V'+appVersion);
 ctx.app.projectInfo={file:{projectName:'Reopened Project'}};ctx.render();assert.equal(ctx.document.title,'Reopened Project');
 const editorTitle=ctx.document.title;
 ctx.LampyPatchShare={isViewer:true,snapshot:{title:'Reopened Project'},viewerTabTitle:name=>'\u2060'+name+' ~ Fixture Patch',renderViewer(){}};ctx.render();
 assert.equal(ctx.document.title,'\u2060Reopened Project ~ Fixture Patch');assert(!ctx.document.title.startsWith(editorTitle));
}
console.log('PASS: browser tab project name on render and rename, literal text and unnamed-project fallback.');

// Every PDF preview steps from the visible scale, including the initial Fit size.
{
 let width=320;
 const page={offsetWidth:800,getBoundingClientRect:()=>({width})};
 const ctx=vm.createContext({$:()=>({querySelector:()=>page})});
 vm.runInContext(source('pdfPreviewZoomValue'),ctx);
 assert.equal(ctx.pdfPreviewZoomValue('in','pages'),0.5);
 width=400;assert.equal(ctx.pdfPreviewZoomValue('out','pages'),0.4);
 width=3200;assert.equal(ctx.pdfPreviewZoomValue('in','pages'),4);
 width=80;assert.equal(ctx.pdfPreviewZoomValue('out','pages'),0.1);
 assert.equal(ctx.pdfPreviewZoomValue('fit','pages'),'fit');
 const previews=html+'\n'+fs.readFileSync(root+'js/loom-pdf.js','utf8');
 for(const attribute of ['export','patch-pdf','power-pdf','position-pdf','device-config-pdf','loom-pdf']){
  const steps=[...previews.matchAll(new RegExp('data-'+attribute+'-zoom="([^"]+)"','g'))].map(match=>match[1]);
  assert.deepEqual(steps,['out','fit','in'],attribute);
 }
}
