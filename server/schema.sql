-- Esboço PostgreSQL para a futura migração do armazenamento local.
CREATE TABLE IF NOT EXISTS players (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  display_name VARCHAR(80) NOT NULL,
  avatar VARCHAR(16) NOT NULL DEFAULT '🥑',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS recipes (
  id VARCHAR(80) PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  module VARCHAR(40) NOT NULL,
  content JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS player_activity (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  action_key VARCHAR(180) NOT NULL,
  label VARCHAR(180) NOT NULL,
  points INTEGER NOT NULL DEFAULT 0 CHECK (points >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (player_id, action_key)
);

CREATE TABLE IF NOT EXISTS weekly_menus (
  player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  week_start DATE NOT NULL,
  meals JSONB NOT NULL DEFAULT '{}',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (player_id, week_start)
);
