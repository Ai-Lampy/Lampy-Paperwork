'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),moduleText=fs.readFileSync(path.join(root,'js/pdf-filenames.js'),'utf8'),names=require('../js/pdf-filenames.js');
function source(name){let start=html.indexOf('function '+name+'(');assert(start>=0,name);if(html.slice(start-6,start)==='async ')start-=6;for(let end=html.indexOf('}',start);end>=0;end=html.indexOf('}',end+1)){const code=html.slice(start,end+1);try{new vm.Script('('+code+')');return code}catch{}}throw Error(name)}
const project={file:{version:'7',projectName:'Tour Name',projectOwner:'Owner'},production:{lightingVendor:'Vendor'}};
assert.equal(names.filename({},'patch',project),'V7_Fixture Patch_Tour Name.pdf');
for(const [mode,label] of names.documents)assert.equal(names.filename({},mode,project),'V7_'+label+'_Tour Name.pdf');
const custom=fields=>({parts:fields.map(field=>typeof field==='string'?{field}:field)});
assert.equal(names.filename(custom(['vendor','owner','date']),'looms',project,new Date(2026,9,27)),'Vendor_Owner_2026-10-27.pdf');
assert.equal(names.filename(custom(['blank','project','blank']),'patch',project),'Tour Name.pdf');
assert.equal(names.filename(custom(['blank','blank','blank']),'power',project),'Power Calculations.pdf');
assert.equal(names.filename({},'patch',{file:{version:'V3'}}),'V3_Fixture Patch.pdf');
assert.equal(names.filename(custom([{field:'custom',custom:'../CON: a/b\\c?*\n'},'blank','blank']),'patch',project),'-CON- a-b-c--.pdf');
assert.equal(names.filename(custom([{field:'custom',custom:'CON'},'blank','blank']),'patch',project),'_CON.pdf');
assert.equal(names.filename(custom([{field:'custom',custom:'Example.pdf'},'blank','blank']),'patch',project),'Example.pdf');
const unicode=names.filename(custom([{field:'custom',custom:'照'.repeat(300)},'blank','blank']),'patch',project);assert(Buffer.byteLength(unicode)<=224);assert(!unicode.includes('\ufffd'));
let config=names.normalise({separate:true,structures:[{id:'one',document:'power',parts:[{field:'custom',custom:'POWER'}]}]});
assert.equal(names.filename(config,'power',project),'POWER.pdf');assert.equal(names.filename(config,'patch',project),'V7_Fixture Patch_Tour Name.pdf');
config.selections.patch='one';assert.equal(names.filename(config,'patch',project),'POWER.pdf');
config.selections.power='default';assert.equal(names.filename(config,'power',project),'V7_Power Calculations_Tour Name.pdf');
config.separate=false;assert.equal(names.filename(config,'patch',project),'V7_Fixture Patch_Tour Name.pdf');
config.separate=true;assert.equal(names.filename(JSON.parse(JSON.stringify(config)),'patch',project),'POWER.pdf');
const invalid=names.normalise({structures:[{id:'bad" onclick=',document:'patch'},{id:'two',document:'patch'},{id:'bad',document:'unknown'}],selections:{patch:'missing'}});assert.equal(invalid.structures.length,1);assert.equal(invalid.structures[0].id,'document_patch');assert.equal(invalid.selections.patch,undefined);
// Actual handlers save the selection once and do not change another document's choice.
let saves=0,renders=0,previewRefreshes=0;project.projectSettings={pdf:{fileNames:config}};
const ctx=vm.createContext({TextEncoder,Date,console,ensureProjectInfo:()=>project,escapeHtml:s=>String(s).replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),escapeAttr:s=>String(s).replaceAll('"','&quot;'),persist(){saves++},renderExportSettings(){renders++},loomId:()=> 'stable',pdfPreviewLogoState:{mode:'looms'}});
vm.runInContext(moduleText,ctx);ctx.syncPdfFilenamePreview=()=>{previewRefreshes++};ctx.selectPdfFilenameStructure('one');assert.equal(saves,1);assert.equal(project.projectSettings.pdf.fileNames.selections.looms,'one');assert.equal(project.projectSettings.pdf.fileNames.selections.power,'default');assert.equal(renders,1);assert.equal(previewRefreshes,1);
ctx.selectPdfFilenameStructure('missing');assert.equal(saves,1);ctx.removePdfFilenameStructure('one');assert.equal(project.projectSettings.pdf.fileNames.selections.looms,undefined);assert.equal(project.projectSettings.pdf.fileNames.structures.length,0);
ctx.addPdfFilenameStructure();assert.equal(project.projectSettings.pdf.fileNames.structures[0].id,'stable');assert.equal(project.projectSettings.pdf.fileNames.selections.patch,'stable');
for(const name of ['normalisePdfSize','defaultPdfTextStyle','defaultProjectSettings','normaliseProjectFont','normalisePdfTextStyle','limitPdfTemplateLines','normaliseProjectSettings'])vm.runInContext(source(name),ctx);
Object.assign(ctx,{PROJECT_DEFAULT_FONT:'Arial',APP_FONT_OPTIONS:[{value:'Arial'},{value:'Georgia'}],PDF_TITLE_SIZES:[10,12,14,16,18,20,22,24,26,28,30],PDF_FOOTER_SIZES:[5,6,7,8,9,10]});
const settings=ctx.normaliseProjectSettings({pdf:{fileNames:project.projectSettings.pdf.fileNames,footer:{style:{font:'Georgia',size:5,bold:true,italic:true,underline:true,colour:'#123456'}}}});
assert.equal(settings.pdf.fileNames.structures[0].id,'stable');assert.equal(settings.pdf.footer.style.size,5);assert.equal(settings.pdf.footer.style.font,'Georgia');
const vars={};ctx.ensureProjectInfo=()=>({projectSettings:settings});vm.runInContext(source('applyPdfProjectSettings'),ctx);ctx.applyPdfProjectSettings({style:{setProperty:(k,v)=>vars[k]=v},dataset:{}},false);
assert.equal(vars['--pdf-footer-font'],'Georgia');assert.equal(vars['--pdf-footer-size'],'5pt');assert.equal(vars['--pdf-footer-style'],'italic');assert.equal(vars['--pdf-footer-decoration'],'underline');assert.equal(vars['--pdf-footer-colour'],'#123456');assert.equal(vars['--pdf-later-font'],'Arial');
// The attachment's card order and the nested preview's collapse ownership.
const markup=source('renderExportSettings');const order=['PDF Page Settings','pdfFilenameSettingsMarkup()','First-page Header','First-page Preview','Remaining-page Header','Remaining-page Preview','<summary>Footer'];
for(let i=1;i<order.length;i++)assert(markup.indexOf(order[i])>markup.indexOf(order[i-1]),order[i]);
const first=markup.slice(markup.indexOf('<summary>First-page Header'),markup.indexOf('<summary>Remaining-page Header'));
assert(first.indexOf('projectSettingsPdfPreview')<first.indexOf('</details>'));assert(markup.includes('cardStates'));assert(markup.includes('pdfFooterStyleControlsMarkup(footer.style)'));
assert(source('beginPdfLogoPreview').includes('syncPdfFilenamePreview()'));assert(source('organisePdfPreviewSidePane').includes('data-pdf-filename-control'));
for(const [fn,mode] of [['downloadFixturePatchPdf','patch'],['downloadPositionSummary','position'],['downloadDeviceConfigPdf','deviceConfig'],['downloadExportLayoutPdf','distro']])assert(source(fn).includes("pdfExportFilename('"+mode+"')"));
assert(source('downloadPowerPdf').includes("pdfExportFilename(fanOut?'fanOut':'power')"));assert(fs.readFileSync(path.join(root,'js/loom-pdf.js'),'utf8').includes("link.download=pdfExportFilename('looms')"));
assert(html.includes('.exportLogoStack{position:absolute;top:5mm;right:5mm;display:flex;gap:3mm;align-items:flex-start;justify-content:flex-end;z-index:3;scale:1.7}'));assert(html.includes('.pdfUnifiedHeaderRight{justify-content:center}'));assert(html.includes('.pdfUnifiedHeaderRight:has(.exportLogoStack){grid-template-columns:minmax(0,1fr);width:100%;min-height:24mm}'));assert(html.includes('.pdfUnifiedHeaderCenter{display:flex;align-items:flex-start;justify-content:center;width:650px;max-width:100%;min-width:0;margin:0 auto;padding-bottom:5mm;margin-top:10px}'));assert(!html.includes('.pdfUnifiedHeaderLeft,.pdfUnifiedHeaderRight{align-self:center;align-items:center}'));
// Vector chrome retains two lines, independent colour, italic/bold and underline.
const vector=vm.createContext({getComputedStyle:()=>({fontSize:'10px',fontWeight:'700',fontStyle:'italic',fontFamily:'Georgia',color:'#123456',textAlign:'left',textDecorationLine:'underline'}),patchPdfDomTextSize:()=>7.5,pdfFontFromStyle:()=>'/F8',pdfCssColour:c=>c,pdfWrapText:t=>[t],pdfTextWidth:t=>t.length*4,pdfSetFill(d,c){d.fill=c},pdfSetStroke(d,c){d.stroke=c},pdfLine(d,...args){d.lines.push(args)},pdfPt:n=>n,pdfText:t=>t});vm.runInContext(source('pdfDrawChromeText'),vector);const doc={cmd:[],lines:[],h:800};vector.pdfDrawChromeText(doc,{textContent:'Line 1\nLine 2'},{x:10,y:10,w:200,h:30},.75);assert.equal(doc.cmd.length,2);assert(doc.cmd.every(c=>c.includes('/F8 7.5 Tf')));assert.equal(doc.lines.length,2);assert.equal(doc.stroke,'#123456');assert(doc.cmd[0].includes('(Line 1)'));assert(doc.cmd[1].includes('(Line 2)'));
console.log('PASS: V55 filename defaults, per-document persistence, safe names, seven exporters, ordered settings, linked collapse, independent footer styles and vector chrome.');

