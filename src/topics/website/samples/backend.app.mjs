import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

// The frame, from the Frontend tab.
const frame = await readFile('index.html');

// A real shop keeps this in a database.
const orders = new Map([
  ['/api/order/1', 'Packing'],
  ['/api/order/2', 'On the way'],
]);

const server = createServer((request, response) => {
  if (request.url === '/') {
    response.setHeader('Content-Type', 'text/html');
    response.end(frame);
    return;
  }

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
