// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.
const words = (en, ta) => ({ en, ta })

export const steps = [
  {
    title: 'The board saves the walk',
    shop: words(
      'Murugan is the timekeeper of a small bus stand. He makes a phone call for every question, so each answer takes a while. But near the gate there is a board with the time of every bus. Most people read it and go. Each row has a small clock. When the clock runs out, Kannan wipes the row. Then one person walks to Murugan, and Kannan writes the new time.',
      'Oru chinna bus stand. Murugan thaan time keeper. Ovvoru kelvikum avanga phone panni kekkanum, so badhil solla konjam neram aagum. Aana gate pakkathula oru board la ella bus time-um iruku. Mukkalvaasi per adha padichutu poiduvanga. Ovvoru row-kum oru chinna clock. Neram mudinja, Kannan andha row-a azhichiduvanga. Apram oruthar Murugan kitta poi kekuranga, Kannan pudhu time-a ezhudhuvanga.'),
    computer: words(
      'This is a bus app. The database works a while for every question. But the cache has a copy of the time of every bus. Most requests get this copy and are done. Each copy has a time limit. When it is over, the copy is deleted. Then one request goes to the database, and the app puts the new time in the cache.',
      'Idhu oru bus app. Ovvoru kelvikum database konja neram vela seiyanum. Aana cache la ella bus time-um copy-a iruku. Mukkalvaasi request-ku andha copy-e podhum. Ovvoru copy-kum oru time limit iruku. Adhu mudinja, copy delete aagidum. Apram oru request database-ku poi kekudhu, app pudhu time-a cache la podudhu.'),
  },
  {
    title: 'One row is wiped, and everybody runs',
    shop: words(
      'This evening most people want Bus 5. Its clock runs out, and Kannan wipes the row. The next person finds nothing and walks to Murugan. So does the next one, and the next. They all stand in line with the same question. Soon the row is on the board again. But Murugan still has to answer everybody in the line, one after another.',
      'Innaiku saayandhiram mukkalvaasi perukku Bus 5 thaan venum. Adhoda neram mudinjudhu, Kannan andha row-a azhikuranga. Adutha aal vandhu paakuranga, row kaali, so Murugan kitta nadakuranga. Adutha aalum appadiye, adhuku adutha aalum appadiye. Ellarum adhe kelviyoda line la nikkuranga. Konja nerathula row thirumba board la vandhududhu. Aana line la irukura ellarukum Murugan innum oruthar pinnadi oruthara badhil sollanum.'),
    computer: words(
      'This evening most requests want Bus 5. The time limit of its copy is over, and the copy is deleted. Every request that comes now finds nothing and goes to the database. All of them ask the same question. This is called a cache stampede. Soon the copy is there again, but the database still has to answer every request that waits.',
      'Innaiku saayandhiram mukkalvaasi request-ku Bus 5 thaan venum. Adhoda time limit mudinjudhu, copy delete aagudhu. Ippo vara ovvoru request-um cache la edhuvum illa nu paathu database-ku pogudhu. Ellame adhe kelvi thaan. Idhuku peru cache stampede. Konja nerathula copy thirumba vandhududhu, aana wait pannura ella request-kum database innum badhil sollanum.'),
  },
  {
    title: 'One goes, the others wait',
    shop: words(
      'The row of Bus 5 is wiped again. But now Kannan has a rule: “One of you goes. The others wait here.” One person walks to Murugan and brings the time back. Kannan writes it on the board and calls out the new time, so everybody who waited hears it at the same moment. Murugan had to answer only once.',
      'Bus 5 row marubadiyum azhinjidudhu. Aana ippo Kannan oru rule vechirukanga: “Oruthar mattum ponga. Mathavanga inga wait pannunga.” Oruthar Murugan kitta poi time-a kettutu varanga. Kannan adha board la ezhudhi, pudhu time-a sathama solluranga. Wait pannavanga ellarukum ore nerathula kekudhu. Murugan ore oru thadava thaan badhil sonnanga.'),
    computer: words(
      'The copy of Bus 5 is deleted again. But now the app lets only one request go to the database. The others wait. When the answer is in the cache, all of them get it at the same moment. The database had to answer only once. The first request holds a lock, which means “I am on it, please wait”.',
      'Bus 5 copy marubadiyum delete aagudhu. Aana ippo app ore oru request-a mattum database-ku vidudhu. Matha request wait pannudhu. Badhil cache-ku vandha udane, ellathukum ore nerathula kidaikudhu. Database ore oru thadava thaan badhil sollichu. Mudhal request kitta oru lock iruku. Lock na “naan paathukuren, konjam wait pannu” nu artham.'),
  },
  {
    title: 'All the rows go at once',
    shop: words(
      'When the bus stand opened, Kannan wrote all six rows in one go and set all six small clocks the same. So now all six clocks run out at the same moment, and the whole board is empty. For each bus only one person walks. But that is still six people at Murugan’s window. The last row comes back only after a long time, and many people stand and wait.',
      'Bus stand open aana bodhu, Kannan aaru row-aiyum onna ezhudhi, ellathukum ore neram kuduthanga. So ippo aaru row-kum ore nerathula neram mudiyudhu, board full-a kaali. Ovvoru bus-kum oruthar thaan nadakuranga. Aanalum Murugan jannal kitta aaru per! Kadaisi row vara romba neram aagudhu, neraya per ninnu wait pannuranga.'),
    computer: words(
      'When the app started, it put all six copies in the cache at once, with the same time limit. So all six are deleted at the same moment, and the cache is empty. Only one request for each bus goes to the database. But that is still six at once. This is called a cache avalanche. In a big app it can be a hundred thousand copies.',
      'App start aana bodhu, aaru copy-aiyum onna cache la pottuchu, ellathukum ore time limit. So aarum ore nerathula delete aagudhu, cache kaali. Ovvoru bus-kum oru request thaan database-ku pogudhu. Aanalum onna aaru request! Idhuku peru cache avalanche. Periya app la idhu oru latcham copy-a kooda irukalam.'),
  },
  {
    title: 'A different clock for each row',
    shop: words(
      'Kannan writes all six rows in one go again. But now he sets each small clock differently. One row may stay for a short while, another one longer. So one row is wiped, and a little later another one. Each time one person walks, and Murugan is free when they come. The board is never empty.',
      'Kannan marubadiyum aaru row-aiyum onna ezhudhuranga. Aana ippo ovvoru row-kum vera vera neram kudukuranga. So oru row azhiyum, konja neram kazhichu innoru row. Ovvoru thadavaiyum oruthar thaan poranga, avanga varum bodhu Murugan free-a irukanga. Board eppovum full-a kaali aagala.'),
    computer: words(
      'The app puts all six copies in the cache at once again. But now each copy gets a different time limit. So one copy is deleted, and a little later another one. The database gets one question at a time. This small random difference is called jitter. In a real app it is only a small part of the time limit.',
      'App marubadiyum aaru copy-aiyum onna cache la podudhu. Aana ippo ovvoru copy-kum vera vera time limit. So oru copy delete aagum, konja neram kazhichu innonnu. Database-ku ore nerathula oru kelvi thaan varudhu. Indha chinna random vithyasathuku peru jitter. Nijamana app la idhu time limit la oru chinna pangu thaan.'),
  },
  {
    title: 'Buses that are not there',
    shop: words(
      'In the town an old bus list still hangs on a wall. It has the numbers 11 to 14, but these buses stopped long ago. People ask for them. The board has no such row, so one person walks. Murugan says “No such bus”, and Kannan has nothing to write. So for the next person it starts again. Now the row of Bus 2, a real bus, is wiped too. The person who walks for it must stand in line behind the ones with old numbers.',
      'Ooru kulla oru pazhaya bus list innum sevuthula thongudhu. Adhula 11 la irundhu 14 varaikum number iruku, aana andha bus ellam eppovo ninnu pochu. Aanalum sila per adha kekuranga. Board la andha row illa, so oruthar nadakuranga. Murugan “Andha bus-e illa” nu solluranga, Kannan ezhudha edhuvum illa. So adutha aal-ku marubadiyum mudhal la irundhu. Ippo nijamana Bus 2 row-um azhinjidudhu. Adhukaaga nadakuravar, pazhaya number kekuravangaluku pinnadi line la nikkanum.'),
    computer: words(
      'An old link on another website still has the numbers 11 to 14, but these buses stopped long ago. The cache has no copy of them, so a request goes to the database. It says “No such bus”, and the app saves nothing. So for the next request it starts again. When the copy of the real Bus 2 is deleted, its request must wait behind them. The old question goes through the cache every time, as if there were no cache. This is called cache penetration.',
      'Vera oru website la irukura pazhaya link la 11 la irundhu 14 varaikum number iruku, aana andha bus ellam eppovo ninnu pochu. Cache la adhoda copy illa, so request database-ku pogudhu. Adhu “Andha bus-e illa” nu sollum, app edhaiyum save pannala. So adutha request-ku marubadiyum mudhal la irundhu. Nijamana Bus 2 copy delete aana, adhoda request andha pazhaya number request-ku pinnadi wait pannanum. Cache-e illadha maari, pazhaya kelvi ovvoru thadavaiyum adha thaandi poidudhu. Idhuku peru cache penetration.'),
  },
  {
    title: 'Write down “No such bus”',
    shop: words(
      'Now Kannan writes that down too. At the bottom of the board there is a new row: “No: 11, 12, 13, 14”. Each old number needs one walk. After that people read it on the board and go. Soon Murugan has time again. This row has a clock too, because one day there may be a new Bus 11.',
      'Ippo Kannan adhaiyum ezhudhi vekuranga. Board oda adiyila oru pudhu row: “No: 11, 12, 13, 14”. Ovvoru pazhaya number-kum oru nadai thaan. Adhuku apram ellarum board laye padichutu poiduranga. Konja nerathula Murugan-ku marubadiyum neram kidaikudhu. Indha row-kum clock iruku, yen na oru naal pudhusa Bus 11 varalam.'),
    computer: words(
      'Now the app saves the “no” in the cache too. Each old number needs one question to the database. After that the cache itself says “No such bus”. Soon the database has time again. This is called negative caching. The “no” gets a time limit too, because one day there may be a new Bus 11.',
      'Ippo app “illa” ngura badhil-aiyum cache la podudhu. Ovvoru pazhaya number-kum database-ku oru kelvi thaan. Adhuku apram cache-e “Andha bus-e illa” nu sollidum. Konja nerathula database-ku marubadiyum neram kidaikudhu. Idhuku peru negative caching. Andha “illa”-kum oru time limit iruku, yen na oru naal pudhusa Bus 11 varalam.'),
  },
  {
    title: 'Everybody wants the same row',
    shop: words(
      'The bus stand is bigger now. The left board has buses 1 to 3, the right one has buses 4 to 6. Today most people want Bus 5. The row is there, and Murugan has nothing to do. Kannan calls out only new times, so everybody must read it. But only three people fit in front of a board, and a line grows at the right one. Then Kannan writes Bus 5 on the left board too. Now people use both, and the line gets short.',
      'Bus stand ippo perusa aagiduchu. Left board la bus 1 la irundhu 3, right board la bus 4 la irundhu 6. Innaiku mukkalvaasi perukku Bus 5 thaan venum. Row anga iruku, Murugan-ku velaiye illa. Kannan pudhu time-a mattum thaan sathama solluvanga, so ellarum padichu thaan aaganum. Aana oru board munnadi moonu per thaan nikka mudiyum, so right board la line neelama aagudhu. Apram Kannan Bus 5-a left board layum ezhudhuranga. Ippo rendu board-um use aagudhu, line chinnadha aagudhu.'),
    computer: words(
      'The app is bigger now, and its cache is on two servers. Cache 1 has buses 1 to 3, Cache 2 has buses 4 to 6. Today most requests want Bus 5. The copy is there, and the database has nothing to do. But Cache 2 gets more requests than it can answer. The name of a copy is its key, and a key that very many want at once is a hot key. Then the app puts Bus 5 in Cache 1 too, and both share the work.',
      'App ippo perusa aagiduchu, so adhoda cache rendu server la pirinju iruku. Cache 1 la bus 1 la irundhu 3, Cache 2 la bus 4 la irundhu 6. Innaiku mukkalvaasi request-ku Bus 5 thaan venum. Copy anga iruku, database-ku velaiye illa. Aana Cache 2 samaalikuradha vida adhigam request varudhu. Cache la oru copy oda peru thaan key. Romba neraya per onna kekura key-ku peru hot key. Ippo adhu Bus 5. Apram app Bus 5-a Cache 1 layum podudhu, rendum velaiya pirichukudhu.'),
  },
  {
    title: 'You use this every day',
    shop: words(
      'Tomorrow is Pongal, and everybody goes home to their village. Kannan is ready. Bus 5 is on both boards, and every small clock is set differently. When a row is wiped, one person goes and the others wait. Whoever asks for the old Bus 11 reads the answer on the board. So Murugan stays calm, although the bus stand is full.',
      'Naalaiku Pongal, ellarum sondha oorukku kelambitanga. Kannan ready! Bus 5 rendu board layum iruku, ovvoru row-kum vera vera neram. Oru row azhinja, oruthar poranga, mathavanga wait pannuranga. Pazhaya Bus 11-a kekuravanga board laye badhil-a padichutu poiduranga. So bus stand full-a koottam irundhalum Murugan nimmadhiya irukanga.'),
    computer: words(
      'It is the same on exam results day. In a cricket final everybody opens the same score at the same moment. That is a hot key, and a stampede if its copy is deleted just then. On results day many people open the page before the results are out. The answer “not yet” must be in the cache too, for a short time. Good apps plan all this before the crowd comes.',
      'Exam results varra naal idhe kadhai thaan. Cricket final la ellarum ore nerathula ore score-a paakuranga. Adhu oru hot key, andha neram paathu copy delete aana stampede. Results varradhuku munnadiye neraya per andha page-a open pannuvanga. “Innum varala” ngura badhil-um konja neram cache la irukanum. Nalla app ellam koottam varadhuku munnadiye idha plan pannidum.'),
  },
]

