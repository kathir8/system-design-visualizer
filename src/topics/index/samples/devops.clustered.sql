-- Run once: psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f add-index.sql
CREATE INDEX CONCURRENTLY books_title ON books (title);

-- Now put the rows themselves in this order. Nobody can use the table while this runs.
CLUSTER books USING books_title;

-- Count again, so that PostgreSQL can make a good guess.
ANALYZE books;

-- Is it used? Look for books_title in the answer.
EXPLAIN SELECT title, price FROM books WHERE title >= 'F' AND title < 'K' ORDER BY title;
