// The page has a <b id="board"></b>.
async function look() {
  try {
    // We ask our own server. It heard the news from the webhook.
    const response = await fetch('/board', { cache: 'no-store' });
    if (response.ok) show(await response.json());
  } catch {
    // The internet is gone for a moment. The next look tries again.
  }
  setTimeout(look, 3000);
}

function show({ boxes }) {
  document.querySelector('#board').textContent = `${boxes} boxes`;
}

look();
