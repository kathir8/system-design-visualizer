// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    title: 'A new rope every time',
    sim: { fresh: true, hooks: [2], single: true, show: 'bars', list: true },
    shop: {
      en: 'Kavitha sells bangles. Her stock is on the third floor, with Raju. For each customer a helper rings a bell. Raju asks, “Who is it?”, looks for the name in his list, ties a rope and lets it down. Only now a slip goes up in the basket, and the bangles come down. Then Raju pulls the rope up again. The rope takes much longer than the bangles!',
      ta: 'Kavitha valayal vikkuranga. Stock ellam moonavadhu maadi la, Raju kitta iruku. Ovvoru customer-kum helper oru bell adikuranga. Raju “Yaaru?” nu kettu, avanga list la pera paathu, oru kayira katti keezha viduranga. Apram thaan slip koodai la mela pogudhu, valayal keezha varudhu. Udane Raju kayira thirumba mela izhuthuduranga. Valayal-a vida kayiruku thaan romba neram aagudhu!',
    },
    computer: {
      en: 'An app keeps its data in a database, on another computer. For each request the app first opens a connection. Without a connection, the two cannot talk. The database asks for the name and the password, and checks them. Only now the question goes out, and the answer comes back. Then the connection is closed again. Connecting takes much longer than this small question!',
      ta: 'Oru app adhoda data-va vera oru computer la irukura database la vechuruku. Ovvoru request-kum app mudhalla oru connection open pannudhu. Connection irundha thaan rendum pesika mudiyum. Database peru, password kettu check pannudhu. Apram thaan kelvi pogudhu, badhil varudhu. Udane connection-a close pannidudhu. Indha chinna kelviya vida connect panna thaan romba neram aagudhu!',
    },
  },
  {
    title: 'All six hooks are taken',
    sim: { fresh: true, rate: 1.2, first: [0.9] },
    shop: {
      en: 'It is wedding season, and many customers come. Each one still gets a new rope. But Raju has only six hooks for ropes. When all six are taken, he calls down, “No hook is free!” So some customers are sent away with nothing, although there are enough bangles upstairs.',
      ta: 'Kalyana season, neraya customers varanga. Innum ovvoruthar-kum oru pudhu kayiru thaan. Aana Raju kitta kayiru katta aaru hook mattum thaan iruku. Aarum busy na, “Hook kaali illa!” nu mela irundhu solliduranga. So mela thevaiyana valayal irundhum, sila per verum kaiyoda poranga.',
    },
    computer: {
      en: 'Now many requests come, and each one still opens a new connection. Every open connection needs some memory in the database, so the database allows only a fixed number. Here it is six. When all six are open, the next request hears, “Too many connections”. So some requests fail, although the database has the answer.',
      ta: 'Ippo neraya request varudhu, innum ovvonnum pudhu connection open pannudhu. Open-a irukura ovvoru connection-kum database la konjam memory venum, so ivlo thaan nu database oru limit vechuruku. Inga adhu aaru. Aarum open-a irundha, adutha request-ku “Too many connections” nu badhil varum. So database kitta badhil irundhum, sila request fail aagudhu.',
    },
  },
  {
    title: 'Three ropes stay all day',
    sim: { ropes: [[0], [2], [4]], down: true, rate: 1.2, from: 1.4, first: [0.6], show: 'count' },
    shop: {
      en: 'Kavitha has an idea. In the morning Raju lets down three ropes, and they stay all day. A helper takes a free rope, sends the slip up, gets the bangles, and gives the rope back. The next helper uses the same rope. Nobody rings the bell again, and nobody is sent away. The crowd is as big as before, but now three hooks are enough.',
      ta: 'Kavitha-ku oru idea. Kaalaila Raju moonu kayira keezha viduranga, adhu naal muzhukka angaye thonguthu. Helper kaaliya irukura oru kayira eduthu, slip-a mela anuppi, valayal vaangitu, kayira thirumba kudukuranga. Adutha helper adhe kayira use pannuranga. Yaarum marubadi bell adika vendam, yaaraiyum verum kaiyoda anuppala. Kootam munna irundha alavu thaan, aana ippo moonu hook podhum.',
    },
    computer: {
      en: 'At the start the app opens three connections and keeps them open. A request borrows a free one, asks its question, and gives it back. The next request uses the same connection. This is called a connection pool. A pool is a group of things that are ready and shared. Nobody has to log in again, and no request fails. As many requests come as before, but now three connections are enough.',
      ta: 'Aarambathulaye app moonu connection open panni, adha open-ave vechukudhu. Oru request free-a irukura onna kadan vaangi, kelviya kettutu, thirumba kudukudhu. Adutha request adhe connection-a use pannudhu. Idhuku peru connection pool. Pool na ready-a irukura, ellarum pangu pottu use pannura konjam porul. Marubadi login vendam, endha request-um fail aagala. Request munna vandha alavu thaan, aana ippo moonu connection podhum.',
    },
  },
  {
    title: 'All three are busy',
    sim: { ropes: [[0], [2], [4]], rate: 0.3, groups: [{ at: 4.5, n: 8, over: 1.3 }], every: 18, van: 'van' },
    shop: {
      en: 'Suddenly a van full of wedding guests stops here. All three ropes are busy. But nobody is sent away. The others wait in a line, and Kavitha gives each rope that comes back to the next one. Every rope is busy for only a moment, so the line is soon gone.',
      ta: 'Dideer-nu oru van niraya kalyana kootam vandhu irangudhu. Moonu kayirum busy. Aana yaaraiyum thirupi anuppala. Mathavanga line la wait pannuranga, thirumba vara ovvoru kayiraiyum Kavitha adutha aalukku kudukuranga. Ovvoru kayirum konja neram thaan busy, so line seekirama kaali aagidudhu.',
    },
    computer: {
      en: 'Suddenly many requests come at once. All three connections are busy. But no request fails. The others wait in a line inside the app, and the pool gives each connection that comes back to the next one. Every connection is busy for only a moment, so the line is soon gone.',
      ta: 'Dideer-nu neraya request onna varudhu. Moonu connection-um busy. Aana endha request-um fail aagala. Mathadhu ellam app kulla line la wait pannudhu, thirumba vara ovvoru connection-aiyum pool adutha request-ku kudukudhu. Ovvoru connection-um konja neram thaan busy, so line seekirama kaali aagidudhu.',
    },
  },
  {
    title: 'More ropes, but only two hands',
    sim: { ropes: [[0], [2], [4]], rate: 1.05, crowd: 7, happens: [[3.6, 'size', 6], [21, 'size', 3]], loop: 41, show: 'trip' },
    shop: {
      en: 'Are more ropes faster? Kavitha tries six, and now six baskets want Raju at the same time. But Raju has only two hands. He runs from rope to rope, and loses time with running. Each basket takes longer than before, and the line grows. So Kavitha goes back to three ropes, and the line gets shorter.',
      ta: 'Kayiru adhigama irundha vegama nadakuma? Kavitha aaru kayiru vechu paakuranga. Ippo ore nerathula aaru koodai Raju-va koopidudhu. Aana Raju-ku rendu kai thaan. Oru kayiru la irundhu innonnuku odi odi, avanga neram veenaagudhu. Ovvoru koodaikum munna vida adhiga neram aagudhu, line perusa aagudhu. So Kavitha thirumba moonu kayiruke maaruranga, line kuraiyudhu.',
    },
    computer: {
      en: 'Are more connections faster? The team tries six, and now six questions want the database at the same time. But this database has only two cores, the parts that do the work. They jump from question to question, and lose time with jumping. Each answer takes longer than before, and the line grows. So the team goes back to three connections, and the line gets shorter.',
      ta: 'Connection adhigama irundha vegama nadakuma? Team aaru vechu paakuranga. Ippo ore nerathula aaru kelvi database-ku pogudhu. Aana indha database la rendu core thaan, adhu thaan vela seiyura part. Adhu oru kelvi la irundhu innonnuku thaavi thaavi, neram veenaagudhu. Ovvoru badhilukum munna vida adhiga neram aagudhu, line perusa aagudhu. So team thirumba moonu connection-ke maaruranga, line kuraiyudhu.',
    },
  },
  {
    title: 'A rope that nobody gives back',
    sim: { ropes: [[0], [2], [4]], rate: 0.75, first: [0.9], who: [{}, { bad: true }, {}, { bad: true }, { bad: true }, {}, {}, {}, {}, {}, {}, {}, {}, {}, { bad: true }, {}, {}, { bad: true }, {}, {}], patience: 6, happens: [[20, 'rule'], [20.6, 'untie', 0], [21.3, 'untie', 2], [22, 'untie', 4]], loop: 44, show: 'rule' },
    shop: {
      en: 'Sometimes Raju cannot read a slip, and the basket comes back empty. The helper runs off with the customer to write a new one, and forgets the rope. It stays tied to a pole. Soon no rope is left. Now everybody waits, and after some time people give up and leave. So Kavitha makes a rule: whatever happens, first give the rope back.',
      ta: 'Sila neram Raju-ku slip la irukuradha padika mudiyala, koodai kaaliya varudhu. Helper pudhu slip ezhudha customer-oda oduranga, kayira marandhuduranga. Adhu oru thoon la kattinapadiye iruku. Konja nerathula oru kayiru kooda micham illa. Ippo ellarum wait pannuranga, konja neram kazhichu kaduppu aagi kelambidranga. So Kavitha oru rule podranga: enna nadandhaalum, mudhalla kayira thirumba kudu.',
    },
    computer: {
      en: 'Sometimes a question has a mistake, and the database answers with an error. The code stops right there, and never gives the connection back. This is called a connection leak. Soon no connection is left. Now every request waits, and after some time it fails. That is a timeout: it waited too long. So the team makes a rule: whatever happens, first give the connection back.',
      ta: 'Sila neram kelvi la oru thappu irukum, database error anuppum. Code angaye ninnududhu, connection-a thirumba kudukave illa. Idhuku peru connection leak. Konja nerathula oru connection kooda micham illa. Ippo ella request-um wait pannudhu, konja neram kazhichu fail aagudhu. Idhu thaan timeout: romba neram wait pannitu mudinju pochu. So team oru rule podranga: enna nadandhaalum, mudhalla connection-a thirumba kudu.',
    },
  },
  {
    title: 'It only looks fine',
    sim: { ropes: [[0], [2], [4]], come: [4.6, 5.6, 6.6, 13, 14, 15, 23.6, 24.6, 25.6, 32.5, 33.5], happens: [[1, 'loosen', 0], [1.8, 'loosen', 2], [2.6, 'loosen', 4], [18.6, 'test'], [20, 'loosen', 0], [20.8, 'loosen', 2], [21.6, 'loosen', 4]], loop: 38, show: 'clock' },
    shop: {
      en: 'The shop was quiet for a long time. Raju takes ropes that nobody uses off the hooks, and tells nobody. From below they look as before. A helper puts a slip in and pulls, and the whole rope falls down! Some customers leave with nothing. So now each helper pulls once before using a rope. If it is loose, Raju ties a new one, and the customer only waits a little longer.',
      ta: 'Kadai la romba neram yaarum illa. Yaarum use pannadha kayira Raju hook la irundhu kazhattiduranga, yaar kittayum sollala. Keezha irundhu paatha munna maariye iruku. Helper slip potu izhukuranga, muzhu kayirum keezha vizhundhududhu! Sila customers verum kaiyoda poranga. So ippo kayira use pannuradhuku munnadi, helper oru thadava izhuthu paapanga. Kazhandu irundha Raju pudhusu katti viduranga, customer konjam kooda wait panna podhum.',
    },
    computer: {
      en: 'The app was quiet for a long time. The database, or something on the way to it, closes connections that nobody uses. This app does not notice, and in the pool they look as before. A request borrows one, sends its question, and gets only an error! Some requests fail. So now the pool tests each connection before it lends it. If it is dead, the pool opens a new one, and the request only waits a little longer.',
      ta: 'App la romba neram endha request-um illa. Yaarum use pannadha connection-a database, illana vazhila irukura edhavadhu onnu, close pannidudhu. Indha app-ku adhu theriyala, pool la paatha munna maariye iruku. Oru request onna vaangi kelvi anuppudhu, error mattum thaan varudhu! Sila request fail aagudhu. So ippo kudukuradhuku munnadi pool ovvoru connection-aiyum test pannudhu. Adhu dead-a irundha pool pudhusu open pannudhu, request konjam kooda wait panna podhum.',
    },
  },
  {
    title: 'Three shops, still six hooks',
    sim: { shops: 3, ropes: [[0, 0, 0], [1, 0, 1], [2, 0, 2], [3, 1, 0], [4, 1, 1], [5, 1, 2]], rates: [0.3, 0.3, 0.3], first: [0.9, 0.57, 0.24], patience: 1.5, happens: [[17, 'recount']], loop: 46 },
    shop: {
      en: 'Kavitha opens two more shops in the same house. Each shop wants its own three ropes. The first two shops get them, and now all six hooks are taken. The third shop gets no rope, and its customers leave with nothing. So Kavitha counts for all shops together, and gives two ropes to each. Today only a few people come to each shop, so two ropes are enough there. And rarely more than three of the six baskets move at the same time, so Raju can do it with his two hands.',
      ta: 'Kavitha adhe building la innum rendu kadai thorakuranga. Ovvoru kadai-kum thani thaniya moonu kayiru venum. Mudhal rendu kadai-ku kidaikudhu, ippo aaru hook-um full. Moonavadhu kadai-ku kayire illa, anga vandhavanga verum kaiyoda poranga. So Kavitha ella kadai-aiyum serthu kanakku pottu, ovvonnukum rendu kayiru kudukuranga. Inaiku ovvoru kadai-kum konjam per thaan varanga, so anga rendu kayiru podhum. Aaru koodai la moonuku mela ore nerathula poradhu romba kammi, so Raju rendu kai vechu samaalikuranga.',
    },
    computer: {
      en: 'The app now runs on three servers. Each server has its own pool, and wants three connections. The first two servers get them, and now all six are taken. The third server gets no connection, and its requests fail. So the team counts for all servers together, and gives two connections to each. Today only a few requests come to each server, so two connections are enough there. And rarely more than three of the six are busy at the same time, so the database can do it with its two cores.',
      ta: 'App ippo moonu server la odudhu. Ovvoru server-kum thani pool, adhuku moonu connection venum. Mudhal rendu server-ku kidaikudhu, ippo aarum pochu. Moonavadhu server-ku connection-e illa, anga vara request ellam fail aagudhu. So team ella server-aiyum serthu kanakku pottu, ovvonnukum rendu connection kudukuranga. Inaiku ovvoru server-kum konjam request thaan varudhu, so anga rendu connection podhum. Aaru connection la moonuku mela ore nerathula busy aaguradhu romba kammi, so database rendu core vechu samaalikudhu.',
    },
  },
  {
    title: 'You use this every day',
    sim: { shops: 3, ropes: [[0, 0, 0], [1, 0, 1], [2, 1, 0], [3, 1, 1], [4, 2, 0], [5, 2, 1]], hands: 4, keep: 4, crowd: [4, 4, 4] },
    shop: {
      en: 'It is the evening before Pongal, and all three shops are full. For today Raju has called his brother, so now there are four hands upstairs. One helper gives a rope back, and the next one takes it. People come and go the whole evening, and nobody leaves without bangles. But the ropes are still the same six from the morning.',
      ta: 'Naalaiku Pongal, moonu kadai-um full. Inaiku mattum Raju avanga thambiya koopitu irukanga, so mela ippo naalu kai. Oru helper kayira kudukuranga, adutha helper adha vaangikuranga. Saayangalam muzhukka per vandhutte irukanga, yaarum valayal illama pogala. Aana kaalaila katina adhe aaru kayiru thaan.',
    },
    computer: {
      en: 'You book a bus ticket, order food, or look at your marks on results day. For such a day a team gives its database more cores. Here there are four now. One request gives a connection back, and the next one takes it. Requests come and go all the time, and all of them get an answer. But the connections are still the same six from the start.',
      ta: 'Nee bus ticket book pannura, saapadu order pannura, illana results naal la un mark-a paakura. Andha maari naal-ku team avanga database-ku innum core kudupanga. Inga ippo naalu. Oru request connection-a kudukudhu, adutha request adha eduthukudhu. Request vandhutte iruku, ellathukum badhil kidaikudhu. Aana aarambathula open panna adhe aaru connection thaan.',
    },
  },
]

