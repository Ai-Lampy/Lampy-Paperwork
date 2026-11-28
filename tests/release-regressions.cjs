const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path'),zlib=require('zlib');
// Documentation follows the current major release, including during point releases.
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const documentationMajor=html.match(/const VERSION='([^']+)'/)[1].split('.')[0];
require('./release-documentation.cjs');
require('./global-interface.cjs');
const LampyCore=require('../js/project-core.js'),LampyArchive=require('../js/archive.js');
assert(html.includes('<title>Lampy Paperwork V62.2</title>'));
assert(html.includes("const VERSION='62.2';"));
const v472WidthLimits={colour:[30,40],socapex:[75,180],way:[20,30],fixId:[50,80],fixType:[60,190],position:[85,180],watts:[40,45],amps:[66,75]};
const v475WidthCurrent={colour:30,socapex:112,way:26,fixId:59,fixType:117,position:115,watts:45,amps:72};
const v472WidthSource=html.slice(html.indexOf('const POWER_COLUMN_WIDTH_DEFAULTS='),html.indexOf('let powerColumnWidthSettings=',html.indexOf('const POWER_COLUMN_WIDTH_DEFAULTS=')));
for(const [key,[min,max]] of Object.entries(v472WidthLimits))assert(v472WidthSource.includes(`${key}:{label:`)&&v472WidthSource.includes(`min:${min},max:${max}`),`${key} Power width limits`);
for(const [key,current] of Object.entries(v475WidthCurrent))assert(new RegExp(`${key}:\\{label:[^\\n]+current:${current},`).test(v472WidthSource),`${key} Power current width`);
const v473RenderPowerSource=html.slice(html.indexOf('function renderPowerSheetView('),html.indexOf('function powerFormatCss(',html.indexOf('function renderPowerSheetView(')));
assert(v473RenderPowerSource.includes('class="powerSocaColourCol powerHeaderTooltip" scope="col" aria-label="Colour" data-column-label="Colour" tabindex="0"></th>'));
assert(v473RenderPowerSource.includes('class="wayCol powerHeaderTooltip" scope="col" aria-label="Way" data-column-label="Way" tabindex="0"></th>'));
assert(!v473RenderPowerSource.includes('powerColumnWidthAdjusterMarkup()'));
assert(html.includes('.powerPhaseSummary{width:auto!important;height:auto!important;min-height:0!important;padding:8px!important}'));
assert(html.includes('.powerSupplySummary{width:auto!important;min-width:0!important;padding-right:12px!important;border-right:2px solid #9b9b9b'));
assert(html.includes('tbody .wayCol{font-size:12px!important}'));
assert(html.includes('tbody .fixIdCol input{font-size:16px!important}'));
assert(html.includes('tbody .fixTypeCol .powerFixTypeText{font-size:14px!important}'));
assert(html.includes('tbody .positionCol .powerPositionText{font-size:14px!important}'));
assert(html.includes('.powerSupplyCard{width:auto!important;height:auto!important;flex:0 0 auto!important'));
assert(html.includes('.powerSupplyCard .powerSupplySummary strong{font-size:18px!important;line-height:1;overflow:hidden;text-overflow:ellipsis;padding-bottom:4px}'));
assert(!html.includes('function powerColumnWidthAdjusterMarkup'));
assert(html.includes('.powerHeaderTooltip:hover::after'));
assert(html.includes('.powerPdfDocumentHeader{display:grid!important;grid-auto-flow:row;row-gap:3px'));
const v477LayoutSource=html.slice(html.indexOf('function powerPdfContentLayout('),html.indexOf('function fitPowerPdfContent(',html.indexOf('function powerPdfContentLayout(')));
const v477FitSource=html.slice(html.indexOf('function fitPowerPdfContent('),html.indexOf('function powerPdfContentWouldOverflow(',html.indexOf('function fitPowerPdfContent(')));
const v477PageSource=html.slice(html.indexOf('function createPowerPdfPage('),html.indexOf('function appendPowerPdfPreviewPage(',html.indexOf('function createPowerPdfPage(')));
assert(v477LayoutSource.includes("width','max-content'"));
assert(v477FitSource.includes('layout.tablePage&&!layout.mainPowerTable?layout.widthScale'));
assert(v477PageSource.includes("querySelector('.pdfLaterPageHeader')?.remove()"));
assert(v477PageSource.includes("classList.remove('pdfLaterPage')"));
assert(html.includes('.pdfUnifiedHeaderLeft,.pdfUnifiedHeaderRight{display:grid;align-items:center;align-content:center;min-width:0;min-height:0;margin-top:8px}'));
assert(html.includes('.pdfUnifiedHeader .lightingVendorLogo{margin:0 10px}'));
assert(html.includes('.pdfUnifiedHeader .pdfTourLogo{margin-top:0;margin-right:10px}'));
assert(html.includes('.exportPage.pdfLaterPage{padding-top:35px!important}'));
const v478HideSource=html.slice(html.indexOf('function hideEmptyPowerPdfColumns('),html.indexOf('function fitPowerSheetHeaders(',html.indexOf('function hideEmptyPowerPdfColumns(')));
const v478WidthDistributionSource=html.slice(html.indexOf('function powerPdfExpandedColumnWidths('),html.indexOf('function powerPdfSetColumnWidth(',html.indexOf('function powerPdfExpandedColumnWidths(')));
const v478ExpandSource=html.slice(html.indexOf('function expandSparsePowerPdfColumns('),html.indexOf('function powerPdfContentLayout(',html.indexOf('function expandSparsePowerPdfColumns(')));
const v478BoundsSource=html.slice(html.indexOf('function powerPdfContentLayout('),html.indexOf('function fitPowerPdfContent(',html.indexOf('function powerPdfContentLayout(')));
assert(v478HideSource.includes("column.style.setProperty('display','none','important')"));
assert(v478ExpandSource.includes("if(content.querySelector('.fanOutView'))return false"));
assert(v478WidthDistributionSource.includes("['fixId','fixType','position'].includes"));
assert(v478BoundsSource.includes("page.querySelector('.pdfPageFooter')"));
assert(v478BoundsSource.includes('footerTop-8'));
assert(html.includes('id="distroSettingsModal" class="frontEditorPane hidden"'));
assert(html.includes('Save Distro'));
assert(html.includes('Save Supply'));
assert(html.includes('data-power-extra-colour="${key}"'));
assert(html.includes('data-power-position-colours'));
assert(html.includes('<th class="auxNumberCol powerHeaderTooltip" scope="col" aria-label="Way" title="Way" data-column-label="Way" tabindex="0"></th>'));
assert(html.includes('<th class="powerOutputTypeCol">Type</th><th class="auxLabelCol">Label</th>'));
const v479PdfSource=html.slice(html.indexOf('function renderPowerPdfPreview('),html.indexOf('function updatePowerPdfPaperSettings(',html.indexOf('function renderPowerPdfPreview(')));
assert(v479PdfSource.includes("'extras'"));
assert(!v479PdfSource.includes("'aux'"));
assert(!v479PdfSource.includes("'output'"));
assert(html.includes('.powerAuxSheet .auxNumberCol{width:25px;font-weight:900}'));
assert(!html.includes('.powerAuxSheet .auxNumberCol{width:25px;min-width'));
assert(html.includes('.powerAuxSheet thead .auxNumberCol{font-size:14px}'));
assert(html.includes('.powerAuxSheet tbody .auxNumberCol{font-size:14px}'));
assert(html.includes('.powerAuxSheet .auxLabelCol{width:auto!important;min-width:50px;max-width:200px'));
assert(hasCssDeclarations('.powerAuxIncludeBtn','width:60px;min-width:60px;padding-left:4px;padding-right:4px;font-size:18px;font-weight:800;transform:scale(.7);transform-origin:center'));
assert(html.includes('function powerExtraColourCellMarkup('));
const v4710AuxRowSource=html.slice(html.indexOf('function powerSheetAuxRowMarkup('),html.indexOf('function powerAuxSheetMarkup(',html.indexOf('function powerSheetAuxRowMarkup(')));
assert(v4710AuxRowSource.indexOf('auxIncludeCol')<v4710AuxRowSource.indexOf('powerExtraColourCellMarkup'));
const v4710OutputSource=html.slice(html.indexOf('function powerOutputSheetMarkup('),html.indexOf('function powerSheetToolbarMarkup(',html.indexOf('function powerOutputSheetMarkup(')));
assert(v4710OutputSource.indexOf('powerExtraLabelCellMarkup')<v4710OutputSource.indexOf('powerExtraColourCellMarkup'));
assert(html.includes('<th class="auxIncludeCol">Include in Power Calcs?</th><th class="powerExtraColourCol">Colours</th>'));
assert(html.includes('<th class="auxLabelCol">Label</th><th class="powerExtraColourCol">Colours</th>'));
assert(source('preparePowerPdfView').includes('.powerExtraColourCol'));
assert(html.includes('.powerAuxIncludeBtn{width:60px!important;min-width:60px!important;height:42px!important;transform:scale(.7)'));
assert(html.includes('.powerExtraColourField{width:70px!important;min-width:70px!important;height:50px!important;border:2px solid #9b9b9b!important;border-radius:8px!important'));
assert((source('powerExtraColourCellMarkup').match(/field\('c[123]'\)/g)||[]).length===3);
assert(!html.includes('powerExtraWidth'));
for(const rule of ['.powerAuxSheet .auxNumberCol{width:25px!important}', '.powerAuxSheet .auxLabelCol{width:125px!important}', '.powerAuxSheet .auxWattsCol{width:70px!important}', '.powerAuxSheet .ampsCol{width:70px!important}', '.powerAuxSheet .auxIncludeCol{width:70px!important}', '.powerOutputSheet .powerOutputTypeCol{width:70px!important}', '.powerOutputSheet .auxLabelCol{width:150px!important}', '.powerAuxSheet .powerExtraColourCol,.powerOutputSheet .powerExtraColourCol{width:200px!important}'])assert(html.includes(rule),rule);
assert(html.includes('.powerExtraLabelCell{position:relative;background:#fff;padding:3px!important}'));
assert(html.includes('.powerAuxSheet .auxWattsCol input[type=number]{appearance:textfield;-moz-appearance:textfield}'));
assert(source('fitPowerExtraLabelText').includes('minimum=12,maximum=30'));
assert(source('renderPowerSheetView').includes('runAfterProjectFontsReady'));
assert(source('powerPdfSourceViews').includes('fitPowerExtraLabelText(view)'));
assert(source('retainPowerAuxColourSettings').includes("querySelectorAll('[data-power-extra-colour]')"));
assert(source('retainPowerAuxColourSettings').includes("label.useC2=!!label.c2"));
assert(source('retainPowerAuxColourSettings').includes("label.useC3=!!label.c3"));
assert(source('togglePowerAuxInclude').includes("retainPowerAuxColourSettings(range,index,button.closest('tr'))"));
assert(html.includes('--app-outer-gutter:clamp(12px,1.6666667vw,25px)'));
assert(html.includes('--app-inner-gutter:clamp(10px,1.3333333vw,20px)'));
assert(html.includes("{selector:'.fixturePatchPage > .fixturePatchGroup',kind:'fixture',natural:1400,fill:true}"));
assert(html.includes("{selector:'.powerSheetView > .powerSheetTable:not(.powerExtraSheet)',kind:'power',natural:1400,fill:true}"));
assert(html.includes("{selector:'.rackLayoutGrid > .rackWorkspace',kind:'rack',natural:0,fill:false}"));
assert(html.includes("{selector:'.distroPreviewSection > .distroSectionContent',kind:'labels',natural:1300,fill:true}"));
assert(source('fitLiveResponsiveHost').includes("content.style.transform=`scale(${scale})`"));
assert(source('fitLiveResponsiveHost').includes("host.style.height=height+'px'"));
assert(source('resetResponsiveSheetLayout').includes('responsiveSheetMutationObserver?.disconnect()'));
assert(html.includes('@media print{'));
assert(html.includes('.liveResponsiveScaleContent{position:static!important;width:auto!important;transform:none!important}'));
assert(!source('phaseTotalsMarkup').includes('Distro Phase Totals'));
assert(!source('powerSupplyCardMarkup').includes('supplyDistroNames'));
assert.equal((source('powerSupplyCardMarkup').match(/powerSupplyMeta/g)||[]).length,1);
assert(html.includes('.powerSupplySummary{width:auto!important;min-width:0!important;padding-right:12px!important;border-right:2px solid #9b9b9b;box-sizing:border-box;margin-right:6px}'));
assert(html.includes('.powerSupplyCard,.powerSupplyCard *,.powerPhaseSummary,.powerPhaseSummary *{font-family:var(--project-body-font)}'));
assert(source('powerPhaseConnectorGraphic').includes('aria-hidden="true"'));
assert(source('powerPhaseConnectorGraphic').includes('<polygon'));
assert(html.includes('.powerPhaseLinkedGroup{display:grid;grid-template-columns:max-content 72px max-content;align-items:center;align-self:start;width:max-content;max-width:100%;height:auto;min-height:0'));
assert(html.includes('.powerPhaseConnectorGraphic{display:block;align-self:start;width:72px;height:auto;min-height:1px'));
assert(source('powerPhaseConnectorGeometry').includes('cardRects.map(centre)'));
assert(source('fitPowerPhaseLinkedGroup').includes('getBoundingClientRect()'));
assert(source('fitPowerPhaseLinkedGroup').includes("svg.style.height='1px'"));
assert(source('fitPowerPhaseLinkedGroup').includes("svg.style.height=geometry.height+'px'"));
assert(source('fitPowerPhaseLinkedGroup').includes("line.setAttribute('y1',y)"));
assert(source('scheduleResponsiveSheetLayout').includes('fitPowerPhaseLinkedGroups(sheet)'));
assert(source('refreshPowerPhaseSummary').includes('scheduleResponsiveSheetLayout()'));
assert(source('renderPowerSheetView').includes('runAfterProjectFontsReady(scheduleResponsiveSheetLayout)'));
assert(source('powerSuppliesMarkup').includes('powerFeedOverview'));
assert(source('powerPhaseTotalsOverviewMarkup').includes('powerFeedOverview'));
assert(source('preparePowerPdfTotals').includes('powerFeedOverview'));
assert(html.includes('.powerDistroTabs,.powerDistroTabs button{font-family:var(--project-body-font)}'));
assert(html.includes('.powerDistroTabWrap,.powerDistroTabWrap.active{border:2px solid #000;border-radius:8px}'));
assert(html.includes('.powerDistroTab.active{background:rgb(0,96,255);color:#fff;border-color:#000}'));
assert(source('powerPdfDistroSummaryMarkup').includes('phaseTotalsMarkup'));
assert(source('powerPdfDistroSummaryMarkup').includes('phaseTotalsMarkup'));
assert(html.includes('.powerPdfContent .powerPhaseLinkedGroup'));
assert(source('powerPdfContentLayout').includes('fitPowerPhaseLinkedGroups(content)'));
assert(source('powerPdfDrawPhaseConnectors').includes("querySelectorAll('line')"));
assert(source('powerPdfDrawPhaseConnectors').includes("querySelectorAll('polygon')"));
assert(source('powerPdfDrawPhaseConnectors').includes('pdfLine(doc'));
assert(source('powerPdfDrawPhaseConnectors').includes("pdfPoly(doc,points,'f')"));
assert(source('powerPdfDomPdfBytes').includes('powerPdfDrawPhaseConnectors(doc,pageRect,page,scaleX,scaleY)'));
assert(!source('renderFanOutPdfPreview').includes('powerPhaseLinkedGroupMarkup'));
console.log('PASS: V48.4 release version, fixed outlet widths and linked Power PDF phase summaries.');
function source(name){const start=html.search(new RegExp('(?:async )?function '+name+'\\('));assert(start>=0,name);for(let end=html.indexOf('}',start);end>=0;end=html.indexOf('}',end+1)){const text=html.slice(start,end+1);try{new Function('return ('+text+')');return text}catch{}}throw Error(name)}
const c=vm.createContext({console,LampyCore,LampyDistro:require('../js/distro-catalogue.js'),crypto:require('crypto').webcrypto,window:{},clearTimeout,Map,Set,Number,Array});
function add(...names){for(const name of names)vm.runInContext(source(name),c)}
const plain=value=>JSON.parse(JSON.stringify(value));
add('powerExtraLabelColours');
assert.deepEqual(plain(c.powerExtraLabelColours({c1:'#111111',c2:'#222222',c3:'#333333',useC2:true,useC3:true})),['#111111','#222222','#333333']);
assert.deepEqual(plain(c.powerExtraLabelColours({c1:'#111111',c2:'#222222',c3:'#333333',useC2:false,useC3:false})),['#111111']);
add('normalisePatchMode','modeWatts','distroVoltage','powerFixIdTokens','powerSheetRowResults','powerSheetSlotResult','fixtureWatts','normalisePowerSheetRow','blankPhaseTotals','powerDistroOwnPhaseTotals','powerSheetPhaseTotals','powerDistroConfiguration','powerSupplyTotals','addPhaseTotals','formatPhaseAmps','escapeHtml','escapeAttr','escapeJsAttr','powerSupplyWarningEntries','powerSupplyWarningMarkup','collectPowerSupplyErrors');
c.app={distros:[]};c.distroAssignedSupply=()=>null;c.distroFeedRoot=d=>d;c.ensureProjectInfo=()=>({powerSupplies:[]});c.patchFixturesFor=()=>[];const fixtures={1:{fixture:'Known',watts:2300},2:{fixture:'Unknown'},3:{fixture:'Zero',watts:0},4:{fixture:'Known',watts:2300}};c.fixturePatchByFixId=id=>fixtures[id];
assert.equal(c.powerSheetRowResults({fixIds:['1']},230).amps,10);
assert.deepEqual(plain(c.powerFixIdTokens('1 & 4')),['1','4']);assert.equal(c.powerSheetRowResults({fixIds:['1 & 4']},230).amps,20);
for(const id of ['2','3','404']){const result=c.powerSheetRowResults({fixIds:['1',id]},230);assert.equal(result.incomplete,true);assert.equal(result.amps,null)}
c.powerSheetRowsForRange=()=>Array.from({length:3},()=>({fixIds:['1']}));c.powerSheetDuplicateFixIds=()=>new Map();c.powerAuxRowsForRange=()=>[];
assert.deepEqual(plain(c.powerDistroOwnPhaseTotals({d:{voltage:'230V',input:'32A 1ø'}})),{p1:30,p2:0,p3:0});
assert.deepEqual(plain(c.powerDistroOwnPhaseTotals({d:{voltage:'230V',input:'32A 3ø',phasing:'Three Phase'}})),{p1:10,p2:10,p3:10});
assert.equal(LampyCore.phaseIndex({input:'125A 3ø',phasing:'Single Phase'},5),0);
assert.equal(LampyCore.phaseIndex({input:'125A 3ø',phasing:'Single Phase'},6),1);
c.powerSupplyTotals=()=>({p1:100,p2:0,p3:0});assert.match(c.powerSupplyWarningMarkup({input:'32A 3ø'},[]),/32 A/);
c.powerSupplyTotals=()=>({p1:NaN,p2:0,p3:0});assert.match(c.powerSupplyWarningMarkup({input:'32A 3ø'},[]),/Incomplete/);
c.ensureProjectInfo=()=>({powerSupplies:[{id:'sr1',name:'SR 1',input:'32A 3ø',distros:[0]}]});
let powerErrors=c.collectPowerSupplyErrors([]);assert.deepEqual(plain(powerErrors.map(error=>error.id)),['power-supply:sr1:incomplete-load']);assert.equal(powerErrors[0].description,'SR 1: Incomplete load data — check assigned circuits.');
c.powerSupplyTotals=()=>({p1:40,p2:0,p3:0});powerErrors=c.collectPowerSupplyErrors([]);assert.deepEqual(plain(powerErrors.map(error=>error.id)),['power-supply:sr1:overload']);
c.ensureProjectInfo=()=>({powerSupplies:[{id:'sr1',name:'SR 1',input:'',distros:[0]}]});c.powerSupplyTotals=()=>({p1:0,p2:0,p3:0});powerErrors=c.collectPowerSupplyErrors([]);assert.deepEqual(plain(powerErrors.map(error=>error.id)),['power-supply:sr1:invalid-rating']);
assert.equal(c.formatPhaseAmps(NaN),'Incomplete');
console.log('PASS: circuit voltage, missing loads, single/three-phase allocation and supply warnings');

