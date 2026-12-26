-- PostgreSQL, on the primary
-- Wait for both replicas.
ALTER SYSTEM SET synchronous_standby_names = 'FIRST 2 (copy2, copy3)';
-- Wait until questions on these replicas can see the change.
ALTER SYSTEM SET synchronous_commit = 'remote_apply';
SELECT pg_reload_conf();

SELECT application_name, sync_state
FROM pg_stat_replication;
