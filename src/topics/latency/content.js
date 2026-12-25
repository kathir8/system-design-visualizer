// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.
import { FAR } from './sim.js'

const crowd = { crowd: true, every: 1.5, patience: 7.5 } // on a Monday people wait a little longer
const morning = [crowd, crowd, crowd] // the same many shirts in steps 3, 4 and 5

export const steps = [
  {
    sim: { travel: FAR, early: true, homes: [{}] },
    title: 'One shirt, a long wait',
    shop: {
      en: 'Home 1 sends a school shirt for ironing. The iron shop is at the other end of the town. The ironing is quick, but the shirt is on the road for a long time. So Home 1 waits long for one shirt.',
      ta: 'Home 1 la irundhu oru school sattai iron panna pogudhu. Iron kadai oor-oda andha kodi la iruku. Iron pannuradhu seekiram mudinjudum, aana sattai romba neram road la thaan iruku. So oru sattai-ku Home 1 romba neram wait pannuranga.',
    },
    computer: {
      en: 'Phone 1 sends a request to a server that is far away. The work is quick, but the request and the answer are on the way for a long time. The time from asking until the answer is here is called latency.',
      ta: 'Phone 1 romba dhooram la irukura server-ku request anuppudhu. Velai seekiram mudinjudum, aana request-um badhil-um romba neram vazhi la thaan iruku. Kekkuradhula irundhu badhil kaila vara varaikum aagura neram thaan latency.',
    },
  },
  {
    sim: { early: true, homes: [{}] },
    title: 'A shorter road',
    shop: {
      en: 'Now the iron shop moves to the next street. The ironing takes just as long as before. But the road is short, so the shirt is back in half the time.',
      ta: 'Ippo iron kadai pakkathu theruvuku vandhuduchu. Iron panna aagura neram munna maari thaan. Aana road chinnadhu, so paadhi nerathulaye sattai thirumbi vandhududhu.',
    },
    computer: {
      en: 'Now a server stands near the phone. The work takes just as long as before. But the way is short, so the latency is only half. Real answers come in a small part of a second. Our picture is slow, so that you can see it.',
      ta: 'Ippo phone pakkathulaye oru server iruku. Velai-ku aagura neram munna maari thaan. Aana vazhi chinnadhu, so latency paadhi aagiduchu. Nejathula badhil oru second-ku ulla vandhudum. Unaku theriyanum nu thaan inga mella kaaturom.',
    },
  },
  {
    sim: { homes: morning, scale: 30 },
    title: 'Monday morning, many shirts',
    shop: {
      en: 'On Monday morning, three homes send one shirt after another. The shop is near, but only one person irons. That person finishes about eight shirts in 10 seconds, and many more come. Soon the pile is high, and every shirt waits a long time.',
      ta: 'Monday kaalaila moonu veetla irundhum onnu pinnadi onnu sattai varudhu. Kadai pakkam thaan, aana iron panna oruthar thaan irukanga. 10 second la avanga oru ettu sattai thaan mudikuranga, varadhu adha vida romba jaasthi. Konja nerathula kuviyal perusa aagi, ovvoru sattai-um romba neram wait pannudhu.',
    },
    computer: {
      en: 'Many people open the app, and three phones send one request after another. The server has only one worker, a small program that does one request at a time. It finishes about eight requests in 10 seconds. This number is called throughput. Many more come, so every request waits a long time.',
      ta: 'Neraya per app-a open pannuranga, moonu phone-um onnu pinnadi onnu request anuppudhu. Server la ore oru worker thaan, adhu oru nerathula oru request mattum seiyura chinna program. 10 second la oru ettu request mudikudhu. Indha number thaan throughput. Varadhu adha vida romba jaasthi, so ovvoru request-um romba neram wait pannudhu.',
    },
  },
  {
    sim: { homes: morning, people: 3 },
    title: 'More hands, more shirts',
    shop: {
      en: 'Now three people iron. The shop finishes more than twice as many shirts, and the pile is gone. But look at one shirt. The road and the ironing take just as long as before, and three people do not make that faster.',
      ta: 'Ippo moonu per iron pannuranga. Munna vida rendu madanguku mela sattai mudiyudhu, kuviyal-um illa. Aana oru sattai-a mattum paaru. Road-um iron-um munna edutha adhe neram thaan edukudhu, moonu per irundhalum adhu vegama aagala.',
    },
    computer: {
      en: 'Now three workers do the requests. The throughput is more than twice as high, and nothing waits in line. But look at one request. The network and the work take just as long as before. More workers give more throughput and take the waiting away. They do not make the work itself faster.',
      ta: 'Ippo moonu worker request-a paathukudhu. Throughput rendu madanguku mela aagiduchu, edhuvum line la nikkala. Aana oru request-a mattum paaru. Network-um velai-um munna edutha adhe neram thaan. Worker jaasthi aana throughput yerum, line-um pogum. Aana oru request-oda velai vegama aagadhu.',
    },
  },
  {
    sim: { homes: morning, keep: 8, stations: [{ kind: 'press', size: 8, seconds: 1.5 }] },
    title: 'The machine that waits until it is full',
    shop: {
      en: 'The shop tries one big machine in place of the three people. It irons eight shirts together, so it finishes just as many. But it starts only when it is full. The first shirts lie there and wait for the others, so a shirt is away longer.',
      ta: 'Moonu perku badhila kadai la oru periya machine vechu paakuranga. Adhu ettu sattai-a onna iron pannum, so adhe alavu sattai mudiyudhu. Aana full aana thaan start aagum. Mudhalla vandha sattai matha sattai-kaaga kaathutu iruku, so sattai thirumbi vara innum neram aagudhu.',
    },
    computer: {
      en: 'The server now collects eight requests and does them together. This is called a batch. The throughput is just as high with one worker. But the first requests wait until the batch is full, so the latency goes up. Often you get one by giving away some of the other.',
      ta: 'Server ippo ettu request-a serthu vechu onna seiyudhu. Idhuku peru batch. Ore worker irundhum throughput adhe alavu iruku. Aana mudhal request ellam batch full aagura varaikum wait pannudhu, so latency yerudhu. Neraya neram onnu venum na innonna konjam vittu kudukanum.',
    },
  },
  {
    sim: { homes: [{ crowd: true, every: 1.2 }, { crowd: true, every: 1.2 }, { kind: 'silk', work: 8 }], people: 3, show: 'tail', keep: 24, scale: 12 },
    title: 'The average hides someone',
    shop: {
      en: 'Most shirts are back soon. But Home 3 sends silk sarees, one at a time, and silk needs slow and careful ironing. The average time still looks good. Only the slowest one tells you that Home 3 waits long, every time.',
      ta: 'Mukkavaasi sattai seekiram thirumbi varudhu. Aana Home 3 la irundhu pattu pudavai varudhu, onnu onna. Pattu na mella, jaakiradhaiya iron pannanum. Average time paatha nalla thaan iruku. Home 3 ovvoru thadavaiyum romba neram wait pannuradhu, slowest-a paatha thaan theriyum.',
    },
    computer: {
      en: 'Most requests are quick. But Phone 3 asks for a big report each time, and that is slow work. The average still looks good, but Phone 3 waits long every time. So teams also look at p95. It is a time that 95 of 100 requests do not go over. The last five can take longer.',
      ta: 'Mukkavaasi request seekiram mudiyudhu. Aana Phone 3 ovvoru thadavaiyum oru periya report kekkudhu, adhu mella thaan mudiyum. Average paatha nalla iruku, aana Phone 3 eppavum romba neram wait pannudhu. Adhanala team ellam p95-um paapanga. 100 request la 95 andha nerathuku ulla mudinjudum. Meedhi anju innum neram edukalam.',
    },
  },
  {
    sim: {
      show: 'two', keep: 8, homes: [{ name: 'one' }, { name: 'many', crowd: true, every: 0.55, cap: 16, patience: 99 }],
      stations: [{ kind: 'table', size: 1, who: [0] }, { kind: 'press', size: 8, seconds: 2, who: [1] }],
    },
    title: 'You use this every day',
    shop: {
      en: 'Home 1 needs a school shirt before the bus comes. The wedding hall has a hundred shirts, and they are for the evening. So one table is kept for Home 1, and the big machine does the wedding shirts. One gets it quickly, and the other gets many.',
      ta: 'School bus varadhuku munna Home 1-ku sattai venum. Kalyana mandapathula nooru sattai iruku, adhu saayangalam thaan venum. So oru table Home 1-kaaga, periya machine kalyana sattai-kaaga. Oruthar-ku seekiram kidaikudhu, innoruthar-ku neraya kidaikudhu.',
    },
    computer: {
      en: 'You know both from your own phone. In a video call, every word must come at once, so it needs low latency. A film is a lot of data, so it needs high throughput. Nobody minds if one small part of the film comes a little later.',
      ta: 'Rendaiyum nee un phone la paathuruka. Video call la ovvoru vaarthaiyum udane varanum, so latency kammiya irukanum. Oru padam na neraya data, so throughput jaasthiya irukanum. Padathoda oru chinna part konjam late-a vandha yaarum kavala pada maatanga.',
    },
  },
]

