// The page never talks to the database. It asks the backend, and the backend asks the database.
async function ask(path, body) {
  const response = await fetch(`/api${path}`, body && {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const answer = await response.json();

  if (!response.ok) throw new Error(answer.message);
  return answer;
}

async function visitTailor() {
  // The page does not choose the number. It comes back with the answer.
  const { no } = await ask('/orders', { name: 'Meena', dress: 'Blouse', size: 34 });
  console.log(`Your number is ${no}`);

  const order = await ask(`/orders/${no}`);
  console.log(`${order.name}: ${order.dress}, size ${order.size}`);

  const mine = await ask('/orders?name=Meena');
  console.log(`Meena has ${mine.length} orders`);
}

visitTailor().catch((problem) => console.log(problem.message));
