// The page has a #news list, and a #form with a #text box.
let last = 0; // the number of the last news that this page has
let socket;

function connect() {
  // ws:// or wss://, on the same server as this page.
  const server = location.origin.replace('http', 'ws');
  socket = new WebSocket(`${server}/talk?after=${last}`);

  socket.onmessage = (event) => {
    const news = JSON.parse(event.data);
    if (news.id) last = news.id; // an "OK" for our own words has no number
    const row = document.createElement('li');
    row.textContent = news.text;
    document.querySelector('#news').append(row);
  };

  // Nobody connects again for us. We must do it.
  socket.onclose = () => setTimeout(connect, 3000);
}

document.querySelector('#form').onsubmit = (event) => {
  event.preventDefault();
  const box = document.querySelector('#text');
  if (socket.readyState !== WebSocket.OPEN) return; // not connected now
  // Speak at any time, on the same line.
  socket.send(box.value);
  box.value = '';
};

connect();
