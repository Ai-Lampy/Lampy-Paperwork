'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function source(name){let start=html.indexOf('function '+name+'(');assert(start>=0,name);if(html.slice(start-6,start)==='async ')start-=6;for(let end=html.indexOf('}',start);end>=0;end=html.indexOf('}',end+1)){const code=html.slice(start,end+1);try{new Function('return ('+code+')');return code}catch{}}throw Error(name)}
const c=vm.createContext({});
// Patch rebuilds retain geometry before clearing the sheet and after layout frames.
{
 const frames=[],scrollNode=parent=>({parentElement:parent,isConnected:true,scrollLeft:10,scrollTop:540,style:{minHeight:''},offsetHeight:1800,firstElementChild:{},scrollTo(p){this.scrollLeft=p.left;this.scrollTop=p.top}});
 const outer=scrollNode(null),sheet=scrollNode(outer);let x=20,y=950,renders=0;
 const context=vm.createContext({Map,activeSheetTab:'fixturePatch',activePatchSheetId:'master',fixturePatchScrollRendering:false,$:()=>sheet,window:{get scrollX(){return x},get scrollY(){return y},scrollTo(p){x=p.left;y=p.top}},requestAnimationFrame:fn=>frames.push(fn),prepareLiveResponsiveTargets(){},fitLiveResponsiveLayouts(){y=0},render(){assert(context.fixturePatchScrollRendering);assert.equal(sheet.style.minHeight,'1800px');renders++;sheet.firstElementChild={};sheet.scrollTop=outer.scrollTop=0;y=0}});
 vm.runInContext(source('renderFixturePatchKeepingScroll'),context);
 context.renderFixturePatchKeepingScroll();assert.equal(renders,1);assert.equal(y,950);assert.equal(x,20);assert.equal(sheet.scrollTop,540);assert.equal(outer.scrollTop,540);assert.equal(sheet.style.minHeight,'');assert.equal(context.fixturePatchScrollRendering,false);
 while(frames.length){y=0;frames.shift()();assert.equal(y,950)}
 for(const stale of ['route','patch','content']){
  context.activeSheetTab='fixturePatch';context.activePatchSheetId='master';y=950;context.renderFixturePatchKeepingScroll();
  if(stale==='route')context.activeSheetTab='home';if(stale==='patch')context.activePatchSheetId='comparison';if(stale==='content')sheet.firstElementChild={};
  y=42;while(frames.length)frames.shift()();assert.equal(y,42);
 }
 context.render=()=>{throw Error('render failed')};assert.throws(()=>context.renderFixturePatchKeepingScroll(),/render failed/);assert.equal(context.fixturePatchScrollRendering,false);assert.equal(sheet.style.minHeight,'');
 const renderSource=source('render');assert(renderSource.indexOf('renderFixturePatchKeepingScroll()')<renderSource.indexOf('resetResponsiveSheetLayout()'));
 assert(renderSource.includes("activeSheetTab==='fixturePatch'&&!fixturePatchScrollRendering"));assert(renderSource.includes("querySelector('.fixturePatchView')"));
 assert(source('togglePatchGroupLock').includes('render()'));assert(source('updatePatchRowField').includes('render()'));assert(source('confirmPatchAddressReview').includes('render()'));
 console.log('PASS: Fixture Patch lock/edit rebuilds retain window and ancestor scroll through fitting, reject stale restores and clear guards on errors.');
}
// Rack additions retain page and rebuilt panel scroll, including the library filter.
{
 const frames=[],node=()=>({isConnected:true,scrollTop:350,scrollLeft:7,scrollTo(p){this.scrollTop=p.top;this.scrollLeft=p.left}});
 const outer=node(),sheet=Object.assign(node(),{parentElement:outer,style:{minHeight:''},offsetHeight:1600,firstElementChild:{}});
 let panels,search,x=15,y=800,renders=0;
 const rebuild=()=>{panels={'.rackLibraryGroups':node(),'.rackSettingsCard':node()};search={value:''};Object.values(panels).forEach(n=>n.scrollTop=0)};
 rebuild();panels['.rackLibraryGroups'].scrollTop=280;panels['.rackSettingsCard'].scrollTop=120;search.value='node';
 sheet.querySelector=selector=>selector==='.rackLayoutView'?{}:selector==='.rackLibrarySearch'?search:panels[selector];
 const c=vm.createContext({Map,activeSheetTab:'controlNetwork',activeControlNetworkTab:'racks',activeRackTabId:'rack1',$:()=>sheet,window:{get scrollX(){return x},get scrollY(){return y},scrollTo(p){x=p.left;y=p.top}},requestAnimationFrame:fn=>frames.push(fn),filterRackDeviceLibrary(input){assert.equal(input.value,'node')},prepareLiveResponsiveTargets(){},fitLiveResponsiveLayouts(){y=0},render(){renders++;assert.equal(sheet.style.minHeight,'1600px');rebuild();sheet.firstElementChild={};sheet.scrollTop=outer.scrollTop=0;y=0}});
 vm.runInContext(source('renderRackKeepingScroll'),c);c.renderRackKeepingScroll();
 assert.equal(renders,1);assert.equal(y,800);assert.equal(x,15);assert.equal(sheet.scrollTop,350);assert.equal(outer.scrollTop,350);
 assert.equal(panels['.rackLibraryGroups'].scrollTop,280);assert.equal(panels['.rackSettingsCard'].scrollTop,120);assert.equal(search.value,'node');assert.equal(sheet.style.minHeight,'');
 while(frames.length){y=0;frames.shift()();assert.equal(y,800)}
 for(const stale of ['page','group','rack','content']){
  c.activeSheetTab='controlNetwork';c.activeControlNetworkTab='racks';c.activeRackTabId='rack1';y=800;c.renderRackKeepingScroll();
  if(stale==='page')c.activeSheetTab='home';if(stale==='group')c.activeControlNetworkTab='control';if(stale==='rack')c.activeRackTabId='rack2';if(stale==='content')sheet.firstElementChild={};
  y=42;while(frames.length)frames.shift()();assert.equal(y,42);
 }
 c.render=()=>{throw Error('failed')};assert.throws(()=>c.renderRackKeepingScroll(),/failed/);assert.equal(sheet.style.minHeight,'');assert.equal(c.rackScrollRendering,false);
 for(const name of ['addRackLibraryDevice','addCustomRackDevice'])assert(source(name).includes('persist();renderRackKeepingScroll()'));
 assert(source('addRackAccessoryVariant').includes('addRackLibraryDevice('));
 console.log('PASS: rack additions retain page/panel scroll and search, with stale-navigation guards.');
}
// Approved rack layouts fit down only, with widths redistributed by panel/view state.
{
 const c=vm.createContext({});
 for(const name of ['liveResponsiveScaleValue','fitLiveResponsiveHost'])vm.runInContext(source(name),c);
 for(const available of [500,1000,1410,1800]){
  for(const natural of [1437,1431,1400,1788,1417,1406]){
   const target={scrollWidth:natural,offsetWidth:natural,scrollHeight:820,offsetHeight:820,style:{setProperty(){}}};
   const content={firstElementChild:target,style:{},scrollHeight:820};
   const host={clientWidth:available,dataset:{liveScaleKind:'rack',liveScaleFill:'false',liveScaleNatural:String(natural)},style:{},querySelector:()=>content};
   c.fitLiveResponsiveHost(host);
   assert.equal(Number(host.dataset.liveScale),Math.min(1,available/natural));
   assert.equal(host.style.height,Math.ceil(820*Math.min(1,available/natural))+'px');
   assert.equal(content.style.width,natural+'px');
  }
 }
 console.log('PASS: approved rack workspaces fit without enlargement and retain measured heights.');
}
{
 const c=vm.createContext({rackViewFaces:new Map(),rackViewZooms:new Map(),rackClosedPanels:new Map(),activeRackSettingsDeviceId:'',renderRackKeepingScroll(){},escapeAttr:String});
 for(const name of ['rackClosedPanelSet','rackPanelClosed','setRackPanelClosed','setRackView','rackViewFor','rackViewModesMarkup'])vm.runInContext(source(name),c);
 c.setRackPanelClosed('r','library',true);assert.equal(c.rackViewFaces.get('r'),'dual');assert(c.rackPanelClosed('r','library'));
 c.setRackView('r','rear');assert.equal(c.rackViewFor({id:'r'}),'rear');assert(c.rackPanelClosed('r','library'));
 c.setRackPanelClosed('r','settings',true);assert.equal(c.rackViewFaces.get('r'),'dual');
 c.setRackPanelClosed('r','library',false);assert.equal(c.rackViewFaces.get('r'),'dual');
 c.setRackPanelClosed('r','settings',false);assert.equal(c.rackViewFaces.get('r'),'front');
 c.setRackView('r','dual');assert.equal(c.rackViewFor({id:'r'}),'front');assert(c.rackViewModesMarkup({id:'r'}).includes('Dual View'));
 c.rackViewModesMarkup=()=>'';c.rackDisplayModesMarkup=()=>'';c.rackPanelRestoreMarkup=()=>'';c.rackDeviceLibraryMarkup=()=>'<aside>library</aside>';c.rackSettingsCardMarkup=()=>'<aside>settings</aside>';c.escapeHtml=String;
 c.rackCardMarkup=(rack,face)=>'<section>'+ (face||'single')+'</section>';
 vm.runInContext(source('rackWorkspaceMarkup'),c);
 let markup=c.rackWorkspaceMarkup({id:'r',name:'Rack',units:12});assert(markup.includes('<section>front</section><section>rear</section>'));assert(markup.includes('library'));assert(markup.includes('settings'));
 c.setRackPanelClosed('r','library',true);markup=c.rackWorkspaceMarkup({id:'r'});assert(!markup.includes('<aside>library'));assert(markup.includes('<section>rear'));
 c.setRackView('r','front');assert(c.rackWorkspaceMarkup({id:'r'}).includes('<section>single</section>'));
 for(const [selector,columns] of [['.rackWorkspace.dual','365px 520px 520px 365px'],['.rackWorkspace.dual.libraryClosed','520px 520px 365px'],['.rackWorkspace.dual.settingsClosed','365px 520px 520px'],['.rackWorkspace.dual.libraryClosed.settingsClosed','700px 700px']])assert(html.includes(selector+'{grid-template-columns:'+columns+'}'));
 console.log('PASS: rack panel transitions, explicit view selection, dual markup and approved column widths.');
}
// Device and rack selection must use the same scroll-preserving refresh as additions.
{
 let refreshes=0;
 const c=vm.createContext({activeRackSettingsRackId:'',activeRackSettingsDeviceId:'',suppressRackDeviceClickUntil:0,Date:{now:()=>100},renderRackKeepingScroll(){refreshes++}});
 for(const name of ['selectRackSettings','selectRackDeviceSettings','openRackDeviceFromCanvas'])vm.runInContext(source(name),c);
 c.openRackDeviceFromCanvas('rack','device');assert.equal(refreshes,1);assert.equal(c.activeRackSettingsRackId,'rack');assert.equal(c.activeRackSettingsDeviceId,'device');
 c.selectRackDeviceSettings('rack','rear-device');assert.equal(refreshes,2);assert.equal(c.activeRackSettingsDeviceId,'rear-device');
 c.selectRackSettings('rack');assert.equal(refreshes,3);assert.equal(c.activeRackSettingsDeviceId,'');
 c.suppressRackDeviceClickUntil=200;c.openRackDeviceFromCanvas('rack','device');assert.equal(refreshes,3);assert.equal(c.activeRackSettingsDeviceId,'');
 console.log('PASS: canvas/device-list and rack-settings selection retain scroll; post-drag click suppression remains intact.');
}
// All rack render callers pass the central guard before sheet geometry is cleared.
{
 const guard=source('render').split('scheduleProjectValidation();')[0];
 let protectedRenders=0,ordinaryRenders=0;
 const c=vm.createContext({activeSheetTab:'controlNetwork',activeControlNetworkTab:'racks',rackScrollRendering:false,fixturePatchScrollRendering:false,$:()=>({querySelector:()=>true}),renderRackKeepingScroll(){protectedRenders++},ordinary(){ordinaryRenders++}});
 vm.runInContext(guard+'ordinary()}',c);
 c.render();assert.equal(protectedRenders,1);assert.equal(ordinaryRenders,0);
 c.rackScrollRendering=true;c.render();assert.equal(ordinaryRenders,1);
 c.rackScrollRendering=false;c.activeControlNetworkTab='control';c.render();assert.equal(ordinaryRenders,2);
 c.activeSheetTab='home';c.render();assert.equal(ordinaryRenders,3);
 const renderSource=source('render');assert(renderSource.indexOf('renderRackKeepingScroll()')<renderSource.indexOf('resetResponsiveSheetLayout()'));
}
// Exercise device movement, deletion/cancellation, clearing, zoom and display actions.
{
 let refreshes=0,saves=0,valid=true,confirmed=true;
 const rack={id:'r',name:'Rack',devices:[{id:'d',startU:1,rackSide:'left'}]};
 const c=vm.createContext({app:{controlNetwork:{racks:[rack]}},activeRackSettingsRackId:'r',activeRackSettingsDeviceId:'d',rackDeviceDragState:{rackId:'r',deviceId:'d'},suppressRackDeviceClickUntil:0,rackViewZooms:new Map(),activeRackTabId:'r',render(){refreshes++},persist(){saves++},confirm:()=>confirmed,closeRackEditor(){},rackDragPlacementStart:()=>4,rackDeviceIsHalf:()=>false,rackDeviceFits:()=>({valid,messages:['Occupied']}),clearRackDropTarget(){},alert(){}});
 for(const name of ['dropRackDevice','removeRackDevice','clearRackDevices','setRackDisplayMode','setRackZoom','normaliseRackZoom','fitRackToScreen','setActiveRackTab','setRackShowOppositeSideDevices'])vm.runInContext(source(name),c);
 const event={preventDefault(){},stopPropagation(){},currentTarget:{}};
 c.dropRackDevice(event,'r');assert.equal(rack.devices[0].startU,4);assert.equal(saves,1);assert.equal(refreshes,1);
 valid=false;c.rackDeviceDragState={rackId:'r',deviceId:'d'};c.dropRackDevice(event,'r');assert.equal(saves,1);assert.equal(refreshes,2);
 confirmed=false;c.removeRackDevice('r','d');assert.equal(refreshes,2);assert.equal(rack.devices.length,1);
 confirmed=true;c.removeRackDevice('r','d');assert.equal(refreshes,3);assert.equal(saves,2);assert.equal(rack.devices.length,0);
 rack.devices.push({id:'e'});c.clearRackDevices('r');assert.equal(refreshes,4);assert.equal(saves,3);
 c.setRackDisplayMode('detailed');c.setRackZoom('r',.5);c.fitRackToScreen('r');c.setActiveRackTab('r');c.setRackShowOppositeSideDevices('r',true);assert.equal(refreshes,9);assert.equal(saves,5);
 for(const name of ['saveRack','saveRackSettingsCard','saveRackDeviceSettingsCard','saveRackPortConfiguration','removeRack'])assert(source(name).includes('render()'),name);
 assert(source('clearRackDeviceSelectionFromOutside').includes("scrollTo({left,top,behavior:'instant'})"));
 console.log('PASS: central rack scroll guard covers movement, deletion, clearing, settings and zoom; cancelled actions do not refresh or save.');
}
// Shared protection covers every live page; navigation, focus and newer renders cancel stale restores.
{
 const frames=[],node=parent=>({parentElement:parent,isConnected:true,scrollLeft:12,scrollTop:420,scrollTo(p){this.scrollLeft=p.left;this.scrollTop=p.top}});
 const outer=node(null),sheet=Object.assign(node(outer),{style:{minHeight:''},offsetHeight:1800,firstElementChild:{},dataset:{}}),pane=node(null);
 let x=17,y=900;
 const c=vm.createContext({Map,activeSheetTab:'home',activeProjectTab:'general',rackScrollRendering:false,fixturePatchScrollRendering:false,liveViewScrollRendering:false,liveViewScrollEpoch:0,$:()=>sheet,document:{activeElement:{},querySelectorAll:()=>[pane]},window:{get scrollX(){return x},get scrollY(){return y},scrollTo(p){x=p.left;y=p.top}},requestAnimationFrame:fn=>frames.push(fn),prepareLiveResponsiveTargets(){},fitLiveResponsiveLayouts(){y=0}});
 for(const name of ['liveViewScrollRoute','shouldPreserveLiveViewScroll','preserveLiveViewScroll','cancelLiveViewScrollRestoration'])vm.runInContext(source(name),c);
 const update=()=>{assert(c.liveViewScrollRendering);assert(!c.shouldPreserveLiveViewScroll());sheet.firstElementChild={};sheet.scrollTop=outer.scrollTop=pane.scrollTop=y=0};
 for(const route of ['home','fixturePatch','powerSheet','controlNetwork','deviceConfig','networkEquipment','ipAddresses','universeDetail','positions','projectSettings','looms','errors','distroLabels']){
  c.activeSheetTab=route;sheet.dataset.liveScrollRoute=c.liveViewScrollRoute();y=900;sheet.scrollTop=outer.scrollTop=pane.scrollTop=420;
  assert(c.shouldPreserveLiveViewScroll(),route);c.preserveLiveViewScroll(update);
  assert.equal(y,900);assert.equal(x,17);assert.equal(sheet.scrollTop,420);assert.equal(outer.scrollTop,420);assert.equal(pane.scrollTop,420);
  while(frames.length){y=0;frames.shift()();assert.equal(y,900)}
  assert.equal(sheet.style.minHeight,'');assert.equal(c.liveViewScrollRendering,false);
 }
 for(const stale of ['page','subpage','content','focus','newer','scroll']){
  c.activeSheetTab='projectSettings';c.activeProjectTab='file';y=900;c.preserveLiveViewScroll(update);
  if(stale==='page')c.activeSheetTab='home';if(stale==='subpage')c.activeProjectTab='logo';if(stale==='content')sheet.firstElementChild={};if(stale==='focus')c.document.activeElement={};if(stale==='newer')c.liveViewScrollEpoch++;if(stale==='scroll')c.cancelLiveViewScrollRestoration();
  y=23;while(frames.length)frames.shift()();assert.equal(y,23,stale);
 }
 sheet.dataset.liveScrollRoute='different';assert(!c.shouldPreserveLiveViewScroll());
 assert.throws(()=>c.preserveLiveViewScroll(()=>{throw Error('fail')}),/fail/);assert.equal(c.liveViewScrollRendering,false);assert.equal(sheet.style.minHeight,'');
 for(const name of ['refreshHomeIfActive','renderPowerSheetView','renderProjectSettingsView','renderGeneralSettings','renderExportSettings','renderFileInfo','renderProductionInfo','renderLogoInfo'])assert(source(name).includes('preserveLiveViewScroll'),name);
 for(const name of ['updateDeviceConfigFilter','updateFixturePatchSearch','updatePatchImportMatchFilter'])assert(source(name).includes('focus({preventScroll:true})'),name);
 assert(source('navigateFromAppFooter').includes('cancelLiveViewScrollRestoration();window.scrollTo({top:0'));
 assert(source('focusProjectErrorTarget').includes('cancelLiveViewScrollRestoration()'));
 assert(source('attachEvents').includes("['wheel','touchstart','pointerdown','keydown']"));
 assert(source('focusFixturePickerButton').includes('scrollIntoView'));
 console.log('PASS: all live page routes retain scroll; stale page/subpage/content/focus/frame restores are rejected; deliberate navigation remains.');
}
{
 const c=vm.createContext({activeSheetTab:'powerSheet',shouldPreserveLiveViewScroll(){throw Error('inactive Home must not restore scroll')}});
 vm.runInContext(source('refreshHomeIfActive'),c);c.refreshHomeIfActive();
}
for(const name of ['applicationTitlePlacement','fixtureNameMode','attachUniverseGridEvents'])vm.runInContext(source(name),c);
// The title remains centred in the available gap, even with unequal logos/sidebar widths.
for(const left of [0,60,200,350])for(const width of [100,300,1000]){
 const result=c.applicationTitlePlacement(left,width,1500,200);
 assert.equal(result.offset+result.width/2,width/2);
 assert(result.offset>=0&&result.offset+result.width<=width);
}
assert(!source('renderHomeView').includes('>Project Info</button>'));
assert(source('renderHomeView').includes("'Edit Home'"));
const display={power:'short',fanOut:'full',labels:'full',patch:'full'};
c.ensureProjectInfo=()=>({fixtureNameDisplay:display});
assert.equal(c.fixtureNameMode('fanOut'),'short');assert.equal(c.fixtureNameMode('labels'),'short');assert.equal(c.fixtureNameMode('patch'),'full');
display.power='full';display.fanOut='short';assert.equal(c.fixtureNameMode('fanOut'),'full');
assert(!source('powerSheetToolbarMarkup').includes("fixtureNameModeControl('fanOut')"));
assert(!html.includes('function powerSubTabsMarkup('));
assert(html.includes('.fanOutTable th,.fanOutTable td{border:1px solid #d4d4d4;'));
const callbacks={},cells=['a','a','a','b','b'].map(id=>({dataset:{universeFixture:id},highlight:false,classList:{toggle(name,on){assert.equal(name,'universeFootprintHover');this.cell.highlight=on}},closest(){return this}}));
cells.forEach(cell=>cell.classList.cell=cell);
const grid={addEventListener(name,fn){(callbacks[name]??=[]).push(fn)},querySelectorAll:()=>cells};
c.$=()=>null;c.attachUniverseGridEvents({querySelector:()=>grid});
callbacks.pointerover[0]({target:cells[1]});assert.deepEqual(cells.map(cell=>cell.highlight),[true,true,true,false,false]);
callbacks.pointerover[0]({target:cells[3]});assert.deepEqual(cells.map(cell=>cell.highlight),[false,false,false,true,true]);
callbacks.pointerleave[0]();assert(cells.every(cell=>!cell.highlight));
callbacks.focusin[0]({target:cells[0]});assert.deepEqual(cells.map(cell=>cell.highlight),[true,true,true,false,false]);
callbacks.focusout[0]({relatedTarget:null});assert(cells.every(cell=>!cell.highlight));
const universe=source('renderUniverseDetailView');
assert(!universe.includes('universeDetailToolbar'));assert(!universe.includes('fixturePatchSubTabsMarkup'));
assert(universe.includes('universeCountStat'));assert(universe.includes('moveSelectedUniverse()'));assert(universe.includes('moveActiveUniverse()'));
console.log('PASS: global Home centring, shared Fan Out name mode, and full-footprint hover/focus.');
// Each fixture group fills its sheet according to its own note content.
vm.runInContext(source('expandLivePatchColumns'),c);
const settings=[{fixed:45},{min:80,max:220},{min:90,max:280},{min:90,max:260},{min:90,max:300},{fixed:110}];
const keys=['fixId','fixture','mode','location','notes','colour1'];
const short=[45,100,110,150,90,110];c.expandLivePatchColumns(short,keys,settings,[45,100,110,150,65,110],1400,false);
assert.deepEqual(short,[45,311.25,311.25,311.25,311.25,110]);
const noted=[45,100,110,150,300,110];c.expandLivePatchColumns(noted,keys,settings,[45,100,110,150,700,110],1400,true);
assert.equal(noted[1],100);assert.equal(noted[2],110);assert.equal(noted[4],885);assert.equal(noted[3],150);
const other=[45,180,240,180,90,110];c.expandLivePatchColumns(other,keys,settings,[45,180,240,180,65,110],1400,true);
assert.equal(other[1],180);assert.equal(other[2],240);assert.equal(other[4],645);
const longType=[45,220,100,110,90,110];c.expandLivePatchColumns(longType,keys,settings,[45,420,100,110,65,110],1175,false);
assert.deepEqual(longType,[45,420,200,200,200,110]);
const long=[45,220,280,260,300,110];c.expandLivePatchColumns(long,keys,settings,[45,800,900,500,4000,110],1400,true);
assert.equal(long[1],220);assert.equal(long[2],280);assert.equal(long[4],485);assert.equal(long.reduce((a,b)=>a+b),1400);
const protectedId=[100,280,110];c.expandLivePatchColumns(protectedId,['fixId','mode','colour1'],[{min:45,max:220},settings[2],settings[5]],[100,280,110],350);
assert.deepEqual(protectedId,[100,140,110]);
const simple=[55,65];c.expandLivePatchColumns(simple,['fixId','universe'],[{min:45,max:220},{min:45,max:220}],simple.slice(),600);
assert.equal(simple.reduce((a,b)=>a+b),600);
const withoutNotes=[45,100,110,150,110];
c.expandLivePatchColumns(withoutNotes,keys.filter(k=>k!=='notes'),settings.filter((_,i)=>i!==4),withoutNotes.slice(),1055);
assert.deepEqual(withoutNotes,[45,300,300,300,110]);
const differing=[100,100,250];c.expandLivePatchColumns(differing,['fixture','mode','location'],settings.slice(1,4),differing.slice(),550);
assert.deepEqual(differing,[150,150,250]);
const narrow=[45,220,280,260,90,110];c.expandLivePatchColumns(narrow,keys,settings,[45,220,280,260,90,110],700);
assert(Math.abs(narrow.reduce((a,b)=>a+b)-700)<.001);assert.equal(narrow[0],45);assert.equal(narrow[5],110);
assert(source('applyPatchTableColumnWidths').includes("!table.closest('.exportPage,.pdfPageStage')"));
assert(source('scheduleResponsiveSheetLayout').includes('applyPatchTableColumnWidths'));
const payloadContext=vm.createContext({VERSION:'54',app:{labels:[],socaNames:[],socaMeta:[],distros:[],looms:[],fixturePatch:[],patchSheets:[],gdtfFiles:{},gdtfMatches:{},controlNetwork:{},collapsed:{soca:[],previews:[],distros:[]}},activePatchSheetId:'master',fixturePatchViewOptions:{columns:{mode:false},universeAddress:{enabled:true,separator:' . '}},syncPositionsFromPatch(){},normaliseGdtfFiles:x=>x,normaliseLooms:x=>x,ensureProjectInfo:()=>({}),normalisePatchSheets:x=>x,normaliseGdtfMatches:x=>x,normaliseControlNetwork:x=>x,normalisePatchViewOptions:x=>x});
vm.runInContext(source('appPayload'),payloadContext);
const payload=JSON.parse(JSON.stringify(payloadContext.appPayload()));assert.equal(payload.fixturePatchViewOptions.columns.mode,false);assert.equal(payload.fixturePatchViewOptions.universeAddress.separator,' . ');
assert(source('loadProjectPayload').includes('normalisePatchViewOptions(data?.fixturePatchViewOptions||source.fixturePatchViewOptions)'));
vm.runInContext(source('validPatchSeparator'),c);vm.runInContext(source('normalisePatchUniverseAddress'),c);
assert.equal(c.normalisePatchUniverseAddress().separator,' . ');assert.equal(c.normalisePatchUniverseAddress({separator:' / '}).separator,' / ');
assert(!source('renderPatchColumnsModal').includes('patchUniverseAddressControls()'));assert(source('patchControlsMarkup').includes('patchUniverseAddressControls()'));
assert(source('patchUniverseAddressControls').includes('aria-pressed'));
// Custom production fields preserve identifiers across renaming, saving and visibility changes.
let saves=0,refreshes=0,productionRenders=0,answer='Stage Manager';
const project={production:{},productionVisible:{},productionContacts:{},customProductionFields:[]};
const prod=vm.createContext({document:{querySelector:()=>({focus(){}})},ensureProjectInfo:()=>project,productionFieldDefs:[],formatDisplayDate:value=>value||'',prompt:()=>answer,loomId:()=> 'production_stable',persist(){saves++},renderProductionInfo(){productionRenders++},refreshHomeIfActive(){refreshes++},renderExportSettings(){},refreshOpenPdfPreview(){},escapeHtml:String});
for(const name of ['normaliseCustomProductionFields','allProductionFieldDefs','refreshProductionLinkedViews','addCustomProductionField','renameCustomProductionField','productionHeroItem','productionContactHeroMarkup','updateProjectProductionVisibility','pdfLinkedFieldDefinitions','pdfLinkedTemplateValues','pdfProductionContactFields'])vm.runInContext(source(name),prod);
prod.addCustomProductionField();assert.equal(saves,1);assert.equal(project.customProductionFields[0].id,'production_stable');assert.equal(project.productionVisible.production_stable,true);
project.production.production_stable='Alice';prod.renameCustomProductionField({dataset:{productionName:'production_stable'},value:'Stage Lead'});assert.equal(productionRenders,2);assert.equal(project.customProductionFields[0].id,'production_stable');assert.equal(prod.pdfLinkedTemplateValues()['production.production_stable'],'Alice');
assert(prod.productionHeroItem('production_stable','Stage Lead').includes('Alice'));
prod.updateProjectProductionVisibility({dataset:{projectProductionVisible:'production_stable'},getAttribute:()=> 'true',setAttribute(){}});assert.equal(prod.productionHeroItem('production_stable','Stage Lead'),'');assert.equal(project.production.production_stable,'Alice');
const restored=JSON.parse(JSON.stringify(project));assert.equal(prod.normaliseCustomProductionFields(restored.customProductionFields)[0].id,'production_stable');
assert.equal(project.customProductionFields.length,1);assert(!source('addCustomProductionField').includes('prompt('));
assert(source('normaliseProjectInfo').includes('normaliseCustomProductionFields(info.customProductionFields)'));
const exportsMarkup=source('renderExportSettings');assert(exportsMarkup.indexOf('projectSettingsPdfPreview')<exportsMarkup.indexOf('<summary>Remaining-page Header'));
assert(!exportsMarkup.includes('Remaining-page headers use the Footer font'));
assert(!exportsMarkup.slice(exportsMarkup.indexOf('<summary>Footer')).includes('Field not listed?'));
assert(source('settingsFirstHeaderPreview').includes('appendExportLogo(sample,0,ensureProjectInfo().exportLogos)'));assert(source('settingsFirstHeaderPreview').includes('applyPdfProjectSettings(sample,true)'));assert(!source('settingsFirstHeaderPreview').includes('pdfPageFooterMarkup'));
assert(html.includes('#projectSettingsPdfPreview{width:100%;max-width:100%}'));
console.log('PASS: patch persistence/width priorities, merge defaults, custom production identity/visibility and shared header-only previews.');

