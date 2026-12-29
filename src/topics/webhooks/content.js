// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    sim: { how: 'poll', every: 14, pause: 1.9, shops: [{}, {}, {}] },
    title: 'Go and ask, again and again',
    shop: {
      en: 'Three vegetable shops wait for lorries. They do not know when one comes. So somebody from each shop walks to the market office, again and again: “Did it come?” Most answers are “Not yet”. When a lorry does come, its boxes stand in the sun until the shop asks again.',
      ta: 'Moonu kaai kadai lorry-ku wait pannudhu. Lorry eppo varum nu yaarukum theriyadhu. So ovvoru kadai-la irundhum oruthar market office-ku marubadi marubadi nadandhu poi kekkuranga: “Vandhucha?” Mukkalvaasi badhil “Innum illa” thaan. Lorry vandha kooda, kadai adutha thadava kekkura varaikum box ellam veyil-laye nikkudhu.',
    },
    computer: {
      en: 'Three apps wait for payments. Only the payment server knows when somebody pays. So each app asks it again and again: “Paid?” Most answers are “Not yet”. When somebody does pay, the app learns it only with its next question. This way of asking is called polling.',
      ta: 'Moonu app payment-ku wait pannudhu. Yaaravadhu kaasu katnaangala nu payment server-ku mattum thaan theriyum. So ovvoru app-um marubadi marubadi kekkudhu: “Paid aa?” Mukkalvaasi badhil “Innum illa” thaan. Yaaravadhu katna kooda, app adutha thadava kekkum bodhu thaan theriyudhu. Ippadi kekkuradhuku peru polling.',
    },
  },
  {
    sim: { every: 9, shops: [{}, {}, {}] },
    title: 'Leave your address',
    shop: {
      en: 'Now each shop writes its address in the book of the office, only once: “Tell me when my lorry comes.” When a lorry comes, a helper from the office takes a note and knocks at that shop. The shop says “OK”. Nobody walks for nothing any more.',
      ta: 'Ippo ovvoru kadai-yum than address-a office book la ore oru thadava ezhudhi vechuduchu: “En lorry vandha sollunga.” Lorry vandha udane, office helper oru note eduthutu andha kadai-ku poi kadhava thatturanga. Kadai-la “OK” solluvanga. Ini yaarum summa nadaka thevai illa.',
    },
    computer: {
      en: 'Now each app gives its web address to the payment server, only once. When somebody pays, the payment server sends a request to that address, and the app answers “OK”. This is a webhook: the other server calls you when something happens. The thing that happened is called an event.',
      ta: 'Ippo ovvoru app-um than web address-a payment server kitta ore oru thadava kuduthuduchu. Yaaravadhu kaasu katna udane, payment server andha address-ku oru request anuppum, app “OK” nu badhil sollum. Idhu thaan webhook: edhavadhu nadandha, andha server-e unna koopidum. Nadandha vishayathuku peru event.',
    },
  },
  {
    sim: { every: 19, work: 4.4, okFirst: false, numbers: false, tries: 3 },
    title: 'The helper cannot wait',
    shop: {
      en: 'These shops take the note and do all the work first. They want to say “OK” only at the end. But the helper waits only a short time, and goes back without an “OK”. The office thinks that nobody got the note, and sends it again, three times in all. So the same boxes are on the board again and again.',
      ta: 'Indha kadai-la note-a vaangi, mudhal-la ella velaiyum mudikuranga. Kadaisiya thaan “OK” solla nenaikuranga. Aana helper konja neram thaan nippanga, “OK” kekkama thirumbi poiduvanga. Note yaarukum kidaikala nu office nenachu, marubadi anuppum, mothama moonu thadava. So adhe box board la thirumba thirumba yerudhu.',
    },
    computer: {
      en: 'These apps take the message and do all the work first. They answer only at the end. But the payment server waits only a few seconds. Then it gives up on this answer, and that is called a timeout. It sends the same message again, three times in all. So the same payment is in the list again and again.',
      ta: 'Indha app message-a vaangi, mudhal-la ella velaiyum mudikudhu. Kadaisiya thaan badhil solludhu. Aana payment server konja second thaan wait pannum. Apram badhil varadhu nu vitrum, idhuku peru timeout. Adhe message-a marubadi anuppum, mothama moonu thadava. So adhe payment list la thirumba thirumba yerudhu.',
    },
  },
  {
    sim: { every: [3.6, 3.6, 3.6, 17.2], work: 6.4 },
    title: 'Say OK first, work later',
    shop: {
      en: 'Now the shops do it the other way round. They take the note, say “OK” at once, and put the note on a nail. The helper can go back quickly. Then the shop does the work, one note after the other. The boxes are on the board only once.',
      ta: 'Ippo kadai-la adha thiruppi pannuranga. Note-a vaangi, udane “OK” solli, adha oru aani la kuthi vechuduranga. Helper seekiram thirumbi polam. Apram thaan kadai-la velai, oru note mudinja apram adutha note. Box board la ore oru thadava thaan yerudhu.',
    },
    computer: {
      en: 'Now the apps do it the other way round. They keep the message in a waiting line, and answer “OK” at once. The waiting line is called a queue, and the “OK” is the number 200. Then the app does the work, one message after the other. The payment is in the list only once.',
      ta: 'Ippo app adha thiruppi pannudhu. Message-a oru waiting line la vechutu, udane “OK” nu badhil sollum. Andha line-ku peru queue, andha “OK” oda number 200. Apram thaan velai, oru message mudinja apram adutha message. Payment list la ore oru thadava thaan yerudhu.',
    },
  },
  {
    sim: { every: 8, shops: [{}, { every: 22, closes: { from: 3, long: 15, every: 44 } }] },
    title: 'The shop is closed',
    shop: {
      en: 'Shop 2 closes for some time. The helper stands at a closed door and goes back. But the office keeps the note, and the helper comes again later. After each closed door, the rest is longer. When the shop opens, all its news still comes.',
      ta: 'Shop 2 konja neram moodirukum. Helper moodina kadhavu munnadi ninnutu thirumbi poranga. Aana office note-a pathirama vechukum, helper apram marubadi varuvanga. Ovvoru thadavaiyum moodi irundha, adutha gap innum perusu. Kadai thorandha apram, ella news-um vandhu serndhudum.',
    },
    computer: {
      en: 'App 2 is down for some time. The payment server gets no answer. But it keeps the message and sends it again later. This is called a retry. After each failed try, the rest is longer. Here the app is back in time, so all its news still comes. After some hours or days, many services give up. Then the news can be lost.',
      ta: 'App 2 konja neram down. Payment server-ku badhil varala. Aana message-a vechutu, apram marubadi anuppum. Idhuku peru retry. Ovvoru thadavaiyum fail aana, adutha gap innum perusu. Inga app nerathoda thirumba vandhuduchu, so ella news-um vandhu serndhudum. Sila mani neram illa sila naal apram, neraya service vitrum. Appo news miss aagalam.',
    },
  },
  {
    sim: { every: 8, deaf: 3, shops: [{ numbers: false }, {}] },
    title: 'The same news comes twice',
    shop: {
      en: 'The street is loud. Sometimes the helper does not hear the “OK”, and brings the same note again. Shop 1 writes the same boxes on its board once more, and that is wrong. But each note has a number. Shop 2 looks at it: “I had this one.” It says “OK” and writes nothing.',
      ta: 'Theru-la ore satham. Sila neram “OK” sonnadhu helper-ku kekkadhu, so adhe note-a marubadi konduvaranga. Shop 1 adhe box-a board la innoru thadava ezhudhudhu, adhu thappu. Aana ovvoru note-layum oru number iruku. Shop 2 adha paakudhu: “Idhu munnadiye vandhuduchu.” “OK” mattum sollum, edhuvum ezhudhadhu.',
    },
    computer: {
      en: 'Sometimes the “OK” of the app gets lost on the way. So the payment server sends the same message again. App 1 puts the same payment in its list once more, and that is wrong. But each message has a number, the event ID. App 2 remembers it, answers “OK”, and does nothing else.',
      ta: 'Sila neram app sonna “OK” vazhilaye tholanjudum. So payment server adhe message-a marubadi anuppum. App 1 adhe payment-a list la innoru thadava podudhu, adhu thappu. Aana ovvoru message-kum oru number iruku, adhu thaan event ID. App 2 adha nyabagam vechu, “OK” mattum sollum, vera edhuvum seiyadhu.',
    },
  },
  {
    sim: { every: 9, cheat: 4, shops: [{ marks: false }, {}] },
    title: 'Is it really the office?',
    shop: {
      en: 'Anybody can knock at the door of a shop. Here a cheat brings fake notes: “A box came for you!” Shop 1 believes them, and its board is wrong. Shop 2 and the office agreed on a secret way to mark each note. So Shop 2 looks for the mark, and sends the cheat away.',
      ta: 'Kadai kadhava yaaru venalum thattalam. Inga oru yemaathukaarar poi note konduvararu: “Ungaluku box vandhuduchu!” Shop 1 adha nambidudhu, so board thappu. Shop 2-um office-um ovvoru note-layum oru ragasiya mark podanum nu pesi vechurukanga. So Shop 2 mark iruka nu paathu, yemaathuravara thiruppi anuppidudhu.',
    },
    computer: {
      en: 'Anybody on the internet can send a message to your address. Here a stranger sends fake news: “Paid!” App 1 believes it, and its list is wrong. App 2 and the payment server share a secret. With it, the server marks each message. This mark is called a signature, and App 2 checks it.',
      ta: 'Internet la irukura yaaru venalum un address-ku message anuppalam. Inga theriyaadha oruthar poi news anuppuraru: “Paid!” App 1 adha nambidudhu, so list thappu. App 2-kum payment server-kum mattum oru ragasiyam theriyum. Adha vechu server ovvoru message-layum oru mark podum. Andha mark-ku peru signature, App 2 adha check pannum.',
    },
  },
  {
    sim: { every: 6, shops: [{ named: 'cane' }, { named: 'flower' }, { named: 'pot' }] },
    title: 'You use this every day',
    shop: {
      en: 'Tomorrow is Pongal, and lorries come all day with sugar cane, flowers and pots. No shop walks to the office to ask. Each shop hears only its own news. A medical shop does the same for you: “Leave your number, we tell you when the medicine comes.”',
      ta: 'Naalaiku Pongal, so naal full-a karumbu, poo, paanai ellam lorry la vandhutte iruku. Endha kadai-yum office-ku nadandhu poi kekkala. Ovvoru kadai-kum adhoda news mattum thaan varum. Medical shop-um ippadi thaan solluvanga: “Number kudunga, marundhu vandha udane solrom.”',
    },
    computer: {
      en: 'You pay for a train ticket, and close the page too early. The ticket still comes, because the payment server itself tells the ticket app: “Paid.” A food app and an exam app hear of their payments in the same way. Each app hears only its own news.',
      ta: 'Train ticket-ku kaasu kattitu, page-a seekirame close pannidura. Aanalum ticket vandhudum, yenna payment server-e ticket app kitta “Paid” nu sollidum. Food app, exam app, ellathukum payment news ippadi thaan varudhu. Ovvoru app-kum adhoda news mattum thaan varum.',
    },
  },
]

