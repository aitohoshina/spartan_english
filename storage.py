"""SQLite schema and data access for the V2 mastery system.

The original JSON state and its legacy tables are intentionally retained.  This
module only adds tables and imports a read-only copy of historic achievements,
so a failed migration can never erase training history.
"""
import json
import time
from mastery_rules import rebuild


SCHEMA_VERSION = 1
VALID_STATUSES = ("PASS", "FAIL", "HOLD", "DUPLICATE", "SKIP")


def _json(value, fallback):
    try:
        return json.loads(value) if value else fallback
    except (TypeError, ValueError):
        return fallback


def migrate(db, legacy_state):
    """Create V2 tables and import legacy PASS history exactly once."""
    db.execute("PRAGMA foreign_keys=ON")
    current = db.execute("PRAGMA user_version").fetchone()[0]
    if current >= SCHEMA_VERSION:
        return
    db.executescript("""
    CREATE TABLE IF NOT EXISTS conversation_partners (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      label TEXT NOT NULL UNIQUE,
      status TEXT NOT NULL CHECK(status IN ('new','known','unknown')),
      created_at REAL NOT NULL,
      last_seen_at REAL
    );
    CREATE TABLE IF NOT EXISTS conversation_sessions (
      id TEXT PRIMARY KEY,
      started_at REAL NOT NULL,
      ended_at REAL,
      partner_id INTEGER REFERENCES conversation_partners(id),
      partner_status TEXT NOT NULL DEFAULT 'unknown' CHECK(partner_status IN ('new','known','unknown')),
      hint_state_json TEXT NOT NULL DEFAULT '{}',
      analysis_status TEXT NOT NULL DEFAULT 'pending',
      legacy INTEGER NOT NULL DEFAULT 0 CHECK(legacy IN (0,1))
    );
    CREATE TABLE IF NOT EXISTS mission_mastery (
      mission_id INTEGER PRIMARY KEY,
      mastery_level INTEGER NOT NULL DEFAULT 0 CHECK(mastery_level BETWEEN 0 AND 3),
      level1_completed_at REAL,
      level2_completed_at REAL,
      level3_completed_at REAL,
      next_review_at REAL,
      review_interval_stage INTEGER NOT NULL DEFAULT 0,
      updated_at REAL NOT NULL
    );
    CREATE TABLE IF NOT EXISTS mission_attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      mission_id INTEGER NOT NULL,
      session_id TEXT REFERENCES conversation_sessions(id),
      partner_id INTEGER REFERENCES conversation_partners(id),
      self_turn_id INTEGER,
      evidence_ids TEXT NOT NULL DEFAULT '[]',
      attempt_stage INTEGER NOT NULL CHECK(attempt_stage BETWEEN 1 AND 3),
      status TEXT NOT NULL CHECK(status IN ('PASS','FAIL','HOLD','DUPLICATE','SKIP')),
      grammar_ok INTEGER, naturalness_ok INTEGER, meaning_ok INTEGER,
      context_ok INTEGER, objective_ok INTEGER, asr_uncertain INTEGER,
      original_text TEXT, corrected_text TEXT,
      error_types TEXT NOT NULL DEFAULT '[]',
      semantic_category TEXT, semantic_summary TEXT,
      reason TEXT, training_instruction TEXT,
      evaluation_json TEXT NOT NULL DEFAULT '{}',
      hint_visible INTEGER NOT NULL DEFAULT 1 CHECK(hint_visible IN (0,1)),
      credited INTEGER NOT NULL DEFAULT 0 CHECK(credited IN (0,1)),
      legacy INTEGER NOT NULL DEFAULT 0 CHECK(legacy IN (0,1)),
      created_at REAL NOT NULL,
      updated_at REAL NOT NULL,
      UNIQUE(mission_id, self_turn_id, attempt_stage)
    );
    CREATE TABLE IF NOT EXISTS conversation_analyses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_id TEXT NOT NULL UNIQUE REFERENCES conversation_sessions(id),
      status TEXT NOT NULL DEFAULT 'pending',
      analysis_json TEXT NOT NULL DEFAULT '{}',
      error TEXT,
      created_at REAL NOT NULL,
      updated_at REAL NOT NULL
    );
    CREATE TABLE IF NOT EXISTS correction_records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_id TEXT REFERENCES conversation_sessions(id),
      turn_id INTEGER,
      mission_id INTEGER,
      original_text TEXT NOT NULL,
      corrected_text TEXT NOT NULL,
      japanese_translation TEXT,
      error_types TEXT NOT NULL DEFAULT '[]',
      explanation TEXT,
      category TEXT,
      occurrence_key TEXT UNIQUE,
      created_at REAL NOT NULL,
      updated_at REAL NOT NULL
    );
    CREATE TABLE IF NOT EXISTS review_queue (
      mission_id INTEGER PRIMARY KEY,
      next_review_at REAL NOT NULL,
      needs_review INTEGER NOT NULL DEFAULT 1 CHECK(needs_review IN (0,1)),
      reason TEXT,
      updated_at REAL NOT NULL
    );
    CREATE TABLE IF NOT EXISTS instant_drills (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      mission_id INTEGER,
      prompt_ja TEXT NOT NULL,
      expected_hint TEXT,
      created_at REAL NOT NULL
    );
    CREATE TABLE IF NOT EXISTS instant_drill_attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      drill_id INTEGER NOT NULL REFERENCES instant_drills(id),
      text TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('PASS','FAIL','HOLD')),
      feedback TEXT,
      created_at REAL NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_attempts_mission_stage ON mission_attempts(mission_id, attempt_stage, created_at);
    CREATE INDEX IF NOT EXISTS idx_attempts_session ON mission_attempts(session_id, created_at);
    CREATE INDEX IF NOT EXISTS idx_review_due ON review_queue(needs_review, next_review_at);
    """)
    _import_legacy(db, legacy_state)
    db.execute(f"PRAGMA user_version={SCHEMA_VERSION}")
    db.commit()


