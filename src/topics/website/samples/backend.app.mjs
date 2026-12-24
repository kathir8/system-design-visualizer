import { createServer } from 'node:http';

// A real shop keeps this in a database.
const orders = new Map([
  ['/api/order/1', 'Packing'],
  ['/api/order/2', 'On the way'],
]);

const server = createServer((request, response) => {
  const status = orders.get(request.url);
  if (!status) {
    response.statusCode = 404;
    response.end('Not found');
    return;
  }

  // Send only the details, not a page.
  response.setHeader('Content-Type', 'application/json');
  response.end(JSON.stringify({ status }));
});

server.listen(3000);
