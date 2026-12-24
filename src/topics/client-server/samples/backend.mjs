import { createServer } from 'node:http';

// The real prices stay on the server.
const prices = new Map([['dosa', 60], ['idli', 40]]);

const server = createServer(async (request, response) => {
  const answer = (status, message) => {
    response.writeHead(status, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ message }));
  };

  if (request.method !== 'POST' || request.url !== '/api/orders') {
    return answer(404, 'Not found');
  }

  try {
    let text = '';
    for await (const part of request) text += part;
    const order = JSON.parse(text);

    // Never trust the client. Check with our own list.
    if (!prices.has(order.dish) || prices.get(order.dish) !== order.price) {
      return answer(400, 'This price is not right');
    }
    answer(200, `Your ${order.dish} is coming`);
  } catch {
    answer(400, 'I cannot read this order');
  }
});

// Wait here until somebody asks.
server.listen(3000);