const samples=[{parentElement:{clientWidth:130,style:{}},scrollHeight:120,style:{}},{parentElement:{clientWidth:600,style:{}},scrollHeight:180,style:{}}];
const preview=vm.createContext({document:{querySelectorAll:()=>samples}});vm.runInContext(source('fitProjectSettingsHeaderSamples'),preview);preview.fitProjectSettingsHeaderSamples();samples.forEach(sample=>{assert.equal(sample.style.transform,'none');assert.equal(sample.style.width,'100%');assert.equal(sample.parentElement.style.height,'auto')});

// Logo replacement/removal refreshes both settings and open export previews.
(async()=>{
 let persisted=0,settings=0,exports=0,logos=0;
 const project={logo:{},secondaryLogo:{},exportLogos:{},logoVisibility:{secondary:true}};
 const context=vm.createContext({ensureProjectInfo:()=>project,activeSheetTab:'projectSettings',persist(){persisted++},renderLogoInfo(){logos++},renderExportSettings(){settings++},refreshOpenPdfPreview(){exports++},updateTourLogoSlot(){},updateProjectHeaderLogos(){},refreshHomeIfActive(){},compactUploadedLogo:async file=>({name:file.name,dataUrl:'data:image/png;base64,new'}),alert(message){throw Error(message)},console});
 for(const name of ['handleTourLogoUpload','removeTourLogo','handleSecondaryLogoUpload','removeSecondaryLogo'])vm.runInContext(source(name),context);
 await context.handleTourLogoUpload({target:{files:[{name:'tour.png',type:'image/png'}]}});
 assert.equal(project.logo.name,'tour.png');assert.equal(settings,1);assert.equal(exports,1);
 context.removeTourLogo();assert.equal(project.logo.dataUrl,'');assert.equal(settings,2);assert.equal(exports,2);
 await context.handleSecondaryLogoUpload({target:{files:[{name:'personal.png',type:'image/png'}]}});
 assert.equal(project.secondaryLogo.name,'personal.png');assert.equal(settings,3);assert.equal(exports,3);
 context.removeSecondaryLogo();assert.equal(project.secondaryLogo.dataUrl,'');assert.equal(project.logoVisibility.secondary,false);
 assert.equal(settings,4);assert.equal(exports,4);assert.equal(logos,4);assert.equal(persisted,4);
 console.log('PASS: logo upload/removal refreshes settings and open export previews.');
})().catch(error=>{console.error(error);process.exitCode=1});
assert(source('renderProductionInfo').includes('onchange="renameCustomProductionField(this)"'));

