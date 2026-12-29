// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.
import { LUCK } from './sim.js'

export const steps = [
  {
    sim: { rule: 'count', rate: 1.5 },
    title: 'Three milk booths',
    shop: {
      en: 'Around a park runs a round road with 24 homes. Ponni puts three milk booths in the park. The homes count: 1, 2, 3, 1, 2, 3. So each home has its own booth. That booth keeps the milk card of the home, and one look at it is enough. Each child gets milk quickly.',
      ta: 'Oru park-a suthi round-a oru road, adhula 24 veedu. Ponni park la moonu paal booth vekkuranga. Veedu ellam 1, 2, 3, 1, 2, 3 nu ennikum. So ovvoru veetukum oru booth. Andha veetoda paal card andha booth la irukum, adha paatha podhum. Pasanga seekirama paal vaangitu poranga.',
    },
    computer: {
      en: 'An app shows photos. Three cache servers keep copies, so nobody has to ask the slow database. Each photo has a key, and a small sum gives it a number. The numbers go to server 1, 2, 3, 1, 2, 3. So the app always knows which server has the copy.',
      ta: 'Oru app photo kaatudhu. Moonu cache server copy vechiruku, so slow-ana database-a yaarum keka vendam. Ovvoru photo-kum oru key iruku, oru chinna kanakku adhuku oru number kudukum. Andha number ellam server 1, 2, 3, 1, 2, 3 nu pogum. So endha server la copy iruku nu app-ku eppavum theriyum.',
    },
  },
  {
    sim: { rule: 'count', room: 4, rate: 1.5, patience: 8, events: [{ at: 6, every: 48, do: 'open', booth: 3 }, { at: 30, every: 48, do: 'close', booth: 3 }] },
    title: 'One more booth, and nothing fits',
    shop: {
      en: 'Ponni opens a fourth booth to help. Now the homes count 1, 2, 3, 4. But then 18 of the 24 homes get another booth, and their card is not there. Each time, the booth must phone the milk office. The office takes one call at a time. The lines grow, and some leave with nothing. When Booth 4 closes, it all happens again.',
      ta: 'Udhavi-ku Ponni naalavadhu booth thorakuranga. Ippo veedu ellam 1, 2, 3, 4 nu ennudhu. Aana 24 la 18 veetuku vera booth vandhududhu, avanga card anga illa. Ovvoru thadavaiyum booth la irundhu paal office-ku phone pannanum. Office oru nerathula oru call thaan edukum. Line perusa aagudhu, sila per onnum vaangama kelambidranga. Booth 4 moodum bodhu, marubadiyum idhe kadhai.',
    },
    computer: {
      en: 'A fourth server starts, and the sum now counts to 4. So 18 of the 24 keys belong to another server, and their copy is not there. This is called a cache miss. Each miss must ask the database, and it is slow. The lines grow, and some requests fail. When Server 4 stops, it all happens again.',
      ta: 'Naalavadhu server start aagudhu, ippo kanakku 4 varaikum ennudhu. So 24 la 18 key vera server-ku poidudhu, adhoda copy anga illa. Idhuku peru cache miss. Ovvoru miss-kum database-a kekanum, adhu slow. Line perusa aagudhu, sila request fail aagudhu. Server 4 nikkum bodhu, marubadiyum idhe kadhai.',
    },
  },
  {
    sim: { rule: 'ring', rate: 1.5 },
    title: 'Walk on to the next board',
    shop: {
      en: 'So Ponni stops the counting. Each booth puts up one board at the road. Every child walks along the road, always in the same direction. At the first board, the child turns into the park and goes to that booth. So each home finds the same booth every day, and all its cards are there.',
      ta: 'So Ponni andha ennikaiya niruthidranga. Ovvoru booth-um road la oru board vekkudhu. Ella pasangalum road la nadakuranga, eppavum ore pakkam thaan. Mudhalla varra board la park ulla thirumbi, andha booth-ku poranga. So ovvoru veedum dhinamum adhe booth-ku pogum, card ellam angaye irukum.',
    },
    computer: {
      en: 'Now each key gets a place on a ring. A hash function does this: the same key always gets the same place. Each server has a place on the ring too. From the key, go on to the next server. That one keeps the copy. This is called a hash ring.',
      ta: 'Ippo ovvoru key-kum oru ring la oru edam. Idha hash function pannudhu: adhe key-ku eppavum adhe edam thaan. Server-kum ring la oru edam iruku. Key la irundhu adutha server varaikum po. Copy anga thaan irukum. Idhuku peru hash ring.',
    },
  },
  {
    sim: { rule: 'ring', room: 4, rate: 1.5, events: [{ at: 6, every: 48, do: 'open', booth: 3 }, { at: 30, every: 48, do: 'close', booth: 3 }] },
    title: 'A new booth changes only a few homes',
    shop: {
      en: 'Booth 4 opens again and puts up its board. Only the 4 homes before this board turn in here now. All other homes walk to the same board as before, and their cards are still right. The office gets only a few calls, and everybody gets milk.',
      ta: 'Booth 4 marubadi thorandhu, adhoda board-a vekkudhu. Andha board-ku munnadi irukura 4 veedu mattum thaan ippo inga thirumbum. Matha veedu ellam pazhaya board-ke pogudhu, avanga card-um sariya iruku. Office-ku konjam call thaan varudhu, ellarukum paal kidaikudhu.',
    },
    computer: {
      en: 'Server 4 starts and gets its place on the ring. Only the 4 keys before this place belong to it now. All other keys keep their server, and their copies are still right. The database gets only a few questions. This is called consistent hashing.',
      ta: 'Server 4 start aagi, ring la adhoda edam kidaikudhu. Andha edathuku munnadi irukura 4 key mattum thaan ippo adhuku sondham. Matha key ellam pazhaya server la thaan, copy-um sariya iruku. Database-ku konjam kelvi thaan pogudhu. Idhuku peru consistent hashing.',
    },
  },
  {
    sim: { rule: 'ring', rate: 1.3, patience: 25, events: [{ at: 5, every: 48, do: 'close', booth: 1 }, { at: 32, every: 48, do: 'open', booth: 1 }] },
    title: 'A booth is closed',
    shop: {
      en: 'Today Booth 2 closes for some time, and its board is covered. Its children just walk on to the next board, and that is Booth 3. The homes of Booth 1 see no change at all. But Booth 3 now has the homes of two booths, and its line gets long.',
      ta: 'Innaiku Booth 2 konja neram moodi iruku, adhoda board-aiyum moodidranga. Andha pasanga appadiye adutha board varaikum nadakuranga, adhu Booth 3. Booth 1 veetuku ellam oru maatramum illa. Aana Booth 3-ku ippo rendu booth oda veedu, so adhoda line neelama aagudhu.',
    },
    computer: {
      en: 'Server 2 stops for some time. Its keys just go on to the next server on the ring, and that is Server 3. The keys of Server 1 see no change at all. But Server 3 now has the keys of two servers, and its line gets long.',
      ta: 'Server 2 konja neram ninnududhu. Adhoda key ellam ring la adutha server-ku pogudhu, adhu Server 3. Server 1 oda key-ku oru maatramum illa. Aana Server 3 kitta ippo rendu server oda key, so adhoda line neelama aagudhu.',
    },
  },
  {
    sim: { rule: 'ring', boards: LUCK, rate: 1.32, patience: 40, before: 25 },
    title: 'The boards stand by luck',
    shop: {
      en: 'There is one more problem. Each booth took a number out of a box, and put its board at this place. So the place is only luck. This time all three boards are close together, and 20 homes walk to the board of Booth 1. Its line is long. Booth 2 and Booth 3 have only 2 homes each, and very little to do.',
      ta: 'Innoru problem-um iruku. Ovvoru booth-um oru box la irundhu oru number eduthu, andha edathula board vechudhu. So edam verum luck thaan. Indha thadava moonu board-um pakkathu pakkathula iruku, 20 veetu pasanga Booth 1 board-ku thaan poranga. Adhoda line neelam. Booth 2-kum Booth 3-kum rendu rendu veedu thaan, romba kammi vela.',
    },
    computer: {
      en: 'There is one more problem. The hash function also gives each server its place, and that is only luck. This time all three places are close together, and 20 keys go to Server 1. Its line is long. Server 2 and Server 3 have only 2 keys each, and very little to do.',
      ta: 'Innoru problem-um iruku. Server oda edathaiyum hash function thaan kudukudhu, adhu verum luck. Indha thadava moonu edamum pakkathu pakkathula iruku, 20 key Server 1 ku pogudhu. Adhoda line neelam. Server 2-kum Server 3-kum rendu rendu key thaan, romba kammi vela.',
    },
  },
  {
    sim: { rule: 'many', rate: 1.6 },
    title: 'Four boards for each booth',
    shop: {
      en: 'Ponni has an idea. Each booth takes four numbers out of the box, and puts up four boards. Now the good luck and the bad luck mix. Every booth gets 8 homes, some from here and some from there. All three have the same work, and the lines stay short.',
      ta: 'Ponni-ku oru idea varudhu. Ovvoru booth-um box la irundhu naalu number eduthu, naalu board vekkudhu. Ippo nalla luck, ketta luck ellam kalandhududhu. Ovvoru booth-kum 8 veedu, inga konjam anga konjam. Moonukum ore alavu vela, line-um chinnadhave iruku.',
    },
    computer: {
      en: 'So each server gets four places on the ring. Now good luck and bad luck mix. Every server gets 8 keys, some from here and some from there. All three have the same work. These places are called virtual nodes. Real systems use many more, often 100 or more for each server.',
      ta: 'So ovvoru server-kum ring la naalu edam. Ippo nalla luck, ketta luck ellam kalandhududhu. Ovvoru server-kum 8 key, inga konjam anga konjam. Moonukum ore alavu vela. Indha edathuku peru virtual node. Unmaiyana system la innum neraya irukum, ovvoru server-kum 100-ku mela kooda.',
    },
  },
  {
    sim: { rule: 'many', open: 4, rate: 1.5, events: [{ at: 5, every: 40, do: 'close', booth: 1 }, { at: 27, every: 40, do: 'open', booth: 1 }] },
    title: 'Now everybody helps a little',
    shop: {
      en: 'Four booths are open, and Booth 2 closes again. All its four boards are covered. After each of them comes the board of a different booth. So its 6 homes are shared: each of the other three booths gets 2 of them. No booth gets a very long line.',
      ta: 'Naalu booth thorandhiruku, Booth 2 marubadiyum moodudhu. Adhoda naalu board-aiyum moodidranga. Ovvoru board-ku apramum vera vera booth oda board varudhu. So andha 6 veeta pangu potukuranga: matha moonu booth-kum 2 veedu. Endha booth laiyum romba neelamana line illa.',
    },
    computer: {
      en: 'Four servers run, and Server 2 stops again. Its four places on the ring are gone. After each of them comes a different server. So its 6 keys are shared: each of the other three servers gets 2 of them. No server gets a very long line.',
      ta: 'Naalu server odudhu, Server 2 marubadiyum ninnududhu. Ring la adhoda naalu edamum poidudhu. Ovvoru edathuku apramum vera vera server varudhu. So andha 6 key-a pangu potukudhu: matha moonu server-kum 2 key. Endha server laiyum romba neelamana line illa.',
    },
  },
  {
    sim: { rule: 'many', room: 4, rate: 1.2, events: [{ at: 3, every: 48, do: 'open', booth: 3 }, { at: 8, every: 48, do: 'rate', rate: 2.5 }, { at: 32, every: 48, do: 'rate', rate: 1.2 }, { at: 36, every: 48, do: 'close', booth: 3 }] },
    title: 'The morning of Pongal',
    shop: {
      en: 'On Pongal morning every home needs more milk, so many more children come. Ponni opens Booth 4 just before, and closes it after the rush. Each time only 6 homes change, so it goes quickly. All children get their milk, and the Pongal can boil over.',
      ta: 'Pongal kaalaila ella veetukum adhiga paal venum, so innum neraya pasanga varanga. Adhuku konjam munnadiye Ponni Booth 4-a thorakuranga, kootam kammi aana apram moodidranga. Ovvoru thadavaiyum 6 veedu thaan maarudhu, so seekirama mudinjidudhu. Ella pasangalukum paal kidaikudhu, Pongal-um pongidudhu.',
    },
    computer: {
      en: 'On the day of the exam results, many more people open one website. It starts Server 4 just before, and stops it after the rush. Each time only 6 keys change, so the database stays calm. A database such as Cassandra shares its data in this way too.',
      ta: 'Exam result varra naal la, innum neraya per ore website-a thorakuranga. Adhuku konjam munnadiye Server 4 start aagudhu, kootam kammi aana apram nikkudhu. Ovvoru thadavaiyum 6 key thaan maarudhu, so database amaidhiya iruku. Cassandra maari database-um data-va indha maari thaan pirichu vekkudhu.',
    },
  },
]