export const tryIt = {
  title: 'Now it is your turn',
  shop: words(
    'Now you are Kannan. Bring the Pongal crowd, wipe the row of Bus 5, or let people come with the old bus list. Then switch your rules on and off. When does the line at Murugan’s window grow? And when does it grow in front of a board?',
    'Ippo nee thaan Kannan. Pongal koottatha varavai, Bus 5 row-a azhi, illana pazhaya bus list-oda aalunga varattum. Apram un rules-a on panni off panni paaru. Murugan jannal la eppo line neelama aagudhu? Board munnadi eppo aagudhu?'),
  computer: words(
    'Now the app is yours. Send many more requests, delete the copy of Bus 5, or let requests come from the old link. Then switch the protections on and off. When do requests pile up at the database? And when at one cache?',
    'Ippo app unnodadhu. Innum neraya request anuppu, Bus 5 copy-a delete pannu, illana pazhaya link la irundhu request varattum. Apram ovvoru protection-aiyum on panni off panni paaru. Database la eppo request serndhutte pogudhu? Ore oru cache la eppo?'),
}

export const recap = {
  line: words(
    'A cache protects the database. When copies are gone all at once, were never there, or everybody wants the same one, that protection breaks. So plan for it before the crowd comes.',
    'Cache thaan database-a kaapathudhu. Copy ellam onna kaali aana, copy-e eppovum illana, illa ellarum ore copy-a ketta, andha paadhukaapu udaiyum. So koottam varadhuku munnadiye plan pannu.'),
  points: [
    { head: 'Use it when', body: words(
      'Many people read the same data, and the database alone could not carry them. Then an empty cache can stop the whole app.',
      'Neraya per adhe data-va padikuranga, database thaniya adha thaanga mudiyadhu na. Appo cache kaali aana, app-e ninnudalam.') },
    { head: 'You may not need it when', body: words(
      'The database can answer everybody even without the cache. Then an empty cache only makes things a little slower.',
      'Cache illama kooda database-e ellarukum badhil solla mudiyum na. Appo cache kaali aana, konjam slow aagum, avlo thaan.') },
    { head: 'What you gain', tone: 'gain', body: words(
      'The database gets few questions, even at the worst moment. The app stays open when a copy is deleted, when the cache is empty, or when everybody wants the same thing.',
      'Romba mosamana nerathula kooda database-ku konjam kelvi thaan varum. Copy delete aanalum, cache kaali aanalum, ellarum onnaiye kettalum app odum.') },
    { head: 'What it costs', tone: 'cost', body: words(
      'Each protection is more code and can go wrong itself. Some requests must wait, some get an old answer, and some are sent away.',
      'Ovvoru protection-um innum konjam code, adhuve kooda thappa pogalam. Sila request wait pannanum, silarukku pazhaya badhil kidaikum, silara thirumbi anuppanum.') },
    { head: 'Tools people use', body: words(
      'NGINX and HybridCache for .NET can let one request go while the others wait. Caffeine for Java can renew a copy while the old one is still used. Redis can help to find hot keys. It also has a Bloom filter, a very small summary of all real keys.',
      'NGINX, .NET oda HybridCache rendum oru request-a anuppi mathadha wait panna vekum. Java oda Caffeine, pazhaya copy use aagum bodhe pudhusa edukum. Hot key-a kandupidika Redis help pannum. Adhula Bloom filter-um iruku, adhu ella nijamana key oda romba chinna summary.') },
  ],
}

