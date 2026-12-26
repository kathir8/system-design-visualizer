// The page has a #news list and a #state line.
const state = document.querySelector('#state');
let last = 0; // the number of the last news that this page has

function listen() {
  // One request. The answer stays open, and news keeps coming on it.
  const events = new EventSource(`/events?after=${last}`);
  events.onopen = () => { state.textContent = 'Listening'; };

  events.onmessage = (event) => {
    last = event.lastEventId;
    const row = document.createElement('li');
    row.textContent = event.data;
    document.querySelector('#news').append(row);
  };

  events.onerror = () => {
    state.textContent = 'Connecting again...';
    // If the line breaks, the browser connects again by itself.
    // CLOSED means that it gave up. Then we start a new one.
    if (events.readyState === EventSource.CLOSED) setTimeout(listen, 3000);
  };
}

listen();
