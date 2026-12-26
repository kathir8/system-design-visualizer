// The page needs <button data-id="7" data-size="small"> for each photo, and <p id="likes"></p>.
const likes = document.querySelector('#likes')

// The same photo must always have the same address, letter by letter.
function photoUrl({ id, size }) {
  const query = new URLSearchParams({ size, id })
  query.sort() // always id first, then size
  return `/photos?${query}`
}

async function show(photo) {
  const res = await fetch(photoUrl(photo))
  if (!res.ok) {
    likes.textContent = 'This photo cannot be shown now'
    return
  }
  const { likes: count } = await res.json()
  likes.textContent = `${count} likes`
}

for (const button of document.querySelectorAll('button[data-id]')) {
  button.addEventListener('click', () => show(button.dataset))
}