export const tryIt = {
  title: 'Now it is your turn',
  sim: { trying: true, fresh: true, size: 3, rate: 0.4, family: 4, first: [2.4], patience: 8, show: 'try' },
  shop: {
    en: 'This time the bangle shop is yours. First every customer gets a new rope. Bring a big crowd, and see who is sent away. Then let the ropes stay, and change how many there are. What happens with one rope, and what happens with six? At the end let a helper forget a rope, and tap it to bring it back.',
    ta: 'Indha thadava valayal kadai unnodadhu. Mudhalla ovvoru customer-kum pudhu kayiru. Periya kootatha vara vidu, yaar verum kaiyoda poranga nu paaru. Apram kayira angaye thonga vidu, ethana kayiru nu maathi paaru. Oru kayiru na enna aagudhu, aaru na enna aagudhu? Kadaisila oru helper kayira marakka vidu, adha tap panni thirumba kondu vaa.',
  },
  computer: {
    en: 'This time the app is yours. First every request opens a new connection. Send many requests, and see which ones fail. Then turn the pool on, and change its size. What happens with one connection, and what happens with six? At the end let the code forget a connection, and tap it to bring it back.',
    ta: 'Indha thadava app unnodadhu. Mudhalla ovvoru request-um pudhu connection open pannum. Neraya request anuppu, edhu ellam fail aagudhu nu paaru. Apram pool-a on pannu, adhoda size-a maathi paaru. Oru connection na enna aagudhu, aaru na enna aagudhu? Kadaisila code oru connection-a marakka vidu, adha tap panni thirumba kondu vaa.',
  },
}