add('ensureSocaData','ensureDistroOwnership','syncDistroSocapexCounts');c.normaliseSocaMeta=x=>({...x});c.defaultMeta=()=>({});c.blankLabel=()=>({top:''});c.distroTypeForCount=()=>'';c.persist=()=>{};c.render=()=>{};c.chunkCount=()=>Math.ceil(c.app.labels.length/6);
function project(){c.app={distros:[{id:'A',count:1},{id:'B',count:1},{id:'C',count:1}],labels:['A','B','C'].flatMap(top=>Array.from({length:6},()=>({top}))),socaNames:['A loom','B loom','C loom'],socaMeta:[{},{},{}]};c.ensureSocaData()}
project();c.app.distros.splice(0,1);c.syncDistroSocapexCounts(false);assert.deepEqual(plain(c.app.socaNames),['B loom','C loom']);assert.equal(c.app.labels[0].top,'B');
project();c.app.distros.splice(1,1);c.syncDistroSocapexCounts(false);assert.deepEqual(plain(c.app.socaNames),['A loom','C loom']);
project();c.app.distros[0].count=3;c.syncDistroSocapexCounts(false);assert.equal(c.app.labels[18].top,'B');assert.equal(c.app.labels[24].top,'C');c.app.distros[0].count=1;c.syncDistroSocapexCounts(false);assert.equal(c.app.labels[6].top,'B');
const restored=plain(c.app);c.app=restored;c.ensureSocaData();c.syncDistroSocapexCounts(false);assert.deepEqual(plain(c.app),plain(restored));
console.log('PASS: legacy ownership migration, first/middle deletion, resize and JSON round trip');

