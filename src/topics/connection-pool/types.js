// Every type of connection pool, taught with a good day and a bad day.
// `name` and `tech` are always English. Code for each type lives in notes.js, not here. Every explanation has a `shop` and a
// `computer` version, each in `en` and `ta`, and the page shows the one that matches the picture.
const words = (en, ta) => ({ en, ta })

export const typesIntro = {
  title: 'Many ways to share a few ropes',
  text: words(
    'To share a few things, you must decide three things. Who keeps them? When must they come back? And how many are ready? A small app with one server needs another answer than a big one with a hundred servers. That is why there are different types. Pick one, and see its good day and its bad day.',
    'Konjam porula neraya per pangu podanum na, moonu vishayam mudivu pannanum. Yaar kitta irukanum? Eppo thirumba varanum? Ethana ready-a irukanum? Ore server irukura chinna app-ku oru badhil, nooru server irukura periya app-ku vera badhil. Adhanala thaan ivlo types. Onna select panni, adhoda nalla naal, ketta naal rendaiyum paaru.'),
}

export const typeGroups = [
  {
    title: 'Who keeps them?',
    types: [
      {
        id: 'own', name: 'Each shop has its own ropes', tech: 'Pool inside the app',
        good: {
          sim: { ropes: [[0], [2], [4]], rate: 1, first: [0.8] },
          shop: words(
            'There is one shop, and its three ropes hang right beside the helpers. A helper takes a free one, and the slip is on its way at once. Nobody stands in between, and nobody else must be asked.',
            'Ore oru kadai, adhoda moonu kayirum helpers pakkathulaye thonguthu. Helper kaaliya irukura onna eduthanga na, udane slip mela pogudhu. Naduvula yaarum illa, vera yaar kittayum keka vendam.'),
          computer: words(
            'The app runs on one server, and its three connections are inside the app itself. A request takes a free one, and the question is on its way at once. No other program stands in between.',
            'App ore oru server la odudhu, adhoda moonu connection-um app kullaye iruku. Request free-a irukura onna edutha udane, kelvi poidudhu. Naduvula vera endha program-um illa.'),
        },
        bad: {
          sim: { shops: 3, ropes: [[0, 0, 0], [1, 0, 1], [2, 1, 0], [3, 1, 1], [4, 2, 0], [5, 2, 1]], rates: [0.03, 0.03, 1.2], first: [0.85, 0.35, 0.3], crowd: 2, patience: 5.5 },
          shop: words(
            'Now there are three shops, and each has its own two ropes. Shops 1 and 2 are quiet today, and their ropes hang still. Shop 3 is full, but its helpers may use only their own two. The line there grows, and some people give up and leave.',
            'Ippo moonu kadai, ovvonnukum sondhama rendu kayiru. Inaiku kadai 1, kadai 2 rendulayum kootam illa, anga kayiru summa thonguthu. Kadai 3 full, aana anga helpers avanga sondha rendu kayira mattum thaan use pannalam. Anga line perusa aagudhu, sila per kaduppu aagi kelambidranga.'),
          computer: words(
            'Now there are three servers, and each has its own two connections. Servers 1 and 2 are quiet today, and their connections do nothing. Server 3 is full, but it can use only its own two. Requests pile up there, and some fail.',
            'Ippo moonu server, ovvonnukum sondhama rendu connection. Inaiku Server 1, Server 2 rendulayum request romba kammi, anga connection summa iruku. Server 3 full, aana adhu adhoda sondha rendu connection-a mattum thaan use panna mudiyum. Anga request serndhutte pogudhu, sila fail aagudhu.'),
        },
        gain: {
          shop: words('It is the shortest way, and nobody extra is needed.', 'Idhu thaan romba kitta irukura vazhi. Vera aalum thevai illa.'),
          computer: words('It is the shortest way, and there is no extra program to run. Many database libraries have it built in.', 'Idhu thaan romba kitta irukura vazhi. Vera program odanum nu illa. Neraya database library la idhu munnadiye iruku.'),
        },
        cost: {
          shop: words('A quiet shop cannot give its ropes to a full one. And with each new shop, more hooks are taken.', 'Kootam illadha kadai, full-a irukura kadai-ku kayiru kuduka mudiyadhu. Pudhu kadai varum bodhu ellam, innum hook pogum.'),
          computer: words('A quiet server cannot give its connections to a busy one. And with each new server, the database has more open connections.', 'Busy illadha server, busy-aana server-ku connection kuduka mudiyadhu. Pudhu server varum bodhu ellam, database la open connection adhigam aagum.'),
        },
        when: {
          shop: words('You have one shop, or a few, and you know how many.', 'Onnu illana sila kadai thaan iruku, ethana nu unaku theriyum na.'),
          computer: words('You have one server, or a few, and you know how many.', 'Onnu illana sila server thaan iruku, ethana nu unaku theriyum na.'),
        },
        real: {
          shop: words('A school where each classroom has its own chalk and duster. The teacher takes them at once and asks nobody.', 'School la ovvoru class-kum thani chalk, thani duster. Teacher udane eduthupanga, yaar kittayum keka vendam.'),
          computer: words('The website of a college, or the billing program of a clinic. It runs on one or two servers, and each has its own pool.', 'Oru college website, illana oru clinic oda billing program. Onnu illana rendu server la odum, ovvonnukum thani pool.'),
        },
      },
      {
        id: 'shared', name: 'One rope stand for all shops', tech: 'Shared pool (a proxy in front of the database)',
        good: {
          sim: { shops: 3, seats: 8, stand: true, ropes: [[0], [2], [4]], rates: [0.05, 0.05, 1.2], first: [0.8, 0.5, 0.3], crowd: 2, patience: 6 },
          shop: words(
            'There are three shops, but all ropes hang at one stand between them. Shanthi looks after it. Again shop 3 is full, and the other two are quiet. So most of the slips that Shanthi gets are from shop 3. Three ropes are enough for all three shops, and nobody leaves.',
            'Moonu kadai, aana ella kayirum naduvula ore stand la thonguthu. Adha Shanthi paathukuranga. Marubadiyum kadai 3 full, matha rendulayum kootam illa. So Shanthi kitta vara slip la mukkalvaasi kadai 3 oda slip thaan. Moonu kadai-kum serthu moonu kayiru podhum, yaarum valayal illama pogala.'),
          computer: words(
            'There are three servers, but all connections are in one small program between them and the database. Again Server 3 is full, and the other two are quiet. So most of the questions in the shared pool are from Server 3. Three connections are enough for all three servers, and no request fails.',
            'Moonu server, aana ella connection-um servers-kum database-kum naduvula irukura oru chinna program la iruku. Marubadiyum Server 3 full, matha rendulayum request kammi. So shared pool-ku vara kelvi la mukkalvaasi Server 3 oda kelvi thaan. Moonu server-kum serthu moonu connection podhum, endha request-um fail aagala.'),
        },
        bad: {
          sim: { shops: 3, seats: 8, stand: true, ropes: [[0], [2], [4]], rates: [0.3, 0.3, 0.3], first: [0.9, 0.6, 0.3], patience: 6, happens: [[5, 'home']], loop: 34 },
          shop: words(
            'Shanthi feels ill and goes home. The ropes still hang there, and Raju is waiting upstairs. But all slips go through the stand, so now no shop gets any bangles. People wait, and then they give up and leave, in all three shops.',
            'Shanthi-ku udambu sari illa, veetuku poiduranga. Kayiru ellam angaye thonguthu, Raju-vum mela wait pannuranga. Aana ella slip-um andha stand vazhiya thaan poganum, so ippo endha kadai-kum valayal varala. Moonu kadai-layum per wait panni paathu, kaduppu aagi kelambidranga.'),
          computer: words(
            'The program with the shared pool stops. The database is fine and has nothing to do. But all questions go through this one program, so now no server gets an answer. Requests wait, and then they fail, on all three servers.',
            'Shared pool irukura andha program ninnududhu. Database nalla thaan iruku, adhuku velaiye illa. Aana ella kelviyum andha ore program vazhiya thaan poganum, so ippo endha server-kum badhil varala. Moonu server-layum request wait panni, apram fail aagudhu.'),
        },
        gain: {
          shop: words('The ropes go where people are. You can open more shops, and the number of ropes stays the same.', 'Kootam enga iruko anga kayiru use aagum. Innum kadai thorandhaalum, kayiru ennikkai maaradhu.'),
          computer: words('The connections work for the server that needs them now. You can add more servers, and the database still sees the same few connections.', 'Ippo endha server-ku thevaiyo, adhukaaga connection vela seiyum. Innum server add pannalum, database-ku adhe konjam connection thaan.'),
        },
        cost: {
          shop: words('Each slip has one more stop on its way. And the stand needs a second person, for the day when Shanthi is away.', 'Ovvoru slip-um vazhila oru edathula koodudhala nikkanum. Shanthi illadha naal-ku innoruthar-um venum.'),
          computer: words('Each question has one more stop on its way. And you must run a second one of these programs, for the day when the first one stops.', 'Ovvoru kelviyum vazhila oru edathula koodudhala nikkanum. Mudhal program ninna naal-ku, innoru program-um odanum.'),
        },
        when: {
          shop: words('You have many shops, or their number changes all the time.', 'Neraya kadai iruku, illana kadai ennikkai maaritte iruku na.'),
          computer: words('You have many small servers, or their number goes up and down all day.', 'Neraya chinna server iruku, illana server ennikkai naal muzhukka yeri irangudhu na.'),
        },
        real: {
          shop: words('The sports room of a school. The balls are for all classes, and one teacher hands them out.', 'School oda sports room. Andha ball ellam ella class-kum podhu, oru teacher adha eduthu kudupanga.'),
          computer: words('An exam results website. For one day it runs on a hundred small servers, and one shared pool stands in front of its database.', 'Exam results website. Andha oru naal mattum nooru chinna server la odum, database munnadi ore oru shared pool.'),
        },
      },
    ],
  },
  {
    title: 'When must it come back to the shared stand?',
    types: [
      {
        id: 'session', name: 'Keep it until you leave', tech: 'Session pooling',
        good: {
          sim: { stand: true, solo: true, ropes: [[0], [2], [4]], rate: 0.27, first: [0.95], who: [{ slips: 4, wish: '2.6' }, { slips: 3 }, { slips: 4 }] },
          shop: words(
            'Here each customer holds the rope until the end. This one first calls up, “Everything in size 2.6, please”, and Raju ties a note to the rope. Then slip after slip goes up without a break, and all bangles come in the right size. When the customer leaves, Shanthi at the stand calls up, “Take the note off!”, and then the next one gets the rope.',
            'Inga ovvoru customer-um kadaisi varaikum kayira vechupanga. Indha customer mudhalla “Ellame size 2.6 la venum” nu solluranga, Raju andha kayiru la oru note katturanga. Apram onnu pinnadi onna slip mela pogudhu, ella valayal-um correct size la varudhu. Customer pona odane stand la irukura Shanthi “Andha note-a eduthudunga!” nu mela solluranga, apram kayiru adutha aalukku pogudhu.'),
          computer: words(
            'Here each app holds the connection until it logs out. This one first says, “I only want data of the Madurai branch”, and the database remembers it for this connection. Then question after question goes out without a break, and all answers are from Madurai. When the app logs out, the pool tells the database, “Clear this setting”, and then the next one gets the connection.',
            'Inga ovvoru app-um logout varaikum connection-a vechukum. Indha app mudhalla “Madurai branch data mattum venum” nu solludhu, database indha connection-ku adha nyabagam vechukudhu. Apram onnu pinnadi onna kelvi pogudhu, ella badhilum Madurai data thaan. App logout aana odane pool “Andha setting-a clear pannu” nu database kitta solludhu, apram connection adutha app-ku pogudhu.'),
        },
        bad: {
          sim: { stand: true, solo: true, ropes: [[0], [2], [4]], rate: 0.3, first: [0.95], who: [{ slips: 3, think: 6, first: 2 }], patience: 7 },
          shop: words(
            'Today all customers think for a long time. They look at the bangles, talk with the family, and hold the rope all the while. Three ropes hang still in three hands, and Raju has nearly nothing to do. The others wait, and some give up and leave.',
            'Inaiku ella customer-um romba yosikuranga. Valayal-a paakuranga, veetla irukuravanga kitta pesuranga, kayira mattum vidave illa. Moonu kayirum moonu per kaila summa iruku, Raju-ku kitta thatta velaiye illa. Mathavanga wait pannuranga, sila per kaduppu aagi kelambidranga.'),
          computer: words(
            'Today all apps are slow between their questions. Each one asks something, then does other work, and holds its connection all the while. Three connections do nothing, and the database has nearly no work. The other apps wait, and some fail.',
            'Inaiku ella app-um oru kelvikum innoru kelvikum naduvula romba neram edukudhu. Onna kekkum, apram vera vela seiyum, connection-a mattum vidave vidadhu. Moonu connection-um summa iruku, database-ku kitta thatta velaiye illa. Matha app ellam wait pannudhu, sila fail aagudhu.'),
        },
        gain: {
          shop: words('Everything works as with a rope of your own, also the note with your size.', 'Unakku sondha kayiru irukura maari ellame nadakum, un size ezhudhina note kooda.'),
          computer: words('Everything works as with a connection of your own, also special settings. The app needs no change.', 'Sondha connection irukura maari ellame nadakum, special setting kooda. App la edhuvum maatha vendam.'),
        },
        cost: {
          shop: words('A rope is taken as long as the customer is here, also when nothing goes up.', 'Customer irukura varaikum kayiru avanga kitta thaan, edhuvum mela pogala naalum.'),
          computer: words('A connection is taken as long as the app is logged in, also when it asks nothing.', 'App login la irukura varaikum connection adhu kitta thaan, edhuvum kekala naalum.'),
        },
        when: {
          shop: words('Customers have special wishes, come, buy quickly, and go.', 'Customers-ku special-a edhavadhu venum, vandhu vegama vaangitu poiduvanga na.'),
          computer: words('The app uses special settings of a connection, and logs out soon after its work.', 'App connection oda special setting-a use pannum, vela mudinja odane logout aagidum na.'),
        },
        real: {
          shop: words('The trial room in a dress shop. It is yours until you come out, even if you only stand there and think.', 'Thuni kadai trial room. Nee veliya vara varaikum adhu unakku thaan, ulla ninnu yosichitu irundhaalum.'),
          computer: words('A tool with which one person in an office looks into the database, asks some questions, and closes it.', 'Office la oruthar database-a paaka use pannura oru tool. Konjam kelvi kettutu, adha close panniduvanga.'),
        },
      },
      {
        id: 'transaction', name: 'Give it back after each order', tech: 'Transaction pooling',
        good: {
          sim: { stand: true, solo: true, seats: 9, seated: 9, thinks: 12, ropes: [[0], [2], [4]], who: [{ slips: 2 }] },
          shop: words(
            'The customers still think for a long time. But now the rope goes back after each order. One order can be two slips: “Two red ones”, and “Write them on my bill”. Both go up on the same rope, and then it is free. While one customer thinks, the rope works for another. Nobody waits long, and nobody leaves.',
            'Customers innum romba neram yosikuranga. Aana ippo ovvoru order mudinja odane kayira thirumba kudukanum. Oru order la rendu slip irukalam: “Sivappu rendu”, apram “Adha en bill la ezhudhunga”. Rendum ore kayiru la mela pogudhu, apram kayiru free. Oruthar yosikum bodhu, kayiru innorutharukaaga vela seiyudhu. Yaarum romba neram wait pannala, yaarum valayal illama pogala.'),
          computer: words(
            'The apps still take a long time between their questions. But now the connection goes back after each transaction. That is a group of changes that belong together, such as “take two from the stock” and “write them on the bill”. Both go over the same connection, and then it is free. While one app does other work, the connection serves another. No request fails.',
            'App ellam innum kelvi-ku naduvula romba neram edukudhu. Aana ippo ovvoru transaction mudinja odane connection thirumba poidum. Transaction na serndhe nadaka vendiya maatrangal, “stock la rendu kammi pannu”, “adha bill la ezhudhu” maari. Rendum ore connection la pogudhu, apram adhu free. Oru app vera vela seiyum bodhu, connection innoru app-ku vela seiyudhu. Endha request-um fail aagala.'),
        },
        bad: {
          sim: { stand: true, solo: true, seats: 8, seated: 8, thinks: 9, keepsNote: true, ropes: [[0], [2], [4]], who: [{ slips: 2 }, { slips: 2, wish: '2.6' }, { slips: 2 }, { slips: 2 }, { slips: 2 }, { slips: 2, wish: '2.6' }, { slips: 2 }, { slips: 2 }], loop: 44 },
          shop: words(
            'Some customers call up, “Everything in size 2.6, please”, and Raju ties a note to that rope. But after the order the rope goes back, with the note still on it. Now others get size 2.6 and never asked for it. And the next order of the first customer goes up on another rope, without a note. Again and again bangles come in the wrong size.',
            'Sila customers “Ellame size 2.6 la venum” nu solluranga, Raju andha kayiru la oru note katturanga. Aana order mudinja odane kayiru thirumba poidudhu, note adhulaye iruku. Ippo kekadhavangaluku kooda size 2.6 varudhu. Mudhal customer oda adutha order vera kayiru la pogudhu, adhula note illa. Thirumba thirumba thappana size la valayal varudhu.'),
          computer: words(
            'Some apps say, “I only want data of the Madurai branch”, and the database remembers it for that connection. But after the transaction the connection goes back, with the setting still on it. Now others get Madurai and never asked for it. And the next question of the first app goes over another connection, without the setting. Again and again data comes from the wrong branch.',
            'Sila app “Madurai branch data mattum venum” nu solludhu, database andha connection-ku adha nyabagam vechukudhu. Aana transaction mudinja odane connection thirumba poidudhu, setting adhulaye iruku. Ippo kekadha app-ku kooda Madurai data varudhu. Mudhal app oda adutha kelvi vera connection la pogudhu, adhula setting illa. Thirumba thirumba thappana branch data varudhu.'),
        },
        gain: {
          shop: words('A few ropes are enough for very many customers, because nobody holds one while thinking.', 'Konjam kayiru, romba neraya customers-ku podhum. Yosikura nerathula yaarum kayira pudichutu irukka maatanga.'),
          computer: words('A few connections are enough for very many apps, because nobody holds one while doing nothing.', 'Konjam connection, romba neraya app-ku podhum. Summa irukura nerathula yaarum connection-a pudichu vekka maatanga.'),
        },
        cost: {
          shop: words('You cannot tell Raju something once for the whole visit. You must write it on every order.', 'Oru thadava sonna, muzhukka nyabagam irukum nu illa. Ovvoru order layum thirumba ezhudhanum.'),
          computer: words('Settings that must stay for longer than one transaction do not work. The app must be written for it.', 'Oru transaction-a thaandi irukka vendiya setting vela seiyadhu. Adhuku yetha maari app-a ezhudhanum.'),
        },
        when: {
          shop: words('Many customers come, they think a lot, and each order says everything that Raju must know.', 'Neraya customers, neraya yosikuranga, aana Raju-ku thevaiyana ellame ovvoru order layum iruku na.'),
          computer: words('Many apps or servers are logged in, but most of the time they ask nothing. For websites this is often the first choice.', 'Neraya app illana server login la iruku, aana mukkalvaasi neram edhuvum kekadhu na. Website-ku mukkalvaasi mudhalla idha thaan eduppanga.'),
        },
        real: {
          shop: words('The one pen on a string in a post office. You fill in your whole form, and then the next person writes.', 'Post office la nool la kattina ore pen. Nee un form-a muzhusa ezhudhi mudi, apram adutha aal ezhudhuvanga.'),
          computer: words('A food ordering app at lunch time. Thousands of people look at the menu, but each one needs the database only for a moment.', 'Mathiyanam food order pannura app. Aayira kanakkula per menu paakuranga, aana ovvoruthar-kum oru nodi thaan database thevai.'),
        },
      },
      {
        id: 'statement', name: 'Give it back after each slip', tech: 'Statement pooling',
        good: {
          sim: { stand: true, solo: true, ropes: [[0], [2], [4]], keep: 7, crowd: 7, who: [{ price: true }] },
          shop: words(
            'Today everybody has only one short question: “What does this one cost?” One slip goes up, one answer comes down, and the rope is free at once. Nobody can hold a rope for longer than one slip. So a long row of people gets its answers with only three ropes, and nobody leaves.',
            'Inaiku ellarukum ore oru chinna kelvi thaan: “Idhu evlo vilai?” Oru slip mela pogudhu, oru badhil keezha varudhu, kayiru udane free. Oru slip-a thaandi yaarum kayira vechuka mudiyadhu. So moonu kayiru la oru periya kootathuke badhil kidaikudhu, yaarum badhil illama pogala.'),
          computer: words(
            'Today every request has only one short question: “What is the price of this?” One question goes out, one answer comes back, and the connection is free at once. Nobody can hold a connection for longer than one question. So a long row of requests gets its answers with only three connections, and none fails.',
            'Inaiku ella request-kum ore oru chinna kelvi thaan: “Idhu evlo vilai?” Oru kelvi pogudhu, oru badhil varudhu, connection udane free. Oru kelviya thaandi yaarum connection-a vechuka mudiyadhu. So moonu connection la romba neraya request-ku badhil kidaikudhu, edhuvum fail aagala.'),
        },
        bad: {
          sim: { stand: true, solo: true, ropes: [[0], [2], [4]], rate: 0.9, first: [0.8], who: [{ price: true }, { two: true }] },
          shop: words(
            'Today many orders are two slips that belong together: “Two red ones”, and “Write them on my bill”. But here the rope goes back after each slip, and a stranger’s slip could come in between. So Shanthi at the stand does not take such orders at all. These customers leave with nothing. Only the small questions get through.',
            'Inaiku neraya order la serndhe poga vendiya rendu slip: “Sivappu rendu”, apram “Adha en bill la ezhudhunga”. Aana inga ovvoru slip-kum apram kayira thirumba kudukanum, naduvula vera yaarodavadhu slip vandhudalam. So stand la irukura Shanthi andha maari order-a eduthukave maatanga. Avanga verum kaiyoda poranga. Chinna kelvi mattum thaan pogudhu.'),
          computer: words(
            'Today many requests have two changes that belong together: “take two from the stock”, and “write them on the bill”. But here the connection goes back after each question, and a stranger’s question could come in between. So the pool does not allow such transactions at all. These requests fail. Only the single questions get through.',
            'Inaiku neraya request la serndhe nadaka vendiya rendu maatram: “stock la rendu kammi pannu”, apram “adha bill la ezhudhu”. Aana inga ovvoru kelvikum apram connection thirumba poidum, naduvula vera yaarodavadhu kelvi vandhudalam. So pool andha maari transaction-a vidave vidadhu. Andha request ellam fail aagudhu. Thani thani kelvi mattum thaan pogudhu.'),
        },
        gain: {
          shop: words('Nobody can block a rope with a long order.', 'Periya order vechu yaarum kayira block panna mudiyadhu.'),
          computer: words('No request can block a connection with a long transaction.', 'Periya transaction vechu endha request-um connection-a block panna mudiyadhu.'),
        },
        cost: {
          shop: words('Two slips that belong together are not possible.', 'Serndhe poga vendiya rendu slip anuppa mudiyadhu.'),
          computer: words('A transaction with more than one question is not possible. So it fits only a few apps.', 'Onnuku mela kelvi irukura transaction mudiyadhu. So konjam app-ku mattum thaan idhu set aagum.'),
        },
        when: {
          shop: words('Every customer asks only one thing at a time.', 'Ovvoru customer-um oru nerathula ore oru vishayam thaan kekuranga na.'),
          computer: words('Every question stands alone, and most of them only read.', 'Ovvoru kelviyum thaniya nikkum, mukkalvaasi summa padika mattum thaan na.'),
        },
        real: {
          shop: words('The price checking machine in a supermarket. One beep, one price, and the next person comes.', 'Supermarket la vilai paakura machine. Oru beep, oru vilai, udane adutha aal.'),
          computer: words('A page that only shows today’s gold price or the train times. It reads one thing and changes nothing.', 'Inaiku thangam vilai, illana train neram mattum kaatura oru page. Onna padikum, edhaiyum maathadhu.'),
        },
      },
    ],
  },
  {
    title: 'How many are ready?',
    types: [
      {
        id: 'fixed', name: 'Always the same number', tech: 'Fixed-size pool',
        good: {
          sim: { ropes: [[0], [2], [4]], groups: [{ at: 6, n: 7, over: 1.2 }], every: 17, van: 'bus', show: 'fixed' },
          shop: words(
            'Three ropes hang there from morning to evening. For a while nobody comes, and then suddenly many people come together. All three ropes are ready, so nobody waits until a new one is tied. And there are never more than three baskets for Raju.',
            'Kaalaila irundhu saayangalam varaikum moonu kayiru thonguthu. Konja neram yaarum varala, apram dideer-nu neraya per onna varanga. Moonu kayirum ready-a iruku, so pudhu kayiru katta yaarum wait panna vendam. Raju-kum eppavum moonu koodai-ku mela varadhu.'),
          computer: words(
            'Three connections are open from start to end. For a while nothing comes, and then suddenly many requests come together. All three are ready, so no request waits until a new one is open. And the database never gets more than three questions at a time.',
            'Aarambathula irundhu kadaisi varaikum moonu connection open. Konja neram edhuvum varala, apram dideer-nu neraya request onna varudhu. Moonum ready-a iruku, so pudhusu open aaga endha request-um wait panna vendam. Database-kum ore nerathula moonu kelvi-ku mela pogaadhu.'),
        },
        bad: {
          sim: { ropes: [[2]], rate: 1.1, first: [0.9], patience: 8, show: 'fixed' },
          shop: words(
            'On quiet days one rope was enough. So Kavitha keeps exactly one. But today many customers come. Upstairs five hooks are empty, and Raju has a hand free. Still the number stays one. The line grows, and some people give up and leave.',
            'Kootam illadha naal la oru kayiru podhum-a irundhuchu. So Kavitha sariya onnu mattum vechurukanga. Aana inaiku neraya customers varanga. Mela anju hook kaali, Raju oda oru kaiyum free. Aanalum andha onnu thaan. Line perusa aagudhu, sila per kaduppu aagi kelambidranga.'),
          computer: words(
            'On quiet days one connection was enough. So the size of the pool is exactly one. But today many requests come. The database could take five more connections, and one of its two cores is free. Still the number stays one. Requests pile up, and some fail.',
            'Request kammiya irukura naal la oru connection podhum-a irundhuchu. So pool oda size sariya onnu. Aana inaiku neraya request varudhu. Database innum anju connection eduthukum, adhoda rendu core la onnu free. Aanalum andha onnu thaan. Request serndhutte pogudhu, sila fail aagudhu.'),
        },
        gain: {
          shop: words('When a crowd comes, nobody waits for more ropes to be tied, and Raju always knows how much can come.', 'Kootam vandha, innum kayiru kattura varaikum yaarum wait panna vendam. Maximum evlo varum nu Raju-kum theriyum.'),
          computer: words('When many requests come, none waits for more connections to open, and the database always knows how much can come.', 'Neraya request vandha, innum connection open aagura varaikum edhuvum wait panna vendam. Maximum evlo varum nu munnadiye theriyum.'),
        },
        cost: {
          shop: words('In quiet hours the ropes hang still and take hooks. And if you choose too few, nobody adds one.', 'Kootam illadha nerathula kayiru summa thonguthu, hook-aiyum pudichukudhu. Kammiya vechuta, thaanave koodadhu.'),
          computer: words('In quiet hours the connections do nothing and take memory. And if you choose too few, none is added.', 'Request illadha nerathula connection summa iruku, memory-aiyum edukudhu. Kammiya vechuta, thaanave koodadhu.'),
        },
        when: {
          shop: words('People come all day, or a crowd can come at any moment.', 'Naal muzhukka per varuvanga, illana eppo venalum kootam varalam na.'),
          computer: words('The app is used all day, or many requests can come at any moment.', 'App-a naal muzhukka use pannuvanga, illana eppo venalum neraya request varalam na.'),
        },
        real: {
          shop: words('The rides in an amusement park. The boat has twenty seats, on a quiet day and on a full day.', 'Theme park la irukura ride. Kootam irundhaalum illanaalum, andha boat la irubadhu seat thaan.'),
          computer: words('A payment app that people use from morning to night. Its pools have the same size all day.', 'Kaalaila irundhu rathiri varaikum use pannura payment app. Naal muzhukka pool size ore maari thaan.'),
        },
      },
      {
        id: 'grow', name: 'More when needed', tech: 'Dynamic pool (minimum and maximum)',
        good: {
          sim: { ropes: [[2]], grow: [1, 3, 4], rate: [[0, 0.2], [6, 0.3], [26, 1.15], [36, 1.15], [44, 0.15], [64, 0.2]], every: 64, show: 'grow' },
          shop: words(
            'In the quiet morning only one rope hangs there. Slowly more people come. When somebody has to wait, Raju lets down a second rope, and then a third, but never more than three. In the evening it is quiet again, and Raju pulls two ropes up. Their hooks are free for others.',
            'Kaalaila kootam illa, oru kayiru mattum thonguthu. Mella mella innum per varanga. Yaaravadhu wait panna vendi vandha, Raju rendavadhu kayira viduranga, apram moonavadhu, adhuku mela kedaiyadhu. Saayangalam thirumba kootam kammi, Raju rendu kayira mela izhuthuduranga. Andha hook ippo vera yaarukavadhu use aagum.'),
          computer: words(
            'In the quiet morning only one connection is open. Slowly more requests come. When one has to wait, the pool opens a second connection, and then a third, but never more than three. In the evening it is quiet again, and the pool closes two of them. Their places are free for others.',
            'Kaalaila request kammi, oru connection mattum open. Mella mella innum request varudhu. Edhavadhu wait panna vendi vandha, pool rendavadhu connection open pannudhu, apram moonavadhu, adhuku mela kedaiyadhu. Saayangalam thirumba request kammi, pool rendu connection-a close pannidudhu. Andha edam ippo vera yaarukavadhu use aagum.'),
        },
        bad: {
          sim: { ropes: [[2]], grow: [1, 3, 4], groups: [{ at: 4, n: 7, over: 1.2 }], every: 27, happens: [[10.4, 'horn']], van: 'bus', show: 'grow' },
          shop: words(
            'It is quiet, and only one rope hangs there. Then a bus stops, and all its passengers want bangles at the same moment. More ropes come, but each one must first be tied. The bus does not wait that long, so some people leave with nothing. Later it is quiet, the ropes go up again, and with the next bus it is the same.',
            'Kootam illa, oru kayiru mattum thonguthu. Apo oru bus nikkudhu, adhula vandha ellarukum ore nerathula valayal venum. Innum kayiru varudhu, aana ovvonnaiyum mudhalla kattanum. Bus avlo neram nikkadhu, so sila per verum kaiyoda poranga. Apram kootam illa, kayiru thirumba mela poidudhu, adutha bus vandha marubadi idhe kadhai.'),
          computer: words(
            'It is quiet, and only one connection is open. Then a message goes to all phones, and many people open the app at the same moment. More connections come, but each one needs its time to open. Some requests have waited too long by then, and fail. Later it is quiet, the connections close again, and with the next message it is the same.',
            'Request kammi, oru connection mattum open. Apo ella phone-kum oru message pogudhu, neraya per ore nerathula app-a open pannuranga. Innum connection varudhu, aana ovvonnum open aaga neram edukudhu. Adhukulla sila request romba neram wait panni fail aagudhu. Apram thirumba kammi, connection close aagidudhu, adutha message vandha marubadi idhe kadhai.'),
        },
        gain: {
          shop: words('In quiet hours the hooks are free for others, and the number follows the crowd by itself.', 'Kootam illadha nerathula hook mathavangaluku free. Kootathuku yetha maari kayiru thaanave kooda kuraiya aagum.'),
          computer: words('In quiet hours the database has fewer open connections, and the number follows the work by itself.', 'Request illadha nerathula database la open connection kammi. Velaiku yetha maari adhu thaanave kooda kuraiya aagum.'),
        },
        cost: {
          shop: words('When a crowd comes suddenly, the first people wait until new ropes are tied.', 'Dideer-nu kootam vandha, pudhu kayiru kattura varaikum mudhalla vandhavanga wait pannanum.'),
          computer: words('When many requests come suddenly, the first ones wait until new connections are open.', 'Dideer-nu neraya request vandha, pudhu connection open aagura varaikum mudhal request ellam wait pannanum.'),
        },
        when: {
          shop: words('The crowd grows slowly, and many shops share the hooks.', 'Kootam mella mella thaan koodum, neraya kadai andha hook-a pangu podudhu na.'),
          computer: words('The work grows slowly, and many apps share one database.', 'Vela mella mella thaan koodum, neraya app ore database-a pangu podudhu na.'),
        },
        real: {
          shop: words('Chairs in a wedding hall. Some are out, and when more guests come, more chairs are brought from the store room.', 'Kalyana mandapam chair. Konjam veliya iruku, innum per vandha store room la irundhu innum chair kondu varuvanga.'),
          computer: words('The leave and salary app of an office. It is busy in the day, and nearly nobody opens it at night.', 'Oru office oda leave, sambalam app. Pagal la busy, rathiri kitta thatta yaarum open panna maatanga.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
