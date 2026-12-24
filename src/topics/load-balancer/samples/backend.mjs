import { createServer } from 'node:http';
import { hostname } from 'node:os';

const server = createServer((request, response) => {
  // The load balancer asks: "Are you OK?"
  if (request.url === '/health') {
    response.end('OK');
    return;
  }

  // The real work. The name shows which server answered.
  if (request.url === '/api/hello') {
    response.end(`Hello from ${hostname()}`);
    return;
  }

  response.statusCode = 404;
  response.end('Not found');
});

server.listen(3000);
