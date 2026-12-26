import { createServer } from 'node:http'
import { DatabaseSync } from 'node:sqlite' // comes with Node.js

const db = new DatabaseSync('priority.db')
db.exec(`CREATE TABLE IF NOT EXISTS queue (
  id INTEGER PRIMARY KEY, work TEXT, urgent INTEGER, tries INTEGER DEFAULT 0, locked_until INTEGER DEFAULT 0)`)
const put = db.prepare('INSERT INTO queue (work, urgent) VALUES (?, ?)')
// Urgent ones first. Among them, and among the others, the oldest one first.
const take = db.prepare(`UPDATE queue SET locked_until = ?, tries = tries + 1
  WHERE id = (SELECT id FROM queue WHERE locked_until < ? AND tries < 3
              ORDER BY urgent DESC, id LIMIT 1)
  RETURNING id, work`)
const ack = db.prepare('DELETE FROM queue WHERE id = ?')

createServer(async (req, res) => {
  if (req.method !== 'POST' || req.url !== '/orders') return res.writeHead(404).end()
  let text = ''
  for await (const part of req) text += part
  let order
  try { order = JSON.parse(text) } catch { return res.writeHead(400).end() }
  const soon = Date.parse(order.startsAt) - Date.now() < 60 * 60 * 1000 // the show starts in an hour
  put.run(JSON.stringify(order), soon ? 1 : 0)
  res.writeHead(202).end() // 202 means: we have it, the work comes later
}).listen(3000)

async function makeTicket(order) {
  console.log('Ticket for seat', order.seat) // draw the ticket and send the mail here
}

async function worker() {
  const now = Date.now()
  const message = take.get(now + 30_000, now)
  if (message) {
    try {
      await makeTicket(JSON.parse(message.work))
      ack.run(message.id)
    } catch (error) { console.error(message.id, error) } // no ack, so it comes again
  }
  setTimeout(worker, message ? 0 : 500)
}
worker()
