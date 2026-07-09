CREATE TABLE sales_notes (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    customer_id INTEGER,
    project_id INTEGER,
    next_action TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
