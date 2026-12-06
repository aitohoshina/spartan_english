import unittest
from unittest.mock import patch
import engine, batch_review

class CoachVoiceTests(unittest.TestCase):
    def test_review_and_missions_have_voice(self):
        for prompt in (engine.JUDGE, engine.ANALYZE):
            self.assertIn(engine.COACH_VOICE, prompt)
            self.assertIn('〜せよ', prompt)
            self.assertIn('Preserve exact transcript quotes', prompt)
        self.assertIn('Japanese coaching: short, strict commands',batch_review.PROMPT)
        self.assertIn('Preserve exact transcript quotes',batch_review.PROMPT)
    def test_exam_voice_does_not_change_rubric(self):
        self.assertIn(engine.COACH_VOICE, engine.EXAM_RUBRIC)
        self.assertIn('0-20', engine.EXAM_RUBRIC)
    def test_audio_feedback_voice(self):
        with patch.object(engine, 'api', return_value={'score':3,'reason':'発音を改善せよ。'}) as mock:
            engine.pronunciation(b'fake')
        self.assertIn(engine.COACH_VOICE, mock.call_args.args[0])
    def test_learner_friendly_tense_label(self):
        from weakness_review import LABELS, categories
        self.assertEqual(LABELS['tense'], '時制')
        self.assertIn('tense', categories(['aspect'], 'other_grammar'))
