import { createServer } from 'node:http';

const news = [];
const open = new Set(); // everyone who listens

// One piece of news: its number, its text, and an empty line at the end.
const write = (response, item) => response.write(`id: ${item.id}\ndata: ${item.text}\n\n`);

setInterval(() => {
  const item = { id: news.length + 1, text: `Cycle ${news.length + 1} is ready` };
  news.push(item);
  for (const response of open) write(response, item);
}, 4000);

// A line that starts with ":" is not news. It only shows that the line is alive.
setInterval(() => { for (const response of open) response.write(': still here\n\n'); }, 25_000);

createServer((request, response) => {
  const url = new URL(request.url, 'http://shop');
  if (url.pathname !== '/events') return response.writeHead(404).end();
  response.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store' });

  // After a break, the browser says which news came last. Send what it missed.
  const last = Number(request.headers['last-event-id'] ?? url.searchParams.get('after'));
  news.filter((item) => item.id > last).forEach((item) => write(response, item));

  // There is no response.end() here. The answer stays open.
  open.add(response);
  response.on('close', () => open.delete(response));
}).listen(3000);