const hostile="x');auditMarker();//";let called=false,received='';vm.runInNewContext("receive('"+c.escapeJsAttr(hostile)+"')",{receive:value=>received=value,auditMarker:()=>called=true});assert.equal(received,hostile);assert.equal(called,false);
add('distroCardPhaseTotalsMarkup','supplyCardPhaseTotalsMarkup','powerSupplyCardMarkup');c.powerSupplyTotals=()=>({p1:1,p2:2,p3:3});c.optionDefault=()=>'';c.distroOptions={};
const markup=c.powerSupplyCardMarkup({id:hostile},[]);assert(!markup.includes('onclick='));assert(markup.includes('data-open-supply='));assert(markup.includes('height:auto!important'));assert(markup.includes('width:auto!important'));assert(markup.includes('flex:0 0 auto!important'));assert(!markup.includes('height:100px'));assert(!markup.includes('width:275px'));assert(!markup.includes('Phase 1'));assert(!markup.includes('Phase 2'));assert(!markup.includes('Phase 3'));
const good={labels:[],distros:[],fixturePatch:[]};LampyCore.validateProject(good);
for(const bad of [{},[],{labels:'wrong'},JSON.parse('{"labels":[],"__proto__":{"x":1}}'),{labels:[],distros:[{id:hostile}]},{labels:[],distros:[{count:10000000}]},{labels:[],projectInfo:{logoUrl:'javascript:alert(1)'}}])assert.throws(()=>LampyCore.validateProject(bad));
const stage=vm.createContext({LampyCore,app:{labels:[{top:'KEEP'}]},normaliseLabel:x=>x,normaliseSocaMeta:x=>x,normaliseDistro:()=>{throw Error('Malformed nested data')}});vm.runInContext(source('loadProjectPayload'),stage);assert.throws(()=>stage.loadProjectPayload({labels:[],distros:[{count:1}]}));assert.equal(stage.app.labels[0].top,'KEEP');
assert(LampyCore.validSubnet('255.255.255.0'));assert(!LampyCore.validSubnet('255.0.255.0'));assert(!LampyCore.validSubnet('999.255.0.0'));
add('selectedPatchFixture');c.fixturePatchSelection={manufacturer:'Custom',fixture:'Saved load'};c.patchFixtureRows=()=>[{manufacturer:'Custom',fixture:'Saved load',mode:'Single',channels:1,watts:2300,weight:10}];assert.equal(c.selectedPatchFixture().modes.Single.channels,1);
console.log('PASS: hostile handler arguments, import validation, pre-commit failure, subnet masks and restored custom fixture modes');

