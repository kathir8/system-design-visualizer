// The page asks only its own website. Which server gives the answer is a secret of the reverse proxy.
async function ask(path) {
  const answer = await fetch(path) // no server name here, only a path
  if (!answer.ok) throw new Error(`Status ${answer.status}`)
  return answer.json()
}

const box = document.querySelector('#page')

async function show(path) {
  try {
    const { text } = await ask(path)
    box.textContent = text
  } catch {
    box.textContent = 'Please try again in a minute.' // such as 502, when the server behind the proxy is away
  }
}

document.querySelector('#pages').onclick = () => show('/api/pages')
document.querySelector('#payments').onclick = () => show('/api/payments')
document.querySelector('#photos').onclick = () => show('/api/photos')
