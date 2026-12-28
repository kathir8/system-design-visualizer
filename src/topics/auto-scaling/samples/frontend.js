const wait = (seconds) => new Promise((done) => setTimeout(done, seconds * 1000));

async function getHello() {
  for (let tries = 1; tries <= 4; tries++) {
    const answer = await fetch('/api/hello');
    if (answer.ok) return answer.text();

    // 503 means: too busy now, try again soon. New servers may be starting.
    if (answer.status !== 503 || tries === 4) break;

    // Wait 1, 2, 4 seconds and a little more, so that not everybody comes back together.
    await wait(2 ** (tries - 1) + Math.random());
  }
  throw new Error('Please try again in a minute.');
}

getHello()
  .then((text) => console.log(text))
  .catch((error) => console.log(error.message));
