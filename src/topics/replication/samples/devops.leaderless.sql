-- PostgreSQL has no leaderless mode. Cassandra has one, so this is for cqlsh.
CREATE KEYSPACE homes WITH replication =
  {'class': 'NetworkTopologyStrategy', 'datacenter1': 3};
CREATE TABLE homes.houses (id int PRIMARY KEY, tenant text);

CONSISTENCY QUORUM
INSERT INTO homes.houses (id, tenant) VALUES (3, 'Meena');
SELECT tenant FROM homes.houses WHERE id = 3;
