// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
import { allTypes } from './types.js'

const note = (line, en, ta) => ({ line, en, ta })
// One file for each type, with the name of that type.
const variants = (list) => allTypes.map(({ id, name }) => ({ id, name, ...list[id] }))

const colour = 'The colour is only on this screen. No request goes out. This is step 3.'
const colourTa = 'Colour indha screen la mattum thaan maarudhu. Endha request-um pogala. Idhu thaan step 3.'
const sizeEn = 'The page checks early and asks at once, so no trip is wasted. This is step 5.'
const sizeTa = 'Page munnadiye paathu udane kekkudhu, so oru trip-um waste aagadhu. Idhu thaan step 5.'

const js = {
  file: 'frontend.js',
  notes: [
    note('button.onclick =', colour, colourTa),
    note("return say('Which size?')", sizeEn, sizeTa),
    note("fetch('/api/orders'", 'Here the request goes to the backend. The page sends only the wish. It does not decide the price. This is step 4.', 'Inga request backend-ku pogudhu. Page venumgradha mattum anuppum, price-a adhu mudivu pannadhu. Idhu thaan step 4.'),
  ],
}
const ng = {
  file: 'frontend.angular.ts',
  notes: [
    note("colour = signal('red')", colour, colourTa),
    note("this.message.set('Which size?')", sizeEn, sizeTa),
    note("'/api/orders'", 'Here the request goes to the backend. The number and the price come back with the answer. This is step 4.', 'Inga request backend-ku pogudhu. Number-um price-um badhil kooda varum. Idhu thaan step 4.'),
  ],
}
const rules = ['The rules are only here. In the frontend, anyone could read them and change their own copy.', 'Rule ellam inga mattum thaan iruku. Frontend la irundha, yaar venalum padichu avanga copy-a maathidalam.']
const again = ['The backend checks again. A request can also come without our page. This is step 6.', 'Backend marubadiyum check pannudhu. Namma page illamale kooda request varalam. Idhu thaan step 6.']
const price = ['The price is from our own list. If a request brings a price of its own, it is not used.', 'Price namma sondha list la irundhu varudhu. Request adhoda sondha price kondu vandhaalum, adha use panna maatom.']
const agree = ['Both teams agree on this one address. Everything else can change on each side.', 'Indha oru address-a rendu team-um othukuranga. Matha ellam avanga avanga pakkam maaralam.']
const longer = ['The helper asks the main backend, and it keeps no rule of its own. So no old price can stay here, as on the bad day.', 'Helper main backend kitta kekkum, sondhama endha rule-um vechukadhu. So bad day maari pazhaya price inga thanga mudiyadhu.']
const small = ['The full answer has four parts. The phone shows two, so it gets only two.', 'Mulu badhil la naalu part iruku. Phone rendu thaan kaatum, so rendu mattum thaan pogum.']
const secret = ['The secret key opens everything. It comes from outside the code, and it never goes into a page.', 'Secret key ellathaiyum thirandhudum. Adhu code-ku veliya irundhu varudhu, eppovum oru page kulla pogave koodadhu.']
const open = ['It asks for the orders that are not sent yet. The service answers this address by itself.', 'Innum anuppadha order-a kekkudhu. Indha address-ku andha service thaanave badhil sollum.']
const pack = ['The people in the shop see what they have to pack.', 'Enna pack pannanum nu kadai la irukuravangaluku theriyum.']

