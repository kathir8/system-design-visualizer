// Try it: curl.exe -X PUT -d "Maths is on Tuesday" localhost:3000/api/papers/timetable, then localhost:3000/api/papers/timetable (on a Mac: curl)
import { createServer } from 'node:http'
import { setTimeout as wait } from 'node:timers/promises'

// This stands for a slow database. In a real app it is another machine.
const rows = new Map([['timetable', 'Maths is on Monday'], ['maths', 'What is 2 + 2?'], ['physics', 'What is light?'], ['english', 'Write a letter']])
const database = {
  async read(name) { await wait(300); return rows.get(name) ?? null },
  async write(name, text) { await wait(300); rows.set(name, text) },
}

const cache = new Map()
const waiting = new Set() // changes that the database does not have yet

async function read(name) {
  if (cache.has(name)) return cache.get(name)
  const text = await database.read(name)
  if (text !== null && !cache.has(name)) cache.set(name, text) // a newer one may have come while we waited
  return cache.get(name) ?? null
}

async function change(name, text) {
  cache.set(name, text) // fast: the user hears "saved" at once
  waiting.add(name)
}

// Every 5 seconds the newest text of each changed paper goes to the database.
setInterval(async () => {
  for (const name of [...waiting]) {
    waiting.delete(name)
    await database.write(name, cache.get(name)).catch(() => waiting.add(name)) // try again next time
  }
}, 5000)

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
