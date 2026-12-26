-- Run this on the PostgreSQL server that the app talks to. The rows live on other servers.
-- Each server needs its own table first, and a way to log in (CREATE USER MAPPING).
CREATE EXTENSION postgres_fdw;
CREATE SERVER db1 FOREIGN DATA WRAPPER postgres_fdw OPTIONS (host 'db1', dbname 'food');
CREATE SERVER db2 FOREIGN DATA WRAPPER postgres_fdw OPTIONS (host 'db2', dbname 'food');
CREATE SERVER db3 FOREIGN DATA WRAPPER postgres_fdw OPTIONS (host 'db3', dbname 'food');

CREATE TABLE orders (region text, number bigint, name text) PARTITION BY LIST (region);

CREATE FOREIGN TABLE orders_india PARTITION OF orders FOR VALUES IN ('india') SERVER db1;
CREATE FOREIGN TABLE orders_europe PARTITION OF orders FOR VALUES IN ('europe') SERVER db2;
CREATE FOREIGN TABLE orders_america PARTITION OF orders FOR VALUES IN ('america') SERVER db3;

-- Without the region, all three servers would be asked.
SELECT * FROM orders WHERE region = 'india' AND number = 44;
