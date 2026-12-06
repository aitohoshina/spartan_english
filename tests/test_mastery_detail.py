import unittest, json, tempfile, os
from pathlib import Path
from unittest.mock import patch
from app import App
from curriculum import MISSIONS
from batch_review import PROMPT

class DetailTests(unittest.TestCase):
    def test_translation(self):
        self.assertEqual(len(MISSIONS),190)
        self.assertEqual(MISSIONS[2]['objective'],'〜で育った。／〜しながら育った。')
        self.assertTrue(all('〜' in m['objective'] or '…' in m['objective'] or m['id'] in (98,99,100) for m in MISSIONS[:120] if m['phrase']))
    def test_history_progress(self):
        with tempfile.TemporaryDirectory() as tmp, patch('app.Audio'),patch('app.threading.Thread'):
            a=App(os.path.join(tmp,'x.db'))
            try:
                a.select([3]);
                for n,stage,meaning,ja in [(1,1,'Chiba','千葉で育った'),(2,2,'Chiba','理由'),(3,3,'Chiba','具体例')]:
                    sid='chat-a' if n>=4 else f'chat-{n}'
                    a.db.execute("INSERT OR IGNORE INTO conversation_sessions(id,started_at,ended_at) VALUES(?,?,?)",(sid,1,2))
                    a.db.execute("INSERT INTO turns(id,session,role,start,end,text,selected,hidden) VALUES(?,?,?,?,?,?,?,?)",(n,sid,"SELF",1,2,"I grew up ...","[3]","[3]" if stage==3 else "[]"))
                    a.mastery.record_attempt(dict(status='PASS',semantic_summary=meaning,content_ja=ja,evidence_ids=[n]),3,sid,None,stage,{'id':n,'text':'I grew up ...'},stage!=3)
                s=a.snapshot();h=s['success_history'][3]
                self.assertEqual(s['mastery'][3]['lv2_successes'],1)
                self.assertEqual(s['mastery'][3]['lv3_successes'],1)
                self.assertEqual([len(h[str(i)]) for i in (1,2,3)],[1,1,1])
                self.assertEqual(h['2'][0]['stage'],2)
                self.assertEqual(h['3'][0]['stage'],3)
            finally:a.db.close()
    def test_ui(self):
        js=(Path(__file__).resolve().parents[1]/'web/app.js').read_text()
        self.assertIn('実際に使った英文',js);self.assertIn('successContent(id,i,h)',js);self.assertIn('英文を見ずに、理由と具体例まで文法ミスや言いよどみなく伝えよ',js)
        self.assertNotIn('○',js);self.assertNotIn('⚪',js);self.assertNotIn('Lv.1含む',js)
        self.assertIn('actual_phrase',PROMPT)
