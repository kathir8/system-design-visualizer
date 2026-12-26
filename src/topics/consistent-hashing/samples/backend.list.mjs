// Node.js, no extra packages. Three Maps stand for three cache servers.
import { createHash } from 'node:crypto'
import { createServer } from 'node:http'

const caches = { cache1: new Map(), cache2: new Map(), cache3: new Map() }
const names = Object.keys(caches)
const hash = (text) => createHash('md5').update(text).digest().readUInt32BE(0)

// 12 slots. The list says which server has which slot. Redis Cluster has 16384 slots.
const list = [
  'cache1', 'cache2', 'cache3', 'cache1', 'cache2', 'cache3',
  'cache1', 'cache2', 'cache3', 'cache1', 'cache2', 'cache3',
]

const pick = (key) => list[hash(key) % list.length]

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
