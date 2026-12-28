// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    title: 'One customer, two places',
    shop: {
      en: 'Kamala sells lunch boxes. Whoever wants one every day tells her the name. First she writes the name in her book. Then she takes a note to Muthu in the kitchen: “One more.” Muthu does not see the book. He cooks for the number on his board. At twelve there are five names and five lunch boxes.',
      ta: 'Kamala lunch box vikkuranga. Dhinamum lunch venum na, avanga kitta per sollanum. Kamala mudhal-la adha book la ezhudhuvanga. Apram kitchen la irukura Muthu kitta “Innum onnu” nu oru note kondu poi kudupanga. Muthu book-a paaka maatanga, avanga board la irukura number-ku thaan samaikuranga. Mani pannendu aana, book la anju per, lunch box-um anju.',
    },
    computer: {
      en: 'A lunch app works the same way. First the app saves each new user in its database. Then it sends a message, “+1 lunch”, to another program, the kitchen service. The message goes into a queue, and the kitchen takes it from there. The kitchen does not see the database of the app. At noon there are five users and five lunches.',
      ta: 'Oru lunch app-um ippadi thaan. Pudhusa oruthar serndha, app mudhal-la adha database la save pannum. Apram kitchen service nu innoru program-ku “+1 lunch” nu oru message anuppum. Message queue-ku pogum, kitchen adha anga irundhu eduthukum. App oda database-a kitchen paakadhu. Madhiyam aana, anju user, lunch-um anju.',
    },
  },
  {
    title: 'The note was never written',
    shop: {
      en: 'Kamala writes Nisha in the book. Just then the water lorry comes, and Kamala must run out. When she is back, she has forgotten the note. Now the book has five names, but the kitchen knows only about four. At twelve, the last one in the line goes home with nothing.',
      ta: 'Kamala book la Nisha per-a ezhudhuranga. Correct-a appo thanni lorry varudhu, Kamala veliya odanum. Thirumbi varum bodhu, note pathi marandhuduranga. Ippo book la anju per iruku, aana kitchen-ku naalu per nu thaan theriyum. Mani pannendu aana, line la kadaisiya nikkuravanga verum kaiyoda veetuku poranga.',
    },
    computer: {
      en: 'The app saves Nisha and tells her “Done”. Just then the app stops, before it sends the message. After the restart, it does not know that something is missing. The database has five users, but the kitchen knows only about four. At noon, one user gets nothing. This is called the dual write problem: two writes, and only one of them happened.',
      ta: 'App Nisha-va save panni, “Done” nu solludhu. Correct-a appo app ninnududhu, message innum anuppala. Restart aana apram, edho vittu pochu nu adhuku theriyadhu. Database la anju user, aana kitchen-ku naalu per nu thaan theriyum. Madhiyam oru user-ku onnum kidaikadhu. Idhuku peru dual write problem: rendu edathula ezhudhanum, aana onnu mattum thaan nadandhuchu.',
    },
  },
  {
    title: 'What if the kitchen comes first?',
    shop: {
      en: 'So Kamala turns it around. First she tells the kitchen, and then she writes the name. But while she walks back from the kitchen, Nisha changes her mind and leaves. No name goes into the book, but Muthu is already cooking for her. At twelve, one lunch box is left, and nobody wants it.',
      ta: 'So Kamala adha maathi seiyuranga. Mudhal-la kitchen-ku solluvanga, apram thaan per-a ezhudhuvanga. Aana kitchen la note-a kuduthutu avanga thirumbi varum bodhe, Nisha manasu maari kelambi poiduranga. Book la per varala, aana Muthu munnadiye avangalukum serthu samaika aarambichutanga. Mani pannendu aana, oru lunch box meedhi iruku, adhu yaarukum vendam.',
    },
    computer: {
      en: 'So the app turns it around. First it sends the message, and then it saves the user. But before that, Nisha presses “Cancel” and leaves. No new row goes into the database, but the message is already out, and the app cannot take it back. At noon, one lunch is left. So turning it around does not help. One of the two writes can still go missing.',
      ta: 'So app adha maathi seiyudhu. Mudhal-la message anuppum, apram thaan user-a save pannum. Aana adhuku munnadi Nisha “Cancel” press panni kelambi poiduranga. Database la pudhu row varala, aana message munnadiye poiduchu, app adha thirumba eduka mudiyadhu. Madhiyam oru lunch meedhi iruku. So maathi senjaalum use illa. Rendula onnu appavum miss aagalam.',
    },
  },
  {
    title: 'The note goes into the same book',
    shop: {
      en: 'Now each line of the book has room for the name and for the note. One stamp makes both of them count. The first time, the lorry comes before the stamp. So the line is wiped out, and Nisha, who still waits there, says her name again. The next time, it comes after the stamp, and name and note are both safe. But all the notes are still in the book. Who takes them to the kitchen?',
      ta: 'Ippo book la ovvoru line-layum per-kum edam iruku, note-kum edam iruku. Oru stamp vecha, rendum onna sellum. Mudhal thadava stamp-ku munnadiye lorry varudhu. So andha line-a azhichuduvanga, anga wait pannura Nisha marubadi per solluvanga. Adutha thadava stamp-ku apram varudhu, appo per-um note-um rendume book la bathirama iruku. Aana note ellam innum book la thaan iruku. Adha kitchen-ku yaar kondu povanga?',
    },
    computer: {
      en: 'Now the app saves the user and the message in the same database, in one transaction. Both are saved, or none. The first time, the app stops before the end. So everything is undone, and Nisha’s phone, which got no “Done”, asks again. The next time, it stops after the end, and both are safe. The table with the messages is called the outbox. But nobody has sent them yet.',
      ta: 'Ippo app user-aiyum message-aiyum adhe database la, ore transaction la save pannudhu. Onnu rendum save aagum, illana rendum aagadhu. Mudhal thadava mudiyuradhuku munnadiye app ninnududhu. So ellame undo aagum, “Done” varadha Nisha phone marubadi kekkum. Adutha thadava mudinja apram thaan nikkudhu, so rendume bathirama iruku. Message ellam irukura indha table-ku peru outbox. Aana innum yaarum adha anuppala.',
    },
  },
  {
    title: 'Somebody brings the notes',
    shop: {
      en: 'Anand looks in the book for a note without a tick. He takes a copy of it to the kitchen, comes back, and puts a tick behind it. Then he goes for a cup of tea. Kamala goes on writing, and the notes wait in the book. When Anand is back, he brings them one after the other. At twelve, every name has its lunch box.',
      ta: 'Tick illadha note edhavadhu iruka nu Anand book la paakuranga. Adhoda copy-a kitchen-ku kondu poi, thirumbi vandhu, adhuku pinnadi tick poduranga. Apram avanga tea kudika poranga. Kamala ezhudhitte irukanga, note ellam book la wait pannudhu. Anand thirumbi vandhu, adha onnu pinnadi onna kondu poranga. Mani pannendu aana, book la irukura ella per-kum lunch box iruku.',
    },
    computer: {
      en: 'A small program looks in the outbox for a message without the mark “sent”. It puts a copy into the queue, and then it sets the mark. This program is called the relay. Then the relay is down for some time. The app goes on, and the messages wait in the outbox. When the relay is back, it sends them one after the other. The kitchen hears it later, but nothing is lost.',
      ta: '“Sent” nu mark illadha message edhavadhu iruka nu oru chinna program outbox la paakum. Adhoda copy-a queue la pottutu, apram mark pannum. Indha program-ku peru relay. Konja neram relay down. App adhu paattuku velai seiyudhu, message ellam outbox la wait pannudhu. Relay thirumba vandhu, adha onnu pinnadi onna anuppudhu. Kitchen-ku konjam late-a theriyum, aana edhuvum tholaiyala.',
    },
  },
  {
    title: 'The same note comes twice',
    shop: {
      en: 'Anand brings note 4 to the kitchen. But he is late for his class, and runs off before he can put the tick. Now his sister Deepa takes over. She sees no tick, so she brings note 4 once more. Muthu adds one lunch each time. So there are four names, but five lunch boxes, and one is left.',
      ta: 'Anand note 4-a kitchen-ku kondu poranga. Aana class-ku late aagiduchu, tick podama appadiye odi poiduranga. Ippo avanga thangachi Deepa andha velaiya paakuranga. Tick illa nu paathu, note 4-a marubadiyum kondu poranga. Muthu rendu thadavaiyum onnu onnu serkuranga. So book la naalu per, aana lunch box anju, onnu meedhi.',
    },
    computer: {
      en: 'The relay puts message 4 into the queue. But then it stops, before it can set the mark. Now a second relay takes over. It sees no mark, so it sends message 4 once more. The kitchen adds one lunch each time. So there are four users, but five lunches. This kind of sending is called at least once: no message is lost, but one can come twice.',
      ta: 'Relay message 4-a queue la podudhu. Aana mark pannuradhuku munnadi ninnududhu. Ippo rendavadhu relay andha velaiya paakudhu. Mark illa nu paathu, message 4-a marubadiyum anuppudhu. Kitchen rendu thadavaiyum onnu onnu serkudhu. So naalu user, aana anju lunch. Ippadi anuppuradhuku peru at least once: endha message-um tholaiyadhu, aana onnu rendu thadava varalam.',
    },
  },
  {
    title: 'Muthu writes down the numbers',
    shop: {
      en: 'Each note has a number. Now Muthu writes this number on his board, together with the new count. Again Anand runs off without the tick, and Deepa brings note 4 once more. But Muthu looks at his board: “4 is here already.” So he throws the note away. At twelve, there are five names and five lunch boxes.',
      ta: 'Ovvoru note-kum oru number iruku. Ippo Muthu pudhu count ezhudhum bodhu, andha number-aiyum serthu board la ezhudhuvanga. Marubadiyum Anand tick podama oduranga, Deepa note 4-a innoru thadava kondu varanga. Aana Muthu board-a paakuranga: “4 munnadiye iruke.” So andha note-a thooki poduranga. Mani pannendu aana, anju per, lunch box-um anju.',
    },
    computer: {
      en: 'Each message has a number, its ID. Now the kitchen saves this ID together with the new count, in one transaction. Again the first relay stops without the mark, and the second one sends message 4 once more. But the kitchen finds the ID in its list, and throws the message away. This list is called an inbox. The outbox makes sure that nothing is lost, and the inbox that nothing counts twice.',
      ta: 'Ovvoru message-kum oru number iruku, adhu thaan ID. Ippo kitchen pudhu count-aiyum andha ID-aiyum ore transaction la save pannudhu. Marubadiyum mudhal relay mark pannama ninnududhu, rendavadhu message 4-a innoru thadava anuppudhu. Aana kitchen adhoda list la andha ID-a paathutu, message-a thooki podudhu. Indha list-ku peru inbox. Edhuvum tholaiyama paathukuradhu outbox, edhaiyum rendu thadava ennama paathukuradhu inbox.',
    },
  },
  {
    title: 'The copy that was always there',
    shop: {
      en: 'Rosy wants two lunches from today. Kamala changes the line, but she forgets the note, so the kitchen hears nothing. But this book keeps a blue copy in its drawer, and nobody ever looked at it. Whenever Kamala changes something, a new line appears there by itself, such as “Rosy 1 to 2”. When she rubs out a name, it is “Balu out”. Now Deepa reads the copy, line by line, and puts a clip where she stopped. The kitchen hears all of it, and Kamala needs no notes.',
      ta: 'Rosy-ku innaiku irundhu rendu lunch venum. Kamala line-a maathuranga, aana note ezhudha marandhuduranga, so kitchen-ku onnum theriyala. Aana indha book oda drawer la oru blue copy iruku, ivlo naal adha yaarum paakala. Kamala edhavadhu maathina udane, anga oru pudhu line thaanave varum, “Rosy 1 to 2” nu. Oru per-a azhichaa, “Balu out” nu varum. Ippo Deepa andha copy-a line line-a padichu, ninna edathula oru clip poduranga. Ellame kitchen-ku theriyudhu, Kamala note ezhudhave vendam.',
    },
    computer: {
      en: 'Rosy wants two lunches from today. The app changes the row, but it has no code to send a message for this, so the kitchen hears nothing. But the database writes every change into its own log, so that nothing is lost when it stops. Now the relay reads this log, and remembers its place. A new row, a changed row, a deleted row: each one is a new line in the log, and the app needs no outbox. This is called change data capture, or CDC.',
      ta: 'Rosy-ku innaiku irundhu rendu lunch venum. App row-a maathudhu, aana idhuku message anuppa code illa, so kitchen-ku onnum theriyala. Aana thideernu ninnaalum edhuvum tholaiya koodadhu nu, database ella maatrathaiyum adhoda log la ezhudhi vechukum. Ippo relay andha log-a padichu, adhoda edatha nyabagam vechukudhu. Pudhu row, maathina row, delete aana row: ovvonnukum log la oru pudhu line varum, app-ku outbox vendam. Idhuku peru change data capture, surukama CDC.',
    },
  },
  {
    title: 'You use this every day',
    shop: {
      en: 'It is the first day of college, and Kamala starts a new book. Five students come one after another. In the middle, the water lorry comes. Anand runs to his class before he can move the clip, so Deepa brings the same line once more. But the stamp, the blue copy and the numbers on the board take care of that. At twelve, every student has a lunch box.',
      ta: 'Innaiku college oda mudhal naal, Kamala pudhu book aarambikuranga. Anju students oruthar pinnadi oruthar varanga. Naduvula thanni lorry varudhu. Clip-a nagathuradhuku munnadi Anand class-ku odi poiduranga, so Deepa adhe line-a innoru thadava kondu poranga. Aana stamp, blue copy, board la irukura number, idhellam adha paathukudhu. Mani pannendu aana, ella student-kum lunch box iruku.',
    },
    computer: {
      en: 'Think of a big online sale. You press “Buy”, and your order is saved. Then the stock, the bill and the parcel must hear of it, and each of them is a program of its own. In our lunch app it is the same today: the app stops once, the first relay stops too, and one message comes twice. Still, at noon both numbers are the same.',
      ta: 'Periya online sale onna nenachu paaru. Nee “Buy” press panna, un order save aagum. Apram stock, bill, parcel, ella edathukum adhu theriyanum, ovvonnum thani program. Namma lunch app layum innaiku adhe thaan: app oru thadava nikkudhu, mudhal relay-um nikkudhu, oru message rendu thadava varudhu. Appavum madhiyam rendu number-um onnu thaan.',
    },
  },
]

