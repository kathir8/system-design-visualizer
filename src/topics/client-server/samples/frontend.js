// This is the client. It asks, and the server answers.
async function orderDosa() {
  // The request: what we want to say to the server.
  const response = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ dish: 'dosa', price: 60 }),
  });

  // The response: what the server says back.
  const answer = await response.json();
  return answer.message;
}

orderDosa()
  .then((message) => console.log(message))
  .catch(() => console.log('The server did not answer'));
