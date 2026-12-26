import { createServer } from 'node:http'

const boxes = { stock: [], bill: [] }
const online = new Map() // the name of each reader, and its open connection

function publish(message) {
  for (const [name, box] of Object.entries(boxes)) {
    box.push(message)
    if (box.length > 1000) box.shift()
    empty(name)
  }
}

function empty(name) {
  while (online.has(name) && boxes[name]?.length) {
    const message = boxes[name].shift()
    online.get(name).write(`data: ${JSON.stringify(message)}\n\n`)
  }
}

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost')
  if (req.method === 'POST' && url.pathname === '/orders') {
    publish(await read(req))
    res.writeHead(202).end()
  } else if (url.pathname === '/events') {
    const name = url.searchParams.get('reader')
    res.writeHead(200, { 'content-type': 'text/event-stream' }).flushHeaders()
    online.set(name, res)
    res.on('close', () => online.get(name) === res && online.delete(name))
    empty(name)
  } else {
    res.writeHead(404).end()
  }
}).listen(3000)

async function read(req) {
  let body = ''
  for await (const part of req) body += part
  return JSON.parse(body)
}