// Captured PDFs use the equivalent transform supported by html2canvas.
vm.runInContext(source('preparePdfCaptureLogoScale'),ctx);
for(const pageClass of ['.patchPdfPortrait','.powerPdfPreviewPage','.otherPage']){
 const captureStyles={};
 ctx.preparePdfCaptureLogoScale({querySelectorAll:()=>[{closest:selector=>selector.split(',').includes(pageClass),style:{setProperty:(key,value)=>captureStyles[key]=value}}]});
 assert.equal(captureStyles.scale,'none');assert.equal(captureStyles.transform,pageClass==='.otherPage'?'scale(1.7)':'none');
}
assert(source('patchPdfPageToJpeg').includes('onclone:preparePdfCaptureLogoScale'));

// Remaining-page header and footer expose separate typography settings.
for(const [fn,prefix] of [['pdfLaterHeaderStyleControlsMarkup','pdf.laterHeader'],['pdfFooterStyleControlsMarkup','pdf.footer.style']]){
 const markup=source(fn);for(const field of ['font','size','colour'])assert(markup.includes(prefix+'.'+field));assert(markup.includes("pdfStyleToggleMarkup('"+prefix+"',style)"));
}
assert(source('renderExportSettings').includes('pdfLaterHeaderStyleControlsMarkup(later)'));

