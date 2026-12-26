-- Run this on the PostgreSQL server that the app talks to. The rows live on other servers.
-- Each server needs its own table first, and a way to log in (CREATE USER MAPPING).
CREATE EXTENSION postgres_fdw;
CREATE SERVER db1 FOREIGN DATA WRAPPER postgres_fdw OPTIONS (host 'db1', dbname 'food');
CREATE SERVER db2 FOREIGN DATA WRAPPER postgres_fdw OPTIONS (host 'db2', dbname 'food');
CREATE SERVER db3 FOREIGN DATA WRAPPER postgres_fdw OPTIONS (host 'db3', dbname 'food');

CREATE FOREIGN TABLE users (id bigint, name text) SERVER db1;
CREATE FOREIGN TABLE orders (number bigint, user_id bigint) SERVER db2;
CREATE FOREIGN TABLE photos (id bigint, user_id bigint, file text) SERVER db3;

-- Two kinds in one question: two servers have to answer.
SELECT users.name FROM orders JOIN users ON users.id = orders.user_id WHERE orders.number = 44;