export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Mainly used here',
    about: {
      en: 'This is the part that people see and tap. It does the small things by itself and sends the big ones to the backend. The code is the same for one project and for two. With a helper only the address changes. A rented backend also wants a key, and it answers in its own way.',
      ta: 'Makkal paathu tap pannura part idhu thaan. Chinna vishayatha idhu thaniyave seiyum, periya vishayatha backend-ku anuppum. Ore project-o rendu project-o, code onnu thaan. Helper irundha address mattum thaan maarum. Vaadagai backend-ku oru key-um venum, badhilum adhoda style la varum.',
    },
    samples: [
      {
        name: 'JavaScript', comment: '//',
        variants: variants({
          together: js,
          separate: js,
          helper: {
            file: 'frontend.helper.js',
            notes: [js.notes[0], js.notes[1], note("fetch('/phone/orders'", 'The phone page has a helper of its own. The page for laptops asks /laptop/orders.', 'Phone page-ku thani helper iruku. Laptop page /laptop/orders kitta kekkum.')],
          },
          rented: {
            file: 'frontend.rented.js',
            notes: [
              note('const KEY =', 'Everyone can read this key, and that is fine. Rules in the service must say what it may do. A secret key must never be here.', 'Indha key-a yaar venalum padikalam, adhula thappu illa. Adhu enna seiyalam nu andha service la rule podanum. Secret key inga irukave koodadhu.'),
              js.notes[1],
              note('fetch(ORDERS', 'The page talks to the rented backend directly. Nobody wrote a program for this address.', 'Page neradiya vaadagai backend kitta pesudhu. Indha address-ku yaarum program ezhudhala.'),
            ],
          },
        }),
      },
      {
        name: 'Angular', comment: '//',
        variants: variants({
          together: ng,
          separate: ng,
          helper: {
            file: 'frontend.angular.helper.ts',
            notes: [ng.notes[0], ng.notes[1], note("'/phone/orders'", 'The phone page has a helper of its own. The page for laptops asks /laptop/orders.', 'Phone page-ku thani helper iruku. Laptop page /laptop/orders kitta kekkum.')],
          },
          rented: {
            file: 'frontend.angular.rented.ts',
            notes: [
              note('const KEY =', 'Everyone can read this key, and that is fine. Rules in the service must say what it may do. A secret key must never be here.', 'Indha key-a yaar venalum padikalam, adhula thappu illa. Adhu enna seiyalam nu andha service la rule podanum. Secret key inga irukave koodadhu.'),
              ng.notes[1],
              note('this.http.post(ORDERS', 'The page talks to the rented backend directly. Nobody wrote a program for this address.', 'Page neradiya vaadagai backend kitta pesudhu. Indha address-ku yaarum program ezhudhala.'),
            ],
          },
        }),
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Mainly used here',
    about: {
      en: 'This is the part that nobody sees. It keeps the rules and the prices, and it checks every request again. With a rented backend you do not write this part. To keep the samples small, the orders stay only in memory here. A real shop keeps them in a database.',
      ta: 'Yaarum paakadha part idhu thaan. Rule, price ellam inga irukum, ovvoru request-aiyum marubadi check pannum. Vaadagai backend na, indha part-a nee ezhudha vendam. Sample chinnadha iruka, order ellam inga memory la mattum thaan iruku. Nijamana kadai adha database la vechukum.',
    },
    samples: [
      {
        name: 'Node.js', comment: '//',
        variants: variants({
          together: { file: 'backend.together.mjs', notes: [note("const PAGE = {", 'The page is part of this program. If the page changes, the whole project goes online again.', 'Page indha program oda oru part. Page maarina, mulu project-um marubadi online poganum.'), note('if (!shoe?.sizes.includes(size))', ...again), note('price: shoe.price', ...price)] },
          separate: { file: 'backend.separate.mjs', notes: [note('const SHOES = {', ...rules), note('if (!shoe?.sizes.includes(size))', ...again), note("request.url === '/api/orders'", ...agree)] },
          helper: { file: 'backend.helper.mjs', notes: [note('fetch(`${BACKEND}/api/orders`', ...longer), note('{ no: full.no, price: full.price }', ...small), note("return [502", 'If the main backend is off, the helper says so in simple words.', 'Main backend off-a irundha, helper adha simple-a sollidum.')] },
          rented: { file: 'backend.rented.mjs', notes: [note('SHOP_SECRET_KEY } = process.env', ...secret), note('sent=is.false', ...open), note('console.log(', ...pack)] },
        }),
      },
      {
        name: 'C#', comment: '//',
        variants: variants({
          together: { file: 'backend.together.cs', notes: [note('app.UseStaticFiles()', 'The page is part of this program. If the page changes, the whole project goes online again.', 'Page indha program oda oru part. Page maarina, mulu project-um marubadi online poganum.'), note('!shoe.Sizes.Contains(', ...again), note('shoe.Price)', ...price)] },
          separate: { file: 'backend.separate.cs', notes: [note('var shoes = new Dictionary', ...rules), note('app.MapPost("/api/orders"', ...agree), note('!shoe.Sizes.Contains(', ...again)] },
          helper: { file: 'backend.helper.cs', notes: [note('http.PostAsync(', ...longer), note('price = full.GetProperty("price")', ...small), note('statusCode: 502', 'If the main backend is off, the helper says so in simple words.', 'Main backend off-a irundha, helper adha simple-a sollidum.')] },
          rented: { file: 'backend.rented.cs', notes: [note('GetEnvironmentVariable("SHOP_SECRET_KEY")', ...secret), note('sent=is.false', ...open), note('Console.WriteLine(', ...pack)] },
        }),
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Important part',
    about: {
      en: 'Somebody must put both sides online and join them. NGINX stands at the entrance: it sends the page, and it passes the orders on. Docker Compose starts all the parts together. The two files for one type belong together.',
      ta: 'Rendu pakkathaiyum yaaravadhu online pottu inaikanum. NGINX vaasal la nikkum: page-a anuppum, order-a ulla anuppi vidum. Docker Compose ella part-aiyum onna start pannum. Oru type oda rendu file-um onnuku onnu sondham.',
    },
    samples: [
      {
        name: 'NGINX', comment: '#',
        variants: variants({
          together: { file: 'devops.nginx.together.conf', notes: [note('listen 80;', 'People knock here, and never at the program itself.', 'Makkal inga thaan thattuvanga, neradiya program kitta illa.'), note('location / {', 'One rule for everything, because one program answers everything.', 'Ellathukum ore rule, yen na ore program thaan ellathukum badhil solludhu.'), note('proxy_pass http://app:3000;', '`app` is the name of the service in the Docker Compose file.', '`app` na Docker Compose file la irukura service oda per.')] },
          separate: { file: 'devops.nginx.separate.conf', notes: [note('root /usr/share/nginx/html;', 'The files of the frontend are here. NGINX sends them, even when the backend is off. This is step 7.', 'Frontend oda file ellam inga iruku. Backend off-a irundhaalum NGINX adha anuppum. Idhu thaan step 7.'), note('location /api/ {', 'Everything that starts with /api/ is for the backend.', '/api/ nu aarambikura ellame backend-ku thaan.'), note('proxy_pass http://backend:3000;', 'The browser sees only one address. It does not notice that there are two projects.', 'Browser-ku ore address thaan theriyum. Rendu project iruku nu adhuku theriyadhu.')] },
          helper: { file: 'devops.nginx.helper.conf', notes: [note('location /phone/ {', 'Requests of the phone page go to the helper for phones.', 'Phone page oda request phone helper-ku pogum.'), note('location /laptop/ {', 'Requests of the laptop page go to the other helper.', 'Laptop page oda request innoru helper-ku pogum.'), note('# There is no way from outside', 'Only the helpers can reach the main backend.', 'Main backend kitta helper mattum thaan poga mudiyum.')] },
          rented: { file: 'devops.nginx.rented.conf', notes: [note('try_files $uri /index.html;', 'If the file is there, it is sent. If not, the page itself is sent.', 'File irundha adhu pogum. Illana page-e pogum.'), note('add_header Cache-Control no-cache;', 'The browser first asks if the page has changed. So people see a new page the next time they open it.', 'Page maaridhucha nu browser mudhalla kekkum. So page maarina, adutha thadava open pannum podhu pudhusu theriyum.'), note('# No way to a backend is needed', 'There is only the frontend here. Somebody else looks after the rest.', 'Inga frontend mattum thaan iruku. Mathadha vera yaaro paathupanga.')] },
        }),
      },
      {
        name: 'Docker Compose', comment: '#',
        variants: variants({
          together: { file: 'devops.compose.together.yaml', notes: [note('build: .', 'A new colour on the page means building all of this again.', 'Page la oru pudhu colour na, idhu mulusaiyum marubadi build pannanum.'), note('"8080:80"', 'You open the shop at this address.', 'Indha address la kadai-a open pannalam.'), note('- app', 'NGINX starts after the app.', 'App start aana apram NGINX start aagum.')] },
          separate: { file: 'devops.compose.separate.yaml', notes: [note('build: ./backend', 'The backend has a folder of its own. Nobody outside can reach it directly.', 'Backend-ku thani folder. Veliya irundhu yaarum neradiya adha thoda mudiyadhu.'), note('- ./frontend:/usr/share/nginx/html:ro', 'The frontend has its own folder too. You can change it, and the backend goes on running.', 'Frontend-kum thani folder. Adha maathalam, backend adhu paatuku odum.'), note('- backend', 'NGINX starts after the backend.', 'Backend start aana apram NGINX start aagum.')] },
          helper: { file: 'devops.compose.helper.yaml', notes: [note('build: ./backend', 'There is one main backend with all the rules.', 'Ella rule-um iruka main backend onnu thaan.'), note('build: ./phone-helper', 'The helper for phones is a small program of its own.', 'Phone helper oru thani chinna program.'), note('build: ./laptop-helper', 'One more kind of screen means one more part to build and to run.', 'Innum oru vagai screen na, katti oota innum oru part.')] },
          rented: { file: 'devops.compose.rented.yaml', notes: [note('image: nginx:stable-alpine', 'This is the only part that you run.', 'Nee oota vendiya part idhu mattum thaan.'), note('"8080:80"', 'You open the shop at this address.', 'Indha address la kadai-a open pannalam.'), note('- ./frontend:/usr/share/nginx/html:ro', 'Only the files of the frontend are here. The backend runs at the service.', 'Frontend file mattum thaan inga iruku. Backend andha service kitta odudhu.')] },
        }),
      },
    ],
  },
]
