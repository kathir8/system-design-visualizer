const button = document.querySelector('#pay')
const message = document.querySelector('#message')

async function pay(payment) {
  button.disabled = true
  message.textContent = 'Please wait.'
  try {
    const response = await fetch('/api/payments', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payment),
    })
    if (response.ok) message.textContent = 'Paid.'
    else if (response.status === 409) message.textContent = 'Not possible. Nothing was changed.'
    else throw new Error('No clear answer')
  } catch {
    message.textContent = 'We do not know if it worked. Look at your balance first.'
  }
  button.disabled = false
}

button.addEventListener('click', () => pay({ from: 'Ravi', to: 'Meena', amount: 30 }))
