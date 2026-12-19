-- Apply to D1 only after reviewing the deployment plan.
CREATE TABLE IF NOT EXISTS adult_series (
  id TEXT PRIMARY KEY, title TEXT NOT NULL, synopsis TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT 'en', rating TEXT NOT NULL DEFAULT '18+',
  status TEXT NOT NULL DEFAULT 'draft', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS adult_episodes (
  id TEXT PRIMARY KEY, series_id TEXT NOT NULL REFERENCES adult_series(id),
  episode_number INTEGER NOT NULL CHECK (episode_number BETWEEN 1 AND 3),
  title TEXT NOT NULL, runtime_seconds INTEGER NOT NULL DEFAULT 240 CHECK (runtime_seconds > 0),
  language TEXT NOT NULL DEFAULT 'en', access_tier TEXT NOT NULL CHECK (access_tier IN ('free','vip')),
  synopsis TEXT NOT NULL, content_warnings TEXT NOT NULL DEFAULT '', script TEXT NOT NULL,
  captions TEXT NOT NULL DEFAULT '', thumbnail_key TEXT, video_key TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','reviewed','published','blocked')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, UNIQUE(series_id, episode_number)
);
CREATE TABLE IF NOT EXISTS adult_access_decisions (
  telegram_user_id TEXT PRIMARY KEY, age_assurance_status TEXT NOT NULL DEFAULT 'unverified',
  country_code TEXT NOT NULL DEFAULT '', allowed INTEGER NOT NULL DEFAULT 0 CHECK (allowed IN (0,1)),
  checked_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS adult_vip_entitlements (
  telegram_user_id TEXT PRIMARY KEY, provider TEXT NOT NULL, provider_reference TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL CHECK (status IN ('active','expired','revoked','pending')),
  valid_until TEXT, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_adult_episodes_series_status ON adult_episodes(series_id, status, episode_number);