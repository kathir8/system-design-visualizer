-- Ravi and Meena must keep 100 together. Ravi pays 60 to Devi.
BEGIN ISOLATION LEVEL SERIALIZABLE;
WITH taken AS (
  UPDATE accounts SET balance = balance - 60
  WHERE name = 'Ravi'
    AND (SELECT sum(balance) FROM accounts WHERE name IN ('Ravi', 'Meena')) >= 160
  RETURNING name
)
UPDATE accounts SET balance = balance + 60
WHERE name = 'Devi' AND EXISTS (SELECT 1 FROM taken);
-- Error 40001 means: somebody else was in the way. Run all of it again.
COMMIT;
