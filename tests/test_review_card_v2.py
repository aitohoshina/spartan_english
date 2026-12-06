"""Standalone regression against real learning.py and ability.py, no app or user data.

Run: python -m unittest discover -s tests -p test_review_card_v2.py -v
Missing, unused app dependencies are replaced only during isolated module loading.
"""
import copy
import importlib.util
import json
from pathlib import Path
import sqlite3
import sys
import types
import unittest
from unittest.mock import patch

import ability

ROOT = Path(__file__).resolve().parents[1]


def load_learning():
    # These imports are absent from the handoff; none is used by the train
    # packet/validation/import paths exercised here. No production stubs shipped.
    missing = {
        name: types.ModuleType(name)
        for name in ('auto_missions', 'theme_missions', 'pr47')
        if name not in sys.modules and importlib.util.find_spec(name) is None
    }
    spec = importlib.util.spec_from_file_location('_review_card_test_learning', ROOT / 'learning.py')
    module = importlib.util.module_from_spec(spec)
    with patch.dict(sys.modules, missing):
        spec.loader.exec_module(module)
    return module


learning = load_learning()


class ReviewCardV2Tests(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(':memory:')
        self.db.row_factory = sqlite3.Row
        self.addCleanup(self.db.close)
        self.db.executescript('''
            CREATE TABLE conversation_sessions (
                id TEXT PRIMARY KEY, ended_at REAL, analysis_status TEXT,
                hint_state_json TEXT
            );
            CREATE TABLE turns (
                id INTEGER PRIMARY KEY, session TEXT, role TEXT,
                start REAL, end REAL, text TEXT
            );
        ''')
        self.sid = 'chat-regression'
        self.db.execute('INSERT INTO conversation_sessions VALUES (?,?,?,?)',
                        (self.sid, 4, 'manual_done', json.dumps({'learning_targets': []})))
        self.db.executemany('INSERT INTO turns VALUES (?,?,?,?,?,?)', [
            (101, self.sid, 'SELF', 0, 1, 'I very much like playing soccer.'),
            (102, self.sid, 'PARTNER', 1, 2, 'That sounds fun.'),
            (103, self.sid, 'SELF', 2, 3, 'Yeah.'),
        ])
        learning.init(self.db)
        p = learning.packet(self.db, self.sid)
        ratings = {}
        for name in ability.DIMENSIONS:
            r = dict(score=0, reason_ja='テスト用', evidence_turn_ids=[],
                     strengths_ja=[], improvements_ja=['次回は具体的に話せ。'], improved_en=[])
            if name == 'grammar_accuracy':
                r.update(score=3, evidence_turn_ids=[101], breakdown={
                    'clauses': [{'turn_ids': [101], 'original': 'I very much like playing soccer.', 'correct': True}],
                    'complexity': 'simple', 'complexity_turn_ids': [], 'complexity_reason_ja': '単純な構文。'})
            else:
                r['breakdown'] = {
                    'criteria': {c: {'points': 0, 'opportunities': [], 'reason_ja': 'テスト用'}
                                 for c in ability.CRITERIA[name]},
                    'cap': {'opinion_expression': 'no_opinion', 'explanation_skill': 'no_explanation'}.get(name, 'none'),
                    'cap_reason_ja': 'テスト用'}
            ratings[name] = r
        self.data = {
            'schema_version': 2, 'session_id': self.sid, 'transcript_hash': p['transcript_hash'],
            'summary': {'overview_ja': 'テスト用総評', 'strengths_ja': [], 'priorities_ja': [], 'next_tasks_ja': []},
            'ability_analysis': {'rubric_version': 2, 'ratings': ratings},
            'coverage': [{'turn_ids': [101], 'status': 'issues', 'note_ja': '自然さ'},
                         {'turn_ids': [103], 'status': 'filler', 'note_ja': ''}],
            'findings': [{'id': 'F1', 'turn_ids': [101], 'kind': 'naturalness', 'category': 'collocation',
                          'confidence': 'high', 'original': 'I very much like playing soccer.',
                          'corrected': '', 'natural': 'I really like playing soccer.',
                          'translation_ja': 'サッカーをするのが大好きだ。',
                          'explanation_ja': '会話では really like を使うと自然だ。'}],
            'opportunities': [{'id': 'O1', 'partner_turn_ids': [102], 'self_turn_ids': [103],
                               'topic_ja': 'サッカー', 'reason_ja': '相手にも趣味を聞け。',
                               'response_en': 'Do you play soccer too?', 'response_ja': '君もサッカーをする？',
                               'follow_up_en': '', 'follow_up_ja': ''}],
            'explanation_rewrites': [], 'mission_results': [],
            'review_cards': [{'id': 'R1', 'type': 'sentence', 'front_ja': 'サッカーをするのが大好きだ。',
                              'answer_en': 'I really like playing soccer.', 'meaning_ja': 'サッカーをするのが大好きだ。',
                              'explanation_ja': 'really like を使え。', 'source_turn_ids': [101],
                              'source_ids': ['F1'], 'examples': [], 'alternatives': []}],
        }

    def import_ok(self, data):
        result = learning.import_result(self.db, data)
        self.assertFalse(result['duplicate'])
        self.assertEqual(learning.detail(self.db, self.sid)['analysis'], data)

    def test_naturalness_pronunciation_rejected_same_sentence_accepted(self):
        bad = copy.deepcopy(self.data)
        bad['review_cards'][0]['type'] = 'pronunciation'
        with self.assertRaisesRegex(ValueError, '発音候補はASR・言いよどみ・説明力の根拠が必要'):
            learning.import_result(self.db, bad)
        self.assertIsNone(learning.detail(self.db, self.sid)['analysis'])
        bad['review_cards'][0]['type'] = 'sentence'
        self.assertEqual(bad, self.data)
        self.import_ok(bad)

    def test_naturalness_all_non_pronunciation_types(self):
        for kind in ('sentence', 'pattern', 'vocabulary', 'conversation'):
            with self.subTest(kind=kind):
                d = copy.deepcopy(self.data)
                d['review_cards'][0]['type'] = kind
                self.import_ok(d)

    def test_pronunciation_accepted_for_each_allowed_kind(self):
        for kind in ('asr', 'hesitation', 'clarity'):
            with self.subTest(kind=kind):
                d = copy.deepcopy(self.data)
                d['findings'][0]['kind'] = kind
                d['review_cards'][0]['type'] = 'pronunciation'
                self.import_ok(d)

    def test_pronunciation_rejected_for_grammar_good_usage_and_opportunity_only(self):
        for kind in ('grammar', 'good_usage', 'opportunity'):
            with self.subTest(kind=kind):
                d = copy.deepcopy(self.data)
                d['review_cards'][0]['type'] = 'pronunciation'
                if kind == 'opportunity':
                    d['review_cards'][0].update(source_ids=['O1'], source_turn_ids=[102])
                else:
                    d['findings'][0]['kind'] = kind
                    if kind == 'grammar':
                        d['findings'][0]['corrected'] = 'I really like playing soccer.'
                    else:
                        d['coverage'][0]['status'] = 'ok'
                with self.assertRaisesRegex(ValueError, '発音候補はASR・言いよどみ・説明力の根拠が必要'):
                    learning.import_result(self.db, d)

    def test_reference_and_hash_guards(self):
        for field, value, message in (
            ('source_ids', ['missing'], '復習カードの参照が不正'),
            ('source_turn_ids', [999], '存在しない発言ID'),
            ('source_turn_ids', [102], '復習カードと根拠発言が一致しません'),
        ):
            with self.subTest(field=field, value=value):
                d = copy.deepcopy(self.data)
                d['review_cards'][0][field] = value
                with self.assertRaisesRegex(ValueError, message):
                    learning.import_result(self.db, d)
        d = copy.deepcopy(self.data)
        d['transcript_hash'] = 'stale'
        with self.assertRaisesRegex(ValueError, '元字幕または任務が異なります'):
            learning.import_result(self.db, d)
        d = copy.deepcopy(self.data)
        d['findings'][0]['turn_ids'] = [102]
        with self.assertRaisesRegex(ValueError, '話者違い'):
            learning.import_result(self.db, d)

    def test_ability_guards(self):
        d = copy.deepcopy(self.data)
        d['ability_analysis']['rubric_version'] = 1
        with self.assertRaisesRegex(ValueError, '旧採点基準'):
            learning.import_result(self.db, d)
        d = copy.deepcopy(self.data)
        d['ability_analysis']['ratings']['grammar_accuracy']['score'] = 10
        with self.assertRaisesRegex(ValueError, '固定基準と不一致'):
            learning.import_result(self.db, d)
        d = copy.deepcopy(self.data)
        b = d['ability_analysis']['ratings']['grammar_accuracy']['breakdown']
        b['clauses'].append(copy.deepcopy(b['clauses'][0]))
        with self.assertRaisesRegex(ValueError, '節が重複'):
            learning.import_result(self.db, d)
        d = copy.deepcopy(self.data)
        c = d['ability_analysis']['ratings']['question_skill']['breakdown']['criteria']['clear']
        c['opportunities'] = [{'turn_ids': [102], 'achieved': True, 'reason_ja': 'テスト'}]
        with self.assertRaisesRegex(ValueError, '成功はSELF根拠が必要'):
            learning.import_result(self.db, d)

    def test_unsupported_pass_and_duplicate_mission_rejected(self):
        self.db.execute('UPDATE conversation_sessions SET hint_state_json=? WHERE id=?',
                        (json.dumps({'learning_targets': [{'id': 'M1'}]}), self.sid))
        d = copy.deepcopy(self.data)
        d['transcript_hash'] = learning.packet(self.db, self.sid)['transcript_hash']
        m = {'mission_id': 'M1', 'status': 'pass', 'evidence_turn_ids': [],
             'checks': dict.fromkeys(('grammar', 'meaning', 'context', 'spontaneous', 'objective'), True),
             'reason_ja': 'テスト'}
        d['mission_results'] = [m]
        with self.assertRaisesRegex(ValueError, '合格の根拠が不足しています'):
            learning.import_result(self.db, d)
        m.update(status='not_attempted', checks=dict.fromkeys(m['checks'], None))
        d['mission_results'].append(copy.deepcopy(m))
        with self.assertRaisesRegex(ValueError, 'mission_id が重複'):
            learning.import_result(self.db, d)

    def test_coverage_and_duplicate_import_guards(self):
        d = copy.deepcopy(self.data)
        d['coverage'].append(copy.deepcopy(d['coverage'][0]))
        with self.assertRaisesRegex(ValueError, '確認済みSELF発言ID が重複'):
            learning.import_result(self.db, d)
        self.import_ok(self.data)
        self.assertTrue(learning.import_result(self.db, self.data)['duplicate'])
        self.assertEqual(len(learning.detail(self.db, self.sid)['versions']), 1)

    def test_schema_v2_structure(self):
        try:
            from jsonschema import Draft202012Validator
        except ImportError:
            self.skipTest('optional jsonschema package not installed')
        schema = json.loads((ROOT / 'analysis_schema.json').read_text(encoding='utf-8'))
        Draft202012Validator.check_schema(schema)
        Draft202012Validator(schema).validate(self.data)


if __name__ == '__main__':
    unittest.main()