// Exercise the complete settings renderer, not just source-string assertions.
const listeners=new Map(),renderHost={innerHTML:'',querySelectorAll(selector){return selector==='[data-style-toggle]'?['pdf.laterHeader.bold','pdf.laterHeader.italic','pdf.laterHeader.underline','pdf.footer.style.bold'].map(key=>({dataset:{styleToggle:key},addEventListener:(event,callback)=>listeners.set(key,callback)})):[]}};
let renderProject={projectSettings:ctx.normaliseProjectSettings({}),file:{},production:{}},renderSaves=0;
Object.assign(ctx,{ensureProjectInfo:()=>renderProject,$:id=>id==='projectExportsTab'?renderHost:null,shouldPreserveLiveViewScroll:()=>false,exportLogoAvailability:()=>({vendor:false,secondary:false}),logoToggleButton:()=>'',projectSettingsFontOptions:font=>`<option>${font}</option>`,styleFontSelects(){},renderProjectSettingsPdfPreview(){},refreshOpenPdfPreview(){},persist(){renderSaves++},applyProjectTypography(){},activeProjectTab:'exports',PDF_FOOTER_TEMPLATE_PRESETS:[['blank','Blank',''],['document','Document','{document}']],pdfTemplateFieldOptions:()=>'',pdfTemplateMissingFields:()=>''});
for(const name of ['pdfStyleToggleMarkup','pdfPageTitleControlsMarkup','pdfLaterHeaderStyleControlsMarkup','pdfFooterStyleControlsMarkup','footerTemplatePresetKey','pdfTemplateControlMarkup','footerTemplateControlMarkup','headerTemplateControlMarkup','renderExportSettings','projectSettingSet','updateProjectSetting'])vm.runInContext(source(name),ctx);
function renderAndCheck(){ctx.renderExportSettings();for(const title of ['PDF Page Settings','PDF File Names','First-page Header','Remaining-page Header','Remaining-page Preview','Footer'])assert(renderHost.innerHTML.includes(title),title)}
renderAndCheck();
const originalFooter=JSON.stringify(renderProject.projectSettings.pdf.footer);
for(const [field,value] of [['font','Georgia'],['size','9'],['colour','#654321']])ctx.updateProjectSetting({dataset:{projectSetting:'pdf.laterHeader.'+field},value,type:'select-one',setCustomValidity(){}});
for(const key of ['bold','italic','underline'])listeners.get('pdf.laterHeader.'+key)();
assert.equal(renderSaves,6);assert.equal(JSON.stringify(renderProject.projectSettings.pdf.footer),originalFooter);
assert.equal(renderProject.projectSettings.pdf.laterHeader.font,'Georgia');assert.equal(renderProject.projectSettings.pdf.laterHeader.size,9);assert.equal(renderProject.projectSettings.pdf.laterHeader.italic,true);
renderProject.projectSettings=ctx.normaliseProjectSettings(JSON.parse(JSON.stringify(renderProject.projectSettings)));renderAndCheck();
const applied={};ctx.applyPdfProjectSettings({style:{setProperty:(key,value)=>applied[key]=value},dataset:{}},false);
assert.equal(applied['--pdf-later-font'],'Georgia');assert.equal(applied['--pdf-later-size'],'9pt');assert.equal(applied['--pdf-later-colour'],'#654321');assert.equal(applied['--pdf-later-style'],'italic');assert.equal(applied['--pdf-later-decoration'],'underline');assert.equal(applied['--pdf-footer-colour'],'#667085');
// Legacy projects without V55 filename configuration also render all cards.
renderProject.projectSettings=ctx.normaliseProjectSettings({pdf:{laterHeader:{font:'Georgia',size:12,centre:'Saved template'}}});renderAndCheck();
assert(renderHost.innerHTML.includes('Saved template'));
console.log('PASS: complete Exports rendering, independent header updates/toggles, save/load and legacy settings.');

