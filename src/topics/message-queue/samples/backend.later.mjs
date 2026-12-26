import { createServer } from 'node:http'
import { DatabaseSync } from 'node:sqlite' // comes with Node.js

const db = new DatabaseSync('delay.db')
db.exec(`CREATE TABLE IF NOT EXISTS queue (
  id INTEGER PRIMARY KEY, work TEXT, start_at INTEGER, tries INTEGER DEFAULT 0, locked_until INTEGER DEFAULT 0)`)
const put = db.prepare('INSERT INTO queue (work, start_at) VALUES (?, ?)')
// A message is invisible until its time has come.
const take = db.prepare(`UPDATE queue SET locked_until = ?, tries = tries + 1
  WHERE id = (SELECT id FROM queue WHERE locked_until < ? AND start_at <= ? AND tries < 3
              ORDER BY start_at LIMIT 1)
  RETURNING id, work`)
const ack = db.prepare('DELETE FROM queue WHERE id = ?')

createServer(async (req, res) => {
  if (req.method !== 'POST' || req.url !== '/orders') return res.writeHead(404).end()
  let text = ''
  for await (const part of req) text += part
  let order
  try { order = JSON.parse(text) } catch { return res.writeHead(400).end() }
  put.run(JSON.stringify(order), Date.now() + 10 * 60 * 1000) // ten minutes to pay
  res.writeHead(202).end() // 202 means: we have it, the work comes later
}).listen(3000)

const paid = new Set() // the seats that are paid. A real app asks its database

async function checkSeat(order) {
  console.log('Seat', order.seat, paid.has(order.seat) ? 'is paid' : 'is free again')
}

async function worker() {
  const now = Date.now()
  const message = take.get(now + 30_000, now, now)
  if (message) {
    try {
      await checkSeat(JSON.parse(message.work))
      ack.run(message.id)
    } catch (error) { console.error(message.id, error) } // no ack, so it comes again
  }
  setTimeout(worker, message ? 0 : 500)
}
worker()
