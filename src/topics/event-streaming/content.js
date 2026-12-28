// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    title: 'Each ball is called only once',
    shop: {
      en: 'A tea shop stands behind the wall of a cricket ground, so the customers cannot see the match. Divya looks over the wall and calls each ball once: “Four!” “Out!” Arun adds up the runs on a board, and Banu counts the outs. But Arun also serves the tea. He does not hear a six, and from then on his board is wrong.',
      ta: 'Cricket ground suvaru pinnadi oru tea kadai. Customers-ku match theriyadhu. So Divya suvaru mela etti paathu, ovvoru ball-aiyum ore oru thadava kathi solluvanga: “Four!” “Out!” Arun board la run kootuvanga, Banu evlo per out nu ennuvanga. Aana Arun thaan tea-um kudukuranga. Oru six avanga kaadhula vizhala, appo irundhu avanga board thappu.',
    },
    computer: {
      en: 'A score app has the same trouble. A phone at the ground sends each ball to two small programs, called services. Runs adds up the runs, and Outs counts the outs. The phone sends each ball only once, and nobody keeps it. Runs stops for a moment and misses a six. From then on its number is wrong.',
      ta: 'Oru score app-kum idhe thondharavu thaan. Ground la irukura oru phone, ovvoru ball-aiyum rendu chinna program-ku anuppum. Adhuku peru service. Runs service run-a kootum, Outs service evlo per out nu ennum. Phone ore oru thadava thaan anuppum, adha yaarum save pannala. Runs konja neram ninnuduchu, oru six miss aachu. Appo irundhu adhoda number thappu.',
    },
  },
  {
    title: 'Write it on a long paper',
    shop: {
      en: 'Now Divya does not call. She writes each ball on a long paper on the wall. Each ball gets a number, and a new one always goes to the end. Nothing is rubbed out. Arun and Banu read the same paper. When they have read a ball, it still stays there.',
      ta: 'Ippo Divya kathi solradhu illa. Suvathula oru neela paper, adhula ovvoru ball-aiyum ezhudhuranga. Ovvoru ball-kum oru number, pudhusu eppovum kadaisila thaan varum. Edhaiyum azhika maatanga. Arun-um Banu-vum adhe paper-a thaan padikuranga. Padichu mudichalum, andha ball angaye thaan irukum.',
    },
    computer: {
      en: 'Now the phone writes each ball into a log. A log is a long list, and new things are only added at the end. One thing that happened, such as one ball, is called an event. Runs and Outs read the same events. In a message queue, a message goes away when the work is done. Here it stays.',
      ta: 'Ippo phone ovvoru ball-aiyum oru log la ezhudhudhu. Log na oru neela list, pudhusu ellam kadaisila mattum thaan serum. Nadandha oru vishayam, udharanathuku oru ball, adhuku peru event. Runs-um Outs-um adhe event-a thaan padikudhu. Message queue la velai mudinja message poidum. Inga adhu angaye irukum.',
    },
  },
  {
    title: 'Everyone has their own place',
    shop: {
      en: 'Arun and Banu each have a clip on the paper. The clip shows which ball they read next. Now Arun serves tea, and his clip stays where it is. Divya writes on, and Banu reads on. Then Arun comes back, starts at his clip, and quickly reads what he missed. His board is right again.',
      ta: 'Arun-kum Banu-kum paper la aaluku oru clip. Adutha padika vendiya ball edhu nu andha clip kaatum. Ippo Arun tea kuduka poranga, avanga clip angaye iruku. Divya ezhudhitte irukanga, Banu padichitte irukanga. Arun thirumbi vandhu, clip irukura edathula irundhu miss aana ball ellam seekirama padikuranga. Board marubadi correct aagudhu.',
    },
    computer: {
      en: 'Runs and Outs each keep the number of the event that they read next. This number is called the offset. Now Runs stops for some time, and its offset stays the same. Then it starts at its offset, and quickly reads what it missed. The phone writes, so it is the producer. The services read, so they are the consumers.',
      ta: 'Runs-um Outs-um, adutha padika vendiya event oda number-a thani thaniya vechirukum. Andha number-ku peru offset. Ippo Runs konja neram nikkudhu, offset maaradhu. Apram adhe offset la irundhu aarambichu, miss aana event ellam seekirama padikudhu. Phone ezhudhudhu, so adhu producer. Service ellam padikudhu, so adhu consumer.',
    },
  },
  {
    title: 'A new reader comes late',
    shop: {
      en: 'The match is half over, and a customer asks, “How many sixes?” Nobody counted them. So Chitra starts now. She puts a new clip on ball 1, and quickly reads all the old balls. Soon she is at the end of the paper, like Arun and Banu. Divya does the same work as before.',
      ta: 'Paadhi match mudinjiduchu. Oru customer, “Ethana six?” nu kekuranga. Adha yaarum ennala. So Chitra ippo aarambikuranga. Ball 1 la oru pudhu clip pottu, pazhaya ball ellam seekirama padikuranga. Konja nerathula Arun, Banu maari avangalum paper kadaisiku vandhuduvanga. Divya-ku eppovum irundha adhe velai thaan.',
    },
    computer: {
      en: 'The app must show the sixes now. So a new service, Sixes, starts at event 1 and quickly reads all the old events. The phone does not change. In simple publish and subscribe, a new reader gets only new messages. Here everything is kept in order, to read now or later. This is called event streaming.',
      ta: 'Ippo app la six-um kaatanum. So Sixes nu oru pudhu service, event 1 la irundhu aarambichu, pazhaya event ellam seekirama padikudhu. Phone la edhuvum maathala. Simple publish and subscribe la, pudhusa varavangaluku pudhu message mattum thaan. Inga ellam varisaiya save aagi iruku, ippovum padikalam, apramum padikalam. Idhuku peru event streaming.',
    },
  },
  {
    title: 'Read it all again',
    shop: {
      en: 'Arun has many customers today, so Deepak adds up the runs. He is new, and thinks that a six is 4 runs too. A customer tells him, “A six is six runs!” So he wipes the board, puts the clip back on ball 1, and counts everything again. Now the board is right. Banu does not have to do anything again.',
      ta: 'Inaiku Arun-ku neraya customer, so Deepak run kooturanga. Avanga pudhusu, six-kum 4 run thaan nu nenachutanga. Oru customer, “Six na aaru run!” nu solluranga. So Deepak board-a azhichutu, clip-a thirumba ball 1 la pottu, ellathaiyum marubadi kooturanga. Ippo board correct. Banu edhaiyum marubadi seiya vendam.',
    },
    computer: {
      en: 'Today Runs has new code, and the new code has a mistake. It adds only 4 runs for each six. The team corrects the code, sets the number to 0, and moves the offset back to event 1. Runs reads everything again, and now the number is right. This is called replay. Outs has its own offset, so it just goes on.',
      ta: 'Inaiku Runs service-ku pudhu code, adhula oru thappu. Ovvoru six-kum 4 run thaan kootudhu. Team code-a sari panni, number-a 0 aaki, offset-a thirumba event 1-ku maathuranga. Runs ellathaiyum marubadi padikudhu, ippo number correct. Idhuku peru replay. Outs-ku thani offset iruku, so adhu paatuku pogudhu.',
    },
  },
  {
    title: 'One paper for each match',
    shop: {
      en: 'Today there are three matches at once, and two friends help Divya. But there is only one paper, and only one person can write at its end. The others wait with slips in their hands. So they hang two more papers. The old balls stay on paper 1. From now on each match has its own paper, and all three write at the same time.',
      ta: 'Inaiku ore nerathula moonu match. Divya-ku rendu friends help pannuranga. Aana paper onnu thaan, adhoda kadaisila oruthar mattum thaan ezhudha mudiyum. Mathavanga kaila slip vechutu wait pannuranga. So innum rendu paper maaturanga. Pazhaya ball ellam paper 1 laye irukum. Ini ovvoru match-kum thani paper, moonu perum ore nerathula ezhudhuranga.',
    },
    computer: {
      en: 'Today three matches send events at once, and one log cannot take them quickly enough. They wait. So the log gets two more parts. Each part is called a partition, and the old events stay in partition 1. Each event has a key, here the match number. From now on, the same key always goes to the same partition, so each match stays in order.',
      ta: 'Inaiku moonu match ore nerathula event anuppudhu, oru log-aala adha vegama vaanga mudiyala. Event wait pannudhu. So log-ku innum rendu part serkuranga. Ovvoru part-kum peru partition, pazhaya event ellam partition 1 laye irukum. Ovvoru event-kum oru key iruku, inga adhu match number. Ini ore key eppovum ore partition-ku thaan pogum, so ovvoru match-um correct varisaila irukum.',
    },
  },
  {
    title: 'Share the reading',
    shop: {
      en: 'Now Arun must read three papers alone. He runs from one to the next, and more and more balls are not counted yet. Then two helpers come. Each of the three takes one paper, and reads only that one. Soon every ball is counted.',
      ta: 'Ippo Arun oruthare moonu paper padikanum. Onnula irundhu innonnuku odikitte irukanga, innum kootadha ball yeritte pogudhu. Apram rendu helper varanga. Moonu perum aaluku oru paper eduthu, adha mattum padikuranga. Konja nerathula ella ball-um kooti mudichuduvanga.',
    },
    computer: {
      en: 'Now one copy of Runs must read all three partitions. It cannot keep up, and more and more events wait to be read. This is called lag. Then two more copies start. Together the three are a consumer group. Each partition goes to one copy of the group, and soon the lag is gone.',
      ta: 'Ippo Runs service oda ore oru copy moonu partition-aiyum padikanum. Adhaala mudiyala, padikaadha event yeritte pogudhu. Idhuku peru lag. Apram innum rendu copy start aagudhu. Indha moonum serndha oru consumer group. Ovvoru partition-um group la oru copy-ku pogum, konja nerathula lag poidum.',
    },
  },
  {
    title: 'The wall is full',
    shop: {
      en: 'The wall has room for four rows. When a new row starts, Divya cuts off the oldest row. She does not ask who has read it. Arun serves tea, but he is back in time, and his next ball is still there. Later Chitra comes. Ball 1 is gone, so she can only start at the oldest ball on the wall.',
      ta: 'Suvathula naalu row-ku thaan edam. Pudhu row aarambikum bodhu, Divya romba pazhaya row-a vettiduvanga. Yaar padichanga nu keka maatanga. Arun tea kuduka poranga, aana correct time-ku thirumbi vandhutanga, avanga adutha ball innum iruku. Apram Chitra varanga. Ball 1 poiduchu, so suvathula irukuradhulaye romba pazhaya ball la irundhu thaan aarambika mudiyum.',
    },
    computer: {
      en: 'A log cannot grow for ever. So the oldest events are deleted after a set time, or when the log is too big. This is called retention. The log does not check who has read them. Runs stops, but it is back in time, and its next event is still there. Later Sixes starts. Event 1 is gone, so at best it can start at the oldest event that is left.',
      ta: 'Log-aala eppovum valandhutte iruka mudiyadhu. So oru kurippitta neram kazhichu, illana log romba perusa aana, pazhaya event delete aagum. Idhuku peru retention. Yaar padichanga nu log paakadhu. Runs konja neram nikkudhu, aana correct time-ku thirumbi vandhuduchu, adhoda adutha event innum iruku. Apram Sixes aarambikudhu. Event 1 poiduchu, so best case la, irukuradhulaye pazhaya event la irundhu aarambika mudiyum.',
    },
  },
  {
    title: 'You use this every day',
    shop: {
      en: 'Think of the evening of a cricket final. Divya took all the old posters off the wall, so today there is room for the whole match. She writes each ball once. Arun, Banu and Chitra read it, each for a different board. Grandfather comes late from work. He starts at ball 1, and reads the match as if it began just now.',
      ta: 'Cricket final nadakura saayangalam nenachu paaru. Divya suvathula irundha pazhaya poster ellam eduthutanga, so inaiku muzhu match-kum edam iruku. Ovvoru ball-aiyum ore oru thadava ezhudhuranga. Arun, Banu, Chitra moonu perum adha padikuranga, aaluku oru board. Thatha velai mudichu late-a varanga. Avanga ball 1 la irundhu, match ippo thaan aarambicha maari padikuranga.',
    },
    computer: {
      en: 'Think of the scores on your phone in a cricket final. Each ball is written once. For this match the log is set to delete nothing. Runs, Outs and Sixes read it for their own numbers. Story starts late, reads from event 1, and writes about the whole match. Apps that show a moving bus or a new payment can work like this too.',
      ta: 'Cricket final appo un phone la varura score-a nenachu paaru. Ovvoru ball-aiyum ore oru thadava thaan ezhudhum. Indha match-ku mattum, log edhaiyum delete panna koodadhu nu setting. Runs, Outs, Sixes moonum than number-kaaga adha padikum. Story service late-a aarambichu, event 1 la irundhu padichu, muzhu match pathi ezhudhum. Odura bus-a kaatura app, pudhu payment-a kaatura app kooda ippadi velai seiyalam.',
    },
  },
]

