// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.
const give = (from, to, n) => ({ do: 'GIVE', from, to, n })

// Two people come together. Both need the first family's number, or each needs other numbers.
const TWOS = [
  give('Ravi', 'Meena', 3), give('Ravi', 'Devi', 2), give('Kumar', 'Latha', 3), give('Kumar', 'Mani', 2),
  give('Meena', 'Ravi', 3), give('Meena', 'Kumar', 2), give('Latha', 'Kumar', 1), give('Latha', 'Devi', 2),
]
const MIXED = [
  give('Ravi', 'Meena', 3), give('Ravi', 'Devi', 2), give('Latha', 'Mani', 4), give('Devi', 'Kumar', 2),
  give('Meena', 'Ravi', 3), give('Devi', 'Ravi', 2), give('Mani', 'Latha', 4), give('Kumar', 'Devi', 2),
]
// Each family gives to two others, one shortly after the other. After a round all have what they had before.
const PEOPLE = ['Ravi', 'Meena', 'Devi', 'Kumar', 'Latha', 'Mani']
const RING = [0, 3, 1, 4, 2, 5].flatMap((i) => {
  const two = [give(PEOPLE[i], PEOPLE[(i + 1) % 6], 3), give(PEOPLE[i], PEOPLE[(i + 2) % 6], 2)]
  return i ? two : two.reverse()
})
const CROWD = [
  give('Ravi', 'Meena', 3), give('Devi', 'Kumar', 2), give('Latha', 'Mani', 4), give('Latha', 'Kumar', 1), give('Meena', 'Ravi', 3),
  give('Kumar', 'Devi', 2), give('Mani', 'Latha', 4), give('Kumar', 'Latha', 1),
]

