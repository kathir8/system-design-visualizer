// Node.js, no extra packages. Three Maps stand for three cache servers.
import { createHash } from 'node:crypto'
import { createServer } from 'node:http'

const caches = { cache1: new Map(), cache2: new Map(), cache3: new Map() }
const names = Object.keys(caches)
const hash = (text) => createHash('md5').update(text).digest().readUInt32BE(0)

// Each server gets 100 places on the ring.
const PLACES = 100
const ring = names
  .flatMap((name) => Array.from({ length: PLACES }, (_, i) => ({ name, at: hash(`${name}-${i}`) })))
  .sort((a, b) => a.at - b.at)

function pick(key) {
  const at = hash(key)
  const next = ring.find((place) => place.at >= at) ?? ring[0]
  return next.name
}

const database = async (key) => JSON.stringify({ photo: key, likes: 12 }) // the slow part

createServer(async (req, res) => {
  const key = req.url
  if (!/^\/photos\?id=\d+&size=(small|large)$/.test(key)) return res.writeHead(404).end()

  const name = pick(key)
  const hit = caches[name].has(key)
  if (!hit) caches[name].set(key, await database(key))
  res.writeHead(200, { 'Content-Type': 'application/json', 'X-Cache': `${name} ${hit ? 'hit' : 'miss'}` })
  res.end(caches[name].get(key))
}).listen(3000)
