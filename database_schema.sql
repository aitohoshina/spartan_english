-- Reference schema of a new empty database. Do not execute against existing data.

CREATE TABLE clips(session TEXT PRIMARY KEY,path TEXT);

CREATE TABLE conversation_analyses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_id TEXT NOT NULL UNIQUE REFERENCES conversation_sessions(id),
      status TEXT NOT NULL DEFAULT 'pending',
      analysis_json TEXT NOT NULL DEFAULT '{}',
      error TEXT,
      created_at REAL NOT NULL,
      updated_at REAL NOT NULL
    );

CREATE TABLE conversation_partners (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      label TEXT NOT NULL UNIQUE,
      status TEXT NOT NULL CHECK(status IN ('new','known','unknown')),
      created_at REAL NOT NULL,
      last_seen_at REAL
    );

CREATE TABLE conversation_sessions (
      id TEXT PRIMARY KEY,
      started_at REAL NOT NULL,
      ended_at REAL,
      partner_id INTEGER REFERENCES conversation_partners(id),
      partner_status TEXT NOT NULL DEFAULT 'unknown' CHECK(partner_status IN ('new','known','unknown')),
      hint_state_json TEXT NOT NULL DEFAULT '{}',
      analysis_status TEXT NOT NULL DEFAULT 'pending',
      legacy INTEGER NOT NULL DEFAULT 0 CHECK(legacy IN (0,1))
    );

CREATE TABLE correction_records (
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

CREATE TABLE events(id INTEGER PRIMARY KEY AUTOINCREMENT,at REAL,text TEXT);

CREATE TABLE instant_drill_attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      drill_id INTEGER NOT NULL REFERENCES instant_drills(id),
      text TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('PASS','FAIL','HOLD')),
      feedback TEXT,
      created_at REAL NOT NULL
    );

CREATE TABLE instant_drill_attempts_v2 (
            attempt_id TEXT PRIMARY KEY, drill_id TEXT NOT NULL, source_session TEXT NOT NULL,
            round_id TEXT NOT NULL, mode TEXT NOT NULL, transcript TEXT NOT NULL,
            onset_seconds REAL, timing_uncertainty REAL NOT NULL,
            status TEXT NOT NULL CHECK(status IN ('PASS','FAIL','HOLD')),
            result_json TEXT NOT NULL, created_at REAL NOT NULL);

CREATE TABLE instant_drills (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      mission_id INTEGER,
      prompt_ja TEXT NOT NULL,
      expected_hint TEXT,
      created_at REAL NOT NULL
    , session_id TEXT);

CREATE TABLE judgment_revisions(id INTEGER PRIMARY KEY AUTOINCREMENT,attempt_id INTEGER NOT NULL,session_id TEXT NOT NULL,edits_json TEXT NOT NULL,before_json TEXT NOT NULL,after_json TEXT NOT NULL,created_at REAL NOT NULL);

CREATE TABLE judgments(id INTEGER PRIMARY KEY AUTOINCREMENT,session TEXT,mission INTEGER,self_id INTEGER,status TEXT,reason TEXT,ord TEXT,at REAL);

CREATE TABLE mastery_rule_meta(key TEXT PRIMARY KEY,value TEXT NOT NULL);

CREATE TABLE mission_attempts (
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

CREATE TABLE mission_mastery (
      mission_id INTEGER PRIMARY KEY,
      mastery_level INTEGER NOT NULL DEFAULT 0 CHECK(mastery_level BETWEEN 0 AND 3),
      level1_completed_at REAL,
      level2_completed_at REAL,
      level3_completed_at REAL,
      next_review_at REAL,
      review_interval_stage INTEGER NOT NULL DEFAULT 0,
      updated_at REAL NOT NULL
    );

CREATE TABLE review_queue (
      mission_id INTEGER PRIMARY KEY,
      next_review_at REAL NOT NULL,
      needs_review INTEGER NOT NULL DEFAULT 1 CHECK(needs_review IN (0,1)),
      reason TEXT,
      updated_at REAL NOT NULL
    );

CREATE TABLE state(id INTEGER PRIMARY KEY,data TEXT);

CREATE TABLE turns(id INTEGER PRIMARY KEY AUTOINCREMENT,session TEXT,role TEXT,start REAL,end REAL,text TEXT,selected TEXT,hidden TEXT);

CREATE INDEX idx_attempts_mission_stage ON mission_attempts(mission_id, attempt_stage, created_at);

CREATE INDEX idx_attempts_session ON mission_attempts(session_id, created_at);

CREATE INDEX idx_review_due ON review_queue(needs_review, next_review_at);

CREATE INDEX idx_revision_session ON judgment_revisions(session_id,id);

CREATE INDEX instant_drill_attempts_v2_lookup ON instant_drill_attempts_v2(drill_id,created_at);

PRAGMA user_version=1;
