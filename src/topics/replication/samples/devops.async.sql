-- PostgreSQL, on the primary
-- Back to the default: the list of replicas to wait for is empty,
-- so "done" comes at once.
ALTER SYSTEM RESET synchronous_standby_names;
SELECT pg_reload_conf();

-- How far behind is each replica?
SELECT application_name, state, replay_lag
FROM pg_stat_replication;
