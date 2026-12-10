"""Validate stored fixtures, including byte/definition comparison before source removal."""
import argparse, hashlib, json, pathlib, re, zipfile, xml.etree.ElementTree as ET
ROOT = pathlib.Path(__file__).resolve().parents[1]
def sha(data): return hashlib.sha256(data).hexdigest()
def tree(n): return {'tag':n.tag.split('}')[-1],'attrs':dict(n.attrib),'text':n.text or '', 'children':[tree(c) for c in n]}
def validate(sources=False):
    details = {}
    images = set()
    manifest=json.loads((ROOT/'json/fixture_image_manifest.json').read_text())
    hosted=manifest.get('hosted', {})
    image_manifest={**manifest['images'], **hosted}
    former_images={}
    for p in (ROOT/'json/fixture-details').rglob('*.json'):
        d=json.loads(p.read_text()); assert re.fullmatch(r'[0-9a-f]{64}',d['provenance']['sha256']), p
        assert re.fullmatch(r'json/fixture-details/[a-z0-9-]+/[a-z0-9-]+\.json',p.relative_to(ROOT).as_posix()), p
        assert not re.fullmatch(r'[0-9a-f]{64}',p.stem), p
        assert isinstance(d['modes'],list) and d['name'], p
        for m in d['modes']:
            assert m['name']==m['definition']['attrs']['Name'], p
            assert isinstance(m['channels'],int) and m['channels']>=0, p
            assert isinstance(m['parameters'],int) and m['parameters']>=0,p
        images.update([d['image']] if d['image'] else [])
        details[p.relative_to(ROOT).as_posix()]=d
    count=0
    referenced_details=set()
    for p in (ROOT/'json/fixtures').glob('*.json'):
        catalogue=json.loads(p.read_text())
        for f in catalogue['fixtures']:
            count+=1;assert 'gdtf' not in f,p
            if f['image']:
                images.add(f['image'])
                assert {'manufacturer':catalogue['manufacturer'],'fixture':f['fixture']} in image_manifest[f['image']]['fixtures'],(p,f['fixture'])
            if f.get('previousImage'):
                old='images/fixtures/'+f['previousImage']
                assert f['image'] in hosted and ((ROOT/old).is_file()==(old in manifest['images'])), old
                former_images[old]=hosted[f['image']]
            if f['image'] in hosted and f['details']:
                assert details[f['details']]['image']==f['image'],f['fixture']
            if f['details']:
                referenced_details.add(f['details'])
                d=details[f['details']];assert f['provenance']['sha256']==d['provenance']['sha256'],p
                for name,m in f['modes'].items():
                    if m.get('sourceMode'):
                        source=next(x for x in d['modes'] if x['name']==m['sourceMode'] and x['channels']==m.get('sourceChannels',m['channels']))
                        assert source['channels']==m.get('sourceChannels',m['channels']),(p,name)
                        assert source['parameters']==m['parameters'],(p,name)
            assert all(isinstance(m,dict) and m['channels']>=0 for m in f['modes'].values()),p
    assert referenced_details==set(details),'Unreferenced stored fixture definitions'
    for url,entry in hosted.items():
        from urllib.parse import urlsplit
        image, page=urlsplit(url),urlsplit(entry['productPage'])
        assert image.scheme==page.scheme=='https' and image.hostname and page.hostname, url
        domain=page.hostname.removeprefix('www.')
        assert image.hostname==domain or image.hostname.endswith('.'+domain), url
        assert not image.username and not image.password and image.path!=page.path, url
    for name in images-set(hosted):
        p=ROOT/name;assert p.is_file(),name
        assert re.fullmatch(r'images/fixtures/[a-z0-9-]+/[a-z0-9-]+\.(png|jpg|jpeg|webp|svg)',name),name
        assert not re.fullmatch(r'[0-9a-f]{64}',p.stem),name
        data=p.read_bytes()
        if p.suffix=='.png':assert data.startswith(b'\x89PNG\r\n\x1a\n'),name
        elif p.suffix in ('.jpg','.jpeg'):assert data.startswith(b'\xff\xd8\xff'),name
        elif p.suffix=='.webp':assert data[:4]==b'RIFF' and data[8:12]==b'WEBP',name
        elif p.suffix=='.svg':assert ET.fromstring(data).tag.split('}')[-1]=='svg',name
        assert name in image_manifest and sha(data)==image_manifest[name]['sha256'],name
    assert images==set(image_manifest),'Image manifest does not match fixture references'
    assert images-set(hosted)=={p.relative_to(ROOT).as_posix() for p in (ROOT/'images/fixtures').rglob('*') if p.is_file() and p.name!='.DS_Store'},'Unreferenced fixture artwork'
    if sources:
        audit=json.loads((ROOT/'outputs/fixture-data/extraction-audit.json').read_text())
        for a in audit['archives']:
            p=ROOT/a['source'];assert sha(p.read_bytes())==a['sha256'],p
            with zipfile.ZipFile(p) as z:
                assert z.testzip() is None,p
                xml=ET.fromstring(z.read(next(n for n in z.namelist() if n.lower().endswith('description.xml'))))
                modes=[tree(n) for n in xml.iter() if n.tag.split('}')[-1]=='DMXMode']
                assert modes==[m['definition'] for m in details[a['detail']]['modes']],p
                for key,tag in [('geometries','Geometries'),('physicalDescriptions','PhysicalDescriptions')]:
                    assert [tree(n) for n in xml.iter() if n.tag.split('}')[-1]==tag]==details[a['detail']][key],p
                archive_image_hashes={sha(z.read(n)) for n in z.namelist() if pathlib.Path(n).suffix.lower() in ('.png','.jpg','.jpeg','.webp','.svg')}
                for img in a['images']:
                    entry=former_images[img] if img in former_images else image_manifest[img]
                    if img not in former_images:assert sha((ROOT/img).read_bytes())==entry['sha256'],img
                    assert entry.get('sourceSha256',entry['sha256']) in archive_image_hashes,img
        assert len(audit['archives'])==len(list((ROOT/'gdtf').rglob('*.gdtf'))),'Unextracted source archive'
        print(f"Verified original CRCs, SHA-256, every mode definition and extracted artwork for {len(audit['archives'])} archives.")
    print(f'Validated {count} catalogue fixtures, {len(details)} stored definitions and {len(images)} referenced images.')
if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--sources',action='store_true');validate(parser.parse_args().sources)
