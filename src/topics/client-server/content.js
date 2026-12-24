// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    sim: { clients: 3, places: [], alone: true, every: 3.4 },
    title: 'Everyone works alone',
    shop: {
      en: 'This dosa shop has no kitchen. Every table gets a stove, and the customers cook for themselves. It takes a long time, and every dosa is different.',
      ta: 'Indha dosa kadai la kitchen-e illa. Ovvoru table laiyum oru aduppu, avangavanga dosa-va avangale suttukanum. Romba neram aagudhu, ovvoru dosa-vum ovvoru madhiri.',
    },
    computer: {
      en: 'Think of a cricket app where every phone works alone. Each phone must count all the runs by itself. It takes a long time, and every phone shows a different score.',
      ta: 'Oru cricket app-a yosichu paaru, adhula ovvoru phone-um thaniya vela seiyudhu. Ella run-aiyum adhuve ennanum. Romba neram aagudhu, ovvoru phone laiyum vera vera score.',
    },
  },
  {
    sim: { clients: 3, every: 3 },
    title: 'One kitchen for everyone',
    shop: {
      en: 'Now the shop has one kitchen. You only say what you want. A waiter takes your order there and brings the dosa back. It comes quickly, and every dosa is the same.',
      ta: 'Ippo kadai la oru kitchen iruku. Enna venum nu nee sonna podhum. Waiter un order-a anga eduthutu poi, dosa-va kondu varuvanga. Fast-a varudhu, ella dosa-vum ore madhiri.',
    },
    computer: {
      en: 'Now the phone only asks, and one strong computer answers. The one who asks is called the client. The one who answers is called the server. Every phone shows the same score.',
      ta: 'Ippo phone kekka mattum seiyum, oru strong-ana computer badhil sollum. Kekkuradhuku peru client. Badhil solradhuku peru server. Ella phone laiyum ore score.',
    },
  },
  {
    sim: { clients: 2, every: 6.5, first: 2.5 },
    title: 'The kitchen waits for you',
    shop: {
      en: 'The kitchen never sends a dosa that nobody ordered. When there is no order, the cook rests. First a customer asks, and only then the kitchen works.',
      ta: 'Yaarum order pannadha dosa-va kitchen anuppave anuppadhu. Order illana, samaikuravanga rest edupanga. Mudhalla customer kekkanum, apram thaan kitchen la vela nadakum.',
    },
    computer: {
      en: 'The server is always on, but it does not speak first. It waits. The client sends a question, called a request. The server sends back an answer, called a response.',
      ta: 'Server eppovum on-la irukum, aana adhuva mudhalla pesadhu. Wait pannum. Client oru kelvi anuppum, adhu peru request. Server badhil anuppum, adhu peru response.',
    },
  },
  {
    sim: { clients: 3, every: 3, kinds: ['family', 'student', 'parcel'] },
    title: 'Many kinds of customers',
    shop: {
      en: 'A family, a student and a parcel order all ask the same kitchen. The kitchen makes the same dosa for each of them. Only the way they eat it is different.',
      ta: 'Oru family, oru student, oru parcel order: ellarum ore kitchen kitta thaan kekkuranga. Kitchen ellarukum adhe dosa thaan seiyum. Saapidura vidham mattum thaan vera.',
    },
    computer: {
      en: 'A laptop, a phone and a TV can all be clients of the same server. The server sends the same answer to each of them. Only the way they show it is different.',
      ta: 'Laptop, phone, TV moonum ore server-oda client-a irukalam. Server ellathukum adhe badhil thaan anuppum. Kaaturadhu mattum thaan vera vera madhiri.',
    },
  },
  {
    sim: { clients: 3, every: 2.6, cheater: 1 },
    title: 'The kitchen checks every order',
    shop: {
      en: 'Table 2 changes the price on the order slip and writes ₹5. The kitchen does not trust the slip. It looks at its own price list and says no. The other tables get their dosa.',
      ta: 'Table 2 la order slip la irukura vilaiya maathi ₹5 nu ezhudhitanga. Kitchen andha slip-a nambadhu. Adhoda price list-a paathu, mudiyadhu nu sollidum. Matha table-ku dosa varum.',
    },
    computer: {
      en: 'Phone 2 has a changed app. It tells the server, “The score is 500.” People can change anything on their own phone. So the server keeps the real score, checks every request and says no.',
      ta: 'Phone 2 la app-a maathitanga. Adhu server kitta “Score 500” nu solludhu. Avanga phone la avanga enna venalum maathalam. So server unmaiyana score-a adhu kittaye vechu, ella request-aiyum check panni, mudiyadhu nu sollum.',
    },
  },
  {
    sim: { clients: 2, every: 1.4, places: ['kitchen', 'batter'], work: [0.4, 1.5] },
    title: 'The kitchen also asks someone',
    shop: {
      en: 'The kitchen has no batter today. So for each order it asks the batter shop next door. The customer asks the kitchen, and the kitchen asks the batter shop.',
      ta: 'Innaiku kitchen la maavu illa. So ovvoru order-kum pakkathula irukura maavu kadai kitta kekkudhu. Customer kitchen kitta kekkuranga, kitchen maavu kadai kitta kekkudhu.',
    },
    computer: {
      en: 'Our server asks another server at the stadium for the newest score. At that moment, our server is the client. So client and server are not two kinds of machines. They are two jobs.',
      ta: 'Namma server, stadium la irukura innoru server kitta pudhu score-a kekkudhu. Andha nerathula namma server thaan client. So client, server na rendu vidha machine illa. Rendu vela, avlo thaan.',
    },
  },
  {
    sim: { clients: 3, every: 1.6, events: [{ at: 4, leave: 1 }, { at: 12, come: 1 }, { at: 15, off: 0 }, { at: 23, on: 0 }], loop: 27 },
    title: 'Who can stop everything?',
    shop: {
      en: 'Table 2 goes home, and the other tables still get their dosa. Then Table 2 comes back. Later the kitchen closes for some time, and every table gets nothing.',
      ta: 'Table 2 la irundhavanga veetuku poitanga, aana matha table-ku dosa vandhute iruku. Apram avanga thirumba vandhutanga. Konja nerathula kitchen konja neram close aagudhu, appo endha table-kum onnum kidaikadhu.',
    },
    computer: {
      en: 'Phone 2 turns off, and the other phones still work. Then Phone 2 turns on again. Later the server stops for some time, and every phone gets no answer. That is why people watch their servers day and night.',
      ta: 'Phone 2 off aagudhu, aana matha phone ellam vela seiyudhu. Apram adhu marubadiyum on aagudhu. Konja nerathula server konja neram nikkudhu, appo endha phone-kum badhil varadhu. Adhanala thaan server-a raathiri pagal paathukuranga.',
    },
  },
  {
    sim: { clients: 5, every: 1.4, work: [0.4], travel: 0.8, real: false },
    title: 'You use this every day',
    shop: {
      en: 'It is Sunday morning, and all the tables are full. Nobody brings a stove or batter from home. They only ask, and one good kitchen does the work for all of them.',
      ta: 'Sunday kaalaila, ella table-um full. Yaarum veetla irundhu aduppo maavo kondu varala. Avanga kekka mattum seiyuranga, oru nalla kitchen ellarukum vela seiyudhu.',
    },
    computer: {
      en: 'You pay with UPI, book a train, check a score or watch a video. Each time your phone is the client. It only asks, and a server somewhere does the work.',
      ta: 'UPI la pay pannura, train book pannura, score paakura, video paakura. Ovvoru thadavaiyum un phone thaan client. Adhu kekka mattum seiyum, engayo irukura oru server vela seiyum.',
    },
  },
]

