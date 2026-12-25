// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

// The Ooty bus leaves at 7 at first. Step 1 and 2 change it to 6, and step 6 changes it to 5. After that it stays at 5.
const busesAt = (time) => [{ no: 1, to: 'Ooty', leaves: time }, { no: 2, to: 'Madurai', leaves: '9:00' }]
const BUSES = busesAt('5:00')
const NINE = ['Asha', 'Bala', 'Chitra', 'Dinesh', 'Esha', 'Farook', 'Gita', 'Hari', 'Indu']
const TO = [1, 1, 2, 1, 1, 2, 2, 2, 1] // every family keeps its bus in the whole topic
const LUNCH = [2, 4, 1, 3, 2, 5, 1, 2, 3]
const nine = NINE.map((name, i) => ({ name, to: BUSES[TO[i] - 1].to, leaves: BUSES[TO[i] - 1].leaves, lunch: LUNCH[i] }))

export const steps = [
  {
    sim: {
      store: 'list', first: 3.6, change: { at: 0.6, to: 'Ooty', time: '6:00', fix: [1] }, buses: busesAt('7:00'),
      trips: [{ no: 1, name: 'Asha', to: 'Ooty', leaves: '7:00' }, { no: 2, name: 'Bala', to: 'Ooty', leaves: '7:00' }, { no: 3, name: 'Chitra', to: 'Madurai', leaves: '9:00' }, { no: 4, name: 'Dinesh', to: 'Ooty', leaves: '7:00' }],
      people: ['Asha', 'Bala', 'Chitra', 'Dinesh'].map((name) => ({ name, script: [{ do: 'MINE' }] })),
    },
    title: 'The same time, written again and again',
    shop: {
      en: 'Kavi runs a travel shop and writes every trip in one long list. The bus time is written again on each line. Now the Ooty bus will leave at 6, not at 7. Kavi corrects one line and forgets two. Bala and Dinesh are told the old time, and that is too late.',
      ta: 'Kavi oru travel kadai nadathuranga. Ella trip-aiyum ore oru periya list la ezhudhuranga, ovvoru line laiyum bus time-a marubadiyum ezhudhuranga. Ippo Ooty bus 7 manikku illa, 6 manikke kelambum. Kavi oru line-a maathitu, rendu line-a marandhutanga. Bala-kum Dinesh-kum pazhaya time solluranga, andha nerathuku pona bus poi irukum.',
    },
    computer: {
      en: 'An app saves every trip in one list, and the bus time is saved again with each trip. The time changes, but only one copy is corrected. Now the app shows two different times for the same bus.',
      ta: 'Oru app ella trip-aiyum ore list la save pannudhu, bus time-aiyum ovvoru trip-odavum marubadiyum save pannudhu. Time maaruchu, aana oru copy mattum thaan maathinanga. Ippo ore bus-ku app rendu vera vera time kaatudhu.',
    },
  },
  {
    sim: {
      store: 'tables', first: 3.6, change: { at: 0.6, to: 'Ooty', time: '6:00' }, buses: busesAt('7:00'), columns: ['bus'],
      trips: [{ no: 1, name: 'Asha', bus: 1 }, { no: 2, name: 'Bala', bus: 1 }, { no: 3, name: 'Chitra', bus: 2 }, { no: 4, name: 'Dinesh', bus: 1 }],
      people: ['Asha', 'Bala', 'Chitra', 'Dinesh'].map((name) => ({ name, script: [{ do: 'MINE' }] })),
    },
    title: 'Write it once, and link it',
    shop: {
      en: 'Now there are two lists. One has each bus only once, with its number and its time. The other has the trips, and writes only the bus number. Kavi corrects one line. For each family, Kavi finds the trip, looks up its bus in the other list, and tells the right time.',
      ta: 'Ippo rendu list iruku. Onnula ovvoru bus-um ore oru thadava thaan irukum, adhoda number-um time-um. Innonnula trip ellam irukum, anga bus number mattum thaan. Kavi oru line-a maathina podhum. Yaar kettalum, Kavi avanga trip-a paathu, andha bus-a innonnu list la paathu, correct-ana time solluranga.',
    },
    computer: {
      en: 'Each list is a table, with rows and columns. The bus number links the two tables, and is called a key. An app keeps its data in a database. One with linked tables is called a relational database. We talk to it in a language called SQL, so people also say “SQL database”.',
      ta: 'Ovvoru list-um oru table, adhula rows, columns irukum. Bus number rendu table-aiyum serkudhu, adhuku peru key. App thannoda data-va vekkura edam thaan database. Ippadi link aana table irundha, adhu relational database. Adhu kitta SQL nu oru language la pesuvom, so “SQL database” nu solluvanga.',
    },
  },
  {
    sim: {
      store: 'tables', cell: 0.26, first: 0.4, buses: busesAt('6:00'), columns: ['bus', 'seats', 'lunch'],
      trips: [{ no: 1, name: 'Asha', bus: 1, seats: 2, lunch: 2 }, { no: 2, name: 'Bala', bus: 1, seats: 4, lunch: 0 }, { no: 3, name: 'Chitra', bus: 2, seats: 1, lunch: 1 }, { no: 4, name: 'Dinesh', bus: 1, seats: 3, lunch: 3 }, { no: 5, name: 'Hari', bus: 2, seats: 2, lunch: 2 }],
      people: [{ name: 'Cook', script: [{ do: 'LUNCHES' }] }, { name: 'Driver', script: [{ do: 'SEATS', to: 'Ooty' }] }, { name: 'Guide', script: [{ do: 'WHO', to: 'Madurai' }] }],
    },
    title: 'Ask anything you like',
    shop: {
      en: 'Every line has the same boxes. So the lists can answer questions that nobody planned. The cook asks, “How many lunches?” Kavi runs down one column. The driver asks how many seats are taken on the Ooty bus. The guide asks who goes to Madurai.',
      ta: 'Ella line laiyum adhe box thaan iruku. So yaarum yosikadha kelvi-kum list la badhil kidaikum. Cook “Ethana lunch?” nu kekkuranga, Kavi ore column-a mela irundhu keezha varaikum paakuranga. Ooty bus la ethana seat pochu nu driver kekkuranga. Madurai-ku yaaru poranga nu guide kekkuranga.',
    },
    computer: {
      en: 'SQL is short for Structured Query Language. A query is a question. You say what you want to know, and the database finds the rows. It can also join two tables to make one answer.',
      ta: 'SQL na Structured Query Language. Query na kelvi. Unaku enna theriyanum nu nee sonna podhum, andha rows-a database-e kandupidikum. Rendu table-a sethu oru badhil kooda kudukum, adhuku peru join.',
    },
  },
  {
    sim: {
      store: 'tables', loop: 27, columns: ['bus', 'lunch'],
      trips: [{ no: 1, name: 'Asha', bus: 1, lunch: 2 }, { no: 2, name: 'Bala', bus: 1, lunch: 0 }, { no: 3, name: 'Chitra', bus: 2, lunch: 1 }],
      people: [
        { name: 'Dinesh', first: 0.3, script: [{ do: 'NEW', once: true, parts: { bus: 1, lunch: 3 } }] },
        { name: 'Esha', first: 1.6, script: [{ do: 'NEW', once: true, parts: { bus: 1, lunch: 2, boat: 'Yes' } }] },
        { name: 'Farook', first: 2.8, script: [{ do: 'NEW', once: true, parts: { bus: 2, lunch: 5 } }] },
        { name: 'Gita', first: 11.5, script: [{ do: 'NEW', once: true, parts: { bus: 2, lunch: 1, pass: 'Yes' } }] },
      ],
    },
    title: 'A new kind of trip does not fit',
    shop: {
      en: 'Esha wants a boat ride. The list has no box for that. So Esha must wait until Kavi draws a new column on every page, and Farook waits behind. For all the others, the new box stays empty. Soon Gita wants a temple pass, and it starts again.',
      ta: 'Esha-ku boat ride venum. List la adhuku box-e illa. So Kavi ella page laiyum pudhu column podura varaikum Esha wait pannanum, pinnadi Farook-um wait pannuranga. Mathavanga line la andha pudhu box kaaliya thaan irukum. Konja nerathula Gita temple pass kekkuranga, marubadiyum adhe kadhai.',
    },
    computer: {
      en: 'A table has fixed columns. This plan is called the schema. A thing that has no column cannot be saved, until somebody changes the table. That is good when all rows are alike. It is hard work when every row is different.',
      ta: 'Table la columns munnadiye mudivu pannirukum. Andha plan-ku peru schema. Column illadha onna save panna mudiyadhu, yaaravadhu table-a maathanum. Ella row-um ore maari na idhu nalladhu. Ovvoru row-um vera vera na romba vela.',
    },
  },
  {
    sim: {
      store: 'envelopes',
      envelopes: [{ name: 'Asha', to: 'Ooty', lunch: 2 }, { name: 'Bala', to: 'Ooty', guide: 'Tamil' }, { name: 'Chitra' }, { name: 'Dinesh', to: 'Ooty', lunch: 3, wheelchair: 1 }, { name: 'Esha' }, { name: 'Farook' }],
      people: [
        { name: 'Chitra', first: 0.3, script: [{ do: 'NEW', i: 2, once: true, parts: { to: 'Madurai', pass: 'Yes' } }, { do: 'PLAN', i: 2 }] },
        { name: 'Esha', first: 1.4, script: [{ do: 'NEW', i: 4, once: true, parts: { to: 'Ooty', lunch: 2, boat: 'Yes' } }, { do: 'PLAN', i: 4 }] },
        { name: 'Farook', first: 2.5, script: [{ do: 'NEW', i: 5, once: true, parts: { to: 'Madurai', cake: 'Yes' } }, { do: 'PLAN', i: 5 }] },
      ],
    },
    title: 'One envelope for each family',
    shop: {
      en: 'Kavi tries another way. Each family gets one envelope, and everything about the trip goes inside: the bus, the lunches, a boat ride, even a birthday cake. Nobody has to draw a column. When a family comes to ask, one envelope has the whole answer.',
      ta: 'Kavi innoru vazhi try pannuranga. Ovvoru family-kum oru envelope. Trip pathi ellame adhukulla pogum: bus, lunch, boat ride, birthday cake kooda. Column edhuvum poda vendam. Family vandhu kettaa, andha oru envelope laye mulu badhil-um irukum.',
    },
    computer: {
      en: 'Such an envelope is called a document. Each document can have different things in it. Databases that are not built on linked tables are called NoSQL. Many people read it as “not only SQL”.',
      ta: 'Indha maari envelope-ku peru document. Ovvoru document laiyum vera vera vishayam irukalam. Link aana table-a nambi irukadha database ellathukum NoSQL nu peru. “Not only SQL” nu neraya per padipanga.',
    },
  },
  {
    sim: {
      store: 'envelopes', first: 4.6, change: { at: 0.6, to: 'Ooty', time: '5:00', fix: [0, 1] }, real: [{ to: 'Ooty', leaves: '6:00' }, { to: 'Madurai', leaves: '9:00' }],
      envelopes: [{ name: 'Asha', to: 'Ooty', leaves: '6:00', lunch: 2 }, { name: 'Bala', to: 'Ooty', leaves: '6:00', guide: 'Tamil' }, { name: 'Chitra', to: 'Madurai', leaves: '9:00', pass: 'Yes' }, { name: 'Dinesh', to: 'Ooty', leaves: '6:00', lunch: 3 }],
      people: ['Asha', 'Bala', 'Chitra', 'Dinesh'].map((name, i) => ({ name, script: [{ do: 'MINE', i }] })),
    },
    title: 'The copies are back',
    shop: {
      en: 'But the envelopes have a price. The time of the Ooty bus is now inside many envelopes, and it changes to 5. Kavi corrects two envelopes and forgets one. So Dinesh is told the old time. With the two linked lists, one line was enough.',
      ta: 'Aana envelope-kum oru vilai iruku. Ooty bus time ippo neraya envelope kulla iruku, adhu 5 mani nu maarudhu. Kavi rendu envelope-a maathitu, onna marandhutanga. So Dinesh-ku pazhaya time solluranga. Link aana rendu list irundhapo, oru line maathinadhe podhum.',
    },
    computer: {
      en: 'NoSQL databases often keep copies of one thing in many documents. Reading is quick, because everything is together. But when it changes, the app must correct every copy. So you choose: one copy and links, or many copies and no links.',
      ta: 'NoSQL database la ore vishayathoda copy neraya document la irukum. Ellam onna irukuradhala padikuradhu fast. Aana adhu maarina, app ella copy-aiyum maathanum. So nee thaan mudivu pannanum: oru copy-um link-um, illana neraya copy, link illa.',
    },
  },
  {
    sim: { store: 'envelopes', loop: 27, moreDesks: 9, look: 0.9, crowd: { rate: 1.6 }, envelopes: nine, real: BUSES },
    title: 'The summer holidays begin',
    shop: {
      en: 'It is May, and a big crowd comes. One desk is too slow, and the line grows. So Kavi shares the envelopes out between three desks: A to C, D to F and G to I. Each envelope has everything inside, so each desk can work alone. The lines get short.',
      ta: 'May maasam, periya koottam varudhu. Oru desk podhala, line perusa aagudhu. So Kavi envelope-a moonu desk-ku pirichu kudukuranga: A to C, D to F, G to I. Ovvoru envelope kullaiyum ellame iruku, so ovvoru desk-um thaniya vela seiyum. Line ellam chinnadha aagudhu.',
    },
    computer: {
      en: 'Each document is complete, so the documents can be shared out between many servers. More people? Add a server. This is called sharding. Linked tables need each other, so they are harder to share out. That is one reason why many very big apps use NoSQL.',
      ta: 'Ovvoru document-um mulusa iruku, so adha neraya server-ku pirichu vekkalam. Innum adhigam per varangala? Oru server add pannu. Idhuku peru sharding. Link aana table onnuku onnu thevai, so adha pirikuradhu kashtam. Neraya periya app NoSQL use panna idhuvum oru karanam.',
    },
  },
  {
    sim: {
      store: 'both', cell: 0.3,
      payments: [{ no: 1, name: 'Asha', pays: 800 }, { no: 2, name: 'Bala', pays: 1600 }, { no: 3, name: 'Chitra', pays: 500 }, { no: 4, name: 'Dinesh', pays: 1200 }],
      envelopes: [{ name: 'Asha', to: 'Ooty', lunch: 2 }, { name: 'Bala', to: 'Ooty', boat: 'Yes' }, { name: 'Chitra', to: 'Madurai', pass: 'Yes' }, { name: 'Dinesh', to: 'Ooty', cake: 'Yes' }],
      people: [{ name: 'Bala', script: [{ do: 'PLAN', i: 1 }] }, { name: 'Cashier', script: [{ do: 'MONEY' }] }, { name: 'Chitra', script: [{ do: 'PLAN', i: 2 }] }],
    },
    title: 'You use this every day',
    shop: {
      en: 'In the end Kavi uses both. The money is in a list, because every line is alike and the total must be exact. The trip plans are in envelopes, because each one is different. Each question goes to the place that fits.',
      ta: 'Kadaisiya Kavi rendaiyum use pannuranga. Kaasu kanakku list la iruku, yaen na ella line-um ore maari, total-um correct-a irukanum. Trip plan ellam envelope la iruku, yaen na ovvonnum vera maari. Ovvoru kelvi-um adhuku porundhura edathuku pogudhu.',
    },
    computer: {
      en: 'Many apps do the same. You buy something in a big online sale. The payment is often saved in an SQL database. The product page can come from a NoSQL database, because a phone and a saree need different details.',
      ta: 'Neraya app-um idhe thaan seiyudhu. Periya online sale la nee edho vaangura. Payment mukkalvaasi SQL database la save aagum. Product page NoSQL database la irundhu varalam, yaen na oru phone-kum oru saree-kum vera vera details venum.',
    },
  },
]

