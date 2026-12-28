import { createServer } from 'node:http';
import { setTimeout as wait } from 'node:timers/promises';

// A pretend database: connecting is slow, and a question is quick.
async function connect() {
  await wait(300);
  return { ask: () => wait(20, [{ name: 'Red bangles', price: 40 }]) };
}

// The pool: open connections that nobody uses now, and requests that wait for one.
const size = Number(process.env.DB_POOL_SIZE ?? 3);
const free = await Promise.all(Array.from({ length: size }, connect));
const line = [];

function borrow() {
  if (free.length > 0) return free.pop();
  return new Promise((give, fail) => {
    const place = { give };
    line.push(place);
    place.timer = setTimeout(() => {
      line.splice(line.indexOf(place), 1);
      fail(new Error('No connection was free'));
    }, 3000);
  });
}

function giveBack(connection) {
  const next = line.shift();
  if (!next) return free.push(connection);
  clearTimeout(next.timer);
  next.give(connection);
}

createServer(async (request, response) => {
  if (request.url !== '/api/bangles') return response.writeHead(404).end();

  let db;
  try {
    db = await borrow();
  } catch {
    return response.writeHead(503, { 'Retry-After': '2' }).end();
  }

  try {
    const bangles = await db.ask('SELECT name, price FROM bangles');
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify(bangles));
  } catch {
    response.writeHead(500).end();
  } finally {
    giveBack(db);
  }
}).listen(3000);
