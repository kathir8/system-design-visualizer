// The page has a #news list.
let last = 0; // the number of the last news that this page has

async function ask() {
  try {
    // "Is there anything after number 3?"
    const response = await fetch(`/news?after=${last}`);
    // Most of the time this list is empty.
    if (response.ok) (await response.json()).forEach(show);
  } catch {
    // The internet is gone for a moment. The next question tries again.
  }
  // A rest of 5 seconds, and then the same question again.
  setTimeout(ask, 5000);
}

function show(news) {
  last = news.id;
  const row = document.createElement('li');
  row.textContent = news.text;
  document.querySelector('#news').append(row);
}

ask();