export const steps = [
  {
    sim: {},
    title: 'One gift, two numbers',
    shop: {
      en: 'Selvi’s shop keeps the savings of six families. A book says how many coins each family has. Someone comes and gives coins to another family. So Selvi changes two numbers: one goes down, and the other goes up. All together there are still 60 coins.',
      ta: 'Selvi kadai la aaru kudumbathoda semippu iruku. Yaaruku evlo coin nu oru book la ezhudhi vechurukanga. Oruthar vandhu, innoru kudumbathuku coin kudukuranga. So Selvi rendu number-a maathuranga: onnu kuraiyum, innonnu koodum. Motham innum 60 coin thaan.',
    },
    computer: {
      en: 'An app keeps the money of six people in a database. When one sends money to another, two rows must change: one goes down, and the other goes up. All together there is still ₹600.',
      ta: 'Oru app aaru peroda panatha database la vechiruku. Oruthar innorutharuku panam anuppina, rendu row maaranum: onnu kuraiyum, innonnu koodum. Motham innum ₹600 thaan.',
    },
  },
  {
    sim: { cut: { when: 'half', every: 3 }, last: 9 },
    title: 'The lights go out in the middle',
    shop: {
      en: 'Selvi takes the coins from one family in the book. Just then the lights go out. In the dark, Selvi forgets who should get them. The other family never gets the coins. They are lost from the book.',
      ta: 'Selvi book la oru kudumbathoda coin-a kuraikuranga. Correct-a andha nerathula light poiduchu. Iruttula, yaaruku kudukanum nu Selvi marandhudranga. Innoru kudumbathuku coin varave illa. Book la andha coin kaanama poiduchu.',
    },
    computer: {
      en: 'The app takes the money from one row. Just then the server stops, before the second row is changed. After the restart, nobody knows that something is missing. The money is lost.',
      ta: 'App oru row la irundhu panatha kuraikudhu. Rendavadhu row maarradhuku munnadi server ninnududhu. Thirumba start aana apram, edho kuraiyudhu nu yaarukum theriyadhu. Panam kaanama poiduchu.',
    },
  },
  {
    sim: { slips: true, rate: 0.19, cut: { when: 'slip', every: 3 } },
    title: 'Both changes on one slip',
    shop: {
      en: 'Now Selvi writes both changes on a slip first, and then stamps it. Only a slip with a stamp goes into the book. If the lights go out before the stamp, the slip is torn up. The book is as before, and Selvi writes a new slip.',
      ta: 'Ippo Selvi rendu maatrathaiyum mudhalla oru slip la ezhudhi, apram stamp poduranga. Stamp irukura slip mattum thaan book-ku pogum. Stamp-ku munnadi light pona, andha slip-a kizhichuduvanga. Book munnadi irundha maariye irukum, Selvi pudhu slip ezhudhuvanga.',
    },
    computer: {
      en: 'Now both changes are one group, called a transaction. Its last step is the commit, and only then the changes count. If the server stops before that, everything is undone. This is a rollback. Then the app tries again. All or nothing: such a transaction is called atomic.',
      ta: 'Ippo rendu change-um ore group, adhuku peru transaction. Kadaisi step commit, adhuku apram thaan change ellam kanakku. Adhuku munnadi server ninna, ellame pazhaya nilamaiku poidum. Idhu rollback. Apram app marubadi try pannum. Ellam nadakum, illana onnume nadakadhu: idha atomic nu solluvom.',
    },
  },
  {
    sim: { slips: true, rule: 'zero', rate: 0.2, asks: [give('Ravi', 'Meena', 3), give('Devi', 'Kumar', 14), give('Meena', 'Ravi', 3), give('Latha', 'Mani', 4), give('Devi', 'Meena', 14), give('Mani', 'Latha', 4)] },
    title: 'The slip must follow the rule',
    shop: {
      en: 'A rule hangs on the wall: no family may go below zero. Devi has 10 coins and wants to give 14. Before the stamp, Selvi looks at the rule and tears the slip up. The book stays right, and Devi goes home with nothing done.',
      ta: 'Suvathula oru rule iruku: endha kudumbamum zero-ku keezha poga koodadhu. Devi kitta 10 coin thaan iruku, aana 14 kudukanum nu kekkuranga. Stamp podradhuku munnadi Selvi rule-a paathu, slip-a kizhichuduranga. Book correct-ave iruku, Devi verum kaiyoda kelambuvanga.',
    },
    computer: {
      en: 'The database knows a rule: no account may go below zero. A transaction that breaks the rule fails, and it is rolled back. So the data is correct before each transaction, and correct after it. This is called consistency.',
      ta: 'Database-ku oru rule theriyum: endha account-um zero-ku keezha poga koodadhu. Rule-a meerura transaction fail aagum, rollback aagidum. So ovvoru transaction-ku munnadiyum data correct, apramum correct. Idhuku peru consistency.',
    },
  },
  {
    sim: { slips: true, workers: 2, asks: TWOS, pair: { every: 5.6, gap: 0.4 }, last: 8 },
    title: 'Two people, one number',
    shop: {
      en: 'Arun comes to help. Now one family gives coins to two others at the same time. Selvi and Arun both read the same old number. Each writes a new one, and the second wipes out the first. Soon the book has more coins than there really are.',
      ta: 'Arun udhavi panna varanga. Ippo oru kudumbam ore nerathula rendu perukku coin kudukudhu. Selvi-yum Arun-um adhe pazhaya number-a paakuranga. Rendu perum pudhu number ezhudhuranga, rendavadhu ezhudhinadhu mudhal number-a azhichidudhu. Konja nerathula, unmaiya irukuradha vida book la coin adhigama iruku.',
    },
    computer: {
      en: 'Two requests take money from one account at the same moment. Both read the same old balance. Each saves its own result, and the second wipes out the first. This is called a lost update. Now the app shows money that nobody has.',
      ta: 'Rendu request ore nerathula ore account la irundhu panam edukudhu. Rendume adhe pazhaya balance-a padikudhu. Ovvonnum adhoda result-a save pannudhu, rendavadhu mudhal result-a azhichidudhu. Idhuku peru lost update. Ippo yaar kittayum illadha panam app la theriyudhu.',
    },
  },
  {
    sim: { slips: true, workers: 2, locks: true, asks: MIXED, pair: { every: 6.8, gap: 0.4 } },
    title: 'The second one waits',
    shop: {
      en: 'Now each number has a small padlock. Whoever works with a number locks it. If Arun needs the same number, Arun waits until Selvi is finished, and then reads the new one. When they need different numbers, nobody waits. Not one coin is wrong.',
      ta: 'Ippo ovvoru number-kum oru chinna poottu iruku. Oru number la vela pannuravanga adha pootiduvanga. Arun-ku adhe number venum na, Selvi mudikura varaikum wait panni, apram pudhu number-a paapanga. Vera vera number na, yaarum wait panna vendam. Oru coin kooda thappa pogala.',
    },
    computer: {
      en: 'Now a transaction locks the rows that it works with. Another one that needs the same row waits. When they need different rows, nobody waits. The result is as if they had come one after the other. This is called isolation.',
      ta: 'Ippo oru transaction adhu vela pannura row-a lock pannidum. Adhe row venum-ngira innoru transaction wait pannum. Vera vera row na, edhuvum wait pannadhu. Onnu mudinju innonnu vandha maari thaan result irukum. Idhuku peru isolation.',
    },
  },
  {
    sim: { slips: true, box: true, rate: 0.2, cut: { when: 'stamp', every: 3 } },
    title: 'A stamp is a promise',
    shop: {
      en: 'After the stamp, the slip goes into an iron box, and Selvi says “Done.” Now the lights go out before the book is changed. That is no problem. When the light is back, Selvi opens the box and copies the slip into the book. Nothing is forgotten.',
      ta: 'Stamp potadhum slip oru irumbu petti kulla poidum, Selvi “Mudinjidhu” nu solluvanga. Ippo book-a maathuradhuku munnadi light pogudhu. Paravala. Light vandhadhum, Selvi petti-ya thirandhu, slip la irukuradha book la ezhudhuvanga. Edhuvum marandhu pogadhu.',
    },
    computer: {
      en: 'At the commit, the change is first saved in a file on the disk, called the log. If the server stops now, it reads the log after the restart and finishes the work. This is durability. Atomic, consistent, isolated, durable: the first letters make ACID.',
      ta: 'Commit aagum bodhu, change mudhalla disk la oru file la save aagum, adhuku peru log. Ippo server ninna kooda, thirumba start aanadhum log-a padichu vela-ya mudichidum. Idhu durability. Atomic, consistent, isolated, durable: mudhal ezhuthu ellam serndha ACID.',
    },
  },
  {
    sim: { slips: true, locks: true, box: true, workers: 2, rate: 0.5, travel: 3, asks: CROWD, cut: { when: 'both', every: 8 } },
    title: 'You use this every day',
    shop: {
      en: 'It is Pongal, and the whole street comes to give coins. Selvi and Arun work together, and once in a while the lights go out. Still, there are always 60 coins in the book. Slips, padlocks and the iron box take care of that.',
      ta: 'Pongal vandhachu, theruve coin kuduka varudhu. Selvi-yum Arun-um serndhu vela pannuranga, appappo light-um pogudhu. Appavum book la eppavume 60 coin iruku. Slip, poottu, irumbu petti ellam serndhu adha paathukudhu.',
    },
    computer: {
      en: 'It is the day before Pongal, and very many people pay with their phones at the same time. Each payment takes money from one account and adds it to another. Now and then a server stops. With transactions, not one rupee is lost.',
      ta: 'Pongal-ku mundhina naal, neraya per ore nerathula phone la pay pannuranga. Ovvoru payment-um oru account la panatha kuraichu, innoru account la serkum. Appappo oru server ninnudum. Aana transaction irukuradhala, oru rupee kooda tholaiyadhu.',
    },
  },
]

