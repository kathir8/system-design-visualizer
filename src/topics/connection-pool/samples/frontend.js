const wait = (seconds) => new Promise((done) => setTimeout(done, seconds * 1000));

async function getBangles() {
  for (let tries = 1; tries <= 3; tries++) {
    const answer = await fetch('/api/bangles');
    if (answer.ok) return answer.json();

    // 503 means: no connection was free in time. Any other mistake will not go away by waiting.
    if (answer.status !== 503 || tries === 3) break;

    // The server says how long to wait. A little more, so that not everybody comes back together.
    const seconds = Number(answer.headers.get('Retry-After')) || 2;
    await wait(seconds + Math.random());
  }
  throw new Error('Please try again in a minute.');
}

getBangles()
  .then((bangles) => console.log(bangles))
  .catch((error) => console.log(error.message));
