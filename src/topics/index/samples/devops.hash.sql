-- Run once: psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f add-index.sql
CREATE INDEX CONCURRENTLY books_title_hash ON books USING hash (title);

-- Count again, so that PostgreSQL can make a good guess.
ANALYZE books;

-- Is it used? Look for books_title_hash in the answer.
EXPLAIN SELECT title, price FROM books WHERE title = 'Kite';
