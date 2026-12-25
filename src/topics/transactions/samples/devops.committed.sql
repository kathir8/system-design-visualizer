-- This level is the normal one in PostgreSQL.
SHOW default_transaction_isolation;

BEGIN ISOLATION LEVEL READ COMMITTED;
UPDATE accounts SET balance = balance - 30 WHERE name = 'Ravi';
UPDATE accounts SET balance = balance + 30 WHERE name = 'Meena';
COMMIT;

-- One question sees one moment. Six questions would see six moments.
SELECT sum(balance) FROM accounts;
