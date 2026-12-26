-- Run this on the PostgreSQL server that the app talks to. The rows live on other servers.
-- Each server needs its own table first, and a way to log in (CREATE USER MAPPING).
CREATE EXTENSION postgres_fdw;
CREATE SERVER db1 FOREIGN DATA WRAPPER postgres_fdw OPTIONS (host 'db1', dbname 'food');
CREATE SERVER db2 FOREIGN DATA WRAPPER postgres_fdw OPTIONS (host 'db2', dbname 'food');
CREATE SERVER db3 FOREIGN DATA WRAPPER postgres_fdw OPTIONS (host 'db3', dbname 'food');

CREATE TABLE orders (number bigint, name text) PARTITION BY HASH (number);

CREATE FOREIGN TABLE orders_1 PARTITION OF orders FOR VALUES WITH (MODULUS 3, REMAINDER 0) SERVER db1;
CREATE FOREIGN TABLE orders_2 PARTITION OF orders FOR VALUES WITH (MODULUS 3, REMAINDER 1) SERVER db2;
CREATE FOREIGN TABLE orders_3 PARTITION OF orders FOR VALUES WITH (MODULUS 3, REMAINDER 2) SERVER db3;

-- With the shard key, only one server is asked.
SELECT * FROM orders WHERE number = 44;
