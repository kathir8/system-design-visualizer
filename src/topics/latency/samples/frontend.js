// Send one request, and measure how long the person waits for it.
async function iron() {
  const start = performance.now();
  const response = await fetch('/api/iron', { method: 'POST' });
  if (!response.ok) throw new Error(`The server says ${response.status}`);
  await response.json();
  return performance.now() - start;
}

// Send many together, and count how many are ready in one second.
async function measure(count) {
  const start = performance.now();
  const times = await Promise.all(Array.from({ length: count }, iron));
  const seconds = (performance.now() - start) / 1000;

  times.sort((a, b) => a - b);
  const p95 = times[Math.ceil(times.length * 0.95) - 1];

  console.log(`${count} requests`);
  console.log(`  throughput: ${(count / seconds).toFixed(0)} in one second`);
  console.log(`  latency: p95 ${p95.toFixed(0)} ms, slowest ${times.at(-1).toFixed(0)} ms`);
}

async function start() {
  await measure(1);
  await measure(4); // the server has 4 workers: more get done, and nobody waits longer
  await measure(40); // now there is a line: every worker is busy, and people wait
}

start().catch((problem) => console.log(problem.message));
