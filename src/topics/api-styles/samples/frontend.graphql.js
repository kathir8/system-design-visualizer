// The page has a #grade box (5 for class 5), a #show button and a #books line.
const find = (name) => document.querySelector(name);
const say = (text) => { find('#books').textContent = text; };

// The list: only the names. No price and no pages will come.
const query = 'query Books($grade: Int!) { books(grade: $grade) { name } }';

find('#show').onclick = async () => {
  const grade = Number(find('#grade').value);
  try {
    // GraphQL: always the same address, and the list goes inside the request.
    const response = await fetch('/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables: { grade } }),
    });
    const { data, errors } = await response.json();
    // A mistake in the list can also come back with the status 200.
    if (errors) return say('Try again later');
    say(data.books.map((book) => book.name).join(', ') || 'No such class');
  } catch {
    say('Try again later');
  }
};