add('flushPersist','revisionTrackedState','revisionOutputSettings');c.settingsPayload=()=>({});c.fixturePatchViewOptions={};vm.runInContext('let persistTimer=null,persistIdleHandle=null,suppressRevisionCapture=false,projectStorageConflict=false,projectRestoreFailed=false;',c);
c.ensureSocaData=()=>{};c.syncRackMountedNetworkLocations=()=>{};c.captureRevisionChanges=()=>{};c.STORAGE_KEY='test';c.appPayload=()=>({});let status='';c.setSaveStatus=value=>status=value;c.localStorage={setItem(){throw Error('QuotaExceededError')}};c.console={warn(){}};
assert.equal(c.flushPersist(),false);assert.equal(status,'error');c.localStorage.setItem=()=>{};assert.equal(c.flushPersist(),true);assert.equal(status,'saved');vm.runInContext('projectStorageConflict=true',c);assert.equal(c.flushPersist(),false);
vm.runInContext('projectStorageConflict=false',c);const persistenceModes=[];c.appPayload=include=>{persistenceModes.push(include);return {include}};let saveAttempts=0;c.localStorage={setItem(){if(++saveAttempts===1)throw Error('QuotaExceededError')}};assert.equal(c.flushPersist(),true);assert.equal(status,'saved-light');assert.deepEqual(persistenceModes,[true,false]);
c.ensureProjectInfo=()=>({});assert('Distro Labels' in c.revisionTrackedState());
add('togglePowerSupplyDistro');const supplies={powerSupplies:[{id:'a',distros:[0]},{id:'b',distros:[]}]};c.ensureProjectInfo=()=>supplies;c.renderPowerSheetView=()=>{};c.renderPowerSupplyPane=()=>{};c.distroRanges=()=>[];c.togglePowerSupplyDistro({dataset:{supplyId:'b',supplyDistro:'0'},checked:true});assert.deepEqual(supplies.powerSupplies.map(s=>Array.from(s.distros)),[[],[0]]);c.togglePowerSupplyDistro({dataset:{supplyId:'b',supplyDistro:'0'},checked:false});assert.equal(supplies.powerSupplies[1].distros.length,0);
const supplyContext=vm.createContext({app:{distros:[]},escapeAttr:c.escapeAttr,escapeHtml:c.escapeHtml,alert:message=>supplyContext.alertMessage=message,Date:{now:()=>123},activePowerSupplyId:'',persist:()=>{},renderPowerSheetView:()=>{},distroRanges:()=>[],openPowerSupplyPane:()=>{}});
vm.runInContext("let supplyReference=[],supplyReferencePromise=null,supplyReferenceState='idle',powerSupplyPaneMode='edit',powerSupplyDraft=null;",supplyContext);for(const name of ['normaliseSupplyReference','inputSupplyOptions','addPowerSupply'])vm.runInContext(source(name),supplyContext);
const supplyJson=JSON.parse(fs.readFileSync(path.join(root,'json/power_supply.json'),'utf8')),normalised=supplyContext.normaliseSupplyReference({supplies:[...supplyJson.supplies,{label:supplyJson.supplies[0].label},{label:''}]});assert.deepEqual(Array.from(normalised,item=>item.label),[...new Set(supplyJson.supplies.map(item=>item.label))]);
vm.runInContext("supplyReference=[{label:'32A 3ø'},{label:'63A 3ø'}]",supplyContext);assert(supplyContext.inputSupplyOptions('').startsWith('<option value="" selected>Select Input Supply</option>'));assert(supplyContext.inputSupplyOptions('Legacy Supply').includes('Legacy Supply (Saved)'));
const newSupplyProject={powerSupplies:[]};supplyContext.ensureProjectInfo=()=>newSupplyProject;supplyContext.loadSupplyReference=async()=>[];
(async()=>{await supplyContext.addPowerSupply();assert.equal(newSupplyProject.powerSupplies.length,0);assert(supplyContext.alertMessage.includes('No supply was added.'));supplyContext.loadSupplyReference=async()=>normalised;await supplyContext.addPowerSupply();assert.equal(newSupplyProject.powerSupplies.length,0);assert.equal(vm.runInContext('powerSupplyPaneMode',supplyContext),'add');assert.equal(vm.runInContext('powerSupplyDraft.name',supplyContext),'Supply 1')})().catch(error=>{console.error(error);process.exitCode=1});
const supplyDraftProject={powerSupplies:[{id:'old',name:'Old',input:'32A 3ø',distros:[0,1]}]},supplyDraftContext=vm.createContext({app:{distros:[]},ensureProjectInfo:()=>supplyDraftProject,closePowerSupplyPane:()=>{},persist:()=>supplyDraftContext.persisted++,renderPowerSheetView:()=>supplyDraftContext.rendered++,distroRanges:()=>[],persisted:0,rendered:0});
vm.runInContext("let powerSupplyDraft={id:'new',name:'New',input:'63A 3ø',distros:[1,2]};",supplyDraftContext);vm.runInContext(source('savePowerSupplyDraft'),supplyDraftContext);supplyDraftContext.savePowerSupplyDraft();assert.deepEqual(supplyDraftProject.powerSupplies.map(supply=>Array.from(supply.distros)),[[0],[1,2]]);assert.equal(supplyDraftContext.persisted,1);assert.equal(supplyDraftContext.rendered,1);
assert(source('saveDeviceConfigPorts').includes("device.source==='network'&&index<2"));assert(source('updateDeviceConfigPortField').includes("if(key==='subnet')port.subnetGlobal=false"));assert(source('updateCanonicalNetworkAlias').includes("'console','npu','network'"));
const subnetContext=vm.createContext({app:{projectInfo:{vlanSetup:{globalSubnet:'255.255.0.0'}}},persist:()=>subnetContext.persisted++,render:()=>subnetContext.rendered++,renderVlanSetupPane:()=>subnetContext.paneRendered++,persisted:0,rendered:0,paneRendered:0,networkDeviceSupportsTwoIps:item=>item.two===true,normaliseDeviceConfigPort:raw=>({category:raw.category||'network'})});for(const name of ['unmanagedSwitchReference','setUnmanagedSwitchVlan','networkDeviceAllowsIp','ipAddressOctets','normaliseIpAddressValue','globalSubnetForNewDevice','globalSubnetInheritanceEnabled','applyGlobalSubnetToDevices','applyGlobalSubnetToAllDevices'])vm.runInContext(source(name),subnetContext);const subnetProject={vlanSetup:{globalSubnet:'255.255.0.0',globalSubnetEnabled:false}},subnetData={consoles:[{deviceConfigPorts:[{id:'network',category:'network',subnet:'old'},{id:'dmx',category:'dmx',subnet:'keep'}]}],npus:[{}],networkDevices:[{two:true}]};subnetContext.ensureProjectInfo=()=>subnetProject;subnetContext.app.controlNetwork=subnetData;assert.equal(subnetContext.globalSubnetForNewDevice(),'255.255.0.0');assert.equal(subnetContext.globalSubnetInheritanceEnabled(),true);subnetContext.applyGlobalSubnetToAllDevices();assert.equal(subnetData.consoles[0].subnet1,'255.255.0.0');assert.equal(subnetData.consoles[0].subnet2,'255.255.0.0');assert.equal(subnetData.consoles[0].deviceConfigPorts[0].subnet,'255.255.0.0');assert.equal(subnetData.consoles[0].deviceConfigPorts[1].subnet,'keep');assert.equal(subnetData.npus[0].subnet,'255.255.0.0');assert.equal(subnetData.networkDevices[0].subnet1,'255.255.0.0');assert.equal(subnetData.networkDevices[0].subnet2,'255.255.0.0');assert.equal(subnetData.networkDevices[0].subnet1Global,true);assert.equal(subnetContext.persisted,1);
// Unmanaged switches keep physical ports but have no assignable IP interfaces.
const swisson=JSON.parse(fs.readFileSync(path.join(root,'json/rack_devices/swisson.json'),'utf8')).devices[0];
assert.equal(swisson.managed,false);assert.equal(swisson.name,'Swisson 8-Port Switch');assert.deepEqual(swisson.protocols??[],[]);
const unmanaged={referenceId:'swisson-xes-8g',ip1:'',subnet1:'',deviceConfigPorts:[{category:'network',subnet:''}]};
subnetData.networkDevices.push(unmanaged);subnetContext.applyGlobalSubnetToAllDevices();assert.equal(unmanaged.subnet1,'');assert.equal(unmanaged.deviceConfigPorts[0].subnet,'');
for(const name of ['ipDeviceInterfaces','updateCanonicalDeviceField','updateDeviceConfigPortField'])vm.runInContext(source(name),subnetContext);
assert.equal(subnetContext.ipDeviceInterfaces(unmanaged,'network').length,0);
subnetContext.networkDeviceReference=()=>swisson;subnetContext.ipAddressSourceItem=()=>unmanaged;subnetContext.deviceConfigDeviceByKey=()=>({source:'network',reference:swisson});
for(const key of ['ip1','ip2','subnet1','subnet2'])assert.equal(subnetContext.updateCanonicalDeviceField('network','test',key,'10.0.0.1'),false);
for(const key of ['ip','subnet'])assert.equal(subnetContext.updateDeviceConfigPortField('network','test','port',key,'10.0.0.1'),false);
assert.equal(unmanaged.ip1,'');assert.equal(unmanaged.subnet1,'');
assert(!source('renderVlanSetupPane').includes('globalSubnetToggle'));assert(!source('commitIpSegmentedField').includes('applyGlobalSubnetToDevices'));assert(!html.includes('function toggleGlobalSubnet('));
console.log('PASS: quota recovery, multi-tab guard, revisions, supply assignment and JSON-authoritative supply options');

