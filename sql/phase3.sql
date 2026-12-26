-- Apply once before enabling the Phase 3 form. Existing lead rows stay unchanged.
CREATE TABLE IF NOT EXISTS project_requests (
 lead_id TEXT PRIMARY KEY REFERENCES leads(id) ON DELETE CASCADE,
 service TEXT NOT NULL,
 urgency TEXT NOT NULL,
 budget TEXT NOT NULL,
 delivery TEXT NOT NULL,
 quote_hours INTEGER CHECK (quote_hours BETWEEN 1 AND 2000),
 quote_rate INTEGER CHECK (quote_rate BETWEEN 1 AND 1000000),
 quote_currency TEXT CHECK (quote_currency IN ('USD','INR')),
 quote_delivery TEXT,
 revision INTEGER NOT NULL DEFAULT 0
);