export const tryIt = {
  sim: { trying: true, rule: 'many', room: 4, rate: 1.5 },
  title: 'Now it is your turn',
  shop: {
    en: 'Now the booths are yours. Open Booth 4, or press a booth to close it. How many homes get another booth, and how busy is the office? Then let the homes count, and do the same again. Then let Home 5 have a wedding, so many children come from there.',
    ta: 'Ippo booth ellam unnudhu. Booth 4-a thora, illana oru booth-a amukki moodu. Ethana veetuku vera booth varudhu, office evlo busy-a iruku? Apram count pannura rule-a choose panni, marubadi adhaiye pannu. Kadaisiya, Veedu 5 la kalyanam nadakattum, anga irundhu neraya pasanga varuvanga.',
  },
  computer: {
    en: 'Now the servers are yours. Start Server 4, or press a server to stop it. How many keys get another server, and how busy is the database? Then choose the simple sum, and do the same again. Then let Key 5 become very popular, so many requests ask for it.',
    ta: 'Ippo server ellam unnudhu. Server 4-a start pannu, illana oru server-a amukki niruthu. Ethana key-ku vera server varudhu, database evlo busy-a iruku? Apram simple sum-a choose panni, marubadi adhaiye pannu. Kadaisiya, Key 5-a romba famous aaku, adha neraya per kepanga.',
  },
}

