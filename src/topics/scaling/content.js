// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

const CROWD = 34 // people in 10 seconds on a very hot day, the same in steps 3, 5 and 6
const three = [{ taps: 5 }, { taps: 5 }, { taps: 5 }]
const two = [{ taps: 2 }, { taps: 2 }]
// Six homes come for their free pot, and homes 2 and 5 try a second time.
const day = [1, 2, 3, 4, 2, 5, 6, 5]

export const steps = [
  {
    sim: { tanks: [{ taps: 1 }], send: 13 },
    title: 'Summer comes, and the line grows',
    shop: {
      en: 'A water shop has one tank with one tap, and one person at a time can fill a pot. Now it is summer, and many more people come than before. Soon the line is long, and everybody waits.',
      ta: 'Oru thanni kadai la ore oru tank, adhula ore oru tap. Oru nerathula oruthar thaan kudam pidikka mudiyum. Ippo veyil kaalam, munna vida romba per varanga. Konja nerathula periya line, ellarum wait pannuranga.',
    },
    computer: {
      en: 'An app runs on one small server, and it can do one request at a time. Now many more users come than before. Soon the line is long, and every request waits.',
      ta: 'Oru app oru chinna server la odudhu. Adhu oru nerathula oru request thaan seiyum. Ippo munna vida romba users varanga. Konja nerathula periya line, ella request-um wait pannudhu.',
    },
  },
  {
    sim: { tanks: [{ taps: 4 }], send: 13 },
    title: 'A bigger tank',
    shop: {
      en: 'The owner takes the small tank away and buys a bigger one. It has four taps, so up to four people fill their pots at the same time. For the people nothing is new: it is still one tank in the same place.',
      ta: 'Owner chinna tank-a eduthutu, perusa onnu vaanguranga. Adhula naalu tap, so ore nerathula naalu per varaikum kudam pidikalam. Varavangaluku edhuvum pudhusu illa: adhe edathula ore tank thaan.',
    },
    computer: {
      en: 'The app moves to a stronger server with four cores. A core is the part that does the work, so up to four requests are done at the same time. Making one machine stronger is called vertical scaling, or scaling up.',
      ta: 'App ippo naalu core irukura periya server ku maarudhu. Velai seiyura part thaan core, so ore nerathula naalu request varaikum nadakum. Oru machine-a innum strong aakuradhu peru vertical scaling, illana scaling up.',
    },
  },
  {
    sim: { tanks: [{ taps: 6 }], send: CROWD },
    title: 'There is no bigger tank',
    shop: {
      en: 'On a very hot day a big crowd comes. The owner now has the biggest tank that anybody sells, with six taps. All six taps run all the time, and still the line is long. A bigger tank cannot be bought.',
      ta: 'Romba veyil adikura naal, periya kootam varudhu. Owner kitta ippo kadai la kidaikura romba periya tank iruku, aaru tap oda. Aaru tap-um nikkama odudhu, aanalum line perusu thaan. Idha vida perusa vaanga mudiyadhu.',
    },
    computer: {
      en: 'On a very busy day a big crowd comes. The app now runs on the biggest server that it can get. All its cores work all the time, and still the line is long. One machine can only grow up to a limit, and the biggest ones cost a lot.',
      ta: 'Romba busy-aana naal, periya kootam varudhu. App ippo kidaikura romba periya server la odudhu. Ella core-um nikkama velai seiyudhu, aanalum line perusu thaan. Oru machine oru alavuku mela valara mudiyadhu, romba perusu na velaiyum romba jaasthi.',
    },
  },
  {
    sim: { tanks: [{ taps: 6 }], send: 10, closing: { tank: 0, open: 3, shut: 10, again: 8 } },
    title: 'One tank, and it is closed',
    shop: {
      en: 'Sometimes the tank must be closed, because it has a crack or because another tank is put in its place. Then nobody gets water. The line grows, and everybody waits until the tank is open again.',
      ta: 'Sila neram tank-a moodanum. Adhula vedippu vandhirukum, illana vera tank vekka vendi irukum. Apo yaarukum thanni kidaikadhu. Line valarum, tank marubadiyum thirakkura varaikum ellarum wait pannanum.',
    },
    computer: {
      en: 'Sometimes the server must stop, because something breaks or because it must become bigger. Then nobody gets an answer. The line grows, and every request waits until the server is back. If one part can stop everything, it is called a single point of failure.',
      ta: 'Sila neram server nikkanum. Edhavadhu odanjirukum, illana adha perusu aaka vendi irukum. Apo yaarukum badhil varadhu. Line valarum, server thirumbi vara varaikum ella request-um wait pannum. Ore oru part ellathaiyum niruthidum na, adhu peru single point of failure.',
    },
  },
  {
    sim: { tanks: three, send: CROWD },
    title: 'More tanks, side by side',
    shop: {
      en: 'The owner tries something else and puts three tanks side by side. None of them is the biggest. The same big crowd comes, and nobody waits long. A helper at the front tells each person which tank to go to.',
      ta: 'Owner ippo vera maari yosichu, moonu tank-a pakkathu pakkathula vekkuranga. Edhuvume romba periya tank illa. Adhe periya kootam thaan varudhu, aana yaarum romba neram wait pannala. Munnadi oru helper, yaar endha tank ku ponum nu solluvanga.',
    },
    computer: {
      en: 'The app now runs on three servers side by side. None of them is the biggest. The same big crowd comes, and nobody waits long. Adding more machines is called horizontal scaling, or scaling out. A load balancer tells each request which server to go to.',
      ta: 'App ippo moonu server la pakkathu pakkathula odudhu. Edhuvume romba periya server illa. Adhe periya kootam thaan varudhu, aana yaarum romba neram wait pannala. Innum machine-a serkuradhu peru horizontal scaling, illana scaling out. Endha request endha server ku ponum nu load balancer sollum.',
    },
  },
  {
    sim: { tanks: three, send: CROWD, closing: { tank: 1, open: 6, shut: Infinity } },
    title: 'One tank breaks, the others go on',
    shop: {
      en: 'Tank 2 gets a crack and is closed. Its people walk over to the other two tanks. These taps have more to do now, but everybody still gets water. The shop does not close.',
      ta: 'Tank 2 la vedippu vandhu moodi iruku. Anga ninnavanga matha rendu tank ku poidranga. Andha tap-ku ippo velai jaasthi, aana ellarukum thanni kidaikudhu. Kadai moodave illa.',
    },
    computer: {
      en: 'Server 2 breaks and stops. Its requests go to the other two servers. These cores have more to do now, but everybody still gets an answer. The app does not stop.',
      ta: 'Server 2 odanju ninnuduchu. Adhoda request ellam matha rendu server ku poidudhu. Andha core-ku ippo velai jaasthi, aana ellarukum badhil kidaikudhu. App nikkave illa.',
    },
  },
  {
    sim: { tanks: two, send: 9, homes: day, book: 'own' },
    title: 'Each tank has its own book',
    shop: {
      en: 'Today each home may take one free pot. Each tank has its own book, and there the home gets a tick. Home 2 takes a pot, and then goes to the other tank. That book knows nothing about the first pot. So Home 2 gets two, and Home 5 does the same.',
      ta: 'Inniku ovvoru veetukum oru kudam free. Ovvoru tank-kum thani book iruku, adhula andha veetuku tick poduvanga. Home 2 oru kudam vaangitu, apram innoru tank ku poranga. Mudhal kudam pathi andha book-ku theriyadhu. So Home 2 ku rendu kidaikudhu, Home 5-um adhe maari pannuranga.',
    },
    computer: {
      en: 'Today each user may use a coupon once. Each server writes this only in its own memory. User 2 uses the coupon, and then a request goes to the other server. That memory knows nothing about the first time. So User 2 gets it twice, and so does User 5.',
      ta: 'Inniku ovvoru user-um coupon-a oru thadava use pannalam. Ovvoru server-um adha than memory la mattum ezhudhi vekkudhu. User 2 coupon-a use panniyachu, apram oru request innoru server ku pogudhu. Mudhal thadava pathi andha memory-ku theriyadhu. So User 2 ku rendu thadava kidaikudhu, User 5 kum thaan.',
    },
  },
  {
    sim: { tanks: two, send: 9, homes: day, book: 'one' },
    title: 'One book for all tanks',
    shop: {
      en: 'Now there is only one book, and both tanks look into it. Home 2 comes to the other tank for a second pot. The tick is already in the book, so there is no second pot. Now it does not matter which tank you go to.',
      ta: 'Ippo ore oru book thaan, rendu tank-um adha thaan paakum. Home 2 rendavadhu kudam-kaaga innoru tank ku varanga. Book la munnadiye tick iruku, so rendavadhu kudam kidaiyadhu. Ippo nee endha tank ku ponaalum onnu thaan.',
    },
    computer: {
      en: 'Now there is one shared database, and both servers look into it. User 2 tries the coupon again on the other server. It is already marked as used, so there is no second time. Now it does not matter which server gets the request.',
      ta: 'Ippo ore oru shared database, rendu server-um adha thaan paakum. User 2 innoru server la coupon-a marubadiyum try pannuranga. Munnadiye use aayiduchu nu adhula iruku, so rendavadhu thadava kidaiyadhu. Ippo request endha server ku ponaalum onnu thaan.',
    },
  },
  {
    sim: {
      tanks: [{ taps: 4 }], slots: 4, send: 6,
      plan: { loop: 44, parts: [{ at: 0, tanks: 1, send: 6 }, { at: 6, tanks: 4 }, { at: 9, send: 42, festival: true }, { at: 31, send: 6, over: true }, { at: 34, tanks: 1 }] },
    },
    title: 'You use this every day',
    shop: {
      en: 'On normal days one tank is enough. Then the temple festival comes, and the whole town is thirsty. The owner rents three more tanks before the crowd comes. When the festival is over, the three go back, so nobody pays for empty tanks.',
      ta: 'Saadharana naal la oru tank podhum. Apram kovil thiruvizha varudhu, oorey dhaagama iruku. Kootam varradhuku munnadiye owner innum moonu tank vaadagaiku edukuranga. Thiruvizha mudinjadhum andha moonum thirumbi poidum, so summa irukura tank ku yaarum kaasu kudukka vendam.',
    },
    computer: {
      en: 'On normal days one server is enough. Then the exam results come, and everybody opens the website. The team rents three more servers before the crowd comes. When the rush is over, the three go back, so nobody pays for servers that do nothing.',
      ta: 'Saadharana naal la oru server podhum. Apram exam results varudhu, ellarum website-a open pannuranga. Kootam varradhuku munnadiye team innum moonu server vaadagaiku edukuranga. Kootam mudinjadhum andha moonum thirumbi poidum, so summa irukura server ku yaarum kaasu kudukka vendam.',
    },
  },
]

