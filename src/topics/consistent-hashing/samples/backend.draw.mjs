// Node.js, no extra packages. Three Maps stand for three cache servers.
import { createHash } from 'node:crypto'
import { createServer } from 'node:http'

const caches = { cache1: new Map(), cache2: new Map(), cache3: new Map() }
const names = Object.keys(caches)
const hash = (text) => createHash('md5').update(text).digest().readUInt32BE(0)

// Jump hash: when server number j comes, one of j keys jumps to it.
function jump(key, count) {
  let k = BigInt(hash(key))
  let at = -1
  let next = 0
  while (next < count) {
    at = next
    k = BigInt.asUintN(64, k * 2862933555777941757n + 1n)
    next = Math.floor((at + 1) * (2 ** 31 / (Number(k >> 33n) + 1)))
  }
  return at
}

const pick = (key) => names[jump(key, names.length)]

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