def _import_legacy(db, state):
    """Map old achievements to L1/L2 without claiming any L3 achievement."""
    now = time.time()
    progress = state.get("progress", {}) if isinstance(state, dict) else {}
    for raw_id, record in progress.items():
        try:
            mission_id = int(raw_id)
        except (TypeError, ValueError):
            continue
        passes = record.get("passes", []) if isinstance(record, dict) else []
        if not isinstance(passes, list):
            passes = []
        distinct = set()
        for p in passes:
            if not isinstance(p, dict):
                continue
            session_id = str(p.get("session") or "legacy-unknown")
            at = float(p.get("at") or now)
            db.execute("""INSERT OR IGNORE INTO conversation_sessions
                (id,started_at,ended_at,partner_status,legacy) VALUES(?,?,?,?,1)""",
                (session_id, at, at, "unknown"))
            meaning = str(p.get("meaning") or p.get("text") or "")
            normalized = " ".join(meaning.lower().split())
            if normalized:
                distinct.add(normalized)
            self_turn_id = p.get("self_id")
            # A legacy turn id can collide across imported records; retain the
            # record with a null id if necessary rather than overwrite it.
            try:
                db.execute("""INSERT OR IGNORE INTO mission_attempts
                  (mission_id,session_id,self_turn_id,evidence_ids,attempt_stage,status,
                   semantic_category,semantic_summary,reason,evaluation_json,credited,legacy,created_at,updated_at)
                  VALUES(?,?,?,?,?,'PASS',?,?,?,?,?,1,1,?,?)""",
                  (mission_id, session_id, self_turn_id, "[]", 1,
                   str(p.get("topic")) if p.get("topic") is not None else None,
                   meaning, "V1の合格履歴を移行", "{}", at, at))
            except Exception:
                db.execute("""INSERT INTO mission_attempts
                  (mission_id,session_id,self_turn_id,evidence_ids,attempt_stage,status,
                   semantic_category,semantic_summary,reason,evaluation_json,credited,legacy,created_at,updated_at)
                  VALUES(?,?,NULL,'[]',1,'PASS',?,?,?,'{}',1,1,?,?)""",
                  (mission_id, session_id,
                   str(p.get("topic")) if p.get("topic") is not None else None,
                   meaning, "V1の合格履歴を移行", at, at))
        level = 2 if len(distinct) >= 3 else 1 if passes else 0
        db.execute("""INSERT OR IGNORE INTO mission_mastery
          (mission_id,mastery_level,level1_completed_at,level2_completed_at,updated_at)
          VALUES(?,?,?,?,?)""", (mission_id, level,
            now if level >= 1 else None, now if level >= 2 else None, now))


