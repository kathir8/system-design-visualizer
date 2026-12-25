// One small function is enough for every method.
async function send(method, path, order) {
  const response = await fetch(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: order && JSON.stringify(order),
  });

  // 200 to 299 went well. 404 is my mistake, 500 is the server's.
  if (!response.ok) throw new Error(`${method} went wrong: ${response.status}`);
  console.log(method, path, response.status);
  return response.status === 204 ? null : response.json();
}

async function shop() {
  const order = await send('POST', '/api/orders', { rice: 2, sugar: 1 });
  const path = `/api/orders/${order.no}`;

  await send('GET', path);
  await send('PATCH', path, { rice: 5 }); // only this line changes
  await send('PUT', path, { rice: 3, sugar: 1 }); // the whole order again
  await send('DELETE', path);
}

shop().catch((problem) => console.log(problem.message));