// Beside the rule buttons, for the rule that is not a type.
export const countHint = {
  shop: { en: 'The homes count the open booths: 1, 2, 3, 1, 2, 3. It is easy, until the number of booths changes.', ta: 'Thorandhiruka booth-a veedu ellam ennum: 1, 2, 3, 1, 2, 3. Booth ennikkai maarura varaikum idhu sulabam.' },
  computer: { en: 'Take 1 away from the number of the key, and divide by the number of running servers. Rest 0 is the first running server, 1 is the second, and so on. It is easy, until the number of servers changes.', ta: 'Key oda number la 1-a kuraichu, odura server ennikkaiyala vagukanum. Meedhi 0 na odura mudhal server, 1 na rendavadhu, ippadiye pogum. Server ennikkai maarura varaikum idhu sulabam.' },
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  done: { shop: 'Got milk', computer: 'Answered' },
  lost: { shop: 'Got nothing', computer: 'Failed' },
  called: { shop: 'Calls to the office', computer: 'Database reads' },
  waiting: 'Waiting',
  rate: { shop: 'Children', computer: 'Requests' },
  perSecond: 'each second',
  open: { shop: 'Open booths', computer: 'Running servers' },
  one: { shop: 'Booth', computer: 'Server' },
  how: { shop: 'How does a home find its booth?', computer: 'How does a key find its server?' },
  count: { shop: 'Count the booths', computer: 'Simple sum' },
  hot: { shop: 'Home 5 has a wedding', computer: 'Key 5 is very popular' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  fine: say(
    ['Each child walks to the next board, and the card is there. Open or close a booth now.', 'Ella pasangalum adutha board-ku poranga, card anga iruku. Ippo oru booth-a thora, illana moodu.'],
    ['Each key goes to the next server on the ring, and the copy is there. Start or stop a server now.', 'Ovvoru key-um ring la adutha server-ku pogudhu, copy anga iruku. Ippo oru server-a start pannu, illana niruthu.'], true),
  fineCount: say(
    ['Each home counts and finds its booth, and the card is there. Now open or close a booth, and look at the office.', 'Ovvoru veedum enni adhoda booth-a kandupidikudhu, card anga iruku. Ippo oru booth-a thora illana moodu, office-a paaru.'],
    ['The sum finds the server, and the copy is there. Now start or stop a server, and look at the database.', 'Kanakku server-a kandupidikudhu, copy anga iruku. Ippo oru server-a start pannu illana niruthu, database-a paaru.'], true),
  fineOne: say(
    ['Only one booth is open, so it gets every home. Open another one.', 'Ore oru booth thaan thorandhiruku, so ella veedum anga thaan. Innonna thora.'],
    ['Only one server is running, so it gets every key. Start another one.', 'Ore oru server thaan odudhu, so ella key-um anga thaan. Innonna start pannu.'], true),
  few: say(
    ['A few homes have another booth now, and their cards are not there yet. Only these need a call to the office.', 'Konjam veetuku ippo vera booth, avanga card innum anga illa. Avangaluku mattum thaan office-ku call pogudhu.'],
    ['A few keys have another server now, and their copies are not there yet. Only these need the database.', 'Konjam key-ku ippo vera server, adhoda copy innum anga illa. Adhuku mattum thaan database venum.'], true),
  most: say(
    ['Many homes have another booth now, and their cards are not there. The office gets one call after another.', 'Neraya veetuku ippo vera booth, avanga card anga illa. Office-ku call mela call varudhu.'],
    ['Many keys have another server now, and their copies are not there. The database gets one question after another.', 'Neraya key-ku ippo vera server, adhoda copy anga illa. Database-ku kelvi mela kelvi pogudhu.']),
  uneven: say(
    ['One booth has many more homes than the others, so its line is long. Give each booth more boards, or open another booth.', 'Oru booth-ku mathadha vida romba adhiga veedu, so adhoda line neelam. Ovvoru booth-kum adhiga board vei, illana innoru booth thora.'],
    ['One server has many more keys than the others, so its line is long. Give each server more places, or start another one.', 'Oru server-ku mathadha vida romba adhiga key, so adhoda line neelam. Ovvoru server-kum adhiga edam kudu, illana innonna start pannu.']),
  hot: say(
    ['The home with the wedding sends one child after another. All of them go to the same booth, so its line is long.', 'Kalyana veetla irundhu pasanga mela pasanga varanga. Ellarum ore booth-ku poradhala, adhoda line neelam.'],
    ['The popular key is asked again and again. All these requests go to the same server, so its line is long.', 'Famous-ana key-a marubadi marubadi kekuranga. Andha request ellam ore server-ku poradhala, adhoda line neelam.']),
  long: say(
    ['One line is long now. The children there have to wait for their turn.', 'Ippo oru line neelama iruku. Anga irukura pasanga avanga turn varaikum wait pannanum.'],
    ['One line is long now. The requests there have to wait for their turn.', 'Ippo oru line neelama iruku. Anga irukura request adhoda turn varaikum wait pannanum.']),
  crowd: say(
    ['All open booths have long lines. Open another booth, or let fewer children come.', 'Thorandhiruka ella booth laiyum line neelam. Innoru booth thora, illana kammi pasanga vara vei.'],
    ['All running servers have long lines. Start another server, or send fewer requests.', 'Odura ella server laiyum line neelam. Innoru server start pannu, illana kammi request anuppu.']),
  crowdAll: say(
    ['All four booths are open, and still every line is long. Let fewer children come.', 'Naalu booth-um thorandhiruku, appavum ella line-um neelam. Kammi pasanga vara vei.'],
    ['All four servers are running, and still every line is long. Send fewer requests.', 'Naalu server-um odudhu, appavum ella line-um neelam. Kammi request anuppu.']),
  closedAll: say(
    ['All booths are closed, so nobody gets milk. Open one.', 'Ella booth-um moodi iruku, so yaarukum paal illa. Onna thora.'],
    ['All servers have stopped, so nobody gets an answer here. Start one.', 'Ella server-um ninnududhu, so inga yaarukum badhil illa. Onna start pannu.']),
}

export const recap = {
  line: {
    en: 'Put the keys and the servers on one ring, and let each key belong to the next server. When a server comes or goes, only a few keys must change.',
    ta: 'Key, server rendaiyum ore ring la vei, ovvoru key-um adutha server-ku sondham. Oru server vandhaalum ponaalum, konjam key mattum thaan maarum.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'Many servers share the data or the copies, and servers often come and go. It also helps when the same user should always reach the same server.',
        ta: 'Neraya server data-va illana copy-a pangu potu vechiruku, server adikadi vandhu pogudhu na. Adhe user eppavum adhe server-ku poganum na-um idhu udhavum.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'You have one server, or the number of servers never changes. If any server can answer any request, a simple load balancer is enough.',
        ta: 'Ore oru server thaan iruku, illana server ennikkai maarave maaradhu na. Endha server-um endha request-kum badhil sollum na, saadharana load balancer podhum.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'A server can come or go, and most keys stay where they are. So few copies are lost, little data moves, and the database behind it stays calm.',
        ta: 'Oru server vandhaalum ponaalum, perumbaalum key ellam angaye irukum. So konjam copy thaan pogum, konjam data thaan maarum, pinnadi irukura database-um amaidhiya irukum.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'It is harder than a simple sum. All who ask must know the same ring. With few places the work is not fair, and one very popular key is still a problem.',
        ta: 'Simple kanakka vida idhu konjam kashtam. Kekura ellarukum adhe ring theriyanum. Edam kammi na vela samama pirikadhu, romba famous-ana oru key innum problem thaan.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'NGINX, HAProxy and Envoy can choose a server in this way. Cassandra shares its data with it. Many Memcached clients use it too. Redis Cluster uses a list of fixed slots.',
        ta: 'NGINX, HAProxy, Envoy ellam server-a indha maari choose pannum. Cassandra idha vechu data-va pirikudhu. Neraya Memcached client-um idha use pannudhu. Redis Cluster fixed slot list use pannudhu.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'Three servers use the simple sum: number divided by 3, and the rest says which one. A fourth server starts. What happens?',
    options: ['Only the new server gets a few keys', 'Most keys get another server', 'Nothing changes'],
    right: 1,
    why: { en: 'Now the sum divides by 4, and for most numbers the rest is different. In step 2, 18 of 24 changed.', ta: 'Ippo kanakku 4 aala vagukudhu, perumbaalana number-ku meedhi vera maari varum. Step 2 la 24 la 18 maarichu.' },
  },
  {
    q: 'On a hash ring, a new server gets one place. Which keys belong to it now?',
    options: ['The keys between the server before it and the new server', 'Half of all keys', 'All keys after it, up to the next server'],
    right: 0,
    why: { en: 'Each key goes on to the next server. So only the keys just before the new place stop there, as in step 4.', ta: 'Ovvoru key-um adutha server varaikum pogum. So pudhu edathuku sariya munnadi irukura key mattum thaan anga nikkum, step 4 maari.' },
  },
  {
    q: 'Why does one server get many places on the ring?',
    options: ['It keeps more copies of each key', 'It makes the hash function faster', 'The work is shared better, also when a server stops'],
    right: 2,
    why: { en: 'With many places, good and bad luck mix. And after a stop, the keys go to different servers, as in steps 7 and 8.', ta: 'Neraya edam irundha, nalla luck ketta luck kalandhudum. Oru server ninna, adhoda key vera vera server-ku pogum, step 7, 8 maari.' },
  },
  {
    q: 'One photo is suddenly very popular. Does a ring with many places help its server?',
    options: ['Yes, the requests are shared by all servers', 'No, the same key always goes to the same server'],
    right: 1,
    why: { en: 'A ring shares the keys, not the requests for one key. For this, a server needs a limit, or the copy must be on more than one server.', ta: 'Ring key-a thaan pirikum, ore key-ku varra request-a pirikadhu. Adhuku server-ku oru limit venum, illana andha copy onnuku mela server la irukanum.' },
  },
]
