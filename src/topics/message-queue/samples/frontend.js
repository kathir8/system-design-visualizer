const form = document.querySelector('#booking')
const message = document.querySelector('#message')

form.addEventListener('submit', async (event) => {
  event.preventDefault()
  const { seat, startsAt } = Object.fromEntries(new FormData(form))
  message.textContent = 'One moment...'

  try {
    const answer = await fetch('/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ seat, startsAt }),
    })
    if (answer.status !== 202) throw new Error(`Status ${answer.status}`)
    message.textContent = 'Booked. Your ticket comes by mail.'
  } catch {
    message.textContent = 'We are not sure that it worked. Check your bookings before you try again.'
  }
})
