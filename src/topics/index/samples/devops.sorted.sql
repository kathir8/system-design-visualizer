-- Run once: psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f add-index.sql
CREATE INDEX CONCURRENTLY books_price ON books (price);

-- Count again, so that PostgreSQL can make a good guess.
ANALYZE books;

-- Is it used? Look for books_price in the answer.
EXPLAIN SELECT title, price FROM books WHERE price BETWEEN 40 AND 60 ORDER BY price;
