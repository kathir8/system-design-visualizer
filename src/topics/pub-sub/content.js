// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

const cricket = ['cricket']
const cooking = ['cooking']
const both = ['cricket', 'cooking']

export const steps = [
  {
    sim: { shop: false, slow: { home: 1, more: 3 } },
    title: 'The writer runs to every home',
    shop: {
      en: 'Anbu writes a page about cricket, and four homes want to read it. So Anbu walks from home to home with each new page. Home 2 opens the door late, and Anbu must wait there. So the last home gets the page very late.',
      ta: 'Anbu cricket pathi oru page ezhudhuranga, naalu veetla adha padika aasai. So ovvoru pudhu page-aiyum eduthutu Anbu veedu veeda poranga. Home 2 la kadhava late-a thaan thirakuranga, Anbu anga wait pannanum. So kadaisi veetuku page romba late-a thaan kidaikudhu.',
    },
    computer: {
      en: 'An online shop has the same trouble. The order app must tell each new order to four services: Mail, Stock, Bill and Rating. It tells one after the other, and waits for each OK. Stock is slow, so the last one hears about the order very late.',
      ta: 'Oru online shop-kum idhe thondharavu thaan. Pudhu order vandha, order app adha naalu service kitta sollanum: Mail, Stock, Bill, Rating. Onnu onna solli, ovvoru OK-kum wait pannudhu. Stock slow, so kadaisi service-ku order pathi romba late-a thaan theriyudhu.',
    },
  },
  {
    sim: {},
    title: 'A shop in the middle',
    shop: {
      en: 'Now there is a shop in the middle. It has a list of the homes that want the page. Anbu gives one page to the shop, and does not walk any more. The shop makes a copy for each home on the list, and sends all of them at the same time.',
      ta: 'Ippo naduvula oru kadai iruku. Endha veetuku page venum nu anga oru list iruku. Anbu kadaiku ore oru page kudutha podhum, ini nadaka vendam. List la irukura ovvoru veetukum kadai oru copy eduthu, ellathaiyum ore nerathula anuppum.',
    },
    computer: {
      en: 'Now there is a program in the middle, the broker. The order app sends one message to it, and is done. The broker sends a copy to each service on its list. This is called publish and subscribe. The sender is the publisher, and the services on the list are the subscribers.',
      ta: 'Ippo naduvula oru program iruku, adhu thaan broker. Order app adhuku ore oru message anuppum, avlo thaan velai. Broker than list la irukura ovvoru service-kum oru copy anuppum. Idhuku peru publish and subscribe. Anuppuradhu publisher, list la irukura service ellam subscriber.',
    },
  },
  {
    sim: { slow: { home: 1, more: 4 } },
    title: 'One slow door',
    shop: {
      en: 'Home 2 opens the door late again, and its copy waits there. But each home has its own copy, so the other homes read already. Nobody waits for a slow home now. Anbu does not wait either.',
      ta: 'Home 2 la marubadiyum kadhava late-a thirakuranga, avanga copy anga wait pannudhu. Aana ovvoru veetukum than copy iruku, so matha veetla ellam munnadiye padikuranga. Ippo oru veedu slow na, yaarum adhukaga wait panna vendam. Anbu-vum wait pannala.',
    },
    computer: {
      en: 'Stock is slow again, and its copy waits there. But each service has its own copy, so the other services are done already. Nobody waits for a slow service now. The order app does not wait either.',
      ta: 'Stock marubadiyum slow, adhoda copy anga wait pannudhu. Aana ovvoru service-kum than copy iruku, so matha service ellam munnadiye mudichuduchu. Ippo oru service slow na, yaarum adhukaga wait panna vendam. Order app-um wait pannala.',
    },
  },
  {
    sim: { off: [2], again: 32, lists: [{ at: 5, home: 2, on: true }, { at: 16, home: 1, on: false }, { at: 27, home: 1, on: true }, { at: 28, home: 2, on: false }] },
    title: 'Readers come and go',
    shop: {
      en: 'Home 3 wants the page too. It tells only the shop, and the shop puts it on the list. From now on it gets every new page, but not the old ones. Later home 2 has read enough, and goes off the list. Anbu does the same work as before.',
      ta: 'Home 3-kum page venumaam. Kadai kitta mattum sonna podhum, kadai adha list la sekkum. Ini vara ella pudhu page-um kidaikum, pazhayadhu kidaikadhu. Apram Home 2 podhum nu solli, list la irundhu veliya poidudhu. Anbu-ku eppovum irundha adhe velai thaan.',
    },
    computer: {
      en: 'Bill wants the orders too. It tells only the broker, and the broker puts it on the list. From now on it gets every new message, but not the old ones. Later Stock does not need them, and goes off the list. Nobody has to change the order app.',
      ta: 'Bill service-kum order venumaam. Broker kitta mattum sonna podhum, broker adha list la sekkum. Ini vara ella pudhu message-um kidaikum, pazhayadhu kidaikadhu. Apram Stock vendam nu solli, list la irundhu veliya poidudhu. Order app-a yaarum maatha vendam.',
    },
  },
  {
    sim: { writers: both, every: 7, wants: [both, cricket, cricket, cooking] },
    title: 'A shelf for each topic',
    shop: {
      en: 'Meena writes too, about cooking. So the shop has two shelves now, and each home says which shelf it wants. Home 1 wants both. Homes 2 and 3 want only cricket, and home 4 wants only cooking. Nobody gets a page they did not ask for.',
      ta: 'Meena-vum samayal pathi ezhudhuranga. So kadaila ippo rendu shelf, endha shelf venum nu ovvoru veedum sollum. Home 1-ku rendum venum. Home 2-kum 3-kum cricket mattum, Home 4-ku samayal mattum. Kekkadha page yaarukum varadhu.',
    },
    computer: {
      en: 'Now a review app sends messages too. So the broker now uses two names, “orders” and “reviews”, and each name has its own list. Such a name is called a topic. Mail wants both topics. Stock and Bill want only orders, and Rating wants only reviews.',
      ta: 'Ippo review app-um message anuppudhu. So broker kitta “orders”, “reviews” nu rendu peru iruku, ovvonnukum thani list. Indha maari peruku thaan topic nu solluvanga. Mail-ku rendu topic-um venum. Stock-kum Bill-kum orders mattum, Rating-ku reviews mattum.',
    },
  },
  {
    sim: { every: 5, away: { home: 1, from: 7, long: 12, every: 30 } },
    title: 'Nobody is at home',
    shop: {
      en: 'The shop sends a copy to home 2, but nobody is there. This shop does not keep copies. So the copy is lost. When the people of home 2 come back, they get the next new page, but never the ones they missed.',
      ta: 'Kadai Home 2-ku copy anuppudhu, aana anga yaarum illa. Indha kadai copy-a eduthu vekaadhu. So andha copy poiduchu. Home 2 la irukuravanga thirumbi vandha apram, adutha pudhu page kidaikum. Aana miss aana page kidaikave kidaikadhu.',
    },
    computer: {
      en: 'Stock is down for a short time. The broker sends a copy, but Stock does not get it. This broker does not keep copies. So the copy is lost. When Stock is up again, it gets the next new message, but never the ones it missed.',
      ta: 'Stock konja neram down. Broker copy anuppudhu, aana Stock-ku adhu kidaikala. Indha broker copy-a eduthu vekaadhu. So andha copy poiduchu. Stock marubadi up aana apram, adutha pudhu message kidaikum. Aana miss aana message kidaikave kidaikadhu.',
    },
  },
  {
    sim: { every: 5, keep: true, away: { home: 1, from: 7, long: 12, every: 30 } },
    title: 'The shop keeps your copy',
    shop: {
      en: 'Now the shop has a box for each home. Nobody is in home 2, so its copies wait in its box. When the people come back, the shop sends them all these copies, the oldest one first. No copy is lost.',
      ta: 'Ippo kadaila ovvoru veetukum oru box iruku. Home 2 la yaarum illa, so avanga copy ellam avanga box la wait pannudhu. Avanga thirumbi vandha apram, kadai andha copy ellathaiyum anuppum, pazhayadhu mudhal-la. Oru copy kooda tholaiyala.',
    },
    computer: {
      en: 'Now the broker has a waiting line for each service. Stock is down, so its copies wait in its line. When Stock is up again, the broker sends all these copies, the oldest one first. No copy is lost. This is called a durable subscription. Durable means that it lasts.',
      ta: 'Ippo broker kitta ovvoru service-kum oru waiting line iruku. Stock down, so adhoda copy ellam adhoda line la wait pannudhu. Stock marubadi up aana apram, broker andha copy ellathaiyum anuppum, pazhayadhu mudhal-la. Oru copy kooda tholaiyala. Idhuku peru durable subscription. Durable na nilaichu irukuradhu.',
    },
  },
  {
    sim: { writers: ['paper'], every: 5, wants: Array(6).fill(['paper']), off: [3] },
    title: 'You use this every day',
    shop: {
      en: 'Think of the daily paper. The paper office does not know your name. It gives the paper to a shop near you, and the shop knows who asked for it. Each of these homes gets its own copy. Home 4 did not ask, so nothing comes there.',
      ta: 'Dhinamum vara newspaper-a nenachu paaru. Paper office-ku un peru theriyadhu. Un pakkathula irukura kadaiku paper varum, yaaru kettanga nu kadaiku theriyum. Andha ovvoru veetukum oru copy varum. Home 4 kekkala, so anga onnum varadhu.',
    },
    computer: {
      en: 'Think of a cricket final. You press “Follow” in an app, and your phone is on the list for this match. A wicket falls, and the score app sends the news only once. Every phone on the list gets it. Phone 4 does not follow the match, so it stays quiet.',
      ta: 'Cricket final-a nenachu paaru. App la “Follow” press panna, un phone andha match oda list la irukum. Wicket vizhundha, score app andha news-a ore oru thadava thaan anuppum. List la irukura ella phone-kum adhu varum. Phone 4 follow pannala, so adhu amaidhiya irukum.',
    },
  },
]

