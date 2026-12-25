import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite'; // SQLite comes with Node.js 22.13 or newer

// The orders are in this file, so they are still there after a restart.
const db = new DatabaseSync('tailor.db');
db.exec(`CREATE TABLE IF NOT EXISTS orders (
  no    INTEGER PRIMARY KEY,
  name  TEXT NOT NULL CHECK (name <> ''),
  dress TEXT NOT NULL CHECK (dress <> ''),
  size  INTEGER NOT NULL CHECK (typeof(size) = 'integer' AND size > 0)
)`);

const add = db.prepare('INSERT INTO orders (name, dress, size) VALUES (?, ?, ?) RETURNING no');
const one = db.prepare('SELECT no, name, dress, size FROM orders WHERE no = ?');
const byName = db.prepare('SELECT no, name, dress, size FROM orders WHERE name = ? ORDER BY no');

async function answer(request) {
  const url = new URL(`http://localhost${request.url}`);
  const [, no] = url.pathname.match(/^\/api\/orders(?:\/(\d+))?$/) ?? [null, null];

  if (request.method === 'POST' && url.pathname === '/api/orders') {
    let text = '';
    for await (const part of request) text += part;
    const { name = null, dress = null, size = null } = JSON.parse(text);
    return [201, add.get(name, dress, size)];
  }
  if (no) {
    const order = one.get(Number(no));
    return order ? [200, order] : [404, { message: 'No order has this number' }];
  }
  if (url.pathname === '/api/orders') return [200, byName.all(url.searchParams.get('name') ?? '')];
  return [404, { message: 'Nothing is here' }];
}

createServer(async (request, response) => {
  let status = 400;
  let body = { message: 'The order is not complete' };
  try {
    [status, body] = await answer(request);
  } catch (problem) {
    console.log(problem.message); // for example, the database refused the row
  }
  response.writeHead(status, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(body));
}).listen(3000);
