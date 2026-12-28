// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    sim: { tables: 5, rate: 0.42, money: 'idle', show: ['none'] },
    title: 'Five artists, and few people come',
    shop: {
      en: 'Rani has a small henna shop. Artists draw red patterns on people’s hands there. Yesterday evening was very full, so today she calls five artists. But it is afternoon, and only a few people come. Most artists have nothing to do, and Rani must pay all five.',
      ta: 'Rani oru chinna marudhani kadai vechirukanga. Anga artists kaila marudhani poduvanga. Nethu saayangalam semma kootam, so inniku anju artist-a koopiduranga. Aana ippo madhiyaanam, konjam per thaan varanga. Mukkavaasi artist-ku velaiye illa, aana Rani anju perukum kaasu kudukanum.',
    },
    computer: {
      en: 'Yesterday evening an app was very busy, so today the team runs five servers. But it is afternoon, and only a few requests come. Most servers have nothing to do, and the team must pay for all five.',
      ta: 'Nethu saayangalam oru app semma busy, so inniku team anju server otturanga. Aana ippo madhiyaanam, konjam request thaan varudhu. Mukkavaasi server-ku velaiye illa, aana team anjukum kaasu kattanum.',
    },
  },
  {
    sim: { tables: 1, rate: 1, patience: 9, show: ['none'] },
    title: 'One artist, and everybody comes',
    shop: {
      en: 'The next day Rani calls only one artist. That is cheap. But in the evening the street is full, and everybody wants henna. The line gets long, and some people give up and leave.',
      ta: 'Adutha naal Rani ore oru artist-a mattum koopiduranga. Selavu kammi thaan. Aana saayangalam theru full-a kootam, ellarukum marudhani venum. Line neelama aagudhu, sila per kaduppu aagi kelambidranga.',
    },
    computer: {
      en: 'The next day the team runs only one server. That is cheap. But in the evening everybody opens the app. Many requests must wait, and some fail. No fixed number is right for the whole day.',
      ta: 'Adutha naal team ore oru server mattum otturanga. Selavu kammi thaan. Aana saayangalam ellarum app-a open pannuranga. Neraya request wait pannudhu, sila request fail aagudhu. Oru naal muzhukka ore number vechaa, adhu set aagadhu.',
    },
  },
  {
    sim: { tables: 1, rate: [[0, 0.4], [3, 0.4], [20, 1.15], [60, 1.15]], rule: { kind: 'line', per: 2, down: false }, loop: 46, cut: true, show: ['rule'] },
    title: 'Count the line, call one more',
    shop: {
      en: 'Now Rani has a rule. When more than two people wait for each artist, she phones one more. The new artist comes by scooter and opens a table. The street fills up slowly, and the shop grows with it. So the line never gets very long.',
      ta: 'Ippo Rani oru rule vechirukanga. Ovvoru artist-kum rendu perukku mela wait pannaa, innoru artist-ku phone pannuvanga. Pudhu artist scooter la vandhu, oru table poduvanga. Theru la kootam mella mella yerudhu, kadaiyum kooda valarudhu. So line romba neelama aagave illa.',
    },
    computer: {
      en: 'Now a program follows this rule. When more than two requests wait for each server, it starts one more. The load balancer then sends work there too. This is called auto scaling. Auto means by itself. Scaling means growing or shrinking to the right size.',
      ta: 'Ippo oru program indha rule-a follow pannudhu. Ovvoru server-kum rendu request-ku mela wait pannaa, innoru server-a start pannum. Load balancer angayum velai anuppum. Idhuku peru auto scaling. Auto na thaanave. Scaling na thevaiku yetha maari perusu aaguradhu, chinnadhu aaguradhu.',
    },
  },
  {
    sim: { tables: 1, rate: [[0, 0.3], [4, 0], [17, 0], [18, 1.1], [40, 1.1]], groups: [{ at: 4, n: 13, over: 2, hurry: [3, 6, 8, 9, 12] }], patience: 22, ride: 7, rule: { kind: 'line', per: 2, down: false }, loop: 36, cut: true, show: ['rule'], from: 'film', tag: 'Cricket match' },
    title: 'The new artist is still on the road',
    shop: {
      en: 'Tonight a film ends next door, and a big crowd comes at once. Rani phones more artists right away. But they are still on the road, and only one table is open. Some people do not want to wait and leave. When the artists are here, the line gets short again.',
      ta: 'Inniku rathiri pakkathu theatre la padam mudiyudhu, periya kootam onna varudhu. Rani udane innum artists-ku phone pannuranga. Aana avanga innum road la thaan irukanga, ore oru table thaan open. Sila per wait panna virumbaama kelambidranga. Artists vandha apram, line marubadiyum chinnadhu aagudhu.',
    },
    computer: {
      en: 'A cricket match gets exciting, and everybody opens the app at once. New servers are started right away. But a server must first start and load the app. That can take some seconds or some minutes. Until then, some requests fail. When the new servers are ready, the line gets short again.',
      ta: 'Cricket match soodu pidikudhu, ellarum onna app-a open pannuranga. Udane pudhu server ellam start aagudhu. Aana oru server mudhalla on aagi, app-a load pannanum. Adhuku sila second, illana sila nimisham kooda aagum. Adhu varaikum sila request fail aagudhu. Pudhu server ready aana apram, line marubadiyum chinnadhu aagudhu.',
    },
  },
  {
    sim: { tables: 5, rate: [[0, 1.6], [4, 1.5], [17, 0.3], [60, 0.3]], seated: [0.4, 0.8, 1.2, 1.6, 4], rule: { kind: 'line', per: 2 }, loop: 34, cut: true, show: ['rule'] },
    title: 'Finish the hand, then go home',
    shop: {
      en: 'It is late, and only a few people still come. When nobody waits, Rani lets one artist go home, then the next. An artist first finishes the hand on her table, and no new person sits down there. So nobody leaves with half a pattern, and Rani pays less.',
      ta: 'Neram aagiduchu, ippo konjam per thaan varanga. Yaarum wait pannala na, Rani oru artist-a veetuku anuppuvanga, apram adutha artist-a. Artist mudhalla than table la irukura kaiya mudipanga, pudhusa yaarum anga ukkara maatanga. So yaarum paadhi design-oda poga maatanga, Rani-kum selavu kammi.',
    },
    computer: {
      en: 'It is late, and only a few requests still come. When nothing waits, one server is stopped, then the next. In a good system a server first finishes the work it has begun, and it gets no new requests. This is called draining. So no answer is cut off, and the team pays less.',
      ta: 'Neram aagiduchu, ippo konjam request thaan varudhu. Edhuvum wait pannala na, oru server nikkum, apram adutha server. Nalla system la server mudhalla aarambicha velaiya mudikum, pudhu request edhuvum adhuku varadhu. Idhuku peru draining. So endha badhilum paadhi la nikkadhu, team-kum selavu kammi.',
    },
  },
  {
    sim: { tables: 3, rate: 0, groups: [0, 1, 2, 3, 4, 5].map((k) => ({ at: 0.2 + 14 * k, n: 7, over: 1.2 })), rule: { kind: 'line', per: 2, timer: 11, max: 3 }, timerFrom: 36.8, loop: 82, cut: true, show: ['part', 'timer'], from: 'bus' },
    title: 'A short break is not the end',
    shop: {
      en: 'Now people come by bus, with a short break after each bus. First Rani sends artists home in the break. Then the next bus comes, and she must call them back. So she gets a sand timer and turns it when nobody waits. Now the next bus comes before the sand is through, and the same artists are still here.',
      ta: 'Ippo ellarum bus la varanga, ovvoru bus-ku apramum oru chinna gap. Mudhalla Rani andha gap la artists-a veetuku anuppuranga. Udane adutha bus varudhu, avangala marubadiyum koopida vendi iruku. So Rani oru sand timer vaanguranga, yaarum wait pannala na adha thiruppi vekkuranga. Ippo manal theeruradhuku munnadiye adutha bus vandhududhu, adhe artists innum inga thaan irukanga.',
    },
    computer: {
      en: 'Now requests come in waves, with short breaks between them. First, servers stop in the break and must start again for the next wave. This is called flapping. So the team changes the rule: wait a little before a server is stopped. This is often called a cooldown. Now the next wave comes before it is over, and the same servers are still running.',
      ta: 'Ippo request alai alaiya varudhu, naduvula chinna gap. Mudhalla andha gap la server ellam nikkudhu. Udane adutha alai varudhu, adhu ellam marubadiyum start aaganum. Idhuku peru flapping. So team rule-a maathuranga: server-a niruthuradhuku munnadi konja neram wait pannum, adhuku peru cooldown. Ippo wait mudiyuradhuku munnadiye adutha alai vandhududhu, adhe server ellam innum odudhu.',
    },
  },
  {
    sim: { tables: 1, hand: 3, rate: [[0, 0], [5, 0], [5, 0.3], [7, 0.1], [9, 1.7], [15, 1.7], [16, 1], [20, 1], [21, 2.2], [60, 2.2]], first: 0.99, patience: Array.from({ length: 90 }, (_, k) => (k > 24 && k % 5 === 4 ? 7 : 26)), rule: { kind: 'line', per: 2, timer: 6 }, loop: 48, cut: true, show: ['limits', 'timer', 'sky'], day: [[0, 'Morning'], [8, 'Evening']] },
    title: 'Never less than one, never more than five',
    shop: {
      en: 'Rani writes two numbers on the wall: at least 1, at most 5. In the morning nobody comes, but one artist is there for the first person. In the evening a very big crowd comes. All five tables are full, and the line still grows. Rani cannot pay for more artists, so some people leave.',
      ta: 'Rani sevuthula rendu number ezhudhuranga: kammiyadhu 1, maximum 5. Kaalaila yaarum varala, aana mudhal aalukaaga oru artist irukanga. Saayangalam romba periya kootam varudhu. Anju table-um full, line innum valarudhu. Idhuku mela artist-ku kaasu kuduka Rani-aala mudiyadhu, so sila per kelambidranga.',
    },
    computer: {
      en: 'The team sets two numbers: at least 1 server, at most 5. When no requests come, one server is still ready for the first one. Then a very big crowd comes. All five servers are busy, and still some requests fail. The highest number is there so that the bill cannot grow without end.',
      ta: 'Team rendu number set pannuranga: kammiyadhu 1 server, maximum 5. Request edhuvum varala na-um, mudhal request-kaaga oru server ready-a iruku. Apram romba periya kootam varudhu. Anju server-um busy, aanalum sila request fail aagudhu. Bill alavu illama yera koodadhu nu thaan maximum number iruku.',
    },
  },
  {
    sim: { tables: 2, hand: 1.2, rate: 1.1, patience: 9, grandma: 2.6, rule: { kind: 'line', per: 2, timer: 6 }, show: ['rule'] },
    title: 'More artists, but one grandmother',
    shop: {
      en: 'Until now every artist brought her own henna. Today it is all used up, and only Rani’s grandmother can make more, one cone at a time. The line is long, so the rule calls more artists. But now most of them wait for the grandmother. The line stays long, and some people leave.',
      ta: 'Ithana naala ovvoru artist-um avanga marudhani-a avangale konduvandhanga. Inniku ellam theendhu pochu, Rani oda paatti mattum thaan pudhusa seiya mudiyum, oru nerathula oru cone. Line neelama iruku, so rule innum artists-a koopidudhu. Aana ippo mukkavaasi artists paatti-kaaga wait pannuranga. Line kammi aagala, sila per kelambidranga.',
    },
    computer: {
      en: 'Now every request needs an answer from one database, and this database is slow. The line is long, so the rule starts more servers. But now most of them wait for the database. Some requests fail, and the bill is higher. The slowest part that everybody needs is called the bottleneck.',
      ta: 'Ippo ella request-kum ore oru database kitta irundhu badhil venum, andha database slow. Line neelama iruku, so rule innum server start pannudhu. Aana ippo mukkavaasi server database-kaaga wait pannudhu. Sila request fail aagudhu, bill-um yerudhu. Ellarukum thevaiyaana andha romba slow part peru bottleneck.',
    },
  },
  {
    sim: { tables: 1, rate: [[0, 0.22], [12, 0.22], [30, 1.15], [38, 1.15], [50, 0.2], [66, 0.2]], rule: { kind: 'line', per: 2, timer: 3 }, loop: 66, show: ['sky', 'timer'], day: [[0, 'Morning'], [16, 'Evening'], [46, 'Night']] },
    title: 'You use this every day',
    shop: {
      en: 'It is the day before Deepavali. In the morning few people come, and one artist is enough. In the evening everybody wants henna, and one artist after another comes by scooter. Late at night the street is empty, and one artist is left. Nobody had to wait very long, and Rani did not pay for empty tables all day.',
      ta: 'Naalaiku Deepavali. Kaalaila konjam per thaan varanga, oru artist podhum. Saayangalam ellarukum marudhani venum, oruthar pinnadi oruthar artists scooter la varanga. Rathiri theru kaali, oru artist mattum irukanga. Yaarum romba neram wait pannala, naal muzhukka kaali table-ku Rani kaasu kudukavum illa.',
    },
    computer: {
      en: 'A food app has a day like this. In the morning few people order, and one server is enough. At dinner time everybody is hungry, and one server after another starts. Late at night one server is left. It is the same for ticket booking, online sales and cricket finals.',
      ta: 'Oru food app-kum ippadi oru naal thaan. Kaalaila konjam per thaan order pannuranga, oru server podhum. Rathiri saapadu nerathula ellarukum pasi, onnu pinnadi onna server start aagudhu. Nadu rathiri oru server mattum odudhu. Ticket booking, online sale, cricket final, ellathulayum idhe kadhai thaan.',
    },
  },
]

