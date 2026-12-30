CREATE TABLE accounts (
    id integer PRIMARY KEY,
    balance integer NOT NULL CHECK (balance >= 0),
    version integer NOT NULL DEFAULT 4
);
INSERT INTO accounts (id, balance) VALUES (1, 100), (2, 20);

CREATE TABLE stock (
    sku text PRIMARY KEY,
    available integer NOT NULL CHECK (available >= 0)
);
INSERT INTO stock VALUES ('A', 1);

CREATE TABLE jobs (
    id integer PRIMARY KEY,
    status text NOT NULL CHECK (status IN ('ready', 'running', 'done')),
    created_at timestamptz NOT NULL,
    lease_until timestamptz,
    generation integer NOT NULL DEFAULT 0
);
INSERT INTO jobs (id, status, created_at) VALUES
    (1, 'ready', TIMESTAMPTZ '2026-01-01 09:00:00+00'),
    (2, 'ready', TIMESTAMPTZ '2026-01-01 09:01:00+00');

CREATE TABLE incoming (
    id integer PRIMARY KEY,
    quantity integer NOT NULL CHECK (quantity > 0)
);
