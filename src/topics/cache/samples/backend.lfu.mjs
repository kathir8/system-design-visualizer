// Try it: curl.exe localhost:3000/api/papers/timetable two times (on a Mac: curl), then maths, physics and english. Now timetable is still fast, and maths is slow again.
import { createServer } from 'node:http'
import { setTimeout as wait } from 'node:timers/promises'

// This stands for a slow database. In a real app it is another machine.
const rows = new Map([['timetable', 'Maths is on Monday'], ['maths', 'What is 2 + 2?'], ['physics', 'What is light?'], ['english', 'Write a letter']])
const database = {
  async read(name) { await wait(300); return rows.get(name) ?? null },
  async write(name, text) { await wait(300); rows.set(name, text) },
}

const PLACES = 3
const cache = new Map() // each copy counts how often it was used

async function read(name) {
  const copy = cache.get(name)
  if (copy) {
    copy.uses++
    return copy.text
  }
  const text = await database.read(name)
  if (text === null) return null
  if (!cache.has(name) && cache.size >= PLACES) {
    const [least] = [...cache].reduce((a, b) => (b[1].uses < a[1].uses ? b : a))
    cache.delete(least)
  }
  cache.set(name, { text, uses: 1 })
  return text
}

async function change(name, text) {
  await database.write(name, text)
  cache.delete(name)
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
