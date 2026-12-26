// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.
export const steps = [
  {
    sim: { shops: 1, rule: 'one', rate: 0.95, space: 18, start: 12, patience: 7, seed: 12 },
    title: 'One counter for every bag',
    shop: {
      en: 'Malar has a big cloth shop. Nobody may take a bag inside. So everybody gives it at one counter, gets a token with a number, and comes back for it later. Before Deepavali the whole town comes. The line grows, and some give up and leave.',
      ta: 'Malar oru periya thuni kadai vechirukanga. Ulla yaarum bag eduthutu poga koodadhu. So ellarum oru counter la bag-a kuduthu, number potta token vaangitu, apram vandhu bag-a eduthukuvanga. Deepavali-ku munnadi oore varudhu. Line perusa aagudhu, sila per kelambidranga.',
    },
    computer: {
      en: 'An app for food keeps every order in one database. Each order has a number. It is saved, and it is taken out when the food has arrived. On a feast day there are too many orders. The line grows, and some requests fail.',
      ta: 'Oru saapaadu app, ella order-aiyum ore database la vechiruku. Ovvoru order-kum oru number. Order vandha save aagum, saapaadu poi serndha apram veliya edukapadum. Pandigai naal la romba order varudhu. Line perusa aagudhu, sila request fail aagudhu.',
    },
  },
  {
    sim: { shops: 1, rule: 'one', two: true, rate: 0.95, serve: 0.36, space: 18, start: 18, stay: 30, seed: 4 },
    title: 'The shelf is full',
    shop: {
      en: 'Malar puts a second helper behind the counter. Now the line is short. But the shelf has only 18 places, and people stay long in the shop. Soon there is no place, and some new people are sent away.',
      ta: 'Malar counter la innoru helper-a nirka vekkuranga. Ippo line chinnadhu. Aana shelf la 18 edam thaan iruku, makkal kadai la romba neram irukanga. Seekirame edam illa, pudhusa varra sila per bag kuduka mudiyala nu kelambidranga.',
    },
    computer: {
      en: 'The database gets a faster machine. Now the line is short. But its disk has only space for 18 orders, and many of them stay long. Soon there is no space, and some new orders fail. One machine always has a limit.',
      ta: 'Database-ku innum fast-ana machine kudukuranga. Ippo line chinnadhu. Aana disk la 18 order-ku thaan edam iruku, neraya order romba neram anga irukudhu. Seekirame edam illa, sila pudhu order fail aagudhu. Oru machine-ku eppavum oru ellai iruku.',
    },
  },
  {
    sim: { rule: 'any', rate: 0.95, start: 12, stay: 10 },
    title: 'Three counters, but which one?',
    shop: {
      en: 'Now Malar opens three counters, and any counter takes any bag. There is place for all. But the token does not say where the bag is. So people go from counter to counter and ask: “Is it here?” Most hear “Not here” first.',
      ta: 'Ippo Malar moonu counter thorakuranga. Endha counter-um endha bag-aiyum vaangikum. Ellathukum edam iruku. Aana bag enga iruku nu token la illa. So makkal oru counter la irundhu innonnuku poi “Inga iruka?” nu kekuranga. Mukkalvaasi per-ku mudhalla “Inga illa” nu thaan badhil varudhu.',
    },
    computer: {
      en: 'Now there are three databases, and any of them saves any order. There is space for all. But the number does not say where the order is. So the app asks one database after another. Most of the time the first answer is “Not here”.',
      ta: 'Ippo moonu database iruku. Edhu venalum endha order-aiyum save pannum. Ellathukum edam iruku. Aana order enga iruku nu andha number sollala. So app ovvoru database-a kekudhu. Perumbaalum mudhal badhil “Inga illa” thaan.',
    },
  },
  {
    sim: { rule: 'range', numbers: 'box', rate: 1.05, start: 14 },
    title: 'The number says where',
    shop: {
      en: 'So Malar makes a rule. Counter 1 keeps 1 to 20, Counter 2 keeps 21 to 40, and Counter 3 keeps 41 to 60. Everybody takes a token from a box. One look at the number is enough, and each person goes straight to the right counter.',
      ta: 'So Malar oru rule podranga. 1 to 20 Counter 1 la, 21 to 40 Counter 2 la, 41 to 60 Counter 3 la. Ellarum oru box la irundhu token edukuranga. Number-a paatha podhum, ellarum nera sariyana counter-ku poidranga.',
    },
    computer: {
      en: 'So the app gets a rule. Each database keeps its own part of the numbers. This is called sharding, and each part is a shard. What decides the place is the shard key. Here it is the order number, and it comes by chance, from 1 to 60. Now the app asks only one database.',
      ta: 'So app-ku oru rule kudukuranga. Ovvoru database-um numbers la adhadhoda pangu mattum vechukum. Idhuku peru sharding, ovvoru pangum oru shard. Enga vekkanum nu mudivu pannuradhuku peru shard key. Inga adhu order number, 1 to 60 la edhavadhu onnu varum. Ippo app ore oru database-a thaan kekudhu.',
    },
  },
  {
    sim: { rule: 'range', rate: 1.4, start: 10, old: true, oldFor: 30, patience: 6, stay: 17 },
    title: 'One counter does all the work',
    shop: {
      en: 'A box with tokens is slow. So now the tokens are given one after another: 41, 42, 43. But all these numbers belong to Counter 3. Its line grows, its shelf gets full, and some give up and leave. Counter 1 and Counter 2 have almost nothing to do.',
      ta: 'Box la irundhu token edukuradhu slow. So ippo token-a varisaiya kudukuranga: 41, 42, 43. Aana indha number ellame Counter 3 oda pangu. Adhoda line perusa aagudhu, shelf full aagudhu, sila per kelambidranga. Counter 1, Counter 2 ku kitta thatta velaiye illa.',
    },
    computer: {
      en: 'Real order numbers count up: 41, 42, 43. All these numbers belong to Database 3. Its line grows, its disk gets full, and some requests fail. The other two have almost nothing to do. This is called a hot shard.',
      ta: 'Unmaiyana order number varisaiya thaan pogum: 41, 42, 43. Indha number ellame Database 3 oda pangu. Adhoda line perusa aagudhu, disk full aagudhu, sila request fail aagudhu. Matha rendukum kitta thatta velaiye illa. Idhuku peru hot shard.',
    },
  },
  {
    sim: { rule: 'hash', rate: 1.15, start: 14 },
    title: 'The numbers take turns',
    shop: {
      en: 'Malar changes the rule. Token 1 goes to Counter 1, 2 to Counter 2, 3 to Counter 3, and 4 to Counter 1 again. Now each new person goes to another counter than the last one. All three have the same work, and the lines stay short.',
      ta: 'Malar rule-a maathuranga. Token 1 Counter 1 ku, 2 Counter 2 ku, 3 Counter 3 ku, 4 marubadi Counter 1 ku. Ippo pudhusa varra ovvoruthar-um munnadi vandhavanga pona counter-ku pogama, adutha counter-ku poranga. Moonukum ore alavu vela, line-um chinnadhave iruku.',
    },
    computer: {
      en: 'The app now does a small sum with each number, and the result says which database. This sum is called a hash. The next number always gets another database. All three have the same work, and the lines stay short.',
      ta: 'Ippo app ovvoru number-kum oru chinna kanakku podudhu, andha badhil endha database nu sollum. Indha kanakkuku peru hash. Adutha number eppavum vera database-ku pogum. Moonukum ore alavu vela, line-um chinnadhave iruku.',
    },
  },
  {
    sim: { rule: 'hash', rate: 0.55, start: 12, stay: 18, events: [{ at: 2.5, every: 12, do: 'search' }] },
    title: 'The token is lost',
    shop: {
      en: 'Somebody has lost the token, and only knows: “My bag is red, with a star.” The rule needs the number, so it cannot help. Three helpers go to all three counters, and each shelf is searched. All counters work for one single bag.',
      ta: 'Oruthar token-a tholaichutanga. “En bag sivappu, star potrukum” nu mattum thaan theriyum. Rule-ku number venum, so adhu udhavadhu. Moonu helper moonu counter-kum poranga, ovvoru shelf laiyum theduranga. Ore oru bag-kaaga ella counter-um vela seiyudhu.',
    },
    computer: {
      en: 'Somebody does not know the order number, only the name Meena. The shard key is missing, so the app does not know where to look. It must ask all three databases, and each one searches. All of them work for one single order.',
      ta: 'Oruthar-ku order number theriyala, Meena nu per mattum thaan theriyum. Shard key illa, so enga thedanum nu app-ku theriyala. Moonu database-aiyum kekanum, ovvonnum thedudhu. Ore oru order-kaaga ellame vela seiyudhu.',
    },
  },
  {
    sim: { rule: 'hash', room: 4, rate: 0.9, start: 20, stay: 17, seed: 8, patience: 25, events: [{ at: 1, every: 48, do: 'rate', rate: 2.8 }, { at: 10, every: 48, do: 'rate', rate: 1.4 }, { at: 10, every: 48, do: 'shops', count: 4 }, { at: 28, every: 48, do: 'rate', rate: 0.6 }, { at: 38, every: 48, do: 'shops', count: 3 }] },
    title: 'One more counter',
    shop: {
      en: 'More people come, so Malar opens a fourth counter. Now the turns go 1, 2, 3, 4. But then most bags are in the wrong place! Helpers must carry them to another counter, and the lines wait. When Counter 4 closes again, the bags move once more.',
      ta: 'Innum neraya per varadhala, Malar naalavadhu counter thorakuranga. Ippo turn 1, 2, 3, 4 nu pogudhu. Aana appo mukkalvaasi bag thappana edathula iruku! Helper ellam adha vera counter-ku thookitu poganum, line ellam wait pannudhu. Counter 4 marubadi moodum bodhu, bag ellam thirumbavum maarudhu.',
    },
    computer: {
      en: 'More orders come, so a fourth database starts. But the sum now gives another result for most numbers. So most orders must move to another database, and the requests wait. This is called resharding. When Database 4 stops again, they move once more.',
      ta: 'Innum neraya order varadhala, naalavadhu database start aagudhu. Aana ippo mukkalvaasi number-ku andha kanakku vera badhil kudukudhu. So mukkalvaasi order vera database-ku maaranum, request ellam wait pannudhu. Idhuku peru resharding. Database 4 marubadi ninnaa, ellam thirumbavum maarudhu.',
    },
  },
  {
    sim: { rule: 'hash', shops: 4, rate: 2, start: 32, stay: 13, seed: 21 },
    title: 'You use this every day',
    shop: {
      en: 'It is the evening before Deepavali. The whole town stands at the four counters. But everybody looks at the number and knows where to go. All four counters have work, nobody is sent away, and every bag is found at the first counter.',
      ta: 'Deepavali-ku mundhina naal saayangaalam. Oore naalu counter la nikkudhu. Aana ellarum number-a paathu enga poganum nu therinjukuranga. Naalu counter-kum vela iruku, yaaraiyum thiruppi anuppala, ovvoru bag-um mudhal counter laiye kidaikudhu.',
    },
    computer: {
      en: 'It is the night of the cricket final, and lakhs of people order food at the same time. With sharding, the order number says which database has the order. All four databases have work, no request fails, and the first database that is asked has the answer.',
      ta: 'Cricket final nadakura raathiri, lakh kanakula per ore nerathula saapaadu order pannuranga. Sharding irukuradhala, order endha database la iruku nu andha number-e sollum. Naalu database-kum vela iruku, endha request-um fail aagala, mudhalla ketta database laiye badhil iruku.',
    },
  },
]

