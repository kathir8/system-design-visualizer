// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// The Builder adds `sim`, `labels` and `moods`. The plan is in stories/oltp-olap.md.

export const steps = [
  {
    title: 'Every child, one line',
    shop: {
      en: 'Sudha has a small shop that rents out cycles. A child takes a cycle, and Sudha writes one new line in her book: the day, the name, the colour and the size. When the cycle comes back, she finds that line and adds the hours. Each time she needs only one line, so nobody waits long.',
      ta: 'Sudha oru chinna cycle shop vechirukanga, vaadagaiku cycle kudupanga. Oruthar cycle eduthutu pona, Sudha book la oru pudhu line ezhudhuranga: naal, peru, colour, size. Cycle thirumbi vandha, andha line-a kandupudichu, ethana hour nu serkuranga. Ovvoru thadavaiyum ore oru line thaan, so yaarum romba neram wait panna vendam.',
    },
    computer: {
      en: 'An app rents out cycles. Somebody takes one, and the app saves one new row in its database. When the cycle comes back, the app adds the hours to that row. Each time it needs only one row. Doing very many of these small daily jobs, and doing them quickly, is called OLTP. That is short for online transaction processing.',
      ta: 'Oru app cycle vaadagaiku kudukudhu. Oruthar cycle eduthadhum, app database la oru pudhu row save pannum. Cycle thirumbi vandha, andha row la ethana hour nu serkum. Ovvoru thadavaiyum ore oru row thaan. Indha maari chinna dhinasari vela niraya vandhalum, adha fast-a mudikuradhuku peru OLTP. Online transaction processing nu artham.',
    },
  },
  {
    title: 'One big question',
    shop: {
      en: 'Her brother Gopi wants to buy one more cycle. “Which colour is out for the most hours?” he asks. To answer that, Sudha must read every line in the book, from the first to the last. All this time, the children wait. The line gets longer, and some give up and leave.',
      ta: 'Avanga thambi Gopi-ku innoru cycle vaanganum. “Endha colour romba neram veliya pogudhu?” nu kekuranga. Badhil solla, Sudha book la irukura ella line-aiyum mudhal-la irundhu kadaisi varaikum padikanum. Adhu varaikum pasanga wait pannuranga. Line perusa aagudhu, sila per kaduppu aagi kelambidranga.',
    },
    computer: {
      en: 'The owner wants a report: which colour is out for the most hours? For that, the database must read every row and add up the hours. Asking big questions about very many rows is called OLAP, short for online analytical processing. In our picture the database does one job at a time, so small requests wait and some fail. A real one does many at once, but one big question can still make them all slow.',
      ta: 'Owner-ku oru report venum: endha colour romba neram veliya pogudhu? Adhuku database ella row-aiyum padichu, hours ellam kootanum. Niraya row pathi periya kelvi kekuradhuku peru OLAP, adhavadhu online analytical processing. Namma picture la database oru nerathula oru vela thaan seiyum, so chinna request ellam wait pannudhu, sila fail aagudhu. Real database ore nerathula niraya vela seiyum, aana oru periya kelvi vandha ellame slow aagalam.',
    },
  },
  {
    title: 'A second book at home',
    shop: {
      en: 'The family lives above the shop. So Gopi makes a second book there, the big book. In the evening, a sheet with the new lines goes up, and he writes them in. The next day he asks his own book. It takes as long as before, but Sudha can go on with her work, and no child waits because of him.',
      ta: 'Kadaiku mela thaan avanga veedu. So Gopi anga rendavadha oru book vechukuranga, adhu thaan big book. Saayandhiram pudhu line ellam oru sheet la mela pogum, Gopi adha big book la ezhudhuvanga. Adutha naal kelvi vandha, avanga book-e avanga padikuranga. Munna maari adhe neram thaan aagudhu. Aana Sudha avanga velaiya paakuranga, Gopi-naala yaarum wait panna vendam.',
    },
    computer: {
      en: 'Now there is a second database, made only for big questions. It is called a data warehouse. In the evening, it gets a copy of the new rows. The next day the report asks the warehouse. It takes as long as before, but the database of the app can go on with its work, and no small request waits because of the report.',
      ta: 'Ippo periya kelvikaagave rendavadha oru database iruku. Adhuku peru data warehouse. Saayandhiram pudhu row oda copy ellam anga pogum. Adutha naal report warehouse kitta thaan kekudhu. Munna maari adhe neram thaan aagudhu. Aana app oda database adhoda velaiya paakudhu, report-naala endha chinna request-um wait panna vendam.',
    },
  },
  {
    title: 'Read only what you need',
    shop: {
      en: 'Gopi needs only the colour and the hours. But he reads whole lines, with the day, the name and the size too. So he writes the big book in a new way: one long strip for all the colours, one for all the hours, and one for each of the other things. Now he reads two strips and leaves out the other three. The answer comes much sooner.',
      ta: 'Gopi-ku colour-um hours-um mattum thaan venum. Aana avanga muzhu line-a padikuranga, naal, peru, size ellam serthu. So big book-a vera maari ezhudhuranga: ella colour-kum oru neela strip, ella hours-kum oru strip, matha ovvonnukum oru strip. Ippo rendu strip mattum padichutu, matha moona vittuduranga. Badhil romba seekiram varudhu.',
    },
    computer: {
      en: 'The report needs only the colour and the hours. But the warehouse reads whole rows, with the day, the name and the size too. So now it keeps all the values of one column together. This is called column storage. The report reads two columns and leaves out the other three. The answer comes much sooner. The app still saves row by row, because it works with one row at a time.',
      ta: 'Report-ku colour-um hours-um mattum thaan venum. Aana warehouse muzhu row-a padikudhu, naal, peru, size ellam serthu. So ippo oru column oda value ellathaiyum onna vechukudhu. Idhuku peru column storage. Report rendu column mattum padichutu, matha moona vittududhu. Badhil romba seekiram varudhu. App innum row row-a thaan save pannudhu, yen na adhuku oru nerathula oru row thaan venum.',
    },
  },
  {
    title: 'Today is not in the big book yet',
    shop: {
      en: 'Today the pink cycles were out for many hours. In the afternoon Gopi asks again, but today’s lines are only in Sudha’s book. The big book ends with yesterday, so his answer is still blue. In the evening the sheet goes up, and he writes in all the new lines together, one strip after the other. Then he asks once more, and now the answer is pink.',
      ta: 'Inaiku pink cycle ellam romba neram veliya ponuchu. Madhiyam Gopi marubadi kekuranga. Aana inaiku ezhudhina line ellam Sudha book la mattum thaan iruku. Big book la nethu varaikum thaan iruku, so avanga badhil innum blue. Saayandhiram sheet mela pogudhu, pudhu line ellathaiyum onna, strip strip-a ezhudhuranga. Apram innoru thadava kekuranga, ippo badhil pink.',
    },
    computer: {
      en: 'Today the pink cycles were out for many hours. In the afternoon the report runs again, but today’s rows are only in the database of the app. The warehouse ends with yesterday, so the answer is still blue. In the evening all the new rows come in one go. This is called a batch. Then the report runs once more, and now the answer is pink. So a report can be some hours old.',
      ta: 'Inaiku pink cycle ellam romba neram veliya ponuchu. Madhiyam report marubadi odudhu. Aana inaiku save aana row ellam app oda database la mattum thaan iruku. Warehouse la nethu varaikum thaan iruku, so badhil innum blue. Saayandhiram pudhu row ellam ore thadavaila varudhu. Idhuku peru batch. Apram report innoru thadava odudhu, ippo badhil pink. So report konja neram pazhasa irukalam.',
    },
  },
  {
    title: 'Hours or minutes?',
    shop: {
      en: 'Now there is a second shop near the school, and Vasu works there. In the evening both shops send their sheet. But Sudha writes hours, and Vasu writes minutes. Gopi writes it all in as it is, and reads 60 minutes as 60 hours. So green wins, and that is wrong. He crosses out these lines. Then he puts a small desk in between. There Vasu changes each 60 to 1, and only then the sheet goes up. Now the answer is pink.',
      ta: 'Ippo school pakkathula rendavadha oru shop, anga Vasu vela seiyuranga. Saayandhiram rendu shop-um sheet anuppudhu. Aana Sudha hours nu ezhudhuranga, Vasu minutes nu ezhudhuranga. Gopi appadiye ezhudhidranga, 60 minutes-a 60 hours nu padikuranga. So green jeyikudhu, adhu thappu. Andha line-a adichuduranga. Apram naduvula oru chinna desk podranga. Anga Vasu ovvoru 60-aiyum 1 nu maathuvanga, apram thaan sheet mela pogum. Ippo badhil pink.',
    },
    computer: {
      en: 'Now there is a second app, made for schools, and in the evening both send their rows. But one saves hours, and the other saves minutes. The warehouse takes the rows as they are, and the report reads 60 minutes as 60 hours. So green wins, and that is wrong. These rows are deleted. Now a small program sits in between. It takes the rows out, makes them all alike, and only then loads them into the warehouse. Extract, transform, load: this is called ETL.',
      ta: 'Ippo school-kaaga rendavadha oru app iruku, saayandhiram rendum row anuppudhu. Aana onnu hours nu save pannudhu, innonnu minutes nu save pannudhu. Warehouse appadiye vaangikudhu, report 60 minutes-a 60 hours nu padikudhu. So green jeyikudhu, adhu thappu. Andha row ellam delete aagudhu. Ippo naduvula oru chinna program. Adhu row-a eduthu, ellathaiyum ore maari maathi, apram thaan warehouse la podum. Extract, transform, load: idhuku peru ETL.',
    },
  },
  {
    title: 'A box for everything else',
    shop: {
      en: 'A photo cannot go into the big book, because there is no strip for it. So photos, bills and drawings all go into a big box, just as they are. Only the day is written on them. Now Gopi sees that Day 2 was very quiet. Why? The big book does not say. So he looks in the box at the things from Day 2, and a photo shows heavy rain.',
      ta: 'Photo-va big book la vekka mudiyadhu, adhuku strip illa. So photo, bill, drawing ellam appadiye oru periya box la pogudhu. Endha naal nu mattum mela ezhudhi irukum. Ippo Gopi paakuranga, Day 2 la romba kammi per thaan vandhirukanga. Yen? Big book la adhu illa. So box la Day 2 oda porul ellam paakuranga. Oru photo la periya mazhai theriyudhu.',
    },
    computer: {
      en: 'A photo cannot go into the warehouse, because there is no column for it. So photos, bills and drawings are all saved as files in one big place, just as they are. Only the day and the kind, such as photo or bill, are written on them. This is called a data lake. The report shows that Day 2 was very quiet. Why? The warehouse does not say. But one of the files from Day 2 is a photo, and it shows heavy rain.',
      ta: 'Photo-va warehouse la vekka mudiyadhu, adhuku column illa. So photo, bill, drawing ellam file-a, appadiye oru periya edathula save aagudhu. Endha naal, photo-va bill-a nu mattum mela irukum. Idhuku peru data lake. Day 2 la romba kammi per nu report kaatudhu. Yen? Warehouse la adhu illa. Aana Day 2 oda file la oru photo iruku, adhula periya mazhai theriyudhu.',
    },
  },
  {
    title: 'You use this every day',
    shop: {
      en: 'Some weeks later the holidays begin. Vasu’s shop near the school is closed, so all the children come to Sudha, and she writes line after line. At the same time, Gopi asks his big questions in the room above. The two do not disturb each other, and nobody gives up. In the evening her sheet goes straight up. It has hours already, so nothing must be changed.',
      ta: 'Konja vaaram kazhichu school leave aarambikudhu. School pakkathula irukura Vasu shop close, so pasanga ellarum Sudha kitta varanga, avanga line mela line ezhudhuranga. Adhe nerathula mela Gopi avanga periya kelvi ellam kekuranga. Rendu perukum oruthar-aala innoruthar-ku thondharavu illa, yaarum kaduppu aagi pogala. Saayandhiram avanga sheet neraa mela pogum. Adhula munnadiye hours thaan iruku, so edhuvum maatha vendam.',
    },
    computer: {
      en: 'Think of a payment app. You pay for a cup of tea, and that is one small job. “On which day did people pay the most this year?” is a big question. Many companies keep the two apart: small requests go to the database of the app, and reports go to a warehouse. You see it here too. Some weeks later there are holidays, so the school app is off. The rows of the first app have hours already, and go straight in.',
      ta: 'Oru payment app-a nenachu paaru. Nee tea-ku pay pannuna, adhu oru chinna vela. “Indha varusham endha naal romba adhigama pay panninanga?” idhu periya kelvi. Niraya company rendaiyum thani thaniya vechirukum: chinna request app oda database-ku, report warehouse-ku. Inga kooda adhe thaan. Konja vaaram kazhichu leave vandhuduchu, so school app off. Mudhal app oda row la munnadiye hours thaan iruku, so neraa ulla pogudhu.',
    },
  },
]

