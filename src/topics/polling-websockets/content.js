// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    sim: { how: 'once', fix: 3 },
    title: 'One question, one answer',
    shop: {
      en: 'Three homes gave their cycles to the repair shop. Each home calls once: “Is it ready?” “Not yet.” Soon the cycles are ready, but nobody at home knows it. The phone of this shop can only take calls, it cannot make one.',
      ta: 'Moonu veetla irundhu cycle-a repair-ku kuduthurukanga. Ovvoruthar-um oru thadava call pannuranga: “Ready aa?” “Innum illa.” Konja nerathula cycle ready, aana veetla yaarukum theriyadhu. Indha kadai phone-ku call varum, aana adhula irundhu call panna mudiyadhu.',
    },
    computer: {
      en: 'Three apps wait for news. Each app sends one request: “Any news?” “Not yet.” Soon there is news for them, but no app knows it. A normal web server can only answer. It cannot start to talk by itself.',
      ta: 'Moonu app news-ku wait pannudhu. Ovvoru app-um oru request anuppudhu: “News iruka?” “Innum illa.” Konja nerathula news vandhududhu, aana endha app-kum theriyadhu. Saadhaarana web server badhil mattum thaan sollum. Adhuva pesa aarambikka mudiyadhu.',
    },
  },
  {
    sim: { every: 2.2, fix: 5 },
    title: 'Ask again and again',
    shop: {
      en: 'So each home calls again and again. Now they do hear the news. But most of the answers are “Not yet”. And while the mechanic holds the phone, the repair stops.',
      ta: 'So ovvoru veetla irundhum marubadi marubadi call pannuranga. Ippo news theriyudhu. Aana mukkalvaasi badhil “Innum illa” thaan. Mechanic phone pesura varaikum repair velai nikkudhu.',
    },
    computer: {
      en: 'So each app asks again and again, with a short rest between. This is called polling. Now the news comes through. But most of the answers are empty, and each one costs the server some work.',
      ta: 'So ovvoru app-um konjam gap vittu marubadi marubadi kekkudhu. Idhuku peru polling. Ippo news vandhu serudhu. Aana mukkalvaasi badhil kaali, ovvoru badhilukum server konjam velai seiyanum.',
    },
  },
  {
    sim: { every: 0.5, fix: 5, homes: [{}, {}, {}, {}] },
    title: 'The phone never stops',
    shop: {
      en: 'Four homes are in a hurry, and call almost without a rest. The phone rings all the time. The mechanic only says “Not yet”, and has no hand free for the cycles. So nothing gets ready.',
      ta: 'Naalu veetlayum avasaram, gap-e illama call pannuranga. Phone adichikitte iruku. Mechanic “Innum illa” nu solradhukke neram pogudhu, cycle-a thoda kai free illa. So edhuvum ready aagala.',
    },
    computer: {
      en: 'Four apps ask almost without a rest. The server only sends “Not yet”, and has no time left for the real work. So there is no news at all. Asking faster made it worse.',
      ta: 'Naalu app gap-e illama kekkudhu. Server “Innum illa” nu anuppitte iruku, unmaiyaana velaiku nerame illa. So news-e varala. Vegama ketta, nilamai innum mosam aaguchu.',
    },
  },
  {
    sim: { every: 9, fix: 5 },
    title: 'Ask less, and hear it late',
    shop: {
      en: 'Now the homes call only sometimes. The mechanic has free hands, and the cycles get ready. But a ready cycle stands in the shop for a long time, until its home calls again.',
      ta: 'Ippo veetla irundhu eppovavadhu thaan call pannuranga. Mechanic-ku kai free, cycle ready aagudhu. Aana ready aana cycle, andha veetla irundhu adutha call vara varaikum kadai-laye romba neram nikkudhu.',
    },
    computer: {
      en: 'Now the apps ask only sometimes. The server is free for its work, and there is news. But the news lies there for a long time, until its app asks again. With polling, you choose: many empty answers, or late news.',
      ta: 'Ippo app eppovavadhu thaan kekkudhu. Server free-a velai seiyudhu, news varudhu. Aana andha app adutha thadava kekkura varaikum news romba neram summa kedakudhu. Polling na nee choose pannanum: neraya kaali badhil, illana late news.',
    },
  },
  {
    sim: { how: 'long', fix: 4.5 },
    title: 'Stay on the line until there is news',
    shop: {
      en: 'A new idea: do not say “Not yet”. The home calls once and stays on the line. The mechanic goes on with the repair. When the cycle is ready, the home hears it at once. Then the call ends, and the home calls again for the next cycle.',
      ta: 'Pudhu idea: “Innum illa” nu solla vendam. Veetla irundhu oru call panni, line-laye irukanga. Mechanic repair velaiya paakuraaru. Cycle ready aana udane news theriyudhu. Apram call mudiyudhu, adutha cycle-ku marubadiyum call pannuranga.',
    },
    computer: {
      en: 'The app sends a request, and the server does not answer yet. It holds the request until there is news, and then it answers at once. The app asks again for the next news. This is called long polling.',
      ta: 'App oru request anuppudhu, server udane badhil sollala. News vara varaikum andha request-a pidichu vechutu, vandha udane badhil anuppudhu. Adutha news-ku app marubadiyum kekkudhu. Idhuku peru long polling.',
    },
  },
  {
    sim: { how: 'open', fix: 3.5, wish: 5 },
    title: 'Nobody hangs up',
    shop: {
      en: 'Why end the call at all? Now each home calls one time, and nobody hangs up. The mechanic says “Ready!” when a cycle is ready. The home can also speak at any time: “Please add a bell.” Both sides talk on the same line.',
      ta: 'Call-a yen cut pannanum? Ippo ovvoru veetla irundhum ore oru call, yaarum cut pannala. Cycle ready aana udane mechanic “Ready!” nu solluvaaru. Veetla irundhum eppo venalum pesalam: “Oru bell podunga.” Rendu perum ore line la pesuranga.',
    },
    computer: {
      en: 'The app opens one connection, and it stays open. Now the server can send news at any moment, and the app can send messages too, both on the same connection. This is called WebSocket. A socket is one end of a connection.',
      ta: 'App oru connection open pannudhu, adhu open-ave iruku. Ippo server eppo venalum news anuppalam, app-um message anuppalam, rendum ore connection la. Idhuku peru WebSocket. Socket na connection oda oru munai.',
    },
  },
  {
    sim: { how: 'open', fix: 3.5, lines: 3, homes: [{}, {}, {}, {}] },
    title: 'Every open line takes a place',
    shop: {
      en: 'An open line is never free for others. This shop can hold three lines, and three homes have taken them. Home 4 calls again and again, but hears only the busy tone. Its cycle is ready, and it does not know.',
      ta: 'Open-a irukura line vera yaarukum kidaikadhu. Indha kadai moonu line thaan vechuka mudiyum, moonu veedu adha eduthutanga. Home 4 marubadi marubadi call pannuranga, aana busy tone thaan kekkudhu. Avanga cycle ready, aana avangaluku theriyadhu.',
    },
    computer: {
      en: 'An open connection takes a place, even when nobody talks. This small server can hold three, so App 4 cannot get in. Real servers can hold thousands, but each connection needs some memory, so there is always a limit.',
      ta: 'Yaarum pesala naalum, open connection oru edatha pudichukum. Indha chinna server moonu thaan vechuka mudiyum, so App 4 ulla vara mudiyala. Unmaiyaana server aayira kanakkula vechukum, aana ovvoru connection-kum konjam memory venum, so oru limit eppovum iruku.',
    },
  },
  {
    sim: { fix: 4, homes: [{ how: 'poll', every: 6 }, { how: 'open', wish: 4 }] },
    title: 'You use this every day',
    shop: {
      en: 'Tomorrow is the school cycle race. Home 1 is not in the race, so it calls only now and then. Home 2 is in the race. It keeps the line open, and both sides talk again and again.',
      ta: 'Naalaiku school cycle race. Home 1 race la illa, so eppovavadhu thaan call pannuranga. Home 2 race la irukanga. Avanga line-a open-ave vechurukanga, rendu pakkamum marubadi marubadi pesikuranga.',
    },
    computer: {
      en: 'It is the day of the cricket final. App 1 shows if your train is on time, so it asks only now and then. App 2 is a chat with your friends. Its connection stays open, and messages go both ways.',
      ta: 'Inaiku cricket final. App 1 train correct time-ku varudha nu kaatudhu, so eppovavadhu kekkudhu. App 2 un friends kooda chat. Adhoda connection open-ave iruku, message rendu pakkamum pogudhu.',
    },
  },
]

