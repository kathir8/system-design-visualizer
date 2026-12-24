import { PARTS } from './sim.js'

// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    sim: { visitors: 4, talk: true, every: 1.2 },
    title: 'Everybody asks the same question',
    shop: {
      en: 'A sweet shop is famous. From every home, people send someone to ask, “What is the price today?” The owner tells them one by one. The others stand and wait.',
      ta: 'Oru famous sweet kadai. Ella veetla irundhum “Innaiku enna vela?” nu kekka oruthara anuppuranga. Owner ovvoruthara badhil solluranga. Mathavanga nikkuranga, wait pannuranga.',
    },
    computer: {
      en: 'You keep the price list in your laptop. Every friend asks you for it, and you send it to each one yourself. It is the same work again and again.',
      ta: 'Price list un laptop la iruku. Ovvoru friend-um kekka, nee ovvorutharukum thaniya anuppura. Adhe vela-a thirumba thirumba seiyura.',
    },
  },
  {
    sim: { visitors: 3, talk: true, every: 1.4, events: [{ at: 5, off: true, night: true }, { at: 13, on: true, night: false }], loop: 18 },
    title: 'At night, nobody answers',
    shop: {
      en: 'Night comes and the owner goes to sleep. People still want to know the price, but there is nobody to tell them. They go back with no answer.',
      ta: 'Raathiri aachu, owner thoonga poitanga. Aana makkal-ku innum vela therinjikanum. Solla yaarum illa, so badhil illama thirumbi poranga.',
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
      en: 'The owner writes everything on one page and keeps a desk that never closes. Whoever asks gets a copy at once, even at night. The owner can sleep.',
      ta: 'Owner ellathaiyum oru page la ezhudhi, eppovum open-a irukura oru desk la vechutanga. Yaar kettalum udane oru copy, raathiri kooda. Owner nimmadhiya thoongalam.',
    },
    computer: {
      en: 'You put the page on a computer that is always on. That computer is called a server. A page, or a set of pages, that anyone can open from there is called a website.',
      ta: 'Page-a eppovum on-la irukura oru computer la vekkura. Andha computer peru server. Anga irundhu yaar venalum open panna mudiyura pages-ku peru thaan website.',
    },
  },
  {
    sim: { visitors: 1, every: 2.4, travel: 1.9 },
    title: 'Your helper brings the page',
    shop: {
      en: 'You do not go to the shop. You tell your helper the name of the shop. The helper walks there, asks for the page, and brings a copy home for you.',
      ta: 'Nee kadai-ku poga vendam. Un helper kitta kadai per-a mattum sollu. Helper anga poi, page-a kettu, oru copy veetuku eduthutu varum.',
    },
    computer: {
      en: 'The helper is your browser, such as Chrome or Safari. The name you type is the website address. The browser asks the server, the server sends the page, and the browser shows it.',
      ta: 'Andha helper thaan un browser: Chrome, Safari madhiri. Nee type pannura per thaan website address. Browser server kitta kekkum, server page anuppum, browser adha unaku kaatum.',
    },
  },
  {
    sim: { visitors: 1, every: 4, travel: 1.3, parts: PARTS },
    title: 'A page comes in parts',
    shop: {
      en: 'The paper with the words comes first. It says, “This page also needs colours, buttons and a picture.” So helpers go again and bring each one. The page becomes complete in front of you.',
      ta: 'Mudhalla words irukura paper varum. Adhula “Indha page-ku colour, button, picture-um venum” nu irukum. So helpers marubadiyum poi ovvonna eduthutu varuvanga. Un kannu munnadiye page full aagum.',
    },
    computer: {
      en: 'The words are HTML. The colours and shapes are CSS. What happens when you tap is JavaScript. Pictures are separate files. The browser reads the HTML first, and then asks for the rest.',
      ta: 'Words thaan HTML. Colour, shape ellam CSS. Tap panna enna nadakanum nu solradhu JavaScript. Pictures thani file. Browser mudhalla HTML-a padikum, apram matha ellathaiyum kekkum.',
    },
  },
  {
    sim: { visitors: 3, every: 6, events: [{ at: 6, price: 25 }, { at: 19, price: 20 }], loop: 26 },
    title: 'Change it once, everyone can see it',
    shop: {
      en: 'The price changes. The owner corrects one page, not a thousand papers. The next person who asks gets the new price. But a paper that is already at home still shows the old one.',
      ta: 'Vela maarudhu. Owner oru page-a mattum maathina podhum, aayiram paper illa. Adutha kekkuravangaluku pudhu vela. Aana munnadiye veetla irukura paper la pazhaya vela thaan irukum.',
    },
    computer: {
      en: 'You change the page on the server once. Anyone who opens it now gets the new one. A screen that was already open shows the old page until it is refreshed.',
      ta: 'Server la oru thadava maathina podhum. Ippo open pannuravangaluku pudhu page. Munnadiye open-a irukura screen la, refresh pannura varaikum pazhaya page thaan irukum.',
    },
  },
  {
    sim: { visitors: 3, every: 2.6, events: [{ at: 5, off: true }, { at: 12.5, on: true }], loop: 20 },
    title: 'What if the desk is closed?',
    shop: {
      en: 'The page is safe inside, but the desk is closed. A helper who comes now goes back with nothing. So the shop pays for a desk that somebody looks after day and night.',
      ta: 'Page ulla bathirama iruku, aana desk close. Ippo vara helper verum kaiyoda thirumba pogudhu. So raathiri pagal paathukura oru desk-ku kadai kaasu kudukudhu.',
    },
    computer: {
      en: 'If the server stops, the browser says that the page cannot be reached. So most people rent a server from a company that keeps it on all the time. This is called hosting.',
      ta: 'Server ninna, browser “page-a reach panna mudiyala” nu sollum. So mukkalvaasi per, eppovum on-la vechu paathukura oru company kitta server-a rent-ku edupanga. Adhu peru hosting.',
    },
  },
  {
    sim: { visitors: 4, every: 0.9, travel: 0.7 },
    title: 'You use this every day',
    shop: {
      en: 'Exam marks used to be on a paper on the school wall. Everyone had to go there and push through the crowd. Now the same list reaches every home, and nobody has to stand in the sun.',
      ta: 'Munnadi exam mark school suvathula ottuvanga. Ellarum anga poi koottathula idichu paakanum. Ippo adhe list ella veetukum varudhu, yaarum veyil la nikka vendam.',
    },
    computer: {
      en: 'Exam results, train times, the news, a hotel menu that opens with a QR code. Each one is a page on some server, and your browser brings it to you.',
      ta: 'Exam result, train time, news, QR code scan panna varum hotel menu. Ellame edho oru server la irukura page thaan, un browser unaku eduthutu varudhu.',
    },
  },
]