assert(renderHost.innerHTML.includes('value="12" selected'));
const savedHeader=JSON.stringify(renderProject.projectSettings.pdf.laterHeader);
for(const [field,value] of [['font','Georgia'],['size','5'],['colour','#123456']])ctx.updateProjectSetting({dataset:{projectSetting:'pdf.footer.style.'+field},value,type:'select-one',setCustomValidity(){}});
listeners.get('pdf.footer.style.bold')();
assert.equal(JSON.stringify(renderProject.projectSettings.pdf.laterHeader),savedHeader);
assert.equal(renderProject.projectSettings.pdf.footer.style.size,5);
ctx.applyPdfProjectSettings({style:{setProperty:(key,value)=>applied[key]=value},dataset:{}},false);
assert.equal(applied['--pdf-footer-size'],'5pt');assert.equal(applied['--pdf-footer-colour'],'#123456');assert.equal(applied['--pdf-later-size'],'12pt');

// Both logo regions share a centre line even when the Tour region reserves 24mm.
assert(html.includes('.pdfUnifiedHeaderLeft,.pdfUnifiedHeaderRight{display:grid;align-items:center;align-content:center;min-width:0;min-height:0;margin-top:8px}'));
assert(html.includes('.pdfUnifiedHeaderLeft,.pdfUnifiedHeaderRight{align-self:center}'));
assert(html.includes('.pdfUnifiedHeader .exportLogoStackLeft,.pdfUnifiedHeader .exportLogoStack{align-items:center}'));
assert(!html.includes('.pdfUnifiedHeaderLeft,.pdfUnifiedHeaderRight{display:grid;align-items:start;'));
assert(html.includes('.pdfUnifiedHeader .exportLogoStack{width:50%;max-width:34mm;justify-self:center;transform-origin:center}'));

