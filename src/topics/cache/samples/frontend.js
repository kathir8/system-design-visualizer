const KEEP = 30_000 // a copy may stay for 30 seconds
const copies = new Map()

export async function readPaper(name) {
  const copy = copies.get(name)
  if (copy && copy.until > Date.now()) return copy.text // no request at all
  const answer = await fetch(`/api/papers/${name}`)
  if (answer.status === 404) return 'There is no such paper.'
  if (!answer.ok) return 'Please try again in a minute.'
  const { text } = await answer.json()
  copies.set(name, { text, until: Date.now() + KEEP })
  return text
}

export async function changePaper(name, text) {
  const answer = await fetch(`/api/papers/${name}`, { method: 'PUT', body: text })
  copies.delete(name) // our own copy is old now
  return answer.ok ? 'Saved.' : 'Please try again in a minute.'
}
