import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

// The page is a finished file. Read it once.
const page = await readFile('index.html');

const server = createServer((request, response) => {
  if (request.url === '/') {
    // Everyone gets the same page.
    response.setHeader('Content-Type', 'text/html');
    response.end(page);
    return;
  }

  response.statusCode = 404;
  response.end('Not found');
});

server.listen(3000);
