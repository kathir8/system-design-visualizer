import { createServer } from 'node:http';
import { hostname } from 'node:os';
import { setTimeout as wait } from 'node:timers/promises';

let ready = false;

const server = createServer(async (request, response) => {
  // Work is sent here only after this says yes.
  if (request.url === '/ready') {
    response.statusCode = ready ? 200 : 503;
    return response.end(ready ? 'Ready' : 'Still starting');
  }
  if (request.url === '/api/hello') {
    await wait(2000); // the work of one request
    return response.end(`Hello from ${hostname()}`);
  }
  response.statusCode = 404;
  response.end('Not found');
});

server.listen(3000);

// Somebody wants to stop this server: take nothing new, finish the rest.
process.on('SIGTERM', () => {
  server.close(() => process.exit(0));
});

// Load what your app needs. Here we only wait 3 seconds.
await wait(3000);
ready = true;
