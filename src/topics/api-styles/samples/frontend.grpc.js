// The page has a #grade box (5 for class 5), a #show button and a #books line.
const find = (name) => document.querySelector(name);
const say = (text) => { find('#books').textContent = text; };

find('#show').onclick = async () => {
  const grade = Number(find('#grade').value);
  try {
    // A browser cannot speak gRPC directly. So the page asks the shop in the normal way.
    const response = await fetch(`/books/${grade}`);
    if (response.status === 404) return say('No such class');
    if (!response.ok) return say('Try again later');

    // Behind this address, the shop asked the store room with gRPC. The page does not notice it.
    const books = await response.json();
    say(books.map((book) => book.name).join(', '));
  } catch {
    say('Try again later');
  }
};
