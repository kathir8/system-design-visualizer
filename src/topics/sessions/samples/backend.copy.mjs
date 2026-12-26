// Try it: curl.exe -X POST -b jar -c jar localhost:3001/api/cart/tea, then with 3002, then /api/buy (on a Mac: curl)
import { randomUUID } from 'node:crypto'
import { createServer } from 'node:http'

const carts = new Map() // the carts of this server, and copies from the others
const others = (process.env.OTHERS ?? '').split(',').filter(Boolean) // such as http://localhost:3002

// Send the new cart to all other servers. One that has stopped must not hold us up.
const tellOthers = (id, cart) => Promise.allSettled(others.map((server) => fetch(`${server}/copy/${id}`, {
  method: 'PUT', body: JSON.stringify(cart), signal: AbortSignal.timeout(2000),
})))

createServer(async (request, response) => {
  const copy = request.url.match(/^\/copy\/([\w-]{36})$/)?.[1]
  if (request.method === 'PUT' && copy) {
    carts.set(copy, await new Response(request).json()) // a copy from another server
    return response.writeHead(204).end()
  }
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
    await tellOthers(id, cart)
    return answer(200, { cart })
  }
  if (request.method === 'POST' && request.url === '/api/buy') {
    carts.set(id, [])
    await tellOthers(id, [])
    return cart.length ? answer(200, { bought: cart }) : answer(409, { problem: 'The cart is empty' })
  }
  answer(404, { problem: 'Not here' })
}).listen(process.env.PORT ?? 3000)