// Divider depends on actual Personal Logo availability and export visibility.
const logoContext=vm.createContext({ensureProjectInfo:()=>({secondaryLogo:{dataUrl:'personal'}}),logoSource:logo=>logo?.dataUrl||'',selectedVendorLogo:()=>({dataUrl:'vendor'}),vendorLogoImgMarkup:()=>'<img class="lightingVendorLogo">',logoImgMarkup:()=>'<img class="secondaryLogo">'});
vm.runInContext(source('exportLeftLogoMarkup'),logoContext);
for(const vendor of [false,true])for(const secondary of [false,true]){
 const markup=logoContext.exportLeftLogoMarkup('tourLogoExport',{vendor,secondary});
 assert.equal(markup.includes('pdfVendorLogoDivider'),vendor&&secondary);
}
logoContext.ensureProjectInfo=()=>({secondaryLogo:{}});
assert(!logoContext.exportLeftLogoMarkup('tourLogoExport',{vendor:true,secondary:true}).includes('pdfVendorLogoDivider'));
assert(html.includes('.pdfVendorLogoDivider{display:flex;align-items:center;width:max-content;min-width:max-content;border-right:2px solid #9b9b9b;padding-right:12px}'));
for(const name of ['fixturePatchDomPdfBytes','powerPdfDomPdfBytes']){assert(source(name).includes('pdfDrawLogoDividers(doc,page,pageRect,scaleX,scaleY)'))}

const dividerCalls=[];Object.assign(logoContext,{patchPdfElementBox:()=>({x:10,y:20,w:100,h:30}),pdfSetFill:(doc,colour)=>dividerCalls.push(colour),pdfRect:(doc,...args)=>dividerCalls.push(args)});
vm.runInContext(source('pdfDrawLogoDividers'),logoContext);
logoContext.pdfDrawLogoDividers({}, {querySelectorAll:selector=>{assert.equal(selector,'.pdfVendorLogoDivider');return [{}]}},{},.75,.75);
assert.deepEqual(dividerCalls,['#9b9b9b',[108.5,20,1.5,30,'f']]);

