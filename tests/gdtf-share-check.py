"""Run with python3 tests/gdtf-share-check.py. Uses synthetic Share revisions."""
import io
import json
import runpy
import tempfile
import unittest
from email.message import Message
from pathlib import Path
from urllib.request import HTTPSHandler, build_opener
from urllib.response import addinfourl

ROOT = Path(__file__).resolve().parents[1]
checker = runpy.run_path(str(ROOT / 'scripts/check-gdtf-share.py'))
compare = checker['compare']
fixture = {'fixture': 'Tour Head', 'modes': {'One': 4, 'Two': {'channels': 4, 'displayName': 'One'},
                                            'Lampy alias': {'channels': 8, 'sourceMode': 'Three'}}}
fixtures = [('Maker', fixture, {'Tour Head', 'Tour Head (XL)'})]


def revision(**fields):
    return dict({'manufacturer': 'Maker', 'fixture': 'TH', 'LongName': 'Tour Head (XL)', 'rid': 7,
                 'uuid': 'fixture-uuid', 'lastModified': '100', 'uploader': 'Manuf.',
                 'revision': '<Release>', 'modes': [{'name': ' One ', 'dmxfootprint': '4'},
                 {'name': 'Three', 'dmxfootprint': 9}, {'name': 'Four', 'dmxfootprint': 4}]}, **fields)


class ShareChecks(unittest.TestCase):
    def test_approved_counts_and_separate_address_blocks(self):
        reviews = json.loads((ROOT / 'scripts/gdtf-share-reviews.json').read_text())
        approved = reviews['reviewedCounts']
        modes = {r['mode']: r['lampy'] for r in approved}
        fixture = {'fixture': 'Super Dotline', 'modes': modes}
        local = [('ACME', fixture, {'Super Dotline'})]
        remote = revision(manufacturer='ACME', fixture='Super Dotline', rid=107883,
                          modes=[{'name': key, 'dmxfootprint': 8} for key in modes])
        rows = list(compare(local, [remote], approved))
        self.assertEqual([r[2] for r in rows], ['Reviewed — keep Lampy count'] * 2)
        for changed in [dict(remote, rid=107884),
                        dict(remote, modes=[{'name': key, 'dmxfootprint': 9} for key in modes])]:
            self.assertEqual([r[2] for r in compare(local, [changed], approved)], ['Channel count differs'] * 2)
        with tempfile.TemporaryDirectory() as tmp:
            report = checker['write_report'](Path(tmp), rows, reviews['trackedSplitModes']).read_text()
            self.assertIn('8 + 100 channels', report)
            self.assertIn('8 + 160 channels', report)

    def test_mode_identity_and_revision_choice(self):
        sources = [revision(rid=5,lastModified='10'), revision(), revision(rid=8,uploader='User',lastModified='200')]
        rows = list(compare(fixtures, sources))
        self.assertTrue(all('RID 7' in row[-1] and 'Manuf.' in row[-1] for row in rows))
        self.assertEqual({row[3]: row[2:3] + row[4:6] for row in rows}, {
            'One': ('Exact match','4','4'), 'Two': ('Only in Lampy','4',''),
            'Lampy alias → Three': ('Channel count differs','8','9'), 'Four': ('Only on Share','','4')})
        with tempfile.TemporaryDirectory() as tmp:
            report = checker['write_report'](Path(tmp), rows).read_text()
            self.assertIn('&lt;Release&gt;', report)
            self.assertIn('Channel count differs (1)', report)

    def test_unresolved_and_invalid_matches(self):
        for other in [revision(uuid='unrelated',rid=8), revision(rid=8)]:
            row, = compare(fixtures,[revision(),other])
            self.assertEqual(row[2], 'Review fixture identity')
            self.assertIn('RID 7',row[-1])
            self.assertIn('RID 8',row[-1])
        row, = compare(fixtures,[revision(manufacturer='Other')])
        self.assertEqual(row[2], 'No fixture name match')
        row, = compare(fixtures,[revision(modes=[])])
        self.assertEqual(row[2], 'Review empty Share mode list')
        duplicate = revision(modes=[{'name':'One','dmxfootprint':4}]*2)
        self.assertIn('Review duplicate mode',[r[2] for r in compare(fixtures,[duplicate])])
        with self.assertRaises(ValueError):
            list(compare(fixtures,[revision(modes=[{'name':'One','dmxfootprint':None}])]))

    def test_new_revision_renamed_the_same_fixture(self):
        renamed = revision(fixture='Production head', LongName='Production XL', rid=15, lastModified='200')
        rows = list(compare(fixtures, [revision(), renamed]))
        self.assertTrue(all('Production head' in row[-1] and 'RID 15' in row[-1] for row in rows))

    def test_login_and_list_use_one_ephemeral_session(self):
        calls = []
        class MockShare(HTTPSHandler):
            def https_open(self, request):
                headers = Message()
                calls.append((request.selector,request.get_method(),request.data,request.get_header('Cookie')))
                if request.selector.endswith('/login.php'):
                    headers['Set-Cookie'] = 'session=mock; Path=/apis/public; Secure'
                    data = {'result':True}
                else:
                    data = {'result':True,'list':[revision()]}
                reply = addinfourl(io.BytesIO(json.dumps(data).encode()),headers,request.full_url,200)
                reply.msg = 'OK'
                return reply
        jar = checker['CookieJar']()
        opener = build_opener(checker['NoRedirect'](), checker['HTTPCookieProcessor'](jar), MockShare())
        self.assertEqual(checker['fetch_revisions']('tester','test password',opener),[revision()])
        self.assertEqual(calls[0][:2],('/apis/public/login.php','POST'))
        self.assertEqual(json.loads(calls[0][2]),{'user':'tester','password':'test password'})
        self.assertEqual(calls[1],('/apis/public/getList.php','GET',None,'session=mock'))

    def test_full_local_catalogue(self):
        library = list(checker['catalogue'](ROOT))
        self.assertGreater(len(library), 0)
        target = next(f for maker,f,names in library if maker == 'Ayrton' and f['fixture']=='Zonda 9 FX')
        sample = revision(manufacturer='Ayrton',fixture=target['fixture'],modes=[
            {'name':'Extended Pixel 1 + Liquid','dmxfootprint':1770},
            {'name':'Extended Pixel 2 + Liquid','dmxfootprint':1769}])
        rows = list(compare(library,[sample]))
        self.assertIn(('Extended Pixel 1 + Liquid','1770','1770'),[r[3:6] for r in rows if r[2]=='Exact match'])
        self.assertIn(('Extended Pixel 2 + Liquid','1770','1769'),[r[3:6] for r in rows if r[2]=='Channel count differs'])


if __name__ == '__main__':
    unittest.main()