export const tryIt = {
  title: 'Now it is your turn',
  shop: {
    en: 'Now the tea shop is yours. Tap Arun, and he goes to serve tea. Tap again, and he comes back. Do this without the paper, and then with it. Let the wall keep only one row, and send Arun away for a long time. Then let him count again from the start.',
    ta: 'Ippo tea kadai unnodadhu. Arun-a tap pannu, avanga tea kuduka povanga. Marubadi tap panna thirumbi varuvanga. Idha mudhal-la paper illama, apram paper-oda paaru. Suvathula ore oru row mattum vechu, Arun-a romba neram anuppu. Apram avangala mudhal-la irundhu marubadi koota sollu.',
  },
  computer: {
    en: 'Now the log is yours. Tap Runs, and it stops. Tap again, and it starts. Do this without the log, and then with it. Let the log keep only a few events, and stop Runs for a long time. Then let it read again from the start.',
    ta: 'Ippo log unnodadhu. Runs-a tap pannu, adhu nikkum. Marubadi tap panna start aagum. Idha mudhal-la log illama, apram log-oda paaru. Log la konjam event mattum vechu, Runs-a romba neram niruthu. Apram adha mudhal-la irundhu marubadi padika vei.',
  },
}

export const recap = {
  line: {
    en: 'Event streaming keeps everything that happens in a log, in order. Each reader has its own place in it, and can read again.',
    ta: 'Event streaming la nadakuradhu ellam oru log la varisaiya save aagum. Padikura ovvoruthar-kum thani edam iruku, marubadiyum padikalam.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'New things happen all the time, many programs need them, and somebody may want to read the old ones again. Clicks, payments, places of cabs and values from machines are good examples.',
        ta: 'Pudhu vishayam nadandhutte iruku, adhu neraya program-ku venum, pazhayadha marubadi padika vendi varum na. Click, payment, cab irukura edam, machine anuppura number, idhellam nalla udharanam.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'You only have a few jobs, and each one must be done once by one worker. Then a message queue is simpler. For one small app, a table in the database is often enough.',
        ta: 'Konjam velai thaan iruku, ovvonnaiyum oru worker oru thadava senja podhum na. Appo message queue innum simple. Oru chinna app-ku, database la oru table-e mukkalvaasi podhum.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'A reader can stop, come back and go on. A new reader can start with the old events. After a mistake, you can count again. And the sender does not wait for any reader.',
        ta: 'Padikuradhu ninnu ponalum, thirumbi vandhu thodaralam. Pudhusa varavanga pazhaya event-la irundhu aarambikalam. Thappu nadandha, marubadi kootikalam. Anuppuradhu yaarukaagavum wait pannadhu.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'The log needs space, and it is a big thing to run. The order is sure only inside one partition. An event can be read twice, so if a reader sends mails, a replay can send them again.',
        ta: 'Log-ku edam venum, adha paathukuradhum periya velai. Oru partition ulla mattum thaan varisai urudhi. Oru event-a rendu thadava padika vaaipu iruku. So mail anuppura service-a replay panna, adhe mail marubadi pogalam.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'Apache Kafka is the best known one. Others are Amazon Kinesis Data Streams, Azure Event Hubs, Apache Pulsar and Redis Streams.',
        ta: 'Apache Kafka thaan romba famous. Amazon Kinesis Data Streams, Azure Event Hubs, Apache Pulsar, Redis Streams idhellamum use pannuvanga.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'Two services read the same log. The first one has read event 7. What happens to event 7?',
    options: ['It is deleted at once', 'It stays, and the second service can read it too', 'It moves to the second service'],
    right: 1,
    why: { en: 'Reading takes nothing away, as in step 2. A setting of the log decides which old events go, and when.', ta: 'Padikuradhala edhuvum pogadhu, step 2 maari. Endha pazhaya event eppo poganum nu log oda setting thaan mudivu pannum.' },
  },
  {
    q: 'A service was down for five minutes. How does it know where to go on?',
    options: ['It has its offset, the number of the next event', 'The producer sends everything again', 'It asks the other services'],
    right: 0,
    why: { en: 'The offset is like the clip on the paper in step 3. It stays where it was.', ta: 'Offset, step 3 la paper mela irundha clip maari. Vecha edathulaye irukum.' },
  },
  {
    q: 'The balls of one match must stay in order, but there are three partitions. What helps?',
    options: ['A faster phone', 'More consumers', 'The same key for all balls of the match'],
    right: 2,
    why: { en: 'The same key always goes to the same partition, and inside one partition the order stays.', ta: 'Ore key eppovum ore partition-ku pogum. Oru partition ulla varisai maaradhu.' },
  },
  {
    q: 'You want to count something new, also for the events of yesterday. When is this possible?',
    options: ['When those events are still in the log', 'Never, a new reader gets only new events', 'Only when the producer sends them again'],
    right: 0,
    why: { en: 'A new reader can start at the oldest event that is left. What retention has deleted is gone.', ta: 'Pudhusa varavanga, irukuradhulaye pazhaya event la irundhu aarambikalam. Retention delete pannadhu thirumba kidaikadhu.' },
  },
]
