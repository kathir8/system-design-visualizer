// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

const send = { do: 'SEND', address: true }
const where = (no) => ({ do: 'WHERE', no })
const price = (kg) => ({ do: 'PRICE', kg })

export const steps = [
  {
    sim: { room: true, homes: 3 },
    title: 'Everyone walks into the back room',
    shop: {
      en: 'This courier shop lets everyone walk into the back room. People look for their parcel and move the other boxes around. Soon everything is mixed up, and most people go home with nothing.',
      ta: 'Indha courier kadai la yaaru venalum ulla pogalam. Avanga parcel-a thedurapo matha box ellathaiyum maathi maathi vekkuranga. Konja nerathula ellam kalanju poidudhu, neraya per verum kaiyoda thirumbi poranga.',
    },
    computer: {
      en: 'This server lets every app reach straight into its data. Each app reads and changes it in its own way. Soon everything is mixed up, and most apps get nothing.',
      ta: 'Indha server, ella app-aiyum nera adhoda data kulla vidudhu. Ovvoru app-um adhoda style la padichu, maathudhu. Konja nerathula ellam kalanju poidudhu, neraya app-ku onnum kidaikadhu.',
    },
  },
  {
    sim: { homes: 3, scripts: [[send, where(3), price(2)], [where(5), price(4), send], [price(1), send, where(2)]] },
    title: 'One window and one board',
    shop: {
      en: 'Now nobody walks inside. The shop has one window, and a board that lists everything you can ask for. You ask at the window, a worker does the work inside, and everyone gets what they asked for.',
      ta: 'Ippo yaarum ulla poga mudiyadhu. Oru window iruku, enna ellam kekkalam nu oru board-um iruku. Nee window la kelu, ulla irukura worker velaiya mudipaaru. Ellarukum avanga kettadhu kidaikudhu.',
    },
    computer: {
      en: 'Now no app can touch the data. The server has a list of things that an app can ask for. The app asks, the server does the work, and every app gets its answer. This agreed way to ask is called an API.',
      ta: 'Ippo endha app-um data-va thoda mudiyadhu. Enna ellam kekkalam nu server kitta oru list iruku. App kekkum, server velaiya mudikum, ella app-kum badhil varum. Ippadi pesi vecha kekkura vazhi-ku peru thaan API.',
    },
  },
  {
    sim: { homes: 1, big: true, every: 1.6, travel: 2, work: 1.8, scripts: [[where(3), send, price(2)]] },
    title: 'The board tells you how to ask',
    shop: {
      en: 'Each line on the board has three parts: what you can ask, what you give, and what you get. To find a parcel, you give its number and get the place. You do not need to know anything more.',
      ta: 'Board la ovvoru line laiyum moonu part iruku: enna kekkalam, nee enna kudukanum, unaku enna kidaikum. Parcel enga nu theriyanum na, adhoda number-a kudu, edam theriyum. Adhuku mela unaku edhuvum theriya vendam.',
    },
    computer: {
      en: 'Each thing that you can ask an API for is called an endpoint, such as GET /parcels/{no}. The app sends the number of the parcel, and gets the place. API is short for Application Programming Interface. It is the place where two programs meet.',
      ta: 'API kitta kekka mudinja ovvonnukum endpoint nu peru, GET /parcels/{no} maari. App parcel oda number-a anuppum, edam thirumbi varum. API na Application Programming Interface. Rendu program sandhikura edam nu vechukalam.',
    },
  },
  {
    sim: { homes: 2, every: 2.6, scripts: [[{ do: 'SEND' }, send], [{ do: 'CAKE' }]] },
    title: 'Ask the wrong way, and you know at once',
    shop: {
      en: 'Home 1 forgets the address, and the window says so. Home 2 asks for a cake, and that is not on the board. Inside, nothing gets mixed up. Home 1 comes again with the address and gets a number.',
      ta: 'Home 1 address kuduka marandhutanga, window la udane adha solliduvanga. Home 2 cake kekkuranga, adhu board laye illa. Ulla edhuvum kalaiyala. Home 1 address-oda marubadiyum vandhu number vaangikuranga.',
    },
    computer: {
      en: 'Phone 1 leaves out the address, and the answer is 400: the address is missing. Phone 2 asks for a cake, and the API has no such thing: 404. The data stays safe. Phone 1 asks again with the address and gets a number.',
      ta: 'Phone 1 address-a vittuduchu, badhil 400: address illa. Phone 2 cake kekkudhu, API la apdi onnu illave illa: 404. Data-ku onnum aagala. Phone 1 address-oda marubadiyum ketta udane number kidaikudhu.',
    },
  },
  {
    sim: { homes: 3, swap: 8, scripts: [[send, where(3)], [where(5), price(4)], [price(1), send]] },
    title: 'Inside, everything can change',
    shop: {
      en: 'One day a worker does the work by hand. Another day a machine does it. The window and the board stay the same. So the homes notice nothing, ask the same way, and still get their answers.',
      ta: 'Oru naal worker kaiyala velai seivaaru. Innoru naal adhe velaiya machine seiyum. Window-um board-um maaradhu. So veetla irukuravangaluku edhuvum theriyadhu, eppavum pola kekkuranga, badhil-um varudhu.',
    },
    computer: {
      en: 'The server can get a new program, a new database, even a new language. The API stays the same. So no app has to change, and every app still gets its answers.',
      ta: 'Server-ku pudhu program, pudhu database, pudhu language kooda varalam. API maaradhu. So endha app-aiyum maatha vendam, ella app-kum eppavum pola badhil varum.',
    },
  },
  {
    sim: { every: 1.6, callers: [{}, {}, { learns: true }], plan: [{ for: 7 }, { pin: true, for: 11 }, { pin: true, old: true, for: 15 }] },
    title: 'Be careful with the board',
    shop: {
      en: 'One day the board also asks for a PIN code. Home 3 knows it and gives one. Homes that still ask the old way are sent away. So the shop writes the old line again, next to the new one. Now both ways work.',
      ta: 'Oru naal board la PIN code-um venum nu maathitanga. Home 3 ku adhu theriyum, kudukuranga. Pazhaya maari kekkuravangala thiruppi anuppiduranga, avanga verum kaiyoda poranga. So kadai pazhaya line-aiyum pudhu line pakkathula marubadiyum ezhudhudhu. Ippo rendu vazhiyum vela seiyudhu.',
    },
    computer: {
      en: 'One day the API also needs a PIN code. Phone 3 has a new app and sends one. Apps that were made before now fail with 400. So the server brings the old way back as version 1, next to the new version 2. Now both ways work.',
      ta: 'Oru naal API-ku PIN code-um venum. Phone 3 la pudhu app iruku, adha anuppudhu. Munnadiye senja app ellam ippo 400 vandhu fail aagudhu. So server pazhaya vazhiya version 1 nu thiruppi kondu varudhu, pakkathula pudhu version 2. Ippo rendu vazhiyum vela seiyudhu.',
    },
  },
  {
    sim: { many: true },
    title: 'You use this every day',
    shop: {
      en: 'There is a wedding at home. You send people to the flower shop, the wedding hall and the courier shop. Each one has its own window and board. You get all three answers, and nobody goes inside.',
      ta: 'Veetla oru kalyanam. Poo kadai, kalyana mandapam, courier kadai, moonukum aal anuppura. Ovvonnukum thani window, thani board. Moonu badhil-um vandhudum, yaarum ulla poga vendam.',
    },
    computer: {
      en: 'You plan a trip on your phone. The app asks one API for the map, one for the weather and one for the bus times. Often other companies made them. The app only has to ask the right way.',
      ta: 'Phone la oru trip plan pannura. App map-ku oru API, weather-ku oru API, bus time-ku oru API nu kekkudhu. Mukkalvaasi adha vera company senjirukum. App correct-a ketta mattum podhum.',
    },
  },
]

