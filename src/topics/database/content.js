// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

const people = { 1: 'Meena', 2: 'Ravi', 3: 'Anu' }
const dress = { 1: 'Shirt', 2: 'Frock', 3: 'Kurta' }
const day = (what) => [1, 2, 3].map((no) => ({ do: what, no, name: people[no], dress: dress[no] }))

export const steps = [
  {
    sim: { store: 'head', days: [day('give'), day('find')], every: 1.1, write: 0.9, talk: 0.7, tell: 0.9 },
    title: 'The tailor keeps it all in the head',
    shop: {
      en: 'People come to a tailor and give their orders. The tailor writes nothing down and keeps it all in the head. In the night the tailor forgets everything. Next day people ask for their dress, and go home with nothing.',
      ta: 'Tailor kitta ellarum order kudukuranga. Tailor edhuvum ezhudha maatanga, ellam manasula thaan. Raathiri aana ellam marandhuduchu. Aduthha naal vandhu dress kekkuravanga verum kaiyoda thirumbi poranga.',
    },
    computer: {
      en: 'An app sends orders to a program. The program keeps them only in its memory. Then the computer starts again, and the memory is empty. The next day the app asks for an order, and gets nothing.',
      ta: 'App oru program-ku order anuppudhu. Program adha memory la mattum vechukudhu. Computer restart aana udane memory kaali. Aduthha naal app order kekkudhu, onnum kidaikadhu.',
    },
  },
  {
    sim: { store: 'slips', lines: 8, says: 'find', look: 0.6, every: 1.8 },
    title: 'Slips of paper in a box',
    shop: {
      en: 'Now the tailor writes each order on a slip, and all slips lie in a box. Nothing is forgotten any more. But to find one order, the tailor looks at slip after slip. The line gets long.',
      ta: 'Ippo tailor ovvoru order-aiyum oru chinna paper la ezhudhuranga, ellam oru box kulla iruku. Edhuvum marakkala. Aana oru order-a kandupidika, ovvoru paper-a eduthu paakanum. Line perusa aagudhu.',
    },
    computer: {
      en: 'Now the program saves each order in a small file of its own. Nothing is forgotten any more. But to find one order, it opens file after file. The line gets long.',
      ta: 'Ippo program ovvoru order-aiyum thani file la save pannudhu. Edhuvum marakkala. Aana oru order-a kandupidika, file mela file open pannanum. Line perusa aagudhu.',
    },
  },
  {
    sim: { store: 'register', lines: 8, says: 'find', look: 0.6, every: 3.3 },
    title: 'One register for everything',
    shop: {
      en: 'Now there is one big register. Every order is one line with its own number. Every column holds one kind of thing, such as the name or the size. You say your number, and the tailor goes straight to that line.',
      ta: 'Ippo ore oru periya register. Ovvoru order-um oru line, adhuku nu oru number. Ovvoru column la-yum ore maari vishayam: name, size nu. Un number sonna podhum, tailor nera andha line-ku poiduvanga.',
    },
    computer: {
      en: 'Now one program looks after all the data in a table. Every order is a row with its own number, and every column holds one kind of thing. You give the number, and it goes straight to that row. This is a database.',
      ta: 'Ippo ella data-vaiyum oru program table la vechu paathukudhu. Ovvoru order-um oru row, adhuku nu oru number. Ovvoru column la-yum ore maari vishayam. Number kudutha, nera andha row-ku pogum. Idhuku peru thaan database.',
    },
  },
  {
    sim: { store: 'register', lines: 8, says: 'questions', look: 0.22, tell: 2.2, most: 1, every: 1.2 },
    title: 'Ask a question, get the right lines',
    shop: {
      en: 'The register can also answer questions. Which dresses are ready? What did Meena order? The tailor goes down the page and picks only the lines that fit. The others stay where they are.',
      ta: 'Register kitta kelvi-um kekkalam. Endha dress ellam ready? Meena enna order kuduthanga? Tailor page-a mela irundhu keezha varaikum paathu, porundhura line-a mattum edupanga. Mathadhu apdiye irukum.',
    },
    computer: {
      en: 'You can ask a database a question. Which rows have ready = yes? Which have the name Meena? It gives back only the rows that fit. Such a question is called a query. Many databases understand a language for this: SQL.',
      ta: 'Database kitta kelvi kekkalam. Endha row la ready = yes? Endha row la name Meena? Porundhura row mattum thirumbi varum. Indha kelvi-ku peru query. Idhuku nu oru language iruku, SQL. Neraya database-ku adhu puriyum.',
    },
  },
  {
    sim: { store: 'register', lines: 5, says: 'rules', every: 3 },
    title: 'The register has rules',
    shop: {
      en: 'Ravi says his size is “Big”. But that column takes only numbers, so he is sent away. Anu forgets her name, and that is not allowed either. They come again with the right words. So every line in the register is complete.',
      ta: 'Ravi size “Big” nu solraaru. Aana andha column la number mattum thaan, so thiruppi anuppiduranga. Anu per solla marandhutanga, adhuvum mudiyadhu. Rendu perum sariya solli marubadiyum varanga. So register la ella line-um muzhusa irukum.',
    },
    computer: {
      en: 'One request has the size “Big”. But that column takes only numbers, so the request fails. Another one has no name, and fails too. The app sends them again with the right values. So every row in the table is complete.',
      ta: 'Oru request la size “Big” nu iruku. Aana andha column number mattum thaan edukum, so adhu fail aagudhu. Innonnula name illa, adhuvum fail. App sariyana value-oda marubadiyum anuppudhu. So table la ella row-um muzhusa irukum.',
    },
  },
  {
    sim: { store: 'register', lines: 6, says: 'more', desks: 2, group: 2, write: 1.8 },
    title: 'Two people change the same line',
    shop: {
      en: 'Now two tailors share the register. Meena and Ravi are one family, and they come at the same moment. Both want one more in the same order. But only one of them can change a line at a time. The other one waits, reads the new number, and adds to that. So nothing gets lost.',
      ta: 'Ippo ore register-a rendu tailor use pannuranga. Meena-vum Ravi-um ore kudumbam, ore nerathula varanga. Rendu perukum adhe order la innum onnu venum. Aana oru line-a ore nerathula oruthar thaan maatha mudiyum. Innoruthar wait panni, pudhu number-a paathu, adhoda onnu kootuvanga. So edhuvum tholaiyadhu.',
    },
    computer: {
      en: 'Now two programs share the database. Two requests come at the same moment. Both want to add one to Pieces in the same row. But the database lets only one of them change a row at a time. The other one waits, reads the new number, and adds to that. So nothing gets lost.',
      ta: 'Ippo ore database-a rendu program use pannudhu. Rendu request ore nerathula varudhu. Rendum adhe row la Pieces-a onnu yetha paakudhu. Aana oru row-a ore nerathula onnu thaan maatha database vidum. Innonnu wait panni, pudhu number-a padichu, adhoda onnu kootum. So edhuvum tholaiyadhu.',
    },
  },
  {
    sim: { store: 'register', lines: 4, says: 'add', cuts: 6, every: 5.2, most: 3, write: 1.6 },
    title: 'The light goes out',
    shop: {
      en: 'The tailor is writing a new line, and the light goes out. When it is back, every finished line is still there. The line that was only half written does not count. The person says the order again, and the tailor writes it from the start.',
      ta: 'Tailor pudhu line ezhudhitu irukapo current poiduchu. Thirumbi vandhadhum, ezhudhi mudicha ella line-um apdiye iruku. Paadhi ezhudhuna line mattum kanakku illa. Vandhavanga order-a marubadiyum solraanga, tailor modhalla irundhu ezhudhuranga.',
    },
    computer: {
      en: 'The database is saving a new row, and the power goes off. When it is back, every finished row is still there, because it was written to the disk. The half row does not count. The app got no answer, so it sends the row again.',
      ta: 'Database pudhu row save pannitu irukapo power poiduchu. Thirumbi vandhadhum, save aana ella row-um apdiye iruku, yen na adhu disk la ezhudhi iruku. Paadhi row kanakku illa. App-ku badhil varala, so adhu row-a marubadiyum anuppudhu.',
    },
  },
  {
    sim: { store: 'register', lines: 8, says: 'rush', desks: 2, every: 0.5, talk: 0.35, look: 0.15, write: 0.4, tell: 0.45, most: 9 },
    title: 'You use this every day',
    shop: {
      en: 'It is the week before Diwali, and the whole street wants new clothes. New orders, questions and people who ask for their dress all go to the same register. The line is long, but it moves fast. Everyone gets an answer in a short time.',
      ta: 'Diwali-ku munnadi vaaram, theruve pudhu dress thekka varudhu. Pudhu order, kelvi, “en dress ready-a?” nu kekkuravanga, ellarum adhe register thaan. Line perusu, aana seekiram nagarudhu. Konja nerathula ellarukum badhil kidaikudhu.',
    },
    computer: {
      en: 'It is sale day in a shopping app. New orders, questions and people who look for their order all go to the same database. Many wait in line, but the line moves fast. Your bank balance, your train seat and your exam marks are kept in a database too.',
      ta: 'Shopping app la inaiku sale. Pudhu order, kelvi, “en order enga?” nu paakuradhu, ellam adhe database-ku thaan pogudhu. Neraya request line la iruku, aana line seekiram nagarudhu. Un bank balance, train seat, exam mark ellam kooda oru database la thaan iruku.',
    },
  },
]

