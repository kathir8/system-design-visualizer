-- PostgreSQL, on the primary
-- Wait for one of the two replicas. The quicker one is enough.
ALTER SYSTEM SET synchronous_standby_names = 'ANY 1 (copy2, copy3)';
-- Wait until the change is on the disk of that replica.
ALTER SYSTEM SET synchronous_commit = 'on';
SELECT pg_reload_conf();
