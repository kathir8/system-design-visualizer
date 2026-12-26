const list = document.querySelector('#houses')
const button = document.querySelector('#take')
let askNewestUntil = 0

async function show() {
  const newest = Date.now() < askNewestUntil
  const response = await fetch(newest ? '/api/houses?newest' : '/api/houses')
  if (!response.ok) throw new Error('No answer')
  const houses = await response.json()
  list.textContent = Object.entries(houses).map(([house, who]) => `House ${house}: ${who}`).join('\n')
}

async function take(house, name) {
  const response = await fetch(`/api/houses/${house}`, { method: 'PUT', body: name })
  if (!response.ok) throw new Error('Not saved')
  askNewestUntil = Date.now() + 10_000
  await show()
}

const sorry = () => { list.textContent = 'This did not work. Please try again.' }
button.addEventListener('click', () => take(3, 'Meena').catch(sorry))
show().catch(sorry)
