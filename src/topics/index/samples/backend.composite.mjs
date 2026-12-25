import { createServer } from 'node:http'
import pg from 'pg'

// The address of the database comes from outside. Never write it in the code.
const db = new pg.Pool({ connectionString: process.env.DATABASE_URL })

async function findBooks({ writer, upto }) {
  const { rows } = await db.query(
    `SELECT title, price FROM books
     WHERE writer = $1 AND price <= $2
     ORDER BY price`,
    [writer, upto],
  )
  return rows
}

createServer(async (request, response) => {
  const json = { 'content-type': 'application/json' }
  try {
    const { pathname, searchParams } = new URL(request.url, 'http://localhost')
    if (pathname !== '/api/books') return response.writeHead(404, json).end('{}')
    const books = await findBooks(Object.fromEntries(searchParams))
    response.writeHead(200, json).end(JSON.stringify(books))
  } catch {
    response.writeHead(500, json).end(JSON.stringify({ error: 'Please try again later' }))
  }
}).listen(3000)
