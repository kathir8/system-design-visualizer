// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

const rice = { do: 'NEW', items: { rice: 2 } }
const sugar = { do: 'NEW', items: { sugar: 1 } }
const dal = { do: 'NEW', items: { dal: 1 } }

export const steps = [
  {
    sim: { homes: 3, talk: true, every: 1.8 },
    title: 'The message gets mixed up',
    shop: {
      en: 'Three homes want to order from the same grocery shop. Each home sends a child who says the order aloud, each in a different way. The shopkeeper cannot understand, and every child goes home with nothing.',
      ta: 'Moonu veetla irundhu ore maligai kadai la order pannanum. Ovvoru veetla irundhum oru kozhandhai poi, avanga avanga style la order-a solludhu. Kadaikaarangaluku puriyala, so ella kozhandhaiyum verum kaiyoda thirumbudhu.',
    },
    computer: {
      en: 'Three phones want to order from the same server. Each app sends its message in its own way. The server cannot understand, and every phone is left with nothing.',
      ta: 'Moonu phone ore server kitta order panna paakudhu. Ovvoru app-um adhoda style la message anuppudhu. Server-ku puriyala, so endha phone-kum onnum kidaikadhu.',
    },
  },
  {
    sim: { homes: 3, every: 2.4, scripts: [[rice], [sugar], [dal]] },
    title: 'One slip that everyone knows',
    shop: {
      en: 'Now the shop gives every home the same printed slip. The child only carries it. The shopkeeper knows where to look, writes the order in the book, and every home gets a reply. When a page is full, a new day starts on a new page.',
      ta: 'Ippo kadai ella veetukum ore madhiri print panna slip kudukudhu. Kozhandhai adha eduthutu pona podhum. Enga enna irukum nu kadaikaarangaluku theriyum, so order-a book la ezhudhuranga. Ella veetukum oru reply varudhu. Page full aana, pudhu naal pudhu page.',
    },
    computer: {
      en: 'Phones and servers also agree on one way to write their messages. A set of rules that both sides follow is called a protocol. The one that websites and apps use is called HTTP.',
      ta: 'Phone-um server-um kooda message-a ezhudha ore vazhi vechiruku. Rendu pakkamum follow pannura rules-ku peru protocol. Website, app ellam use pannura protocol peru thaan HTTP.',
    },
  },
  {
    sim: { homes: 1, every: 3, write: 1.3, papers: ['ask'], scripts: [[{ do: 'NEW', items: { rice: 2, sugar: 1 } }, dal, sugar]] },
    title: 'What is on the slip?',
    shop: {
      en: 'First you write what to do: NEW. Then where: the order book. Then a small note with your name. Last comes the list of things you want. Only a full slip goes to the shop.',
      ta: 'Mudhalla enna seiyanum nu ezhudhu: NEW. Apram enga nu: order book. Apram un per irukura chinna note. Kadaisiya unaku enna venum nu list. Full aana slip mattum thaan kadai-ku pogum.',
    },
    computer: {
      en: 'This message is the request, and its four parts have names. What to do is the method: POST. Where is the address: /orders. The small notes are headers. The list is the body.',
      ta: 'Indha message thaan request, adhoda naalu part-kum per iruku. Enna seiyanum nu solradhu method: POST. Enga nu solradhu address: /orders. Chinna note ellam headers. List thaan body.',
    },
  },
  {
    sim: { homes: 1, every: 3, writeReply: 1.3, papers: ['reply'], scripts: [[{ do: 'NEW', items: { rice: 2, sugar: 1 } }, dal, sugar]] },
    title: 'The reply has its own form',
    shop: {
      en: 'The shopkeeper also answers on a printed slip. The first line says how it went: Done. Then comes a small note. Last comes the paper you wanted, here your order with its number.',
      ta: 'Kadaikaarangalum print panna slip la thaan badhil ezhudhuranga. Mudhal line enna aachu nu sollum: Done. Apram oru chinna note. Kadaisiya nee ketta paper, inga un order-um adhoda number-um.',
    },
    computer: {
      en: 'This message is the response, and it has three parts. The first is the status, a number that says how it went: 201. Then come the headers. Last comes the body, here your order with its number.',
      ta: 'Indha message thaan response, idhula moonu part iruku. Mudhalla status, enna aachu nu solra oru number: 201. Apram headers varum. Kadaisiya body, inga un order-um adhoda number-um.',
    },
  },
  {
    sim: { homes: 3, every: 2.4, book: [{ no: 1, items: { rice: 2 } }, { no: 2, items: { sugar: 1 } }, { no: 3, items: { dal: 1 }, stain: true }], scripts: [[{ do: 'SHOW', no: 1 }], [{ do: 'SHOW', no: 9 }], [{ do: 'SHOW', no: 3 }]] },
    title: 'One look tells you how it went',
    shop: {
      en: 'Home 1 asks about order 1 and gets it. Home 2 writes order 9 by mistake, and that is not in the book. Home 3 writes everything right, but tea fell on that line of the book. That is the shop’s own trouble.',
      ta: 'Home 1 order 1 pathi kekkuranga, adhu kidaikudhu. Home 2 thappa order 9 nu ezhudhitanga, adhu book laye illa. Home 3 ellam correct-a ezhudhinanga, aana book la andha line mela tea kotti pochu. Adhu kadai oda problem.',
    },
    computer: {
      en: '200 means it went well. Numbers that start with 4 mean that the request has a mistake: 404 is “not found”. Numbers that start with 5 mean trouble in the server: 500. You know at once who must fix it.',
      ta: '200 na nalla mudinjudhu. 4 la aarambikura number na request la thappu: 404 na “not found”. 5 la aarambikura number na server la problem: 500. Yaaru sari pannanum nu paatha udane theriyum.',
    },
  },
  {
    sim: { homes: 1, every: 1.7, papers: ['ask'], daily: true, scripts: [[rice, { do: 'SHOW', no: 'mine' }, { do: 'CHANGE', no: 'mine', items: { rice: 5 } }, { do: 'CANCEL', no: 'mine' }]] },
    title: 'The first word says what to do',
    shop: {
      en: 'The same slip works for everything. NEW writes an order in the book. SHOW only reads it. CHANGE corrects it. CANCEL takes it out. The shopkeeper reads the first word and knows the work.',
      ta: 'Ellathukum adhe slip podhum. NEW na book la pudhu order ezhudhuvanga. SHOW na adha padika mattum seivanga. CHANGE na adha maathuvanga. CANCEL na adha eduthuduvanga. Mudhal word-a paatha udane vela enna nu kadaikaarangaluku theriyum.',
    },
    computer: {
      en: 'The method is this first word. POST makes something new. GET only reads. PATCH changes a part. DELETE takes it away. There is one more, PUT, and you will meet it below.',
      ta: 'Indha mudhal word thaan method. POST pudhusa onna uruvaakum. GET padika mattum seiyum. PATCH oru part-a maathum. DELETE adha eduthudum. Innum onnu iruku, PUT, adha keezha paakalam.',
    },
  },
  {
    sim: { homes: 1, every: 2.4, papers: ['ask'], book: [{ no: 1, items: { rice: 2 } }], scripts: [[{ do: 'SHOW', no: 1 }, { do: 'SHOW', no: 1, name: false }]] },
    title: 'The shop does not remember you',
    shop: {
      en: 'A slip with your name gets an answer. Soon you send the next one without your name. The shopkeeper reads every slip as if it were the first one, does not remember the last one, and asks, “Who are you?” Every slip needs your name.',
      ta: 'Un per irukura slip-ku badhil varudhu. Konja nerathula per illama innoru slip anuppura. Kadaikaaranga ovvoru slip-aiyum mudhal slip madhiri thaan padipanga. Pona slip yaarodadhu nu nyabagam illa. “Neenga yaaru?” nu kekkuranga. Ovvoru slip laiyum un per venum.',
    },
    computer: {
      en: 'HTTP is stateless. It means that no request knows about the one before it. So the phone tells who it is in the headers each time, often with a small note called a cookie. Without it, the answer is 401.',
      ta: 'HTTP stateless. Apdi na, oru request-ku munnadi vandha request pathi edhuvum theriyadhu. So phone ovvoru thadavaiyum naan yaaru nu headers la sollum, mukkalvaasi cookie nu oru chinna note vechu. Adhu illana, badhil 401.',
    },
  },
  {
    sim: { homes: 5, every: 1.3, travel: 0.9, work: 0.25, book: [1, 2, 3, 4, 5].map((no) => ({ no, items: { [['rice', 'sugar', 'dal', 'rice', 'sugar'][no - 1]]: 1 } })), scripts: [1, 2, 3, 4, 5].map((no) => { const item = ['rice', 'sugar', 'dal', 'rice', 'sugar'][no - 1]; return [{ do: 'SHOW', no }, { do: 'CHANGE', no, items: { [item]: 3 } }, { do: 'SHOW', no }, { do: 'CHANGE', no, items: { [item]: 1 } }] }) },
    title: 'You use this every day',
    shop: {
      en: 'It is the day before Pongal, and every home sends slips. Some only ask, some change their order. Nobody has to explain anything, because all the slips look the same. Every home gets its reply.',
      ta: 'Naalaiku Pongal, ella veetla irundhum slip varudhu. Sila per kekka mattum seiyuranga, sila per order-a maathuranga. Ella slip-um ore madhiri irukuradhala, yaarum edhaiyum explain panna vendam. Ella veetukum reply varudhu.',
    },
    computer: {
      en: 'You open a shopping app, look for a train or send a photo. Each tap sends one or more requests, and each one gets its response. One page with many pictures can need more than fifty.',
      ta: 'Shopping app open pannura, train thedura, photo anuppura. Ovvoru tap-kum onno, adhuku melayo request pogum, ovvonnukum oru response varum. Niraya picture irukura oru page-ku ambadhuku mela kooda thevai padalam.',
    },
  },
]

