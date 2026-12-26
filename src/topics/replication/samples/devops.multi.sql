-- PostgreSQL 16 or newer. Both databases need wal_level = logical.
-- On database 1. Do the same on database 2, with the names the other way round.
CREATE PUBLICATION from_db1 FOR TABLE houses;

CREATE SUBSCRIPTION db1_gets_db2
  CONNECTION 'host=db2 dbname=homes user=copier'
  PUBLICATION from_db2
  WITH (origin = none, copy_data = false);