// Words around the picture: the live numbers, and the controls of "Try it yourself".
export const labels = {
  served: { shop: 'Served', computer: 'Answered' },
  waiting: { shop: 'In line', computer: 'Waiting' },
  lost: { shop: 'Left with nothing', computer: 'Failed' },
  tied: { shop: 'Ropes tied', computer: 'Opened' },
  ropes: { shop: 'Ropes', computer: 'Connections' },
  each: { shop: 'Ropes in each shop', computer: 'In each pool' },
  forgotten: { shop: 'Forgotten ropes', computer: 'Lost connections' },
  thinking: { shop: 'Thinking', computer: 'Doing other work' },
  right: { shop: 'Right size', computer: 'Right data' },
  wrong: { shop: 'Wrong size', computer: 'Wrong data' },
  pool: { shop: 'The ropes stay', computer: 'Connection pool' },
  size: { shop: 'Ropes', computer: 'Pool size' },
  crowd: { shop: 'People in 10 seconds', computer: 'Requests in 10 seconds' },
  forget: { shop: 'Let a helper forget a rope', computer: 'Let the code forget a connection' },
}

const say = (shop, computer, ok = false) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
// The live messages of "Try it yourself".
export const moods = {
  new: say(
    ['Every customer gets a new rope. Tying it takes longer than the bangles. How many people at once can that serve?', 'Ovvoru customer-kum pudhu kayiru. Adha katta valayal-a vida adhiga neram aagudhu. Ippadi ore nerathula ethana per-a samaalika mudiyum?'],
    ['Every request opens a new connection. Opening it takes longer than the question. How many requests at once can that serve?', 'Ovvoru request-um pudhu connection open pannudhu. Kelviya vida adha open panna adhiga neram aagudhu. Ippadi ore nerathula ethana request-a samaalika mudiyum?'], true),
  nobody: say(
    ['Nobody comes now, so no rope is needed. Let some people come.', 'Ippo yaarum varala, so kayiru thevai illa. Konjam per-a vara vidu.'],
    ['No request comes now, so no connection is needed. Send some requests.', 'Ippo endha request-um varala, so connection thevai illa. Konjam request anuppu.'], true),
  full: say(
    ['New ropes take too long for this crowd. When all six hooks are taken, the next customer is sent away. Let the ropes stay.', 'Indha kootathuku pudhu kayiru katta romba neram aagudhu. Aaru hook-um full aana, adutha customer verum kaiyoda poranga. Kayira angaye thonga vidu.'],
    ['New connections take too long for so many requests. When all six are open, the next request fails. Turn the pool on.', 'Ivlo request-ku pudhu connection open panna romba neram aagudhu. Aarum open-a irundha, adutha request fail aagum. Pool-a on pannu.']),
  ready: say(
    ['Nobody comes now, but the ropes hang ready for the next customer.', 'Ippo yaarum varala, aana adutha customer-kaaga kayiru ready-a thonguthu.'],
    ['No request comes now, but the open connections are ready for the next one.', 'Ippo endha request-um varala, aana adutha request-kaaga open connection ready-a iruku.'], true),
  good: say(
    ['All good. A rope that comes back goes to the next customer, and nobody waits long.', 'Ellam super. Thirumba vara kayiru adutha customer-ku pogudhu, yaarum romba neram wait pannala.'],
    ['All good. A connection that comes back goes to the next request, and none waits long.', 'Ellam super. Thirumba vara connection adutha request-ku pogudhu, edhuvum romba neram wait pannala.'], true),
  few: say(
    ['When many people come together, these ropes are too few. The last ones wait long, although Raju could do more. Add one more rope.', 'Neraya per onna vandha indha kayiru pathala. Raju innum adhigama seiya mudiyum, aanalum kadaisila nikkuravanga romba neram wait pannuranga. Innoru kayiru sethuko.'],
    ['When many requests come together, these connections are too few. The last ones wait long, although the database could do more. Make the pool one bigger.', 'Neraya request onna vandha indha connection pathala. Database innum adhigama seiya mudiyum, aanalum kadaisi request romba neram wait pannudhu. Pool-a onnu perusu pannu.']),
  many: say(
    ['Too many ropes for two hands. When many baskets hang there at once, Raju runs from rope to rope, and each one takes longer. Three or four ropes are better.', 'Rendu kaiku kayiru romba adhigam. Neraya koodai onna thonguna, Raju kayiru kayira oduvanga, ovvonnukum adhiga neram aagum. Moonu illana naalu kayiru thaan nalladhu.'],
    ['Too many connections for two cores. When many questions are there at once, they jump from one to the next, and each answer takes longer. Three or four are better.', 'Rendu core-ku connection romba adhigam. Neraya kelvi onna vandha, core onnula irundhu innonnuku thaavum, ovvoru badhilukum adhiga neram aagum. Moonu illana naalu thaan nalladhu.']),
  crowd: say(
    ['This crowd is too big for two hands. More ropes would only make Raju run. Let fewer people come.', 'Rendu kaiku indha kootam romba adhigam. Innum kayiru vecha Raju oditte thaan irupanga. Kammi per-a vara vidu.'],
    ['These are too many requests for two cores. A bigger pool would only make the cores jump. Send fewer requests.', 'Rendu core-ku indha request romba adhigam. Pool-a perusu panna core thaaviitte thaan irukum. Request-a kammi pannu.']),
  clearing: say(
    ['The ropes are enough for the people who come now. The trouble is from before, and Raju needs a moment to catch up.', 'Ippo varavangaluku indha kayiru podhum. Indha prachanai munnadiye vandhadhu, Raju-ku adha mudika konja neram venum.'],
    ['The connections are enough for the requests that come now. The trouble is from before, and the database needs a moment to catch up.', 'Ippo vara request-ku indha connection podhum. Indha prachanai munnadiye vandhadhu, database-ku adha mudika konja neram venum.']),
  forgot: say(
    ['One helper did not give the rope back. It is tied to the pole and helps nobody. Tap the pole to bring it back.', 'Oru helper kayira thirumba kudukala. Adhu thoon la kattinapadiye iruku, yaarukum use illa. Thoon-a tap panni kayira thirumba kondu vaa.'],
    ['The code did not give a connection back. This is a leak, and nobody can use that connection. Tap it to bring it back.', 'Code oru connection-a thirumba kudukala. Idhu thaan leak, andha connection-a yaarum use panna mudiyadhu. Adha tap panni thirumba kondu vaa.']),
  allForgot: say(
    ['No rope is left, because all of them are tied to a pole. Nobody gets bangles. Tap the pole to bring a rope back.', 'Oru kayiru kooda micham illa, ellame thoon la katti iruku. Yaarukum valayal kidaikala. Thoon-a tap panni kayira thirumba kondu vaa.'],
    ['No connection is left, because the code lost all of them. No request gets an answer. Tap one to bring it back.', 'Oru connection kooda micham illa, ellathaiyum code tholachuduchu. Endha request-kum badhil illa. Onna tap panni thirumba kondu vaa.']),
}

