ALTER TABLE order_header ALTER COLUMN fulfilment_mode SET NOT NULL;
ALTER TABLE order_header DROP CONSTRAINT mode_present;
