CREATE TABLE chat_messages (
                               id BIGSERIAL PRIMARY KEY,
                               session_id UUID NOT NULL REFERENCES chat_sessions(id) ON DELETE CASCADE,
                               role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
                               content TEXT NOT NULL,
                               created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
