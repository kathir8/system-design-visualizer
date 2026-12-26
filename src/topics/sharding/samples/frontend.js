// The page has <form id="search"><input name="text"></form> and <pre id="orders"></pre>.
const form = document.querySelector('#search')
const list = document.querySelector('#orders')

async function find(text) {
  const key = /^\d+$/.test(text) ? 'number' : 'name'
  const response = await fetch(`/api/orders?${new URLSearchParams({ [key]: text })}`)
  if (!response.ok) throw new Error('No answer')
  const orders = await response.json()
  list.textContent = orders.map((order) => `Order ${order.number}: ${order.name}`).join('\n') || 'No order found'
}

form.addEventListener('submit', (event) => {
  event.preventDefault()
  const text = new FormData(form).get('text').trim()
  find(text).catch(() => { list.textContent = 'This did not work. Please try again.' })
})