export const tryIt = {
  title: 'Now it is your turn',
  shop: {
    en: 'Now both books are yours. First Sudha answers the big question herself. Let more children come, and see who gives up. Then let Gopi answer it at home. Try lines and strips in the big book, and choose when the new lines go up. Can you get an answer that is quick and also has today in it?',
    ta: 'Ippo rendu book-um unnodadhu. Mudhal-la periya kelviku Sudha-ve badhil solluranga. Innum niraya pasangala vara vei, yaar kaduppu aagi poranga nu paaru. Apram Gopi veetla badhil sollattum. Big book la line, strip rendum try pannu, pudhu line eppo mela poganum nu mudivu pannu. Seekirama vara, inaiku nadandhadhaiyum serndha badhil unnaala vaanga mudiyuma?',
  },
  computer: {
    en: 'Now both databases are yours. First the database of the app answers the big question itself. Send more requests, and see which ones fail. Then let the data warehouse answer it. Try row storage and column storage there, and choose when the new rows go in. Can you get an answer that is quick and also has today in it?',
    ta: 'Ippo rendu database-um unnodadhu. Mudhal-la periya kelviku app oda database-e badhil solludhu. Innum niraya request anuppu, edhu fail aagudhu nu paaru. Apram data warehouse badhil sollattum. Anga row storage, column storage rendum try pannu, pudhu row eppo poganum nu mudivu pannu. Seekirama vara, inaiku nadandhadhaiyum serndha badhil unnaala vaanga mudiyuma?',
  },
}