const settingsContext=vm.createContext({APP_FONT_OPTIONS:[{value:'Arial,Helvetica,sans-serif'},{value:'"American Typewriter",Courier,serif'}],PROJECT_DEFAULT_FONT:'Arial,Helvetica,sans-serif',ensureProjectInfo:()=>({file:{projectName:'Arena',version:'',versionDate:'',projectOwner:'Owner',email:'',phoneNumber:'0123',includeOwnerDetailsInPdfFooters:true}}),formatDisplayDate:value=>value});
vm.runInContext('const PDF_TITLE_SIZES=[10,12,14,16,18,20,22,24,26,28,30],PDF_FOOTER_SIZES=[5,6,7,8,9,10];',settingsContext);
settingsContext.LampyPdfFilenames=require('../js/pdf-filenames.js');
for(const name of ['defaultPdfTextStyle','defaultProjectSettings','normaliseProjectFont','normalisePdfTextStyle','normalisePdfSize','limitPdfTemplateLines','normaliseProjectSettings','pdfProductionContactFields','pdfLinkedFieldDefinitions','pdfLinkedTemplateValues','pdfTemplateValues','expandPdfTemplate'])vm.runInContext(source(name),settingsContext);
const migrated=plain(settingsContext.normaliseProjectSettings({units:{weight:'lb',measurement:'imperial'},power:{voltage:208},pdf:{paper:'A3',orientation:'portrait',dpi:300}}));
assert.equal(migrated.units.weight,'lb');assert.equal(migrated.units.measurement,'imperial');assert.equal(migrated.power.voltage,208);assert.equal(migrated.pdf.paper,'A3');assert.equal(migrated.pdf.orientation,'portrait');assert.equal(migrated.pdf.dpi,300);
const defaults=plain(settingsContext.normaliseProjectSettings({power:{voltage:-1},pdf:{dpi:999}}));assert.equal(defaults.power.voltage,230);assert.equal(defaults.pdf.dpi,450);
assert.equal(defaults.pdf.laterHeader.left,'');assert.equal(defaults.pdf.laterHeader.centre,'{document}');assert.equal(defaults.pdf.laterHeader.right,'');
const legacyHeader=plain(settingsContext.normaliseProjectSettings({pdf:{laterHeader:{align:'right'}}}));assert.equal(legacyHeader.pdf.laterHeader.left,'');assert.equal(legacyHeader.pdf.laterHeader.centre,'');assert.equal(legacyHeader.pdf.laterHeader.right,'{document}');assert.equal(legacyHeader.pdf.laterHeader.align,'right');
const twoLineChrome=plain(settingsContext.normaliseProjectSettings({pdf:{laterHeader:{left:'Header 1\nHeader 2\nHeader 3',centre:'',right:''},footer:{left:'Footer 1\nFooter 2\nFooter 3'}}}));assert.equal(twoLineChrome.pdf.laterHeader.left,'Header 1\nHeader 2');assert.equal(twoLineChrome.pdf.footer.left,'Footer 1\nFooter 2');
const unified=plain(settingsContext.normaliseProjectSettings({typography:{headerFont:'Arial,Helvetica,sans-serif',bodyFont:'"American Typewriter",Courier,serif'},pdf:{firstHeader:{title:{size:25,font:'"American Typewriter",Courier,serif',bold:false,italic:true,underline:true,colour:'#123456'}},footer:{style:{size:11}}}}));
assert.deepEqual(Object.values(unified.typography),['"American Typewriter",Courier,serif','"American Typewriter",Courier,serif','"American Typewriter",Courier,serif']);assert.equal(unified.pdf.firstHeader.title.size,24);assert.equal(unified.pdf.firstHeader.subtitle.size,22);assert.equal(unified.pdf.firstHeader.subtitle.font,unified.pdf.firstHeader.title.font);assert.equal(unified.pdf.footer.style.size,10);
const tokens=settingsContext.pdfTemplateValues('Power',2,5);assert.equal(settingsContext.expandPdfTemplate('{project} • Version {version}',tokens),'Arena');assert.equal(settingsContext.expandPdfTemplate('{owner}\n{email} \\ {phone}',tokens),'Owner\n0123');
assert(source('distroVoltage').includes('projectDefaultVoltage()'));assert(source('beginPdfLogoPreview').includes('project.projectSettings?.pdf'));assert(source('patchPdfPageToJpeg').includes('document.fonts?.ready'));
assert(source('renderExportSettings').includes('Remaining-page Header'));assert(source('renderExportSettings').includes('projectSettingsHeaderTemplates'));assert(!source('renderExportSettings').includes('Header line 2 uses the Page Title style at 2 pt smaller.'));
assert(source('pdfTemplateControlMarkup').includes('textarea rows="2"'));assert(source('createExportPage').includes('if(pageIndex>0)'));assert(source('finalisePdfPageChrome').includes('settings.laterHeader.centre'));
console.log('PASS: V45 settings normalization, unified project font, PDF styles, footer tokens, voltage fallback and font-ready PDF capture');