export const tryIt = {
  sim: { trying: true, workers: 2, box: true, rate: 0.3, patience: 11, asks: RING },
  title: 'Now it is your turn',
  shop: {
    en: 'This time the shop is yours. Selvi and Arun work without slips. Turn the lights off a few times, make the crowd bigger, and watch the coins in the book. Then use slips, and let one wait for the other. Can you still get a wrong number? A new book puts all numbers right again.',
    ta: 'Indha thadava kadai unnudhu. Selvi-yum Arun-um slip illama vela pannuranga. Light-a sila thadava off pannu, koottatha perusa aaku, book la irukura coin-a paaru. Apram slip use pannu, oruthar mudikura varaikum innoruthara wait panna vei. Ippavum number thappa pogudha nu paaru. Pudhu book potta, ella number-um marubadi correct aagidum.',
  },
  computer: {
    en: 'This time the database is yours. The requests run without transactions. Stop the server a few times, send more requests, and watch the money. Then use transactions, and lock the rows. Can you still get a wrong number? “Load the backup” puts all numbers right again.',
    ta: 'Indha thadava database unnudhu. Request ellam transaction illama odudhu. Server-a sila thadava nippaatu, neraya request anuppu, motha panatha paaru. Apram transaction use pannu, row-a lock pannu. Ippavum number thappa pogudha nu paaru. “Load the backup” tap panna, ella number-um marubadi correct aagidum.',
  },
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  done: { shop: 'Done', computer: 'Answered' },
  lost: { shop: 'Went home without', computer: 'Failed' },
  gaveUp: { shop: 'Gave up', computer: 'Timed out' },
  torn: { shop: 'Slips torn', computer: 'Rolled back' },
  wrong: { shop: 'Wrong answers', computer: 'Wrong answers' },
  waiting: 'Waiting',
  total: { shop: 'Coins in the book', computer: 'Money in total' },
  time: 'Time each',
  slips: { shop: 'Slip and stamp', computer: 'Transaction' },
  locks: { shop: 'One waits', computer: 'Lock rows' },
  on: 'On',
  off: 'Off',
  cut: { shop: 'Turn the lights off', computer: 'Stop the server' },
  fresh: { shop: 'Start a new book', computer: 'Load the backup' },
  crowd: { shop: 'Crowd', computer: 'Requests' },
  perSecond: 'each second',
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  noSlip: say(
    ['Nothing is lost so far. But without slips, this works only as long as nothing goes wrong.', 'Idhu varaikum edhuvum tholaiyala. Aana slip illama, edhuvum thappa nadakadha varaikum thaan idhu sariya varum.'],
    ['Nothing is lost so far. But without transactions, this works only as long as nothing goes wrong.', 'Idhu varaikum edhuvum tholaiyala. Aana transaction illama, edhuvum thappa nadakadha varaikum thaan idhu sariya varum.'], true),
  noWait: say(
    ['The slips help when the lights go out. But Selvi and Arun can still change the same number at the same time.', 'Light pona slip udhavum. Aana Selvi-yum Arun-um ore number-a ore nerathula maatha innum vaaippu iruku.'],
    ['Transactions help when the server stops. But two of them can still change the same row at the same time.', 'Server ninna transaction udhavum. Aana rendu transaction ore row-a ore nerathula maatha innum vaaippu iruku.'], true),
  safe: say(
    ['Slips with a stamp, and one waits for the other. Not one coin gets lost, whatever happens.', 'Stamp potta slip iruku, oruthar mudikura varaikum innoruthar wait pannuranga. Enna nadandhaalum oru coin kooda tholaiyadhu.'],
    ['Transactions with locks. No money gets lost, even if the server stops.', 'Lock oda transaction iruku. Server ninna kooda panam tholaiyadhu.'], true),
  dark: say(
    ['It is dark. Nobody can work now, and everything that is only in their heads is forgotten.', 'Irutta iruku. Ippo yaaralaiyum vela panna mudiyadhu, manasula mattum irundhadhu ellam marandhudum.'],
    ['The server has stopped. Everything that was only in its memory is gone.', 'Server ninnuduchu. Memory la mattum irundhadhu ellam poiduchu.']),
  lucky: say(
    ['You were lucky. Nobody had changed only one of the two numbers. Turn the lights off when you read “Not finished yet”.', 'Nalla vela. Yaarum oru number-a mattum maathi vechirukala. “Not finished yet” nu theriyum bodhu light-a off pannu.'],
    ['You were lucky. No request had changed only one of the two rows. Stop the server when you read “Not finished yet”.', 'Nalla vela. Endha request-um oru row-a mattum maathi vechirukala. “Not finished yet” nu theriyum bodhu server-a nippaatu.'], true),
  torn: say(
    ['A slip without a stamp was torn up, and a new one is written. The book is right.', 'Stamp illadha slip-a kizhichutanga, ippo pudhu slip ezhudhuranga. Book correct-a iruku.'],
    ['A transaction without a commit was rolled back, and it starts again. The data is right.', 'Commit aagadha transaction rollback aagi, marubadi start aagudhu. Data correct-a iruku.'], true),
  nobody: say(
    ['No slip was in the middle of its work, so nothing had to be torn up. The book is right.', 'Endha slip-um paadhiyila illa, so edhaiyum kizhikka vendam. Book correct-a iruku.'],
    ['No transaction was in the middle of its work, so nothing had to be undone. The data is right.', 'Endha transaction-um paadhiyila illa, so edhaiyum undo panna vendam. Data correct-a iruku.'], true),
  fixed: say(
    ['A slip already had its stamp. It is taken from the iron box and copied into the book.', 'Oru slip la already stamp irundhuchu. Adha irumbu petti la irundhu eduthu book la ezhudhuranga.'],
    ['One change was already committed. The server reads it from the log and finishes it.', 'Oru change already commit aayiduchu. Server adha log la irundhu padichu mudikudhu.'], true),
  missing: say(
    ['Coins are missing. The lights went out after the first number and before the second. Use slips, then start a new book.', 'Coin kuraiyudhu. Mudhal number maathina apram, rendavadhuku munnadi light poiduchu. Slip use pannu, apram pudhu book podu.'],
    ['Money is missing. The server stopped after the first row and before the second. Use transactions, then load the backup.', 'Panam kuraiyudhu. Mudhal row maarina apram, rendavadhuku munnadi server ninnuduchu. Transaction use pannu, apram “Load the backup” tap pannu.']),
  clashNoSlip: say(
    ['Some numbers in the book are wrong. Selvi and Arun changed the same number at the same time. Use slips and let one wait, then start a new book.', 'Book la sila number thappa iruku. Selvi-yum Arun-um ore number-a ore nerathula maathitanga. Slip use pannu, oruthara wait panna vei, apram pudhu book podu.'],
    ['Some balances are wrong. Two requests changed the same row at the same time. Use transactions and lock the rows, then load the backup.', 'Sila balance thappa iruku. Rendu request ore row-a ore nerathula maathiduchu. Transaction use pannu, row-a lock pannu, apram “Load the backup” tap pannu.']),
  clash: say(
    ['Some numbers in the book are wrong. Selvi and Arun changed the same number at the same time. Let one wait, then start a new book.', 'Book la sila number thappa iruku. Selvi-yum Arun-um ore number-a ore nerathula maathitanga. Oruthara wait panna vei, apram pudhu book podu.'],
    ['Some balances are wrong. Two requests changed the same row at the same time. Lock the rows, then load the backup.', 'Sila balance thappa iruku. Rendu request ore row-a ore nerathula maathiduchu. Row-a lock pannu, apram “Load the backup” tap pannu.']),
  halfSafe: say(
    ['The slips help from now on, but the coins from before are still missing. Let one wait too, then start a new book.', 'Inimel slip udhavum, aana munnadi pona coin innum kuraiyudhu. Oruthara wait pannavum vei, apram pudhu book podu.'],
    ['Transactions help from now on, but the money from before is still missing. Lock the rows too, then load the backup.', 'Inimel transaction udhavum, aana munnadi pona panam innum kuraiyudhu. Row-aiyum lock pannu, apram “Load the backup” tap pannu.']),
  oldMistake: say(
    ['The work is safe now, but the old mistake is still in the book. Start a new book.', 'Ippo vela safe-a nadakudhu, aana pazhaya thappu innum book la iruku. Pudhu book podu.'],
    ['The work is safe now, but the old mistake is still in the data. Load the backup.', 'Ippo vela safe-a nadakudhu, aana pazhaya thappu innum data la iruku. “Load the backup” tap pannu.']),
  crowd: say(
    ['The numbers are right, but too many people come, and some give up. Make the crowd smaller.', 'Number ellam correct, aana romba per varanga, sila per wait panna mudiyama kelambidranga. Koottatha kammi pannu.'],
    ['The numbers are right, but too many requests come, and some fail. Send fewer.', 'Number ellam correct, aana romba request varudhu, sila request fail aagudhu. Kammiya anuppu.']),
}

