import { createServer } from 'node:http'
import cassandra from 'cassandra-driver'

// The address of the database comes from outside. Never write it in the code.
const db = new cassandra.Client({
  contactPoints: [process.env.DATABASE_HOST],
  localDataCenter: 'datacenter1',
  keyspace: 'travel',
})

// The table has PRIMARY KEY (name, at), and the newest stop comes first.
async function findTrip(name) {
  const { rows } = await db.execute(
    'SELECT stop FROM stops_by_trip WHERE name = ? LIMIT 3',
    [name],
    { prepare: true },
  )
  return rows.length ? { name, lastStops: rows.map((row) => row.stop) } : null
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
