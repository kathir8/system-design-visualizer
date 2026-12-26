-- PostgreSQL, on the primary: remember what copy2 still needs
SELECT pg_create_physical_replication_slot('copy2', true);

-- On the replica: false on the primary, true here
SELECT pg_is_in_recovery();
-- This gives an error on the replica, because it is read-only
UPDATE houses SET tenant = 'Meena' WHERE id = 3;

-- The primary has stopped for good? Then make this replica the new one.
SELECT pg_promote();
