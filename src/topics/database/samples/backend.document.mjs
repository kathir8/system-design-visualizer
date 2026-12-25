import { createServer } from 'node:http';
import { MongoClient } from 'mongodb'; // npm install mongodb

// The address comes from outside, for example: mongodb://tailor:PASSWORD@localhost:27017
const client = new MongoClient(process.env.DATABASE, { ignoreUndefined: true });
const orders = client.db('tailor').collection('orders');
const counters = client.db('tailor').collection('counters');
await orders.createIndex({ name: 1 });

async function add({ name, dress, size, extra }) {
  const { last } = await counters.findOneAndUpdate({ _id: 'orders' }, { $inc: { last: 1 } }, { upsert: true, returnDocument: 'after' });
  // `extra` can be lace or buttons. An order without it simply has no such field.
  await orders.insertOne({ _id: last, name, dress, size, extra });
  return { no: last };
}
const show = ({ _id, ...order }) => ({ no: _id, ...order });
async function one(no) {
  const order = await orders.findOne({ _id: no });
  return order && show(order);
}
const byName = async (name) => (await orders.find({ name }).sort({ _id: 1 }).toArray()).map(show);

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