// V55.9: document page defaults inherit independently and survive project round trips.
for(const [mode,label] of names.documents){
 for(const [field,value] of [['paper','A3'],['orientation','portrait'],['dpi','300']])ctx.updateProjectSetting({dataset:{projectSetting:`pdf.documentDefaults.${mode}.${field}`},value,type:'select-one',setCustomValidity(){}});
 assert(renderHost.innerHTML.includes(`aria-label="${label} Paper Size"`));
 const row=renderProject.projectSettings.pdf.documentDefaults[mode];assert.equal(row.paper,'A3');assert.equal(row.orientation,'portrait');assert.equal(row.dpi,300);
}
assert.equal(renderProject.projectSettings.pdf.paper,'A4');
ctx.updateProjectSetting({dataset:{projectSetting:'pdf.documentDefaults.power.paper'},value:'',type:'select-one',setCustomValidity(){}});
assert.equal(renderProject.projectSettings.pdf.documentDefaults.power.paper,undefined);
assert.equal(renderProject.projectSettings.pdf.documentDefaults.fanOut.paper,'A3');
renderProject.projectSettings=ctx.normaliseProjectSettings(JSON.parse(JSON.stringify(renderProject.projectSettings)));
assert.equal(renderProject.projectSettings.pdf.documentDefaults.deviceConfig.dpi,300);
const invalidDefaults=ctx.normaliseProjectSettings({pdf:{documentDefaults:{power:{paper:'Letter',orientation:'bad',dpi:999,headerMainSize:90},unknown:{paper:'A0'}}}}).pdf.documentDefaults;
assert.deepEqual(JSON.parse(JSON.stringify(invalidDefaults.power)),{});assert.equal(invalidDefaults.unknown,undefined);
const laterCard=renderHost.innerHTML.split('data-export-settings-card="later"')[1].split('</details>')[0];assert(laterCard.includes('id="projectSettingsLaterPdfPreview"'));

// Exercise every actual preview initializer, control value and per-document header handler.
const controls={},grid={rows:[],querySelectorAll(){return this.rows.map(row=>({remove:()=>{this.rows=this.rows.filter(item=>item!==row)}}))}},modal={querySelector:selector=>selector==='.pdfPreviewFormattingGrid'?grid:selector==='.pdfPreviewFormatting'?{}:null};
grid.appendChild=row=>grid.rows.push(row);
Object.assign(ctx,{$:id=>id==='testModal'?modal:(controls[id]||=( {value:''})),document:{querySelector:()=>null,createElement(){const select={addEventListener(event,fn){this.change=fn}};return {dataset:{},querySelector:()=>select,select,innerHTML:''}}},ensurePdfPreviewWorkspace(){},exportLogoAvailability:()=>({tour:false,vendor:false,secondary:false}),syncPdfPreviewLogoControls(){},syncPdfFilenamePreview(){},preparePdfPreviewFormatting(){},organisePdfPreviewSidePane(){}});
for(const name of ['beginPdfLogoPreview','applyProjectPdfDefaultsToPreview','syncPdfHeaderSizeControls','updatePdfHeaderSize'])vm.runInContext(source(name),ctx);
const pairs={patch:'patchPdf',power:'powerPdf',fanOut:'powerPdf',position:'positionPdf',deviceConfig:'deviceConfigPdf',looms:'loomPdf',distro:'export'};
for(const [mode] of names.documents){
 ctx.beginPdfLogoPreview(mode,'testModal');
 assert.equal(controls[pairs[mode]+'PaperSize'].value,mode==='power'?'A4':'A3');assert.equal(controls[pairs[mode]+'Orientation'].value,'portrait');assert.equal(ctx.pdfPreviewLogoState.dpi,300);
 if(mode==='patch')continue;
 assert.equal(grid.rows.length,2);assert(grid.rows[0].innerHTML.includes('Main Header Size'));assert(grid.rows[1].innerHTML.includes('Sub Header Size'));
 const saved=renderSaves;grid.rows[0].select.change({target:{value:'24'}});grid.rows[1].select.change({target:{value:'12'}});assert.equal(renderSaves,saved+2);
 const page={style:{setProperty:(key,value)=>applied[key]=value},dataset:{}};ctx.applyPdfProjectSettings(page,true);assert.equal(applied['--pdf-title-size'],'24pt');assert.equal(applied['--pdf-subtitle-size'],'12pt');
 ctx.beginPdfLogoPreview(mode,'testModal');assert.equal(ctx.pdfPreviewLogoState.headerMainSize,24);assert.equal(ctx.pdfPreviewLogoState.headerSubSize,12);
}
assert(source('preparePdfPreviewFormatting').includes('[data-pdf-header-size-control]'));
assert(source('beginPdfLogoPreview').includes('syncPdfHeaderSizeControls(mode,modalId)'));
console.log('PASS: seven independent PDF page defaults, standard inheritance, saved header sizes, actual control handlers, CSS size propagation and nested Remaining-page Preview.');