export const recap = {
  line: {
    en: 'A connection pool keeps a few open connections to the database. Each request borrows one, uses it for a moment, and gives it back.',
    ta: 'Connection pool na database-ku open-a irukura konjam connection-a ready-a vechukuradhu. Ovvoru request-um onna kadan vaangi, konja neram use pannitu, thirumba kudukum.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'A server asks a database again and again, for many users. That is nearly every website and app.',
        ta: 'Oru server neraya users-kaaga database kitta thirumba thirumba kekudhu na. Kitta thatta ella website-um app-um appadi thaan.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'A small program runs once and does all its work on one connection. And if your code runs in many tiny servers that live only a short time, a pool inside each one helps little. Then take one shared pool in front of the database.',
        ta: 'Oru chinna program oru thadava odi, ella velaiyaiyum ore connection la mudikudhu na vendam. Un code konja neram mattum irukura neraya kutti server la odudhu na, ovvonnukulla oru pool vekkuradhu romba udhavadhu. Apo database munnadi ellathukum serthu ore pool vechuko.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'Most requests lose no time with a new login. The database never gets more open connections than you allowed. When many people come at once, they wait a moment in the app, and the database can work in peace.',
        ta: 'Mukkalvaasi request-ku pudhu login-ku neram pogaadhu. Nee sonna alavuku mela database-ku connection pogaadhu. Neraya per onna vandha, avanga app la konja neram wait pannuvanga, database nimmadhiya vela seiyum.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'Open connections need some memory, even when nobody uses them. You must choose the right number, and count it for all servers together. If your code forgets to give connections back, the whole app stands still. And old connections must be tested, because they can be dead.',
        ta: 'Yaarum use pannala naalum, open connection-ku konjam memory venum. Sariyana number-a nee thaan mudivu pannanum, adhaiyum ella server-aiyum serthu kanakku podanum. Un code connection-a thirumba kuduka marandha, muzhu app-um ninnudum. Pazhaya connection dead-a irukalam, so adha test pannanum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'HikariCP for Java, node-postgres for Node.js and ADO.NET for C# keep the pool inside the app. PgBouncer and Amazon RDS Proxy are shared pools in front of the database.',
        ta: 'Java-ku HikariCP, Node.js-ku node-postgres, C#-ku ADO.NET, idhu ellam app kullaye pool vechukum. PgBouncer, Amazon RDS Proxy, idhu rendum database munnadi nikkura shared pool.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'Why does an app keep its connections open?',
    options: ['Because the database forgets the data when they close', 'Because opening a new one takes longer than a small question'],
    right: 1,
    why: { en: 'In step 1 the rope took much longer than the bangles.', ta: 'Step 1 la valayal-a vida kayiruku thaan romba neram aachu.' },
  },
  {
    q: 'All connections of the pool are busy, and one more request comes. What does the pool do?',
    options: ['It lets the request wait until one comes back', 'It opens more and more connections', 'It sends the request to another database'],
    right: 0,
    why: { en: 'In step 4 the guests waited in a line, and each rope that came back went to the next one.', ta: 'Step 4 la kalyana kootam line la wait pannanga, thirumba vandha kayiru adutha aalukku ponadhu.' },
  },
  {
    q: 'Your app is slow, so you make the pool much bigger. What can happen?',
    options: ['It is always faster', 'Nothing changes for the database', 'It gets even slower, because the database has too much to do at once'],
    right: 2,
    why: { en: 'In step 5 there were six baskets, but Raju still had only two hands.', ta: 'Step 5 la aaru koodai irundhuchu, aana Raju-ku rendu kai thaan.' },
  },
  {
    q: 'The database allows 100 connections. You start 6 servers, each with a pool of 20. What happens on a busy day?',
    options: ['Some requests fail, because 6 times 20 is more than 100', 'All is fine, because 20 is less than 100'],
    right: 0,
    why: { en: 'You must count for all servers together. In step 8 the third shop got no rope.', ta: 'Ella server-aiyum serthu kanakku podanum. Step 8 la moonavadhu kadai-ku kayire kidaikala.' },
  },
  {
    q: 'An app runs on many small servers, and only a few of them are busy at any time. Which type fits best?',
    options: ['Each shop has its own ropes (pool inside the app)', 'One rope stand for all shops (shared pool)'],
    right: 1,
    why: { en: 'With a shared pool, the connections go to the server that needs them now.', ta: 'Shared pool la, ippo endha server-ku thevaiyo adhuku connection pogum.' },
  },
]
