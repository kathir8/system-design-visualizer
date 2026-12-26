import { createServer } from 'node:http'

const lists = { orders: ['stock', 'bill'], reviews: ['rating'] }
const online = new Map() // the name of each reader, and its open connection

function publish(topic, message) {
  for (const name of lists[topic]) {
    online.get(name)?.write(`data: ${JSON.stringify(message)}\n\n`)
  }
}

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost')
  if (req.method === 'POST' && url.pathname === '/orders') {
    publish('orders', await read(req))
    res.writeHead(202).end()
  } else if (req.method === 'POST' && url.pathname === '/reviews') {
    publish('reviews', await read(req))
    res.writeHead(202).end()
  } else if (url.pathname === '/events') {
    const name = url.searchParams.get('reader')
    res.writeHead(200, { 'content-type': 'text/event-stream' }).flushHeaders()
    online.set(name, res)
    res.on('close', () => online.get(name) === res && online.delete(name))
  } else {
    res.writeHead(404).end()
  }
}).listen(3000)

async function read(req) {
  let body = ''
  for await (const part of req) body += part
  return JSON.parse(body)
}
