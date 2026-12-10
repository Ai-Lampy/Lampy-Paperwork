const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const {readDocumentation,validateDocumentation}=require('./release-documentation.cjs');
validateDocumentation(readDocumentation(root));
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)])}
const version=html.match(/const VERSION='([^']+)'/)[1];assert(html.includes('<title>Lampy Paperwork V'+version+'</title>'));assert(fs.readFileSync(path.join(root,'CHANGELOG.md'),'utf8').includes('V'+version));
for(const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){const src=match[1].match(/src="([^"]+)"/);new vm.Script(src?fs.readFileSync(path.join(root,src[1].split('?')[0]),'utf8'):match[2])}
assert.equal(JSON.parse(fs.readFileSync(path.join(root,'js/app-version.json'),'utf8')).version,version,'Update metadata must match the app release');
const workerSource=fs.readFileSync(path.join(root,'js/sw.js'),'utf8');
new vm.Script(workerSource);
assert.equal(workerSource.match(/const VERSION='([^']+)'/)[1],version,'Offline worker must match the app release');
assert(!/js\/account-/.test(html),'Retired account scripts must not load');
const shareConfig=JSON.parse(fs.readFileSync(path.join(root,'js/patch-sharing-config.json'),'utf8'));
assert.equal(new URL(shareConfig.apiURL).protocol,'https:');
for(const match of html.matchAll(/<script src="js\/[^"]+\?v=([^"]+)"/g))assert.equal(match[1],version,'Script cache version must match release');
let count=0;
function validateFixtureManifest(manifest,catalogues){
  assert.equal(manifest.format,'lampy-fixture-library-v2');
  assert.equal(manifest.baseUrl,'json/fixtures/');
  assert(Array.isArray(manifest.manufacturers),'Missing fixture manufacturers');
  const names=new Set(),files=new Set(),available=new Map(catalogues.map(item=>[item.file,item.manufacturer]));
  for(const entry of manifest.manufacturers){
    assert(typeof entry.name==='string'&&entry.name.trim(),'Missing manufacturer name');
    assert(typeof entry.file==='string'&&/^[^/\\]+\.json$/.test(entry.file),'Invalid fixture catalogue path');
    const name=entry.name.toLowerCase(),file=entry.file.toLowerCase();
    assert(!names.has(name),'Duplicate fixture manufacturer: '+entry.name);
    assert(!files.has(file),'Duplicate fixture catalogue: '+entry.file);
    assert(available.has(entry.file),'Missing fixture catalogue: '+entry.file);
    assert.equal(available.get(entry.file),entry.name,'Fixture manufacturer mismatch: '+entry.file);
    names.add(name);files.add(file);
  }
  for(const item of catalogues)assert(files.has(item.file.toLowerCase()),'Unregistered fixture catalogue: '+item.file);
}
const fixtureDirectory=path.join(root,'json/fixtures');
validateFixtureManifest(JSON.parse(fs.readFileSync(path.join(root,'json/fixture_library_manifest.json'),'utf8')),fs.readdirSync(fixtureDirectory).filter(file=>file.endsWith('.json')).map(file=>({file,manufacturer:JSON.parse(fs.readFileSync(path.join(fixtureDirectory,file),'utf8')).manufacturer})));
function refs(value){if(Array.isArray(value))return value.forEach(refs);if(value&&typeof value==='object')return Object.values(value).forEach(refs);if(typeof value!=='string')return;let ref=value;if(ref.startsWith('fixtures/')&&ref.endsWith('.gdtf'))ref='gdtf/'+ref;if(/^(images|json|gdtf|info_txt)\//.test(ref)&&!ref.includes('://'))assert(fs.existsSync(path.join(root,ref)),'Missing asset: '+ref)}
const CableCatalogue=require('../js/cable-catalogue.js');
const cableManifestPath=path.join(root,'json/cable/manifest.json');
const cableEntries=CableCatalogue.manifest(JSON.parse(fs.readFileSync(cableManifestPath,'utf8')));
let unavailableCatalogues=0;
for(const entry of cableEntries){const file=path.join(root,entry.file);if(!fs.existsSync(file)){assert(entry.optional,'Missing required cable catalogue: '+entry.file);unavailableCatalogues++;continue}const catalogue=CableCatalogue.normalise(JSON.parse(fs.readFileSync(file,'utf8')));assert.equal(catalogue.vendor.toLowerCase(),entry.vendor.toLowerCase(),'Cable vendor mismatch: '+entry.file)}
// The baseline records historical values, including artwork that may have since been removed.
const fixtureBaselinePath=path.join(root,'json/fixture-library-baseline.json');
for(const file of walk(path.join(root,'json')).filter(f=>f.endsWith('.json'))){const data=JSON.parse(fs.readFileSync(file,'utf8'));if(file===cableManifestPath){cableEntries.filter(entry=>!entry.optional||fs.existsSync(path.join(root,entry.file))).forEach(entry=>refs(entry.file))}else if(file!==fixtureBaselinePath)refs(data);count++}
for(const file of walk(path.join(root,'info_txt')).filter(f=>f.endsWith('.json')))JSON.parse(fs.readFileSync(file,'utf8'));
assert(!/on(?:click|change|input)="[^"\n]*escapeAttr\(/.test(html),'HTML encoding used inside JavaScript handler');
console.log(`PASS: V${version}, script syntax, ${count} JSON references and local asset paths`);
if(unavailableCatalogues)console.log(`INFO: ${unavailableCatalogues} optional vendor cable catalogues are not supplied; the app will show unavailable status.`);

require('child_process').execFileSync('python3',[path.join(__dirname,'validate-fixture-data.py')],{stdio:'inherit'});
