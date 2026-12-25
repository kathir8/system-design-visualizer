-- Run once: psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f add-index.sql
CREATE INDEX CONCURRENTLY books_writer_price ON books (writer, price);

-- Count again, so that PostgreSQL can make a good guess.
ANALYZE books;

-- Is it used? Look for books_writer_price in the answer.
EXPLAIN SELECT title, price FROM books WHERE writer = 'Meena' AND price <= 80 ORDER BY price;
