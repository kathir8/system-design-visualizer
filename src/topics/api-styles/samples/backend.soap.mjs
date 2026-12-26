// A real SOAP service uses a library, which also checks signatures. Here you see the idea with no package.
import { createServer } from 'node:http';

const BOOKS = {
  5: [{ name: 'Maths 5', price: 90, pages: 180 }, { name: 'Tamil 5', price: 80, pages: 160 }],
  6: [{ name: 'Maths 6', price: 95, pages: 200 }, { name: 'Tamil 6', price: 85, pages: 170 }],
};

// Every answer goes into the same envelope.
const envelope = (inside) => `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Body>${inside}</soap:Body></soap:Envelope>`;
const book = (b) => `<book><name>${b.name}</name><price>${b.price}</price><pages>${b.pages}</pages></book>`;

createServer(async (request, response) => {
  if (request.method !== 'POST' || request.url !== '/soap') return response.writeHead(404).end();
  const send = (status, inside) => response.writeHead(status, { 'Content-Type': 'text/xml; charset=utf-8' }).end(envelope(inside));

  let text = '';
  for await (const part of request) text += part;

  // The form must be filled in the right way. If not, the answer is a Fault with the reason.
  const grade = text.match(/<GetBooks[^>]*>\s*<grade>(\d+)<\/grade>\s*<\/GetBooks>/)?.[1];
  const books = BOOKS[grade];
  if (!books) {
    const reason = grade ? 'No such class' : 'The form is not right';
    return send(500, `<soap:Fault><faultcode>soap:Client</faultcode><faultstring>${reason}</faultstring></soap:Fault>`);
  }
  send(200, `<GetBooksResponse xmlns="http://school-shop.example/">${books.map(book).join('')}</GetBooksResponse>`);
}).listen(3000);
