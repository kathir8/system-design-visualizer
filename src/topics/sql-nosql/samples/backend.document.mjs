import { createServer } from 'node:http'
import { MongoClient } from 'mongodb'

// The address of the database comes from outside. Never write it in the code.
const trips = new MongoClient(process.env.DATABASE_URL).db('travel').collection('trips')

// One trip is one document, for example:
// { name: 'Esha', bus: 'Ooty', leaves: '6:00', lunch: 2, boat: 'yes' }
async function findTrip(name) {
  return trips.findOne({ name }, { projection: { _id: 0 } })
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
