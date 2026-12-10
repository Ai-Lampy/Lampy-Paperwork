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
function launch(storage, globals = {}) {
  const columns = [node('div'),node('div'),node('div')], button=node('button');
  const dialog={querySelectorAll:()=>columns, showModal(){this.open=true;}, close(){this.open=false;}};
  const document = {createElement:node, getElementById:id=>id==='fixtureLibraryNew'?button:dialog};
  const context=vm.createContext({document,console,LampyFixturePhotos:require('../js/fixture-photos.js'),localStorage:storage,addEventListener(){},fetchFixtureCatalogueJSON:async file=>{assert.equal(file,'json/fixture-library-baseline.json');return base;},...globals});
  context.window=context;
  vm.runInContext(fs.readFileSync(path.join(root,'js/fixture-library-news.js'),'utf8'),context);
  return {api:context.window.LampyFixtureNews,button,dialog,columns,context};
}
function allText(n){return [n.textContent,...n.children.map(allText)].join(' ');}
async function checkReleaseCatalogue(storage) {
  const version=require('../js/app-version.json').version;
  const manifestPath='json/fixture_library_manifest.json', makerPath='json/fixtures/ayrton.json';
  const baselinePath='json/fixture-library-baseline.json';
  const manifest=require('../json/fixture_library_manifest.json');
  const assets={
    [manifestPath]:{...manifest,manufacturers:manifest.manufacturers.filter(m=>m.name==='Ayrton')},
    [makerPath]:require('../'+makerPath),
    [baselinePath]:{Ayrton:baseline.Ayrton}
  };
  const requests=[];
  // Reproduce an already-open session still controlled by the previous release's worker.
  const scope='https://example.test/paperwork/', handlers={}, cache=new Map();
  cache.set(scope+'offline-manifest.json',{sharedBase:'./',assets:Object.keys(assets).map(url=>({url}))});
  const oldAyrton=structuredClone(assets[makerPath]);
  oldAyrton.fixtures.find(f=>f.fixture===ayrton.fixture).modes.Extended.channels=174;
  cache.set(scope+makerPath,oldAyrton);
  const worker=fs.readFileSync(path.join(root,'js/sw.js'),'utf8').replace("const VERSION='"+version+"'","const VERSION='previous'");
  vm.runInNewContext(worker,{URL,Response,self:{registration:{scope},location:new URL(scope),
    addEventListener:(name,fn)=>{handlers[name]=fn;}},
    caches:{open:async()=>({match:async key=>cache.has(String(key))?Response.json(cache.get(String(key))):undefined})},
    fetch:async request=>Response.json(assets[new URL(request.url).pathname.slice('/paperwork/'.length)])});
  async function viaWorker(file){
    let response;
    handlers.fetch({request:{url:new URL(file,scope).href,method:'GET',mode:'cors'},respondWith:p=>{response=p;}});
    return (await response).json();
  }
  assert.equal((await viaWorker(makerPath)).fixtures.find(f=>f.fixture===ayrton.fixture).modes.Extended.channels,174);
  const view=launch(storage,{VERSION:version,FIXTURE_PATCH_REFERENCE_URL:manifestPath,
    fixturePatchReference:{},repositoryFixturePatchReference:{},
    migrateProjectPatchModeNames:()=>false,refreshPatchShortNamesFromReference(){},
    fetchJSONWithFallback:async file=>{
      const url=new URL(file,'https://example.test/');
      requests.push([url.pathname.slice(1),url.searchParams.get('v')]);
      return viaWorker(file);
    }});
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  for(const name of ['normaliseAssetPath','normalisePatchMode','normaliseFixtureModeAliases','normaliseFixtureList',
    'normaliseFixtureManufacturerPayload','fixtureReferenceFilePath','fetchFixtureCatalogueJSON','loadSplitFixturePatchReference','loadFixturePatchReference']){
    const start=html.search(new RegExp('^(?:async )?function '+name+'\\(','m'));
    assert(start>=0,name);
    const next=html.slice(start+1).search(/^(?:async )?function /m);
    vm.runInContext(html.slice(start,start+1+next),view.context);
  }
  await view.context.loadFixturePatchReference();
  await new Promise(resolve=>setImmediate(resolve));
  assert.deepEqual(requests, [manifestPath,makerPath,baselinePath].map(p=>[p,version]));
  assert.equal(view.button.hidden,false,'The published Magic Blade Neo correction must reach the toolbar');
  view.api.open();
  const magicBlade = view.columns[1].children.find(button => button.textContent === 'Magic Blade Neo');
  assert.ok(magicBlade, 'Magic Blade Neo must appear in the fixture list');
  magicBlade.onclick();
  assert.match(allText(view.columns[2]),/Extended · Channels · 174 → 175/);
}
(async()=>{
  const data=new Map(), storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};
  await checkReleaseCatalogue(storage);
  data.clear();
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

// Photo hosting does not create a library notice. Old shared paths retain
// their per-model identity when two fixtures move to different photos.
{
  const photos = require('../js/fixture-photos.js');
  const old = 'images/fixtures/maker/shared.png';
  const fixtures = ['First','Second'].map(name => ({
    fixture:name, image:'https://manufacturer.example/'+name+'.png', previousImage:'maker/shared.png'
  }));
  photos.setCatalogue({Maker:fixtures});
  for (const f of fixtures) {
    assert.equal(photos.resolve(old, 'Maker', f.fixture), f.image);
    assert.equal(photos.resolve(f.image), f.image);
    assert.deepEqual(snapshot(f), snapshot({...f, previousImage:'', image:old}));
  }
  assert.equal(photos.resolve(old,'Other','First'), old);
  assert.equal(photos.resolve('javascript:alert(1)'), '');
  assert.equal(photos.resolve(''), '');
}