// Settings icons must all be distinct, including actual SVG artwork.
const sidebar=require('../js/app-sidebar.js'),sections=['Project Settings','Project Info','Production Contacts','Lighting Vendor','Logos','Exports'];
assert.equal(new Set(sections.map(label=>sidebar.subPageIcon('home',label))).size,6);
assert.equal(new Set(sections.map(label=>sidebar.iconMarkup(sidebar.subPageIcon('home',label)))).size,6);
assert(source('projectCustomFieldsMarkup').includes('Custom fields for Project Information'));
assert(!source('patchUniverseAddressControls').includes('<input'));
assert(!source('patchUniverseAddressControls').includes('Example:'));
assert(source('renderProductionInfo').includes('Job Title'));assert(source('renderProductionInfo').includes('Add New Contact'));
// Reorder standard and custom contacts together without changing identities or values.
const orderProject={production:{a:'Alice',b:'Bob',production_c:'Chris'},productionOrder:[]};let orderSaves=0;
const order=vm.createContext({ensureProjectInfo:()=>orderProject,allProductionFieldDefs:()=>[['a','Manager'],['b','Designer'],['production_c','Stage Lead'],['lightingVendor','Vendor']],refreshProductionLinkedViews(){orderSaves++},renderProductionOrderPane(){}});
for(const name of ['orderedProductionFields','moveProductionContact'])vm.runInContext(source(name),order);
order.moveProductionContact('production_c','a');assert.deepEqual(Array.from(orderProject.productionOrder),['production_c','a','b']);
order.moveProductionContact('production_c',1);assert.deepEqual(Array.from(orderProject.productionOrder),['a','production_c','b']);
order.moveProductionContact('a',-1);assert.equal(orderSaves,2);assert.equal(orderProject.production.production_c,'Chris');
orderProject.productionOrder=JSON.parse(JSON.stringify(orderProject.productionOrder));assert.deepEqual(Array.from(order.orderedProductionFields(),item=>item[0]),['a','production_c','b']);
assert(source('normaliseProjectInfo').includes('base.productionOrder='));
vm.runInContext(source('universeViewerCellMarkup'),c);c.escapeHtml=String;c.escapeAttr=String;
const footprint=c.universeViewerCellMarkup(1,new Map([[1,{id:'fixture',fixId:1,fixture:'Spot',mode:'Extended',location:'Truss',address:1,channels:10}]]),1);
assert(footprint.includes('Spot · Extended · Truss'));
console.log('PASS: V54.1 distinct settings icons, inline contacts, saved reordering, merge-only control and universe details.');

