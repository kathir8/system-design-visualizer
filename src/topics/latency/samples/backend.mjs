import { createServer } from 'node:http';
import { setTimeout as sleep } from 'node:timers/promises';

const WORKERS = 4; // how many requests are worked on at the same time
const line = []; // the others wait here
let busy = 0;

async function iron() {
  if (busy === WORKERS) await new Promise((myTurn) => line.push(myTurn));
  else busy++;

  await sleep(100); // the work itself: 100 ms

  const next = line.shift();
  if (next) next();
  else busy--;
}

// Count how many answers took at most 0.15 seconds, at most 0.2 seconds, and so on.
const limits = [0.15, 0.2, 0.3, 0.5, 1, 2, 5, '+Inf'];
const within = limits.map(() => 0);
let sum = 0;

function measure(seconds) {
  sum += seconds;
  limits.forEach((limit, i) => {
    if (limit === '+Inf' || seconds <= limit) within[i]++;
  });
}

// Prometheus reads this page every few seconds.
const metrics = () => [
  '# TYPE iron_seconds histogram',
  ...limits.map((limit, i) => `iron_seconds_bucket{le="${limit}"} ${within[i]}`),
  `iron_seconds_sum ${sum}`,
  `iron_seconds_count ${within.at(-1)}`,
  '',
].join('\n');

createServer(async (request, response) => {
  if (request.url === '/metrics') {
    response.setHeader('Content-Type', 'text/plain; version=0.0.4');
    return response.end(metrics());
  }
  response.setHeader('Content-Type', 'application/json');
  if (request.method !== 'POST' || request.url !== '/api/iron') {
    response.statusCode = 404;
    return response.end(JSON.stringify({ message: 'Not found' }));
  }
  const start = performance.now();
  await iron();
  measure((performance.now() - start) / 1000);
  response.end(JSON.stringify({ ready: true }));
}).listen(3000);
