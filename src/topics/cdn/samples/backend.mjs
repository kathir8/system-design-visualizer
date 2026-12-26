// Try it: node backend.mjs, then curl.exe -i localhost:3000/api/news (on a Mac: curl). Look at the line "cache-control".
import { createServer } from 'node:http'

const news = { 1: 'India plays the final tonight', 2: 'India won the final' } // every new News gets a new number
const newest = () => Object.keys(news).at(-1)

createServer((request, response) => {
  const answer = (status, keep, type, body) => {
    response.writeHead(status, { 'cache-control': keep, 'content-type': type })
    response.end(body)
  }
  const json = (status, keep, body) => answer(status, keep, 'application/json', JSON.stringify(body))
  const { pathname } = new URL(request.url, 'http://localhost')
  const number = pathname.match(/^\/files\/news\.(\d+)\.txt$/)?.[1]

  if (number && news[number]) answer(200, 'public, max-age=31536000, immutable', 'text/plain', news[number])
  else if (pathname === '/api/news') json(200, 'public, max-age=0, s-maxage=10', { file: `/files/news.${newest()}.txt` })
  else if (pathname === '/api/account') json(200, 'private, no-store', { text: 'This page is only for you' }) // a real app checks who asks
  else json(404, 'no-store', { problem: 'No such page' })
}).listen(process.env.PORT ?? 3000)
