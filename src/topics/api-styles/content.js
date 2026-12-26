// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    sim: { same: false },
    title: 'Every counter has its own way',
    shop: {
      en: 'This school shop has three counters, and each one works in its own way: a bell, a slip or a call. People do it the wrong way first. They are sent home, and must walk again.',
      ta: 'Indha school shop la moonu counter iruku, ovvonnum ovvoru maari: onnula bell adikanum, onnula slip kudukanum, onnula koopidanum. Ellarum mudhal thadava thappa pannidranga. Veetuku thirumbi poi, marubadiyum nadandhu varanga.',
    },
    computer: {
      en: 'This server has three addresses, and each one has its own style: /getBooks, /pens/all and /fetch-colours. An app uses the wrong style first and gets the error 404. So it must ask again.',
      ta: 'Indha server la moonu address iruku, ovvonnum ovvoru style: /getBooks, /pens/all, /fetch-colours. App mudhal thadava thappana style la kettu, 404 nu error vaangudhu. So marubadiyum kekka vendi iruku.',
    },
  },
  {
    sim: {},
    title: 'One rule for every counter',
    shop: {
      en: 'Now all the counters work in the same way. You say what you want, and you get a ready set. The sets are packed already. Nobody is sent back, and one trip is enough.',
      ta: 'Ippo ella counter-um ore maari. Enna venum nu sonna podhum, ready-a oru set kuduthuduvanga. Set ellam munnadiye pack panni vechirukanga. Yaaraiyum thiruppi anuppala, oru thadava nadandha podhum.',
    },
    computer: {
      en: 'Now each thing has one clear address: /books, /pens and /colours. They all work in the same way, with the same few words, such as GET. This style is called REST, short for Representational State Transfer.',
      ta: 'Ippo ovvoru vishayathukum oru thelivaana address: /books, /pens, /colours. Ellame ore maari vela seiyum, GET maari sila vaarthai podhum. Indha style-ku peru REST, adhavadhu Representational State Transfer.',
    },
  },
  {
    sim: { need: 'one' },
    title: 'You get more than you need',
    shop: {
      en: 'Each home needs only one thing today. But the counter gives only ready sets, so they carry home four. The other three are not needed, and lie around.',
      ta: 'Ovvoru veetukum inaiku oru porul thaan venum. Aana counter la ready set mattum thaan kudupanga, so naalu porul thookitu varanga. Matha moonum thevai illa, summa kedakudhu.',
    },
    computer: {
      en: 'Each screen shows only one thing. But the address always sends its full answer, so four things come. The other three are not needed. This is called over-fetching: more data than the screen needs.',
      ta: 'Ovvoru screen-um oru vishayam thaan kaatudhu. Aana address eppovum mulu badhil-a anuppum, so naalu varudhu. Matha moonum thevai illa. Idhuku peru over-fetching: screen-ku thevaiya vida adhigama data varradhu.',
    },
  },
  {
    sim: { need: 'each' },
    title: 'Three things, three trips',
    shop: {
      en: 'Now each home needs one book, one pen and one colour box. They are at three counters, so somebody walks three times. And each time a full set comes home.',
      ta: 'Ippo ovvoru veetukum oru book, oru pen, oru colour box venum. Adhu moonu counter la iruku, so oruthar moonu thadava nadakuranga. Ovvoru thadavaiyum mulu set thaan veetuku varudhu.',
    },
    computer: {
      en: 'Now each screen needs a book, a pen and a colour box. They have three addresses, so the app sends three requests. Here each one waits for the one before. This is called under-fetching: one answer is not enough.',
      ta: 'Ippo ovvoru screen-kum oru book, oru pen, oru colour box venum. Adhuku moonu address, so app moonu request anuppudhu. Inga ovvonnum munnadi ponadhuku wait pannudhu. Idhuku peru under-fetching: oru badhil pathaadhu.',
    },
  },
  {
    sim: { style: 'list', need: 'each' },
    title: 'Write one list',
    shop: {
      en: 'Now there is one counter, and you bring a list. The worker packs just the things on your list. One trip is enough, and nothing extra comes home.',
      ta: 'Ippo ore oru counter, nee oru list kondu varanum. List la irukuradha mattum worker pack panni kudupaaru. Oru thadava nadandha podhum, thevai illadhadhu edhuvum veetuku varadhu.',
    },
    computer: {
      en: 'Now there is one address, and the app sends a list of what the screen needs. This list is called a query. One request is enough, and nothing extra comes. This style is called GraphQL. QL is short for query language.',
      ta: 'Ippo ore oru address, screen-ku enna venum nu app oru list anuppudhu. Andha list-ku peru query. Oru request podhum, thevai illadhadhu edhuvum varadhu. Indha style-ku peru GraphQL. QL na query language.',
    },
  },
  {
    sim: { style: 'list', busy: true, pick: 0.5, homes: [{ need: 'each' }, { need: 'each' }, { long: true }] },
    title: 'One long list, and everyone waits',
    shop: {
      en: 'A list can be long, and each thing must be picked by hand. Home 3 wants fourteen things. While the worker picks them one by one, the others stand in the line.',
      ta: 'List perusa kooda irukalam, ovvoru porulaiyum kaiyala edukanum. Home 3 ku padhinaalu porul venum. Worker adha onnu onna edukura varaikum, mathavanga line la nikkuranga.',
    },
    computer: {
      en: 'A query can be big, and the server must collect every part of it. Phone 3 asks for fourteen things. While the server collects them one by one, the other requests wait.',
      ta: 'Query perusa kooda irukalam, server adhoda ella part-aiyum sekkanum. Phone 3 padhinaalu vishayam kekkudhu. Server adha onnu onna sekkura varaikum, matha request ellam wait pannudhu.',
    },
  },
  {
    sim: { lanes: [{ codes: false }, { codes: true }], homes: [] },
    title: 'Short codes behind the shop',
    shop: {
      en: 'The shop sends notes to its store room all day long. Above, they write full sentences. Below, both sides have the same code book, so “P20” is enough: twenty pens. Below, many more orders get done.',
      ta: 'Kadai la irundhu store room-ku naal full-a note pogudhu. Mela, mulu vaakiyama ezhudhuranga. Keela, rendu pakkamum ore code book iruku, so “P20” podhum: iruvadhu pen. Keela romba adhigama order mudiyudhu.',
    },
    computer: {
      en: 'Behind the app, two servers talk all day long. Above, they send text with every name in it. Below, both have the same small file, so short codes are enough. This style is called gRPC. RPC means remote procedure call: a program uses a function of another program.',
      ta: 'App-ku pinnadi, rendu server naal full-a pesikudhu. Mela, ella name-aiyum ezhudhi text-a anuppudhu. Keela, rendu pakkamum ore chinna file iruku, so short code podhum. Indha style-ku peru gRPC. RPC na remote procedure call: oru program innoru program oda function-a use pannudhu.',
    },
  },
  {
    sim: { busy: true, counters: [{ style: 'sets', kind: 'book', way: 0 }, { style: 'list', way: 0 }], homes: [{ at: 0, kind: 'book' }, { at: 1, need: 'each' }], lanes: [{ codes: true, follow: true, many: 3 }] },
    title: 'You use this every day',
    shop: {
      en: 'In June the schools open again. One home asks for a ready set of books. Another home brings a list. And after each order, short codes fly to the store room, so new things come.',
      ta: 'June la school marubadiyum thirakudhu. Oru veetla books oda ready set kekkuranga. Innoru veetla list kondu varanga. Ovvoru order mudinjadhum, store room-ku short code pogudhu, pudhu porul varudhu.',
    },
    computer: {
      en: 'It is the day of a big online sale. One phone asks the REST address for the books. Another phone sends a GraphQL query. And behind them, the servers talk with gRPC. One app can use all three.',
      ta: 'Inaiku oru periya online sale. Oru phone books-ku REST address kitta kekkudhu. Innoru phone GraphQL query anuppudhu. Adhuku pinnadi server ellam gRPC la pesikudhu. Ore app moonaiyum use pannalam.',
    },
  },
]

