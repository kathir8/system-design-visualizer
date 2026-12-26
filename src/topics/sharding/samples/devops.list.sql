-- Run this on the PostgreSQL server that the app talks to. The rows live on other servers.
-- Each server needs its own table first, and a way to log in (CREATE USER MAPPING).
CREATE EXTENSION postgres_fdw;
CREATE SERVER db1 FOREIGN DATA WRAPPER postgres_fdw OPTIONS (host 'db1', dbname 'food');
CREATE SERVER db2 FOREIGN DATA WRAPPER postgres_fdw OPTIONS (host 'db2', dbname 'food');
CREATE SERVER db3 FOREIGN DATA WRAPPER postgres_fdw OPTIONS (host 'db3', dbname 'food');

CREATE TABLE orders (company text, number bigint, name text) PARTITION BY LIST (company);

CREATE FOREIGN TABLE orders_1 PARTITION OF orders FOR VALUES IN ('Anbu', 'Kavi', 'Nila') SERVER db1;
CREATE FOREIGN TABLE orders_2 PARTITION OF orders FOR VALUES IN ('Selvi', 'Rani') SERVER db2;
CREATE FOREIGN TABLE orders_3 PARTITION OF orders FOR VALUES IN ('Malar') SERVER db3;

-- The list says that Malar is on db3.
SELECT * FROM orders WHERE company = 'Malar' AND number = 44;
