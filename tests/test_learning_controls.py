import unittest
from pathlib import Path


class LearningControlTests(unittest.TestCase):
    def test_active_conversation_controls_are_not_locked_by_background_ui_work(self):
        js = (Path(__file__).resolve().parents[1] / 'web' / 'learning.js').read_text()
        self.assertIn("$('stop').disabled=$('cancel').disabled=!manual", js)
        self.assertIn("$('stop').onclick=stopConversation;$('cancel').onclick=cancelConversation", js)

    def test_cancel_uses_the_recording_session_and_recovers_the_ui(self):
        js = (Path(__file__).resolve().parents[1] / 'web' / 'learning.js').read_text()
        self.assertIn("async function cancelConversation(){const active=state?.active", js)
        self.assertIn("await post('cancel',{sid:active.id})", js)
        self.assertIn("priorManual=null;await poll();await refresh()", js)

    def test_history_dismissal_keeps_the_underlying_learning_data(self):
        root = Path(__file__).resolve().parents[1]
        js = (root / 'web' / 'learning.js').read_text()
        source = (root / 'learning.py').read_text()
        self.assertIn('data-dismiss-session', js)
        self.assertIn("post('learning/dismiss-session'", js)
        self.assertIn("meta['learning_dismissed']=True", source)
        self.assertIn("sessions=[s for s in sessions if not metadata(s).get('learning_dismissed')]", source)

