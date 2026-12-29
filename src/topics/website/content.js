import { PARTS } from './sim.js'

// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    sim: { visitors: 4, talk: true, every: 1.2, newPhones: true },
    title: 'Everybody asks the same question',
    shop: {
      en: 'A sweet shop is famous. From every home, people send someone to ask, “What is the price today?” The owner tells them one by one. The others stand and wait.',
      ta: 'Oru famous sweet kadai. Ella veetla irundhum “Innaiku enna vilai?” nu kekka oruthara anuppuranga. Owner ovvorutharukum thaniya badhil solluranga. Mathavanga nikkuranga, wait pannuranga.',
    },
    computer: {
      en: 'You keep the price list in your laptop. Every friend asks you for it, and you send it to each one yourself. It is the same work again and again.',
      ta: 'Price list un laptop la iruku. Ovvoru friend-um kekka, nee ovvorutharukum thaniya anuppura. Adhe vela-a thirumba thirumba seiyura.',
    },
  },
  {
    sim: { visitors: 3, talk: true, every: 1.4, events: [{ at: 0, off: true, night: true }] },
    title: 'At night, nobody answers',
    shop: {
      en: 'Night comes and the owner goes to sleep. People still want to know the price, but there is nobody to tell them. They go back with no answer.',
      ta: 'Raathiri aachu, owner thoonga poitanga. Aana makkal-ku innum vilai therinjikanum. Solla yaarum illa, so badhil illama thirumbi poranga.',
    },
    computer: {
      en: 'You close your laptop and sleep. The price list is still inside it, but nobody can reach it now.',
      ta: 'Nee laptop-a moodi thoongita. Price list innum adhukulla thaan iruku, aana ippo yaaralaiyum eduka mudiyadhu.',
    },
  },
  {
    sim: { visitors: 4, every: 2.2, events: [{ at: 5, night: true }, { at: 13, night: false }], loop: 18 },
    title: 'Write it once, on a page',
    shop: {
      en: 'The owner writes everything on one page and keeps a desk that is open day and night. Whoever asks gets a copy at once, even at night. The owner can sleep.',
      ta: 'Owner ellathaiyum oru page la ezhudhi, eppovum open-a irukura oru desk la vechutanga. Yaar kettalum udane oru copy, raathiri kooda. Owner nimmadhiya thoongalam.',
    },
    computer: {
      en: 'You put the page on a computer that is always on. That computer is called a server. A page, or a set of pages, that anyone can open from there is called a website.',
      ta: 'Page-a eppovum on-la irukura oru computer la vekkura. Andha computer peru server. Anga irundhu yaar venalum open panna mudiyura oru page, illana pala pages, adhuku peru thaan website.',
    },
  },
  {
    sim: { visitors: 1, every: 2.4, travel: 1.9 },
    title: 'Your helper brings the page',
    shop: {
      en: 'You do not go to the shop. You tell your helper the name of the shop. The helper walks there, asks for the page, and brings a copy home for you.',
      ta: 'Nee kadai-ku poga vendam. Un helper kitta kadai per-a mattum sollu. Helper anga poi, page-a kettu, oru copy veetuku eduthutu varuvanga.',
    },
    computer: {
      en: 'Now you are the one who asks. The helper is your browser, such as Chrome or Safari. You type the address of the website. If you type only the shop’s name, you may see a search list first. The browser asks the server, the server sends the page, and the browser shows it.',
      ta: 'Ippo kekkuradhu nee. Andha helper thaan un browser: Chrome, Safari madhiri. Nee website address-a type pannuva. Kadai per-a mattum type panna, mudhalla search list varalam. Browser server kitta kekkum, server page anuppum, browser adha unaku kaatum.',
    },
  },
  {
    sim: { visitors: 1, every: 4, travel: 1.3, parts: PARTS },
    title: 'A page comes in parts',
    shop: {
      en: 'The paper with the words comes first. It says, “This page also needs colours, a button that works and a picture.” So helpers go again and bring each one. The page becomes complete in front of you.',
      ta: 'Mudhalla words irukura paper varum. Adhula “Indha page-ku colour, vela seiyura button, picture ellam venum” nu irukum. So helpers marubadiyum poi ovvonna eduthutu varuvanga. Un kannu munnadiye page full aagum.',
    },
    computer: {
      en: 'HTML gives the words and the button. CSS gives the colours and shapes. JavaScript decides what happens here when you tap Buy. Pictures are separate files. The browser reads the HTML first, and then asks for the rest.',
      ta: 'Words-um button-um HTML la irukum. Colour, shape ellam CSS kudukum. Inga Buy-a tap panna enna nadakanum nu solradhu JavaScript. Pictures thani file. Browser mudhalla HTML-a padikum, apram matha ellathaiyum kekkum.',
    },
  },
  {
    sim: { visitors: 3, every: 6, events: [{ at: 8, price: 25 }, { at: 20, price: 30 }, { at: 32, price: 20 }], loop: 36 },
    title: 'Change it once, everyone can see it',
    shop: {
      en: 'The price changes. The owner corrects one page, not a thousand papers. The next person who asks gets the new price. But a paper that is already at home still shows the old one.',
      ta: 'Vilai maarudhu. Owner oru page-a mattum maathina podhum, aayiram paper illa. Adutha kekkuravangaluku pudhu vilai. Aana munnadiye veetla irukura paper la pazhaya vilai thaan irukum.',
    },
    computer: {
      en: 'The page on the server is changed once. Anyone who opens it now gets the new one. A screen that was already open shows the old page until it is refreshed.',
      ta: 'Server la oru thadava maathina podhum. Ippo open pannuravangaluku pudhu page. Munnadiye open-a irukura screen la, refresh pannura varaikum pazhaya page thaan irukum.',
    },
  },
  {
    sim: { visitors: 3, every: 2.6, events: [{ at: 0, off: true }] },
    title: 'What if the desk is closed?',
    shop: {
      en: 'One day the desk is closed. The page is safe inside, but nobody can get it. A helper who comes now goes back with nothing. So the shop pays for a desk that somebody looks after day and night.',
      ta: 'Oru naal desk close. Page ulla bathirama iruku, aana yaaralaiyum vaanga mudiyadhu. Ippo vara helper verum kaiyoda thirumba poranga. So raathiri pagal paathukura oru desk-ku kadai kaasu kudukudhu.',
    },
    computer: {
      en: 'If the server stops, the browser says that the page cannot be reached. So most people rent a server from a company that keeps it on all the time. This is called hosting.',
      ta: 'Server ninna, browser “page-a reach panna mudiyala” nu sollum. So mukkalvaasi per, eppovum on-la vechu paathukura oru company kitta server-a rent-ku edupanga. Adhu peru hosting.',
    },
  },
  {
    sim: { visitors: 4, every: 0.9, travel: 0.7, marks: true },
    title: 'You use this every day',
    shop: {
      en: 'Exam marks used to be on a paper on the school wall. Everyone had to go there and push through the crowd. Now each home sends its helper, and the same list reaches every home. You can stay inside.',
      ta: 'Munnadi exam mark school suvathula ottuvanga. Ellarum anga poi koottathula idichu paakanum. Ippo ovvoru veetla irundhum helper poi, adhe list-a veetuke eduthutu varanga. Nee veetlaye irukalam.',
    },
    computer: {
      en: 'Exam results, train times, the news, a hotel menu that opens with a QR code. Each one is a page on some server, and your browser brings it to you.',
      ta: 'Exam result, train time, news, QR code scan panna varum hotel menu. Ellame edho oru server la irukura page thaan, un browser unaku eduthutu varudhu.',
    },
  },
]