export const tryIt = {
  sim: { tanks: [{ taps: 2 }], slots: 4, send: 6, start: { taps: 2 } },
  title: 'Now it is your turn',
  shop: {
    en: 'This time the water shop is yours. Let more people come until the line grows. Then help them with bigger tanks, or with more tanks. Also close a tank, and see who still gets water.',
    ta: 'Indha thadava thanni kadai unnodadhu. Line valara varaikum innum neraya per-a vara vidu. Apram periya tank, illana innum neraya tank vechu help pannu. Oru tank-a moodiyum paaru, yaaruku innum thanni kidaikudhu nu theriyum.',
  },
  computer: {
    en: 'This time the servers are yours. Let more requests come until the line grows. Then help with bigger servers, or with more servers. Also stop a server, and see who still gets an answer.',
    ta: 'Indha thadava server ellam unnodadhu. Line valara varaikum innum neraya request vara vidu. Apram periya server, illana innum neraya server vechu help pannu. Oru server-a niruthiyum paaru, yaaruku innum badhil kidaikudhu nu theriyum.',
  },
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  time: 'Time in line',
  done: { shop: 'Pots in 10s', computer: 'Done in 10s' },
  taps: { shop: 'Taps running', computer: 'Cores working' },
  waiting: 'Waiting',
  day: 'Day',
  first: { shop: 'Free pots', computer: 'Coupons used' },
  twice: { shop: 'Second pots', computer: 'Used twice' },
  refused: { shop: 'Second try: no', computer: 'Second try: no' },
  drum: { shop: 'Drum: time left', computer: 'Big job: time left' },
  small: { shop: 'Pots in 10s', computer: 'Small in 10s' },
  tubs: { shop: 'Tubs in 10s', computer: 'Reports in 10s' },
  send: { shop: 'People in 10 seconds', computer: 'Requests in 10 seconds' },
  size: { shop: 'Taps on each tank', computer: 'Cores in each server' },
  tanks: { shop: 'Tanks', computer: 'Servers' },
  close: { shop: 'Close a tank', computer: 'Stop a server' },
  tank: { shop: 'Tank', computer: 'Server' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  lonely: say(
    ['Nobody waits long. But everything hangs on one tank. Close it, and see what happens.', 'Yaarum romba neram wait pannala. Aana ellam ore oru tank-a nambi iruku. Adha moodi paaru, enna aagudhu nu theriyum.'],
    ['Nobody waits long. But everything hangs on one server. Stop it, and see what happens.', 'Yaarum romba neram wait pannala. Aana ellam ore oru server-a nambi iruku. Adha niruthi paaru, enna aagudhu nu theriyum.'], true),
  good: say(
    ['Nobody waits long, and there is more than one tank. Close one, or let more people come.', 'Yaarum romba neram wait pannala, onnuku mela tank-um iruku. Onna moodi paaru, illana innum neraya per-a vara vidu.'],
    ['Nobody waits long, and there is more than one server. Stop one, or let more requests come.', 'Yaarum romba neram wait pannala, onnuku mela server-um iruku. Onna niruthi paaru, illana innum neraya request vara vidu.'], true),
  most: say(
    ['Even this big crowd gets its water soon. Now close one tank, and see if the others are enough.', 'Ivlo periya kootathukum seekiram thanni kidaikudhu. Ippo oru tank-a moodi, mathadhu podhuma nu paaru.'],
    ['Even this big crowd gets its answers soon. Now stop one server, and see if the others are enough.', 'Ivlo periya kootathukum seekiram badhil kidaikudhu. Ippo oru server-a niruthi, mathadhu podhuma nu paaru.'], true),
  spare: say(
    ['Nobody waits long, but at least half of the taps are not needed. You pay for them too.', 'Yaarum romba neram wait pannala, aana paadhi tap-aavadhu thevai illa. Adhukum nee thaan kaasu kudukanum.'],
    ['Nobody waits long, but at least half of the cores are not needed. You pay for them too.', 'Yaarum romba neram wait pannala, aana paadhi core-aavadhu thevai illa. Adhukum nee thaan kaasu kudukanum.'], true),
  partly: say(
    ['A tank is closed, but the open taps are enough. Everybody still gets water.', 'Tank moodi iruku, aana thirandhu irukura tap podhum. Ellarukum innum thanni kidaikudhu.'],
    ['A server has stopped, but the other cores are enough. Everybody still gets an answer.', 'Server ninnuduchu, aana matha core podhum. Ellarukum innum badhil kidaikudhu.'], true),
  rolling: say(
    ['One tank at a time is closed and gets its new size. The other tanks still give water.', 'Oru nerathula oru tank mattum moodi, pudhu size ku maarudhu. Matha tank la innum thanni varudhu.'],
    ['One server at a time stops and gets its new size. The other servers still answer.', 'Oru nerathula oru server mattum ninnu, pudhu size ku maarudhu. Matha server innum badhil anuppudhu.']),
  swap: say(
    ['The tank is closed, because it gets its new size. No other tank is open, so everybody waits.', 'Tank pudhu size ku maarudhu, so moodi iruku. Vera endha tank-um thirandhu illa, so ellarum wait pannanum.'],
    ['The server has stopped, because it gets its new size. No other server is running, so everybody waits.', 'Server pudhu size ku maarudhu, so ninnuduchu. Vera endha server-um odala, so ellarum wait pannanum.']),
  closed: say(
    ['No tank is open, so nobody gets water. Open a tank again, or bring one more.', 'Endha tank-um thirandhu illa, so yaarukum thanni illa. Oru tank-a marubadiyum thira, illana innum onnu kondu vaa.'],
    ['No server is running, so nobody gets an answer. Start a server again, or add one more.', 'Endha server-um odala, so yaarukum badhil illa. Oru server-a marubadiyum start pannu, illana innum onnu seru.']),
  more: say(
    ['More people come than these taps can serve. Watch the line.', 'Indha tap-aala mudiyuradha vida jaasthi per varanga. Line-a paaru.'],
    ['More requests come than these cores can do. Watch the line.', 'Indha core-aala mudiyuradha vida jaasthi request varudhu. Line-a paaru.']),
  over: say(
    ['More people come than these taps can serve, so many stand in line for long. How can you help them?', 'Indha tap-aala mudiyuradha vida jaasthi per varanga, so neraya per romba neram line la nikkuranga. Nee eppadi help pannuva?'],
    ['More requests come than these cores can do, so many stand in line for long. How can you help?', 'Indha core-aala mudiyuradha vida jaasthi request varudhu, so neraya request romba neram line la nikkudhu. Nee eppadi help pannuva?']),
  settling: say(
    ['Now there are enough taps. But the people from before are still in line, and that can take a while.', 'Ippo tap podhum. Aana munnadi vandhavanga innum line la irukanga, adhuku konjam neram aagum.'],
    ['Now there are enough cores. But the requests from before are still in line, and that can take a while.', 'Ippo core podhum. Aana munnadi vandha request innum line la iruku, adhuku konjam neram aagum.'], true),
}

export const recap = {
  line: {
    en: 'When one machine is not enough, make it bigger or add more machines. Bigger is simple, but it has a limit. More can go on growing, and one may break, but the machines must share what they know.',
    ta: 'Oru machine podhala na, adha perusu aaku, illana innum machine seru. Perusu aakuradhu simple, aana adhuku oru limit iruku. Neraya machine na innum valarum, onnu odanjaalum paravailla, aana therinjadha ellam share pannikanum.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'The machine is busy nearly all the time and the line grows, or you know that a big day is coming. Often people first make the machine bigger, and add more when it must never stop.',
        ta: 'Machine kitta thatta eppavum busy, line-um valarudhu na. Illana oru periya naal varudhu nu munnadiye therinja. Usual-a mudhalla machine-a perusu aakuvanga, adhu nikkave koodadhu na innum neraya serpanga.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'The machine has free time and still the app feels slow. Then look for the slow part first, such as a bad search in the database. More machines only hide it.',
        ta: 'Machine free-a iruku, aanalum app slow-a iruku na. Apo mudhalla edhu slow nu kandupudi, database la oru mosamaana search maari. Innum machine serthaa adhu maraiyum, sari aagadhu.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'More people are served at the same time. A bigger machine needs little change in the app. With more machines one can break, and you can add and remove them day by day.',
        ta: 'Ore nerathula innum neraya per-ku velai nadakum. Periya machine na app la romba maatha vendam. Neraya machine na onnu odanjaalum paravailla, dhinamum thevaiku yetha maari serkalam, edukalam.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'A bigger machine has a limit, usually stops while it changes, and is a single point of failure. More machines need a load balancer, a shared place for the data, and people who look after all of it.',
        ta: 'Periya machine-ku oru limit iruku, maathumbodhu usual-a nikkum, adhu odanja ellam nikkum. Neraya machine na load balancer venum, data-ku oru pothuvaana edam venum, adha ellam paathuka aalum venum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'Kubernetes and Docker Swarm run many copies of an app. Terraform writes down the size and the number of machines. AWS, Azure and Google Cloud rent small and big machines by the hour or less.',
        ta: 'Kubernetes, Docker Swarm rendum oru app-a niraya copy-a oda vekkum. Terraform la machine oda size-um number-um ezhudhi vekalam. AWS, Azure, Google Cloud la chinna machine, periya machine rendum mani kanakku la vaadagaiku kidaikum.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'A ticket website runs on the biggest server that it can rent, and the line still grows. What now?',
    options: ['Wait for a bigger server', 'Run it on more servers', 'Tell people to use it less'],
    right: 1,
    why: { en: 'One machine has a limit, as in step 3. More machines side by side can go on growing.', ta: 'Step 3 la paatha maari, oru machine-ku oru limit iruku. Pakkathu pakkathula neraya machine vecha innum valaralam.' },
  },
  {
    q: 'Your app runs on two servers. Some people use a coupon twice. Why?',
    options: ['Each server remembers it only for itself', 'The servers are too small', 'Two servers are always slower'],
    right: 0,
    why: { en: 'It is the same as the two books in step 7. Both servers must ask one shared database.', ta: 'Step 7 la vandha rendu book maari thaan. Rendu server-um ore oru shared database-a thaan kekkanum.' },
  },
  {
    q: 'One big job cannot be split, and it takes one hour. You add four more servers of the same kind. How long does the job take?',
    options: ['Twelve minutes', 'No time at all', 'Still one hour'],
    right: 2,
    why: { en: 'The job can use only one server, and the others cannot help. A server with a faster core would.', ta: 'Andha job oru server-a thaan use pannum, mathadhu help panna mudiyadhu. Vegamana core irukura server irundha help aagum.' },
  },
  {
    q: 'A small shop app has one server, and it has free time all day. But it must never stop, not even for a minute. What helps most?',
    options: ['A second server beside it', 'A much bigger server', 'Nothing, it is fast enough'],
    right: 0,
    why: { en: 'The size is not the problem. If the only server breaks, everything stops, as in step 4.', ta: 'Size prachana illa. Irukura ore server odanja ellam ninnudum, step 4 la paatha maari.' },
  },
]
