async function showBooks(search) {
  const list = document.querySelector('#books')
  const response = await fetch(`/api/books?${new URLSearchParams(search)}`)
  if (!response.ok) {
    list.textContent = 'Please try again later.'
    return
  }

  const books = await response.json()
  list.replaceChildren(...books.map((book) => {
    const line = document.createElement('li')
    line.textContent = `${book.title}: ₹${book.price}`
    return line
  }))
}

showBooks({ writer: 'Meena', upto: 80 })
