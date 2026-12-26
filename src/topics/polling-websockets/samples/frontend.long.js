// The page has a #news list.
let last = 0; // the number of the last news that this page has

async function wait() {
  try {
    // The answer comes only when there is news, or after 25 quiet seconds.
    const response = await fetch(`/wait?after=${last}`);
    if (!response.ok) throw new Error('The server has a problem');
    (await response.json()).forEach(show);
    // No rest here: ask again at once, and wait for the next news.
    wait();
  } catch {
    // Something went wrong. Rest a little, so that the server is not flooded.
    setTimeout(wait, 3000);
  }
}

function show(news) {
  last = news.id;
  const row = document.createElement('li');
  row.textContent = news.text;
  document.querySelector('#news').append(row);
}

wait();