export const tryIt = {
  sim: { store: 'head', lines: 5, says: 'find', every: 5, talk: 0.4, tell: 0.5, look: 0.7, trying: true },
  title: 'Now it is your turn',
  shop: {
    en: 'This time the shop is yours. Everybody asks for a dress. Choose where the orders are kept, let a night pass, and see what is left. Then let more people come.',
    ta: 'Indha thadava kadai unnodadhu. Ellarum avanga dress-a kekkuranga. Order-a enga vekkanum nu nee mudivu pannu, oru raathiri poga vidu, enna micham iruku nu paaru. Apram innum neraya per vara vidu.',
  },
  computer: {
    en: 'This time the server is yours. Every request asks for an order. Choose where the orders are kept, restart the server, and see what is left. Then let more requests come.',
    ta: 'Indha thadava server unnodadhu. Ovvoru request-um oru order-a kekkudhu. Order-a enga vekkanum nu nee mudivu pannu, server-a restart pannu, enna micham iruku nu paaru. Apram innum neraya request vara vidu.',
  },
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  asked: { shop: 'People came', computer: 'Requests' },
  done: { shop: 'Got an answer', computer: 'Done' },
  lost: 'Got nothing',
  refused: { shop: 'Sent away', computer: 'Failed' },
  wrong: 'Wrong street',
  looks: { shop: 'Looked at, for one person', computer: 'Read, for one request' },
  time: 'Time each',
  store: 'Where are the orders kept?',
  stores: {
    head: { shop: 'Head', computer: 'Memory' },
    slips: { shop: 'Slips', computer: 'Files' },
    register: { shop: 'Register', computer: 'Database' },
  },
  lines: 'How many orders?',
  rate: { shop: 'People in one minute', computer: 'Requests in one minute' },
  night: { shop: 'Let a night pass', computer: 'Restart the server' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  head: say(
    ['It works, because the tailor still remembers. Now let a night pass.', 'Tailor-ku innum nyabagam iruku, so ellam sariya nadakudhu. Ippo oru raathiri poga vidu.'],
    ['It works, because the orders are still in memory. Now restart the server.', 'Order ellam innum memory la iruku, so ellam sariya nadakudhu. Ippo server-a restart pannu.'], true),
  night: say(
    ['It is night now. What will be left in the morning?', 'Ippo raathiri. Kaalaila enna micham irukum nu paapom.'],
    ['The server is restarting. What will be left after it?', 'Server ippo restart aagudhu. Apram enna micham irukum nu paapom.'], true),
  forgot: say(
    ['The tailor forgot everything in the night. Everyone goes home with nothing. Choose slips or a register.', 'Raathiri tailor ellathaiyum marandhutanga. Ellarum verum kaiyoda poranga. Paper illana register-a choose pannu.'],
    ['The restart made the memory empty. Every request gets nothing. Choose files or a database.', 'Restart aana udane memory kaali. Endha request-kum onnum kidaikala. File illana database choose pannu.']),
  small: say(
    ['The slips are safe at night, and the tailor can keep up. Try more orders, or more people.', 'Paper raathiri-um pathirama iruku, tailor-um samaalikuranga. Order illana aalunga ennikkai-a yethi paaru.'],
    ['The files are safe after a restart, and the program can keep up. Try more orders, or more requests.', 'Restart aanalum file pathirama iruku, program-um samaalikudhu. Order illana request ennikkai-a yethi paaru.'], true),
  slow: say(
    ['Slip after slip takes too long for so many people, so the line will get long. Try a register.', 'Ovvoru paper-a paakuradhuku neram aagudhu, aana neraya per varanga. So line perusa aagidum. Register-a try pannu.'],
    ['File after file takes too long for so many requests, so the line will get long. Try a database.', 'Ovvoru file-a open pannuradhuku neram aagudhu, aana neraya request varudhu. So line perusa aagidum. Database-a try pannu.']),
  good: say(
    ['The tailor goes straight to the right line, so nobody waits long. Now let a night pass.', 'Tailor nera sariyana line-ku poranga, so yaarum romba neram wait panna vendam. Ippo oru raathiri poga vidu.'],
    ['The database goes straight to the right row, so nobody waits long. Now restart the server.', 'Database nera sariyana row-ku pogudhu, so yaarum romba neram wait panna vendam. Ippo server-a restart pannu.'], true),
  safe: say(
    ['A night has passed, and every line is still in the register.', 'Oru raathiri poiduchu, aanalum register la ella line-um apdiye iruku.'],
    ['The server started again, and every row is still in the database.', 'Server restart aayiduchu, aanalum database la ella row-um apdiye iruku.'], true),
}

export const recap = {
  line: {
    en: 'A database is data in good order, with a program that looks after it. The program keeps the data safe, finds the right part quickly, and lets many people use it at the same time.',
    ta: 'Ozhunga adukki vecha data, adha paathuka oru program: idhu thaan database. Andha program data-va pathirama vechukum, thevaiyanadha seekiram kandupidikum, neraya per ore nerathula use pannalam.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'Your app must remember things after a restart, many people use the same data, or you want to ask questions about it.',
        ta: 'Restart aana apramum un app-ku nyabagam irukanum na, neraya per ore data-va use panna, illana data pathi kelvi kekkanum na.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'There are only a few settings that hardly change. Then one small file is enough.',
        ta: 'Konjam settings mattum iruku, adhuvum maaruradhe illa na, oru chinna file-e podhum.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'With most databases, what is saved is still there after the power goes off. You find things fast. Data that breaks your rules is refused, and two changes at the same time do not spoil each other.',
        ta: 'Mukkalvaasi database la, save aanadhu power ponaalum apdiye irukum. Seekiram kandupidikalam. Nee vecha rule-a meerura data ulla varaadhu, ore nerathula rendu per maathinaalum onnu innonna kedukadhu.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'It is one more program to run, protect and copy to a safe place. If it stops, everything that needs it stops. And you must think first about how to arrange the data.',
        ta: 'Paathuka innoru program: adha odavum vekkanum, paadhukaakavum venum, copy-um edukanum. Adhu ninna, adha nambi irukura ellame nikkum. Data-va eppadi adukkanum nu munnadiye yosikanum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'With tables: PostgreSQL, MySQL, SQL Server and SQLite. Other types: MongoDB, Redis, Cassandra and Neo4j.',
        ta: 'Table vechadhu: PostgreSQL, MySQL, SQL Server, SQLite. Matha type: MongoDB, Redis, Cassandra, Neo4j.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'A program keeps orders only in its memory. What happens after a restart?',
    options: ['The orders are gone', 'The orders are safe', 'Only the newest order is left'],
    right: 0,
    why: { en: 'Memory is empty after a restart, like the head of the tailor after a night.', ta: 'Restart aana memory kaali aagidum, oru raathiri-ku apram tailor marandha maari.' },
  },
  {
    q: 'Why does the database find order 5 so quickly?',
    options: ['It has only five orders', 'It reads every row very fast', 'The number leads straight to the row'],
    right: 2,
    why: { en: 'Every row has its own number, and the database keeps the numbers in a way that leads straight to the row.', ta: 'Ovvoru row-kum thani number iruku. Andha number vechu nera row-ku poga maari database adha adukki vechirukum.' },
  },
  {
    q: 'Two requests add one to the same row at the same moment. The row has 1. What should it have at the end?',
    options: ['2', '3', '1'],
    right: 1,
    why: { en: 'The database lets one change finish first. The next one reads 2 and makes it 3.', ta: 'Database modhalla oru change-a mudika vidum. Adutha request 2 nu padichu, adha 3 aakkum.' },
  },
  {
    q: 'You need the total of all orders, and also a safe place for them. What fits best?',
    options: ['A register with columns, that is, a relational database', 'Only the memory of the program', 'One small file for each order'],
    right: 0,
    why: { en: 'It keeps the rows on disk, and it can answer questions about all of them.', ta: 'Row ellam disk la irukum, ellathaiyum pathi kelvi kettaalum badhil sollum.' },
  },
]