// Custom-contact deletion is confirmed, scoped and saved once.
let allowDelete=false,deletionSaves=0;
const deletionProject={customProductionFields:[{id:'production_a',name:'Stage'},{id:'production_b',name:'Rigging'}],production:{production_a:'Alice',production_b:'Bob'},productionVisible:{production_a:true,production_b:false},productionContacts:{production_a:[{id:'email_a'}],production_b:[{id:'phone_b'}]},productionOrder:['production_b','production_a']};
const deletion=vm.createContext({ensureProjectInfo:()=>deletionProject,confirm:()=>allowDelete,refreshProductionLinkedViews(){deletionSaves++},renderProductionOrderPane(){}});vm.runInContext(source('removeCustomProductionField'),deletion);
const beforeDeletion=JSON.stringify(deletionProject);deletion.removeCustomProductionField('production_a');assert.equal(JSON.stringify(deletionProject),beforeDeletion);assert.equal(deletionSaves,0);
allowDelete=true;deletion.removeCustomProductionField('production_a');assert.equal(deletionSaves,1);assert.equal(deletionProject.production.production_b,'Bob');assert.equal(deletionProject.productionVisible.production_b,false);assert.equal(deletionProject.productionContacts.production_b[0].id,'phone_b');assert.deepEqual(deletionProject.productionOrder,['production_b']);assert(!('production_a' in deletionProject.production));deletion.removeCustomProductionField('production_a');assert.equal(deletionSaves,1);
assert(source('renderProductionInfo').includes('custom&&!String(label).trim()'));
assert(!source('renderSheetTabMenus').includes('projectSettingsDisclosure'));
assert(!source('renderSheetTabMenus').includes('projectSettingsNavExpanded'));
assert(html.includes('.pdfUnifiedHeader{align-items:center}'));
console.log('PASS: V54.2 contact deletion/cancellation, completed titles, centred logos and flat settings navigation.');
// Render the two ordinary Home destinations without a nested Settings group.
function navNode(){return {children:[],dataset:{},attrs:{},classList:{contains:()=>true,add(){}},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]},addEventListener(){},querySelector(){return null},appendChild(node){if(node.parentElement){const siblings=node.parentElement.children;siblings.splice(siblings.indexOf(node),1)}this.children.push(node);node.parentElement=this;return node},append(...nodes){nodes.forEach(node=>this.appendChild(node))},get firstElementChild(){return this.children[0]},get nextSibling(){const siblings=this.parentElement?.children||[];return siblings[siblings.indexOf(this)+1]}}}
const navHost=navNode(),navButton=navNode();navButton.dataset.sheetTab='home';navHost.appendChild(navButton);
const navContext=vm.createContext({document:{querySelectorAll:()=>[navButton],createElement:navNode},activeSheetTab:'home',closeSheetSubMenus(){},sheetSubMenuRoutes:()=>['Project Settings'].map((label,i)=>({label,active:i===0,run(){}})).concat({label:'Position Summary',standalone:true,run(){}})});
vm.runInContext(source('renderSheetTabMenus'),navContext);navContext.renderSheetTabMenus();
const navMenu=navHost.children[1];
assert.equal(navMenu.children.length,2);
assert.deepEqual(navMenu.children.map(node=>node.textContent),['Project Settings','Position Summary']);
assert(navMenu.children.every(node=>node.parentElement===navMenu&&node.children.length===0));
assert.equal(navMenu.children[0].attrs['aria-current'],'page');
// Owner controls move together without changing their saved identities or handlers.
{
 let saves=0,previews=0;
 const project={file:{projectName:'Test',projectOwner:'Alex',email:'alex@example.test',phoneNumber:'123',includeOwnerDetailsInPdfFooters:true},projectSettings:{typography:{bodyFont:'Arial'},units:{weight:'kg',measurement:'metric'},power:{voltage:230}}};
 const controls=['projectOwner','email','phoneNumber','includeOwnerDetailsInPdfFooters'].map(key=>({dataset:{projectFile:key},type:key==='includeOwnerDetailsInPdfFooters'?'checkbox':'text',value:project.file[key],checked:project.file[key],listeners:{},addEventListener(event,handler){this.listeners[event]=handler}}));
 const general={innerHTML:'',querySelectorAll:()=>[]},file={innerHTML:'',querySelectorAll:()=>controls};
 const ui=vm.createContext({shouldPreserveLiveViewScroll:()=>false,ensureProjectInfo:()=>project,$:id=>id==='projectFileTab'?file:id==='projectGeneralTab'?general:null,escapeHtml:String,escapeAttr:String,projectJobControls:()=>'',projectCustomFieldsMarkup:()=>'',projectSettingsFontOptions:()=>'',styleFontSelects(){},persist:()=>saves++,refreshHomeIfActive(){},renderProjectSettingsPdfPreview(){},refreshOpenPdfPreview:()=>previews++});
 for(const name of ['renderFileInfo','renderGeneralSettings','updateProjectFileField'])vm.runInContext(source(name),ui);
 ui.renderFileInfo();ui.renderGeneralSettings();
 assert(!general.innerHTML.includes('data-project-file='));
 for(const control of controls)assert.equal(file.innerHTML.split('data-project-file="'+control.dataset.projectFile+'"').length-1,1);
 assert(file.innerHTML.includes('value="Alex"'));assert(file.innerHTML.includes('type="checkbox" checked'));
 for(const control of controls){if(control.type==='checkbox'){control.checked=false;control.listeners.change()}else{control.value='Updated '+control.dataset.projectFile;control.listeners.input()}}
 assert.equal(saves,4);assert.equal(previews,4);assert.equal(project.file.projectOwner,'Updated projectOwner');assert.equal(project.file.email,'Updated email');assert.equal(project.file.phoneNumber,'Updated phoneNumber');assert.equal(project.file.includeOwnerDetailsInPdfFooters,false);
 ui.renderFileInfo();assert(file.innerHTML.includes('value="Updated projectOwner"'));assert(!file.innerHTML.includes('type="checkbox" checked'));
 console.log('PASS: Project Info renders Owner/contact/footer controls once and preserves save and preview updates.');
}
// Home personnel consume the same saved order as Production Contacts.
{
 let saves=0,refreshes=0;
 let project={file:{version:'2',versionDate:'2026-11-20'},revisions:[{version:'1',date:'2026-11-19',notes:[{id:'old',text:'Historical note'}],log:[]},{version:'2',date:'2026-11-20',notes:[{id:'current',text:'Keep current note'}],log:[{id:'log',text:'Keep current log'}]}]};
 const history=JSON.stringify(project.revisions[0]),notes=JSON.stringify(project.revisions[1].notes),log=JSON.stringify(project.revisions[1].log),host={innerHTML:''};
 const ui=vm.createContext({ensureProjectInfo:()=>project,todayISO:()=> '2026-11-22',$:id=>id==='projectRevisionsTab'?host:null,escapeHtml:String,formatDisplayDate:String,revisionSelectionActionsMarkup:()=>'',revisionNotesGroupedMarkup:notes=>notes.map(note=>note.text).join(';'),persist:()=>saves++,refreshHomeIfActive:()=>refreshes++,renderProjectSettingsPdfPreview(){},refreshOpenPdfPreview(){}});
 for(const name of ['updateProjectFileField','ensureWorkingRevision','renderRevisions'])vm.runInContext(source(name),ui);
 const edit=value=>ui.updateProjectFileField({dataset:{projectFile:'version'},type:'text',value});
 for(const value of ['3','3.','3.5']){edit(value);assert.equal(project.file.version,value);assert.equal(project.revisions.at(-1).version,value);assert(host.innerHTML.includes('Version '+value+' •'));assert.equal(project.revisions.length,2)}
 assert.equal(JSON.stringify(project.revisions[0]),history);assert.equal(JSON.stringify(project.revisions[1].notes),notes);assert.equal(JSON.stringify(project.revisions[1].log),log);assert.equal(project.revisions[1].date,'2026-11-20');
 assert.equal(saves,3);assert.equal(refreshes,3);
 project=JSON.parse(JSON.stringify(project));ui.renderRevisions();assert(host.innerHTML.includes('Version 3.5 •'));
 edit('');assert.equal(project.file.version,'');assert.equal(project.revisions.at(-1).version,'');assert.equal(project.revisions.length,2);
 project={file:{version:'',versionDate:''},revisions:[]};edit('');assert.equal(project.revisions.length,0);
 edit('A');assert.equal(project.revisions.length,1);assert.equal(project.revisions[0].version,'A');assert.equal(project.revisions[0].date,'2026-11-22');edit('A.1');assert.equal(project.revisions.length,1);assert.equal(project.revisions[0].version,'A.1');
 console.log('PASS: Project Info version edits rename the working revision, preserve history/notes/log/date, round-trip and create only one initial revision.');
}
const homeProject={production:{tourManager:'Alice',lightingDesigner:'Bob',production_stage:'Chris',lightingVendor:'Vendor'},productionVisible:{tourManager:true,lightingDesigner:true,production_stage:true,lightingVendor:true},productionContacts:{production_stage:[{id:'child',type:'email',value:'chris@example.test',visible:true}]},customProductionFields:[{id:'production_stage',name:'Stage Manager'}],productionOrder:['production_stage','lightingDesigner','tourManager']};
const homeOrder=vm.createContext({ensureProjectInfo:()=>homeProject,productionFieldDefs:[['tourManager','Tour Manager'],['lightingDesigner','Lighting Designer'],['lightingVendor','Lighting Vendor']],escapeHtml:String});
for(const name of ['allProductionFieldDefs','orderedProductionFields','productionContactHeroMarkup','productionHeroItem','productionHeroLine','productionHeroMarkup'])vm.runInContext(source(name),homeOrder);
function assertHomeOrder(names){const output=homeOrder.productionHeroMarkup();let last=-1;for(const name of names){const at=output.indexOf(name);assert(at>last,`${name} must follow the saved order`);last=at}return output}
assertHomeOrder(['Chris','chris@example.test','Bob','Alice','Vendor']);
homeProject.productionVisible.lightingDesigner=false;assert(!assertHomeOrder(['Chris','Alice','Vendor']).includes('Bob'));
homeProject.productionOrder=['tourManager','production_stage','lightingDesigner'];assertHomeOrder(['Alice','Chris','Vendor']);
homeProject.productionOrder=JSON.parse(JSON.stringify(homeProject.productionOrder));assertHomeOrder(['Alice','Chris','Vendor']);
homeProject.productionOrder=[];homeProject.productionVisible.lightingDesigner=true;assertHomeOrder(['Alice','Bob','Chris','Vendor']);
console.log('PASS: Home follows saved/default contact order, respects visibility and keeps child details with their contact.');
// Device Config reserves the rendered space for all four octets, even at narrow widths.
{
 const c=vm.createContext({getComputedStyle:n=>n.style||{}});
 for(const name of ['deviceConfigColumnLimits','calculateDeviceConfigWidths','deviceConfigSegmentedWidth'])vm.runInContext(source(name),c);
 const inputs=['255','255','255','255'].map(value=>({value,style:{paddingLeft:'1px',paddingRight:'1px',borderLeftWidth:'0px',borderRightWidth:'0px'}}));
 const segmented={style:{columnGap:'1px'},querySelectorAll:()=>inputs};
 const cell={style:{paddingLeft:'5px',paddingRight:'5px',borderLeftWidth:'1px',borderRightWidth:'1px'},querySelector:()=>segmented};
 const measure=text=>text.length*8;
 assert.equal(c.deviceConfigSegmentedWidth(cell,measure),148);
 inputs.forEach(input=>input.value='');assert.equal(c.deviceConfigSegmentedWidth(cell,measure),148);
 inputs[0].value='888';assert.equal(c.deviceConfigSegmentedWidth(cell,text=>text==='888'?30:measure(text)),172);
 assert.equal(c.deviceConfigSegmentedWidth({querySelector:()=>null},measure),0);
 const keys=['status','name','ip','subnet','delete'];
 for(const available of [250,500,1410]){
  const widths=c.calculateDeviceConfigWidths([20,130,148,172,34],available,false,[],false,keys);
  assert.equal(widths[0],20);assert.equal(widths[4],34);assert(widths[2]>=148);assert(widths[3]>=172);
  if(available===1410)assert(Math.abs(widths.reduce((a,b)=>a+b,0)-available)<.001);
 }
 const hidden=c.calculateDeviceConfigWidths([20,130,148,172,34],250,false,[false,false,true,false,false],true,keys);assert.equal(hidden[2],0);assert(hidden[3]>=172);
 assert.equal(c.deviceConfigColumnLimits(5,true,false,'ip').max,110);
 assert(source('measureDeviceConfigTable').includes("table.dataset.tableView==='deviceConfig'?deviceConfigSegmentedWidth"));
 assert(html.includes('.deviceConfigView .deviceConfigTable .ipSegmentedField{display:grid;width:100%'));
 assert(html.includes('.deviceConfigView .deviceConfigTable .ipSegmentedField input{width:100%!important;min-width:0;box-sizing:border-box}'));
 console.log('PASS: Device Config octet sizing retains readable IP/Subnet widths, fixed action columns and independent Control behaviour.');
}
// Shared device catalogue shape must still load as NPUs, with usable Network table ports.
{
 const raw=JSON.parse(fs.readFileSync(path.join(__dirname,'../json/grandMA_NPU.json'),'utf8'));
 const pathway=JSON.parse(fs.readFileSync(path.join(__dirname,'../json/rack_devices/pathway.json'),'utf8'));
 assert.equal(raw.schemaVersion,pathway.schemaVersion);assert.equal(raw.devices.length,4);assert(!Object.hasOwn(raw,'npus'));
 const c=vm.createContext({});
 for(const name of ['normaliseAssetPath','normaliseRackU','normaliseUniverseLimits','normaliseControlSoftwareModes','normaliseReferencePortDirections','referencePortDirectionText','networkPortDetailText','networkReferencePortDetails','normaliseNetworkPower','normaliseNetworkDimensions','normaliseNpuReference','referencePortIsNetwork','connectorDefaultDirection','referencePortPhysicalLabel','deviceConfigPortDefinitions'])vm.runInContext(source(name),c);
 const normalized=c.normaliseNpuReference(raw).npus;
 assert.deepEqual(Array.from(normalized,n=>n.id),['ma-npu-m','ma-npu-l','ma-npu-xl','ma-npu']);
 for(const [index,ref] of normalized.entries()){
  const original=raw.devices[index];
  assert.deepEqual(JSON.parse(JSON.stringify(ref.dimensionsMm)),original.dimensionsMm);
  assert.equal(ref.weightKg,original.weightKg);assert.equal(ref.U,original.rack.heightU);
  assert.deepEqual(Array.from(ref.softwareModes,m=>m.parameterCount),index===0?[4096,4096]:index===1?[4096,8192]:index===2?[4096,16384]:[4096]);
  original.ports.forEach(port=>{assert.equal(typeof port.direction,'string');assert(!Object.hasOwn(port,'directions'))});
  const ports=c.deviceConfigPortDefinitions({source:'npu'},{},ref);
  const dmx=ports.filter(p=>p.category==='dmx'),network=ports.filter(p=>p.category==='network');
  assert.equal(dmx.length,8);assert.equal(network.length,index===3?1:2);
  assert(dmx.every(p=>p.direction==='output'&&!p.directionLocked));
  assert(network.every(p=>p.direction==='network'&&p.directionLocked));
  assert(ports.every(p=>p.facing==='rear'));assert.equal(new Set(ports.map(p=>p.id)).size,ports.length);
  assert(!ports.some(p=>/USB/.test(p.type)));
 }
 for(const key of ['npus','processingUnits']){
  const legacy=c.normaliseNpuReference({manufacturer:raw.manufacturer,[key]:raw.devices}).npus;
  assert.equal(JSON.stringify(legacy),JSON.stringify(normalized));
 }
 console.log('PASS: shared NPU catalogue, legacy loaders, preserved capacities and Network table DMX/Ethernet ports.');
}
// NPU software follows its unique matching Master, without mutating project data.
{
 const master={id:'master',consoleId:'ma',role:'master',softwareMode:'Mode 3',softwareVersionMode3:'2.5.1.1',softwareVersionMode2:'3.9.63.11'};
 const npu={npuId:'pu',softwareMode:'Mode 3'};
 const c=vm.createContext({app:{controlNetwork:{consoles:[master]}},consoleReference:{consoles:[{id:'ma',manufacturer:'MA Lighting'}]},npuReference:{npus:[{id:'pu',manufacturer:'MA Lighting'}]}});
 for(const name of ['consoleManufacturerKey','npuRefForItem','consoleRefForItem','storedConsoleVersion','consoleVersionValue','consoleVersionForMode','npuMasterConsole','controlDeviceSoftwareVersionText'])vm.runInContext(source(name),c);
 const snapshot=JSON.stringify(c.app);assert.equal(c.controlDeviceSoftwareVersionText(npu,'npu'),'2.5.1.1');assert.equal(JSON.stringify(c.app),snapshot);assert.deepEqual(npu,{npuId:'pu',softwareMode:'Mode 3'});
 master.softwareVersionMode3='2.5.1.2';assert.equal(c.controlDeviceSoftwareVersionText(npu,'npu'),'2.5.1.2');
 master.softwareVersionCustom='Custom 2.5';assert.equal(c.controlDeviceSoftwareVersionText(npu,'npu'),'Custom 2.5');master.softwareVersionCustom='';
 master.softwareMode='Mode 2';assert.equal(c.controlDeviceSoftwareVersionText(npu,'npu'),'');
 npu.softwareMode='Mode 2';assert.equal(c.controlDeviceSoftwareVersionText(npu,'npu'),'3.9.63.11');
 master.role='backup';assert.equal(c.controlDeviceSoftwareVersionText(npu,'npu'),'');master.role='master';
 c.app.controlNetwork.consoles.push({...master,id:'duplicate'});assert.equal(c.controlDeviceSoftwareVersionText(npu,'npu'),'');c.app.controlNetwork.consoles.pop();
 c.consoleReference.consoles[0].manufacturer='Avolites';assert.equal(c.controlDeviceSoftwareVersionText(npu,'npu'),'');c.consoleReference.consoles[0].manufacturer='MA-Lighting';
 assert.equal(c.controlDeviceSoftwareVersionText(npu,'npu'),'3.9.63.11');
 c.app=JSON.parse(JSON.stringify(c.app));assert.equal(c.controlDeviceSoftwareVersionText(npu,'npu'),'3.9.63.11');
 c.app.controlNetwork.consoles=[];assert.equal(c.controlDeviceSoftwareVersionText(npu,'npu'),'');
 assert(source('controlTableParentExtraCells').includes("controlDeviceSoftwareVersionText(item,'npu')||'—'"));
 for(const name of ['npuCardMarkup','rackNpuSettingsMarkup'])assert(source(name).includes("controlDeviceSoftwareVersionText(item,'npu')"));
 for(const name of ['deviceConfigSortValue','controlTableSortValue'])assert(source(name).includes('controlDeviceSoftwareVersionText(item,device.source)'));
 console.log('PASS: NPU Master-derived versions, edits, custom/Mode 2 values, missing/ambiguous Masters and save/load without mutation.');
}

