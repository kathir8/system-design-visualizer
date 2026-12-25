import { createHash } from 'node:crypto';
import { createServer } from 'node:http';

// Real projects use the package "ws". Here you see what it does, for texts up to 100 English letters.
const news = [];
const open = new Set();

// Server to browser: 129 means "one full text", then the length, then the text.
const send = (socket, item) => {
  const text = Buffer.from(JSON.stringify(item));
  if (text.length < 126) socket.write(Buffer.concat([Buffer.from([129, text.length]), text]));
};
setInterval(() => {
  const item = { id: news.length + 1, text: `Cycle ${news.length + 1} is ready` };
  news.push(item);
  for (const socket of open) send(socket, item);
}, 4000);

const server = createServer((request, response) => response.writeHead(404).end());
server.on('upgrade', (request, socket, first) => {
  const url = new URL(request.url, 'http://shop');
  const key = request.headers['sec-websocket-key'];
  if (url.pathname !== '/talk' || !key) return socket.destroy();

  // It starts as a normal request. The answer 101 turns it into an open line.
  const accept = createHash('sha1').update(`${key}258EAFA5-E914-47DA-95CA-C5AB0DC85B11`).digest('base64');
  socket.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${accept}\r\n\r\n`);

  // First what this page missed. From now on, it gets all the news.
  const after = Number(url.searchParams.get('after'));
  news.filter((item) => item.id > after).forEach((item) => send(socket, item));
  open.add(socket);
  socket.on('close', () => open.delete(socket));
  socket.on('error', () => socket.destroy());

  // Browser to server: type, length, 4 bytes of mask, and the text mixed with the mask.
  let data = first;
  const read = () => {
    while (data.length >= 6) {
      const [type, size] = [data[0], data[1] - 128];
      if (type === 136 || size < 0 || size > 125) return socket.end(); // "Goodbye", or too long for us
      if (data.length < 6 + size) return; // the rest is still on its way
      const mask = data.subarray(2, 6);
      const text = Buffer.from(data.subarray(6, 6 + size).map((byte, i) => byte ^ mask[i % 4]));
      data = data.subarray(6 + size);
      if (type === 129) send(socket, { text: `OK: ${text}` });
    }
  };
  socket.on('data', (more) => { data = Buffer.concat([data, more]); read(); });
  read();
});
server.listen(3000);
