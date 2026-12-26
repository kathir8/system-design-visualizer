// Try it: curl.exe -X POST -b jar -c jar localhost:3001/api/cart/tea, then with 3002, then /api/buy (on a Mac: curl)
import { randomUUID } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'node:http'

// The shared store: here a folder that all servers can open, so there is nothing to install. Big apps often use Redis.
const store = process.env.STORE ?? './sessions'
await mkdir(store, { recursive: true })
const read = (id) => readFile(`${store}/${id}.json`, 'utf8').then(JSON.parse, () => null)
const write = (id, cart) => writeFile(`${store}/${id}.json`, JSON.stringify(cart))

createServer(async (request, response) => {
  const sent = request.headers.cookie?.match(/(?:^|; )sid=([\w-]{36})(?:;|$)/)?.[1]
  const saved = sent && await read(sent)
  const id = saved ? sent : randomUUID()
  const cart = saved || []
  const item = request.url.match(/^\/api\/cart\/(\w{1,20})$/)?.[1]
  const answer = (status, body) => response.writeHead(status, {
    'Content-Type': 'application/json',
    'Set-Cookie': `sid=${id}; HttpOnly; SameSite=Lax; Path=/`,
  }).end(JSON.stringify(body))

  if (request.method === 'POST' && item) {
    cart.push(item)
    await write(id, cart)
    return answer(200, { cart })
  }
  if (request.method === 'POST' && request.url === '/api/buy') {
    await write(id, [])
    return cart.length ? answer(200, { bought: cart }) : answer(409, { problem: 'The cart is empty' })
  }
  answer(404, { problem: 'Not here' })
}).listen(process.env.PORT ?? 3000)
