// The browser keeps the cookie of the server and sends it with every request by itself.
const ask = (path) => fetch(path, { method: 'POST' }).catch(() => ({ status: 503 })) // no server answers

export async function add(item) {
  const answer = await ask(`/api/cart/${item}`)
  if (answer.status !== 200) return 'Please try again in a minute.'
  const { cart } = await answer.json()
  return `In your cart: ${cart.join(', ')}`
}

export async function buy() {
  const answer = await ask('/api/buy')
  if (answer.status === 409) return 'Your cart is empty. Please add your things again.'
  if (answer.status !== 200) return 'Please try again in a minute.'
  const { bought } = await answer.json()
  return `You bought: ${bought.join(', ')}`
}
