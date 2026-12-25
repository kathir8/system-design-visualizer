import { randomInt } from 'node:crypto';
import { createServer } from 'node:http';
import cassandra from 'cassandra-driver'; // npm install cassandra-driver

const db = new cassandra.Client({ contactPoints: [process.env.DATABASE ?? 'localhost'], localDataCenter: 'datacenter1' });
const run = (query, values = []) => db.execute(query, values, { prepare: true });

await db.execute("CREATE KEYSPACE IF NOT EXISTS tailor WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1}");
// One table for each question. The first part of the key decides which machine has the row.
await db.execute('CREATE TABLE IF NOT EXISTS tailor.by_no (no int PRIMARY KEY, name text, dress text, size int)');
await db.execute('CREATE TABLE IF NOT EXISTS tailor.by_name (name text, no int, dress text, size int, PRIMARY KEY (name, no))');

async function add({ name, dress, size }) {
  for (;;) {
    const no = randomInt(1, 2 ** 31);
    const first = await run('INSERT INTO tailor.by_no (no, name, dress, size) VALUES (?, ?, ?, ?) IF NOT EXISTS', [no, name, dress, size]);
    if (!first.wasApplied()) continue; // somebody already has this number
    await run('INSERT INTO tailor.by_name (name, no, dress, size) VALUES (?, ?, ?, ?)', [name, no, dress, size]);
    return { no };
  }
}
const show = ({ no, name, dress, size }) => ({ no, name, dress, size });
const one = async (no) => (await run('SELECT * FROM tailor.by_no WHERE no = ?', [no])).rows.map(show)[0];
// The name is the key here, and a key may not be empty.
const byName = async (name) => (name ? (await run('SELECT * FROM tailor.by_name WHERE name = ?', [name])).rows.map(show) : []);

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
