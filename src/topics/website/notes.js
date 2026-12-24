// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
// The ids of the variants match types.js.
export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Mainly used here',
    about: {
      en: 'The page itself is frontend work. This is the small sweet shop page from the story, with its words, looks and actions. Copy the JavaScript one into a file called index.html and open it in your browser.',
      ta: 'Page-e frontend vela thaan. Story la paatha chinna sweet kadai page idhu: words, looks, actions moonum iruku. JavaScript code-a index.html nu oru file la potu, browser la open panni paaru.',
    },
    samples: [
      {
        name: 'JavaScript', file: 'index.html', comment: '<!--',
        notes: [
          { line: 'h1 { color: blue; }', en: 'CSS gives the looks. Delete this line and the heading becomes plain black.', ta: 'CSS thaan looks kudukum. Indha line-a delete panna, heading plain black aagidum.' },
          { line: '<h1>Sweet shop</h1>', en: 'HTML holds the words. h1 means “the biggest heading”.', ta: 'HTML la words irukum. h1 na “periya heading” nu artham.' },
          { line: "button.addEventListener('click'", en: 'JavaScript waits for a tap on the button, and then changes its words.', ta: 'Button-a tap pannura varaikum JavaScript wait pannum. Tap panna, adhoda words-a maathum.' },
        ],
      },
      {
        name: 'Angular', file: 'frontend.angular.ts', comment: '//',
        notes: [
          { line: 'template: `', en: 'The same words. In Angular the HTML lives inside a component, a small block you can use again.', ta: 'Adhe words thaan. Angular la HTML oru component-kulla irukum. Component na, thirumba thirumba use panna mudiyura oru chinna block.' },
          { line: 'styles: `', en: 'The same looks. This CSS touches only this component.', ta: 'Adhe looks thaan. Indha CSS indha component-a mattum thaan maathum.' },
          { line: "this.label.set('Thank you!')", en: 'We change only the value. Angular changes the page for us.', ta: 'Naama value-a mattum maathurom. Page-a Angular maathidum.' },
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Important part',
    about: {
      en: 'The backend is the desk that is always open. It hears “Give me the page” and answers. How it makes the page depends on the type, so pick one.',
      ta: 'Backend thaan eppovum open-a irukura desk. “Page kudu” nu ketta badhil anuppum. Page-a eppadi seiyum nu type-a poruthu maarum, so onna select pannu.',
    },
    samples: [
      {
        name: 'Node.js', comment: '//',
        variants: [
          {
            id: 'ready', name: 'One paper for everyone', file: 'backend.ready.mjs',
            notes: [
              { line: "await readFile('index.html')", en: 'The finished page is read from a file. It is the same page as in the Frontend tab.', ta: 'Ready-ana page-a file la irundhu padikurom. Frontend tab la irukura adhe page thaan.' },
              { line: "request.url === '/'", en: '/ means the first page of the website.', ta: '/ na, website oda mudhal page.' },
              { line: 'response.end(page)', en: 'Everyone gets the same page. Nothing is worked out.', ta: 'Ellarukum adhe page. Pudhusa edhuvum seiyala.' },
            ],
          },
          {
            id: 'fresh', name: 'Written fresh for you', file: 'backend.fresh.mjs',
            notes: [
              { line: 'const orders = new Map', en: 'This is the order book. Real websites keep it in a database.', ta: 'Idhu thaan order book. Real website la idhu database la irukum.' },
              { line: 'orders.get(request.url)', en: 'The address says which order this person wants.', ta: 'Endha order venum nu address la irundhe theriyum.' },
              { line: '<h1>Your order: ${status}</h1>', en: 'The page is written now, with this person’s answer inside.', ta: 'Page-a ippo thaan ezhudhurom, avanga badhil-oda.' },
            ],
          },
          {
            id: 'app', name: 'Frame once, then small notes', file: 'backend.app.mjs',
            notes: [
              { line: "'/api/order/1'", en: 'The address starts with /api. By habit, such addresses give details and not pages.', ta: 'Address /api nu aarambikudhu. Ippadi irundha, page illa, details thaan tharum. Adhu oru pazhakkam.' },
              { line: "'application/json'", en: 'JSON is a simple way to write details so that programs can read them.', ta: 'JSON na, program padikura madhiri details-a simple-a ezhudhura vidham.' },
              { line: 'JSON.stringify({ status })', en: 'Only a small note goes back. The page in the browser puts it in the right place.', ta: 'Chinna note mattum thaan thirumba pogum. Browser la irukura page adha correct edathula podum.' },
            ],
          },
        ],
      },
      {
        name: 'C#', comment: '//',
        variants: [
          {
            id: 'ready', name: 'One paper for everyone', file: 'backend.ready.cs',
            notes: [
              { line: 'app.UseDefaultFiles()', en: 'If someone asks only for /, use index.html. This line must come before the next one.', ta: '/ nu mattum ketta, index.html-a eduthuko. Indha line adutha line-ku munnadi varanum.' },
              { line: 'app.UseStaticFiles()', en: 'Everything in the wwwroot folder is sent as it is. “Static” means it does not change by itself.', ta: 'wwwroot folder la irukuradhu ellam appadiye pogum. “Static” na, adhuva maaradhu nu artham.' },
              { line: 'app.Run(', en: 'The server starts and waits for people.', ta: 'Server start aagi, aalungaluku wait pannum.' },
            ],
          },
          {
            id: 'fresh', name: 'Written fresh for you', file: 'backend.fresh.cs',
            notes: [
              { line: '"/order/{id:int}"', en: '{id:int} takes the number from the address. /order/2 gives 2.', ta: '{id:int} address la irukura number-a edukum. /order/2 na, 2 varum.' },
              { line: 'orders.TryGetValue', en: 'Look in the order book. If the order is not there, answer “not found”.', ta: 'Order book la thedu. Illana “not found” nu sollu.' },
              { line: '<h1>Your order: {status}</h1>', en: 'The page is written now, with this person’s answer inside.', ta: 'Page-a ippo thaan ezhudhurom, avanga badhil-oda.' },
            ],
          },
          {
            id: 'app', name: 'Frame once, then small notes', file: 'backend.app.cs',
            notes: [
              { line: '"/api/order/{id:int}"', en: 'The address starts with /api. By habit, such addresses give details and not pages.', ta: 'Address /api nu aarambikudhu. Ippadi irundha, page illa, details thaan tharum. Adhu oru pazhakkam.' },
              { line: 'orders.TryGetValue', en: 'Look in the order book, the same as before.', ta: 'Munnadi madhiri-ye, order book la thedu.' },
              { line: 'Results.Ok(new { status })', en: 'Only a small note goes back, written as JSON. C# writes the JSON for you.', ta: 'JSON la ezhudhina chinna note mattum pogum. JSON-a C#-e ezhudhidum.' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Important part',
    about: {
      en: 'DevOps people put the page on a computer that is always on. For a page that is the same for everyone, these few lines are enough.',
      ta: 'Page-a eppovum on-la irukura computer la vekkuradhu DevOps vela. Ellarukum ore page na, indha konja line podhum.',
    },
    samples: [
      {
        name: 'NGINX', file: 'devops.nginx.conf', comment: '#',
        notes: [
          { line: 'root /usr/share/nginx/html', en: 'This is the shelf where the pages are kept.', ta: 'Pages ellam irukura shelf idhu thaan.' },
          { line: 'index index.html', en: 'If someone types only the website name, send this page.', ta: 'Website per-a mattum type panna, indha page-a anuppu.' },
          { line: '=404', en: 'If the page is not on the shelf, say 404. You saw this in “Try it yourself”.', ta: 'Shelf la page illana, 404 nu sollu. “Try it yourself” la paatha la, adhe thaan.' },
        ],
      },
      {
        name: 'Docker', file: 'Dockerfile', comment: '#',
        notes: [
          { line: 'FROM nginx:alpine', en: 'Docker packs a program with everything it needs into one box. We start from a box that already has NGINX.', ta: 'Oru program-aiyum adhuku thevaiyana ellathaiyum Docker ore box la podum. NGINX munnadiye irukura box la irundhu aarambikurom.' },
          { line: 'COPY index.html', en: 'Our page goes into the box.', ta: 'Namma page box-kulla pogudhu.' },
          { line: 'EXPOSE 80', en: 'This is a note that says the box answers at door number 80. Now the same box can run on any computer that has Docker.', ta: 'Indha box door number 80 la badhil sollum nu oru kurippu. Ippo Docker irukura endha computer laiyum idhe box odum.' },
        ],
      },
    ],
  },
]