export const tryIt = {
  sim: { homes: [{ crowd: true, every: 1 }, { crowd: true, every: 1 }, { crowd: true, every: 1 }], people: 2, scale: 20, keep: 8, start: { send: 12 } },
  title: 'Now it is your turn',
  shop: {
    en: 'This time the iron shop is yours. Send more shirts, and see when the pile starts to grow. Then help the shop. Watch two things: how long one shirt is away, and how many get done.',
    ta: 'Indha thadava iron kadai unnodadhu. Innum neraya sattai anuppu, kuviyal eppo valara start aagudhu nu paaru. Apram kadai-ku help pannu. Rendu vishayam paaru: oru sattai thirumbi vara evlo neram, mothama ethana sattai mudiyudhu.',
  },
  computer: {
    en: 'This time the server is yours. Send more requests, and see when the line starts to grow. Then help the server. Watch two things: the latency of one request, and the throughput.',
    ta: 'Indha thadava server unnodadhu. Innum neraya request anuppu, line eppo valara start aagudhu nu paaru. Apram server-ku help pannu. Rendu vishayam paaru: oru request oda latency, apram throughput.',
  },
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  time: { shop: 'Time for one', computer: 'Latency' },
  done: { shop: 'Done in 10s', computer: 'Throughput in 10s' },
  early: 'Done in 10s',
  waiting: 'Waiting',
  busy: { shop: 'Ironing now', computer: 'Workers busy' },
  average: 'Average',
  slowest: 'Slowest',
  bundles: { shop: 'Bundles in 10s', computer: 'Requests in 10s' },
  pieces: { shop: 'Clothes in 10s', computer: 'Data in 10s' },
  one: { shop: 'Home 1: time', computer: 'Call: latency' },
  oneDone: { shop: 'Home 1: in 10s', computer: 'Call: in 10s' },
  many: { shop: 'Wedding: time', computer: 'Film: latency' },
  manyDone: { shop: 'Wedding: in 10s', computer: 'Film: in 10s' },
  send: { shop: 'Shirts sent in 10 seconds', computer: 'Requests sent in 10 seconds' },
  sendSilk: { shop: 'Sarees sent in 10 seconds', computer: 'Reports asked in 10 seconds' },
  people: { shop: 'People who iron', computer: 'Workers' },
  where: { shop: 'Where is the shop?', computer: 'Where is the server?' },
  near: 'Near', far: 'Far away',
  what: { shop: 'What do the homes send?', computer: 'What do the phones ask for?' },
  cotton: { shop: 'Cotton shirts', computer: 'Small answers' },
  silk: { shop: 'Silk sarees', computer: 'Big reports' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  good: say(
    ['Everything is back soon, and the pile stays small. Send more and see what happens.', 'Ellam seekiram thirumbi varudhu, kuviyal-um chinnadhu thaan. Innum neraya anuppi paaru.'],
    ['Every answer comes soon, and the line stays short. Send more and see what happens.', 'Ella badhilum seekiram varudhu, line-um chinnadhu thaan. Innum neraya anuppi paaru.'], true),
  spare: say(
    ['Everything is back soon, but there are more people than you need. One more person will not make a shirt faster.', 'Ellam seekiram varudhu, aana thevaiku mela aal irukanga. Innum oruthar vandhalum sattai vegama varadhu.'],
    ['Every answer comes soon, but there are more workers than you need. One more worker will not lower the latency.', 'Ella badhilum seekiram varudhu, aana thevaiku mela worker iruku. Innum oru worker vandhalum latency kuraiyadhu.'], true),
  tight: say(
    ['The people iron nearly all the time. One small delay, and clothes start to wait. Keep some free time.', 'Ellarum kitta thatta nikkama iron pannuranga. Konjam late aanalum thuni wait panna aarambikum. Konjam free time vechuko.'],
    ['The workers are busy nearly all the time. One small delay, and requests start to wait. Keep some free time.', 'Worker ellam kitta thatta nikkama velai seiyudhu. Konjam late aanalum request wait panna aarambikum. Konjam free time vechuko.']),
  most: say(
    ['Even on this busy morning, everything is back soon. Now take one person away, and see what happens.', 'Ivlo kootam irundhum ellam seekiram thirumbi varudhu. Ippo oru aala kuraichu paaru, enna aagudhu nu theriyum.'],
    ['Even in this busy hour, every answer comes soon. Now take one worker away, and see what happens.', 'Ivlo kootam irundhum ella badhilum seekiram varudhu. Ippo oru worker-a kuraichu paaru, enna aagudhu nu theriyum.'], true),
  more: say(
    ['More comes in than these people can iron, so clothes start to wait. Watch the pile.', 'Ivangalaala mudiyuradha vida jaasthiya varudhu, so thuni wait panna aarambikudhu. Kuviyal-a paaru.'],
    ['More comes in than these workers can do, so requests start to wait. Watch the line.', 'Indha worker-aala mudiyuradha vida jaasthiya varudhu, so request wait panna aarambikudhu. Line-a paaru.']),
  full: say(
    ['Four people iron, and it is still too much. Everything waits in the pile for long. Send less now.', 'Naalu per iron panniyum mudiyala. Ellam kuviyal la romba neram kidakudhu. Ippo kammiya anuppu.'],
    ['Four workers are busy, and it is still too much. Every request waits in line for long. Send less now.', 'Naalu worker velai senjum mudiyala. Ovvoru request-um line la romba neram nikkudhu. Ippo kammiya anuppu.']),
  over: say(
    ['More comes in than these people can iron. The clothes pile up, and each one waits long. Who can help them?', 'Ivangalaala mudiyuradha vida jaasthiya varudhu. Thuni kuviyudhu, ovvonnum romba neram wait pannudhu. Yaaru help pannalam?'],
    ['More comes in than these workers can do. The requests line up, and each one waits long. What can help them?', 'Indha worker-aala mudiyuradha vida jaasthiya varudhu. Request line la nikkudhu, ovvonnum romba neram wait pannudhu. Enna help pannalam?']),
  settling: say(
    ['Now these people can do it. But the clothes from before must still be done, and that can take a while.', 'Ippo ivangalaala mudiyum. Aana munnadi vandha thuni innum mudiyala, adhuku konjam neram aagum.'],
    ['Now these workers can do it. But the requests from before must still be done, and that can take a while.', 'Ippo indha worker-aala mudiyum. Aana munnadi vandha request innum mudiyala, adhuku konjam neram aagum.'], true),
  far: say(
    ['Nearly nothing waits, but everything is on the road for long. More people cannot help here. A shop nearby can.', 'Edhuvum perusa wait pannala, aana ellam romba neram road la thaan iruku. Inga aal jaasthi panna udhavaadhu. Kadai pakkathula irundha udhavum.'],
    ['Nearly nothing waits, but everything is on the network for long. More workers cannot help here. A server nearby can.', 'Edhuvum perusa wait pannala, aana ellam romba neram network la thaan iruku. Inga worker jaasthi panna udhavaadhu. Server pakkathula irundha udhavum.']),
  slow: say(
    ['The road is short, but silk needs slow ironing. More people cannot help here, because one saree still takes just as long.', 'Road chinnadhu thaan, aana pattu-ku mella thaan iron pannanum. Inga aal jaasthi panna udhavaadhu, oru pudavai-ku adhe neram thaan aagum.'],
    ['The network is quick, but a big report is slow work. More workers cannot help here, because one report still takes just as long.', 'Network vegam thaan, aana periya report-ku neram aagum. Inga worker jaasthi panna udhavaadhu, oru report-ku adhe neram thaan aagum.']),
}

export const recap = {
  line: {
    en: 'Latency is how long one request takes. Throughput is how many are finished in a certain time. They are two different numbers, so look at both.',
    ta: 'Oru request mudiya evlo neram aagudhu nu solradhu latency. Oru kurippitta nerathula ethana mudiyudhu nu solradhu throughput. Rendum vera vera number, so rendaiyum paaru.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'People say “it is slow”, or a big day is coming, such as an online sale. Measure both first, and then you know what to change.',
        ta: '“Slow-a iruku” nu yaaravadhu sonna, illana online sale maari oru periya naal varudhu na. Mudhalla rendaiyum alandhu paaru, apo enna maathanum nu theriyum.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'Only you and a few friends use the app, and it already feels quick. Then it is enough to look at it now and then.',
        ta: 'Neeyum sila friends-um mattum use pannura app, adhuvum vegama iruku na. Apo eppavaavadhu oru thadava paatha podhum.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'You find the slow part and work on that one. A short way and quick work lower the latency. More workers and batches raise the throughput.',
        ta: 'Edhu slow nu kandupudichu, adha mattum sari pannalam. Vazhi chinnadhaagi velai vegama nadandha latency kuraiyum. Worker jaasthi aana, batch-a senja throughput yerum.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'More workers and nearby servers cost money every day. A batch raises the latency. And you must measure all the time, also the slowest requests and not only the average.',
        ta: 'Neraya worker, pakkathula server, idhuku ellam dhinamum kaasu aagum. Batch latency-a yethum. Average mattum illa, romba slow-a irukura request-aiyum eppavum alandhutte irukanum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'k6 and Apache JMeter send many requests to test a server. Prometheus collects the numbers, and Grafana draws them. ping shows the time on the network.',
        ta: 'k6, Apache JMeter rendum neraya request anuppi server-a test pannum. Prometheus number-a serkum, Grafana adha varaiyum. ping network la aagura neratha kaatum.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'Your neighbours shout “Six!” ten seconds before you see it on your phone. The picture is clear and never stops. What is too high?',
    options: ['The throughput', 'The latency', 'The number of phones'],
    right: 1,
    why: { en: 'Enough data comes, so the picture never stops. But each part comes late, and that is latency.', ta: 'Podhuma data varudhu, adhanala thaan picture nikkala. Aana ovvoru part-um late-a varudhu, adhu thaan latency.' },
  },
  {
    q: 'The server is far away and has nothing in line. You add five more workers. What happens to one request?',
    options: ['It takes just as long', 'It becomes five times faster', 'It gets lost'],
    right: 0,
    why: { en: 'It did not wait for a worker. Its time was spent on the way, as in step 1. A server nearby helps.', ta: 'Adhu worker-kaaga wait pannala. Step 1 maari, neram ellam vazhi la thaan pochu. Pakkathula oru server irundha udhavum.' },
  },
  {
    q: 'You must save a million old bills tonight, and nobody is waiting for one of them. What do you want most?',
    options: ['Low latency for each bill', 'A server in every town', 'High throughput'],
    right: 2,
    why: { en: 'Only the whole work must be ready by morning. So big batches are fine, as with the wedding shirts.', ta: 'Kaalaikulla mothama velai mudinja podhum. So periya batch-a senjalum paravailla, kalyana sattai maari.' },
  },
  {
    q: 'The average latency is good, but some people say that the app is slow. Where do you look?',
    options: ['At the slowest requests, for example p95', 'At the average again', 'Nowhere, the average is good'],
    right: 0,
    why: { en: 'Many quick requests hide a few slow ones, like the saree in step 6.', ta: 'Neraya vegamana request, sila slow request-a maraichudum. Step 6 la vandha pudavai maari.' },
  },
]