export const tryIt = {
  title: 'Now it is your turn',
  shop: {
    en: 'Now the lunch shop is yours. First Kamala writes the name, and then she tells the kitchen. Let the lorry come in between, and look at the two numbers at twelve. Then put the note into the book, and let Anand run off before the tick. Let Kamala forget a note too. What must you change, so that both numbers are the same again?',
    ta: 'Ippo lunch shop unnodadhu. Kamala mudhal-la per-a ezhudhi, apram kitchen-ku solluranga. Naduvula lorry vara vei, mani pannendu aana rendu number-aiyum paaru. Apram note-a book la ezhudha vei, tick podama Anand-a oda vei. Kamala oru note-a marakkattum. Rendu number-um marubadi onna aaga, nee enna maathanum?',
  },
  computer: {
    en: 'Now the lunch app is yours. First the app saves the user, and then it sends the message. Let it stop in between, and look at the two numbers at noon. Then use the outbox, and let the relay stop before the mark. Let the app forget a message too. What must you change, so that both numbers are the same again?',
    ta: 'Ippo lunch app unnodadhu. App mudhal-la user-a save panni, apram message anuppudhu. Naduvula adha nikka vei, madhiyam aana rendu number-aiyum paaru. Apram outbox use pannu, mark pannuradhuku munnadi relay-a nikka vei. App oru message-a marakkattum. Rendu number-um marubadi onna aaga, nee enna maathanum?',
  },
}

