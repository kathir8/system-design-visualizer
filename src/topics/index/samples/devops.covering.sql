-- Run once: psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f add-index.sql
CREATE INDEX CONCURRENTLY books_title_with_price ON books (title) INCLUDE (price);

-- Tidy up the table, so that PostgreSQL can answer from the index alone.
VACUUM ANALYZE books;

-- Is it used? Look for books_title_with_price in the answer.
EXPLAIN SELECT title, price FROM books WHERE title = 'Kite';
