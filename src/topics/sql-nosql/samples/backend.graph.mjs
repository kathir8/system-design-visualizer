import { createServer } from 'node:http'
import neo4j from 'neo4j-driver'

// The address of the database comes from outside. Never write it in the code.
const db = neo4j.driver(
  process.env.DATABASE_URL,
  neo4j.auth.basic('neo4j', process.env.DATABASE_PASSWORD),
)

async function findTrip(name) {
  const { records } = await db.executeQuery(
    `MATCH (me:Person {name: $name})-[:FRIEND]-()-[:FRIEND]-(other)
     WHERE other <> me AND NOT (me)-[:FRIEND]-(other)
     RETURN DISTINCT other.name AS friend`,
    { name },
  )
  return records.length ? { name, mayKnow: records.map((row) => row.get('friend')) } : null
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
