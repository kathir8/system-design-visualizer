import { createServer } from 'node:http';

const orders = new Map(); // the order book
let last = 0;

const server = createServer(async (request, response) => {
  const reply = (status, body) => {
    response.writeHead(status, { 'Content-Type': 'application/json' });
    response.end(body && JSON.stringify(body));
  };

  try {
    const [, id] = request.url.match(/^\/api\/orders(?:\/(\d+))?$/) ?? [];
    const no = Number(id);
    let text = '';
    for await (const part of request) text += part;

    if (request.method === 'POST' && request.url === '/api/orders') {
      const order = { ...JSON.parse(text), no: ++last };
      orders.set(order.no, order);
      return reply(201, order);
    }
    if (!orders.has(no)) return reply(404, { message: 'Not in the book' });

    if (request.method === 'GET') return reply(200, orders.get(no));
    if (request.method === 'DELETE') {
      orders.delete(no);
      return reply(204);
    }
    // PUT writes the whole order again. PATCH keeps the old lines.
    if (request.method === 'PUT') orders.set(no, { ...JSON.parse(text), no });
    else if (request.method === 'PATCH') orders.set(no, { ...orders.get(no), ...JSON.parse(text), no });
    else {
      response.setHeader('Allow', 'GET, PUT, PATCH, DELETE');
      return reply(405, { message: 'I do not know this word' });
    }
    reply(200, orders.get(no));
  } catch (problem) {
    const mine = !(problem instanceof SyntaxError);
    reply(mine ? 500 : 400, { message: mine ? 'Trouble in the server' : 'I cannot read this' });
  }
});

server.listen(3000);
