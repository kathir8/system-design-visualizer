-- Run once: psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f add-index.sql
CREATE INDEX CONCURRENTLY books_words ON books
  USING gin (to_tsvector('english', text));

-- Count again, so that PostgreSQL can make a good guess.
ANALYZE books;

-- Is it used? Look for books_words in the answer.
EXPLAIN SELECT title, price FROM books
  WHERE to_tsvector('english', text) @@ plainto_tsquery('english', 'rain');