export const tryIt = {
  sim: { writers: both, wants: [both, cricket, cricket, cooking], rate: 16, room: 5 },
  title: 'Now it is your turn',
  shop: {
    en: 'Now the shop is yours. Let nobody be in home 2 for some time, first without the boxes, and then with them. Send every page to every home, and see what they do not want. Then take the shop away.',
    ta: 'Ippo kadai unnodadhu. Konja neram Home 2 la yaarum illama vei, mudhal-la box illama, apram box-oda. Ella page-aiyum ella veetukum anuppi, avangaluku edhu vendam nu paaru. Apram kadaiye illama paaru.',
  },
  computer: {
    en: 'Now the broker is yours. Let Stock be down for some time, first without the waiting lines, and then with them. Send every message to every service, and see what they do not want. Then take the broker away.',
    ta: 'Ippo broker unnodadhu. Konja neram Stock-a down pannu, mudhal-la waiting line illama, apram waiting line-oda. Ella message-aiyum ella service-kum anuppi, adhuku edhu vendam nu paaru. Apram broker-e illama paaru.',
  },
}

export const labels = {
  late: { shop: 'Last home has it after', computer: 'Last service has it after' },
  latePhone: { shop: 'Last home has it after', computer: 'Last phone has it after' },
  made: { shop: 'Pages written', computer: 'Messages sent' },
  done: { shop: 'Copies at the homes', computer: 'Copies received' },
  lost: 'Copies lost',
  kept: { shop: 'Copies in the boxes', computer: 'Copies waiting' },
  listed: { shop: 'Homes on the list', computer: 'Services on the list' },
  unwanted: 'Copies nobody wanted',
  desk: { shop: 'Pages not sent yet', computer: 'Messages not sent yet' },
  rate: { shop: 'Pages in a minute', computer: 'Messages in a minute' },
  middle: { shop: 'A shop in the middle', computer: 'A broker in the middle' },
  topics: { shop: 'Only the shelf they asked for', computer: 'Only the topic they asked for' },
  keep: { shop: 'A box for each home', computer: 'A waiting line for each service' },
  shut: { shop: 'Nobody is in home 2', computer: 'Stock is down' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  walks: say(
    ['There is no shop. Each writer walks from home to home, and the last home waits long. Put the shop back.', 'Kadai illa. Ovvoru writer-um veedu veeda nadakuranga, kadaisi veedu romba neram wait pannudhu. Kadaiya thirumba konduva.'],
    ['There is no broker. Each app tells one service after the other, and the last one waits long. Put the broker back.', 'Broker illa. Ovvoru app-um service kitta onnu onna solludhu, kadaisi service romba neram wait pannudhu. Broker-a thirumba konduva.']),
  knocks: say(
    ['There is no shop, and nobody is in home 2. Anbu knocks there for nothing, and the next homes wait even longer.', 'Kadai illa, Home 2 la yaarum illa. Anbu anga summa kadhava thattitu nikkuranga, adutha veedu ellam innum neram wait pannudhu.'],
    ['There is no broker, and Stock is down. The order app waits there for nothing, and the next services wait even longer.', 'Broker illa, Stock-um down. Order app anga summa wait pannudhu, adutha service ellam innum neram wait pannudhu.']),
  missed: say(
    ['Nobody is in home 2, and the shop does not keep copies. Each copy for home 2 is lost. Turn on the boxes.', 'Home 2 la yaarum illa, kadai copy-a eduthu vekala. Home 2-ku pogura ovvoru copy-um poidum. Box-a on pannu.'],
    ['Stock is down, and the broker does not keep copies. Each copy for Stock is lost. Turn on the waiting lines.', 'Stock down, broker copy-a eduthu vekala. Stock-ku pogura ovvoru copy-um poidum. Waiting line-a on pannu.']),
  kept: say(
    ['Nobody is in home 2. The shop puts each new copy into its box, and there it is safe. Wait a little, and then turn off “Nobody is in home 2”.', 'Home 2 la yaarum illa. Ovvoru pudhu copy-aiyum kadai avanga box la podudhu, anga adhu pathirama irukum. Konja neram wait pannitu, “Nobody is in home 2” switch-a off pannu.'],
    ['Stock is down. The broker puts each new copy into its waiting line, and there it is safe. Wait a little, and then turn off “Stock is down”.', 'Stock down. Ovvoru pudhu copy-aiyum broker adhoda waiting line la podudhu, anga adhu pathirama irukum. Konja neram wait pannitu, “Stock is down” switch-a off pannu.'], true),
  full: say(
    ['The box of home 2 is full, it has room for only five copies. For each new copy, the oldest one is thrown out and lost. Turn off “Nobody is in home 2”.', 'Home 2 oda box full, adhula anju copy-ku thaan idam. Ovvoru pudhu copy-kum romba pazhaya copy-a thooki poduvanga, adhu poidum. “Nobody is in home 2” switch-a off pannu.'],
    ['The waiting line of Stock is full, it has room for only five copies. For each new copy, the oldest one is deleted and lost. Turn off “Stock is down”.', 'Stock oda waiting line full, adhula anju copy-ku thaan idam. Ovvoru pudhu copy-kum romba pazhaya copy delete aagi poidum. “Stock is down” switch-a off pannu.']),
  comes: say(
    ['The people of home 2 are back. Now the shop sends the copies from the box, the oldest one first.', 'Home 2 la irukuravanga thirumbi vandhutanga. Ippo kadai box la irukura copy-a anuppudhu, pazhayadhu mudhal-la.'],
    ['Stock is up again. Now the broker sends the copies from the waiting line, the oldest one first.', 'Stock marubadi up aayiduchu. Ippo broker waiting line la irukura copy-a anuppudhu, pazhayadhu mudhal-la.'], true),
  all: say(
    ['Every home gets every page now. Three homes get pages they never asked for, and the piles grow.', 'Ippo ella page-um ella veetukum pogudhu. Moonu veetuku kekkadha page varudhu, adhu kuviyudhu.'],
    ['Every service gets every message now. Three services get messages they never asked for, and must throw them away.', 'Ippo ella message-um ella service-kum pogudhu. Moonu service-ku kekkadha message varudhu, adha ellam thooki podanum.']),
  calm: say(
    ['Each writer gives a page to the shop only once, and each home gets what it asked for. Change something, and see what happens.', 'Ovvoru writer-um kadaiku ore oru thadava thaan page kudukuranga, ovvoru veetukum kettadhu kidaikudhu. Edhavadhu onna maathi, enna aagudhu nu paaru.'],
    ['Each app sends a message to the broker only once, and each service gets what it asked for. Change something, and see what happens.', 'Ovvoru app-um broker-ku ore oru thadava thaan message anuppudhu, ovvoru service-kum kettadhu kidaikudhu. Edhavadhu onna maathi, enna aagudhu nu paaru.'], true),
}

export const recap = {
  line: {
    en: 'With publish and subscribe, the sender says a thing once, and a broker brings a copy to everybody who asked for it. The sender does not have to know who they are.',
    ta: 'Publish and subscribe la, anuppuravanga oru vishayatha ore oru thadava sonna podhum. Kettavanga ellarukum broker oru copy kondu pogum. Yaaru vaanguranga nu anuppuravangaluku theriya vendam.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'One event is interesting for many: a new order, a changed price, a goal in a match. It helps most when new receivers may join later, and you do not want to change the sender each time.',
        ta: 'Ore vishayam neraya perku theva na: pudhu order, maarina price, match la oru goal. Apram pudhusa yaaravadhu serndhaalum, anuppura app-a ovvoru thadavaiyum maatha vendam na, idhu romba udhavum.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'Only one worker should do the job. Then use a message queue, where each message goes to only one worker. Or the sender needs an answer right now. Then a normal request is better.',
        ta: 'Oru worker mattum andha velaiya seiyanum na. Appo message queue use pannu, anga ovvoru message-um ore worker kitta thaan pogum. Illana anuppunavangaluku badhil ippove venum na, sadharana request podhum.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'The sender does its work once, however many receivers there are. A slow receiver does not hold up the others. New receivers can come, and old ones can go, and the sender stays as it is.',
        ta: 'Evlo per vaanginaalum, anuppuravangaluku ore oru thadava thaan velai. Oruthar slow na, mathavanga adhukaga wait panna vendam. Pudhu aal seralam, pazhaya aal pogalam, anuppura app apdiye irukum.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'The broker is one more thing to run, and everybody needs it. The sender does not see if a receiver got the message, so mistakes are harder to find. Copies can get lost, or come twice, if you do not plan for it.',
        ta: 'Broker-aiyum oruthar paathukanum, ellarum adha nambi thaan irukanga. Message poi serndhudha nu anuppunavangaluku theriyadhu, so thappu enga nu kandupidikuradhu kashtam. Munnadiye plan pannala na, copy tholaiyalam, illana rendu thadava varalam.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'Redis Pub/Sub, RabbitMQ, Amazon SNS, Google Cloud Pub/Sub and Azure Service Bus topics. Small devices in homes and factories often use MQTT.',
        ta: 'Redis Pub/Sub, RabbitMQ, Amazon SNS, Google Cloud Pub/Sub, Azure Service Bus topics. Veetlaiyum factory-laiyum irukura chinna device ellam neraya neram MQTT use pannum.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'A new service wants to hear about each order. What must change in the order app?',
    options: ['It must call the new service too', 'Nothing. The new service subscribes at the broker', 'It must send each message twice'],
    right: 1,
    why: { en: 'The order app does not know the list, as in step 4. Only the broker has it.', ta: 'Step 4 la paatha maari, list order app-ku theriyadhu. Adhu broker kitta mattum thaan iruku.' },
  },
  {
    q: 'Three services subscribe to one topic. Who gets a new message?',
    options: ['Each of the three gets a copy', 'Only the first one that is free', 'Only the fastest one'],
    right: 0,
    why: { en: 'Everybody on the list gets a copy. In a message queue it is different, because there only one worker gets each message.', ta: 'List la irukura ellarukum oru copy. Message queue vera maari, anga ovvoru message-um ore worker-ku thaan.' },
  },
  {
    q: 'A subscriber was down for ten minutes, and must not miss anything. What helps?',
    options: ['A faster publisher', 'More topics', 'A durable subscription'],
    right: 2,
    why: { en: 'Then the broker keeps its copies in a waiting line, as in step 7. Without it, they are lost.', ta: 'Appo broker adhoda copy-a waiting line la vechukum, step 7 maari. Adhu illana copy poidum.' },
  },
  {
    q: 'What is a topic?',
    options: ['The list of all servers', 'A name for one kind of message, such as orders', 'The text of a message'],
    right: 1,
    why: { en: 'It is like a shelf in the shop. The publisher sends to this name, and the subscribers choose it.', ta: 'Kadaila irukura shelf maari thaan. Publisher indha peruku anuppum, subscriber adha select pannum.' },
  },
]
