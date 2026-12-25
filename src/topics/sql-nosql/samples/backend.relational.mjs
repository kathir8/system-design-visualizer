import { createServer } from 'node:http'
import pg from 'pg'

// The address of the database comes from outside. Never write it in the code.
const db = new pg.Pool({ connectionString: process.env.DATABASE_URL })

async function findTrip(name) {
  const { rows } = await db.query(
    `SELECT trips.name, buses.town AS bus, buses.leaves
     FROM trips
     JOIN buses ON buses.no = trips.bus
     WHERE trips.name = $1`,
    [name],
  )
  return rows[0]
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