function zip(name,data,compressed=false){const filename=Buffer.from(name),content=Buffer.from(data),packed=compressed?zlib.deflateRawSync(content):content,crc=LampyArchive.crc32(content),local=Buffer.alloc(30),central=Buffer.alloc(46),end=Buffer.alloc(22);local.writeUInt32LE(0x04034b50);local.writeUInt16LE(compressed?8:0,8);local.writeUInt32LE(crc,14);local.writeUInt32LE(packed.length,18);local.writeUInt32LE(content.length,22);local.writeUInt16LE(filename.length,26);central.writeUInt32LE(0x02014b50);central.writeUInt16LE(compressed?8:0,10);central.writeUInt32LE(crc,16);central.writeUInt32LE(packed.length,20);central.writeUInt32LE(content.length,24);central.writeUInt16LE(filename.length,28);end.writeUInt32LE(0x06054b50);end.writeUInt16LE(1,8);end.writeUInt16LE(1,10);end.writeUInt32LE(central.length+filename.length,12);end.writeUInt32LE(local.length+filename.length+packed.length,16);return Buffer.concat([local,filename,packed,central,filename,end])}
(async()=>{
 for(const compressed of [false,true]){const files=await LampyArchive.read(zip('description.xml','<fixture/>',compressed));assert.equal(Buffer.from(files['description.xml']).toString(),'<fixture/>')}
 for(const name of ['../outside','__proto__','/absolute','a\\b'])await assert.rejects(LampyArchive.read(zip(name,'bad')));
 const damaged=zip('ok','hello');damaged[32]^=1;await assert.rejects(LampyArchive.read(damaged));
 const oversized=zip('ok','hello');const central=30+2+5;oversized.writeUInt32LE(70*1024*1024,central+24);await assert.rejects(LampyArchive.read(oversized));
 await assert.rejects(LampyArchive.read(Buffer.from('bad')));
 // Large touring project: validate and round-trip 10,000 fixtures without data loss.
 const arena={labels:[],distros:Array.from({length:12},(_,i)=>({id:'d'+i,count:12})),fixturePatch:Array.from({length:10000},(_,i)=>({id:'f'+i,fixId:String(i+1),universe:String(Math.floor(i/32)+1),address:String((i%32)*16+1),channels:16}))};
 LampyCore.validateProject(arena);const copy=JSON.parse(JSON.stringify(arena));LampyCore.validateProject(copy);assert.deepEqual(copy,arena);
 console.log('PASS: stored/deflated ZIP, CRC corruption, unsafe paths, extraction bounds and 10,000-fixture round trip');
})().catch(error=>{console.error(error);process.exitCode=1});

