// We write only names. The browser asks DNS for the numbers by itself.
async function findAddress(name) {
  const response = await fetch(`/api/address?name=${encodeURIComponent(name)}`);
  if (!response.ok) return `No address for ${name}`;

  const { address } = await response.json();
  return `${name} is at ${address}`;
}

findAddress('example.com')
  .then((text) => console.log(text))
  .catch(() => console.log('The server did not answer'));