export const recap = {
  line: {
    en: 'A transaction is a group of changes that belong together. Either all of them happen, or none of them. And once it is committed, it stays.',
    ta: 'Transaction na onna sera vendiya change-oda oru group. Ellame nadakum, illana edhuvume nadakadhu. Commit aagiduchu na, adhu eppavum nilaikum.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'Two or more changes belong together, such as money that leaves one account and reaches another, or a seat and the name on the ticket.',
        ta: 'Rendu illana adhuku mela change onna nadakanum na. Oru account la irundhu innoru account-ku panam pogum bodhu, illana seat-um ticket la irukura per-um save aagum bodhu.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'You change only one row in one command. Databases like PostgreSQL already do that as all or nothing. Or a small mistake does no harm, such as a count of views.',
        ta: 'Ore command la oru row-a mattum maathura na. PostgreSQL maari database adha already full-a pannum, illana pannave pannadhu. Illana chinna thappu paravala na, udharanathuku evlo per paathanga nu ennuradhu.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'No half-finished work, even when a server stops. Rules are kept, two people do not spoil each other’s work, and what is committed is not forgotten.',
        ta: 'Server ninna kooda, paadhi vela-nu edhuvum irukadhu. Rule ellam kaapaathapadum, oruthar vela-ya innoruthar kedukka maatanga, commit aanadhu marandhu pogadhu.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'Some must wait for others, and some must start again. Saving to the disk takes time at every commit. So keep transactions short, and never wait for a person inside one.',
        ta: 'Sila per mathavangaluku wait pannanum, sila per marubadi aarambikanum. Ovvoru commit-kum disk la save panna neram aagum. So transaction-a chinnadha vei, adhukulla oru manushanoda badhiluku wait pannadha.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'PostgreSQL, MySQL, SQL Server, Oracle and SQLite. MongoDB can also do it for several documents. SQLite is already inside Python and new versions of Node.js.',
        ta: 'PostgreSQL, MySQL, SQL Server, Oracle, SQLite. MongoDB laiyum pala document-ku idhu mudiyum. SQLite already Python kullaiyum, pudhu Node.js version kullaiyum iruku.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'The server stops after the first change and before the commit. What is in the database after the restart?',
    options: ['Only the first change', 'Both changes', 'None of the changes'],
    right: 2,
    why: { en: 'Before the commit nothing counts. The half-finished work is undone, as in step 3.', ta: 'Commit-ku munnadi edhuvum kanakku illa. Paadhi vela ellam rollback aagidum, step 3 maari.' },
  },
  {
    q: 'The server stops one moment after the commit. Is the change lost?',
    options: ['No, it is in the log on the disk', 'Yes, it must be sent again'],
    right: 0,
    why: { en: 'The log is saved first. After the restart, the database reads it and finishes, as in step 7.', ta: 'Log thaan mudhalla save aagum. Thirumba start aanadhum database adha padichu mudichidum, step 7 maari.' },
  },
  {
    q: 'Two requests read the same balance, and both save their own result. What can go wrong?',
    options: ['The database deletes the row', 'One of the two changes is lost', 'Nothing, this is always safe'],
    right: 1,
    why: { en: 'The second result wipes out the first. This is a lost update, as in step 5. A lock or a check helps.', ta: 'Rendavadhu result mudhal result-a azhichidum. Idhu lost update, step 5 maari. Lock illana check udhavum.' },
  },
  {
    q: 'A transaction holds a lock and waits until a user presses a button. Why is that a bad idea?',
    options: ['All others who need this row must wait too', 'The lock becomes weaker with time'],
    right: 0,
    why: { en: 'A lock stays until the transaction ends. If the user goes for tea, everybody else waits.', ta: 'Transaction mudiyura varaikum lock irukum. User tea kudika pona, matha ellarum wait pannanum.' },
  },
]
