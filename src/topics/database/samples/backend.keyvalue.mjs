import { createServer } from 'node:http';
import { createClient } from 'redis'; // npm install redis

// The address comes from outside, for example: redis://localhost:6379
const db = createClient({ url: process.env.DATABASE });
db.on('error', (problem) => console.log(problem.message));
await db.connect();

async function add({ name, dress, size }) {
  const no = await db.incr('last-order');
  await db.multi()
    .hSet(`order:${no}`, { name, dress, size })
    .rPush(`orders-of:${name}`, String(no)) // a second key, only to find them by name
    .exec();
  return { no };
}
async function one(no) {
  const { name, dress, size } = await db.hGetAll(`order:${no}`);
  return name && { no: Number(no), name, dress, size: Number(size) };
}
const byName = async (name) => Promise.all((await db.lRange(`orders-of:${name}`, 0, -1)).map(one));

const complete = ({ name, dress, size }) => name && dress && Number.isInteger(size) && size > 0;

async function answer(request) {
  const url = new URL(`http://localhost${request.url}`);
  const [, no] = url.pathname.match(/^\/api\/orders(?:\/(\d+))?$/) ?? [null, null];

  if (request.method === 'POST' && url.pathname === '/api/orders') {
    let text = '';
    for await (const part of request) text += part;
    const order = JSON.parse(text);
    return complete(order) ? [201, await add(order)] : [400, { message: 'The order is not complete' }];
  }
  if (no) {
    const order = await one(Number(no));
    return order ? [200, order] : [404, { message: 'No order has this number' }];
  }
  if (url.pathname === '/api/orders') return [200, await byName(url.searchParams.get('name') ?? '')];
  return [404, { message: 'Nothing is here' }];
}

createServer(async (request, response) => {
  let status = 500;
  let body = { message: 'Something went wrong' };
  try {
    [status, body] = await answer(request);
  } catch (problem) {
    console.log(problem.message); // for example, the database does not answer
    if (problem instanceof SyntaxError) [status, body] = [400, { message: 'The order is not complete' }];
  }
  response.writeHead(status, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(body));
}).listen(3000);
