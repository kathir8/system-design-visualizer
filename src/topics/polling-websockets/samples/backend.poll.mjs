import { createServer } from 'node:http';

// Every 4 seconds one more cycle is ready.
const news = [];
setInterval(() => news.push({ id: news.length + 1, text: `Cycle ${news.length + 1} is ready` }), 4000);

createServer((request, response) => {
  const url = new URL(request.url, 'http://shop');
  if (url.pathname !== '/news') return response.writeHead(404).end();

  // Only what this page does not have yet.
  const after = Number(url.searchParams.get('after'));
  const fresh = news.filter((item) => item.id > after);

  // Nobody on the way may keep a copy, because an old "Not yet" would be wrong.
  response.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  // Always answer at once, even if the list is empty.
  response.end(JSON.stringify(fresh));
}).listen(3000);