export const tryIt = {
  sim: { homes: 3, every: 1.4, travel: 1.2, work: 0.7, start: {} },
  title: 'Now it is your turn',
  shop: {
    en: 'This time the shop is yours, and every home wants to send a parcel. Change who works inside. Then change the board, and see what happens to the homes that know only the old way.',
    ta: 'Indha thadava kadai unnodadhu, ella veetla irundhum parcel anuppa varanga. Ulla yaaru velai seiyanum nu maathu. Apram board-a maathi, pazhaya vazhi mattum therinjavangaluku enna aagudhu nu paaru.',
  },
  computer: {
    en: 'This time the server is yours, and every app wants to send a parcel. Change the program inside. Then change the API, and see what happens to the apps that know only the old way.',
    ta: 'Indha thadava server unnodadhu, ella app-um parcel anuppa kekkudhu. Ulla irukura program-a maathu. Apram API-a maathi, pazhaya vazhi mattum therinja app-ku enna aagudhu nu paaru.',
  },
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  asked: { shop: 'People asked', computer: 'Requests' },
  done: 'Got an answer',
  found: 'Found it',
  refused: { shop: 'Sent away', computer: 'Failed' },
  lost: 'Got nothing',
  time: 'Time each',
  mixed: { shop: 'Boxes mixed up', computer: 'Data mixed up' },
  here: 'Answers here',
  trips: { shop: 'Trips from home', computer: 'Requests sent' },
  all: 'Time for all',
  inside: { shop: 'Who works inside?', computer: 'What runs inside?' },
  who: { worker: { shop: 'Worker', computer: 'Old program' }, machine: { shop: 'Machine', computer: 'New program' } },
  pin: { shop: 'Board asks for a PIN code', computer: 'API needs a PIN code' },
  old: { shop: 'Keep the old line too', computer: 'Keep version 1 too' },
  know: { shop: 'Homes that know the new way', computer: 'Apps that know the new way' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  good: say(
    ['Everyone asks the way the board says, and gets a number. Change something and see.', 'Board la irukura maari ellarum kekkuranga, number-um kidaikudhu. Edhavadhu maathi paaru.'],
    ['Every app asks the way the API says, and gets a number. Change something and see.', 'API solra maari ella app-um kekkudhu, number-um kidaikudhu. Edhavadhu maathi paaru.'], true),
  machine: say(
    ['Now a machine does the work. The board is the same, so the homes notice nothing.', 'Ippo machine velai seiyudhu. Board maarala, so veetla irukuravangaluku edhuvum theriyala.'],
    ['Now a new program does the work. The API is the same, so the apps notice nothing.', 'Ippo pudhu program velai seiyudhu. API maarala, so endha app-kum edhuvum theriyala.'], true),
  broken: say(
    ['The board asks for a PIN code, but no home gives one. So everyone is sent away.', 'Board PIN code kekkudhu, aana yaarum adha kudukala. So ellaraiyum thiruppi anuppuranga.'],
    ['The API needs a PIN code, but no app sends one. So every app gets the error 400.', 'API-ku PIN code venum, aana endha app-um adha anuppala. So ella app-kum 400 nu error varudhu.']),
  some: say(
    ['Homes that know the new way get a number. The others are still sent away.', 'Pudhu vazhi therinjavangaluku number kidaikudhu. Mathavangala innum thiruppi anuppuranga.'],
    ['Apps that know the new way get a number. The others still get the error 400.', 'Pudhu vazhi therinja app-ku number kidaikudhu. Matha app-ku innum 400 error thaan.']),
  moved: say(
    ['Every home knows the new way now, so the board does not need the old line.', 'Ella veetukum pudhu vazhi theriyum, so board la pazhaya line theva illa.'],
    ['Every app knows the new way now, so the API does not need version 1.', 'Ella app-kum pudhu vazhi theriyum, so API-ku version 1 theva illa.'], true),
  kept: say(
    ['The old line is still on the board, so the homes can go on as before.', 'Pazhaya line innum board la iruku, so veetla irukuravanga eppavum pola kekkalam.'],
    ['Version 1 is still there, so the old apps go on as before.', 'Version 1 innum iruku, so pazhaya app ellam eppavum pola vela seiyudhu.'], true),
  both: say(
    ['Some homes use the old line, some use the new one. Both ways work.', 'Sila per pazhaya line, sila per pudhu line. Rendu vazhiyum vela seiyudhu.'],
    ['Some apps use version 1, some use version 2. Both ways work.', 'Sila app version 1, sila app version 2. Rendu vazhiyum vela seiyudhu.'], true),
  unused: say(
    ['Every home uses the new line now. Nobody needs the old one, so you can take it away.', 'Ippo ellarum pudhu line thaan use pannuranga. Pazhasu yaarukum theva illa, nee adha eduthudalam.'],
    ['Every app uses version 2 now. Nobody needs version 1, so you can take it away.', 'Ippo ella app-um version 2 thaan use pannudhu. Version 1 yaarukum theva illa, nee adha eduthudalam.'], true),
  early: say(
    ['Some homes already give a PIN code. The board does not ask for it, so the window does not look at it.', 'Sila per ippove PIN code kudukuranga. Board adha kekkala, so window la adha paaka maatanga.'],
    ['Some apps already send a PIN code. This API does not ask for it, so the server does not look at it.', 'Sila app ippove PIN code anuppudhu. Indha API adha kekkala, so server adha paakadhu.'], true),
}

export const recap = {
  line: {
    en: 'An API is the agreed way for one program to ask another for something. It says what you can ask, what you must give, and what you get. What happens inside stays hidden.',
    ta: 'Oru program innoru program kitta edhavadhu kekka pesi vecha vazhi thaan API. Enna kekkalam, enna kudukanum, enna kidaikum nu adhu sollum. Ulla enna nadakudhu nu theriya vendam.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'Two programs must work together: an app and its server, two servers, or your app and the service of another company.',
        ta: 'Rendu program sendhu vela seiyanum na: app-um adhoda server-um, rendu server, illana un app-um vera company oda service-um.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'One small program does everything by itself, or a page looks the same for everyone and nothing is asked.',
        ta: 'Oru chinna program thaniya ellathaiyum paathukudhu na, illana page ellarukum ore maari irundhu edhuvum kekka vendam na.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'The data stays safe behind it. The inside can change, and no app notices. Many apps can use the same work, and you can use what others already made.',
        ta: 'Data adhuku pinnadi safe-a irukum. Ulla enna maathinalum endha app-kum theriyadhu. Ore velaiya neraya app use pannikalam, mathavanga senjadha neeyum use pannikalam.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'It is a promise. If you change it, apps that use it can stop working. You must write down how to ask, and often keep an old version for a long time.',
        ta: 'Adhu oru vaakuru maari. Adha maathina, use pannura app ellam ninnu pogalam. Eppadi kekkanum nu ezhudhi vekkanum, pazhaya version-aiyum romba naal vechuka vendi varum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'OpenAPI and Swagger write down an API and show it as a page. With Postman you can try it by hand. NGINX, Kong and AWS API Gateway stand in front of it and check who asks.',
        ta: 'OpenAPI, Swagger vechu API-a ezhudhi, oru page-a kaatalam. Postman la kaiyala try pannalam. NGINX, Kong, AWS API Gateway adhuku munnadi ninnu yaaru kekkuranga nu paakum.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'What does an API tell you?',
    options: ['How the server does its work inside', 'What you can ask, what to give and what you get', 'Which phone you should buy'],
    right: 1,
    why: { en: 'It is like the board at the window. It says how to ask, and not how the work is done.', ta: 'Window la irukura board maari. Eppadi kekkanum nu sollum, ulla eppadi velai nadakudhu nu solladhu.' },
  },
  {
    q: 'The server gets a new database, but its API stays the same. What must the apps change?',
    options: ['Nothing', 'Every request', 'Their own database'],
    right: 0,
    why: { en: 'The inside is hidden, like the machine in step 5. The apps ask the same way as before.', ta: 'Ulla irukuradhu theriyadhu, step 5 la paatha machine maari. App ellam eppavum pola kekkum.' },
  },
  {
    q: 'You must add something new that every request has to send. What is the safe way?',
    options: ['Change the old way at once', 'Tell nobody', 'Add a new version and keep the old one for some time'],
    right: 2,
    why: { en: 'Old apps cannot change in one day. With both versions, nothing breaks while they move.', ta: 'Pazhaya app ellam ore naal la maara mudiyadhu. Rendu version-um irundha, adhu ellam maarura varaikum edhuvum odaiyadhu.' },
  },
  {
    q: 'Your app uses the payment API of another company. Where should the secret key be?',
    options: ['In the code of the web page', 'Only on your own server'],
    right: 1,
    why: { en: 'Everyone can read the code of a web page. A person who has the key can act in your name.', ta: 'Web page oda code-a yaaru venalum padikalam. Key kidaicha, un perla edhu venalum seivanga.' },
  },
]
