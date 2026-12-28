// The server only gives links. The photo itself goes straight to the storage and comes straight from there.
async function ask(path, options) {
  const answer = await fetch(path, options)
  if (!answer.ok) throw new Error(`Status ${answer.status}`)
  return answer.json()
}

export async function savePhoto(file) {
  const { key, saveLink } = await ask('/api/photos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: file.name }),
  })
  const answer = await fetch(saveLink, { method: 'PUT', headers: { 'Content-Type': file.type }, body: file })
  if (!answer.ok) throw new Error(`Status ${answer.status}`)
  return key
}

export async function showPhoto(key, img) {
  let tries = 0
  const load = async () => { img.src = (await ask(`/api/photos/${key}`)).link }
  img.onerror = () => { if (tries++ < 1) load().catch(console.error) } // the link was too old: get one new link
  await load()
}

const message = document.querySelector('#message')
document.querySelector('#file').onchange = async (event) => {
  try {
    const key = await savePhoto(event.target.files[0])
    await showPhoto(key, document.querySelector('#photo'))
    message.textContent = `Saved as ${key}`
  } catch {
    message.textContent = 'This did not work. Please try again.'
  }
}