export const quiz = [
  {
    q: 'One popular copy is deleted, and a thousand requests ask the database for it. What helps most?',
    options: ['A second copy of the database', 'One request goes, the others wait for its answer', 'A longer wait in front of the database'],
    right: 1,
    why: words('In step 3 only one person walked, and everybody got the same answer.', 'Step 3 la oruthar mattum thaan nadandhanga, ellarukum adhe badhil kidaichudhu.'),
  },
  {
    q: 'All copies are deleted at the same moment, again and again. What is the likely reason?',
    options: ['All of them got the same time limit at the same moment', 'The cache is too fast', 'Everybody wants the same copy'],
    right: 0,
    why: words('It is step 4. In step 5 each small clock was set differently, and the board was never empty.', 'Idhu step 4 kadhai. Step 5 la ovvoru row-kum vera vera neram, so board full-a kaali aagave illa.'),
  },
  {
    q: 'Many requests ask for a product that does not exist. Why does a normal cache not help?',
    options: ['The product is too big', 'The cache is full', 'There is nothing to save, so every request goes to the database'],
    right: 2,
    why: words('It is like the old Bus 11 in step 6. In step 7 Kannan wrote down the “no”, and it was quiet.', 'Step 6 la vandha pazhaya Bus 11 maari thaan. Step 7 la Kannan “illa” nu ezhudhi vechanga, prachana mudinjudhu.'),
  },
  {
    q: 'One key (such as “Bus 5”) is so popular that its cache server cannot keep up. What helps?',
    options: ['Put the same copy on more than one cache server', 'Give the copy a shorter time limit', 'Move other keys to a new cache server'],
    right: 0,
    why: words('In step 8 the line got short only when Bus 5 was on both boards. Moving the other buses away would leave Bus 5 on one board.', 'Step 8 la Bus 5 rendu board layum vandha apram thaan line chinnadha aachu. Matha bus-a nagathinaalum, Bus 5 innum ore board la thaan irukum.'),
  },
]
