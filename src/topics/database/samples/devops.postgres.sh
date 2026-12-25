#!/bin/sh
# Makes a copy of the database, and proves that the copy works.
# A cron line runs it every night at 2:  0 2 * * *  /opt/tailor/devops.postgres.sh
set -eu

# Where the database is. The password is in a file that only you can read,
# with one line like this:  127.0.0.1:5432:*:tailor:PASSWORD
export PGHOST=127.0.0.1 PGUSER=tailor PGPASSFILE=/opt/tailor/pgpass

copy="tailor-$(date +%F).dump"

# One file with all tables and all rows. People can keep working meanwhile.
pg_dump --format=custom --file="$copy" tailor

# A copy that was never tried is only a hope. So put it into an empty database.
dropdb --if-exists tailor_test
createdb tailor_test
pg_restore --exit-on-error --no-owner --dbname=tailor_test "$copy"

psql --no-psqlrc --tuples-only --dbname=tailor_test \
  --command="SELECT count(*) || ' orders are safe in the copy' FROM orders"
