"""Validate stored fixtures, including byte/definition comparison before source removal."""
import argparse, hashlib, json, pathlib, re, zipfile, xml.etree.ElementTree as ET
ROOT = pathlib.Path(__file__).resolve().parents[1]
# Media hosts used by the reviewed manufacturer and supplier product galleries.
PHOTO_CDNS = {
    ('norcostco.com', 'cdn11.bigcommerce.com'): '/s-benuoohm6l/images/stencil/728x728/products/9813/16341/',
    ('handheldfilms.com', 'cdn.sanity.io'): '/images/34a9bdip/production/',
    ('yunchang-sh.com', '26203655.s21i.faiusr.com'): '/4/ABUIABAEGAAg3b6MiQYoyNiVsAcwoAY4oAY.png',
    ('en.audiofanzine.com', 'medias.audiofanzine.com'): '/images/normal/martin-mac-250-123570.jpg',
    ('gearclubdirect.com', 'cdn11.bigcommerce.com'): '/s-e6kwfh/',
    ('roxxlight.com', 'd33howksrrrp7h.cloudfront.net'): '/wp-content/uploads/2023/06/200930_ROXX_E-SHOW_Main_MF_off_005.jpg',
    ('tmb.com', 'gdtf-share.com'): (
        '/images/fixtures/36616_BA4D95CAE8EBE977.png',
        '/images/fixtures/36616_C8B7F7DCAA52EF2F.png',
    ),
    ('coloursound.com', 'static.wixstatic.com'): '/media/cf9a35_',
    ('gearsource.com', 'sharetribe.imgix.net'): '/653f6985-d80a-45ef-b0d6-9412d2305b81/',
    ('accled.fr', 'static.wixstatic.com'): '/media/178194_',
    ('hs-hire.co.uk', 'i0.wp.com'): '/www.hs-hire.co.uk/wp-content/uploads/',
    ('stagelighting.ru', 'cdn.insales-shop.ru'): ('/images/products/1/549/324567589/', '/r/3PlReGF2MZU/rs:fit:570:570:1/q:80/plain/images/products/1/3032/324561880/'),
    ('eventprogear.com', 'static.wixstatic.com'): '/media/fa6a0a_',
    ('goknight.com', 'cdn11.bigcommerce.com'): '/s-dd19b/',
    ('menziebz.ch', 'menziebz.cstatic.com'): '/media/',
    ('phantomdynamics.com', 'cdn11.bigcommerce.com'): '/s-if8arfen/',
    ('shop.etcconnect.com', 'cdn11.bigcommerce.com'): '/s-cr8amw/',
    ('stagegear.co.uk', 'cdn.ecommercedns.uk'): '/files/2/252792/',
    ('store.monkeywrenchpro.com', 'cdn11.bigcommerce.com'): '/s-kwym88rop/',
    ('stormlighting.co.uk', 'cdn.storm.rent'): '/content/',
    ('thomann.co.uk', 'thumbs.static-thomann.de'): '/thumb/padthumb600x600/pics/bdb/',
    ('prolight.co.uk', 'plcgd-prolight-gob2b.b-cdn.net'): '/imagecache/',
    ('mdgfog.com', 'mdgfog.s3.amazonaws.com'): '/uploads/',
    ('martin.com', 'adn.harmanpro.com'): '/product_attachments/product_attachments/',
}
# Individually verified photos with a separate reference page or no supplier gallery.
DIRECT_SUBMISSIONS = {
    'https://adn.harmanpro.com/productattachment/14663/product_attachment/vert_medium-240b0b9623d103808aec2c0024a3ab88.webp': ('Martin', 'MAC Quantum XIP', 'https://www.martin.com/en-US/products/mac-quantum-xip'),
    'https://www.adorama.com/images/Large/et7400a1182.jpg': ('ETC', 'Selador Vivid Fire 21', 'https://www.bhphotovideo.com/c/product/781136-REG/ETC_7400A1182_Selador_Vivid_Fire_LED.html'),
    'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh1msl5OEim4uRefQg0IDWLTjRP4nr-7sTpYNJhgSeUr_uuq7NnPf3JU2niiihH_rvVlckF5rwvw-JjeTm3BtaiDO3vAVLZ03L9oNfIbElMTsjVGuaSlreNFbIjKPWdP9YgqlrUE2zH1jM/s1600/RGB+patches.jpg': ('Generic', 'Generic RGB', None),
    'https://m.media-amazon.com/images/I/81V88CTKHgL.jpg': ('Generic', 'Omni', 'https://www.av-iq.com/avcat/ctl1642/index.cfm?manufacturer=lowel-light-manufacturing&product=o1-10'),
}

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
    catalogue_images_by_detail={}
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
            if f['details']:
                catalogue_images_by_detail.setdefault(f['details'],set()).add(f['image'])
                d=details[f['details']];assert f['provenance']['sha256']==d['provenance']['sha256'],p
                for name,m in f['modes'].items():
                    if m.get('sourceMode'):
                        source=next(x for x in d['modes'] if x['name']==m['sourceMode'] and x['channels']==m.get('sourceChannels',m['channels']))
                        assert source['channels']==m.get('sourceChannels',m['channels']),(p,name)
                        # A GDTF can include visualisation-only virtual controls that
                        # do not count towards the reviewed console capacity value.
                        assert source['parameters']==m.get('sourceParameters',m['parameters']),(p,name)
            assert all(isinstance(m,dict) and m['channels']>=0 for m in f['modes'].values()),p
    assert set(catalogue_images_by_detail)==set(details),'Unreferenced stored fixture definitions'
    for detail_path,photos in catalogue_images_by_detail.items():
        # Fixture Information selects the catalogue variant before the shared definition's default.
        if any(photo in hosted for photo in photos):
            assert details[detail_path]['image'] in photos,detail_path
    for url,entry in hosted.items():
        from urllib.parse import urlsplit
        if url in DIRECT_SUBMISSIONS:
            manufacturer, fixture, reference = DIRECT_SUBMISSIONS[url]
            assert entry['fixtures'] == [{'manufacturer': manufacturer, 'fixture': fixture}], url
            assert entry.get('productPage') == reference, url
            continue
        image, page=urlsplit(url),urlsplit(entry['productPage'])
        assert image.scheme==page.scheme=='https' and image.hostname and page.hostname, url
        domain=page.hostname.removeprefix('www.')
        cdn_path=PHOTO_CDNS.get((domain,image.hostname))
        assert image.hostname==domain or image.hostname.endswith('.'+domain) or (cdn_path and image.path.startswith(cdn_path)), url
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
