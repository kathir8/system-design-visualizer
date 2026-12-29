// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    sim: { queue: false, come: [...Array(4).fill(1.4), ...Array(80).fill(4.7)], work: 4.4, patience: 14 },
    title: 'Everyone waits for one photo',
    shop: {
      en: 'Selvi stands at the counter of a photo shop. Selvi takes an order, gives it to the print room, and waits until the photo is ready. Only then the next customer can come. So the line is long, and some people give up and go home.',
      ta: 'Selvi oru photo shop counter la nikkuranga. Order vaangi, print room kitta kuduthu, photo ready aagura varaikum wait pannuranga. Apram thaan adutha customer vara mudiyum. So line neelama iruku, sila per porumai illama veetuku kelambi poiduranga.',
    },
    computer: {
      en: 'A ticket app has the same trouble. Somebody books, and the web server asks another server to make the ticket. It waits until the ticket is ready, and only then answers. So everybody waits, and some people give up.',
      ta: 'Oru ticket app-kum idhe thondharavu thaan. Oruthar book panna, web server innoru server kitta ticket ready panna sollum. Ticket ready aagura varaikum wait panni, apram thaan badhil sollum. So ellarum wait pannuranga, sila per porumai illama kelambi poiduranga.',
    },
  },
  {
    sim: { come: [1.8, 1.8, 12], work: 3.4, keep: false },
    title: 'A tray in between',
    shop: {
      en: 'Now there is a tray. Selvi writes each order on a slip, puts it in the tray, and says, “Come later.” Then the next customer can come. In the print room, a worker takes one slip after the other.',
      ta: 'Ippo naduvula oru tray iruku. Selvi ovvoru order-aiyum oru slip la ezhudhi, tray la pottutu, “Apram vaanga” nu solluvanga. Udane adutha customer varalam. Print room la oru worker, slip-a onnu onna eduthu velai seivanga.',
    },
    computer: {
      en: 'Now the web server puts a message into a waiting line, and answers at once, “Booked.” Another server takes one message after the other, and makes the tickets. The waiting line is called a message queue. The one who puts in is the producer. The one who takes out is the consumer, or worker.',
      ta: 'Ippo web server oru message-a waiting line la pottutu, udane “Booked” nu badhil sollidum. Innoru server message-a onnu onna eduthu ticket ready pannum. Indha waiting line-ku peru message queue. Ulla podura server producer. Velila edukura server consumer, illana worker.',
    },
  },
  {
    sim: { come: [...Array(7).fill(1.3), 26], work: 2.2, keep: false },
    title: 'Many people at once',
    shop: {
      en: 'School is over, and many customers come together. Selvi still takes each order quickly, and the slips in the tray get more and more. The worker prints at the same speed as before. After the rush, the tray gets empty again.',
      ta: 'School mudinjadhu, neraya customer onna varanga. Appavum Selvi seekirama order vaanguranga, tray la slip yeritte pogudhu. Worker eppovum pola adhe speed la print pannuranga. Koottam koranja apram, tray marubadi kaali aagudhu.',
    },
    computer: {
      en: 'Ticket sale opens, and many people book together. The web server still answers quickly, and the messages in the queue get more and more. The worker makes tickets at the same speed as before. After the rush, the queue gets empty again.',
      ta: 'Ticket sale open aachu, neraya per onna book pannuranga. Appavum web server seekirama badhil solludhu, queue la message yeritte pogudhu. Worker eppovum pola adhe speed la ticket ready pannudhu. Rush koranja apram, queue marubadi kaali aagudhu.',
    },
  },
  {
    sim: { come: 4, work: 1, keep: false, closed: { from: 6, long: 14, every: 40 } },
    title: 'The worker is away',
    shop: {
      en: 'The worker goes to eat, and nobody prints. Selvi still takes orders, and the slips wait in the tray. When the worker comes back, all of them get printed. No order is lost.',
      ta: 'Worker saapida poitanga, yaarum print pannala. Appavum Selvi order vaanguranga, slip ellam tray la wait pannudhu. Worker thirumbi vandha apram, ellame print aagudhu. Oru order kooda tholaiyala.',
    },
    computer: {
      en: 'The worker is down for some time, and nobody makes tickets. The web server still answers, and the messages wait in the queue. When the worker is up again, all of them get done. No message is lost.',
      ta: 'Worker server konja neram down, yaarum ticket ready pannala. Appavum web server badhil solludhu, message ellam queue la wait pannudhu. Worker marubadi up aana apram, ellame mudiyudhu. Oru message kooda tholaiyala.',
    },
  },
  {
    sim: { come: 1.5, work: 2.6, keep: false, joins: { at: 16, workers: 3 } },
    title: 'More hands, one tray',
    shop: {
      en: 'More slips come than one worker can print, so the tray gets fuller. Then two more workers come. All three take from the same tray, and each slip goes to only one of them. Now the tray gets empty.',
      ta: 'Oru worker print pandradha vida adhigama slip varudhu, so tray nirambitte pogudhu. Apram innum rendu worker varanga. Moonu perum adhe tray la irundhu edukuranga, aana ovvoru slip-um oruthar kitta mattum thaan pogudhu. Ippo tray kaali aagudhu.',
    },
    computer: {
      en: 'More messages come than one worker can do, so the queue gets longer. Then two more workers start. All three take from the same queue, and each message goes to only one of them. Now the queue gets empty.',
      ta: 'Oru worker seiyuradha vida adhigama message varudhu, so queue neendute pogudhu. Apram innum rendu worker start aagudhu. Moonum adhe queue la irundhu edukudhu, aana ovvoru message-um oru worker kitta mattum thaan pogudhu. Ippo queue kaali aagudhu.',
    },
  },
  {
    sim: { workers: 2, come: 4.4, work: 3.6, keep: false, leaves: { from: 6, every: 15 } },
    title: 'A worker goes home in the middle',
    shop: {
      en: 'Here a worker takes the slip out of the tray, and then starts to print. Suddenly the worker feels sick and goes home. Now the slip is gone too, and nobody knows about this order. The customer gets nothing.',
      ta: 'Inga worker slip-a tray la irundhu velila eduthutu, apram print panna aarambikuranga. Thideernu udambu sari illa nu veetuku poiduranga. Ippo andha slip-um poiduchu, indha order pathi yaarukum theriyadhu. Andha customer-ku onnum kidaikadhu.',
    },
    computer: {
      en: 'Here a worker takes the message out of the queue, and then starts to work. Suddenly this worker stops. Now the message is gone too, and nobody knows about this booking. This person gets nothing.',
      ta: 'Inga worker message-a queue la irundhu velila eduthutu, apram velaiya aarambikudhu. Thideernu andha worker ninnuduchu. Ippo andha message-um poiduchu, indha booking pathi yaarukum theriyadhu. Andha aaluku onnum kidaikadhu.',
    },
  },
  {
    sim: { workers: 2, come: 4.4, work: 3.6, leaves: { from: 6, every: 15 } },
    title: 'The slip stays until the photo is ready',
    shop: {
      en: 'Now the slip stays in the tray, with a clip on it. The clip says, “Somebody works on this.” Only when the photo is ready, the slip goes away. If a worker goes home, the clip comes off after a short time, and the slip gets printed after all.',
      ta: 'Ippo slip tray-laye iruku, adhu mela oru clip. “Idha yaaro seiyuranga” nu andha clip solludhu. Photo ready aana apram thaan slip-a edukuranga. Worker veetuku poita, konja nerathula clip kazhandidum, apram andha slip-um print aagidum.',
    },
    computer: {
      en: 'Now the message stays in the queue, but it is locked. Only when the work is done, the worker says so, and the message goes away. This “done” is called an acknowledgement, or ack. If no ack comes, the lock opens after a short time, and a worker can try the message again.',
      ta: 'Ippo message queue-laye iruku, aana lock aagi iruku. Velai mudinja apram thaan worker “done” nu sollum, message queue-a vittu pogum. Indha “done”-ku peru acknowledgement, surukama ack. Ack varala na, konja nerathula lock open aagum, apram oru worker andha message-a marubadi try pannalam.',
    },
  },
  {
    sim: { come: 4.4, work: 2.4, bad: { first: 2, every: 6 } },
    title: 'A slip nobody can read',
    shop: {
      en: 'One slip is written so badly that nobody can read it. The worker tries, and puts it back. It could go round like this for ever, and steal time from the good slips. So after three tries, it goes into the other box. Selvi can look at it there.',
      ta: 'Oru slip-oda ezhuthu yaaralaiyum padikave mudiyala. Worker try pannitu, thirumba tray la podranga. Idhu ippadiye suthitu irundha, nalla slip-oda neramum veen. So moonu thadava try panna apram, adhu innoru box-ku pogudhu. Selvi anga adha paathukalam.',
    },
    computer: {
      en: 'One message is broken, and no worker can read it. The worker tries, and it goes back into the queue. It could go round like this for ever, and steal time from the good messages. So after three tries, it goes into another queue, called the dead letter queue. A person can look at it there.',
      ta: 'Oru message odanju iruku, endha worker-alaiyum padika mudiyala. Worker try pannum, adhu thirumba queue-ku pogum. Idhu ippadiye suthitu irundha, nalla message-oda neramum veen. So moonu thadava try panna apram, adhu innoru queue-ku pogudhu. Adhuku peru dead letter queue. Anga oruthar adha paathukalam.',
    },
  },
  {
    sim: { workers: 3, come: [...Array(8).fill(1.2), 14], work: 4.4 },
    title: 'You use this every day',
    shop: {
      en: 'Think of the first week of school, when every child needs a photo for the form. Many parents come at the same time. They give the order, and go. The photos come a little later, and nobody stands in a long line.',
      ta: 'School open aagura mudhal vaaram nenachu paaru, form-ku ella pasangalukum photo venum. Neraya parents ore nerathula varanga. Order kuduthutu kelambiduranga. Photo konja neram kazhichu ready aagum, yaarum neela line la nikka vendam.',
    },
    computer: {
      en: 'Think of the hour when people book tickets for a cricket final. The screen says “Booked” at once, and the mail with the ticket comes a little later. Many apps work like this. The slow part waits in a queue, and you do not have to wait for it.',
      ta: 'Cricket final-ku ellarum ticket book pannura neratha nenachu paaru. Screen la udane “Booked” nu varum, ticket irukura mail konja neram kazhichu varum. Neraya app ippadi thaan velai seiyudhu. Neram edukura velai queue la wait pannum, nee adhukaga wait panna vendam.',
    },
  },
]

