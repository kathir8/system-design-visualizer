import { createHmac, timingSafeEqual } from 'node:crypto';
import { createServer } from 'node:http';
import { text } from 'node:stream/consumers';

// Only the office and this shop know the secret. It never travels.
const secret = process.env.HOOK_SECRET;
if (!secret) throw new Error('Set HOOK_SECRET first');

const seen = new Set(); // numbers we had already. A real app keeps them in its database
const nail = []; // bags of notes that wait for the work
let boxes = 0;

createServer(async (request, response) => {
  if (request.url === '/board') return response.end(JSON.stringify({ boxes }));
  if (request.method !== 'POST' || request.url !== '/hooks') return response.writeHead(404).end();

  const body = await text(request).catch(() => '');
  if (!isReal(request.headers, body)) return response.writeHead(401).end();

  nail.push(JSON.parse(body).data); // [{ id: 'note_7', boxes: 2 }, { id: 'note_8', boxes: 1 }]
  response.writeHead(200).end('OK');
}).listen(3000);

// The work comes after the OK, one bag after the other.
setInterval(() => {
  for (const note of nail.shift() ?? []) {
    if (seen.has(note.id)) continue;
    seen.add(note.id);
    boxes += note.boxes;
  }
}, 500);

// Make the same mark with our own secret, and compare.
function isReal(headers, body) {
  const { 'webhook-id': id, 'webhook-timestamp': time, 'webhook-signature': marks = '' } = headers;
  if (!(Math.abs(Date.now() / 1000 - time) < 300)) return false; // older than 5 minutes
  const key = Buffer.from(secret.replace('whsec_', ''), 'base64');
  const ours = Buffer.from('v1,' + createHmac('sha256', key).update(`${id}.${time}.${body}`).digest('base64'));
  return marks.split(' ').map((mark) => Buffer.from(mark)).some((mark) => mark.length === ours.length && timingSafeEqual(mark, ours));
}