export const tryIt = {
  sim: { tables: 2, rate: 0.6, patience: 9, timer: 10, hand5: true, money: 'idle', show: ['try'], from: 'bus' },
  title: 'Now it is your turn',
  shop: {
    en: 'This time the henna shop is yours. The rule is off, so you choose how many artists come. Let more people come, and then a full bus. Then turn the rule on. Can you keep the line short, and not pay for empty tables?',
    ta: 'Indha thadava marudhani kadai unnodadhu. Rule off-a iruku, so ethana artist venum nu nee thaan sollanum. Innum neraya per-a vara vidu, apram oru full bus-a vara vidu. Apram rule-a on pannu. Line-a chinnadhave vechutu, kaali table-ku kaasu kudukama iruka mudiyuma?',
  },
  computer: {
    en: 'This time the servers are yours. Auto scaling is off, so you choose how many servers run. Send more requests, and then a sudden crowd. Then turn auto scaling on. Can you keep the line short, and not pay for servers with nothing to do?',
    ta: 'Indha thadava server ellam unnodadhu. Auto scaling off-a iruku, so ethana server odanum nu nee thaan sollanum. Innum neraya request anuppu, apram oru periya kootatha onna anuppu. Apram auto scaling-a on pannu. Line-a chinnadhave vechutu, summa irukura server-ku kaasu kattama iruka mudiyuma?',
  },
}

