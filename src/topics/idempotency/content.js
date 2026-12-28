// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    title: 'One call, one can',
    shop: {
      en: 'Murali sells big cans of drinking water. Ramya lives at Door 5. She calls him: “One can for Door 5, please.” Murali writes it in his book, and says, “OK, at five.” At five, Yamuna brings the can on her cart. One call, one line in the book, one can at the door.',
      ta: 'Murali periya water can vikkuranga. Ramya veedu Door 5. Avanga call panni, “Door 5-ku oru can venum” nu solluranga. Murali adha book la ezhudhitu, “OK, anju manikku” nu solluranga. Anju manikku Yamuna adha vandi la kondu varanga. Oru call, book la oru line, vaasal la oru can.',
    },
    computer: {
      en: 'Ramya has an app for water cans. She taps “Order”, and the app sends a request: “One can for Door 5.” The server saves a new row in its database, and answers, “OK, at five.” At five, somebody brings the can. One request, one row, one can at the door.',
      ta: 'Ramya kitta water can order panna oru app iruku. Avanga “Order” nu tap panna, app oru request anuppum: “Door 5-ku oru can.” Server adhoda database la oru pudhu row save pannitu, “OK, anju manikku” nu badhil anuppum. Anju manikku oruthar can kondu varanga. Oru request, oru row, vaasal la oru can.',
    },
  },
  {
    title: 'No answer, and no idea why',
    shop: {
      en: 'On Monday, the call is cut before Murali hears anything. The book stays empty, and at five Ramya gets nothing. On Tuesday, he hears her and writes it down. But now the call is cut before his “OK” gets to her. This time a can comes. Both times, she heard the same: beep, beep. So she cannot know if he wrote it down.',
      ta: 'Monday, Murali kaadhula edhuvum vizhuradhuku munnadiye call cut aagudhu. Book kaaliya thaan iruku, anju manikku Ramya-ku onnum kidaikadhu. Tuesday, avanga kettu ezhudhuranga. Aana avanga sonna “OK” Ramya-ku poi seruradhuku munnadi call cut aagudhu. Indha thadava can varudhu. Rendu thadavaiyum avangaluku kettadhu onnu thaan: beep, beep. So Murali ezhudhinaangala illaya nu avangaluku theriya vazhiye illa.',
    },
    computer: {
      en: 'On Monday, the request is lost on the way to the server. The database stays empty, and at five Ramya gets nothing. On Tuesday, the request arrives, and the server saves a row. But now its answer is lost on the way back. This time a can comes. Both times, the app saw the same: no answer. So it cannot know if the server did the work.',
      ta: 'Monday, request server-ku pogura vazhilaye tholanjududhu. Database kaaliya thaan iruku, anju manikku Ramya-ku onnum kidaikadhu. Tuesday, request poi serudhu, server oru row save pannudhu. Aana adhoda badhil thirumbi varum bodhu tholanjududhu. Indha thadava can varudhu. Rendu thadavaiyum app paathadhu onnu thaan: badhil varala. So server velaiya mudichucha illaya nu app-ku theriya vazhiye illa.',
    },
  },
  {
    title: 'To be sure, once more',
    shop: {
      en: 'The call is cut again, and Ramya hears no “OK”. To be sure, she calls once more and says the same words. But Murali wrote it down the first time too. For him, this could be a new wish, so he writes a second line. At five, two cans stand at the door, and she wanted only one.',
      ta: 'Marubadiyum call cut, Ramya-ku “OK” kekkala. Edhukum irukattum nu avanga innoru thadava call panni adhaye solluranga. Aana Murali mudhal thadavaiye ezhudhitaanga. Avangaluku idhu pudhu order maari thaan theriyum, so rendavadhu line ezhudhuranga. Anju manikku vaasal la rendu can nikkudhu, avangaluku vendiyadhu onnu thaan.',
    },
    computer: {
      en: 'Again, no answer comes. To be sure, the app sends the same request once more. This is called a retry, and many apps do it by themselves. But the server did its work the first time too. For it, this could be a new order, so it saves a second row. At five, two cans stand at the door, and Ramya wanted only one.',
      ta: 'Marubadiyum badhil varala. Edhukum irukattum nu app adhe request-a innoru thadava anuppudhu. Idhuku peru retry, neraya app idha thaanave seiyum. Aana server mudhal thadavaiye velaiya mudichuduchu. Adhuku idhu pudhu order maari thaan theriyum, so rendavadhu row save pannudhu. Anju manikku vaasal la rendu can nikkudhu, Ramya-ku vendiyadhu onnu thaan.',
    },
  },
  {
    title: 'Often, twice does no harm',
    shop: {
      en: 'Murali also has a board with the cans for every morning. Door 5 gets 1. Today each call is cut once, so Ramya says everything twice. “How many?” changes nothing. “Make it 2”, and it is 2, also after the second time. But “One more” makes it 3, and then 4. “Stop my cans” takes Door 5 off the board. The second time, he only says, “Not here.”',
      ta: 'Dhinamum kaalaila evlo can nu Murali kitta oru board-um iruku. Door 5-ku 1. Innaiku ovvoru call-um oru thadava cut aagudhu, so Ramya ellathaiyum rendu thadava solluranga. “Evlo can?” nu ketta edhuvum maaradhu. “2 aakunga” nu sonna 2, rendavadhu thadava sonnaalum 2 thaan. Aana “Innum onnu” nu sonna 3 aagudhu, apram 4. “Can vendam” nu sonna Door 5 board la irundhu poidum. Rendavadhu thadava avanga “Inga illaye” nu mattum solluranga.',
    },
    computer: {
      en: 'Another table has the cans for every morning. Today each answer is lost once, so every request goes twice. GET only reads. PUT sets the number to 2, and after the second time it is still 2. But this POST adds one more, so it is 3, and then 4. DELETE takes the row away, and the second time there is only the answer 404. If the second time changes nothing more, a request is called idempotent. GET, PUT and DELETE should be like that. POST does not promise it.',
      ta: 'Dhinamum kaalaila evlo can nu innoru table la iruku. Innaiku ovvoru badhil-um oru thadava tholaiyudhu, so ella request-um rendu thadava pogudhu. GET padikum, avlo thaan. PUT number-a 2 nu vekkum, rendavadhu thadavaikum adhu 2 thaan. Aana indha POST innum onnu serkum, so 3 aagudhu, apram 4. DELETE row-a eduthudum, rendavadhu thadava 404 nu badhil mattum thaan. Rendavadhu thadava anuppinaalum adhuku mela edhuvum maaralana, andha request-ku peru idempotent. GET, PUT, DELETE ippadi irukanum. POST adhuku urudhi kudukadhu.',
    },
  },
  {
    title: 'A number for each wish',
    shop: {
      en: 'For a new can, Ramya must say “One more”. So she writes numbers on the slips of a small pad, one slip for each order. She calls: “Number 12, one can for Door 5.” Murali writes the number, the order and his answer in one line. Door 8 has a 12 too, but he looks at number and door together. The call is cut, so she says the same 12 again. He finds it, writes nothing, and gives the same answer again. Now she tears the slip off. One can comes.',
      ta: 'Pudhu can venum na, Ramya “Innum onnu” nu thaan sollanum. So oru chinna pad la avangale number ezhudhuranga, oru order-ku oru slip. Avanga call panni “Number 12, Door 5-ku oru can” nu solluranga. Murali number, order, avanga badhil, moonaiyum ore line la ezhudhuranga. Door 8 kittayum oru 12 iruku, aana Murali number-aiyum door-aiyum serthu thaan paapanga. Call cut, so avanga adhe 12-a marubadi solluranga. Murali adha kandupidichu, edhuvum ezhudhaama, adhe badhila marubadi solluranga. Ippo thaan avanga slip-a kizhikuranga. Oru can varudhu.',
    },
    computer: {
      en: 'For a new order, the app needs POST. So the app makes a number for each order, and sends it along. It is called an idempotency key. In our picture it is 12. In real life it is long and made by chance, so that another order does not get the same one. The server saves the key, the order and the answer together. No answer comes, so the app tries again with the same key. The server finds 12, saves nothing, and sends the same answer again. One can comes.',
      ta: 'Pudhu order-ku app POST thaan anuppanum. So app ovvoru order-kum oru number uruvaaki, adhaiyum serthu anuppudhu. Idhuku peru idempotency key. Namma padathula adhu 12. Nijathula adhu romba neelama, random-a irukum, so innoru order-ku adhe key varadhu. Server key, order, badhil, moonaiyum onna save pannudhu. Badhil varala, so app adhe key-oda marubadi anuppudhu. Server 12-a kandupidichu, pudhusa edhuvum save pannaama, adhe badhila marubadi anuppudhu. Oru can varudhu.',
    },
  },
  {
    title: 'Same wish, same number',
    shop: {
      en: 'On Monday, Ramya is in a hurry, and tears off slip 13 while she still talks. The call is cut. She calls again, and now 14 is on top. For Murali, a new number is a new wish. So two cans come. On Tuesday, she keeps slip 15 until she hears “OK”. The call is cut again, she says 15 again, and only one can comes.',
      ta: 'Monday, Ramya avasarathula, pesitu irukum bodhe slip 13-a kizhichuduranga. Call cut. Marubadi call pannum bodhu, ippo mela irukuradhu 14. Murali-ku pudhu number na pudhu order. So rendu can varudhu. Tuesday, “OK” kekkura varaikum avanga slip 15-a kizhikala. Marubadiyum call cut, avanga marubadiyum 15 nu thaan solluranga, oru can mattum thaan varudhu.',
    },
    computer: {
      en: 'On Monday, the app makes a new key each time it sends. No answer comes for key 13, so it tries again, now with 14. For the server, a new key is a new order. So two cans come. On Tuesday, the app keeps key 15 until it gets the answer. Again no answer comes, it sends 15 again, and only one can comes.',
      ta: 'Monday, app ovvoru thadava anuppum bodhum pudhu key uruvaakudhu. Key 13-ku badhil varala, so marubadi anuppudhu, ippo 14-oda. Server-ku pudhu key na pudhu order. So rendu can varudhu. Tuesday, badhil varura varaikum app key 15-a vechukudhu. Marubadiyum badhil varala, marubadiyum 15-a thaan anuppudhu, oru can mattum thaan varudhu.',
    },
  },
  {
    title: 'Two at the same moment',
    shop: {
      en: 'Now Yamuna has a second phone. On Monday, Ramya and her son Arul both call with number 16, at the same moment. Murali and Yamuna both look in the book. There is no 16 yet, so both write it, and two cans come. From Tuesday on, they write the number first, and each number of a door may stand there only once. Murali writes 17. A moment later, Yamuna sees it and says, “Somebody is on it.” One can comes.',
      ta: 'Ippo Yamuna kitta rendavadhu phone iruku. Monday, Ramya-vum avanga paiyan Arul-um ore nerathula number 16 nu solli call pannuranga. Murali-yum Yamuna-vum book-a paakuranga. Innum 16 illa, so rendu perum adha ezhudhuranga, rendu can varudhu. Tuesday-la irundhu mudhal-la number-a ezhudhuvanga, oru door oda oru number oru thadava thaan irukalam. Murali 17 nu ezhudhuranga. Konja nerathulaye Yamuna adha paathutu, “Idha oruthar paathutu irukanga” nu solluranga. Oru can varudhu.',
    },
    computer: {
      en: 'Now there are two servers. On Monday, Ramya taps “Order” twice, very quickly. Both requests have key 16, and each goes to another server. Both look in the database. There is no 16 yet, so both save it, and two cans come. From Tuesday on, a server saves the key first, and the database takes each key only once. This rule is called unique. Server 1 saves 17. A moment later, Server 2 cannot save it, and answers 409: somebody is on it. One can comes.',
      ta: 'Ippo rendu server iruku. Monday, Ramya “Order” nu romba vegama rendu thadava tap pannuranga. Rendu request-layum key 16, ovvonnum vera vera server-ku pogudhu. Rendum database-a paakudhu. Innum 16 illa, so rendum adha save pannudhu, rendu can varudhu. Tuesday-la irundhu server mudhal-la key-a save pannum, database oru key-a oru thadava thaan yethukum. Indha rule-ku peru unique. Server 1, 17-a save pannudhu. Konja nerathulaye Server 2 adha save panna mudiyama, 409 nu badhil anuppudhu: idha innoruthar paathutu irukanga. Oru can varudhu.',
    },
  },
  {
    title: 'How long does a number stay?',
    shop: {
      en: 'On Monday, Ramya orders a can for Sunday with number 18. The call is cut, and she must run to her train. On Tuesday night, Murali rubs out all numbers older than a day, so that the list stays short. The order itself stays. On Wednesday, Ramya is back and calls again with 18. He does not find it, and writes a second line. On Sunday, two cans come. So a number must stay longer than anybody still tries again.',
      ta: 'Monday, Ramya Sunday-ku oru can venum nu number 18-oda order pannuranga. Call cut, avanga train pidika odanum. List chinnadha irukanum nu, Tuesday night Murali oru naal-ku mela pazhaya number ellam azhikuranga. Order appadiye irukum. Wednesday Ramya thirumbi vandhu, 18 nu solli marubadi call pannuranga. Murali-ku adhu kidaikala, rendavadhu line ezhudhuranga. Sunday rendu can varudhu. So yaaravadhu marubadi try panna vaaippu irukura varaikum, number irukanum.',
    },
    computer: {
      en: 'On Monday, Ramya orders a can for Sunday, with key 18. No answer comes, and then her phone has no network for two days. On Tuesday night, the server deletes all keys older than a day, so that the list stays short. The order itself stays. On Wednesday, the app tries again with 18. The server does not find it, and saves a second row. On Sunday, two cans come. So a key must stay longer than any app still tries again.',
      ta: 'Monday, Ramya Sunday-ku oru can order pannuranga, key 18. Badhil varala, apram rendu naal avanga phone la network illa. List chinnadha irukanum nu, Tuesday night server oru naal-ku mela pazhaya key ellam delete pannudhu. Order appadiye irukum. Wednesday app 18-oda marubadi anuppudhu. Server-ku adhu kidaikala, rendavadhu row save pannudhu. Sunday rendu can varudhu. So endha app-avadhu marubadi try panna vaaippu irukura varaikum, key irukanum.',
    },
  },
  {
    title: 'You use this every day',
    shop: {
      en: 'It is Arul’s birthday, and more and more guests say that they will come. So Ramya needs a can, then another one, and then a third. One call is cut before Murali hears it. One is cut after he wrote it down. And once, Arul calls at the same moment. But each wish has its own number, and each number stands in the book only once. Three wishes, three cans.',
      ta: 'Innaiku Arul oda birthday, varom nu solra guests yerite poranga. So Ramya-ku oru can venum, apram innonnu, apram moonavadhu. Oru call Murali kekkuradhuku munnadiye cut aagudhu. Innonnu avanga ezhudhina apram cut aagudhu. Oru thadava Arul-um adhe nerathula call pannuranga. Aana ovvoru order-kum thani number iruku, ovvoru number-um book la oru thadava thaan iruku. Moonu order, moonu can.',
    },
    computer: {
      en: 'You tap “Pay”, and the circle turns and turns. So you tap again, but you do not want to pay twice. That is why payment services take such a key. Our water app has the same trouble today. One request is lost on the way there, one answer is lost on the way back, and once Ramya taps twice. But each order has its own key, and each key is saved only once. Three orders, three cans.',
      ta: 'Nee “Pay” nu tap pannura, vattam suthite iruku. So marubadi tap pannura, aana rendu thadava panam poga koodadhu. Adhukaga thaan payment service ippadi oru key vaangudhu. Namma water app-kum innaiku adhe prachanai. Oru request pogura vazhila tholaiyudhu, oru badhil thirumbi varura vazhila tholaiyudhu, oru thadava Ramya rendu thadava tap pannuranga. Aana ovvoru order-kum thani key iruku, ovvoru key-um oru thadava thaan save aagudhu. Moonu order, moonu can.',
    },
  },
]

