// The page has a #shoe, buttons with data-colour, a #size box, a #buy button and a #message line.
const find = (name) => document.querySelector(name);
const say = (text) => { find('#message').textContent = text; };

// This service gives you a ready-made backend. The key may be seen by everyone.
const ORDERS = 'https://your-project.supabase.co/rest/v1/orders';
const KEY = 'sb_publishable_your-key';

// A small thing: the page changes the colour by itself. No request goes out.
for (const button of document.querySelectorAll('[data-colour]')) {
  button.onclick = () => { find('#shoe').style.background = button.dataset.colour; };
}

// A big thing: only the ready-made backend can take the order.
find('#buy').onclick = async () => {
  const size = Number(find('#size').value);
  if (!size) return say('Which size?');

  say('Please wait');
  try {
    const response = await fetch(ORDERS, {
      method: 'POST',
      headers: { apikey: KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'Boots', size }),
    });
    say(response.ok ? 'Your order is in' : 'This order is not possible');
  } catch {
    say('Try again later');
  }
};
