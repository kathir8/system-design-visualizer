import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

// The page with the links, from the Frontend tab.
const links = await readFile('index.html');

// A real shop keeps this in a database.
const orders = new Map([
  ['/order/1', 'Packing'],
  ['/order/2', 'On the way'],
]);

const server = createServer((request, response) => {
  if (request.url === '/') {
    response.setHeader('Content-Type', 'text/html');
    response.end(links);
    return;
  }

  // Look up what this person asked for.
  const status = orders.get(request.url);
  if (!status) {
    response.statusCode = 404;
    response.end('Not found');
    return;
  }

  // Make the page now, for this person.
  response.setHeader('Content-Type', 'text/html');
  response.end(`<h1>Your order: ${status}</h1>`);
});

server.listen(3000);
