ALTER TABLE accounts ADD COLUMN IF NOT EXISTS version integer NOT NULL DEFAULT 1;

-- First we read, without a lock: both have 100, and both are version 1.
SELECT name, balance, version FROM accounts WHERE name IN ('Ravi', 'Meena');

-- Later we save, but only if both are still version 1.
DO $$
DECLARE changed integer;
BEGIN
  UPDATE accounts
  SET balance = CASE name WHEN 'Ravi' THEN 70 ELSE 130 END, version = version + 1
  WHERE name IN ('Ravi', 'Meena') AND version = 1;
  GET DIAGNOSTICS changed = ROW_COUNT;
  IF changed <> 2 THEN
    RAISE EXCEPTION 'Somebody was faster. Read again and start over.';
  END IF;
END $$;