// V55.18 Rack header: restore controls left, compact paired modes right.
assert(!html.includes('rackInventorySummary'));
assert(source('rackWorkspaceMarkup').includes('<div class="rackWorkspaceHeaderRestore">${rackPanelRestoreMarkup(rack)}</div><div class="rackWorkspaceHeaderInfo">'));
assert(source('rackWorkspaceMarkup').includes('${rackViewModesMarkup(rack)}${rackDisplayModesMarkup()}</div></div>'));
assert.equal((source('rackWorkspaceMarkup').match(/rackPanelRestoreMarkup\(rack\)/g)||[]).length,1);
assert(html.includes('.rackWorkspaceHeader .rackModeButtonRow{flex-wrap:nowrap;scale:.85;transform-origin:right center}'));
assert(html.includes('.rackModeButtonRow>.rackViewModes{border-right:2px solid #9b9b9b;padding-right:10px;margin-right:4px}'));
console.log('PASS: Rack header paired controls, divider, 0.85 scale, left restores and removed inventory summary.');

{
 const rack={location:'Rack Only'},shared={location:'Stage'},rows=[{name:'Rack Only'},{name:'Stage'},{name:'Manual'}];
 const c=vm.createContext({app:{controlNetwork:{racks:[rack,shared]}},syncPositionsFromPatch(){},positionKey:v=>String(v||'').toLowerCase(),positionLocationItems:()=>[rack,shared,{location:'Stage'}],positionRowsForSort:()=>rows});
 vm.runInContext(source('positionSummaryRows'),c);
 assert.deepEqual(Array.from(c.positionSummaryRows(),p=>p.name),['Stage','Manual']);assert.equal(rows.length,3);
}
{
 let refreshes=0;const zooms=new Map(),c=vm.createContext({rackPopoutZooms:zooms,rackPopoutWindow:()=>({document:{querySelector:()=>({style:{getPropertyValue:()=>'.5'}})}}),normaliseRackZoom:n=>Math.max(.1,Math.min(2,n)),syncRackPopoutWindow:()=>refreshes++});
 vm.runInContext(source('adjustRackPopoutZoom'),c);c.adjustRackPopoutZoom('r','.05');assert.equal(zooms.get('r'),.55);c.adjustRackPopoutZoom('r','fit');assert(!zooms.has('r'));assert.equal(refreshes,2);
 assert(source('syncRackPopoutWindow').includes('rackPopoutZoomControlsMarkup()'));
 assert(source('syncRackPopoutWindow').includes("button.dataset.rackPopoutZoom"));
 assert(html.includes('.rackPanelRestoreButtons{scale:.85;transform-origin:left center;'));
}
console.log('PASS: scaled restore controls, rack-only summary exclusion and independent pop-out zoom controls.');

{
 const racks=[{name:'Floor Data Rack',location:'SR Dimmers'},{name:'FOH Rack',location:'FOH'}],rows=['Floor Data Rack - SR Dimmers','FOH Rack - FOH','FOH','SR Dimmers','Truss 1 SR'].map(name=>({name}));
 const c=vm.createContext({app:{controlNetwork:{racks}},syncPositionsFromPatch(){},positionKey:v=>String(v||'').trim().toLowerCase(),positionLocationItems:()=>[...racks,{location:'FOH'},{location:'SR Dimmers'},{location:'FOH Rack - FOH'}],positionRowsForSort:()=>rows});
 vm.runInContext(source('positionSummaryRows'),c);
 assert.deepEqual(Array.from(c.positionSummaryRows(),p=>p.name),['FOH','SR Dimmers','Truss 1 SR']);assert.equal(rows.length,5,'Saved positions remain intact');
 assert(source('positionSummaryMarkup').includes('positionSummaryRows()'));
 assert(source('renderPositionSummaryPreview').includes('positionSummaryRows()'));
}
console.log('PASS: screenshot rack labels excluded from shared Home/PDF rows while real positions remain.');
