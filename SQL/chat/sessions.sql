CREATE TABLE chat_sessions (
                               id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                               user_id TEXT NOT NULL,
                               created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