// V55.13: examples use the edited structure, not a document's selected override.
renderProject.file={version:'4',projectName:'Example Tour'};
renderProject.projectSettings.pdf.fileNames=names.normalise({separate:true,parts:names.defaults(),structures:[{id:'power-name',document:'power',parts:[{field:'custom',custom:'Power: Prep'},{field:'project'},{field:'blank'}]}],selections:{patch:'power-name'}});
ctx.ensureProjectInfo=()=>renderProject;
const exampleMarkup=ctx.pdfFilenameSettingsMarkup();
assert(exampleMarkup.includes('V4_Fixture Patch_Example Tour.pdf'));
assert(exampleMarkup.includes('Power- Prep_Example Tour.pdf'));
assert.equal((exampleMarkup.match(/class="pdfFilenameExample"/g)||[]).length,2);
assert(exampleMarkup.indexOf('Example filename (Fixture Patch)')>exampleMarkup.indexOf('data-filename-id="default"'));
assert(exampleMarkup.indexOf('Example filename (Power Calculations)')>exampleMarkup.indexOf('data-filename-id="power-name"'));
assert(ctx.pdfFilenameExampleMarkup([{field:'custom',custom:'<test>'},{field:'blank'},{field:'blank'}],'looms').includes('-test-.pdf'));
assert(!ctx.pdfFilenameExampleMarkup([{field:'custom',custom:'<test>'}],'looms').includes('<test>'));
console.log('PASS: default and per-document settings examples match filename rules and ignore unrelated selected overrides.');

// All exporters use Fixture Patch first-page spacing without sharing size values.
assert(html.includes('.exportPage.pdfFirstPage{padding-top:3mm}'));
assert(html.includes('.exportPage.pdfFirstPage .pdfUnifiedHeaderLeft,.exportPage.pdfFirstPage .pdfUnifiedHeaderRight{margin-top:0}'));
assert(html.includes('.exportPage.pdfFirstPage .pdfUnifiedHeaderCenter{margin-top:0;padding-bottom:2mm}'));
assert(html.includes('.exportPage.pdfFirstPage .pdfUnifiedHeader{margin-bottom:3mm}'));
assert(!html.includes('.patchPdfPreviewPage.pdfFirstPage'));
assert(!html.includes('.positionPdfPreviewPage .pdfUnifiedHeader{min-height:18mm}'));
assert(html.includes('.powerPdfDocumentHeader{display:grid!important;grid-auto-flow:row;row-gap:3px;width:100%!important;max-width:100%!important;box-sizing:border-box;text-align:center!important;border:0!important;background:transparent!important;margin:0!important;padding:2px 12px!important}'));
ctx.beginPdfLogoPreview('power','testModal');ctx.updatePdfHeaderSize('headerMainSize',28);
ctx.beginPdfLogoPreview('fanOut','testModal');assert.equal(ctx.pdfPreviewLogoState.headerMainSize,24);
ctx.beginPdfLogoPreview('power','testModal');assert.equal(ctx.pdfPreviewLogoState.headerMainSize,28);
assert.equal(renderProject.projectSettings.pdf.documentDefaults.looms.headerMainSize,24);
console.log('PASS: shared first-page header spacing, matching title padding and independent per-document sizes.');
