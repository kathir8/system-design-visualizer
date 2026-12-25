// Only the backend. The page is another project, and it comes from another place.
import { createServer } from 'node:http';

// The rules and the prices are only here, not on the phone of a customer.
const SHOES = { Boots: { price: 600, sizes: [6, 7, 8, 9] }, Sandals: { price: 500, sizes: [7, 8, 9, 10] } };
const orders = [];

async function takeOrder(request) {
  let text = '';
  for await (const part of request) text += part;
  let order;
  try { order = JSON.parse(text); } catch { /* not readable, so there is no order */ }

  // The page has checked this already. Check it again: a request can come without our page.
  const shoe = Object.hasOwn(SHOES, order?.model) ? SHOES[order.model] : null;
  const size = Number(order?.size);
  if (!shoe?.sizes.includes(size)) return [400, { message: 'We do not have this size' }];

  // The price comes from our own list, whatever the request says.
  const done = { no: orders.length + 1, model: order.model, size, price: shoe.price };
  orders.push(done);
  return [201, done];
}

// This is all the two teams have to agree on: the address, what goes in and what comes out.
createServer(async (request, response) => {
  if (request.method === 'POST' && request.url === '/api/orders') {
    const [status, answer] = await takeOrder(request);
    response.writeHead(status, { 'Content-Type': 'application/json' }).end(JSON.stringify(answer));
  } else {
    response.writeHead(404).end();
  }
}).listen(3000);