// Names of the numbers and of the controls. `shop` and `computer` when the two views need different words.
export const labels = {
  served: { shop: 'Served', computer: 'Answered' },
  waiting: { shop: 'In line', computer: 'Waiting' },
  lost: { shop: 'Gave up', computer: 'Failed' },
  idle: { shop: 'Paid for nothing', computer: 'Paid for nothing' },
  cost: { shop: 'Pay each hour', computer: 'Cost each hour' },
  crowd: { shop: 'People in 10 seconds', computer: 'Requests in 10 seconds' },
  bus: { shop: 'A full bus comes', computer: 'A sudden crowd comes' },
  rule: { shop: 'Rani’s rule', computer: 'Auto scaling' },
  tables: { shop: 'Artists', computer: 'Servers' },
  min: { shop: 'At least', computer: 'At least' },
  max: { shop: 'At most', computer: 'At most' },
  timer: { shop: 'Sand timer', computer: 'Cooldown' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  good: say(
    ['All good. Nobody waits long, and most artists have work.', 'Ellam super. Yaarum romba neram wait pannala, mukkavaasi artists-ku velai iruku.'],
    ['All good. No request waits long, and most servers have work.', 'Ellam super. Endha request-um romba neram wait pannala, mukkavaasi server-ku velai iruku.'], true),
  quiet: say(
    ['Nobody comes now. An artist is ready for the first person.', 'Ippo yaarum varala. Mudhal aalukaaga artist ready-a irukanga.'],
    ['No requests come now. A server is ready for the first one.', 'Ippo endha request-um varala. Mudhal request-kaaga server ready-a iruku.'], true),
  idle: say(
    ['Nobody waits long, but at least half of the artists have nothing to do, and you pay them. Choose fewer, or turn the rule on.', 'Yaarum romba neram wait pannala, aana paadhi artists-kaavadhu velai illa, avangalukum kaasu kudukura. Number-a kammi pannu, illana rule-a on pannu.'],
    ['Nothing waits long, but at least half of the servers have nothing to do, and you pay for them. Choose fewer, or turn auto scaling on.', 'Edhuvum romba neram wait pannala, aana paadhi server-kaavadhu velai illa, adhukum kaasu kattura. Number-a kammi pannu, illana auto scaling-a on pannu.']),
  idleMin: say(
    ['At least half of the artists have nothing to do. Rani keeps them, because you chose this lowest number. Make “At least” smaller to pay less.', 'Paadhi artists-kaavadhu velai illa. Nee choose panna kammiyaana number-aala Rani avangala anuppala. Selavu koraiya “At least” number-a kammi pannu.'],
    ['At least half of the servers have nothing to do. They stay, because you chose this lowest number. Make “At least” smaller to pay less.', 'Paadhi server-kaavadhu velai illa. Nee choose panna kammiyaana number-aala adhu nikkala. Selavu koraiya “At least” number-a kammi pannu.']),
  goingHome: say(
    ['Fewer people come, so not every artist is needed. When nobody waits, Rani sends one home, then the next.', 'Ippo kammi per varanga, so ella artist-um thevai illa. Yaarum wait pannala na, Rani oruthar pinnadi oruthara veetuku anuppuvanga.'],
    ['Fewer requests come, so not every server is needed. When nothing waits, one server is stopped, then the next.', 'Ippo kammi request varudhu, so ella server-um thevai illa. Edhuvum wait pannala na, onnu pinnadi onna server nikkum.'], true),
  shorter: say(
    ['There is still a line, but the open tables can serve it. It gets shorter.', 'Innum line iruku, aana open-a irukura table adha samaalichidum. Line kammi aagudhu.'],
    ['Some requests still wait, but the running servers can answer them. The line gets shorter.', 'Innum sila request wait pannudhu, aana odura server adha samaalichidum. Line kammi aagudhu.'], true),
  shorterLate: say(
    ['Some people waited too long. But the open tables can serve everybody who comes now, and the line gets shorter.', 'Sila per romba neram wait pannitanga. Aana ippo varravangala open-a irukura table samaalichidum, line-um kammi aagudhu.'],
    ['Some requests waited too long. But the running servers can answer all that come now, and the line gets shorter.', 'Sila request romba neram wait pannuchu. Aana ippo varradha odura server samaalichidum, line-um kammi aagudhu.']),
  slowly: say(
    ['There is a line, but it is still too short for the rule. When it is long enough, Rani phones one more artist.', 'Line iruku, aana rule solra alavuku innum neelama illa. Neelama aana, Rani innoru artist-ku phone pannuvanga.'],
    ['Some requests wait, but the line is still too short for the rule. When it is long enough, one more server starts.', 'Sila request wait pannudhu, aana rule solra alavuku line innum neelama illa. Neelama aana, innoru server start aagum.']),
  onTheRoad: say(
    ['The line is too long, so one more artist is called. New artists need time to come, and until then people wait.', 'Line romba neelama iruku, so innoru artist-a koopiduranga. Pudhu artists vara neram aagum, adhu varaikum ellarum wait pannanum.'],
    ['The line is too long, so one more server is started. New servers need time to start, and until then requests wait.', 'Line romba neelama iruku, so innoru server start aagudhu. Pudhu server start aaga neram aagum, adhu varaikum request wait pannanum.']),
  tooMany: say(
    ['Too many people for the open tables. Choose more artists, or turn the rule on.', 'Open-a irukura table-ku kootam romba adhigam. Innum artists-a serthuko, illana rule-a on pannu.'],
    ['Too many requests for the running servers. Choose more servers, or turn auto scaling on.', 'Odura server-ku request romba adhigam. Innum server serthuko, illana auto scaling-a on pannu.']),
  atMax: say(
    ['The line is long, but Rani calls nobody, because the highest number is reached. Make “At most” bigger.', 'Line neelama iruku, aana maximum number vandhuduchu, so Rani yaaraiyum koopidala. “At most” number-a perusu aaku.'],
    ['The line is long, but no new server starts, because the highest number is reached. Make “At most” bigger.', 'Line neelama iruku, aana maximum number vandhuduchu, so pudhu server start aagala. “At most” number-a perusu aaku.']),
  atMaxFive: say(
    ['The line is long, and all five tables are open. There is no place for more. Let fewer people come.', 'Line neelama iruku, anju table-um open thaan. Idhuku mela edam illa. Kammi per-a vara vidu.'],
    ['The line is long, and all five servers are running. This is the limit here. Send fewer requests.', 'Line neelama iruku, anju server-um odudhu. Inga idhu thaan limit. Request-a kammi pannu.']),
  flapping: say(
    ['Artists go home and are called back again and again. Turn the sand timer on.', 'Artists veetuku poranga, udane marubadiyum koopiduranga, idhe thirumba thirumba nadakudhu. Sand timer-a on pannu.'],
    ['Servers stop and start again and again. This is flapping. Turn the cooldown on.', 'Server nikkudhu, udane marubadiyum start aagudhu, idhe thirumba thirumba nadakudhu. Idhu thaan flapping. Cooldown-a on pannu.']),
}

export const recap = {
  line: {
    en: 'Auto scaling adds servers when a crowd comes and removes them when it is gone. A rule does it, so nobody has to watch all day.',
    ta: 'Kootam vandha auto scaling server-a serkum, kootam pona eduthudum. Oru rule adha pannudhu, so yaarum naal muzhukka paathutu iruka vendam.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'The number of users goes up and down a lot, and any server can answer any request.',
        ta: 'Users ennikkai romba yeri irangudhu, endha server-um endha request-kum badhil sollum na.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'About the same number of users comes all day, or one small server has free time even on the busiest day. It also does not help when a slow database is the real problem.',
        ta: 'Naal muzhukka kitta thatta ore alavu users varanga, illana romba busy-aana naal kooda oru chinna server podhum na. Slow database thaan nejamaana prachana na-um, idhu help pannadhu.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'The app stays quick when many people come, and you pay less when few people come. Nobody has to start a server in the middle of the night.',
        ta: 'Neraya per vandhaalum app vegama irukum, konjam per vandha selavu kammi. Nadu rathiri la yaarum ezhundhu server start panna vendam.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'New servers need time to start, so a sudden crowd still waits. You must choose the rule, the lowest number and the highest number well. A server may stop at any time, so it must not keep anything that only it knows.',
        ta: 'Pudhu server start aaga neram venum, so thideer kootam konjam wait pannum. Rule, kammiyaana number, maximum number, moonaiyum yosichu choose pannanum. Oru server eppa venaalum nikkalam, so adhuku mattum theriyura edhaiyum anga vekka koodadhu.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'The Horizontal Pod Autoscaler of Kubernetes, KEDA, Amazon EC2 Auto Scaling and Azure Monitor autoscale are well known.',
        ta: 'Kubernetes oda Horizontal Pod Autoscaler, KEDA, Amazon EC2 Auto Scaling, Azure Monitor autoscale. Idhellam famous.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'An app is busy only in the evening. The team runs five servers all day. What is the problem?',
    options: ['Five servers are too slow in the evening', 'They pay for servers that have nothing to do'],
    right: 1,
    why: { en: 'It is like step 1: five artists in the afternoon, and most of them had nothing to do.', ta: 'Step 1 maari thaan: madhiyaanam anju artist, mukkavaasi perukku velaiye illa.' },
  },
  {
    q: 'Auto scaling is on. A big crowd comes at once, and some requests still fail in the first minute. Why?',
    options: ['New servers need time to start', 'Auto scaling works only at night', 'The load balancer counts wrong'],
    right: 0,
    why: { en: 'The new artists in step 4 were still on the road. A new server must also start first.', ta: 'Step 4 la pudhu artists innum road la thaan irundhanga. Pudhu server-um mudhalla start aaganum.' },
  },
  {
    q: 'Servers start and stop again and again, every few minutes. What helps?',
    options: ['A higher maximum number', 'Wait longer before a server is stopped', 'A faster database'],
    right: 1,
    why: { en: 'A short break is not the end. The sand timer in step 6 did this job.', ta: 'Chinna gap vandha kootam mudinjuduchu nu artham illa. Step 6 la sand timer indha velaiya thaan pannuchu.' },
  },
  {
    q: 'Most servers wait for one slow database, and the rule adds more servers. What happens?',
    options: ['The app gets faster', 'The database gets less work', 'The bill grows, and the line stays'],
    right: 2,
    why: { en: 'In step 8 most artists waited for one grandmother. First make the slow part faster.', ta: 'Step 8 la mukkavaasi artists ore oru paatti-kaaga wait pannanga. Mudhalla andha slow part-a vegama aakanum.' },
  },
  {
    q: 'Every evening at 8, a live class starts, and a big crowd comes at that minute. Which type fits best?',
    options: ['By the clock (scheduled)', 'Open only when somebody comes (scale to zero)'],
    right: 0,
    why: { en: 'You know the time, so the servers can be ready before the crowd comes.', ta: 'Neram munnadiye theriyum, so kootam varradhuku munnadiye server ready-a irukalam.' },
  },
]