export const tryIt = {
  sim: { clients: 3, every: 1.4, work: [1.4] },
  title: 'Now it is your turn',
  shop: {
    en: 'Add tables, close the kitchen, or let every table cook for itself. Tap a table in the picture to send the people home, and tap it again to bring them back.',
    ta: 'Table add pannu, kitchen-a close pannu, illana ovvoru table-aiyum avangale samaika vidu. Picture la oru table-a tap panna avanga veetuku povanga, marubadiyum tap panna thirumba varuvanga.',
  },
  computer: {
    en: 'Add phones, turn the server off, or let every phone work alone. Tap a phone in the picture to turn it off, and tap it again to turn it on.',
    ta: 'Phone add pannu, server-a off pannu, illana ovvoru phone-aiyum thaniya vela seiya vidu. Picture la oru phone-a tap panna adhu off aagum, marubadiyum tap panna on aagum.',
  },
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  done: { shop: 'Dosas', computer: 'Answers' },
  waiting: 'Waiting',
  lost: 'Got nothing',
  refused: 'Refused',
  time: 'Time each',
  clients: { shop: 'Tables', computer: 'Phones' },
  on: { shop: 'Kitchen is open', computer: 'Server is on' },
  cheat: { shop: 'Table 1 changes the price', computer: 'Phone 1 sends a false score' },
  who: { shop: 'Who cooks?', computer: 'Who does the work?' },
  server: { shop: 'The kitchen', computer: 'The server' },
  alone: { shop: 'Each table', computer: 'Each phone' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  good: say(
    ['Every table asks, and one kitchen answers.', 'Ella table-um kekkudhu, ore kitchen badhil kudukudhu.'],
    ['Every phone asks, and one server answers.', 'Ella phone-um kekkudhu, ore server badhil solludhu.'], true),
  left: say(
    ['Somebody went home. The other tables still get their dosa.', 'Sila per veetuku poitanga. Matha table-ku innum dosa varudhu.'],
    ['At least one phone is off. The others still get their answers.', 'Oru phone-aavadhu off. Matha phone-ku innum badhil varudhu.'], true),
  empty: say(
    ['No customers. The kitchen has nothing to do. Tap a table to bring people back.', 'Customer yaarum illa. Kitchen-ku vela illa. Oru table-a tap panni avangala thirumba kootitu vaa.'],
    ['Every phone is off, so nobody asks. Tap a phone to turn it on.', 'Ella phone-um off, so yaarum kekkala. Oru phone-a tap panni on pannu.'], true),
  cheat: say(
    ['Table 1 writes its own price. The kitchen checks and says no.', 'Table 1 la avangale vilai ezhudhuranga. Kitchen check panni mudiyadhu nu solludhu.'],
    ['Phone 1 sends a false score. The server checks and says no.', 'Phone 1 thappana score anuppudhu. Server check panni mudiyadhu nu solludhu.'], true),
  crowd: say(
    ['Too many tables for one kitchen. A line forms, and everyone waits longer.', 'Oru kitchen-ku table romba adhigam. Line nikkudhu, ellarum adhiga neram wait pannuranga.'],
    ['Too many phones for one server. A line forms, and every answer takes longer.', 'Oru server-ku phone romba adhigam. Line serudhu, ella badhilum late aagudhu.']),
  off: say(
    ['The kitchen is closed. Every table asks, but gets nothing.', 'Kitchen close. Ella table-um kekkudhu, aana onnum kidaikadhu.'],
    ['The server is off. Every phone asks, but gets no answer.', 'Server off. Ella phone-um kekkudhu, aana badhil varadhu.']),
  alone: say(
    ['Every table cooks for itself. It does not need the kitchen, but each dosa takes long.', 'Ovvoru table laiyum avangale samaikuranga. Kitchen thevai illa, aana ovvoru dosa-kum romba neram aagudhu.'],
    ['Every phone works alone. It does not need the server, but each answer takes long.', 'Ovvoru phone-um thaniya vela seiyudhu. Server thevai illa, aana ovvoru badhilukum romba neram aagudhu.']),
}

export const recap = {
  line: {
    en: 'The client asks, and the server answers. One server can work for many clients, and it should always check what they send.',
    ta: 'Client kekkum, server badhil sollum. Ore server niraya client-ku vela seiyalam, avanga anuppuradha eppovum check pannanum.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'Many people need the same data, or someone must check and keep the real copy in one place.',
        ta: 'Niraya perukku ore data venum na, illana unmaiyana copy-a ore edathula vechu check pannanum na.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'One person uses it on one device, and nothing is shared. A calculator or a torch app can work alone.',
        ta: 'Oruthar oru device la mattum use pannuranga, edhaiyum share panna vendam na. Calculator, torch app ellam thaniya vela seiyum.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'Everyone sees the same data. You can use a simple phone, because the server does the hard work. You can correct things in one place.',
        ta: 'Ellarum ore data-va paapanga. Kashtamana vela server seiyuradhala, simple phone-e podhum. Edhaiyum ore edathula sari pannalam.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'Without the internet, the client cannot ask. If the server stops, everyone is stuck. A big crowd needs a stronger server or more servers.',
        ta: 'Internet illana client kekka mudiyadhu. Server ninna ellarum maattipanga. Periya koottam na, innum strong-ana server illana niraya server venum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'Clients: browsers such as Chrome, and apps on Android and iPhone. Servers: Node.js, ASP.NET Core, Spring Boot and Django. Between them: NGINX.',
        ta: 'Client-ku: Chrome madhiri browser, Android, iPhone app. Server-ku: Node.js, ASP.NET Core, Spring Boot, Django. Rendukum naduvula: NGINX.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'You open an app and it shows your bank balance. Who is the client?',
    options: ['The bank’s computer', 'Your phone', 'The person at the bank'],
    right: 1,
    why: { en: 'Your phone asks for the balance. The one who asks is the client.', ta: 'Un phone thaan balance-a kekkudhu. Kekkuradhu thaan client.' },
  },
  {
    q: 'Who starts the talk?',
    options: ['The client', 'The server'],
    right: 0,
    why: { en: 'The server waits. It answers only after somebody asks, like the kitchen in step 3.', ta: 'Server wait pannum. Yaaravadhu ketta apram thaan badhil sollum, step 3 la paatha kitchen madhiri.' },
  },
  {
    q: 'A phone sends, “I paid the bill.” What should the server do?',
    options: ['Believe it and say thank you', 'Check its own records first'],
    right: 1,
    why: { en: 'People can change anything on their own phone. The real data is on the server.', ta: 'Avanga phone la avanga enna venalum maathalam. Unmaiyana data server kitta thaan iruku.' },
  },
  {
    q: 'A shopping server asks a payment server, “Did the money come?” What is the shopping server at that moment?',
    options: ['A client', 'Always only a server'],
    right: 0,
    why: { en: 'It is asking now, so it is the client now. Client and server are jobs.', ta: 'Ippo adhu kekkudhu, so ippo adhu thaan client. Client, server rendum vela thaan.' },
  },
]
