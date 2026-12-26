// Nothing to install. Run it with: node backend.mjs (Node.js 22.13 or newer)
import { readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { DatabaseSync } from 'node:sqlite'

const db = new DatabaseSync('savings.db')
db.exec(readFileSync('setup.sql', 'utf8')) // the SQLite sample under DevOps
const change = db.prepare('UPDATE accounts SET balance = balance + ? WHERE name = ?')

function pay({ from, to, amount }) {
  if (!Number.isInteger(amount) || amount < 1) throw new Error('Wrong amount')
  db.exec('BEGIN IMMEDIATE')
  try {
    const rows = change.run(-amount, from).changes + change.run(amount, to).changes
    if (rows !== 2) throw new Error('No such account')
    db.exec('COMMIT')
  } catch (error) {
    db.exec('ROLLBACK')
    throw error
  }
}

createServer(async (request, response) => {
  const answer = (status, body) => response.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(body))
  if (request.method !== 'POST' || request.url !== '/api/payments') return answer(404, { error: 'Not found' })
  let text = ''
  for await (const part of request) text += part
  try {
    pay(JSON.parse(text))
    answer(200, { done: true })
  } catch {
    answer(409, { error: 'This payment is not possible' })
  }
}).listen(3000)
