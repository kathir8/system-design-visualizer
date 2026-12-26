const list = document.querySelector('#orders')
const state = document.querySelector('#state')

const events = new EventSource('/events?reader=stock')

events.onopen = () => { state.textContent = 'Live' }

events.onmessage = (event) => {
  const order = JSON.parse(event.data)
  const line = document.createElement('li')
  line.textContent = `Order ${order.id}`
  list.prepend(line)
}

events.onerror = () => { state.textContent = 'Not connected. Trying again.' }
