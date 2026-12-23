UPDATE order_header SET fulfilment_mode='ship' WHERE id=701 AND fulfilment_mode IS NULL;
ALTER TABLE order_header
  ADD CONSTRAINT mode_domain CHECK (fulfilment_mode IN ('ship','pickup')) NOT VALID,
  ADD CONSTRAINT mode_present CHECK (fulfilment_mode IS NOT NULL) NOT VALID;
