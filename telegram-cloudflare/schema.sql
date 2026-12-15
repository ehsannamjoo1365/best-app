CREATE TABLE IF NOT EXISTS destinations (
  bot_id TEXT NOT NULL,
  chat_id TEXT NOT NULL,
  title TEXT NOT NULL,
  kind TEXT NOT NULL,
  added_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (bot_id, chat_id)
);

CREATE TABLE IF NOT EXISTS processed_updates (
  bot_id TEXT NOT NULL,
  update_id INTEGER NOT NULL,
  processed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (bot_id, update_id)
);

CREATE INDEX IF NOT EXISTS idx_processed_updates_time ON processed_updates(processed_at);


-- Fixed-window request counters for authenticated Telegram webhook traffic.
CREATE TABLE IF NOT EXISTS webhook_rate_limits (
  bot_id TEXT NOT NULL,
  window_start INTEGER NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 0 CHECK (request_count >= 0),
  PRIMARY KEY (bot_id, window_start)
);
