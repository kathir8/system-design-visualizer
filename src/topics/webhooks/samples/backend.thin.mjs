import { createHmac, timingSafeEqual } from 'node:crypto';
import { createServer } from 'node:http';
import { text } from 'node:stream/consumers';

// Only the office and this shop know the secret. It never travels.
const secret = process.env.HOOK_SECRET;
if (!secret) throw new Error('Set HOOK_SECRET first');
const office = process.env.OFFICE_URL; // where we can ask

const nail = new Set(); // lorries we must ask about
const lorries = new Map(); // what the office told us

createServer(async (request, response) => {
  if (request.url === '/board') return response.end(JSON.stringify({ boxes: [...lorries.values()].reduce((sum, n) => sum + n, 0) }));
  if (request.method !== 'POST' || request.url !== '/hooks') return response.writeHead(404).end();

  const body = await text(request).catch(() => '');
  if (!isReal(request.headers, body)) return response.writeHead(401).end();

  const note = JSON.parse(body); // { type: 'lorry.changed', data: { id: 'lorry_7' } }
  nail.add(note.data.id);
  response.writeHead(200).end('OK');
}).listen(3000);

// After the OK, go and ask what is true now.
async function work() {
  for (const id of [...nail]) {
    nail.delete(id);
    try {
      const answer = await fetch(`${office}/lorries/${encodeURIComponent(id)}`, { signal: AbortSignal.timeout(5000) });
      if (!answer.ok) throw new Error('No good answer');
      lorries.set(id, (await answer.json()).boxes); // the new number takes the place of the old one
    } catch {
      nail.add(id); // back on the nail. Ask again in the next round
    }
  }
  setTimeout(work, 1000);
}
work();

// Make the same mark with our own secret, and compare.
function isReal(headers, body) {
  const { 'webhook-id': id, 'webhook-timestamp': time, 'webhook-signature': marks = '' } = headers;
  if (!(Math.abs(Date.now() / 1000 - time) < 300)) return false; // older than 5 minutes
  const key = Buffer.from(secret.replace('whsec_', ''), 'base64');
  const ours = Buffer.from('v1,' + createHmac('sha256', key).update(`${id}.${time}.${body}`).digest('base64'));
  return marks.split(' ').map((mark) => Buffer.from(mark)).some((mark) => mark.length === ours.length && timingSafeEqual(mark, ours));
}