export const tryIt = {
  sim: {
    store: 'tables', trying: true, crowd: { rate: 0.4, patience: 9 }, buses: BUSES, columns: ['bus', 'lunch'], cell: 0.1,
    trips: NINE.map((name, i) => ({ no: i + 1, name, bus: TO[i], lunch: LUNCH[i] })), envelopes: nine,
  },
  title: 'Now it is your turn',
  shop: {
    en: 'Choose lists or envelopes, and choose what the families ask. Then bring a bigger crowd, or a trip with something new. Find out which way fits which work.',
    ta: 'List-a envelope-a nu nee mudivu pannu, families enna kekkanum nu mudivu pannu. Apram koottatha kootu, illana pudhusa edhavadhu irukura trip-a kondu vaa. Edhuku edhu porundhum nu paaru.',
  },
  computer: {
    en: 'Choose SQL or NoSQL, and choose what the people ask. Then send more requests, or save something new. Find out which one fits which work.',
    ta: 'SQL-a NoSQL-a nu nee mudivu pannu, enna kekkanum nu mudivu pannu. Apram neraya request anuppu, illana pudhusa edhavadhu save pannu. Edhuku edhu porundhum nu paaru.',
  },
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  right: 'Right time',
  wrong: 'Old time',
  fixed: { shop: 'Corrected', computer: 'Corrected' },
  answered: 'Answered',
  saved: 'Saved',
  refused: { shop: 'Told no', computer: 'Refused' },
  empty: { shop: 'Empty boxes', computer: 'Empty places' },
  waiting: 'Waiting',
  left: { shop: 'Gave up', computer: 'Failed' },
  looks: 'Places to look',
  time: 'Time each',
  keep: { shop: 'How are the trips kept?', computer: 'Which database?' },
  stores: { tables: { shop: 'Linked lists', computer: 'SQL (tables)' }, envelopes: { shop: 'Envelopes', computer: 'NoSQL (documents)' } },
  ask: { shop: 'What do the families ask?', computer: 'What do the people ask?' },
  questions: { MINE: 'My whole trip', LUNCHES: 'All lunches in total' },
  crowd: { shop: 'Crowd', computer: 'Requests' },
  perSecond: 'each second',
  desks: { shop: 'Desks for the envelopes', computer: 'Servers for the documents' },
  bring: { shop: 'Bring a trip with', computer: 'Save a trip with' },
  extras: { boat: 'a boat ride', cake: 'a birthday cake', pass: 'a temple pass' },
  noMore: { shop: 'All new things are here', computer: 'All new things are saved' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  listsMine: say(
    ['Each family needs a look at two lists, the trip and then its bus. The desk manages it.', 'Ovvoru family-kum rendu list-a paakanum, mudhalla trip, apram andha bus. Desk adha samaalikudhu.'],
    ['Each answer needs two tables, the trip and then its bus. The database manages it.', 'Ovvoru badhil-kum rendu table-a paakanum, mudhalla trip, apram andha bus. Database adha samaalikudhu.'], true),
  listsCount: say(
    ['One run down the lunch column, and the total is ready. Lists are good at this.', 'Lunch column-a oru thadava keezha varaikum paatha, total ready. Idhula list super.'],
    ['One run down the lunch column, and the total is ready. SQL is good at this.', 'Lunch column-a oru thadava keezha varaikum paatha, total ready. Idhula SQL super.'], true),
  oneEnvelope: say(
    ['Each family needs only one envelope, and everything is inside.', 'Ovvoru family-kum ore oru envelope podhum, ellame adhukulla iruku.'],
    ['Each answer needs only one document, and everything is inside.', 'Ovvoru badhil-kum ore oru document podhum, ellame adhukulla iruku.'], true),
  openAll: say(
    ['For one total, all nine envelopes must be opened, again and again. Try the linked lists for this question.', 'Oru total-ku onbadhu envelope-aiyum thirumba thirumba open pannanum. Indha kelvi-ku link aana list-a try pannu.'],
    ['For one total, all nine documents must be read, again and again. Try SQL for this question.', 'Oru total-ku onbadhu document-aiyum thirumba thirumba padikanum. Indha kelvi-ku SQL try pannu.']),
  listsFull: say(
    ['Too many families for one desk with two lists. Make the crowd smaller, or try envelopes and more desks.', 'Rendu list irukura oru desk-ku indha koottam romba adhigam. Koottatha kammi pannu, illana envelope-um neraya desk-um try pannu.'],
    ['Too many requests for one database with two tables. Send fewer, or try NoSQL and more servers.', 'Rendu table irukura oru database-ku indha request romba adhigam. Kammiya anuppu, illana NoSQL-um neraya server-um try pannu.']),
  listsFullCount: say(
    ['So many families ask for the total that one desk cannot keep up. Make the crowd smaller.', 'Total kekkura family romba adhigam, oru desk-aala samaalika mudiyala. Koottatha kammi pannu.'],
    ['So many requests ask for the total that one database cannot keep up. Send fewer.', 'Total kekkura request romba adhigam, oru database-aala samaalika mudiyala. Kammiya anuppu.']),
  oneDesk: say(
    ['Too many families for one desk. Use three desks, because the envelopes can be shared out.', 'Oru desk-ku indha koottam romba adhigam. Moonu desk podu, envelope-a pirichu vekkalam.'],
    ['Too many requests for one server. Use three servers, because the documents can be shared out.', 'Oru server-ku indha request romba adhigam. Moonu server podu, document-a pirichu vekkalam.']),
  line: say(
    ['There is a line now, but the work is quick enough for this crowd.', 'Ippo line iruku, aana indha koottathuku vela podhumana alavuku fast-a nadakudhu.'],
    ['Some requests are waiting now, but the work is quick enough for them.', 'Ippo sila request wait pannudhu, aana adhuku vela podhumana alavuku fast-a nadakudhu.'], true),
  late: say(
    ['Some families waited too long and gave up.', 'Sila family romba neram wait panni, kaduppu aagi kelambitanga.'],
    ['Some requests waited too long and failed.', 'Sila request romba neram wait panni, fail aayiduchu.']),
  drawing: say(
    ['The list has no column for this new thing. Everybody waits until the column is drawn.', 'Indha pudhu vishayathuku list la column illa. Column podura varaikum ellarum wait pannanum.'],
    ['The table has no column for this new thing. This request and the ones behind it wait until the table is changed.', 'Indha pudhu vishayathuku table la column illa. Table-a maathura varaikum indha request-um pinnadi irukuradhum wait pannum.']),
  drawn: say(
    ['Now the list has a new column. Only one family uses it, and for the others it is empty.', 'Ippo list la pudhu column iruku. Oru family-ku mattum thaan adhu thevai, mathavangaluku kaali.'],
    ['Now the table has a new column. Only one row uses it, and in the others it is empty.', 'Ippo table la pudhu column iruku. Oru row-ku mattum thaan adhu thevai, mathadhula kaali.'], true),
  putIn: say(
    ['The new thing went straight into the envelope. No column was needed.', 'Pudhu vishayam nera envelope kulla poiduchu. Column edhuvum thevai padala.'],
    ['The new thing went straight into the document. No column was needed.', 'Pudhu vishayam nera document kulla poiduchu. Column edhuvum thevai padala.'], true),
}

export const recap = {
  line: {
    en: 'SQL keeps things in linked tables, so each fact is written once and you can ask anything. NoSQL keeps things together in other shapes, so they can be different and are easy to share out.',
    ta: 'SQL ellathaiyum link aana table la vekkum: ovvoru vishayam-um oru thadava thaan, edha venalum kekkalam. NoSQL onna sethu vera shape la vekkum: ovvonnum vera maari irukalam, pirikuradhum easy.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'Choose SQL when rows are alike, linked and must be exact, such as money, seats and marks. Choose NoSQL when each thing is different, you always fetch it in the same way, or one server is not enough.',
        ta: 'Kaasu, seat, mark maari ella row-um ore maari irundhu, correct-a irukanum na SQL. Ovvonnum vera maari irundha, eppavum ore vidhama edutha, illana oru server podhala na NoSQL.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'Your app is small. Then you do not need both. One SQL database is a good start for most apps, and it can take you very far.',
        ta: 'Un app chinnadhu na rendum thevai illa. Mukkalvaasi app-ku oru SQL database la aarambikuradhu nalladhu, adhuve romba dhooram varaikum podhum.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'With SQL, one correction is enough, wrong rows are refused, and new questions are easy. With NoSQL, new kinds of things fit at once, one look gives everything, and you can add servers.',
        ta: 'SQL la oru idathula maathina podhum, thappana row-a yethukadhu, pudhu kelvi kekkuradhu easy. NoSQL la pudhu vishayam udane porundhum, ore paarvai la ellam kidaikum, server add pannikalam.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'SQL needs a plan of the columns first, and is harder to share out between servers. With many NoSQL databases, the app must correct the copies itself, and questions you did not plan are slow.',
        ta: 'SQL-ku mudhalla column plan pannanum, neraya server-ku pirikuradhum kashtam. Neraya NoSQL la copy ellathaiyum app-e maathanum, plan pannadha kelvi ellam slow-a irukum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'SQL: PostgreSQL, MySQL and SQL Server. NoSQL: MongoDB for documents, Redis for keys, Cassandra for long rows and Neo4j for links.',
        ta: 'SQL na PostgreSQL, MySQL, SQL Server. NoSQL la document-ku MongoDB, key-ku Redis, neelamana row-ku Cassandra, link-ku Neo4j.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'The phone number of a hotel changes. In linked tables, how many rows do you correct?',
    options: ['One for each trip to that hotel', 'Only one', 'Every row in the database'],
    right: 1,
    why: { en: 'The hotel is written once, and the trips only link to it. It is like the bus time in step 2.', ta: 'Hotel oru thadava thaan ezhudhirukum, trip ellam adhuku link mattum thaan. Step 2 la paatha bus time maari.' },
  },
  {
    q: 'A shop app sells phones, sarees and rice. Each one needs very different details. What fits the product pages well?',
    options: ['One document for each product', 'One table with a column for every detail'],
    right: 0,
    why: { en: 'A document can hold just what one product needs. In one big table, most boxes would be empty.', ta: 'Andha product-ku enna venumo adha mattum document la vekkalam. Ore periya table na, mukkalvaasi box kaaliya irukum.' },
  },
  {
    q: 'An app must never sell the same seat twice. Which is the usual choice for the seats?',
    options: ['Copies of the seat list in many documents', 'A paper list', 'An SQL database'],
    right: 2,
    why: { en: 'There is one row for the seat, and SQL databases are made to change such rows together and exactly.', ta: 'Andha seat-ku ore oru row thaan. Andha maari row-a onna, correct-a maathuradhuku thaan SQL database.' },
  },
  {
    q: 'You keep one document for each family. Which question is slow, if you did not plan for it?',
    options: ['How many lunches do all families need?', 'What is in the trip of Asha?'],
    right: 0,
    why: { en: 'For the total, every document must be read. For one family, one document is enough.', ta: 'Total venum na ella document-aiyum padikanum. Oru family-ku oru document podhum.' },
  },
]
