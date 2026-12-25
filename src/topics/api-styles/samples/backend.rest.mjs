import { createServer } from 'node:http';

const BOOKS = {
  5: [{ name: 'Maths 5', price: 90, pages: 180 }, { name: 'Tamil 5', price: 80, pages: 160 }],
  6: [{ name: 'Maths 6', price: 95, pages: 200 }, { name: 'Tamil 6', price: 85, pages: 170 }],
};

createServer((request, response) => {
  // One clear address for each thing: /books/5
  const grade = request.url.match(/^\/books\/(\d+)$/)?.[1];
  if (request.method !== 'GET' || !BOOKS[grade]) return response.writeHead(404).end();

  // The set is the same for everyone, so a copy may be kept for 10 minutes.
  response.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=600' });
  // Always the full set. The server does not know which part the page will use.
  response.end(JSON.stringify(BOOKS[grade]));
}).listen(3000);
