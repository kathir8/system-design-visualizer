import { createServer } from 'node:http';

const news = [];
const waiting = new Set(); // everyone who stays on the line

// Every 4 seconds one more cycle is ready, and all who wait get their answer.
setInterval(() => {
  news.push({ id: news.length + 1, text: `Cycle ${news.length + 1} is ready` });
  for (const answer of [...waiting]) answer();
}, 4000);

createServer((request, response) => {
  const url = new URL(request.url, 'http://shop');
  if (url.pathname !== '/wait') return response.writeHead(404).end();
  const after = Number(url.searchParams.get('after'));
  const fresh = () => news.filter((item) => item.id > after);

  const answer = () => {
    response.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    response.end(JSON.stringify(fresh()));
  };
  if (fresh().length) return answer();

  // No news yet: do not answer, only remember who is waiting.
  waiting.add(answer);
  // After 25 quiet seconds, send an empty list, so that nobody on the way hangs up.
  const timer = setTimeout(answer, 25_000);
  // Answered, or the page was closed: this place is free again.
  response.on('close', () => { clearTimeout(timer); waiting.delete(answer); });
}).listen(3000);
