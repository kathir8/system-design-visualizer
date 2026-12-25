// Uses the packages "@grpc/grpc-js" and "@grpc/proto-loader".
// The code book. Both sides have the same file, shop.proto:
//   syntax = "proto3";
//   service Store { rpc GetBooks (BookRequest) returns (BookList); }
//   message BookRequest { int32 grade = 1; }
//   message BookList { repeated Book books = 1; }
//   message Book { string name = 1; int32 price = 2; int32 pages = 3; }
import { createServer } from 'node:http';
import grpc from '@grpc/grpc-js';
import { loadSync } from '@grpc/proto-loader';

const { Store } = grpc.loadPackageDefinition(loadSync('shop.proto'));
const BOOKS = {
  5: [{ name: 'Maths 5', price: 90, pages: 180 }, { name: 'Tamil 5', price: 80, pages: 160 }],
  6: [{ name: 'Maths 6', price: 95, pages: 200 }, { name: 'Tamil 6', price: 85, pages: 170 }],
};

// The store room. Usually this is another server.
const store = new grpc.Server();
store.addService(Store.service, {
  GetBooks({ request }, reply) {
    const books = BOOKS[request.grade];
    if (books) reply(null, { books });
    else reply({ code: grpc.status.NOT_FOUND, details: 'No such class' });
  },
});
store.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), (error) => { if (error) throw error; });

// The shop. For the page it speaks JSON, and with the store room it speaks gRPC.
const client = new Store('localhost:50051', grpc.credentials.createInsecure());
createServer((request, response) => {
  const grade = request.url.match(/^\/books\/(\d{1,3})$/)?.[1];
  if (request.method !== 'GET' || !grade) return response.writeHead(404).end();

  // It looks like a normal function, but the work happens in the store room.
  client.GetBooks({ grade: Number(grade) }, { deadline: Date.now() + 2000 }, (error, answer) => {
    if (error) return response.writeHead(error.code === grpc.status.NOT_FOUND ? 404 : 502).end();
    response.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify(answer.books));
  });
}).listen(3000);