export const tryIt = {
  sim: { every: 8, work: 3.6, deaf: 4, cheat: 7, early: 0.3, okFirst: false, numbers: false, marks: false, again: true, open: true, shops: [{ first: 1 }] },
  title: 'Now it is your turn',
  shop: {
    en: 'This shop is yours, and soon its board is wrong. The street is loud, and a cheat walks around. Switch on what your shop needs, until the board is right. Then close the shop for a while, and see what happens to the news.',
    ta: 'Indha kadai unnodadhu, aana konja nerathula board thappa aagidum. Theru-la ore satham, oru yemaathukaarar-um suthuraru. Board correct aagura varaikum, kadai-ku thevaiyanadha on pannu. Apram kadai-a konja neram moodi, news enna aagudhu nu paaru.',
  },
  computer: {
    en: 'This app is yours, and soon its list is wrong. Some answers get lost on the way, and a stranger sends fake messages. Switch on what your app needs, until the list is right. Then stop the app for a while, and see what happens to the news.',
    ta: 'Indha app unnodadhu, aana konja nerathula list thappa aagidum. Sila badhil vazhila tholanjudum, theriyaadha oruthar poi message-um anuppuraru. List correct aagura varaikum, app-ku thevaiyanadha on pannu. Apram app-a konja neram niruthi, news enna aagudhu nu paaru.',
  },
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  walks: { shop: 'Helper walks', computer: 'Messages sent' },
  asks: { shop: 'Shop walks', computer: 'Questions sent' },
  empty: { shop: 'Heard “Not yet”', computer: 'Empty answers' },
  news: 'News heard',
  late: 'News is late by',
  noOk: { shop: 'Went back without OK', computer: 'No answer came' },
  shut: { shop: 'Closed doors', computer: 'App was down' },
  wrong: { shop: 'Extra boxes', computer: 'Extra money' },
  fooled: { shop: 'Fake notes believed', computer: 'Fake messages believed' },
  waiting: { shop: 'Notes on the nail', computer: 'In the queue' },
  lost: 'News lost',
  yes: { shop: 'The shop said yes', computer: 'The app said yes' },
  no: { shop: 'The shop said no', computer: 'The app said no' },
  left: { shop: 'Lorries went away', computer: 'Payments stopped' },
  legend: { shop: 'What does your shop do?', computer: 'What does your app do?' },
  okFirst: { shop: 'Says OK first, and works later', computer: 'Answers OK first, and works later' },
  numbers: { shop: 'Looks at the number of the note', computer: 'Remembers the event ID' },
  marks: { shop: 'Checks the secret mark', computer: 'Checks the signature' },
  again: { shop: 'No OK? The office comes again', computer: 'No OK? The server sends it again' },
  close: { shop: 'Close the shop', computer: 'Stop the app' },
  open: { shop: 'Open the shop', computer: 'Start the app' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  fooled: say(
    ['Your shop believes every note. So a cheat can write on your board.', 'Un kadai ella note-aiyum nambudhu. So yemaathukaarar un board la enna venalum yetha mudiyum.'],
    ['Your app believes every message. So a stranger can write in your list.', 'Un app ella message-aiyum nambudhu. So theriyaadhavanga un list la enna venalum yetha mudiyum.']),
  slowTwice: say(
    ['Your shop works first, and the helper leaves without an OK. So the same note comes again, and is written again.', 'Un kadai mudhal-la velai seiyudhu, so helper OK kekkama poiduranga. Adhe note marubadi varudhu, marubadi ezhudhuranga.'],
    ['Your app works first, and its answer comes too late. So the same message comes again, and is counted again.', 'Un app mudhal-la velai seiyudhu, so badhil late. Adhe message marubadi varudhu, marubadi kanakku yerudhu.']),
  slow: say(
    ['The numbers keep the board right. But your shop still works first, so the helper must come again for each OK.', 'Number paakuradhala board correct. Aana kadai innum mudhal-la velai seiyudhu, so ovvoru OK-kum helper marubadi varanum.'],
    ['The event IDs keep the list right. But your app still works first, so each message must come again for its OK.', 'Event ID paakuradhala list correct. Aana app innum mudhal-la velai seiyudhu, so ovvoru message-um OK-ku marubadi varanum.']),
  twice: say(
    ['Your shop says OK quickly. But when the helper does not hear it, the same note is written twice.', 'Un kadai seekiram OK solludhu. Aana helper-ku adhu kekkala na, adhe note rendu thadava yerudhu.'],
    ['Your app answers quickly. But when its OK gets lost, the same message is counted twice.', 'Un app seekiram badhil solludhu. Aana andha OK tholanja, adhe message rendu thadava kanakku yerudhu.']),
  once: say(
    ['The helper comes only one time for each note. What if your shop is closed just then? Press “Close the shop”, and see.', 'Ovvoru note-kum helper ore oru thadava thaan varuvanga. Appo paathu un kadai moodirundha? “Close the shop” tap panni paaru.'],
    ['Each message comes only one time. What if your app is down just then? Press “Stop the app”, and see.', 'Ovvoru message-um ore oru thadava thaan varum. Appo paathu un app down aana? “Stop the app” tap panni paaru.']),
  safe: say(
    ['Your board is right. No note counts twice, and the cheat has no chance. Now close the shop for a while.', 'Un board correct. Endha note-um rendu thadava yeradhu, yemaathukaarar-ku chance-e illa. Ippo kadai-a konja neram moodu.'],
    ['Your list is right. No message counts twice, and the stranger has no chance. Now stop the app for a while.', 'Un list correct. Endha message-um rendu thadava yeradhu, theriyaadhavanga yemaatha mudiyadhu. Ippo app-a konja neram niruthu.'], true),
  closedWait: say(
    ['Your shop is closed, and the notes wait at the office. The helper comes again and again. Open the shop, and all of it arrives.', 'Un kadai moodiruku, note ellam office la wait pannudhu. Helper marubadi marubadi varuvanga. Kadai-a thora, ellame vandhu serum.'],
    ['Your app is down, and the messages wait at the payment server. It tries again and again. Start the app, and all of it arrives.', 'Un app down, message ellam payment server la wait pannudhu. Adhu marubadi marubadi try pannum. App-a start pannu, ellame vandhu serum.'], true),
  closedLost: say(
    ['Your shop is closed, and the helper does not come again. News that comes now is lost, and nobody tells you.', 'Un kadai moodiruku, helper marubadi vara maatanga. Ippo vara news ellam poidum, yaarum unakku solla maatanga.'],
    ['Your app is down, and no message comes again. News that comes now is lost, and nobody tells you.', 'Un app down, endha message-um marubadi varadhu. Ippo vara news ellam poidum, yaarum unakku solla maatanga.']),
}

export const recap = {
  line: {
    en: 'A webhook turns the question around. You leave your web address with another server, and it sends you a request when something happens. Answer fast, look at the event ID, and check the signature.',
    ta: 'Webhook na kelvi-a thiruppi podurom. Un web address-a innoru server kitta kuduthudu, edhavadhu nadandha adhuve unakku request anuppum. Seekiram badhil sollu, event ID-a paaru, signature-a check pannu.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'Something happens in another company’s system, and your server must know it soon. Payments, parcels, new code and signed papers are typical.',
        ta: 'Vera company system la edhavadhu nadakudhu, adhu un server-ku seekiram theriyanum na. Payment, parcel, pudhu code, sign panna paper, idhellam saadhaarana example.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'You need the answer only now and then. One normal request is enough then. A browser or a phone app has no web address of its own, so it cannot get a webhook. Your server gets it, and tells the page.',
        ta: 'Eppovavadhu thaan badhil venum na, oru saadhaarana request podhum. Browser-kum phone app-kum sondha web address illa, so adhuku webhook varadhu. Un server vaangi, page kitta sollum.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'The news comes soon after it happens. There are no empty questions. Each system can change inside, as long as the address, the secret and the form of the message stay the same.',
        ta: 'Nadandha konja nerathula news vandhudum. Veen kelvi illa. Address, ragasiyam, message oda form, idhu moonum maaradha varaikum, rendu system-um ulla enna venalum maathikalam.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'Your address is open to everybody, so you must check each message. The same news can come twice, or in the wrong order. And if you are down too long, news can be lost. So also ask for the full list now and then.',
        ta: 'Un address-ku yaaru venalum message anuppalam, so ovvoru message-aiyum check pannanum. Adhe news rendu thadava varalam, order maariyum varalam. Romba neram down aana, news miss aagalam. So appappo full list-aiyum kettu paathuko.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'NGINX in front of your address. A queue such as RabbitMQ or Amazon SQS behind it. Standard Webhooks for the headers and the signature. ngrok to try a webhook on your own laptop.',
        ta: 'Un address-ku munnadi NGINX. Adhuku pinnadi RabbitMQ, Amazon SQS maari oru queue. Header-kum signature-kum Standard Webhooks. Un laptop-laye webhook try panna ngrok.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'What is a webhook?',
    options: ['A page that loads again every minute', 'A request that another server sends to your address when something happens', 'A connection that stays open all day'],
    right: 1,
    why: { en: 'You leave your address once, as in step 2. After that, the other server comes to you with the news.', ta: 'Step 2 la paatha maari address-a oru thadava kudutha podhum. Apram andha server-e news-oda un kitta varum.' },
  },
  {
    q: 'A webhook comes in, and the work takes one minute. What should your server do?',
    options: ['Keep the message, answer OK, and then do the work', 'Do the work, and then answer OK', 'Give no answer'],
    right: 0,
    why: { en: 'The other side waits only a few seconds. Without a quick OK, it thinks nobody got it, and sends it again.', ta: 'Andha pakkam konja second thaan wait pannum. Seekiram OK varala na, yaarukum kidaikala nu nenachu marubadi anuppum.' },
  },
  {
    q: 'The same webhook comes two times. Why can this happen?',
    options: ['The internet copies every message', 'Your server asked for it twice', 'The first OK did not reach the other side'],
    right: 2,
    why: { en: 'An OK can get lost, as in step 6. So the message comes again. The event ID tells you that you had it already.', ta: 'Step 6 la paatha maari OK tholanju pogalam. So message marubadi varum. Munnadiye vandhuduchu nu event ID sollum.' },
  },
  {
    q: 'A message says, “Payment done.” How do you know that it really comes from the payment server?',
    options: ['It has the right words', 'You check its signature with the shared secret', 'It came to the right address'],
    right: 1,
    why: { en: 'Anybody can send words to your address. Only someone who knows the secret can make the right signature.', ta: 'Un address-ku yaaru venalum edhavadhu anuppalam. Ragasiyam therinjavanga mattum thaan correct signature poda mudiyum.' },
  },
]
