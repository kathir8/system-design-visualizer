import { createServer } from 'node:http'
import { createClient } from 'redis'

// The address of the database comes from outside. Never write it in the code.
const db = createClient({ url: process.env.DATABASE_URL })
db.on('error', (error) => console.error(error.message))
await db.connect()

async function findTrip(name) {
  const text = await db.get(`trip:${name}`)
  return text && JSON.parse(text)
}

createServer(async (request, response) => {
  const json = { 'content-type': 'application/json' }
  try {
    const trip = await findTrip(decodeURIComponent(request.url.replace('/api/trips/', '')))
    response.writeHead(trip ? 200 : 404, json).end(JSON.stringify(trip ?? { error: 'Not found' }))
  } catch {
    response.writeHead(500, json).end(JSON.stringify({ error: 'Please try again later' }))
  }
}).listen(3000)
