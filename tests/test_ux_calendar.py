import unittest
from datetime import datetime
from pathlib import Path
from html.parser import HTMLParser
import training_calendar as calendar

class UXTests(unittest.TestCase):
    def test_recent_days_contains_seven_calendar_dates_in_order(self):
        now=datetime(2026,11,25,12).timestamp()
        state={'training_calendar':{'first_date':'2026-11-20','daily_seconds':{'2026-11-21':420,'2026-11-25':120},'undated_seconds':20}}
        out=calendar.stats(state,now)
        self.assertEqual([x['date'] for x in out['recent_days']],[f'2026-11-{x}' for x in range(19,26)])
        self.assertEqual([x['seconds'] for x in out['recent_days']],[0,0,420,0,0,0,120])
        self.assertEqual(out['total_seconds'],560)
        self.assertEqual(out['today_seconds'],120)
    def test_main_has_single_conversation_button(self):
        class Buttons(HTMLParser):
            def __init__(self):super().__init__();self.ids=[]
            def handle_starttag(self,tag,attrs):
                if tag=='button':self.ids.append(dict(attrs).get('id'))
        p=Buttons();p.feed((Path(__file__).resolve().parents[1]/'web/index.html').read_text())
        self.assertEqual(p.ids.count('start'),1);self.assertNotIn('stop',p.ids)
