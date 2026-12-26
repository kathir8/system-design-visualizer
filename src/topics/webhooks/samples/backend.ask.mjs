import { createHmac, timingSafeEqual } from 'node:crypto';
import { createServer } from 'node:http';
import { text } from 'node:stream/consumers';

// Only the office and this shop know the secret. It never travels.
const secret = process.env.HOOK_SECRET;
if (!secret) throw new Error('Set HOOK_SECRET first');

const answers = new Map(); // what we said to each question
const PLACE = 50; // more boxes do not fit into the shop
let boxes = 0;

createServer(async (request, response) => {
  if (request.url === '/board') return response.end(JSON.stringify({ boxes }));
  if (request.method !== 'POST' || request.url !== '/hooks') return response.writeHead(404).end();

  const body = await text(request).catch(() => '');
  if (!isReal(request.headers, body)) return response.writeHead(401).end();

  const id = request.headers['webhook-id'];
  if (!answers.has(id)) {
    const { data } = JSON.parse(body); // { type: 'lorry.question', data: { boxes: 2 } }
    const take = boxes + data.boxes <= PLACE; // quick, because somebody waits
    if (take) boxes += data.boxes;
    answers.set(id, take);
  }
  response.writeHead(200, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify({ take: answers.get(id) }));
}).listen(3000);

// Make the same mark with our own secret, and compare.
function isReal(headers, body) {
  const { 'webhook-id': id, 'webhook-timestamp': time, 'webhook-signature': marks = '' } = headers;
  if (!(Math.abs(Date.now() / 1000 - time) < 300)) return false; // older than 5 minutes
  const key = Buffer.from(secret.replace('whsec_', ''), 'base64');
  const ours = Buffer.from('v1,' + createHmac('sha256', key).update(`${id}.${time}.${body}`).digest('base64'));
  return marks.split(' ').map((mark) => Buffer.from(mark)).some((mark) => mark.length === ours.length && timingSafeEqual(mark, ours));
}
