// Try it: curl.exe -X POST -b jar -c jar localhost:3001/api/cart/tea, then with 3002, then /api/buy (on a Mac: curl)
import { createHmac, timingSafeEqual } from 'node:crypto'
import { createServer } from 'node:http'

const key = process.env.SIGN_KEY // long and random, the same on every server, and never in the code
if (!key) throw new Error('Please set SIGN_KEY')

const sign = (text) => createHmac('sha256', key).update(text).digest('base64url')
const pack = (cart) => {
  const text = Buffer.from(JSON.stringify({ cart, until: Date.now() + 3600_000 })).toString('base64url')
  return `${text}.${sign(text)}`
}
const open = (note = '') => {
  const [text, stamp = ''] = note.split('.')
  const real = Buffer.from(sign(text))
  const got = Buffer.from(stamp)
  if (got.length !== real.length || !timingSafeEqual(got, real)) return [] // somebody changed it
  const { cart, until } = JSON.parse(Buffer.from(text, 'base64url'))
  return until > Date.now() ? cart : [] // too old
}

createServer((request, response) => {
  const cart = open(request.headers.cookie?.match(/(?:^|; )cart=([\w.-]+)/)?.[1])
  const item = request.url.match(/^\/api\/cart\/(\w{1,20})$/)?.[1]
  const answer = (status, body, next = cart) => response.writeHead(status, {
    'Content-Type': 'application/json',
    'Set-Cookie': `cart=${pack(next)}; HttpOnly; SameSite=Lax; Path=/`,
  }).end(JSON.stringify(body))

  if (request.method === 'POST' && item && cart.length < 50) { // a cookie has room for about 4,000 letters
    const next = [...cart, item]
    return answer(200, { cart: next }, next)
  }
  if (request.method === 'POST' && request.url === '/api/buy') {
    return cart.length ? answer(200, { bought: cart }, []) : answer(409, { problem: 'The cart is empty' })
  }
  answer(404, { problem: 'Not here' })
}).listen(process.env.PORT ?? 3000)