export const tryIt = {
  sim: { visitors: 3, every: 6, parts: PARTS },
  title: 'Now you run the website',
  intro: {
    en: 'Change the price, take away a part, or stop sending the page. Tap any page in the picture to refresh it.',
    ta: 'Vela-a maathu, page la oru part-a eduthudu, illana page anuppuradha niruthu. Picture la endha page-a tap pannalum adhu refresh aagum.',
  },
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  opened: 'Opened',
  waiting: 'Waiting',
  lost: 'No answer',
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
}

// Live messages in "Try it yourself". `ok` ones are green, the others are red.
export const moods = {
  good: { ok: true, en: 'Everyone sees the full page with today’s price.', ta: 'Ellarukum full page, innaiku vela-oda theriyudhu.' },
  opening: { ok: true, en: 'The page is opening, part by part.', ta: 'Page konjam konjama open aagudhu.' },
  comingBack: { ok: true, en: 'The page is back. It will open when they try again.', ta: 'Page thirumba vandhuduchu. Marubadiyum try panna open aagum.' },
  old: { en: 'Some pages still show the old price. Tap one to refresh it.', ta: 'Sila page la innum pazhaya vela thaan theriyudhu. Adha tap panni refresh pannu.' },
  closed: { en: 'The desk is closed. A page at home stays, but nobody can get a new one.', ta: 'Desk close. Veetla irukura page appadiye irukum, aana yaaralaiyum pudhusa vaanga mudiyadhu.' },
  off: { en: 'The server is off. An open page stays, but nobody can open or refresh it.', ta: 'Server off. Open-a irukura page appadiye irukum, aana yaaralaiyum pudhusa open panna, refresh panna mudiyadhu.' },
  'no-words': { en: 'The words are missing, so there is no page at all. This is the famous “404 Not Found”.', ta: 'Words illa, so page-e illa. Famous-ana “404 Not Found” idhu thaan.' },
  'no-looks': { en: 'No looks. People can still read it after a refresh, but it is plain.', ta: 'Looks illa. Refresh pannina padika mudiyum, aana romba plain-a irukum.' },
  'no-actions': { en: 'No actions. After a refresh the button is there, but tapping it does nothing.', ta: 'Actions illa. Refresh pannina button irukum, aana tap panna onnum nadakadhu.' },
  'no-picture': { en: 'No picture. After a refresh there is an empty box, but the rest works.', ta: 'Picture illa. Refresh pannina kaali box irukum, aana matha ellam vela seiyum.' },
}

export const recap = {
  line: {
    en: 'A website is a set of pages on a computer that is always on. Your browser asks for a page, gets it and shows it to you.',
    ta: 'Website na, eppovum on-la irukura computer la irukura pages. Un browser page-a kettu vaangi unaku kaatum.',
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
    why: { en: 'HTML is the words. CSS is the looks.', ta: 'HTML na words. CSS na looks.' },
  },
  {
    q: 'You want each person to see their own order. Which type cannot do this by itself?',
    options: ['One paper for everyone (static)', 'Written fresh for you (dynamic)'],
    right: 0,
    why: { en: 'A static page is the same file for everyone.', ta: 'Static page na ellarukum ore file thaan.' },
  },
]
