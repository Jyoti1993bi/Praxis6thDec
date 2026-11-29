CREATE TABLE IF NOT EXISTS contact_inquiries (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(254) NOT NULL,
    company VARCHAR(120) NOT NULL DEFAULT '',
    service VARCHAR(80) NOT NULL,
    message TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'new',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT contact_inquiries_status_check CHECK (status IN ('new', 'in_progress', 'closed'))
);

CREATE INDEX IF NOT EXISTS contact_inquiries_created_at_idx
    ON contact_inquiries (created_at DESC);
