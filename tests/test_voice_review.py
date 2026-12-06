"""Voice review matching, scheduling, and manual replacement regressions."""
import json
import sqlite3
import unittest
from unittest.mock import patch
import learning

class VoiceReviewTests(unittest.TestCase):
    def setUp(self):
        self.db=sqlite3.connect(':memory:');self.db.row_factory=sqlite3.Row
        self.addCleanup(self.db.close);learning.init(self.db)
        body={'answer_en':"I don't like cold weather."}
        self.db.execute('INSERT INTO learning_analyses VALUES(1,?,?,?,?,?)',('chat-1','fp','hash','{}',1))
        self.db.execute('INSERT INTO learning_active VALUES(?,?)',('chat-1',1))
        self.db.execute('INSERT INTO learning_cards VALUES(1,?,?,?,?,?,?)',('card',json.dumps(body),2,10,'learning',10))
        self.db.execute('INSERT INTO learning_card_sources VALUES(1,1)');self.db.commit()
    def test_matching(self):
        for actual in ("I DON'T like cold weather", 'i don’t like cold weather!'):
            self.assertEqual(learning.spoken_key(actual),learning.spoken_key("I don't like cold weather."))
        for actual in ('I do not like cold weather.', 'I like cold weather.', "I don't like the cold weather.", "I don't like cold weather um", '', "I don't like weather cold", 'I dont like cold weather'):
            self.assertNotEqual(learning.spoken_key(actual),learning.spoken_key("I don't like cold weather."))
    def test_auto_result_and_manual_override_once(self):
        with patch('learning.time.time',return_value=100):
            r=learning.answer(self.db,1,"I don't like cold weather!")
        self.assertEqual(r['rating'],'good');self.assertEqual(r['card']['level'],3)
        with patch('learning.time.time',return_value=200):
            a=learning.rate(self.db,1,'again',r['event_id']);b=learning.rate(self.db,1,'good',r['event_id']);c=learning.rate(self.db,1,'good',r['event_id'])
        self.assertEqual(a['card']['level'],0);self.assertEqual(a['card']['due_at'],700)
        self.assertEqual(b['card'],r['card']);self.assertEqual(c['card'],r['card'])
        self.assertEqual(self.db.execute('SELECT COUNT(*) FROM learning_review_events').fetchone()[0],1)
    def test_wrong_then_correct_and_stale_event(self):
        with patch('learning.time.time',return_value=100):r=learning.answer(self.db,1,'')
        self.assertEqual(r['rating'],'again');self.assertEqual(r['card']['level'],0)
        corrected=learning.rate(self.db,1,'good',r['event_id']);self.assertEqual(corrected['card']['level'],3)
        learning.answer(self.db,1,'wrong')
        with self.assertRaises(ValueError):learning.rate(self.db,1,'good',r['event_id'])
    def test_migration_preserves_existing_events(self):
        self.db.execute('INSERT INTO learning_review_events(card_id,rating,at) VALUES(1,\'good\',20)');self.db.commit()
        learning.init(self.db)
        self.assertEqual(self.db.execute('SELECT COUNT(*) FROM learning_review_events').fetchone()[0],1)
        self.assertEqual(learning.card_rows(self.db)[0]['level'],2)