class MasteryStore:
    """V2 persistence rules. It never writes the legacy JSON progress field."""
    def __init__(self, db):
        self.db = db

    def mastery(self, mission_id):
        row = self.db.execute("SELECT * FROM mission_mastery WHERE mission_id=?", (mission_id,)).fetchone()
        return dict(row) if row else {"mission_id": mission_id, "mastery_level": 0, "next_review_at": None}

    def all_mastery(self):
        return {r["mission_id"]: dict(r) for r in self.db.execute("SELECT * FROM mission_mastery")}

    def attempts(self, mission_id, stage=None):
        query = "SELECT * FROM mission_attempts WHERE mission_id=?"
        args = [mission_id]
        if stage:
            query += " AND attempt_stage=?"; args.append(stage)
        query += " ORDER BY created_at,id"
        return [dict(r) for r in self.db.execute(query, args)]

    def due_reviews(self, now=None, limit=2):
        now = time.time() if now is None else now
        return [r["mission_id"] for r in self.db.execute(
            "SELECT mission_id FROM review_queue WHERE needs_review=1 AND next_review_at<=? ORDER BY next_review_at LIMIT ?", (now, limit))]

    def record_attempt(self, result, mission_id, session_id, partner_id, stage, turn, hint_visible, commit=True):
        """Persist a structured evaluation and update only the earned stage."""
        status = result.get("status") if result.get("status") in VALID_STATUSES else "HOLD"
        now = time.time()
        evidence = result.get("evidence_ids") if isinstance(result.get("evidence_ids"), list) else []
        bool_fields = ("grammar_ok", "naturalness_ok", "meaning_ok", "context_ok", "objective_ok", "asr_uncertain")
        values = [1 if result.get(k) is True else 0 if result.get(k) is False else None for k in bool_fields]
        self_turn_id = turn.get("id") if turn else None
        cursor=self.db.execute("""INSERT INTO mission_attempts
          (mission_id,session_id,partner_id,self_turn_id,evidence_ids,attempt_stage,status,
          grammar_ok,naturalness_ok,meaning_ok,context_ok,objective_ok,asr_uncertain,
          original_text,corrected_text,error_types,semantic_category,semantic_summary,reason,
          training_instruction,evaluation_json,hint_visible,credited,legacy,created_at,updated_at)
          VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,0,?,?)
          ON CONFLICT(mission_id,self_turn_id,attempt_stage) DO UPDATE SET
          status=excluded.status,grammar_ok=excluded.grammar_ok,naturalness_ok=excluded.naturalness_ok,
          meaning_ok=excluded.meaning_ok,context_ok=excluded.context_ok,objective_ok=excluded.objective_ok,
          asr_uncertain=excluded.asr_uncertain,original_text=excluded.original_text,corrected_text=excluded.corrected_text,error_types=excluded.error_types,
          semantic_category=excluded.semantic_category,semantic_summary=excluded.semantic_summary,reason=excluded.reason,
          training_instruction=excluded.training_instruction,evaluation_json=excluded.evaluation_json,evidence_ids=excluded.evidence_ids,updated_at=excluded.updated_at""",
          (mission_id, session_id, partner_id, self_turn_id, json.dumps(evidence), stage, status,
           *values, str(result.get("actual_phrase") or result.get("original_text") or (turn or {}).get("text", "")), str(result.get("corrected_text") or ""),
           json.dumps(result.get("error_types") if isinstance(result.get("error_types"), list) else []),
           str(result.get("semantic_category") or ""), str(result.get("semantic_summary") or result.get("meaning") or ""),
           str(result.get("reason_ja") or result.get("reason") or ""),
           str(result.get("training_instruction_ja") or result.get("order") or ""),
           json.dumps(result, ensure_ascii=False), 1 if hint_visible else 0,
           0, now, now))
        rebuild(self.db, mission_id)
        if commit:self.db.commit()
        return cursor.lastrowid