export const recap = {
  line: {
    en: 'Keep the small daily jobs and the big questions apart: one database for the daily work, and a second place, made for reports.',
    ta: 'Chinna dhinasari velaiyaiyum periya kelviyaiyum thani thaniya vei: dhinasari velaiku oru database, report-ku nu innoru edam.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'Big reports make your app slow, or a report needs data from more than one app, or you want to ask questions about many years.',
        ta: 'Periya report-naala app slow aagudhu na, oru report-ku onnuku melpatta app oda data venum na, illana pala varusham pathi kelvi kekanum na.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'The app is small, and a report is ready in a moment. If a report takes long, but nobody minds, and it only disturbs the app, a read replica from the Replication topic can be enough.',
        ta: 'App chinnadhu, report oru nodi la vandhududhu na. Report-ku neram aana paravala, aana app-ku thondharavaa iruku na, Replication topic la paatha read replica-ve podhalam.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'The app stays quick while a big report runs. Column storage gives the report its answer sooner. Data from many apps stands together, so one question can cover all of it.',
        ta: 'Periya report odum bodhum app fast-a irukum. Column storage-naala report-ku badhil seekiram varum. Niraya app oda data ore edathula iruku, so ore kelvi la ellathaiyum paakalam.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'There is one more system to pay for and to look after. The copy must be moved and cleaned again and again. And with a copy in the evening, a report does not know about today yet.',
        ta: 'Innoru system, adhuku selavum iruku, paathukavum venum. Data-va thirumba thirumba copy panni, sari pannanum. Saayandhiram mattum copy panna, inaiku nadandhadhu report-ku theriyadhu.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'For the daily work: PostgreSQL, MySQL and SQL Server. As a data warehouse: Snowflake, Google BigQuery, Amazon Redshift and ClickHouse. For a data lake: object storage such as Amazon S3, with Apache Spark to read it.',
        ta: 'Dhinasari velaiku: PostgreSQL, MySQL, SQL Server. Data warehouse-ku: Snowflake, Google BigQuery, Amazon Redshift, ClickHouse. Data lake-ku: Amazon S3 maari object storage, adha padikka Apache Spark.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'Which of these is a big question for a report (OLAP)?',
    options: [
      'Save the cycle that Anu takes now',
      'Which colour was out for the most hours this year?',
    ],
    right: 1,
    why: { en: 'It needs every row of the year. Saving one ride needs only one row.', ta: 'Adhuku varusham muzhukka irukura ella row-um venum. Oru ride-a save panna ore oru row podhum.' },
  },
  {
    q: 'Why does column storage make such a report quicker?',
    options: [
      'It reads only the columns that the question needs',
      'It leaves out the old rows',
    ],
    right: 0,
    why: { en: 'Remember step 4: two strips were read, and three were left out. No line was missing.', ta: 'Step 4 nyabagam iruka? Rendu strip mattum padichu, moona vittutanga. Endha line-um vidupadala.' },
  },
  {
    q: 'The warehouse gets new rows only in the evening. You run a report in the afternoon. What is missing?',
    options: [
      'Nothing is missing',
      'The rows of last year',
      'The rows of today',
    ],
    right: 2,
    why: { en: 'In step 5 the answer was still blue, because today was not in the big book yet.', ta: 'Step 5 la badhil innum blue thaan, yen na inaiku nadandhadhu innum big book la illa.' },
  },
  {
    q: 'You want to keep photos and bills just as they are, and decide later what to do with them. Where do they go?',
    options: [
      'Into a data lake',
      'Into the columns of a data warehouse',
    ],
    right: 0,
    why: { en: 'A lake takes every kind of file. A warehouse wants a column for each thing first.', ta: 'Lake endha maari file-aiyum vaangikum. Warehouse-ku mudhal-la ovvonnukum oru column venum.' },
  },
]
