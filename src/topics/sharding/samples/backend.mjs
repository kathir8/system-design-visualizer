// Nothing to install. Run it with: node backend.mjs
// In a real project each of these three is a database on its own machine.
import { createServer } from 'node:http'

const shards = [new Map(), new Map(), new Map()]
let last = 40

const shardFor = (number) => shards[number % shards.length]

function save(name) {
  last += 1
  shardFor(last).set(last, name)
  return { number: last, name }
}

function findByNumber(number) {
  return shardFor(number).has(number) ? [{ number, name: shardFor(number).get(number) }] : []
}

function findByName(name) {
  return shards.flatMap((shard) => [...shard].filter(([, n]) => n === name).map(([number]) => ({ number, name })))
}

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost')
  const answer = (status, body) => response.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(body))

  if (url.pathname !== '/api/orders') return answer(404, { error: 'Not found' })
  if (request.method === 'POST') {
    let name = ''
    for await (const part of request) name += part
    return answer(201, save(name.slice(0, 20) || 'Guest'))
  }
  const number = url.searchParams.get('number')
  if (number && !/^\d+$/.test(number)) return answer(400, { error: 'The number is wrong' })
  answer(200, number ? findByNumber(Number(number)) : findByName(url.searchParams.get('name')))
}).listen(3000)