assert(html.includes('<title>Lampy Paperwork V62.2</title>'));
assert(html.includes("const VERSION='62.2';"));
assert(!html.includes('function controlSubTabsMarkup('));
assert(!html.includes('function setControlNetworkTab('));
assert(source('renderConsolesTab').includes("controlUnifiedSectionMarkup('console')"));
assert(source('renderConsolesTab').includes("controlUnifiedSectionMarkup('npu')"));
assert(source('controlLocationCellStyle').includes('powerPositionCellStyle'));
assert(source('controlLocationCellStyle').includes('colourSetPresentation(colours)'));
assert(source('controlLocationCellStyle').includes('--control-location-text'));
assert(html.includes('.controlNetworkView .controlPositionName{font-family:var(--project-body-font)}'));
assert(JSON.parse(fs.readFileSync(path.join(root,'info_txt/welcome_message.json'))).title.includes('V'+documentationMajor));
console.log('PASS: V49.2 Control Location text styling and release metadata.');

const changelog=fs.readFileSync(path.join(root,'CHANGELOG.md'),'utf8');
assert(changelog.startsWith('## V62.2 — Fixture Patch PDF controls, notes and viewer tab title'));
assert(html.includes("const VERSION='62.2';"));
assert(!html.includes('function projectYellowTextPresentation('));
assert(!html.includes('function positionSummaryColourPresentation('));
assert(!html.includes('function powerWhiteTextOutline('));
assert(html.includes("[data-front-label-colours]:not(.spareAuto)"));
assert(html.includes("[data-rear-label-colours]:not(.spareAuto)"));
console.log('PASS: V49.2 release metadata and unified Position rendering paths.');

assert(html.includes('<title>Lampy Paperwork V62.2</title>'));
assert(html.includes("const VERSION='62.2';"));
assert(html.includes('[data-colour-input]{-webkit-text-stroke:var(--colour-text-stroke-width,0) var(--colour-text-outline,transparent)!important'));
assert(fs.readFileSync(path.join(root,'CHANGELOG.md'),'utf8').startsWith('## V62.2 — Fixture Patch PDF controls, notes and viewer tab title'));
console.log('PASS: V49.3 editable colour-field outline release metadata.');

assert(html.includes('<title>Lampy Paperwork V62.2</title>'));
assert(html.includes("const VERSION='62.2';"));
assert(source('positionPdfItemMarkup').includes('data-position-summary-colours'));
assert(source('preparePdfSocaColourLayers').includes('drawPdfPositionSummaryStripeCanvas'));
assert(fs.readFileSync(path.join(root,'CHANGELOG.md'),'utf8').startsWith('## V62.2 — Fixture Patch PDF controls, notes and viewer tab title'));
console.log('PASS: V49.4 Position Summary PDF colour release metadata.');

assert(html.includes('<title>Lampy Paperwork V62.2</title>'));
assert(html.includes("const VERSION='62.2';"));
assert(source('powerSheetRowMarkup').includes('powerSocaMultiColourBackground'));
assert(source('fanOutRowMarkup').includes('powerSocaMultiColourBackground'));
assert(source('preparePdfSocaColourLayers').includes('drawPdfSocaNameStripeCanvas'));
assert(source('powerPdfDomPdfBytes').includes('drawPowerSocaStripeFill'));
assert(fs.readFileSync(path.join(root,'CHANGELOG.md'),'utf8').startsWith('## V62.2 — Fixture Patch PDF controls, notes and viewer tab title'));
console.log('PASS: V50 Socapex two-colour pattern release metadata.');

