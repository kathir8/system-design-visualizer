import { createServer } from 'node:http';
import { resolve4 } from 'node:dns/promises';

const server = createServer(async (request, response) => {
  const answer = (status, body) => {
    response.writeHead(status, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify(body));
  };

  const [path, query] = request.url.split('?');
  if (path !== '/api/address') return answer(404, { message: 'Not found' });
  const name = new URLSearchParams(query).get('name') ?? '';

  try {
    // Ask DNS: which IPv4 addresses does this name have?
    const addresses = await resolve4(name);
    answer(200, { name, address: addresses[0] });
  } catch {
    // The name has no number, or DNS did not answer.
    answer(404, { message: 'No address for this name' });
  }
});

server.listen(3000);
