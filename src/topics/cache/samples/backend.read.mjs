// Try it: curl.exe localhost:3000/api/papers/timetable, two times (on a Mac: curl). The second answer comes at once.
import { createServer } from 'node:http'
import { setTimeout as wait } from 'node:timers/promises'

// This stands for a slow database. In a real app it is another machine.
const rows = new Map([['timetable', 'Maths is on Monday'], ['maths', 'What is 2 + 2?'], ['physics', 'What is light?'], ['english', 'Write a letter']])
const database = {
  async read(name) { await wait(300); return rows.get(name) ?? null },
  async write(name, text) { await wait(300); rows.set(name, text) },
}

const KEEP = 60_000 // a copy may stay for one minute

// This cache knows how to get what is missing. The rest of the app only asks the cache.
class Cache {
  copies = new Map()
  constructor(load) { this.load = load }

  get(name) {
    const copy = this.copies.get(name)
    if (copy && copy.until > Date.now()) return copy.text
    const text = this.load(name) // a promise: the answer comes later
    this.copies.set(name, { text, until: Date.now() + KEEP }) // whoever asks now waits for the same answer
    text.then((found) => found ?? this.forget(name), () => this.forget(name))
    return text
  }

  forget(name) { this.copies.delete(name) }
}

const cache = new Cache((name) => database.read(name))
const read = (name) => cache.get(name)

async function change(name, text) {
  await database.write(name, text)
  cache.forget(name)
}

createServer(async (request, response) => {
  const name = request.url.match(/^\/api\/papers\/(\w{1,20})$/)?.[1]
  const answer = (status, body) => response.writeHead(status, { 'Content-Type': 'application/json' }).end(JSON.stringify(body))

  if (request.method === 'GET' && name) {
    const text = await read(name)
    return text === null ? answer(404, { problem: 'No such paper' }) : answer(200, { name, text })
  }
  if (request.method === 'PUT' && name) {
    const text = await new Response(request).text()
    await change(name, text)
    return answer(200, { name, text })
  }
  answer(404, { problem: 'Not here' })
}).listen(process.env.PORT ?? 3000)