export const tryIt = {
  title: 'Now it is your turn',
  shop: {
    en: 'Now the phones are yours. Today Ramya wants two cans, one after the other, and her orders have no numbers yet. Cut a call, or let Arul call at the same moment, and count the cans at five. Then let her use her own numbers. Can you still get a can too many? And what happens if each door gets only one can a day?',
    ta: 'Ippo phone ellam unnodadhu. Innaiku Ramya-ku rendu can venum, onnu pinnadi onna. Avanga order-ku innum number illa. Oru call-a cut pannu, illana Arul-a adhe nerathula call panna vei, anju manikku can-a ennu. Apram avangala number solla vei. Innum oru can adhigama vara vekka mudiyuma? Oru door-ku oru naal-ku oru can thaan na, enna aagum?',
  },
  computer: {
    en: 'Now the network is yours. Today Ramya wants two cans, one after the other, and the app sends no key yet. Lose an answer, or let her tap twice, and count the cans at five. Then let the app send a key. Can you still get a can too many? And what happens if the database takes only one row for each door and day?',
    ta: 'Ippo network unnodadhu. Innaiku Ramya-ku rendu can venum, onnu pinnadi onna. App innum key anuppala. Oru badhila tholaichudu, illana avangala rendu thadava tap panna vei, anju manikku can-a ennu. Apram app-a key anuppa vei. Innum oru can adhigama vara vekka mudiyuma? Oru door-ku oru naal-ku oru row thaan database yethukum na, enna aagum?',
  },
}

