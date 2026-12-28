CREATE TABLE IF NOT EXISTS inventory (
    sku VARCHAR(16) PRIMARY KEY,
    available INT NOT NULL CHECK (available >= 0)
);

INSERT INTO inventory (sku, available)
SELECT 'LAST', 1 WHERE NOT EXISTS (SELECT 1 FROM inventory WHERE sku = 'LAST');
INSERT INTO inventory (sku, available)
SELECT 'BATCH', 1000 WHERE NOT EXISTS (SELECT 1 FROM inventory WHERE sku = 'BATCH');

CREATE TABLE IF NOT EXISTS checkout_order (
    id VARCHAR(36) PRIMARY KEY,
    request_key VARCHAR(80) NOT NULL UNIQUE,
    sku VARCHAR(16) NOT NULL REFERENCES inventory (sku),
    status VARCHAR(16) NOT NULL CHECK (status IN ('QUEUED', 'PROCESSING', 'COMPLETED')),
    lose_receipt BOOLEAN NOT NULL,
    accepted_ms BIGINT NOT NULL,
    first_claim_ms BIGINT,
    completed_ms BIGINT
);

CREATE INDEX IF NOT EXISTS checkout_queue ON checkout_order (status, accepted_ms, id);

-- The simulator commits this separately from the checkout completion update.
CREATE TABLE IF NOT EXISTS simulated_payment (
    intent_id VARCHAR(36) PRIMARY KEY REFERENCES checkout_order (id),
    receipt VARCHAR(44) NOT NULL
);
