// One address only. The browser never knows
// how many servers are behind it.
const url = '/api/hello';

async function getHello() {
  // If one server just stopped, ask one more time.
  for (let tries = 1; tries <= 2; tries++) {
    try {
      const answer = await fetch(url);
      if (answer.ok) return await answer.text();
    } catch {
      // No answer came back. Go around again.
    }
  }
  throw new Error('Please try again later');
}

getHello()
  .then((text) => console.log(text))
  .catch((error) => console.log(error.message));