export const recap = {
  line: {
    en: 'Save the message in the same transaction as the data, and let another program send it. Or let that program read the log of the database. Then no change goes missing between two systems.',
    ta: 'Data-voda message-aiyum ore transaction la save pannu, innoru program adha anuppattum. Illana andha program database oda log-a padikattum. Appo rendu system naduvula endha maatramum tholaiyadhu.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'One system saves something, and another system must hear of it for sure. Orders, payments, stock, or a search list that must follow the database.',
        ta: 'Oru system edhavadhu save pannudhu, adhu innoru system-ku kandippa theriyanum na. Order, payment, stock, illana database kooda serndhu maara vendiya search list.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'Everything is in one database. Then one normal transaction is enough. Or a lost message does no harm, such as a count of views.',
        ta: 'Ellame ore database la iruku na, oru saadhaarana transaction podhum. Illana oru message tholanjaalum paravala na, views count maari.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'What is saved is also told, even if the app, the relay or the queue is down for a while. The app does not wait for the other systems.',
        ta: 'Save aanadhu kandippa solla padum, app, relay, queue edhavadhu konja neram down aanaalum. App matha system-kaaga wait pannadhu.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'The relay is one more program to run and to watch. The other system hears the news a little later. A message can come twice, so the receiver must notice that. The topic Idempotency shows more ways to do it. And somebody must clean up old messages.',
        ta: 'Relay innoru program, adha odavum vekkanum, paathukavum venum. Matha system-ku news konjam late-a thaan theriyum. Oru message rendu thadava varalam, adha vaangura system kandupidikanum. Adhuku innum vazhi ellam Idempotency topic la iruku. Pazhaya message-a yaaravadhu clean pannanum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'Debezium reads the log of PostgreSQL, MySQL, SQL Server and others, and sends the changes to Kafka. AWS DMS does this too. SQL Server has CDC built in, and Azure Cosmos DB has its change feed.',
        ta: 'PostgreSQL, MySQL, SQL Server maari database oda log-a Debezium padichu, maatratha Kafka-ku anuppum. AWS DMS-um idha seiyum. SQL Server-kulaye CDC iruku, Azure Cosmos DB la change feed iruku.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'An app saves an order, and stops before it sends the message. What is wrong now?',
    options: ['The order is lost', 'The other system does not know about the order', 'Nothing, the queue sends it later'],
    right: 1,
    why: { en: 'It is like step 2. The first write is there, the second one never happened, and nobody notices.', ta: 'Step 2 maari thaan. Mudhal vishayam ezhudhiyaachu, rendavadhu nadakkave illa, yaarum adha kavanikala.' },
  },
  {
    q: 'Why does the message go into the same database as the order?',
    options: ['Then both are saved in one transaction, or none', 'Then the message gets there faster', 'Then no relay is needed'],
    right: 0,
    why: { en: 'One stamp for both, as in step 4. A relay is still needed, to bring the message out of the outbox.', ta: 'Step 4 maari rendukum ore stamp. Aana outbox la irundhu message-a kondu poga relay innum venum.' },
  },
  {
    q: 'The relay sends a message, and stops before it sets the mark “sent”. What happens next?',
    options: ['The message is lost', 'The message is taken back', 'The message is sent once more'],
    right: 2,
    why: { en: 'Without the mark it looks like a new one, as in step 6. So the receiver keeps a list of the IDs, the inbox.', ta: 'Step 6 maari, mark illana adhu pudhusu maari theriyum. So message-a vaangura system, vandha ID ellam oru list la vechukanum. Adhu thaan inbox.' },
  },
  {
    q: 'Somebody deletes a row by hand, and no code writes a message. Who still sees it?',
    options: ['The outbox', 'A program that reads the log of the database', 'A program that asks for rows with a new time'],
    right: 1,
    why: { en: 'The log has every change, as in step 8. The outbox has only what the app put in, and a deleted row has no time to ask for.', ta: 'Step 8 maari, log la ella maatramum irukum. Outbox la app potadhu mattum thaan irukum. Delete aana row-ku kekuradhuku time-e illa.' },
  },
]
