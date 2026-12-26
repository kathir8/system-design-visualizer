-- The snapshot is taken at the first question, and stays until the commit.
BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY;
SELECT name, balance FROM accounts ORDER BY name;

-- Other payments may be committed now. This question does not see them.
SELECT sum(balance) FROM accounts;
COMMIT;
