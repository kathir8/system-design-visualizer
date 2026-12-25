import cluster from 'node:cluster'
import { createServer } from 'node:http'
import { availableParallelism } from 'node:os'

const store = process.env.STORE // the address of the shared store, the "one book"

if (cluster.isPrimary) {
  // A bigger machine helps only if every core has work: one copy for each core.
  for (let i = 0; i < availableParallelism(); i++) cluster.fork()
} else {
  createServer(async (request, response) => {
    const user = request.url.match(/^\/api\/coupons\/(\d+)$/)?.[1]
    if (request.method !== 'POST' || !user) return response.writeHead(404).end()
    // Nothing is kept in this server, so any other server can take the next request.
    const answer = await fetch(`${store}/coupons/${user}`, {
      method: 'PUT',
      headers: { 'If-None-Match': '*' }, // write it only if it is not there yet
      body: 'used',
    }).catch(() => ({ status: 503 }))
    const status = answer.status === 412 ? 409 : answer.ok ? 201 : 503
    response.writeHead(status).end()
  }).listen(3000)
}
