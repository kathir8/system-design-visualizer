// Try it: curl.exe -X POST -b jar -c jar localhost:3001/api/cart/tea, then with 3002, then /api/buy (on a Mac: curl)
import { randomUUID } from 'node:crypto'
import { createServer } from 'node:http'

// The same code as "In server memory". The load balancer must send each user back to the same server.
const carts = new Map() // session ID and cart, only in the memory of this server

createServer((request, response) => {
  const sent = request.headers.cookie?.match(/(?:^|; )sid=([\w-]{36})(?:;|$)/)?.[1]
  const id = carts.has(sent) ? sent : randomUUID()
  const cart = carts.get(id) ?? []
  const item = request.url.match(/^\/api\/cart\/(\w{1,20})$/)?.[1]
  const answer = (status, body) => response.writeHead(status, {
    'Content-Type': 'application/json',
    'Set-Cookie': `sid=${id}; HttpOnly; SameSite=Lax; Path=/`,
  }).end(JSON.stringify(body))

  if (request.method === 'POST' && item) {
    cart.push(item)
    carts.set(id, cart)
    return answer(200, { cart })
  }
  if (request.method === 'POST' && request.url === '/api/buy') {
    carts.delete(id)
    return cart.length ? answer(200, { bought: cart }) : answer(409, { problem: 'The cart is empty' })
  }
  answer(404, { problem: 'Not here' })
}).listen(process.env.PORT ?? 3000)