export const tryIt = {
  sim: { rate: 10, workers: 1, places: 3, work: 4, rest: 6 },
  title: 'Now it is your turn',
  shop: {
    en: 'Now the print room is yours. Bring more customers, and see what the tray does. Send a worker home in the middle of the work, first with the clip, and then without it. Then put in a slip that nobody can read.',
    ta: 'Ippo print room unnodadhu. Neraya customer konduvandhu, tray enna aagudhu nu paaru. Velai nadukula oru worker-a veetuku anuppu, mudhal-la clip-oda, apram clip illama. Apram yaarum padika mudiyadha oru slip-a podu.',
  },
  computer: {
    en: 'Now the workers are yours. Let more people book, and see what the queue does. Stop a worker in the middle of the work, first with the ack, and then without it. Then send a message that nobody can read.',
    ta: 'Ippo worker ellam unnodadhu. Neraya per book pannatum, queue enna aagudhu nu paaru. Velai nadukula oru worker-a niruthu, mudhal-la ack-oda, apram ack illama. Apram yaarum padika mudiyadha oru message-a anuppu.',
  },
}

export const labels = {
  tray: { shop: 'Slips waiting', computer: 'Messages waiting' },
  wait: { shop: 'Time at the counter', computer: 'Time to answer' },
  ready: { shop: 'Photos ready', computer: 'Tickets sent' },
  checked: { shop: 'Frames ready', computer: 'Seats checked' },
  gaveUp: 'Gave up',
  line: { shop: 'People in line', computer: 'People waiting' },
  lost: { shop: 'Slips lost', computer: 'Messages lost' },
  odd: { shop: 'In the other box', computer: 'Dead letters' },
  wrong: 'Old number used',
  most: { shop: 'Most slips at once', computer: 'Most messages at once' },
  oldest: { shop: 'Oldest slip waits', computer: 'Oldest message waits' },
  late: { shop: 'Slip starts late by', computer: 'Message starts late by' },
  rate: { shop: 'Customers in a minute', computer: 'Bookings in a minute' },
  workers: 'Workers',
  keep: { shop: 'The slip stays until the photo is ready', computer: 'The message stays until the ack' },
  box: { shop: 'Another box after three tries', computer: 'Dead letter queue after three tries' },
  home: { shop: 'Send a worker home', computer: 'Stop a worker' },
  bad: { shop: 'Put in a bad slip', computer: 'Send a bad message' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  lost: say(
    ['The worker went home, and the slip is gone too. This customer gets nothing, and nobody knows it.', 'Worker veetuku poitanga, slip-um kooda poiduchu. Indha customer-ku onnum kidaikadhu, adhu yaarukum theriyavum illa.'],
    ['The worker stopped, and the message is gone too. This person gets nothing, and nobody knows it.', 'Worker ninnuduchu, message-um kooda poiduchu. Indha aaluku onnum kidaikadhu, adhu yaarukum theriyavum illa.']),
  saved: say(
    ['The worker went home, but the slip is safe in the tray. The clip comes off after a short time, and then somebody can print it.', 'Worker veetuku poitanga, aana slip tray la pathirama iruku. Konja nerathula clip kazhandidum, apram yaaravadhu adha print pannuvanga.'],
    ['The worker stopped, but the message is safe in the queue. The lock opens after a short time, and then a worker can do it.', 'Worker ninnuduchu, aana message queue la pathirama iruku. Konja nerathula lock open aagum, apram oru worker adha mudikum.'], true),
  nobody: say(
    ['Now nobody takes a new slip. Selvi still takes orders, and the slips wait in the tray. Bring a worker.', 'Ippo pudhu slip-a yaarum edukala. Appavum Selvi order vaanguranga, slip ellam tray la wait pannudhu. Oru worker-a konduva.'],
    ['Now no worker takes a new message. The web server still answers, and the messages wait in the queue. Start a worker.', 'Ippo endha worker-um pudhu message edukala. Appavum web server badhil solludhu, message ellam queue la wait pannudhu. Oru worker-a start pannu.']),
  round: say(
    ['Nobody can read one of the slips. It goes back into the tray again and again, and steals time. Turn on the other box.', 'Oru slip-a yaaralaiyum padika mudiyala. Adhu marubadi marubadi tray-ku pogudhu, neram veen aagudhu. Innoru box-a on pannu.'],
    ['Nobody can read one of the messages. It goes back into the queue again and again, and steals time. Turn on the dead letter queue.', 'Oru message-a yaaralaiyum padika mudiyala. Adhu marubadi marubadi queue-ku pogudhu, neram veen aagudhu. Dead letter queue-a on pannu.']),
  odd: say(
    ['Nobody can read one of the slips. After three tries it goes into the other box, and the good slips go on.', 'Oru slip-a yaaralaiyum padika mudiyala. Moonu thadava try panna apram adhu innoru box-ku pogum, nalla slip ellam thodarum.'],
    ['Nobody can read one of the messages. After three tries it becomes a dead letter, and the good messages go on.', 'Oru message-a yaaralaiyum padika mudiyala. Moonu thadava try panna apram adhu dead letter queue-ku pogum, nalla message ellam thodarum.'], true),
  grows: say(
    ['More slips come than your workers can print. If it goes on like this, the tray only gets fuller. Bring a worker.', 'Un worker print pandradha vida adhigama slip varudhu. Ippadiye pona tray innum niraiyum. Innoru worker-a konduva.'],
    ['More messages come than your workers can do. If it goes on like this, the queue only gets longer. Start a worker.', 'Un worker seiyuradha vida adhigama message varudhu. Ippadiye pona queue innum neelum. Innoru worker-a start pannu.']),
  empties: say(
    ['Many slips still wait. But your workers are quick enough now, so they will all be printed.', 'Innum neraya slip wait pannudhu. Aana ippo un worker podhum, so ellame print aagidum.'],
    ['Many messages still wait. But your workers are quick enough now, so they will all be done.', 'Innum neraya message wait pannudhu. Aana ippo un worker podhum, so ellame mudinjidum.'], true),
  calm: say(
    ['Your workers are quick enough, and the tray stays low. Change something, and see what the tray does.', 'Un worker podhum, tray la slip kammiya iruku. Edhavadhu onna maathi, tray enna aagudhu nu paaru.'],
    ['Your workers are quick enough, and the queue stays short. Change something, and see what the queue does.', 'Un worker podhum, queue chinnadha iruku. Edhavadhu onna maathi, queue enna aagudhu nu paaru.'], true),
}

export const recap = {
  line: {
    en: 'A message queue keeps work until somebody has time for it. The front answers at once, and the workers do the slow part later. A message goes away only when its work is done.',
    ta: 'Yaaravadhu free aagura varaikum velaiya message queue vechukum. Munnadi irukura server udane badhil sollum, neram edukura velaiya worker apram seiyum. Velai mudinja apram thaan message pogum.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'The work is slow and may be finished a little later: mails, tickets, photos, reports. It also helps when many people come at once, or when the other server is down now and then.',
        ta: 'Velaiku neram aagum, konjam late-a mudinjaalum paravala na: mail, ticket, photo, report. Neraya per onna varum bodhum, innoru server appappo down aagum bodhum idhu udhavum.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'The person needs the result right now, such as “Is this seat free?” Or the work is so quick that nobody has to wait. Then ask the other server directly, and wait for its answer.',
        ta: 'Andha aaluku result ippove venum na, “Indha seat free-ya?” madhiri. Illana velai romba seekiram mudiyum na. Appo innoru server kitta neraa kettu, badhil-ku wait pannu.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'Quick answers, also in a rush. If a worker is down, the work waits and is not lost. You can add workers when the queue gets long, and the front does not have to know about it.',
        ta: 'Rush la kooda seekiram badhil. Worker down aanaalum velai wait pannum, tholaiyadhu. Queue neelumbodhu worker-a serthukalam, munnadi irukura server-ku adhu theriya vendiyadhu illa.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'The result comes later, and you must tell people when it is ready. The queue is one more thing to run and to watch. A message can also come twice, for example when a worker stops just before its ack. So the work must be safe to do twice.',
        ta: 'Result late-a thaan varum, ready aana apram nee thaan sollanum. Queue-aiyum oruthar paathukanum. Sila neram adhe message rendu thadava varum, example-ku ack sollura munnadi worker ninnuta. So rendu thadava senjaalum thappu aagadha maari velai irukanum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'RabbitMQ, Amazon SQS, Azure Service Bus and Google Cloud Tasks. For small apps, a table in the database or a list in Redis can be the queue.',
        ta: 'RabbitMQ, Amazon SQS, Azure Service Bus, Google Cloud Tasks. Chinna app-ku database la oru table, illana Redis la oru list-e queue-a irukalam.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'Why does the web server put slow work into a queue?',
    options: ['The work itself gets faster', 'It can answer at once, and the work is done later', 'Then no worker is needed'],
    right: 1,
    why: { en: 'The queue does not make the work faster, as in step 3. But nobody has to wait at the counter for it.', ta: 'Step 3 la paatha maari queue velaiya fast aakaadhu. Aana adhukaga yaarum counter la wait panna vendam.' },
  },
  {
    q: 'All workers are down for ten minutes. What happens to the messages?',
    options: ['They are deleted', 'They go back to the people who booked', 'They wait in the queue until a worker is up again'],
    right: 2,
    why: { en: 'The queue keeps them, as the tray does in step 4. When a worker comes back, it goes on with the first one.', ta: 'Step 4 la tray vechukura maari queue adha vechukum. Worker thirumbi vandha udane, mudhal message-la irundhu thodarum.' },
  },
  {
    q: 'When should a message go away from the queue?',
    options: ['When the work is done and the worker sends the ack', 'As soon as a worker takes it', 'After one minute'],
    right: 0,
    why: { en: 'If it goes away too early and the worker stops, the work is lost, as in step 6. If the queue waits for the ack, the message is still there, and another worker can try.', ta: 'Munnadiye pochu na, worker ninna udane velai tholanjidum, step 6 maari. Ack varra varaikum queue adha vechirundha, innoru worker try pannalam.' },
  },
  {
    q: 'What is a dead letter queue for?',
    options: ['Messages that failed again and again', 'Messages that are done', 'Messages from people who gave up'],
    right: 0,
    why: { en: 'A broken message must not go round for ever. After a few tries it is put aside, and a person can look at it.', ta: 'Odanja message suthitte iruka koodadhu. Konja thadava try panna apram adha thaniya vechuduvom, oruthar adha paathukalam.' },
  },
]