assert(html.includes('<title>Lampy Paperwork V62.2</title>'));
assert(html.includes("const VERSION='62.2';"));
assert(fs.readFileSync(path.join(root,'CHANGELOG.md'),'utf8').startsWith('## V62.2 — Fixture Patch PDF controls, notes and viewer tab title'));
assert(JSON.parse(fs.readFileSync(path.join(root,'info_txt/welcome_message.json'),'utf8')).title.includes('V'+documentationMajor));
assert(fs.readFileSync(path.join(root,'tests/BROWSER-CHECKLIST.md'),'utf8').startsWith('# V'+documentationMajor+' browser release checks'));
assert(source('networkSubTabsMarkup').includes('Port Configuration'));
assert(source('networkDeviceConfigToolbarMarkup').includes('openDeviceConfigPdfPreview'));
assert(source('buildDeviceConfigPdfPages').includes('finalisePdfPageChrome'));
assert(source('deviceConfigPdfVlanGridMarkup').includes('ipVlanLegendMarkup()'));
assert(source('deviceConfigPdfPrepareTable').includes('deviceConfigPdfExcluded'));
assert(source('syncDeviceConfigGlobalSubnetOverlay').includes('document.body.appendChild(overlay)'));
console.log('PASS: V50 Device Config release metadata and export paths.');

// Removed PDF import must not leave runtime dependencies or entry points behind.
for(const removed of ['js/pdf-patch-import.js','js/pdf-patch-import.css','js/vendor/pdf-import-manifest.json','js/vendor/pdfjs','js/vendor/tesseract','tests/pdf-patch-import.cjs'])assert(!fs.existsSync(path.join(root,removed)),removed);
assert(!/pdfPatchImport|PdfPatchImport|LampyPdfImport|Import PDF|pdf-patch-import/.test(html));
assert(source('choosePatchImportFile').includes("if(kind==='mvr')"));
assert(!source('choosePatchImportFile').includes('application/pdf'));
assert(html.includes('Import CSV/Excel'));assert(html.includes('Import .MVR'));
for(const reader of ['mvrPatchRows','parseCsvRows','xlsxWorkbookSheets','xmlWorksheetRows'])assert(source('readPatchImportFile').includes(reader));
console.log('PASS: PDF patch import removed; CSV/Excel and MVR imports retained.');

assert(html.includes('js/patch-address-review.js'));
assert(html.includes("const VERSION='62.2';"));
assert(changelog.startsWith('## V62.2 — Fixture Patch PDF controls, notes and viewer tab title'));
assert(source('confirmPatchGroupEdit').includes('LampyPatchAddress.grouped'));
assert(source('confirmPatchAddressReview').includes("recordFixturePatchUndo(draft.padlockSession?'Save fixture group edits':draft.universeDestination?"));
assert(source('confirmPatchAddressReview').includes('draft.snapshot!==patchAddressSnapshot()'));
console.log('PASS: V50.3 address review release metadata, staged group addressing and stale-proposal protection.');

// CSS consolidation can split declarations across rules without changing their selector.
function hasCssDeclarations(selector, declarations) {
  const css = html.match(/<style>([\s\S]*?)<\/style>/)[1].replace(/\/\*[\s\S]*?\*\//g, '');
  const bodies = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter(match => match[1].trim() === selector).map(match => match[2]);
  return declarations.split(';').filter(Boolean).every(declaration =>
    bodies.some(body => body.split(';').some(value => value.trim() === declaration.trim())));
}

require('./distro-catalogue.cjs');

require('./cable-catalogue.cjs');

require('./app-updates.cjs');

require('./app-sidebar.cjs');

assert(fs.readFileSync(path.join(root,'tests/BROWSER-CHECKLIST.md'),'utf8').startsWith('# V'+documentationMajor+' browser release checks'));

require('./saving-navigation.cjs');

require('node:child_process').execFileSync(process.execPath, [path.join(root, 'tests/fixture-mode-workflow.mjs')], {stdio:'inherit'});

// Every fixture catalogue must be registered exactly once under its actual manufacturer.
{
 const validator=fs.readFileSync(path.join(root,'scripts/validate-release.cjs'),'utf8');
 const code=validator.slice(validator.indexOf('function validateFixtureManifest('),validator.indexOf('const fixtureDirectory='));
 const context=vm.createContext({assert});vm.runInContext(code,context);
 const manifest=JSON.parse(fs.readFileSync(path.join(root,'json/fixture_library_manifest.json'),'utf8'));
 const directory=path.join(root,'json/fixtures');
 const catalogues=fs.readdirSync(directory).filter(file=>file.endsWith('.json')).map(file=>({file,manufacturer:JSON.parse(fs.readFileSync(path.join(directory,file),'utf8')).manufacturer}));
 context.validateFixtureManifest(manifest,catalogues);
 const withoutReel={...manifest,manufacturers:manifest.manufacturers.filter(entry=>entry.name!=='Reel EFX')};
 assert.throws(()=>context.validateFixtureManifest(withoutReel,catalogues),/Unregistered fixture catalogue: reel-efx.json/);
 const reel=manifest.manufacturers.find(entry=>entry.name==='Reel EFX');assert.equal(reel.file,'reel-efx.json');
 assert.throws(()=>context.validateFixtureManifest({...manifest,manufacturers:[...manifest.manufacturers,reel]},catalogues),/Duplicate fixture manufacturer/);
 assert.throws(()=>context.validateFixtureManifest({...manifest,manufacturers:manifest.manufacturers.map(entry=>entry===reel?{...entry,name:'Wrong name'}:entry)},catalogues),/manufacturer mismatch/);
 assert.throws(()=>context.validateFixtureManifest(manifest,catalogues.filter(entry=>entry.file!==reel.file)),/Missing fixture catalogue/);
 console.log('PASS: all fixture catalogues registered; missing, duplicate and mismatched entries rejected.');
}

require('./loom-pdf.cjs');

require('./pdf-layout-regressions.cjs');

require('./patch-pdf-front-page.cjs');

require('./rack-device-display.cjs');
require('./non-dmx-fixtures.cjs');
require('./fine-407-wash.cjs');

require('./pdf-file-settings.cjs');

require('./loom-colours.cjs');

// MA software releases remain restricted to each device's supported modes.
{
 const ma=JSON.parse(fs.readFileSync(path.join(root,'json/consoles/ma-lighting.json'),'utf8'));
 for(const device of ma.devices){
  const modes=device.softwareModes.map(mode=>mode.name),versions=device.softwareVersions;
  if(modes.includes('Mode 3'))for(const version of ['2.5.1.1','2.5.1.0']){
   const record=versions.find(row=>row.mode3===version);assert(record,device.id+' '+version);
   assert.equal(record.mode2,modes.includes('Mode 2')?'3.9.63.11':undefined);
  }
  if(modes.includes('Mode 2'))assert(versions.some(row=>row.mode2==='3.9.63.11'),device.id);
  assert(versions.some(row=>row.mode3==='2.5.0.3'||row.mode2==='3.9.63.10'));
  assert.equal(new Set(versions.map(row=>JSON.stringify(row))).size,versions.length);
 }
}

require('./managed-switch-ports.cjs');

require('./fixture-data.cjs');

require('./truck-pack.cjs');

require('./fixture-picker.cjs');