export const tryIt = {
  sim: { visitors: 3, every: 6, parts: PARTS, tryIt: true },
  title: 'Now it is your turn',
  shop: {
    en: 'Change the price, take away one of the “Parts of the page”, or turn off “Shop desk is open”. When nobody from a home is on the road any more, ask again from that home in the picture. What does it get now?',
    ta: 'Vilai-a maathu, “Parts of the page” la onna eduthudu, illana “Shop desk is open”-a off pannu. Oru veetla irundhu ponavanga ellam thirumba vandhadhum, picture la andha veetla irundhu marubadiyum kelu. Ippo enna kidaikudhu?',
  },
  computer: {
    en: 'Change the price, take away one of the “Parts of the page”, or turn off “Server is on”. When a phone has finished loading, refresh it in the picture. What does it show now?',
    ta: 'Vilai-a maathu, “Parts of the page” la onna eduthudu, illana “Server is on”-a off pannu. Oru phone la loading mudinjadhum, picture la adha refresh pannu. Ippo enna theriyudhu?',
  },
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  opened: { shop: 'Received', computer: 'Opened' },
  answered: 'Answered',
  waiting: 'Waiting',
  lost: 'Got nothing',
  // In "Try it yourself" these three count finished visits, each visit once. They never count files.
  visitsFull: 'Visits: full page',
  visitsPart: 'Visits: only a part',
  visitsNone: 'Visits: no page',
  wrong: 'Not helpful',
  time: 'Time each',
  visitors: { shop: 'Homes', computer: 'Phones' },
  price: 'Price on the page',
  on: { shop: 'Shop desk is open', computer: 'Server is on' },
  parts: 'Parts of the page',
}