export const tryIt = {
  sim: { need: 'each', busy: true, pick: 0.45, homes: [{}, {}, {}] },
  title: 'Now it is your turn',
  shop: {
    en: 'This time the school shop is yours. Choose how people ask, and what each home needs. Find the way that brings everything in one trip, with nothing extra. Then try to break it.',
    ta: 'Indha thadava school shop unnodadhu. Eppadi kekkanum, ovvoru veetukum enna venum nu nee sollu. Ore trip la ellam varanum, extra edhuvum vara koodadhu, andha vazhiya kandupudi. Apram adha odachu paaru.',
  },
  computer: {
    en: 'This time the server is yours. Choose how the apps ask, and what each screen needs. Find the way that brings everything in one request, with nothing extra. Then try to break it.',
    ta: 'Indha thadava server unnodadhu. App eppadi kekkanum, ovvoru screen-kum enna venum nu nee sollu. Ore request la ellam varanum, extra edhuvum vara koodadhu, andha vazhiya kandupudi. Apram adha odachu paaru.',
  },
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  done: 'Orders done',
  trips: { shop: 'Trips each', computer: 'Requests each' },
  extra: 'Not needed',
  back: { shop: 'Sent back', computer: 'Errors' },
  lost: 'Got nothing',
  time: 'Time each',
  full: { shop: 'With sentences', computer: 'With text' },
  codes: { shop: 'With codes', computer: 'With gRPC' },
  how: { shop: 'How do people ask?', computer: 'How do the apps ask?' },
  style: {
    sets: { shop: 'Ready sets', computer: 'REST' },
    list: { shop: 'Own list', computer: 'GraphQL' },
    codes: { shop: 'Short codes', computer: 'gRPC' },
  },
  what: { shop: 'What does each home need?', computer: 'What does each screen need?' },
  need: { one: 'One thing', each: 'One of each', whole: 'A full set' },
  same: { shop: 'One rule for all counters', computer: 'One rule for all addresses' },
  long: { shop: 'Home 3 brings a very long list', computer: 'Phone 3 sends a very big query' },
  limit: { shop: 'At most 5 things on a list', computer: 'At most 5 things in a query' },
  book: { shop: 'The homes have the code book', computer: 'The apps have the shared file' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  ownWay: say(
    ['Every counter has its own way. The first try is always wrong, so each trip is made twice.', 'Ovvoru counter-um ovvoru maari. Mudhal thadava eppovum thappu, so ovvoru edathukum rendu thadava nadakanum.'],
    ['Every address has its own style. The first try is always wrong, so each request is sent twice.', 'Ovvoru address-um ovvoru style. Mudhal thadava eppovum thappu, so ovvoru request-um rendu thadava pogudhu.']),
  setsOne: say(
    ['One trip is enough, but each home needs one thing and gets four.', 'Oru thadava nadandha podhum, aana ovvoru veetukum onnu thaan venum, naalu varudhu.'],
    ['One request is enough, but each screen needs one thing and gets four.', 'Oru request podhum, aana ovvoru screen-kum onnu thaan venum, naalu varudhu.']),
  setsEach: say(
    ['Three things are at three counters. So everyone walks three times, and brings too much.', 'Moonu porul moonu counter la iruku. So ellarum moonu thadava nadandhu, thevaiku mela thookitu varanga.'],
    ['Three things have three addresses. So each app asks three times, and gets too much.', 'Moonu vishayathukum moonu address. So ovvoru app-um moonu thadava kettu, thevaiku mela vaangudhu.']),
  sets: say(
    ['Each home needs a full set, and it is packed already. One quick trip, and nothing extra.', 'Ovvoru veetukum mulu set venum, adhu munnadiye pack panni ready. Oru trip, seekiram mudiyudhu, extra edhuvum illa.'],
    ['Each screen needs the full answer, and it is ready. One quick request, and nothing extra.', 'Ovvoru screen-kum mulu badhil venum, adhu ready-a iruku. Oru request, seekiram mudiyudhu, extra edhuvum illa.'], true),
  list: say(
    ['One trip, and just what is on the list. Now let Home 3 bring a very long list.', 'Oru trip, list la irukuradhu mattum. Ippo Home 3 ku romba periya list kudu.'],
    ['One request, and just what is in the query. Now let Phone 3 send a very big query.', 'Oru request, query la irukuradhu mattum. Ippo Phone 3 romba periya query anuppattum.'], true),
  listWhole: say(
    ['The worker packs the same kind of set by hand, again and again. Ready sets are faster for this.', 'Worker adhe maari set-a marubadi marubadi kaiyala pack pannuraaru. Idhuku ready set thaan fast.'],
    ['The server collects the same kind of answer, again and again. REST is faster for this.', 'Server adhe maari badhil-a marubadi marubadi sekkudhu. Idhuku REST thaan fast.']),
  long: say(
    ['Home 3 wants fourteen things on one list. The others wait behind it. Can a rule help?', 'Home 3 ore list la padhinaalu porul kekkuranga. Mathavanga pinnadi wait pannuranga. Oru rule vecha help aaguma?'],
    ['Phone 3 asks for fourteen things in one query. The others wait behind it. Can a rule help?', 'Phone 3 ore query la padhinaalu vishayam kekkudhu. Matha request pinnadi wait pannudhu. Oru rule vecha help aaguma?']),
  limit: say(
    ['The long list is not taken. Home 3 must walk three times with short lists, but the others do not wait long now.', 'Periya list-a vaanga maatanga. Home 3 chinna list-oda moonu thadava nadakanum, aana mathavanga ippo romba neram wait pannala.'],
    ['The big query is not taken. Phone 3 must send three small ones, but the other requests do not wait long now.', 'Periya query-a eduthukadhu. Phone 3 moonu chinna query anuppanum, aana matha request ippo romba neram wait pannala.'], true),
  noBook: say(
    ['The store room understands only codes. The homes have no code book, so everyone goes home with nothing.', 'Store room-ku code mattum thaan puriyum. Veetla code book illa, so ellarum verum kaiyoda thirumbi poranga.'],
    ['This server understands only codes. The apps do not have the shared file, so every request fails.', 'Indha server-ku code mattum thaan puriyum. App kitta andha file illa, so ella request-um fail aagudhu.']),
  codesOne: say(
    ['The codes are quick to read, but the road is as long as before. And still four things come.', 'Code-a seekiram padichidalam, aana road adhe neelam thaan. Innum naalu porul thaan varudhu.'],
    ['The codes are quick to read, but the trip over the internet is as long as before. And still four things come.', 'Code-a seekiram padichidalam, aana internet la pogura dhooram adhe thaan. Innum naalu vishayam thaan varudhu.']),
  codesEach: say(
    ['The codes are quick to read, but each code asks for one set. So everyone walks three times.', 'Code-a seekiram padichidalam, aana oru code-ku oru set thaan. So ellarum moonu thadava nadakuranga.'],
    ['The codes are quick to read, but each call asks for one set. So each app calls three times.', 'Code-a seekiram padichidalam, aana oru call-ku oru set thaan. So ovvoru app-um moonu thadava kekkudhu.']),
  codesWhole: say(
    ['It works. But the road takes most of the time, so homes gain very little from codes.', 'Vela seiyudhu. Aana neram ellam road laye pogudhu, so veetla irukuravangaluku code-ala periya laabam illa.'],
    ['It works. But the trip over the internet takes most of the time, so phones gain very little from codes.', 'Vela seiyudhu. Aana neram ellam internet la poga varave aagudhu, so phone-ku code-ala periya laabam illa.'], true),
}

export const recap = {
  line: {
    en: 'REST, GraphQL and gRPC are three ways to ask a server. REST gives ready sets, GraphQL packs your own list, and gRPC uses short codes between servers.',
    ta: 'REST, GraphQL, gRPC, moonum server kitta kekkura moonu vazhi. REST ready set kudukum, GraphQL un list padi pack pannum, rendu server pesikum bodhu gRPC short code use pannum.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'Take REST for most APIs, and usually when strangers use it. Take GraphQL when many different screens need different parts. Take gRPC when your own servers talk to each other all day.',
        ta: 'Mukkalvaasi API-ku REST eduthuko, theriyadhavanga use pannuvanga na mukkalvaasi adhu thaan. Neraya vidhamaana screen-ku vera vera part venum na GraphQL. Un server ellam naal full-a pesikanum na gRPC.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'A small app has one server and a few screens. Then REST alone is enough. Do not add a second style only because it is new.',
        ta: 'Chinna app, oru server, konjam screen thaan na REST mattum podhum. Pudhusu nu mattum innoru style-a sekkadha.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'With the right style there are fewer trips, less data that nobody needs, and less work to read a message. And everyone knows how to ask.',
        ta: 'Sariyaana style edutha trip kammi, thevai illadha data kammi, message padikura velaiyum kammi. Eppadi kekkanum nu ellarukum theriyum.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'REST can send too much, or need many trips. GraphQL gives the server more work, and answers are harder to keep as a copy. With gRPC, people cannot read the messages, and a web page needs a translator.',
        ta: 'REST thevaiku mela anuppalam, illana neraya trip aagalam. GraphQL la server-ku velai adhigam aagum, badhil-a copy-a vechukuradhum kashtam. gRPC message-a namma padika mudiyadhu, web page-ku oru translator venum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'For REST: Express, ASP.NET Core and OpenAPI. For GraphQL: Apollo and Hot Chocolate. For gRPC: Protocol Buffers for the code book, and Envoy as the translator for web pages. Postman can try all three.',
        ta: 'REST-ku Express, ASP.NET Core, OpenAPI. GraphQL-ku Apollo, Hot Chocolate. gRPC la code book-ku Protocol Buffers, web page-ku translator-a Envoy. Moonaiyum Postman la try pannalam.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'A screen shows only the names of the books, but the answer also brings prices, pages and pictures. What is this called?',
    options: ['Under-fetching', 'Over-fetching', 'Remote procedure call'],
    right: 1,
    why: { en: 'More data comes than the screen needs, like the full set in step 3 when a home needs one book.', ta: 'Screen-ku thevaiya vida adhigama data varudhu. Step 3 la oru book kettavangaluku mulu set vandha maari.' },
  },
  {
    q: 'Your phone app has many different screens, and each one needs other small parts. Which style fits well?',
    options: ['GraphQL', 'gRPC', 'A new address for every button'],
    right: 0,
    why: { en: 'Each screen sends its own list and gets just that in one request, as in step 5.', ta: 'Ovvoru screen-um adhoda list-a anuppi, adha mattum ore request la vaangikum. Step 5 maari.' },
  },
  {
    q: 'Two of your own servers send each other thousands of small messages. Which style fits well?',
    options: ['A long text for every message', 'A web page', 'gRPC'],
    right: 2,
    why: { en: 'Both sides have the same code book, so the messages are short and quick to read. This is step 7.', ta: 'Rendu pakkamum ore code book iruku, so message chinnadhu, seekiram padichidalam. Idhu thaan step 7.' },
  },
  {
    q: 'Why do many GraphQL servers have a limit for a query?',
    options: ['One very big query can keep the server busy while the others wait', 'Short queries look nicer', 'The internet allows only small lists'],
    right: 0,
    why: { en: 'Anyone can write a very long list. In step 6, one list made everyone wait.', ta: 'Yaaru venalum romba periya list ezhudhalam. Step 6 la oru list-ala ellarum wait pannanga.' },
  },
]
