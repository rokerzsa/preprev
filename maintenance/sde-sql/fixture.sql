CREATE TABLE customers (
    id integer PRIMARY KEY,
    name text NOT NULL
);
CREATE TABLE orders (
    id integer PRIMARY KEY,
    customer_id integer REFERENCES customers,
    ordered_on date NOT NULL,
    status text NOT NULL CHECK (status IN ('paid', 'pending', 'cancelled')),
    total integer NOT NULL CHECK (total >= 0)
);
CREATE TABLE payments (
    id integer PRIMARY KEY,
    order_id integer NOT NULL REFERENCES orders,
    amount integer NOT NULL CHECK (amount > 0)
);
INSERT INTO customers VALUES (1,'Ada'), (2,'Ben'), (3,'Cora'), (4,'Ada');
INSERT INTO orders VALUES
    (10,1,'2026-01-01','paid',100),
    (11,1,'2026-01-02','paid',100),
    (12,1,'2026-01-02','pending',50),
    (13,2,'2026-01-02','paid',80),
    (14,2,'2026-01-03','cancelled',20),
    (15,NULL,'2026-01-03','paid',80),
    (16,4,'2026-01-03','pending',0);
INSERT INTO payments VALUES (101,10,40), (102,10,60), (103,11,100), (104,13,80), (105,15,80);