export const partNames = {
  words: { name: 'Words', tech: 'HTML' },
  looks: { name: 'Looks', tech: 'CSS' },
  actions: { name: 'Actions', tech: 'JavaScript' },
  picture: { name: 'Picture', tech: 'Photo' },
  frame: { name: 'Big frame', tech: 'Program' },
  note: { name: 'Small note', tech: 'Details' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  good: say(
    ['Whoever asks now gets the full page with today’s price.', 'Ippo yaar kettalum full page kidaikum, innaiku vilai-oda.'],
    ['Whoever opens the page now gets all of it, with today’s price.', 'Ippo yaar open pannalum full page varum, innaiku vilai-oda.'], true),
  // Shown after every new price. It stays true, also when everybody has the new price already.
  old: say(
    ['The price has changed. Whoever asks now gets the new one. A paper from before keeps the old price until that home asks again.', 'Vilai maaridichu. Ippo kekkuravangaluku pudhu vilai kidaikum. Munnadiye vaangina paper la, andha veetla irundhu marubadiyum kekkura varaikum pazhaya vilai thaan irukum.'],
    ['The price has changed. Whoever opens the page now gets the new one. A page from before shows the old price until it is refreshed.', 'Vilai maaridichu. Ippo page-a open pannuravangaluku pudhu vilai varum. Munnadiye open-a irukura page la, refresh pannura varaikum pazhaya vilai thaan theriyum.']),
  off: say(
    ['The desk is closed. Whoever asks now gets no answer. A home that was still getting its page keeps only the parts that came.', 'Desk close. Ippo yaar kettalum badhil kidaikadhu. Page paadhi vandhutu irundha veetla, vandha part mattum thaan irukum.'],
    ['The server is off. Whoever opens or refreshes the page now gets no answer. A phone that was still loading keeps only the parts that came.', 'Server off. Ippo yaar page-a open pannalum, refresh pannalum badhil varadhu. Loading paadhi la irundha phone la, vandha part mattum thaan irukum.']),
  // Shown after a repair, also when a price changed at the same time. It stays true until everybody has the new page.
  repaired: say(
    ['Some visits brought no page, or only a part of it. All is ready again now. Ask again from a home, and the full page comes with today’s price.', 'Sila visit la page varala, illana oru part mattum thaan vandhuchu. Ippo ellam ready. Veetla irundhu marubadiyum kelu, innaiku vilai-oda full page varum.'],
    ['Some visits got no page, or only a part of it. All files are ready again now. Refresh a phone, and the full page comes with today’s price.', 'Sila visit la page varala, illana oru part mattum thaan vandhuchu. Ippo ella file-um ready. Phone-a refresh pannu, innaiku vilai-oda full page varum.']),
  'no-words': say(
    ['The words are missing. Whoever asks again gets no page at all.', 'Words illa. Marubadiyum kettavangaluku page-e kidaikadhu.'],
    ['The HTML is missing. After a refresh there is no page at all. This is the famous “404 Not Found”.', 'HTML illa. Refresh pannina page-e varadhu. Famous-ana “404 Not Found” idhu thaan.']),
  'no-looks': say(
    ['The looks are missing. Whoever asks again can still read the page, but it is plain.', 'Looks illa. Marubadiyum ketta padikura madhiri page varum, aana romba plain-a irukum.'],
    ['The CSS is missing. After a refresh people can still read the page, but it is plain.', 'CSS illa. Refresh pannina padika mudiyum, aana romba plain-a irukum.']),
  'no-actions': say(
    ['The actions are missing. Whoever asks again gets a button that does nothing.', 'Actions illa. Marubadiyum ketta button varum, aana tap panna onnum nadakadhu.'],
    ['The JavaScript is missing. After a refresh the button is there, but tapping it does nothing.', 'JavaScript illa. Refresh pannina button irukum, aana tap panna onnum nadakadhu.']),
  'no-picture': say(
    ['The picture is missing. Whoever asks again gets an empty box, but the rest works.', 'Picture illa. Marubadiyum ketta kaali box varum, aana matha ellam correct-a irukum.'],
    ['The photo is missing. After a refresh there is an empty box, but the rest works.', 'Photo illa. Refresh pannina kaali box irukum, aana matha ellam vela seiyum.']),
}

export const recap = {
  line: {
    en: 'A website is one page or many pages on a server. When the server is off, nobody can open them. Your browser asks for a page, gets it and shows it to you.',
    ta: 'Website na, server la irukura oru page, illana pala pages. Server off na, yaaralaiyum adha open panna mudiyadhu. Un browser page-a kettu vaangi unaku kaatum.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'Many people need to see something, from any place and at any time.',
        ta: 'Niraya per, enga irundhum, eppo venalum paakanum na.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'Only a few people you know need it. A message or a shared file may be enough.',
        ta: 'Unaku therinja konja perukku mattum venum na. Oru message, illana share panna file-e podhum.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'You write once, and anyone with a browser can open it, day or night. Change it once, and the next person sees the new page.',
        ta: 'Oru thadava ezhudhina podhum, browser irukura yaar venalum eppovum open pannalam. Oru thadava maathina, adutha aal pudhu page paapanga.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'The server must stay on, and someone must pay for it and keep it safe. People need the internet to reach it.',
        ta: 'Server eppovum on-la irukanum. Adhuku kaasu, paathukaapu rendum venum. Paakuravangaluku internet venum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'Browsers such as Chrome, Safari and Firefox. NGINX and Apache to send pages. WordPress to make pages without writing code. Vercel and Netlify for hosting.',
        ta: 'Browser-ku Chrome, Safari, Firefox. Page anuppa NGINX, Apache. Code ezhudhama page seiya WordPress. Hosting-ku Vercel, Netlify.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'Your friend’s laptop has a nice page. The laptop is closed. Can you open the page?',
    options: ['Yes, the page is still there', 'No, nothing is on to answer me'],
    right: 1,
    why: { en: 'Remember step 2. The page is safe inside, but nobody can send it.', ta: 'Step 2 nyabagam iruka? Page ulla iruku, aana anuppa yaarum illa.' },
  },
  {
    q: 'What does your browser do?',
    options: ['It asks for the page and shows it', 'It keeps all the pages of the world inside your phone'],
    right: 0,
    why: { en: 'It is the helper that goes, asks and brings the page.', ta: 'Adhu thaan poi, kettu, page-a eduthutu vara helper.' },
  },
  {
    q: 'The words are there, but the page has no colours. Which part did not come?',
    options: ['HTML', 'CSS'],
    right: 1,
    why: { en: 'The words came with the HTML, so you can read them. The colours are in the CSS, and it did not come.', ta: 'Words HTML oda vandhuduchu, so padika mudiyudhu. Colour CSS la iruku, adhu varala.' },
  },
  {
    q: 'You want each person to see their own order. Which type cannot do this by itself?',
    options: ['One paper for everyone (static)', 'Written fresh for you (dynamic)'],
    right: 0,
    why: { en: 'A static page is the same file for everyone.', ta: 'Static page na ellarukum ore file thaan.' },
  },
]
