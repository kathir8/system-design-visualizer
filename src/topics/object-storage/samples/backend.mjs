import { createHmac, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto'
import { createServer } from 'node:http'

const database = new Map() // key: one short line. Never the photo
const storage = new Map() // the photos. In a real app this is Amazon S3 or Azure Blob Storage
const secret = randomBytes(32) // only the server and the storage know it

const sign = (method, key, until) => createHmac('sha256', secret).update(`${method} ${key} ${until}`).digest('hex')

// A link for one key, for reading or for saving, and only for one minute.
function makeLink(method, key) {
  const until = Date.now() + 60_000
  return `/storage/${key}?until=${until}&sign=${sign(method, key, until)}`
}

function isGood(method, key, query) {
  const given = Buffer.from(query.get('sign') ?? '')
  const right = Buffer.from(sign(method, key, query.get('until')))
  return given.length === right.length && timingSafeEqual(given, right) && Date.now() < Number(query.get('until'))
}

async function read(request, most) {
  const parts = []
  let size = 0
  for await (const part of request) {
    size += part.length
    if (size > most) throw new Error('Too big')
    parts.push(part)
  }
  return Buffer.concat(parts)
}

createServer(async (request, response) => {
  const json = (data) => response.setHeader('Content-Type', 'application/json').end(JSON.stringify(data))
  const say = (status) => response.writeHead(status).end()
  const { pathname, searchParams } = new URL(request.url, 'http://localhost')
  const [, area, second, third] = pathname.split('/')
  const { method } = request
  try {
    // The app: only names and links. A real app first checks who is asking.
    if (method === 'POST' && pathname === '/api/photos') {
      const { name } = JSON.parse(await read(request, 1000))
      const key = randomUUID()
      database.set(key, { name: String(name) })
      return json({ key, saveLink: makeLink('PUT', key) })
    }
    if (method === 'GET' && area === 'api' && second === 'photos') {
      return database.has(third) ? json({ link: makeLink('GET', third) }) : say(404)
    }
    // The storage: whoever has a good link gets in. Nobody else does.
    if (area === 'storage' && !isGood(method, second, searchParams)) return say(403)
    if (area === 'storage' && method === 'PUT') {
      const type = request.headers['content-type']
      if (!['image/png', 'image/jpeg'].includes(type)) return say(415)
      storage.set(second, { type, photo: await read(request, 10_000_000) }) // the whole photo, never a part
      return say(200)
    }
    if (area === 'storage' && method === 'GET' && storage.has(second)) {
      const { type, photo } = storage.get(second)
      return response.setHeader('Content-Type', type).end(photo)
    }
    say(404)
  } catch {
    response.writeHead(400, { Connection: 'close' }).end() // broken JSON, or a photo that is too big
  }
}).listen(3000)