export const tryIt = {
  sim: { how: 'poll', every: 3, fix: 5 },
  title: 'Now it is your turn',
  shop: {
    en: 'This time the repair shop is yours. Choose how the homes hear the news. Find a way where they hear it at once, and the mechanic can work in peace. Then try to break it.',
    ta: 'Indha thadava repair kadai unnodadhu. Veetla irukuravangaluku news eppadi theriyanum nu nee sollu. Udane theriyanum, mechanic-um nimmadhiya velai seiyanum, andha vazhiya kandupudi. Apram adha odachu paaru.',
  },
  computer: {
    en: 'This time the server is yours. Choose how the apps hear the news. Find a way where they get it at once, and the server can work in peace. Then try to break it.',
    ta: 'Indha thadava server unnodadhu. App-ku news eppadi varanum nu nee sollu. Udane varanum, server-um nimmadhiya velai seiyanum, andha vazhiya kandupudi. Apram adha odachu paaru.',
  },
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  calls: { shop: 'Calls', computer: 'Requests' },
  empty: { shop: 'Heard “Not yet”', computer: 'Empty answers' },
  news: 'News heard',
  late: 'News is late by',
  repaired: { shop: 'Cycles ready', computer: 'News ready' },
  wishes: { shop: 'Homes said', computer: 'Apps sent' },
  busy: { shop: 'Busy tones', computer: 'Refused' },
  lost: 'News lost',
  how: { shop: 'How do the homes hear the news?', computer: 'How do the apps get the news?' },
  ways: {
    poll: { shop: 'Call again and again', computer: 'Polling' },
    long: { shop: 'Stay until news', computer: 'Long polling' },
    stream: { shop: 'Only listen', computer: 'Server-Sent Events' },
    open: { shop: 'Open line', computer: 'WebSocket' },
  },
  often: { shop: 'How often do they call?', computer: 'How often do they ask?' },
  every: { 0.5: 'All the time', 3: 'Sometimes', 9: 'Rarely' },
  wish: { shop: 'The homes want to say something too', computer: 'The apps want to send something too' },
  lines: { shop: 'The shop has only two lines', computer: 'The server can hold only two connections' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  often: say(
    ['The phone almost never stops. The mechanic can hardly touch a cycle.', 'Phone kitta thatta nikkave illa. Mechanic-ku cycle-a thoda kooda neram illa.'],
    ['The questions almost never stop. The server has hardly any time for its work.', 'Kelvi kitta thatta nikkave illa. Server-ku velai seiya nerame illa.']),
  sometimes: say(
    ['The news comes, and the repair goes on. But most answers are “Not yet”. Is there a better way?', 'News varudhu, repair-um nadakudhu. Aana mukkalvaasi badhil “Innum illa” thaan. Idha vida nalla vazhi iruka?'],
    ['The news comes, and the work goes on. But most answers are empty. Is there a better way?', 'News varudhu, velaiyum nadakudhu. Aana mukkalvaasi badhil kaali thaan. Idha vida nalla vazhi iruka?'], true),
  rarely: say(
    ['The mechanic has free hands, but ready cycles stand in the shop until the next call.', 'Mechanic-ku kai free, aana ready aana cycle adutha call varaikum kadai-laye nikkudhu.'],
    ['The server has time, but the news lies there until the next question.', 'Server-ku neram iruku, aana adutha kelvi vara varaikum news summa kedakudhu.']),
  long: say(
    ['Every home hears the news at once, and nobody hears “Not yet”. After each answer, the home calls again.', 'Ella veetukum news udane theriyudhu, “Innum illa” nu yaarum kekkala. Ovvoru badhilukum apram marubadi call pannanum.'],
    ['Every app gets the news at once, and no answer is empty. After each answer, the app asks again.', 'Ella app-kum news udane varudhu, kaali badhil illa. Ovvoru badhilukum apram app marubadi kekkanum.'], true),
  stream: say(
    ['One call for each home, and all the news comes on it. The homes only listen.', 'Ovvoru veetukum ore call, ella news-um adhula varudhu. Veetla irukuravanga kekka mattum thaan mudiyum.'],
    ['One request for each app, and all the news comes on it. The apps only listen.', 'Ovvoru app-kum ore request, ella news-um adhula varudhu. App kekka mattum thaan mudiyum.'], true),
  open: say(
    ['One call for each home, and the news comes at once. Now let the homes say something too.', 'Ovvoru veetukum ore call, news udane theriyudhu. Ippo avangalum edhavadhu sollattum.'],
    ['One connection for each app, and the news comes at once. Now let the apps send something too.', 'Ovvoru app-kum ore connection, news udane varudhu. Ippo app-um edhavadhu anuppattum.'], true),
  bothWays: say(
    ['Both sides talk on the same line, and no extra call is needed. Now take some lines away.', 'Rendu pakkamum ore line la pesuranga, extra call thevai illa. Ippo konjam line-a kammi pannu.'],
    ['Both sides talk on the same connection, and no extra request is needed. Now allow fewer connections.', 'Rendu pakkamum ore connection la pesudhu, extra request thevai illa. Ippo connection-a kammi pannu.'], true),
  secondCall: say(
    ['A home cannot speak on this line. For each thing it wants to say, it makes one more call.', 'Indha line la veetla irundhu pesa mudiyadhu. Ovvoru vishayam sollavum innoru call pannanum.'],
    ['An app cannot send on this connection. For each thing it wants to send, it makes one more request.', 'Indha connection la app edhuvum anuppa mudiyadhu. Ovvonnukum innoru request anuppanum.']),
  fewLong: say(
    ['Three homes, but only two lines. Somebody hears the busy tone, and gets a line only after another call ends.', 'Moonu veedu, aana rendu line thaan. Yaaravadhu oruthar-ku busy tone kekkum, innoru call mudinja apram thaan line kidaikum.'],
    ['Three apps, but only two connections. One app is refused, and gets in only after another request ends.', 'Moonu app, aana rendu connection thaan. Oru app ulla vara mudiyadhu, innoru request mudinja apram thaan edam kidaikum.']),
  noRoom: say(
    ['Two homes listen, and that takes both lines. So a home that wants to say something hears only the busy tone.', 'Rendu veetla kekkuranga, adhukke rendu line-um poiduchu. So edhavadhu solla call panna, busy tone mattum thaan kekkudhu.'],
    ['Two apps listen, and that takes both connections. So an app that wants to send something is always refused.', 'Rendu app kekkudhu, adhukke rendu connection-um poiduchu. So app edhavadhu anuppa try panna, eppovum edam illa.']),
  longNoRoom: say(
    ['Three homes, but only two lines, and waiting homes hold them. So a call to say something often hears the busy tone.', 'Moonu veedu, aana rendu line thaan, wait pannuravanga adha pudichurukanga. So edhavadhu solla call panna, adikkadi busy tone kekkudhu.'],
    ['Three apps, but only two connections, and waiting requests hold them. So a request to send something is often refused.', 'Moonu app, aana rendu connection thaan, wait pannura request adha pudichuruku. So edhavadhu anuppa try panna, adikkadi edam kidaikala.']),
  few: say(
    ['Three homes, but only two lines, and nobody hangs up. So one home hears only the busy tone.', 'Moonu veedu, aana rendu line thaan, yaarum cut pannala. So oru veetuku busy tone mattum thaan kekkudhu.'],
    ['Three apps, but only two connections, and they never close. So one app is always refused.', 'Moonu app, aana rendu connection thaan, adhu close aagave illa. So oru app-ku edam kidaikave illa.']),
}

export const recap = {
  line: {
    en: 'With polling, the app asks again and again. With WebSocket, one connection stays open and both sides talk at any time. Long polling and Server-Sent Events stand in the middle.',
    ta: 'Polling na app marubadi marubadi kekkum. WebSocket na oru connection open-ave irukum, rendu pakkamum eppo venalum pesalam. Long polling-um Server-Sent Events-um idhuku naduvula.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'Something changes on the server, and the user must see it without a reload. Take polling when a small delay is fine. Take Server-Sent Events when only the server talks. Take WebSocket when both sides talk a lot, such as chat and games.',
        ta: 'Server la edhavadhu maarudhu, user reload pannama adha paakanum na. Konjam late aana paravala na polling. Server mattum pesudhu na Server-Sent Events. Chat, game maari rendu pakkamum neraya pesum na WebSocket.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'The page changes rarely, such as a menu or an article. Then one normal request when the page opens is enough. Many apps need nothing more than calm polling.',
        ta: 'Menu, article maari page romba kammiya thaan maarudhu na. Page open aagum bodhu oru saadhaarana request podhum. Neraya app-ku amaidhiyaana polling mattume podhum.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'The user sees news soon, without a reload. With an open connection, news comes at once and there are no empty answers. So the server does not waste work.',
        ta: 'Reload pannama user-ku news seekiram theriyum. Connection open-a irundha news udane varum, kaali badhil illa. So server-ku veen velai illa.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'Polling wastes requests or brings news late. An open connection takes memory all the time. It can also break, and then your code must connect again and ask what it missed.',
        ta: 'Polling la request veenaagum, illana news late aagum. Open connection eppovum memory edukum. Adhu odanjum pogalam, apo un code marubadi connect panni, enna miss aachu nu kekkanum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'In the browser: fetch, EventSource and WebSocket are built in. On the server: the package ws or Socket.IO for Node.js, and SignalR for ASP.NET Core. In front of it: NGINX or HAProxy.',
        ta: 'Browser la fetch, EventSource, WebSocket ellam munnadiye iruku. Server la Node.js-ku ws package illana Socket.IO, ASP.NET Core-ku SignalR. Adhuku munnadi NGINX illana HAProxy.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'An app asks the server every two seconds, “Any news?” What is this called?',
    options: ['WebSocket', 'Caching', 'Polling'],
    right: 2,
    why: { en: 'The app asks again and again, like the homes in step 2. Most of the answers are empty.', ta: 'Step 2 la veetla irundhu call panna maari, app marubadi marubadi kekkudhu. Mukkalvaasi badhil kaali thaan.' },
  },
  {
    q: 'You build a chat app, and both people write all the time. Which one fits best?',
    options: ['WebSocket', 'Polling once every minute', 'One request when the page opens'],
    right: 0,
    why: { en: 'Both sides can send at any moment on one open connection, as in step 6.', ta: 'Ore open connection la rendu pakkamum eppo venalum anuppalam. Step 6 la paatha maari.' },
  },
  {
    q: 'A page only shows the live cricket score. The user never sends anything. What is a simple way that is still fast?',
    options: ['Reload the page by hand', 'Server-Sent Events', 'A new WebSocket for each run'],
    right: 1,
    why: { en: 'Only the server talks here. One normal request stays open, and each new score comes on it.', ta: 'Inga server mattum thaan pesudhu. Oru saadhaarana request open-ave irukum, ovvoru pudhu score-um adhula varum.' },
  },
  {
    q: 'An open connection breaks for a few seconds. What must a good chat app do?',
    options: ['Nothing, messages can never be lost', 'Send each message ten times', 'Connect again and ask for what it missed'],
    right: 2,
    why: { en: 'A message that is sent into a broken connection is lost. A browser does not open a WebSocket again by itself.', ta: 'Odanja connection la anuppuna message tholanjudum, andha pakkam varadhu. Browser adhuva WebSocket-a marubadi open pannadhu.' },
  },
]