export const tryIt = {
  sim: { trying: true, rule: 'hash', room: 4, rate: 1, start: 14 },
  title: 'Now it is your turn',
  shop: {
    en: 'Now the counters are yours. Press a counter to close it or to open it again. Who has to wait now, and who does not? Then choose number groups, and look at the lines. Open a fourth counter with each rule. When must the helpers run?',
    ta: 'Ippo counter ellam unnudhu. Oru counter-a amukkuna adhu moodum, marubadi amukkuna thorakum. Ippo yaar wait pannuranga, yaar pannala? Apram number groups choose panni line-a paaru. Rendu rule laiyum naalavadhu counter-a thora. Helper eppo oda vendi iruku?',
  },
  computer: {
    en: 'Now the databases are yours. Press one to stop it or to start it again. Which requests have to wait now, and which do not? Then choose range sharding, and look at the lines. Start a fourth database with each type. When must the data move?',
    ta: 'Ippo database ellam unnudhu. Onna amukkuna adhu nikkum, marubadi amukkuna start aagum. Ippo endha request wait pannudhu, edhu pannala? Apram range sharding choose panni line-a paaru. Rendu type laiyum naalavadhu database-a start pannu. Data eppo maara vendi iruku?',
  },
}

// Beside the button for the lost token.
export const redBag = {
  shop: { en: 'This works only while the red bag with the star is on a shelf, and nobody has come for it yet.', ta: 'Star potta sivappu bag shelf la irukanum, adha vaanga innum yaarum vandhiruka koodadhu. Appo mattum thaan idhu vela seiyum.' },
  computer: { en: 'This works only while the red order with the star is saved, and nobody has asked for it yet.', ta: 'Star potta sivappu order save aagi irukanum, adha innum yaarum kettiruka koodadhu. Appo mattum thaan idhu vela seiyum.' },
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  done: { shop: 'Served', computer: 'Answered' },
  lost: { shop: 'Not served', computer: 'Failed' },
  moved: { shop: 'Bags carried away', computer: 'Orders moved' },
  asks: { shop: 'Counters asked for a bag', computer: 'Databases asked for an order' },
  waiting: 'Waiting',
  rate: { shop: 'New people', computer: 'New orders' },
  perSecond: 'each second',
  open: { shop: 'Open counters', computer: 'Running databases' },
  one: { shop: 'Counter', computer: 'Database' },
  how: { shop: 'Which counter keeps a bag?', computer: 'Which database keeps an order?' },
  many: { shop: 'How many counters', computer: 'How many databases' },
  search: { shop: 'Somebody loses the token', computer: 'Search by name' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  fine: say(
    ['The numbers take turns, so all open counters get the same work.', 'Number ellam maathi maathi pogudhu, so ella counter-kum ore alavu vela.'],
    ['The hash spreads the numbers, so all databases get the same work.', 'Hash number-a pirichu poduradhala, ella database-kum ore alavu vela.'], true),
  fineRange: say(
    ['Each counter has its own numbers. But where do all the new bags go? Watch the last counter.', 'Ovvoru counter-kum avanga number iruku. Aana pudhu bag ellam enga pogudhu? Kadaisi counter-a paaru.'],
    ['Each database has its own numbers. But where do all the new orders go? Watch the last database.', 'Ovvoru database-kum adhoda number iruku. Aana pudhu order ellam enga pogudhu? Kadaisi database-a paaru.'], true),
  hot: say(
    ['All new bags go to the last counter, and the others have little to do. Let the numbers take turns.', 'Pudhu bag ellam kadaisi counter-ke pogudhu, mathadhuku vela kammi. Number-a maathi maathi poga vei.'],
    ['All new orders go to the last database. It is a hot shard. Choose hash sharding.', 'Pudhu order ellam kadaisi database-ke pogudhu. Adhu oru hot shard. Hash sharding choose pannu.']),
  before: say(
    ['The long line is from before, because those numbers belong there. All new bags go to the last counter now.', 'Andha periya line munnadi vandhavanga, avanga number anga thaan. Ippo pudhu bag ellam kadaisi counter-ku thaan pogudhu.'],
    ['The long line is from before, because those numbers belong there. All new orders go to the last database now.', 'Andha periya line munnadi vandhadhu, andha number anga thaan. Ippo pudhu order ellam kadaisi database-ku thaan pogudhu.']),
  long: say(
    ['Many people stand in line now, and they have to wait for their turn.', 'Ippo line la romba per nikuranga, avanga turn varaikum wait pannanum.'],
    ['Many requests are in line now, and they have to wait for their turn.', 'Ippo line la romba request iruku, adhoda turn varaikum wait pannanum.']),
  closedIdle: say(
    ['One counter is closed. It has no bags now, and no new ones go there. So nobody has to wait for it.', 'Oru counter moodi iruku. Anga ippo bag edhuvum illa, pudhu bag-um anga pogadhu. So adhukaaga yaarum wait panna vendam.'],
    ['One database has stopped. It has no orders now, and no new ones go there. So no request has to wait for it.', 'Oru database ninnuduchu. Adhula ippo order edhuvum illa, pudhu order-um anga pogadhu. So adhukaaga endha request-um wait panna vendam.']),
  closedIdleMore: say(
    ['Some counters are closed. They have no bags now, and no new ones go there. So nobody has to wait for them.', 'Sila counter moodi iruku. Anga ippo bag edhuvum illa, pudhu bag-um anga pogadhu. So adhukaaga yaarum wait panna vendam.'],
    ['Some databases have stopped. They have no orders now, and no new ones go there. So no request has to wait for them.', 'Sila database ninnuduchu. Adhula ippo order edhuvum illa, pudhu order-um anga pogadhu. So adhukaaga endha request-um wait panna vendam.']),
  moving: say(
    ['Bags have a new place now. Helpers carry them, and those counters let their lines wait.', 'Bag-ku ellam ippo pudhu edam. Helper thookitu poranga, adhu varaikum andha counter line ellam wait pannudhu.'],
    ['Orders have a new place now. They move to another database, and requests wait until this is done.', 'Order-ku ellam ippo pudhu edam. Adhu vera database-ku maarudhu, mudiyura varaikum request wait pannudhu.']),
  closed: say(
    ['One counter is closed. Its bags cannot be reached, so its people have to wait. The others go on. Open it again.', 'Oru counter moodi iruku. Anga irukura bag-a eduka mudiyadhu, so andha line wait pannudhu. Mathadhu odudhu. Adha marubadi thora.'],
    ['One database has stopped. Its orders cannot be reached, so its requests have to wait. The others go on. Start it again.', 'Oru database ninnuduchu. Adhula irukura order kidaikadhu, so andha request wait pannudhu. Mathadhu odudhu. Adha marubadi start pannu.']),
  closedMore: say(
    ['Only a few counters are open. All the other bags cannot be reached. Open the counters again.', 'Konjam counter thaan thorandhiruku. Matha bag ellam eduka mudiyadhu. Counter-a marubadi thora.'],
    ['Only a few databases are running. All the other orders cannot be reached. Start them again.', 'Konjam database thaan odudhu. Matha order ellam kidaikadhu. Marubadi start pannu.']),
  closedAll: say(
    ['All counters are closed. Nobody can give or get a bag. Open them again.', 'Ella counter-um moodi iruku. Yaaralaiyum bag kudukavum mudiyadhu, vaangavum mudiyadhu. Marubadi thora.'],
    ['All databases have stopped. No order can be saved or found. Start them again.', 'Ella database-um ninnuduchu. Endha order-aiyum save pannavum mudiyadhu, edukavum mudiyadhu. Marubadi start pannu.']),
  search: say(
    ['The number is not known. So the helpers ask at every open counter, and all of them search for one bag.', 'Number theriyala. So helper thorandhiruka ella counter laiyum kekuranga, oru bag-kaaga ellame thedudhu.'],
    ['The shard key is not known. So every running database is asked, and all of them search for one order.', 'Shard key theriyala. So odura ella database-aiyum kekudhu, oru order-kaaga ellame thedudhu.'], true),
  full: say(
    ['A shelf is full, and new people are sent away. Open one more counter, or let fewer people come.', 'Oru shelf full, pudhusa varravanga thirumbi poranga. Innoru counter thora, illana kammi per vara vei.'],
    ['A disk is full, and new orders fail. Start one more database, or send fewer orders.', 'Oru disk full, pudhu order fail aagudhu. Innoru database start pannu, illana kammi order anuppu.']),
  fullAll: say(
    ['A shelf is full, although all four counters are open. Let fewer people come.', 'Naalu counter-um thorandhum oru shelf full. Kammi per vara vei.'],
    ['A disk is full, although all four databases are running. Send fewer orders.', 'Naalu database-um odiyum oru disk full. Kammi order anuppu.']),
  crowd: say(
    ['The lines are too long, and some give up. Open the fourth counter, or let fewer people come.', 'Line ellam romba perusu, sila per kelambidranga. Naalavadhu counter-a thora, illana kammi per vara vei.'],
    ['Too many requests are waiting, and some fail. Start the fourth database, or send fewer orders.', 'Romba request wait pannudhu, sila fail aagudhu. Naalavadhu database-a start pannu, illana kammi order anuppu.']),
  crowdAll: say(
    ['All four counters work, and still the lines are too long. Let fewer people come.', 'Naalu counter-um vela seiyudhu, appavum line romba perusu. Kammi per vara vei.'],
    ['All four databases work, and still too many requests wait. Send fewer orders.', 'Naalu database-um vela seiyudhu, appavum romba request wait pannudhu. Kammi order anuppu.']),
}

export const recap = {
  line: {
    en: 'Sharding splits the data into parts, and each machine keeps one part. A rule with a key says where each thing is. Choose the key well, because it is hard to change later.',
    ta: 'Sharding na data-va pangu pottu, ovvoru machine-um oru pangu mattum vechukuradhu. Edhu enga iruku nu oru key vechu rule sollum. Andha key-a yosichu choose pannu, apram maathuradhu kashtam.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'The data does not fit on one machine, or there are more changes than one machine can save. First try a bigger machine, an index, a cache and replicas. They are easier.',
        ta: 'Data oru machine la adangala, illana oru machine-ala save panna mudiyadha alavu change varudhu na. Aana mudhalla periya machine, index, cache, replica ellam try pannu. Adhu sulabam.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'One machine can still do the work, or only the reading is too much. For reading, copies are enough. This is called replication.',
        ta: 'Oru machine-e innum podhum na, illana padikuradhu mattum thaan adhigam na. Padikuradhuku copy vechaale podhum, adhuku peru replication.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'More space, and more changes in the same time. Each machine has less to search. When one machine stops, only its part is away.',
        ta: 'Adhiga edam, ore nerathula adhiga change. Ovvoru machine-um konjam data la thedina podhum. Oru machine ninna, adhoda pangu mattum thaan kidaikadhu.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'A question without the key goes to every shard. A change in two shards at once is hard. Another number of machines often means moving data. And each shard still needs its own copy and its own backup.',
        ta: 'Key illadha kelvi ella shard-kum poganum. Rendu shard la ore nerathula change pannuradhu kashtam. Machine ennikkai maarina, perumbaalum data-va nagathanum. Apram ovvoru shard-kum thaniya copy, thaniya backup venum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'MongoDB, Cassandra, DynamoDB and Elasticsearch split the data for you. For MySQL there is Vitess, and for PostgreSQL there is Citus. Redis has a cluster mode.',
        ta: 'MongoDB, Cassandra, DynamoDB, Elasticsearch ellam data-va adhuve pirichukum. MySQL-ku Vitess iruku, PostgreSQL-ku Citus iruku. Redis la cluster mode iruku.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'New orders get the numbers 5001, 5002, 5003. The app uses number groups. Where do the new orders go?',
    options: ['To all databases, one after another', 'All to the same database'],
    right: 1,
    why: { en: 'Numbers that follow each other are in the same group. So one database gets all the new work, as in step 5.', ta: 'Adutha adutha number ellam ore group la thaan irukum. So oru database-ke ella pudhu vela-um pogudhu, step 5 maari.' },
  },
  {
    q: 'The shard key is the order number. You search with the name of the customer. What happens?',
    options: ['Every shard must be asked', 'Only one shard is asked', 'The name says which shard it is'],
    right: 0,
    why: { en: 'The rule only knows order numbers. Without one, the app has to ask everywhere, as in step 7.', ta: 'Rule-ku order number mattum thaan theriyum. Adhu illana, app ella edathulaiyum kekanum, step 7 maari.' },
  },
  {
    q: 'What is the difference between sharding and replication?',
    options: ['Both keep the same data on every machine', 'Sharding makes copies, replication makes parts', 'Sharding makes parts, replication makes copies'],
    right: 2,
    why: { en: 'A shard has only a part of the data. A replica has the same data again. Big systems often use both: each shard has its own replicas.', ta: 'Shard kitta data oda oru pangu mattum thaan irukum. Replica kitta adhe data marubadi irukum. Periya system la rendum use pannuvanga: ovvoru shard-kum thaniya replica irukum.' },
  },
  {
    q: 'One of four shards stops, and it has no copy. Who has a problem?',
    options: ['Everybody', 'Only people who need the data of that shard', 'Nobody'],
    right: 1,
    why: { en: 'The other three shards go on. You can see this in “Try it yourself”: only the line of the closed one waits.', ta: 'Matha moonu shard-um thodarndhu vela seiyum. “Try it yourself” la paakalam: moodinadhoda line mattum thaan wait pannum.' },
  },
]
