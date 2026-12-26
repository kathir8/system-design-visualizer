// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    title: 'Five artists, and nobody comes',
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
