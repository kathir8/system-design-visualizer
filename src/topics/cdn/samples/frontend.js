// The CDN stands in front of the whole website, so every address here goes to the nearest edge server first.
async function get(path, options) {
  const answer = await fetch(path, options)
  if (!answer.ok) throw new Error(`Status ${answer.status}`)
  return answer
}

export async function showNews(box) {
  try {
    const { file } = await (await get('/api/news')).json() // small, and new after 10 seconds
    box.textContent = await (await get(file)).text() // such as /files/news.2.txt
  } catch {
    box.textContent = 'Please try again in a minute.'
  }
}

export async function showAccount(box) {
  try {
    const { text } = await (await get('/api/account', { cache: 'no-store' })).json() // comes from the origin every time
    box.textContent = text
  } catch {
    box.textContent = 'Please try again in a minute.'
  }
}

const box = document.querySelector('#page')
document.querySelector('#news').onclick = () => showNews(box)
document.querySelector('#account').onclick = () => showAccount(box)
