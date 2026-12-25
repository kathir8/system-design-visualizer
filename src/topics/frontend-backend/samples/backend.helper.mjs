// The helper for phones. The main backend is the one of the type before, and only helpers talk to it.
import { createServer } from 'node:http';

const BACKEND = process.env.BACKEND ?? 'http://127.0.0.1:3000';

async function orderForPhone(request) {
  let text = '';
  for await (const part of request) text += part;
  try {
    // No rule and no price here. They stay in the main backend, so they are written only once.
    const reply = await fetch(`${BACKEND}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: text,
    });
    const full = await reply.json();
    if (!reply.ok) return [reply.status, full];

    // A phone shows only these two. The helper for laptops would send more.
    return [201, { no: full.no, price: full.price }];
  } catch {
    return [502, { message: 'Try again later' }];
  }
}

createServer(async (request, response) => {
  if (request.method === 'POST' && request.url === '/phone/orders') {
    const [status, answer] = await orderForPhone(request);
    response.writeHead(status, { 'Content-Type': 'application/json' }).end(JSON.stringify(answer));
  } else {
    response.writeHead(404).end();
  }
}).listen(4000);
