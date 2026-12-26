// Node.js, no extra packages. Three Maps stand for three cache servers.
import { createHash } from 'node:crypto'
import { createServer } from 'node:http'

const caches = { cache1: new Map(), cache2: new Map(), cache3: new Map() }
const names = Object.keys(caches)
const hash = (text) => createHash('md5').update(text).digest().readUInt32BE(0)

const ring = names
  .flatMap((name) => Array.from({ length: 100 }, (_, i) => ({ name, at: hash(`${name}-${i}`) })))
  .sort((a, b) => a.at - b.at)
const busy = { cache1: 0, cache2: 0, cache3: 0 } // requests that are open right now

function pick(key) {
  const all = names.reduce((sum, name) => sum + busy[name], 0) + 1
  const limit = Math.ceil((all / names.length) * 1.25)
  const at = hash(key)
  const start = Math.max(0, ring.findIndex((place) => place.at >= at))
  const fromHere = [...ring.slice(start), ...ring.slice(0, start)]
  return fromHere.find((place) => busy[place.name] < limit).name
}

const database = async (key) => JSON.stringify({ photo: key, likes: 12 }) // the slow part

createServer(async (req, res) => {
  const key = req.url
  if (!/^\/photos\?id=\d+&size=(small|large)$/.test(key)) return res.writeHead(404).end()

  const name = pick(key)
  busy[name]++
  res.on('close', () => busy[name]--)
  const hit = caches[name].has(key)
  if (!hit) caches[name].set(key, await database(key))
  res.writeHead(200, { 'Content-Type': 'application/json', 'X-Cache': `${name} ${hit ? 'hit' : 'miss'}` })
  res.end(caches[name].get(key))
}).listen(3000)
