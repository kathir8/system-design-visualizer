// The page has a #grade box (5 for class 5), a #show button and a #books line.
const find = (name) => document.querySelector(name);
const say = (text) => { find('#books').textContent = text; };

// The form. Only one small number in it is really ours.
const form = (grade) => `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <GetBooks xmlns="http://school-shop.example/"><grade>${grade}</grade></GetBooks>
  </soap:Body>
</soap:Envelope>`;

find('#show').onclick = async () => {
  try {
    const response = await fetch('/soap', {
      method: 'POST',
      headers: { 'Content-Type': 'text/xml; charset=utf-8', SOAPAction: '"http://school-shop.example/GetBooks"' },
      body: form(Number(find('#grade').value)),
    });
    // The answer is XML too. A mistake comes back as a Fault, with the reason inside.
    const answer = new DOMParser().parseFromString(await response.text(), 'text/xml');
    const texts = (tag) => [...answer.getElementsByTagName(tag)].map((part) => part.textContent);
    say(texts('faultstring')[0] ?? (texts('name').join(', ') || 'Try again later'));
  } catch {
    say('Try again later');
  }
};
