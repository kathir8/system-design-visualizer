-- PostgreSQL knows this name, but it never shows changes without a commit.
-- Here it works just like READ COMMITTED.
BEGIN ISOLATION LEVEL READ UNCOMMITTED;
SELECT sum(balance) FROM accounts;
COMMIT;

-- PostgreSQL has another way to a rough number: about how many rows there are.
ANALYZE accounts;
SELECT reltuples::bigint AS about FROM pg_class
WHERE oid = 'accounts'::regclass;
