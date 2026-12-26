// A very small reverse proxy to learn from. It only passes on GET requests. Real websites use a ready one, such as NGINX.
// Try it: node backend.mjs, then curl.exe -i localhost:3000/api/pages (on a Mac: curl).
import { createServer, request as ask } from 'node:http'
import { pipeline } from 'node:stream'

// Which server does which work. When a server moves, only this list changes.
const list = {
  '/api/pages': { host: 'localhost', port: 3001 },
  '/api/payments': { host: 'localhost', port: 3002 },
  '/api/photos': { host: 'localhost', port: 3003 },
}

createServer((request, response) => {
  const problem = (status, text) => response.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify({ problem: text }))
  if (request.method !== 'GET') return problem(405, 'Only GET')

  const [path] = request.url.split('?')
  const name = Object.keys(list).find((start) => path === start || path.startsWith(`${start}/`))
  if (!name) return problem(404, 'No such page')

  const headers = { ...request.headers, 'x-forwarded-for': request.socket.remoteAddress }
  delete headers.connection // this one is only for the way from the browser to the proxy
  const onward = ask({ ...list[name], path: request.url, headers }, (answer) => {
    response.writeHead(answer.statusCode, answer.headers)
    pipeline(answer, response, () => {}) // passes the answer back, piece by piece
  })
  onward.on('error', () => (response.headersSent ? response.destroy() : problem(502, 'The server behind the proxy does not answer')))
  onward.end()
}).listen(process.env.PORT ?? 3000)

// Three small servers behind it, only so that you can try it. In real life each one is its own program.
for (const [name, { host, port }] of Object.entries(list)) {
  const text = JSON.stringify({ text: `Hello from the server for ${name}` })
  createServer((request, response) => response.writeHead(200, { 'content-type': 'application/json' }).end(text)).listen(port, host)
}