export const tryIt = {
  sim: { homes: 1, travel: 1.5, work: 0.8, papers: ['ask', 'reply'], book: [{ no: 1, items: { rice: 2 } }, { no: 2, items: { sugar: 1 } }], draft: { do: 'SHOW', no: 1, name: true } },
  title: 'Now it is your turn',
  shop: {
    en: 'Write your own slip and send it. Ask for an order that is not in the book, leave out your name, or pour tea on the book. Then read the reply.',
    ta: 'Un slip-a neeye ezhudhi anuppu. Book la illadha order-a kelu, un per-a ezhudhama vidu, illana book mela tea-va kottu. Apram reply-a padi.',
  },
  computer: {
    en: 'Write your own request and send it. Ask for an order that does not exist, leave out who you are, or break the server. Then read the response.',
    ta: 'Un request-a neeye ezhudhi anuppu. Illadha order-a kelu, nee yaaru nu sollama vidu, illana server-a odachu vidu. Apram response-a padi.',
  },
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  spoken: 'Messages',
  sent: { shop: 'Slips sent', computer: 'Requests' },
  done: 'Went well',
  refused: 'Went wrong',
  lost: 'Got nothing',
  time: 'Time each',
  here: { shop: 'Things here', computer: 'Photos here' },
  waiting: 'Still to come',
  all: 'Time for all',
  what: { shop: 'What should the shop do?', computer: 'Which method?' },
  word: {
    SHOW: { shop: 'SHOW', computer: 'GET' }, NEW: { shop: 'NEW', computer: 'POST' },
    CHANGE: { shop: 'CHANGE', computer: 'PATCH' }, CANCEL: { shop: 'CANCEL', computer: 'DELETE' },
  },
  number: 'Order number',
  name: { shop: 'Write my name on it', computer: 'Say who I am' },
  trouble: { shop: 'Tea on the book', computer: 'Server has a fault' },
  send: { shop: 'Send the slip', computer: 'Send the request' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  ready: say(
    ['Your slip is ready. Change it, or send it now.', 'Un slip ready. Edhavadhu maathu, illana ippove anuppu.'],
    ['Your request is ready. Change it, or send it now.', 'Un request ready. Edhavadhu maathu, illana ippove anuppu.'], true),
  away: say(
    ['You sent the slip. Now wait until your child brings the reply home.', 'Slip anuppiyaachu. Un kozhandhai reply-a veetuku kondu vara varaikum wait pannu.'],
    ['You sent the request. Now wait until the response arrives.', 'Request anuppiyaachu. Response vara varaikum wait pannu.'], true),
  show: say(
    ['Done. The shopkeeper read the order to you. The book is still the same.', 'Mudinjudhu. Kadaikaaranga order-a padichu sonnanga. Book apdiye thaan iruku.'],
    ['200 OK. Here is the order. Reading it changed nothing.', '200 OK. Idho order. Padichadhala edhuvum maarala.'], true),
  new: say(
    ['Done. There is a new order in the book. Send the same slip again, and there will be one more.', 'Mudinjudhu. Book la pudhu order vandhuduchu. Adhe slip-a marubadiyum anuppina, innonnu serum.'],
    ['201 Created. There is a new order. Send the same request again, and there will be one more.', '201 Created. Pudhu order vandhuduchu. Adhe request-a marubadiyum anuppina, innonnu serum.'], true),
  last: say(
    ['Done. There is a new order, and now the book is full. Send the same slip again and see what happens.', 'Mudinjudhu. Pudhu order vandhuduchu, ippo book full. Adhe slip-a marubadiyum anuppi, enna aagudhu nu paaru.'],
    ['201 Created. There is a new order, and now the list is full. Send the same request again and see what happens.', '201 Created. Pudhu order vandhuduchu, ippo list full. Adhe request-a marubadiyum anuppi, enna aagudhu nu paaru.'], true),
  change: say(
    ['Done. This order now says 5 kg. The other orders did not change.', 'Mudinjudhu. Indha order la ippo 5 kg nu iruku. Matha order edhuvum maarala.'],
    ['200 OK. This order now says 5 kg. The other orders did not change.', '200 OK. Indha order la ippo 5 kg nu iruku. Matha order edhuvum maarala.'], true),
  cancel: say(
    ['Done. The order is out of the book. Send the same slip again and see what happens.', 'Mudinjudhu. Order book la irundhu poiduchu. Adhe slip-a marubadiyum anuppi, enna aagudhu nu paaru.'],
    ['204 No Content. The order is gone. The reply came, but it has no body. Send the same request again and see what happens.', '204 No Content. Order poiduchu. Response vandhuduchu, aana adhula body illa. Adhe request-a marubadiyum anuppi, enna aagudhu nu paaru.'], true),
  missing: say(
    ['This order number is not in the book. The mistake is on your slip.', 'Indha order number book la illa. Thappu un slip la thaan iruku.'],
    ['404 Not Found. There is no order with this number. The mistake is in your request.', '404 Not Found. Indha number la order-e illa. Thappu un request la thaan iruku.']),
  who: say(
    ['“Who are you?” There is no name on the slip. The shopkeeper does not remember you.', '“Neenga yaaru?” Slip la per illa. Kadaikaarangaluku unna nyabagam illa.'],
    ['401 Unauthorized. The request does not say who you are, and the server does not remember you.', '401 Unauthorized. Nee yaaru nu request la illa, server-kum unna nyabagam illa.']),
  full: say(
    ['One home can have only 5 orders in the book. Cancel one first.', 'Oru veetuku 5 order varaikum thaan. Mudhalla onna cancel pannu.'],
    ['409 Conflict. One phone can have only 5 orders here. Delete one first.', '409 Conflict. Oru phone-ku inga 5 order varaikum thaan. Mudhalla onna delete pannu.']),
  trouble: say(
    ['The shopkeeper cannot read the book. Your slip may be fine. The trouble is in the shop.', 'Kadaikaarangalaala book-a padika mudiyala. Un slip correct-a irukalam. Problem kadai la thaan.'],
    ['500 Internal Server Error. Your request may be fine. The trouble is in the server.', '500 Internal Server Error. Un request correct-a irukalam. Problem server la thaan.']),
}

export const recap = {
  line: {
    en: 'HTTP is the agreed way to ask and to answer. The request says what you want, and the response starts with a number that says how it went.',
    ta: 'Eppadi kekkanum, eppadi badhil sollanum nu pesi vecha vazhi thaan HTTP. Request la unaku enna venum nu irukum. Response oda mudhal number enna aachu nu sollum.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'One side asks and the other side answers. Websites, phone apps and servers talk to each other this way.',
        ta: 'Oru pakkam kekkum, innoru pakkam badhil sollum na. Website, phone app, server ellam ippadi thaan pesikum.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'The server must speak first or send news all the time, as in a live chat or a game. WebSockets fit that better. You will meet them later.',
        ta: 'Live chat, game madhiri, server mudhalla pesanum illana news anuppitte irukanum na. Adhuku WebSockets innum nalla irukum. Adha apram paakalam.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'Any phone can talk to any server, even if different people made them. The number in the answer tells you at once whose mistake it is.',
        ta: 'Vera vera per senjirundhalum, endha phone-um endha server kittaiyum pesalam. Badhil la irukura number, thappu yaar mela nu udane sollidum.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'Each request must say everything again, also who you are. Plain HTTP can be read by others on the way, so real websites use HTTPS, which locks the message.',
        ta: 'Ovvoru request laiyum ellathaiyum marubadiyum sollanum, nee yaaru nu kooda. Verum HTTP-a vazhila irukuravanga padika mudiyum. So unmaiyana website ellam HTTPS use pannum, adhu message-a pooti anuppum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'The Network tab in Chrome shows every request of a page. Postman and curl send a request by hand. NGINX and Apache answer them.',
        ta: 'Chrome la Network tab-a open panna, oru page oda ella request-aiyum paakalam. Postman, curl vechu neeye request anuppalam. NGINX, Apache adhuku badhil sollum.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'You open a page and see 404. What does it mean?',
    options: ['The server is broken', 'The server is fine, but it does not have this page', 'Your internet is off'],
    right: 1,
    why: { en: 'The server did answer. It says that nothing is at this address, like order 9 in step 5.', ta: 'Server badhil sollirukku. Indha address la onnum illa nu solludhu, step 5 la paatha order 9 madhiri.' },
  },
  {
    q: 'You only want to read your order. Which method fits?',
    options: ['GET', 'POST', 'DELETE'],
    right: 0,
    why: { en: 'GET only reads. The order stays the same, even if you ask a hundred times.', ta: 'GET padika mattum seiyum. Nooru thadava kettalum order apdiye thaan irukum.' },
  },
  {
    q: 'You pressed “Pay”, and no answer came. Why is it risky to press it again?',
    options: ['The server forgets the first one', 'You may pay two times'],
    right: 1,
    why: { en: 'Maybe the first request worked and only the answer was lost. A POST that is sent again can make a second one.', ta: 'Mudhal request vela senju, badhil mattum vazhila miss aagi irukalam. POST-a marubadiyum anuppina, rendavadhu onnu uruvaagalam.' },
  },
  {
    q: 'You sent your name one minute ago. Does the next request need it again?',
    options: ['Yes, every request stands alone', 'No, HTTP remembers it'],
    right: 0,
    why: { en: 'HTTP is stateless. Your browser adds the note, called a cookie, each time for you.', ta: 'HTTP stateless. Un browser thaan ovvoru thadavaiyum cookie nu oru note-a unakaga sethu anuppum.' },
  },
]
