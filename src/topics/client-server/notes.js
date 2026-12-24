// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Mainly used here',
    about: {
      en: 'The frontend is the client. It is the customer who orders a dosa. It sends a request and waits for the response. This code asks our own server, as most websites do today.',
      ta: 'Frontend thaan client. Dosa order pannura customer madhiri. Request anuppi, response-kaga wait pannum. Innaiku mukkalvaasi website madhiri, indha code namma server kitta kekkum.',
    },
    samples: [
      {
        name: 'JavaScript', file: 'frontend.js', comment: '//',
        notes: [
          { line: "await fetch('/api/orders'", en: 'The client speaks first. fetch sends the request and waits, like the customer in step 3.', ta: 'Mudhalla pesuradhu client thaan. fetch request-a anuppi wait pannum, step 3 la paatha customer madhiri.' },
          { line: "{ dish: 'dosa', price: 60 }", en: 'This is the order slip. Anyone can change it on their own computer, so the server must check it.', ta: 'Idhu thaan order slip. Avanga computer la yaar venalum idha maathalam, so server check pannanum.' },
          { line: '.catch(() =>', en: 'If the server is off, no answer comes. Here we write that in the console. A real page shows it to the user.', ta: 'Server off-a irundha badhil varadhu. Inga adha console la ezhudhurom. Unmaiyana page la, user-ku theriyura madhiri kaatanum.' },
        ],
      },
      {
        name: 'Angular', file: 'frontend.angular.ts', comment: '//',
        notes: [
          { line: ".post<{ message: string }>('/api/orders'", en: 'The same request to the same address. In Angular, HttpClient carries it.', ta: 'Adhe address-ku adhe request. Angular la HttpClient adha eduthutu pogum.' },
          { line: 'next: (answer) =>', en: 'This runs when the server says yes. Then we show its message on the page.', ta: 'Server “yes” nu sonna idhu odum. Adhoda message-a page la kaaturom.' },
          { line: "?? 'The server did not answer'", en: 'If the server said no, we show its reason. If it did not answer, we show this text.', ta: 'Server “no” nu sonna, adhu sonna kaaranatha kaaturom. Badhile varala na, indha text-a kaaturom.' },
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Mainly used here',
    about: {
      en: 'The backend is the server. It is the kitchen in the story. It waits for a request, checks it with its own list, and sends a response.',
      ta: 'Backend thaan server. Story la paatha kitchen. Request-kaga wait pannum, adhoda own list-a vechu check pannum, response anuppum.',
    },
    samples: [
      {
        name: 'Node.js', file: 'backend.mjs', comment: '//',
        notes: [
          { line: "const prices = new Map(", en: 'The price list of the kitchen. It stays on the server, so a client cannot change it.', ta: 'Kitchen oda price list. Idhu server laye irukum, so client-ala maatha mudiyadhu.' },
          { line: 'prices.get(order.dish) !== order.price', en: 'The check from step 5. If the price on the slip is wrong, the server says no.', ta: 'Step 5 la paatha check. Slip la vilai thappa irundha, server mudiyadhu nu sollidum.' },
          { line: 'server.listen(3000)', en: 'The server never speaks first. It waits at door number 3000. This number is called a port.', ta: 'Server mudhalla pesave pesadhu. 3000 nu oru door la wait pannum. Andha number peru port.' },
        ],
      },
      {
        name: 'C#', file: 'backend.cs', comment: '//',
        notes: [
          { line: 'app.MapPost("/api/orders"', en: 'When an order comes to this address, run this code.', ta: 'Indha address-ku order vandha, indha code-a run pannu.' },
          { line: 'price != order.Price', en: 'The check from step 5. The server looks at its own list, not at the price the client wrote.', ta: 'Step 5 la paatha check. Client ezhudhina vilaiya nambama, server adhoda list-a paakum.' },
          { line: 'app.Run("http://0.0.0.0:3000")', en: 'Wait for requests at door number 3000. 0.0.0.0 means other machines can reach it too.', ta: '3000 nu oru door la request-ku wait pannu. 0.0.0.0 na, vera machine-um idha reach panna mudiyum.' },
        ],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Important part',
    about: {
      en: 'DevOps people keep the server on, so clients always get an answer. They also decide which doors are open to the outside.',
      ta: 'DevOps la irukuravanga server-a eppovum on-la vechupanga, appo thaan client-ku eppovum badhil varum. Veliya irundhu endha door open nu mudivu pannuradhum avanga thaan.',
    },
    samples: [
      {
        name: 'NGINX', file: 'devops.nginx.conf', comment: '#',
        notes: [
          { line: 'listen 80;', en: 'NGINX is also a server. It waits for clients at door number 80.', ta: 'NGINX-um oru server thaan. Door number 80 la client-kaga wait pannum.' },
          { line: 'location /api/ {', en: 'If the address starts with /api/, it is a question for our server program, not a page.', ta: 'Address /api/ nu aarambicha, adhu page illa, namma server program-ku oru kelvi.' },
          { line: 'proxy_pass http://127.0.0.1:3000', en: 'Now NGINX asks our program. So here NGINX is the client, as in step 6.', ta: 'Ippo NGINX namma program kitta kekkudhu. So inga NGINX thaan client, step 6 madhiri.' },
        ],
      },
      {
        name: 'Docker', file: 'devops.compose.yaml', comment: '#',
        notes: [
          { line: 'image: node:22-alpine', en: 'A ready box with Node.js inside. The same box works on any computer that has Docker.', ta: 'Node.js ulla irukura ready-ana box. Docker irukura endha computer laiyum idhe box vela seiyum.' },
          { line: '"3000:3000"', en: 'This opens door number 3000 of the box to the outside. Without it, clients on other computers cannot reach the server.', ta: 'Box oda 3000 nu irukura door-a veliya open pannudhu. Idhu illana, vera computer la irukura client server-a reach panna mudiyadhu.' },
          { line: 'restart: unless-stopped', en: 'If the server program stops by itself, Docker starts it again. That is how it stays on day and night.', ta: 'Server program thaana ninna, Docker marubadiyum start pannum. Appadi thaan raathiri pagal on-la iruku.' },
        ],
      },
    ],
  },
]
