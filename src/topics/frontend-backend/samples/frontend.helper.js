// The page has a #shoe, buttons with data-colour, a #size box, a #buy button and a #message line.
const find = (name) => document.querySelector(name);
const say = (text) => { find('#message').textContent = text; };

// A small thing: the page changes the colour by itself. No request goes out.
for (const button of document.querySelectorAll('[data-colour]')) {
  button.onclick = () => { find('#shoe').style.background = button.dataset.colour; };
}

// A big thing. The phone page asks its own helper, not the main backend.
find('#buy').onclick = async () => {
  const size = Number(find('#size').value);
  if (!size) return say('Which size?');

  say('Please wait');
  try {
    const response = await fetch('/phone/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'Boots', size }),
    });
    const answer = await response.json();
    say(response.ok ? `Order ${answer.no}: ${answer.price} rupees` : answer.message);
  } catch {
    say('Try again later');
  }
};
