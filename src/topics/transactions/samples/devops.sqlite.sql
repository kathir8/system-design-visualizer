-- Save this as setup.sql. The Node.js sample runs it at every start.
-- Every change is first written to a log file on the disk.
PRAGMA journal_mode = WAL;
-- At a commit, wait until the disk really has it.
PRAGMA synchronous = FULL;
-- If somebody else is writing, wait up to 5 seconds.
PRAGMA busy_timeout = 5000;

CREATE TABLE IF NOT EXISTS accounts (
  name TEXT PRIMARY KEY,
  balance INTEGER NOT NULL CHECK (balance >= 0)
);

INSERT OR IGNORE INTO accounts VALUES
  ('Ravi', 100), ('Meena', 100), ('Devi', 100),
  ('Kumar', 100), ('Latha', 100), ('Mani', 100);
