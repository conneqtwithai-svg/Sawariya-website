CREATE TABLE IF NOT EXISTS enquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    enquiry_id TEXT NOT NULL UNIQUE,

    full_name TEXT NOT NULL,

    email TEXT NOT NULL,

    company TEXT,

    service TEXT NOT NULL,

    budget TEXT,

    timeline TEXT,

    message TEXT NOT NULL,

    status TEXT NOT NULL DEFAULT 'new',

    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_enquiries_email
ON enquiries(email);

CREATE INDEX IF NOT EXISTS idx_enquiries_status
ON enquiries(status);

CREATE INDEX IF NOT EXISTS idx_enquiries_created_at
ON enquiries(created_at);