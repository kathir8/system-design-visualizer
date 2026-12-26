BEGIN;
-- Do not wait for ever. After 5 seconds this ends with an error.
SET LOCAL lock_timeout = '5s';

-- Lock both rows, always in the same order.
SELECT name, balance FROM accounts
WHERE name IN ('Ravi', 'Meena')
ORDER BY name
FOR UPDATE;

UPDATE accounts SET balance = balance - 30 WHERE name = 'Ravi';
UPDATE accounts SET balance = balance + 30 WHERE name = 'Meena';
COMMIT;
