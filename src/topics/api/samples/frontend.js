// Every question to the courier API goes through this one function.
async function ask(path, body) {
  const response = await fetch(`/api${path}`, body && {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const answer = await response.json();

  // The API says what is missing, so show its own words.
  if (!response.ok) throw new Error(answer.message);
  return answer;
}

async function sendParcel() {
  const { price } = await ask('/price?kg=2');
  console.log(`It costs ₹${price}`);

  const parcel = await ask('/v2/parcels', { address: '12 Car Street, Salem', pin: '636001' });
  console.log(`Your number is ${parcel.no}`);

  const { place } = await ask(`/parcels/${parcel.no}`);
  console.log(`It is here now: ${place}`);

  // One trip for everything: two answers with one request.
  const { parcel: found, cost } = await ask(`/all?no=${parcel.no}&kg=2`);
  console.log(`Both at once: ${found.place}, ₹${cost.price}`);
}

sendParcel().catch((problem) => console.log(problem.message));
