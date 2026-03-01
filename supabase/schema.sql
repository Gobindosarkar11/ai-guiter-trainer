-- Users Table
CREATE TABLE users (
  id UUID REFERENCES auth.users PRIMARY KEY,
  email TEXT UNIQUE,
  skill_level TEXT,
  streak_days INT DEFAULT 0,
  total_practice_minutes INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Practice Sessions
CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  session_date TIMESTAMPTZ DEFAULT NOW(),
  duration_minutes INT,
  accuracy_score DECIMAL, -- 0 to 100
  speed_bpm INT,
  ai_feedback_summary TEXT
);

-- Targeted Struggles (For Personalization)
CREATE TABLE user_struggles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  chord_or_transition TEXT, -- e.g., "F_Major" or "C_to_G"
  fail_count INT DEFAULT 0,
  last_failed_at TIMESTAMPTZ,
  is_resolved BOOLEAN DEFAULT FALSE
);
