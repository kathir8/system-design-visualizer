// The page has a #grade box (5 for class 5), a #show button and a #books line.
const find = (name) => document.querySelector(name);
const say = (text) => { find('#books').textContent = text; };

find('#show').onclick = async () => {
  const grade = Number(find('#grade').value);
  try {
    // REST: every thing has its own address, and GET means "give it to me".
    const response = await fetch(`/books/${grade}`);
    if (response.status === 404) return say('No such class');
    if (!response.ok) return say('Try again later');

    // The ready set comes with name, price and pages, but this page shows only the names.
    const books = await response.json();
    say(books.map((book) => book.name).join(', '));
  } catch {
    say('Try again later');
  }
};
