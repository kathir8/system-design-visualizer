// The ways to grow, each with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
const words = (en, ta) => ({ en, ta })
const day = [1, 2, 3, 4, 2, 5, 6, 5]
const four = { taps: 4 }

export const typesIntro = {
  title: 'How can it grow, and who does what?',
  text: {
    en: 'There is more than one way to grow, because crowds are different. Sometimes one strong machine is the simplest answer. Sometimes nothing may ever stop. And when there are many machines, they can all do the same work, or each one can have its own part.',
    ta: 'Ovvoru kootamum ovvoru maari, adhanala valara onnuku mela vazhi iruku. Sila neram oru strong-aana machine podhum, adhu thaan simple. Sila neram edhuvume nikka koodadhu. Neraya machine irundha, ellam ore velai seiyalam, illana ovvonnukum thani velai kudukalam.',
  },
}

export const typeGroups = [
  {
    title: 'How does it grow?',
    types: [
      {
        id: 'up', name: 'A bigger tank', tech: 'Vertical scaling',
        good: {
          sim: { tanks: [four], send: 9, homes: day, book: 'own' },
          shop: words('One tank with four taps, one line and one book. Home 2 and Home 5 try to get a second free pot, but the only book already has their tick. Nobody has to ask another tank.', 'Naalu tap oda ore oru tank, ore line, ore book. Home 2, Home 5 rendavadhu free kudam vaanga paakuranga, aana irukura ore book la munnadiye tick iruku. Vera endha tank-aiyum kekka vendam.'),
          computer: words('One server with four cores, and one memory. User 2 and User 5 try the coupon again, but the only server already knows it. No other machine has to be asked.', 'Naalu core oda ore oru server, ore memory. User 2, User 5 coupon-a marubadiyum try pannuranga, aana irukura ore server-ku adhu munnadiye theriyum. Vera endha machine-aiyum kekka vendam.'),
        },
        bad: {
          sim: { tanks: [{ taps: 6 }], send: 14, closing: { tank: 0, open: 2.5, shut: Infinity } },
          shop: words('The big tank has a crack. It is the only one, so all its six taps are dry. Nobody gets water, and the line gets long.', 'Periya tank la vedippu. Irukuradhe adhu onnu thaan, so aaru tap-layum thanni illa. Yaarukum thanni kidaikala, line-um perusa aagudhu.'),
          computer: words('The big server breaks. It is the only one, so all its six cores stop. Nobody gets an answer, and the line gets long.', 'Periya server odanjuduchu. Irukuradhe adhu onnu thaan, so aaru core-um ninnuduchu. Yaarukum badhil kidaikala, line-um perusa aagudhu.'),
        },
        gain: {
          shop: words('It is simple. One place, one line and one book, and the people do not have to learn anything new.', 'Romba simple. Ore edam, ore line, ore book. Varavanga pudhusa edhuvum kathukka vendam.'),
          computer: words('It is simple. The app stays nearly the same, and all data is in one place.', 'Romba simple. App kitta thatta appadiye irukum, data ellam ore edathula irukum.'),
        },
        cost: {
          shop: words('There is a biggest tank. While it is changed or repaired, nobody gets water.', 'Oru alavuku mela periya tank kidaikadhu. Adha maathumbodhum repair pannumbodhum yaarukum thanni illa.'),
          computer: words('There is a biggest machine, and it is costly. While it changes or breaks, the app usually stops.', 'Oru alavuku mela periya machine kidaikadhu, velaiyum jaasthi. Adhu maarumbodhum odayumbodhum app usual-a nikkum.'),
        },
        when: {
          shop: words('The shop is still small, or everything must stay in one book, and a short break is fine.', 'Kadai innum chinnadhu, illana ellam ore book la irukanum, konja neram moodinaalum paravailla na.'),
          computer: words('The app is still young, or the work is hard to split, such as one database, and a short stop is fine.', 'App innum pudhusu, illana oru database maari pirika kashtamaana velai, konja neram ninnaalum paravailla na.'),
        },
        real: {
          shop: words('A tea stall buys a bigger milk pot before it opens a second stall.', 'Tea kadai kaaranga rendavadhu kadai thirakkuradhuku munnadi, periya paal paathiram thaan vaanguvanga.'),
          computer: words('A school website with one database moves to a server with more memory.', 'Oru school website, ore database oda, innum memory irukura server ku maarum.'),
        },
      },
      {
        id: 'out', name: 'More tanks', tech: 'Horizontal scaling',
        good: {
          sim: { tanks: [four, four], slots: 4, send: 26, plan: { loop: 1e9, parts: [{ at: 0, tanks: 2, send: 24 }, { at: 4, send: 42 }, { at: 8.6, tanks: 4 }] } },
          shop: words('Many more people come today. So the owner puts two more tanks beside the first two. No tank has to close for that, and nobody waits long.', 'Inniku innum romba per varanga. So owner irukura rendu tank pakkathula innum rendu vekkuranga. Adhukaaga endha tank-aiyum mooda vendam, yaarum romba neram wait pannala.'),
          computer: words('Many more users come today. So the team puts two more servers beside the first two. No server has to stop for that, and nobody waits long.', 'Inniku innum romba users varanga. So team irukura rendu server pakkathula innum rendu vekkuranga. Adhukaaga endha server-aiyum nirutha vendam, yaarum romba neram wait pannala.'),
        },
        bad: {
          sim: { tanks: [{ taps: 2 }, { taps: 2 }, { taps: 2 }, { taps: 2 }], send: 6, drum: true },
          shop: words('A hotel sends one very big drum, and it can stand under only one tap. Many other taps are free, but they cannot help. The drum still takes long.', 'Oru hotel la irundhu romba periya drum varudhu, adhu oru tap keezha thaan nikka mudiyum. Matha neraya tap free, aana adhunaala help panna mudiyadhu. Drum ku romba neram thaan aagudhu.'),
          computer: words('One very big job comes, and it cannot be split, so it runs on only one core. Many other cores are free, but they cannot help. The job still takes long.', 'Oru romba periya job varudhu, adha pirika mudiyadhu, so oru core la thaan odum. Matha neraya core free, aana adhunaala help panna mudiyadhu. Job ku romba neram thaan aagudhu.'),
        },
        gain: {
          shop: words('One tank can break and the shop stays open. You can bring more tanks at any time, and give them back.', 'Oru tank odanjaalum kadai moodadhu. Eppa venaalum innum tank kondu varalam, thirumbi kudukkalam.'),
          computer: words('One server can break and the app stays open. You can add servers at any time, and remove them.', 'Oru server odanjaalum app nikkadhu. Eppa venaalum innum server serkalam, edukkalam.'),
        },
        cost: {
          shop: words('You need a helper at the front and one book for all tanks. One big drum does not get faster.', 'Munnadi oru helper venum, ella tank-kum ore book venum. Oru periya drum vegama nirambadhu.'),
          computer: words('You need a load balancer and a shared place for the data. One big job does not get faster.', 'Load balancer venum, data-ku oru pothuvaana edam venum. Oru periya job vegama mudiyadhu.'),
        },
        when: {
          shop: words('Many people come, each with a small pot, and the shop must never close.', 'Neraya per, ovvoruthar kittaiyum chinna kudam, kadaiyum moodave koodadhu na.'),
          computer: words('Many small requests come, and the app must never stop.', 'Neraya chinna request varudhu, app-um nikkave koodadhu na.'),
        },
        real: {
          shop: words('A railway station opens more ticket counters before Pongal.', 'Pongal ku munnadi railway station la innum neraya ticket counter thirappanga.'),
          computer: words('A shopping app adds servers for a big sale.', 'Periya sale ku munnadi online shopping site innum neraya server serkum.'),
        },
      },
      {
        id: 'both', name: 'Bigger and more', tech: 'Diagonal scaling',
        good: {
          sim: { tanks: [{ taps: 6 }, { taps: 6 }], send: 20, closing: { tank: 1, open: 6, shut: Infinity } },
          shop: words('The owner first bought a big tank, and then a second big one. Now Tank 2 has a crack and is closed. One big tank is strong enough for everybody, so nobody waits long.', 'Owner mudhalla oru periya tank vaanginanga, apram innoru periya tank. Ippo Tank 2 la vedippu, moodi iruku. Oru periya tank-e ellarukum podhum, so yaarum romba neram wait pannala.'),
          computer: words('The team first made one server big, and then added a second big one. Now Server 2 breaks and stops. One big server is strong enough for everybody, so nobody waits long.', 'Team mudhalla oru server-a perusu aakinanga, apram innoru periya server serthanga. Ippo Server 2 odanju ninnuduchu. Oru periya server-e ellarukum podhum, so yaarum romba neram wait pannala.'),
        },
        bad: {
          sim: { tanks: [{ taps: 6 }, { taps: 6 }, { taps: 6 }], send: 4, sign: { shop: 'Rain', computer: 'Night' } },
          shop: words('It rains, and only a few people come. Three big tanks stand there, and nearly all taps do nothing. The owner still pays for all of them.', 'Mazhai peiyudhu, konjam per thaan varanga. Moonu periya tank nikkudhu, kitta thatta ella tap-um summa iruku. Aanalum owner ellathukum kaasu kudukanum.'),
          computer: words('It is night, and only a few requests come. Three big servers run, and nearly all cores do nothing. The team still pays for all of them.', 'Raathiri neram, konjam request thaan varudhu. Moonu periya server odudhu, kitta thatta ella core-um summa iruku. Aanalum team ellathukum kaasu kudukanum.'),
        },
        gain: {
          shop: words('Only a few tanks to look after, and one of them may still break.', 'Konja tank-a mattum paathukita podhum, adhula onnu odanjaalum paravailla.'),
          computer: words('Only a few servers to look after, and one of them may still break.', 'Konja server-a mattum paathukita podhum, adhula onnu odanjaalum paravailla.'),
        },
        cost: {
          shop: words('Each step is big. One more big tank costs a lot, also when only a few more people come.', 'Ovvoru step-um perusu. Konjam per mattum jaasthiya vandhaalum, innoru periya tank ku romba kaasu aagum.'),
          computer: words('Each step is big. One more big server costs a lot, also when only a few more requests come.', 'Ovvoru step-um perusu. Konjam request mattum jaasthiya vandhaalum, innoru periya server ku romba kaasu aagum.'),
        },
        when: {
          shop: words('The shop keeps growing, and the owner does not want twenty small tanks.', 'Kadai valandhute iruku, aana irubadhu chinna tank vechuka owner-ku ishtam illa na.'),
          computer: words('The app keeps growing, and the team does not want hundreds of tiny servers.', 'App valandhute iruku, aana nooru kanakula chinna server vechuka team-ku ishtam illa na.'),
        },
        real: {
          shop: words('A bus company buys longer buses, and then more of the long ones.', 'Bus company mudhalla neelamaana bus vaanguvanga, apram adhe maari innum neraya vaanguvanga.'),
          computer: words('A growing food app moves to bigger servers first, and then adds more of that size.', 'Valarura food app mudhalla periya server ku maarum, apram adhe size la innum neraya serkum.'),
        },
      },
    ],
  },
  {
    title: 'With many, who does what?',
    types: [
      {
        id: 'job', name: 'A tank for each job', tech: 'Split by job',
        good: {
          sim: { tanks: [{ taps: 3, only: 'pot' }, { taps: 3, only: 'tub' }], send: 13, route: 'job', kinds: ['pot', 'pot', 'tub', 'pot'] },
          shop: words('One tank is only for pots, and one is only for big washing tubs. A tub takes long to fill. But the people with a pot never stand behind a tub.', 'Oru tank kudam-ku mattum, innonnu periya tub-ku mattum. Tub niramba romba neram aagum. Aana kudam vechirukavanga oru tub pinnadi nikkave vendam.'),
          computer: words('One server is only for small questions, and one is only for big reports. A report takes long. But a small question never stands behind a report.', 'Oru server chinna kelvi-ku mattum, innonnu periya report-ku mattum. Report-ku romba neram aagum. Aana chinna kelvi oru report pinnadi nikkave vendam.'),
        },
        bad: {
          sim: { tanks: [{ taps: 3, only: 'pot' }, { taps: 3, only: 'tub' }], send: 14, route: 'job', kinds: ['tub', 'tub', 'pot', 'tub', 'tub', 'tub'], cap: 18, sign: { shop: 'Washing day', computer: 'End of the month' } },
          shop: words('Today is washing day, and nearly everybody brings a tub. The line for tubs is long. The other tank has free taps, but it is only for pots.', 'Inniku thuni thovaikkura naal, kitta thatta ellarum tub kondu varanga. Tub line perusu. Matha tank la tap free, aana adhu kudam-ku mattum thaan.'),
          computer: words('It is the end of the month, and nearly everybody asks for a report. The line for reports is long. The other server has free cores, but it is only for small questions.', 'Maasa kadaisi, kitta thatta ellarum report kekkuranga. Report line perusu. Matha server la core free, aana adhu chinna kelvi-ku mattum thaan.'),
        },
        gain: {
          shop: words('Slow tubs do not hold up the quick pots. Each tank can have the size that its job needs.', 'Mella nirambura tub, vegamana kudam-a thadukkadhu. Ovvoru tank-um adhoda velai-ku yetha size la irukalam.'),
          computer: words('Slow work does not hold up quick work. Each server can have the size that its job needs.', 'Mella nadakura velai, vegamana velai-a thadukkadhu. Ovvoru server-um adhoda velai-ku yetha size la irukalam.'),
        },
        cost: {
          shop: words('One tank can be full of people while the other has nothing to do.', 'Oru tank la kootam nirambi irukum, innonnu summa irukum.'),
          computer: words('One server can be very busy while the other has nothing to do. And there are more kinds of servers to look after.', 'Oru server romba busy-a irukum, innonnu summa irukum. Vera vera maari server-a paathukavum vendi irukum.'),
        },
        when: {
          shop: words('People come for very different things, and some of them take much longer.', 'Varavanga vera vera vishayathukaaga varanga, adhula silladhuku romba neram aagum na.'),
          computer: words('The kinds of work are very different, and some of them take much longer.', 'Velai ellam vera vera maari, adhula silladhuku romba neram aagum na.'),
        },
        real: {
          shop: words('A bank has one counter for cash and another one for loans.', 'Bank la cash-ku oru counter, loan-ku vera counter.'),
          computer: words('A video app has some servers for watching, and others that prepare new videos.', 'Video app la paakuradhuku sila server, pudhu video ready pannuradhuku vera server.'),
        },
      },
      {
        id: 'street', name: 'A tank for each street', tech: 'Split by data (sharding)',
        good: {
          sim: { tanks: [{ taps: 2, only: 0 }, { taps: 2, only: 1 }, { taps: 2, only: 2 }], send: 9, homes: day, book: 'own', route: 'street' },
          shop: words('Each street has its own tank, with a book only for its own homes. Home 2 comes again for a second free pot, but always to the same tank. So its own small book is enough to say no.', 'Ovvoru theruvukum thani tank, adhula andha theru veedugaluku mattum oru book. Home 2 rendavadhu free kudam-ku thirumbi varanga, aana eppavum adhe tank ku thaan. So “kidaiyadhu” nu solla andha chinna book-e podhum.'),
          computer: words('Each server keeps the data of its own group of users. User 2 tries the coupon again, but always on the same server. So its own data is enough to say no.', 'Ovvoru server-um than group users oda data-va mattum vechirukum. User 2 coupon-a marubadiyum try pannuranga, aana eppavum adhe server la thaan. So “kidaiyadhu” nu solla adhoda data-ve podhum.'),
        },
        bad: {
          sim: { tanks: [{ taps: 2, only: 0 }, { taps: 2, only: 1 }, { taps: 2, only: 2 }], send: 20, route: 'street', streets: [0, 0, 1, 0, 0, 0, 2, 0], cap: 13, sign: { shop: 'Wedding: Street 1', computer: 'Famous user: Group 1' } },
          shop: words('There is a wedding in Street 1, and nearly everybody comes from there. The line at the tank of Street 1 is long. The other tanks have free taps, but they are for other streets.', 'Street 1 la kalyanam, kitta thatta ellarum angirundhu thaan varanga. Street 1 oda tank la line perusu. Matha tank la tap free, aana adhu matha theruvuku thaan.'),
          computer: words('Group 1 has a very famous user, and nearly every request is for that group. The line for Group 1 is long. The other servers have free cores, but they do not have this data.', 'Group 1 la romba famous-aana oru user, kitta thatta ella request-um andha group-ku thaan. Group 1 ku line perusu. Matha server la core free, aana anga indha data illa.'),
        },
        gain: {
          shop: words('Each book stays small, and no tank has to ask another one.', 'Ovvoru book-um chinnadha irukum, oru tank innonna kekka vendam.'),
          computer: words('The data can grow bigger than one machine, and each server has to look at only a part.', 'Oru machine la adangaadha alavuku data valaralam, ovvoru server-um oru part mattum paatha podhum.'),
        },
        cost: {
          shop: words('One street can be much busier than the others. And if its tank breaks, only that street has no water.', 'Oru theru matha theruva vida romba busy-a irukalam. Adhoda tank odanja, andha theruvuku mattum thanni illa.'),
          computer: words('One group can be much busier than the others. If its server breaks, that group has a problem. And it is hard to change the groups later.', 'Oru group matha group-a vida romba busy-a irukalam. Adhoda server odanja, andha group-ku prachana. Apram group-a maathuradhum kashtam.'),
        },
        when: {
          shop: words('The one shared book is so thick and so busy that everybody waits for it.', 'Ellarukum pothuvaana ore book romba perusaagi, adhukaaga ellarum wait pannuranga na.'),
          computer: words('The data is too big or too busy for one database.', 'Data romba perusu, illana oru database-aala samalikka mudiyala na.'),
        },
        real: {
          shop: words('In an election each voter has one booth, and only that booth has the name on its list.', 'Election la ovvoruthar-kum oru booth, andha booth list la mattum thaan avanga per irukum.'),
          computer: words('A big chat app keeps the messages of different users on different servers.', 'Periya chat app, vera vera users oda message-a vera vera server la vechirukum.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
