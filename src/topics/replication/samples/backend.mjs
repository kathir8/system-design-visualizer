// Nothing to install. Run it with: node backend.mjs
// In a real project each of these three is a database on its own machine,
// and the primary itself sends its changes to the replicas.
import { createServer } from 'node:http'

const start = { 1: 'Free', 2: 'Latha', 3: 'Free', 4: 'Babu' }
const primary = { ...start }
const replicas = [{ ...start }, { ...start }]
let turn = 0

function save(house, tenant) {
  primary[house] = tenant
  for (const replica of replicas) setTimeout(() => { replica[house] = tenant }, 2000)
}

function databaseFor(newest) {
  if (newest) return primary
  turn = (turn + 1) % replicas.length
  return replicas[turn]
}

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost')
  const house = url.pathname.split('/')[3]
  const answer = (status, body) => response.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(body))

  if (request.method === 'GET' && url.pathname === '/api/houses') {
    return answer(200, databaseFor(url.searchParams.has('newest')))
  }
  if (request.method === 'PUT' && url.pathname === `/api/houses/${house}` && Object.hasOwn(start, house)) {
    let text = ''
    for await (const part of request) text += part
    save(house, text.slice(0, 20) || 'Free')
    return answer(200, { done: true })
  }
  answer(404, { error: 'Not found' })
}).listen(3000)
