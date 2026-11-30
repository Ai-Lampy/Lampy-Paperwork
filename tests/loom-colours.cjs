'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),code=fs.readFileSync(path.join(root,'js/loom-colours.js'),'utf8');
function source(name){let start=html.indexOf('function '+name+'(');assert(start>=0,name);if(html.slice(start-6,start)==='async ')start-=6;for(let end=html.indexOf('}',start);end>=0;end=html.indexOf('}',end+1)){const out=html.slice(start,end+1);try{new vm.Script('('+out+')');return out}catch{}}throw Error(name)}
function classes(){const values=new Set();return {add:x=>values.add(x),remove:x=>values.delete(x),contains:x=>values.has(x),toggle(x,on){if(on)values.add(x);else values.delete(x)}}}
function events(node={}){const handlers=new Map();return Object.assign(node,{handlers,addEventListener(type,fn){if(!handlers.has(type))handlers.set(type,new Set());handlers.get(type).add(fn)},removeEventListener(type,fn){handlers.get(type)?.delete(fn)},fire(type,event={}){for(const fn of handlers.get(type)||[])fn(event)}})}
const style=()=>({setProperty(key,value){this[key]=value}}),escape=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const loom={id:'loom1',name:'FOH',boxIt:'Tour case <A>',endsTogether:'male',cables:['a','b','c','d'].map(id=>({id,colour1:id==='b'?'#ffffff':'',colour2:'',colour3:''}))};
const card={classList:classes()};card.classList.add('loomCardCollapsed');
const controls=[{disabled:false},{disabled:true}],rows=loom.cables.map((cable,index)=>({dataset:{loomCableRow:cable.id},classList:classes(),style:style(),attrs:{},getAttribute(k){return this.attrs[k]??null},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]},closest(selector){return selector==='table'?table:this},getBoundingClientRect:()=>({left:10,top:50+index*30,width:300,height:30,bottom:80+index*30})}));
const cells=rows.flatMap((row,index)=>[0,1].map(col=>({style:style(),clientLeft:1,clientTop:1,closest:()=>table,getBoundingClientRect:()=>({left:10+col*150,top:50+index*30,width:150,height:30})})));
const table=events({dataset:{loomTable:loom.id},classList:classes(),offsetWidth:300,offsetHeight:150,closest:()=>card,contains:row=>rows.includes(row),querySelectorAll:sel=>sel.includes('input[data-loom-cell]')?controls:sel==='.loomCableColouredRow>td'?cells:rows,getBoundingClientRect:()=>({left:10,top:20,width:300,height:150}),setPointerCapture(){this.captured=true},hasPointerCapture(){return this.captured},releasePointerCapture(){this.captured=false}});
const pane={classList:classes(),appendChild:rail=>pane.rail=rail,querySelector:()=>pane.rail};
let saves=0,refreshes=0,pointRow=rows[0];const body={children:[],appendChild(el){this.children.push(el)}};
const document=events({body,querySelectorAll:()=>[table],elementFromPoint:()=>pointRow,createElement(){const el={className:'',style:style(),innerHTML:'',attrs:{},setAttribute(k,v){this.attrs[k]=v},getBoundingClientRect:()=>({width:260,height:80}),querySelectorAll(){return this.inputs||(this.inputs=['colour1','colour2','colour3'].map(key=>events({dataset:{loomCableColour:key},value:''})))},remove(){this.removed=true;body.children=body.children.filter(child=>child!==this)}};return el}}),window=events({innerWidth:1000,innerHeight:800});
const context=vm.createContext({console,window,document,escapeHtml:escape,escapeAttr:escape,colourTextToHex:v=>v||'',normaliseBlankColour:v=>v||'',isNoColourText:v=>!v,normaliseHex:v=>v,normaliseLoomLength:(length,unit)=>({value:length,unit}),loomId:()=> 'new',LampyCableCatalogue:{metadata:()=>({})},$:id=>id==='loomEditorPane'?pane:id==='stripe'?{value:4}:null,loomById:id=>id===loom.id?loom:null,activeLoomEditorId:loom.id,loomEditorDraft:{name:'Unsaved name',boxIt:'Unsaved case'},persist:()=>saves++,refreshOpenPdfPreview:()=>refreshes++,styleAllColourInputs(){},styleColourTextInput(){},hideColourMenu(){},colourInputControl:(attrs,value,fallback,cls,placeholder)=>`<input ${attrs} value="${escape(value)}" placeholder="${placeholder}">`});
for(const name of ['colourSetPresentation','positionStripeBands','outlinedStripeBandStops','powerMultiColourBackground','normaliseLoomCable','normaliseLoom'])vm.runInContext(source(name),context);
vm.runInContext(code,context);
const edit=()=>vm.runInContext('loomCableColourEdit',context),picker=()=>body.children.find(node=>node.className==='loomCableColourPicker');
const event=(row,shiftKey=false)=>({target:row,shiftKey,button:0,pointerId:7,clientX:900,clientY:790,preventDefault(){},stopImmediatePropagation(){}});
const click=(row,shift=false)=>{table.fire('pointerdown',event(row,shift));table.fire('pointerup',event(row,shift))};
const before=JSON.stringify(loom),draft=JSON.stringify(context.loomEditorDraft);
context.beginLoomCableColours();assert(pane.classList.contains('loomColourEditing'));assert(!card.classList.contains('loomCardCollapsed'));assert(controls.every(c=>c.disabled));assert.equal(saves,0);assert(!picker());
click(rows[0]);assert(picker());assert.equal(picker().inputs.length,3);assert.equal(picker().style.left,'732px');assert.equal(picker().style.top,'712px');
picker().inputs[0].value='#ffff3d';picker().inputs[0].fire('input');assert.equal(JSON.stringify(loom),before);assert(rows[0].style.cssText.includes('.5mm'));
document.fire('keydown',{key:'Shift'});assert(!picker());click(rows[2],true);assert.deepEqual([...edit().selected],['a','c']);assert(!picker());document.fire('keyup',{key:'Shift'});assert(picker());assert(picker().innerHTML.includes('Mixed'));
picker().inputs[1].value='#ffffff';picker().inputs[1].fire('input');assert.equal(edit().values.a.colour2,'#ffffff');assert.equal(edit().values.c.colour2,'#ffffff');assert.equal(edit().values.b.colour2,'');
// Shift-drag adds the inclusive range to an existing non-adjacent selection.
document.fire('keydown',{key:'Shift'});table.fire('pointerdown',event(rows[1],true));pointRow=rows[3];table.fire('pointermove',event(rows[3],true));table.fire('pointerup',event(rows[3],true));assert.equal(edit().selected.size,4);assert(!picker());document.fire('keyup',{key:'Shift'});assert(picker());
context.finishLoomCableColours(false);assert.equal(JSON.stringify(loom),before);assert.equal(saves,0);assert(card.classList.contains('loomCardCollapsed'));assert.equal(controls[0].disabled,false);assert.equal(controls[1].disabled,true);assert.equal(JSON.stringify(context.loomEditorDraft),draft);assert(!picker());assert.equal(rows[0].getAttribute('tabindex'),null);
assert([...document.handlers.values()].every(set=>set.size===0));assert([...window.handlers.values()].every(set=>set.size===0));
context.beginLoomCableColours();click(rows[0]);context.applyLoomSelectedColour('colour1','#ff0000');context.applyLoomSelectedColour('colour2','#ffffff');
// Cancelled drags restore selection and cannot save project data.
table.fire('pointerdown',event(rows[2],true));table.fire('pointercancel');assert.deepEqual([...edit().selected],['a']);assert.equal(saves,0);
loom.cables.reverse();context.finishLoomCableColours(true);assert.equal(loom.cables.find(c=>c.id==='a').colour1,'#ff0000');assert.equal(loom.cables.find(c=>c.id==='a').colour2,'#ffffff');assert.equal(loom.cables.find(c=>c.id==='b').colour1,'#ffffff');assert.equal(saves,1);assert.equal(refreshes,1);assert.equal(JSON.stringify(context.loomEditorDraft),draft);
context.finishLoomCableColours(true);assert.equal(saves,1);context.beginLoomCableColours();context.finishLoomCableColours(true);assert.equal(saves,1);
const loaded=context.normaliseLoom(JSON.parse(JSON.stringify(loom)));assert.equal(loaded.boxIt,'Tour case <A>');assert.equal(loaded.cables.find(c=>c.id==='a').colour2,'#ffffff');assert.equal(context.normaliseLoom({}).boxIt,'');
for(const values of [{},{colour1:'#ffffff'}]){const css=context.loomCableRowStyle(values);assert(css.includes('--loom-row-text:#111111'));assert(css.includes('--loom-row-stroke:0'))}
assert(context.loomCableRowStyle({colour1:'#ffff3d'}).includes('--loom-row-stroke:.5mm'));assert(context.loomCableRowStyle({colour1:'#ff0000',colour2:'#ffffff',colour3:'#0000ff'}).includes('.3mm'));
assert.equal(context.loomBoxItRowMarkup({}),'');assert(context.loomBoxItRowMarkup(loom).includes('Tour case &lt;A>'));assert(context.loomBoxItRowMarkup(loom,4).includes('colspan="4"'));
assert(source('loomCardMarkup').includes('${endsRow}${loomBoxItRowMarkup(loom)}'));assert(source('saveLoomEditor').includes('loom.boxIt=String(draft.boxIt'));assert(html.includes('if(!loomCableColourEdit&&loomEditorPane'));
context.loomLengthText=()=>'';vm.runInContext(fs.readFileSync(path.join(root,'js/loom-pdf.js'),'utf8'),context);
const pdf=context.loomPdfRowGroups(loom).join('');assert(pdf.indexOf('Box It:')>pdf.indexOf('Male Ends Together'));assert(pdf.includes('data-loom-cable-pdf-colours'));assert(!pdf.includes('<input'));assert(!pdf.includes('onclick'));
// The front RCBO origin is the six-way strip. Its border and inter-label gap count toward the stripe offset.
const strip={offsetWidth:450,offsetHeight:135,getBoundingClientRect:()=>({left:20,top:40,width:225,height:67.5})};
for(let way=0;way<6;way++){
 const background={getBoundingClientRect:()=>({left:20+(way*75+3)/2,top:41.5})};
 const geometry=context.stripeGeometry(background,strip);
 assert.equal(geometry.x,way*75+3);
 assert.equal(geometry.y,3);
}
// A single table coordinate space remains correct after uniform responsive scaling.
context.syncLoomCableStripeGeometry(table);assert.equal(cells[0].style['--loom-stripe-size'],'300px 150px');assert.equal(cells[0].style['--loom-stripe-position'],'0px -30px');assert.equal(cells[3].style['--loom-stripe-position'],'-150px -60px');
const scaledCell={closest:()=>({offsetWidth:300,offsetHeight:150,getBoundingClientRect:()=>({left:50,top:20,width:150,height:75})}),getBoundingClientRect:()=>({left:125,top:50})};assert.deepEqual(JSON.parse(JSON.stringify(context.stripeGeometry(scaledCell))),{width:300,height:150,x:150,y:60});
assert(!html.includes('.loomCableColourFields'));assert(!code.includes("cell.appendChild(fields)"));assert(!html.includes('body:has(.loomColourEditing) .loomsView{padding-right'));assert(!html.includes('.loomTable:has(.loomCableColourFields)'));
assert(html.includes('background-origin:border-box;background-size:var(--loom-stripe-size,auto);background-position:var(--loom-stripe-position,0 0)'));assert(source('preparePdfSocaColourLayers').includes('drawAlignedStripeCanvas(canvas,colours,scale,geometry'));
// Inspect canvas fills against the CSS gradient equation at interior pixel samples.
function raster(width,height){const paints=[];let poly=[];const ctx={fillStyle:'',fillRect(x,y,w,h){paints.push({colour:this.fillStyle,poly:[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]})},beginPath(){poly=[]},moveTo(x,y){poly.push([x,y])},lineTo(x,y){poly.push([x,y])},closePath(){},fill(){paints.push({colour:this.fillStyle,poly:poly.slice()})}};return {width,height,getContext:()=>ctx,at(x,y){let result;for(const paint of paints){let inside=false;for(let i=0,j=paint.poly.length-1;i<paint.poly.length;j=i++){const a=paint.poly[i],b=paint.poly[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside}if(inside)result=paint.colour}return result}}}
for(const scale of [1,2,4.6875])for(const colours of [['#00bb00','#ff8800'],['#ff0000','#ffffff','#0000ff']])for(const origin of [{x:0,y:30},{x:150,y:30},{x:0,y:60},{x:150,y:60}]){
 const canvas=raster(150*scale,30*scale);context.drawAlignedStripeCanvas(canvas,colours,scale,origin);
 for(const x of [1.2,19.4,80.6,147.3])for(const y of [1.1,14.6,28.1]){const band=4*96/25.4,t=(origin.x+origin.y+x+y)/Math.SQRT2,index=Math.floor(t/band),within=t-index*band,colour=colours[index%colours.length],expected=colour==='#ffffff'&&(within<.3*96/25.4||within>band-.3*96/25.4)?'#000':colour;assert.equal(canvas.at(x*scale,y*scale),expected)}
}
console.log('PASS: floating three-colour drafts, unchanged table structure, Shift-click/drag/release, cancel/save once, stable IDs, shared stripe origins and CSS/captured PDF pixel parity.');
