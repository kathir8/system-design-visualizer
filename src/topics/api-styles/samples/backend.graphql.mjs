// Uses the package "graphql", made by the GraphQL project.
import { createServer } from 'node:http';
import { buildSchema, graphql } from 'graphql';

const BOOKS = {
  5: [{ name: 'Maths 5', price: 90, pages: 180 }, { name: 'Tamil 5', price: 80, pages: 160 }],
  6: [{ name: 'Maths 6', price: 95, pages: 200 }, { name: 'Tamil 6', price: 85, pages: 170 }],
};

// Everything a list may ask for.
const schema = buildSchema(`
  type Book { name: String! price: Int! pages: Int! }
  type Query { books(grade: Int!): [Book!]! }
`);
const rootValue = { books: ({ grade }) => BOOKS[grade] ?? [] };

createServer(async (request, response) => {
  if (request.method !== 'POST' || request.url !== '/graphql') return response.writeHead(404).end();
  const send = (status, answer) => response.writeHead(status, { 'Content-Type': 'application/json' }).end(JSON.stringify(answer));

  let text = '';
  for await (const part of request) {
    text += part;
    // A very long list is not taken, so nobody else has to wait behind it.
    if (text.length > 2000) return send(413, { errors: [{ message: 'The list is too long' }] });
  }
  let body;
  try { body = JSON.parse(text); } catch { return send(400, { errors: [{ message: 'This is not JSON' }] }); }

  // The library reads the list, picks only these parts and packs them.
  send(200, await graphql({ schema, rootValue, source: String(body?.query), variableValues: body?.variables }));
}).listen(3000);
