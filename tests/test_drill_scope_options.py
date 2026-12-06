import unittest
from html.parser import HTMLParser
from pathlib import Path
from weakness_review import LABELS

ROOT=Path(__file__).resolve().parents[1]
class Options(HTMLParser):
    def __init__(self):
        super().__init__();self.values={};self.current=None
    def handle_starttag(self,tag,attrs):
        if tag=='option':self.current=dict(attrs).get('value');self.values[self.current]=''
    def handle_data(self,data):
        if self.current is not None:self.values[self.current]+=data
    def handle_endtag(self,tag):
        if tag=='option':self.current=None

class DrillScopeTests(unittest.TestCase):
    def test_named_weaknesses_match_backend(self):
        parser=Options();parser.feed((ROOT/'instant_drills_v2/web/index.html').read_text())
        self.assertEqual(parser.values,{'latest':'最新の会話','all':'すべての問題',**{'weakness:'+k:v for k,v in LABELS.items()}})
    def test_no_generic_weakness_label(self):
        self.assertNotIn('選択した弱点',(ROOT/'instant_drills_v2/web/app.js').read_text())