export const recap = {
  line: {
    en: 'When no answer comes, you must try again. Give each wish its own number, and say the same number again. Then the work is done only once, and you still get your answer.',
    ta: 'Badhil varala na, marubadi try pannanum. Ovvoru vishayathukum oru number kuduthu, marubadiyum adhe number-a sollu. Appo velai oru thadava thaan nadakum, unaku badhil-um kidaikum.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'Something must not happen twice: an order, a payment, a ticket, a message to a customer. An answer can always get lost, so each of these can be sent again.',
        ta: 'Edhavadhu rendu thadava nadakka koodadhu na: order, payment, ticket, customer-ku pogura message. Badhil eppo venalum tholaiyalam, so idhu ellame marubadi vara vaaipu iruku.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'The request only reads. Or it sets a value or deletes something, and nobody else changes that in between. Then it is already safe to repeat. Or a second time does no harm, such as one more view of a video.',
        ta: 'Request padikudhu, avlo thaan na. Illana oru value-a vekkudhu, illa edhaiyo delete pannudhu, naduvula vera yaarum adha maatha maatanga na. Appo adhu munnadiye safe. Illana rendavadhu thadava nadandhaalum paravala na, oru video-ku innoru view maari.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'An app can try again without fear. A lost answer, a double tap or a nervous user makes no second order. And the second try gets the same answer as the first.',
        ta: 'App bayapadama marubadi try pannalam. Badhil tholanjaalum, rendu thadava tap pannaalum, pathatathula marubadi anuppinaalum, rendavadhu order varadhu. Rendavadhu thadavaikum adhe badhil kidaikum.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'The server must save every key with its answer, look for it each time, and delete old ones. If it stops in the middle, the key must not stay busy for ever. And if it calls another system, that one needs a key too. When to try again comes in the topic Timeouts and retries.',
        ta: 'Server ovvoru key-aiyum adhoda badhil-oda save pannanum, ovvoru thadavaiyum thedanum, pazhasa delete pannanum. Naduvula ninna, andha key eppovume busy nu irukka koodadhu. Innoru system-a adhu koopita, adhukum oru key venum. Eppo marubadi try pannanum nu Timeouts and retries topic la varum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'Stripe and Adyen take a header with the name Idempotency-Key. Amazon EC2 calls it a client token. Powertools for AWS Lambda can save the keys for you. In your own server, use a unique rule in PostgreSQL, or a key in Redis that runs out by itself.',
        ta: 'Stripe, Adyen rendum Idempotency-Key nu oru header vaangum. Amazon EC2 adha client token nu sollum. Powertools for AWS Lambda unakaga key-a save pannum. Un server la na, PostgreSQL la unique rule vei, illana Redis la thaanave kaalaavadhi aagura key vei.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'An app sends an order and gets no answer. What does it know?',
    options: ['The order was not saved', 'The order was saved', 'Nothing. Both are possible'],
    right: 2,
    why: { en: 'It is like step 2. The request or the answer was lost, and both look the same from outside.', ta: 'Step 2 maari thaan. Request tholanjirukalam, badhil tholanjirukalam. Veliya irundhu paatha rendum onnu maari thaan.' },
  },
  {
    q: 'Which one is safe to send twice, just as it is?',
    options: ['Set the number to 2', 'Add one more', 'Make a new order'],
    right: 0,
    why: { en: 'After the second time it is still 2, as in step 4. The other two change something each time.', ta: 'Rendavadhu thadavaikum adhu 2 thaan, step 4 maari. Matha rendum ovvoru thadavaiyum edhavadhu maathidum.' },
  },
  {
    q: 'The app tries again for the same order. Which key does it send?',
    options: ['A new one, to be safe', 'The same one as before', 'None, the first one is enough'],
    right: 1,
    why: { en: 'A new key looks like a new order, and two cans come, as in step 6. The key belongs to the wish, not to the try.', ta: 'Pudhu key na pudhu order maari theriyum, rendu can varum, step 6 maari. Key andha order-ku sondham, ovvoru try-kum illa.' },
  },
  {
    q: 'Two requests with the same key come at the same moment. What helps?',
    options: ['First look if the key is there, then save the order', 'Save the key first, and take each key only once', 'Send both to the same app'],
    right: 1,
    why: { en: 'If both only look first, both find nothing, as in step 7. With the unique rule, only one of them can save the key.', ta: 'Rendum mudhal-la paathaa, rendukum onnum kidaikadhu, step 7 maari. Unique rule irundha, onnu thaan andha key-a save panna mudiyum.' },
  },
  {
    q: 'An app may try again for three days. How long should the server keep the key?',
    options: ['One hour', 'One day', 'Longer than three days'],
    right: 2,
    why: { en: 'When the key is gone, the next try looks like a new order, as in step 8.', ta: 'Key poiduchu na, adutha try pudhu order maari theriyum, step 8 maari.' },
  },
]
