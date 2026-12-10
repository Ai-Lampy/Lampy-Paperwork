'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {snapshot, changes, compareCatalogue} = require('../js/fixture-library-news.js');
const root = path.resolve(__dirname, '..');
const head = {fixture:'Head', watts:100, modes:{Standard:{channels:12}}};
const base = {Maker:{Head:snapshot(head)}};
const seen = {};
const expected = new Set(['Maker']);
assert.equal(compareCatalogue(base, base, expected, seen).size, 0);
assert.equal(compareCatalogue(base, {}, expected, seen).size, 0, 'incomplete downloads are silent');
const revised = {...head, watts:105, modes:{Standard:{channels:13}, Extended:{channels:0}}};
const diff = changes(snapshot(head), snapshot(revised));
assert.deepEqual(diff.map(e => [e.mode,e.field,e.from,e.to]), [
  ['','Power (W)',100,105], ['Extended','Added mode',undefined,0], ['Standard','Channels',12,13]
]);
const baseline = require('../json/fixture-library-baseline.json');
const ayrton = require('../json/fixtures/ayrton.json').fixtures.find(f => f.fixture === 'Magic Blade Neo');
assert.deepEqual(changes(baseline.Ayrton[ayrton.fixture], snapshot(ayrton)).find(c => c.mode === 'Extended' && c.field === 'Channels'),
  {mode:'Extended',field:'Channels',from:174,to:175});
const newId = JSON.stringify(['New maker','New head']);
const revision = {'New maker':{'New head':snapshot(head)}};
assert.equal(compareCatalogue({}, revision, new Set(['New maker']), {}).get(newId).before, null);
assert.equal(compareCatalogue({}, revision, new Set(['New maker']), {[newId]:snapshot(head)}).size, 0);
assert.equal(compareCatalogue({}, {}, new Set(), {[newId]:snapshot(head)}).get(newId).after, null);

function node(tag) {
  return {tag, children:[], textContent:'', attributes:{},
    append(el){this.children.push(el);}, replaceChildren(){this.children=[];},
    setAttribute(attr, value){this.attributes[attr]=value;}};
}
function launch(storage) {
  const columns = [node('div'),node('div'),node('div')], button=node('button');
  const dialog={querySelectorAll:()=>columns, showModal(){this.open=true;}, close(){this.open=false;}};
  const document = {createElement:node, getElementById:id=>id==='fixtureLibraryNew'?button:dialog};
  const context=vm.createContext({window:{addEventListener(){}},document,console,localStorage:storage,fetchJSONWithFallback:async file=>{assert.equal(file,'json/fixture-library-baseline.json');return base;}});
  vm.runInContext(fs.readFileSync(path.join(root,'js/fixture-library-news.js'),'utf8'),context);
  return {api:context.window.LampyFixtureNews,button,dialog,columns};
}
function allText(n){return [n.textContent,...n.children.map(allText)].join(' ');}
(async()=>{
  const data=new Map(), storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};
  const settle=()=>new Promise(resolve=>setImmediate(resolve));
  const view=launch(storage), library={manufacturers:{Maker:[head]}};
  view.api.setCatalogue(library,['Maker']);await settle();
  assert.equal(view.button.hidden,true);
  const updated={manufacturers:{Maker:[revised],Other:[{fixture:'New head',modes:{Basic:10}}]}};
  view.api.setCatalogue(updated,['Maker','Other']);
  assert.equal(view.button.hidden,false);
  view.api.open();
  assert.equal(view.dialog.open,true);
  assert.match(allText(view.columns[2]),/12 → 13/);
  assert.match(allText(view.columns[2]),/Extended · Added mode/);
  view.columns[0].children[1].onclick();
  assert.match(allText(view.columns[1]),/New head/);
  assert.match(allText(view.columns[2]),/New fixture/);
  view.dialog.close();assert.equal(view.button.hidden,true);
  const reopened=launch(storage);
  reopened.api.setCatalogue(updated,['Maker','Other']);await settle();
  assert.equal(reopened.button.hidden,true,'opening the same catalogue again stays quiet');
  reopened.api.record('Maker','Head',snapshot(revised),revised);
  assert.equal(reopened.button.hidden,true,'identical imports are silent');
  reopened.api.record('Maker','Custom',null,{fixture:'Custom',modes:{Custom:2}});
  assert.equal(reopened.button.hidden,false);
  reopened.api.resetProject();
  assert.equal(reopened.button.hidden,true);
  console.log('PASS: library-only notices, incomplete loads, additions, corrections, split columns, saved acknowledgement and project-scoped changes.');
})().catch(err=>{console.error(err);process.exitCode=1;});
