import { createServer } from 'node:http';
import neo4j from 'neo4j-driver'; // npm install neo4j-driver

// The address and the password come from outside, for example: neo4j://localhost:7687
const db = neo4j.driver(process.env.DATABASE, neo4j.auth.basic('neo4j', process.env.PASSWORD), { disableLosslessIntegers: true });
const run = async (query, values) => (await db.executeQuery(query, values)).records.map((r) => r.toObject());

await run('CREATE CONSTRAINT IF NOT EXISTS FOR (p:Person) REQUIRE p.name IS UNIQUE');
await run('CREATE CONSTRAINT IF NOT EXISTS FOR (o:Order) REQUIRE o.no IS UNIQUE');
await run('CREATE CONSTRAINT IF NOT EXISTS FOR (c:Counter) REQUIRE c.of IS UNIQUE');

async function add({ name, dress, size }) {
  const [saved] = await run(`
    MERGE (c:Counter {of: 'orders'})
    SET c.last = coalesce(c.last, 0) + 1
    MERGE (p:Person {name: $name})
    CREATE (p)-[:ORDERED]->(o:Order {no: c.last, dress: $dress, size: toInteger($size)})
    RETURN o.no AS no`, { name, dress, size });
  return saved;
}
const show = 'RETURN o.no AS no, p.name AS name, o.dress AS dress, o.size AS size ORDER BY no';
const one = async (no) => (await run(`MATCH (p:Person)-[:ORDERED]->(o:Order {no: toInteger($no)}) ${show}`, { no }))[0];
const byName = (name) => run(`MATCH (p:Person {name: $name})-[:ORDERED]->(o:Order) ${show}`, { name });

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
