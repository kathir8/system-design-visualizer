// One program for both sides: it sends the page, and it takes the orders.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

// The frontend lies in the same project, in the folder `page`.
const PAGE = { '/': ['index.html', 'text/html'], '/frontend.js': ['frontend.js', 'text/javascript'] };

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

createServer(async (request, response) => {
  if (request.method === 'POST' && request.url === '/api/orders') {
    const [status, answer] = await takeOrder(request);
    response.writeHead(status, { 'Content-Type': 'application/json' }).end(JSON.stringify(answer));
  } else if (Object.hasOwn(PAGE, request.url)) {
    const [file, type] = PAGE[request.url];
    response.writeHead(200, { 'Content-Type': type }).end(await readFile(`page/${file}`));
  } else {
    response.writeHead(404).end();
  }
}).listen(3000);
