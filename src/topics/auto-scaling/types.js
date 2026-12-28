// Every type of auto scaling, taught with a good day and a bad day.
// `name` and `tech` are always English. Code for each type lives in notes.js, not here. Every explanation has a `shop` and a
// `computer` version, each in `en` and `ta`, and the page shows the one that matches the picture.
const words = (en, ta) => ({ en, ta })

export const typesIntro = {
  title: 'Many ways to grow by itself',
  text: words(
    'Crowds are different. One grows slowly, one comes at the same time every day, and one comes when nobody thinks of it. So there is more than one rule for when to grow. There is also more than one thing that can grow. Pick one, and see its good day and its bad day.',
    'Ella kootamum onnu illa. Onnu mella valarum, onnu dhinamum adhe nerathuku varum, onnu yaarum yosikaadha nerathula varum. So eppo valaranum nu solla neraya rule iruku. Edhu valaranum nu paathaalum onnuku mela iruku. Onna select panni, adhoda nalla naal, ketta naal rendaiyum paaru.'),
}

export const typeGroups = [
  {
    title: 'When does it grow?',
    types: [
      {
        id: 'target', name: 'Keep the line the same', tech: 'Target tracking',
        good: {
          sim: { tables: 1, rate: [[0, 0.3], [6, 0.3], [26, 1.15], [32, 1.15], [50, 0.25], [60, 0.3]], rule: { kind: 'line', per: 2, timer: 3 }, loop: 60, show: ['rule', 'timer'] },
          shop: words(
            'Rani wants about two people in line for each artist, not more. The crowd grows slowly, and one artist after another comes. Later the crowd gets smaller, and one after another goes home. The line stays short all evening.',
            'Ovvoru artist-kum line la rendu per thaan irukanum nu Rani nenaikuranga, adhuku mela vendam. Kootam mella yerudhu, oruthar pinnadi oruthar artists varanga. Apram kootam koraiyudhu, oruthar pinnadi oruthar veetuku poranga. Saayangalam muzhukka line chinnadhave iruku.'),
          computer: words(
            'The team wants about two waiting requests for each server, not more. The crowd grows slowly, and one server after another starts. Later the crowd gets smaller, and one after another stops. The line stays short all evening.',
            'Ovvoru server-kum rendu request thaan wait pannanum nu team nenaikuranga, adhuku mela vendam. Kootam mella yerudhu, onnu pinnadi onna server start aagudhu. Apram kootam koraiyudhu, onnu pinnadi onna nikkudhu. Saayangalam muzhukka line chinnadhave iruku.'),
        },
        bad: {
          sim: { tables: 1, rate: [[0, 0.3], [5, 0], [15, 0], [16, 0.8], [40, 0.8]], groups: [{ at: 5, n: 13, over: 1.8, hurry: [4, 7, 9, 11] }], patience: 22, ride: 6.5, rule: { kind: 'line', per: 2, timer: 6, down: false }, loop: 34, cut: true, show: ['rule'], from: 'bus' },
          shop: words(
            'Today a full bus stops at the door, and the line is long at once. Rani looks only at the line, so she did not see it coming. She phones now, but the artists need time to come. Some people leave.',
            'Inniku oru full bus vaasal laye nikkudhu, udane line neelama aagudhu. Rani line-a mattum thaan paapanga, so idhu varum nu avangaluku munnadiye theriyala. Ippo thaan phone pannuranga, aana artists vara neram aagum. Sila per kelambidranga.'),
          computer: words(
            'Today many requests come in the same second, and the line is long at once. The rule looks only at the line, so it did not see them coming. It acts now, but new servers need time to start. Some requests fail.',
            'Inniku ore second la neraya request varudhu, udane line neelama aagudhu. Rule line-a mattum thaan paakum, so idhu varum nu adhuku munnadiye theriyala. Ippo thaan velaiya aarambikudhu, aana pudhu server start aaga neram aagum. Sila request fail aagudhu.'),
        },
        gain: {
          shop: words('Rani chooses only one number. How many artists that needs, she sees in the line.', 'Rani ore oru number mattum choose panna podhum. Adhuku ethana artist venum nu line-a paathaale theriyum.'),
          computer: words('You choose one number, such as how busy a server should be. The tool finds out how many servers that needs.', 'Nee ore oru number choose panna podhum, oru server evlo busy-a irukanum nu maari. Adhuku ethana server venum nu tool-e kandupidikum.'),
        },
        cost: {
          shop: words('It acts only after the line has grown. For a sudden crowd it is late.', 'Line valandha apram thaan idhu velai seiyum. Thideer kootam vandha late thaan.'),
          computer: words('It acts only after the number has changed. For a sudden crowd it is late.', 'Andha number maarina apram thaan idhu velai seiyum. Thideer kootam vandha late thaan.'),
        },
        when: {
          shop: words('The crowd grows and shrinks slowly, and you do not know when. This is a good first rule.', 'Kootam mella yeri mella irangum, aana eppo nu theriyadhu na. Mudhal rule-a idhu nalladhu.'),
          computer: words('The number of users changes slowly, and you do not know when. This is a good first rule.', 'Users ennikkai mella maarum, aana eppo nu theriyadhu na. Mudhal rule-a idhu nalladhu.'),
        },
        real: {
          shop: words('A supermarket opens one more billing counter when the lines get long.', 'Supermarket la line neelama aana, innoru billing counter thorapanga.'),
          computer: words('A news website on election day. More and more people read it as the day goes on.', 'Election naal la oru news website. Neram aaga aaga innum neraya per padipanga.'),
        },
      },
      {
        id: 'steps', name: 'A longer line, more at once', tech: 'Step scaling',
        good: {
          sim: { tables: 1, rate: 0, groups: [{ at: 1, n: 6, over: 1 }, { at: 17, n: 13, over: 1.5 }], patience: 20, rule: { kind: 'list', down: false }, loop: 38, cut: true, show: ['list'] },
          shop: words(
            'Rani has a list on the wall. More than 3 people in line: call one artist. More than 8 in line: call three at once. First a few people come, and one artist is called. Then a big group comes, and she calls three together. Nobody waits very long.',
            'Rani sevuthula oru list vechirukanga. Line la 3 perukku mela na oru artist-a koopidu. 8 perukku mela na moonu pera onna koopidu. Mudhalla konjam per varanga, oru artist-a koopiduranga. Apram oru periya group varudhu, moonu pera onna koopiduranga. Yaarum romba neram wait pannala.'),
          computer: words(
            'The team writes a list. More than 3 requests in line: start one server. More than 8 in line: start three at once. First a few requests come, and one server starts. Then a big group comes, and three start together. Nothing waits very long.',
            'Team oru list ezhudhuranga. Line la 3 request-ku mela na oru server-a start pannu. 8-ku mela na moonu server-a onna start pannu. Mudhalla konjam request varudhu, oru server start aagudhu. Apram periya kootam varudhu, moonum onna start aagudhu. Edhuvum romba neram wait pannala.'),
        },
        bad: {
          sim: { tables: 2, rate: 0, walk: 0.5, groups: [{ at: 1.5, n: 14, over: 1.2, kind: 'kid', need: 0.35 }], patience: 20, ride: 6.5, rule: { kind: 'list', down: false }, loop: 26, cut: true, money: 'idle', show: ['list'] },
          shop: words(
            'The list is from last year. Today a class of children comes, and they all want one tiny flower. That is quick work. But more than 8 are in line, so the list says three more artists. When they arrive, the line is already gone. They have nothing to do, and Rani must pay them.',
            'Andha list pona varusham ezhudhinadhu. Inniku oru class pasanga varanga, ellarukum oru kutti poo podhum. Adhu seekiram mudiyura velai. Aana line la 8 perukku mela irukanga, so list innum moonu artist-a koopida solludhu. Avanga vandha nerathula line-e illa. Avangaluku velai illa, aanalum Rani kaasu kudukanum.'),
          computer: words(
            'The list is from last year. Today many requests come together, but each one is tiny and quick. More than 8 are in line, so the list says three more servers. When they are ready, the line is already gone. They have nothing to do, and the team must pay for them.',
            'Andha list pona varusham ezhudhinadhu. Inniku neraya request onna varudhu, aana ovvonnum kutti velai, seekiram mudinjudum. Line la 8-ku mela iruku, so list innum moonu server start panna solludhu. Adhu ready aana nerathula line-e illa. Adhuku velai illa, aanalum team kaasu kattanum.'),
        },
        gain: {
          shop: words('Rani decides how much to do for a small crowd, and how much for a big one.', 'Chinna kootathuku evlo, periya kootathuku evlo nu Rani-ye mudivu pannalam.'),
          computer: words('You decide how much to do for a small crowd, and how much for a big one.', 'Chinna kootathuku evlo, periya kootathuku evlo nu neeye mudivu pannalam.'),
        },
        cost: {
          shop: words('The numbers on the list must be right. When the work changes, somebody must write a new list.', 'List la irukura number sariya irukanum. Velai maarina, yaaraavadhu pudhu list ezhudhanum.'),
          computer: words('The numbers must be right. When the app changes, somebody must test them again.', 'Number ellam sariya irukanum. App maarina, yaaraavadhu adha marubadiyum test pannanum.'),
        },
        when: {
          shop: words('You know your crowd well, and one number is not enough for you.', 'Un kootam pathi unaku nalla theriyum, ore oru number podhala na.'),
          computer: words('You have tested your app well, and one target number is not enough for you.', 'Un app-a nalla test pannita, ore oru target number podhala na.'),
        },
        real: {
          shop: words('A bus stand on a festival day. For a small crowd one more bus comes, for a very big one five.', 'Thiruvizha naal la bus stand. Chinna kootam na innoru bus, romba periya kootam na anju bus.'),
          computer: words('A shopping app in a big sale. A small rush gets one more server, a very big rush gets many.', 'Periya sale nerathula oru shopping app. Chinna rush na innoru server, romba periya rush na neraya server.'),
        },
      },
      {
        id: 'clock', name: 'By the clock', tech: 'Scheduled scaling',
        good: {
          sim: { tables: 1, rate: [[0, 0], [17, 0], [17, 1.3], [29, 1.3], [33, 0], [60, 0]], groups: [{ at: 14, n: 10, over: 2.5 }], plan: [{ at: 5, call: 3 }, { at: 38, home: 3 }], loop: 48, cut: true, show: ['clock'], from: 'film', tag: 'Live class', hours: [[0, 460], [5, 470], [14, 480], [38, 540], [48, 555]], says: 'Plan: 7:50, 9:00' },
          shop: words(
            'Every evening at 8 a film ends next door. So at 7:50 three more artists come, before anybody stands in line. At 8 the crowd comes, and all four tables are ready. At 9 the three go home.',
            'Dhinamum rathiri 8 maniku pakkathu theatre la padam mudiyum. So 7:50 ke innum moonu artist varanga, appo line la yaarume illa. 8 maniku kootam varudhu, naalu table-um ready. 9 maniku andha moonu perum veetuku poranga.'),
          computer: words(
            'Every evening at 8 a live class starts in a learning app. So at 7:50 three more servers start, before any crowd is there. At 8 the crowd comes, and all four servers are ready. At 9 the three stop.',
            'Oru learning app la dhinamum rathiri 8 maniku live class aarambikum. So 7:50 ke innum moonu server start aagudhu, appo kootame illa. 8 maniku kootam varudhu, naalu server-um ready. 9 maniku andha moonum nikkudhu.'),
        },
        bad: {
          sim: { tables: 1, rate: 0, groups: [{ at: 2.5, n: 11, over: 2.5 }], patience: 8, plan: [{ at: 24, call: 3 }], loop: 40, cut: true, money: 'idle', show: ['clock'], from: 'film', tag: 'Live class', hours: [[0, 415], [2.5, 420], [24, 470], [40, 505]], says: 'Plan: 7:50, 9:00' },
          shop: words(
            'Today the film ends early, at 7. The crowd comes, but only one artist is there, and some people leave. At 7:50 the three artists come as always. Now the street is empty, and Rani must pay them for nothing.',
            'Inniku padam seekirame, 7 maniku mudinjuduchu. Kootam varudhu, aana ore oru artist thaan irukanga, sila per kelambidranga. 7:50 ku andha moonu artist eppavum pola varanga. Ippo theru kaali, summa ukkaandhu irukuradhuku Rani kaasu kudukanum.'),
          computer: words(
            'Today the class starts early, at 7. The crowd comes, but only one server is running, and some requests fail. At 7:50 the three servers start as always. Now the crowd is gone, and the team must pay for nothing.',
            'Inniku class seekirame, 7 maniku aarambichuduchu. Kootam varudhu, aana ore oru server thaan odudhu, sila request fail aagudhu. 7:50 ku andha moonu server eppavum pola start aagudhu. Ippo kootam illa, summa irukura server-ku team kaasu kattanum.'),
        },
        gain: {
          shop: words('The artists are ready before the crowd comes. Nobody has to wait for them.', 'Kootam varradhuku munnadiye artists ready. Avangalukaaga yaarum wait panna vendam.'),
          computer: words('The servers are ready before the crowd comes. The time to start does not hurt anybody.', 'Kootam varradhuku munnadiye server ready. Start aaga edukura neram yaaraiyum baadhikaadhu.'),
        },
        cost: {
          shop: words('The clock does not see the street. A crowd at another time finds only one artist.', 'Clock-ku theru theriyadhu. Vera nerathula kootam vandha, oru artist thaan irupanga.'),
          computer: words('The clock does not see the users. So people often use it together with a rule that looks at the line.', 'Clock-ku users theriyadhu. So adhu kooda, line-a paakura innoru rule-um serthu use pannuvanga.'),
        },
        when: {
          shop: words('You know the day and the time of the crowd.', 'Kootam endha naal, endha neram varum nu theriyum na.'),
          computer: words('You know the day and the time of the crowd, such as a class or a sale.', 'Kootam endha naal, endha neram varum nu theriyum na. Oru class, illana oru sale maari.'),
        },
        real: {
          shop: words('City buses. More of them run in the morning and in the evening, when people go to school and work.', 'City bus. Ellarum school-ku, velai-ku pora kaalai, saayangala nerathula innum neraya bus odum.'),
          computer: words('Ticket booking that opens at the same time every morning.', 'Dhinamum kaalaila adhe nerathuku open aagura ticket booking.'),
        },
      },
      {
        id: 'predict', name: 'Look at the last weeks', tech: 'Predictive scaling',
        good: {
          sim: { tables: 1, rate: [[0, 0.1], [6, 0], [14, 0], [14, 1.25], [40, 1.25]], groups: [{ at: 13, n: 9, over: 2 }], plan: [{ at: 4, call: 3 }], loop: 36, cut: true, show: ['book'], hours: [[0, 390], [4, 402], [13, 420], [36, 465]] },
          shop: words(
            'Rani writes in a book how many people come in each hour. The last Fridays were all the same: quiet at 5, full at 7. Today is Friday again. So the artists come a little before 7, and they are ready when the crowd comes.',
            'Ovvoru mani nerathulayum ethana per varanga nu Rani oru book la ezhudhuranga. Pona Friday ellam ore maari: 5 maniku amaidhi, 7 maniku full. Inniku marubadiyum Friday. So 7 maniku konjam munnadiye artists varanga, kootam varum bodhu avanga ready.'),
          computer: words(
            'A program keeps the numbers of the last weeks. In a school app the last Fridays were all the same: quiet at 5, full at 7. Today is Friday again. So the servers start a little before 7, and they are ready when the crowd comes.',
            'Oru program pona sila vaarathoda number ellam vechiruku. Oru school app la pona Friday ellam ore maari: 5 maniku amaidhi, 7 maniku full. Inniku marubadiyum Friday. So 7 maniku konjam munnadiye server start aagudhu, kootam varum bodhu adhu ready.'),
        },
        bad: {
          sim: { tables: 1, rate: 0.08, first: 0.9, plan: [{ at: 4, call: 3 }], loop: 36, cut: true, rain: true, tag: 'School closed', money: 'idle', show: ['book'], hours: [[0, 390], [4, 402], [13, 420], [36, 465]] },
          shop: words(
            'The book says: full at 7. So the artists come. But today it rains hard, and nearly everybody stays at home. The book knows nothing about rain. Most artists have nothing to do, and Rani must pay them.',
            'Book la 7 maniku full nu iruku. So artists varanga. Aana inniku semma mazhai, kitta thatta ellarum veetla irukanga. Mazhai pathi book-ku edhuvum theriyadhu. Mukkavaasi artist-ku velai illa, aanalum Rani kaasu kudukanum.'),
          computer: words(
            'The old numbers say: full at 7. So the servers start. But today it rains hard, school is closed, and nearly nobody opens the app. The old numbers know nothing about rain. Most servers have nothing to do, and the team must pay for them.',
            'Pazhaya number 7 maniku full nu solludhu. So server ellam start aagudhu. Aana inniku semma mazhai, school leave, app-a kitta thatta yaarum open pannala. Mazhai pathi pazhaya number-ku edhuvum theriyadhu. Mukkavaasi server-ku velai illa, aanalum team kaasu kattanum.'),
        },
        gain: {
          shop: words('The artists are ready early, and nobody has to write a plan. The book shows when the crowd comes.', 'Artists munnadiye ready, yaarum plan poda vendam. Kootam eppo varum nu book-e kaatum.'),
          computer: words('The servers are ready early, and nobody has to write a time plan. The old numbers show when the crowd comes.', 'Server munnadiye ready, yaarum time plan poda vendam. Kootam eppo varum nu pazhaya number-e kaatum.'),
        },
        cost: {
          shop: words('It is only a guess. Something new is not in the book, so you still need a rule that looks at the line.', 'Idhu oru guess thaan. Pudhusa edhavadhu nadandha adhu book la irukadhu, so line-a paakura rule-um venum.'),
          computer: words('It needs numbers from the past, best from two weeks or more. It is only a guess, so you still need a rule that looks at now.', 'Pazhaya number venum, rendu vaaram illana adhuku mela irundha nalladhu. Idhu oru guess thaan, so ippo enna nadakudhu nu paakura rule-um venum.'),
        },
        when: {
          shop: words('Your days and weeks look nearly the same, and the artists need long to come.', 'Un naal, vaaram ellam kitta thatta ore maari iruku, artists vara neramum aagum na.'),
          computer: words('Your days and weeks look nearly the same, and your servers need long to start.', 'Un naal, vaaram ellam kitta thatta ore maari iruku, server start aaga neramum aagum na.'),
        },
        real: {
          shop: words('A biryani shop cooks more on Sunday, because the last Sundays were always full.', 'Biryani kadai la Sunday innum neraya samaipanga, yen na pona Sunday ellam full-a irundhuchu.'),
          computer: words('A food app. It gets busy for lunch and for dinner nearly every day.', 'Oru food app. Kitta thatta dhinamum madhiyaanam, rathiri saapadu nerathula adhu busy aagum.'),
        },
      },
      {
        id: 'zero', name: 'Open only when somebody comes', tech: 'Event-driven, scale to zero',
        good: {
          sim: { slots: 1, tables: 0, rate: 0, groups: [{ at: 8, n: 5, over: 1.2 }], patience: 99, rule: { kind: 'bell', min: 0, timer: 3 }, loop: 44, show: ['bell', 'timer'], far: true },
          shop: words(
            'Rani has a second shop in a village. For hours nobody comes, so no artist sits there, and she pays nobody. Then five friends come and press the bell, and it rings on Rani’s phone. She sends one artist by scooter, who draws on all five hands and goes home. The friends had time to wait.',
            'Rani-ku oru gramathula innoru kadai iruku. Pala mani neram yaarum varala, so anga endha artist-um illa, yaarukum kaasu kuduka vendam. Apram anju friends vandhu bell-a amukuranga, adhu Rani phone la adikudhu. Avanga oru artist-a scooter la anuppuranga. Artist anju kaikum marudhani pottutu, veetuku poranga. Friends-ku wait panna neram irundhuchu.'),
          computer: words(
            'One small program makes reports. For hours nobody needs one, so no server runs for it, and that saves money. Only a tiny watcher is always awake and looks for new orders. Then five reports are ordered. The watcher starts one server, which makes all five and stops. Nobody was in a hurry.',
            'Oru chinna program report ready pannum. Pala mani neram yaarukum adhu thevai illa, so adhukaaga endha server-um odala, kaasu micham. Oru kutti watcher mattum eppavum muzhichutu, pudhu order varudha nu paakudhu. Apram anju report order varudhu. Watcher oru server-a start pannudhu, adhu anjaiyum mudichutu nikkudhu. Yaarukum avasaram illa.'),
        },
        bad: {
          sim: { slots: 1, tables: 0, rate: 0, groups: [1, 19, 37].map((at) => ({ at, n: 1 })), patience: [99, 4.5, 99], rule: { kind: 'bell', min: 0, timer: 3 }, loop: 55, show: ['bell', 'timer'], far: true },
          shop: words(
            'Today people come one by one, with a long break between them. In each break the artist goes home. So for every single person the bell rings on Rani’s phone, and she sends the artist again. Each one waits for the whole ride. Some people do not like that and leave.',
            'Inniku oruthar oruthara varanga, naduvula romba neram gap. Ovvoru gap laiyum artist veetuku poidranga. So ovvoruthar varum bodhum Rani phone la bell adikudhu, avanga marubadiyum artist-a anuppuranga. Artist vandhu sera varaikum ovvorutharum wait pannanum. Sila peruku adhu pidikala, kelambidranga.'),
          computer: words(
            'Today requests come one by one, with a long break between them. In each break the server stops. So for every single request the watcher must start a server again, and the request waits for that. This is called a cold start. Some users do not wait that long, and their requests fail.',
            'Inniku request onnu onna varudhu, naduvula romba neram gap. Ovvoru gap laiyum server ninnududhu. So ovvoru request-kum watcher marubadiyum oru server-a start pannanum, adhu varaikum request wait pannudhu. Idhuku peru cold start. Sila users avlo neram wait panna maatanga, avanga request fail aagudhu.'),
        },
        gain: {
          shop: words('When nobody comes, Rani pays no artist at all.', 'Yaarum varala na, Rani endha artist-kum kaasu kuduka vendam.'),
          computer: words('When there is no work, no server of this app costs money.', 'Velai illa na, indha app oda endha server-kum kaasu katta vendam.'),
        },
        cost: {
          shop: words('The first person after a break always waits until an artist is there.', 'Gap-ku apram varra mudhal aal, artist varra varaikum eppavum wait pannanum.'),
          computer: words('The first request after a break always waits for the start. Some tools can keep one server ready, but then you pay for it.', 'Gap-ku apram varra mudhal request, server start aagura varaikum eppavum wait pannum. Sila tool oru server-a ready-a vechukum, aana adhuku kaasu kattanum.'),
        },
        when: {
          shop: words('Hardly anybody comes, and those who come have time.', 'Yaaraavadhu varradhe romba kammi, varravangalukum neram iruku na.'),
          computer: words('The work comes rarely, and it can wait a little.', 'Velai eppavaavadhu thaan varum, adhu konjam wait pannalam na.'),
        },
        real: {
          shop: words('An electrician. He comes only when you call, and you pay only then.', 'Electrician. Nee koopita thaan varuvanga, appo mattum thaan kaasu.'),
          computer: words('A tool that makes your bill as a PDF, a few times each day.', 'Un bill-a PDF-a maathura oru tool. Oru naal-ku sila thadava thaan use aagum.'),
        },
      },
    ],
  },
  {
    title: 'What grows?',
    types: [
      {
        id: 'out', name: 'More tables', tech: 'Horizontal autoscaling',
        good: {
          sim: { slots: 4, tables: 2, rate: [[0, 0.72], [3, 0.72], [12, 1.3], [60, 1.3]], first: 0.95, seated: [1, 2], groups: [{ at: 0, n: 3, over: 0.6 }], rule: { kind: 'line', per: 2, down: false }, loop: 42, cut: true, show: ['rule'] },
          shop: words(
            'Two tables are open, and more people come. So two more artists come and put their tables beside the first two. The first two go on drawing all the time. Nobody has to stop, and the line stays short.',
            'Rendu table open-a iruku, innum neraya per varanga. So innum rendu artist vandhu, pakkathulaye table poduranga. Mudhal rendu perum nikkama marudhani pottutu irukanga. Yaarum velaiya nirutha vendam, line-um chinnadhave iruku.'),
          computer: words(
            'Two servers are running, and more requests come. So two more servers start beside the first two. The first two go on answering all the time. Nothing has to stop, and the line stays short.',
            'Rendu server odudhu, innum neraya request varudhu. So pakkathula innum rendu server start aagudhu. Mudhal rendum nikkama badhil anuppitu iruku. Edhuvum nikka vendam, line-um chinnadhave iruku.'),
        },
        bad: {
          sim: { slots: 2, tables: 1, rate: 0, groups: [{ at: 0.5, n: 1, kind: 'bride', need: 24 }], rule: { kind: 'busy', down: false }, loop: 32, cut: true, money: 'idle', show: ['busy'] },
          shop: words(
            'A bride wants a very big pattern. This time the rule looks at how busy the artists are. The only artist works without a break, so the rule calls one more. But a small table has a place for one artist. The new one has nothing to do, and the bride waits just as long.',
            'Oru kalyana ponnu-ku romba periya design venum. Indha thadava rule, artist evlo busy nu paakudhu. Irukura ore artist nikkama velai seiyuranga, so rule innoruthara koopidudhu. Aana chinna table la oru artist-ku thaan edam. Pudhusa vandhavangaluku velai illa, kalyana ponnu-kum adhe neram thaan aagudhu.'),
          computer: words(
            'One very big report is needed, and two servers cannot share it. This time the rule looks at how busy the servers are. The only server works without a break, so the rule starts one more. But this report must stay on one server. The new one has nothing to do, and the report takes just as long.',
            'Oru romba periya report venum, adha rendu server share panna mudiyadhu. Indha thadava rule, server evlo busy nu paakudhu. Irukura ore server nikkama velai seiyudhu, so rule innoru server-a start pannudhu. Aana indha report ore server la thaan irukanum. Pudhu server-ku velai illa, report-kum adhe neram thaan aagudhu.'),
        },
        gain: {
          shop: words('Nobody has to stop when a table is added. If one artist gets sick, the others go on.', 'Table serkum bodhu yaarum nikka vendam. Oru artist-ku udambu sari illa na-um, mathavanga velai seivanga.'),
          computer: words('Nothing has to stop when a server is added. If one server breaks, the others go on.', 'Server serkum bodhu edhuvum nikka vendam. Oru server odanjaalum, mathadhu odum.'),
        },
        cost: {
          shop: words('Every artist must be able to serve every person. One very big job does not get faster.', 'Ovvoru artist-kum, yaar vandhaalum marudhani poda theriyanum. Romba periya oru velai vegama mudiyadhu.'),
          computer: words('Every server must be able to answer every request. One very big job does not get faster.', 'Endha server-um endha request-kum badhil solla theriyanum. Romba periya oru velai vegama mudiyadhu.'),
        },
        when: {
          shop: words('Many people come, and each one needs only a small pattern.', 'Neraya per varanga, ovvoruthar-kum chinna design podhum na.'),
          computer: words('Many small requests come. This is the most common choice for websites.', 'Neraya chinna request varudhu na. Website-ku ellam mukkavaasi idha thaan choose pannuvanga.'),
        },
        real: {
          shop: words('A hospital calls one more doctor when the waiting room is full.', 'Hospital la waiting room full aana, innoru doctor-a koopiduvanga.'),
          computer: words('A cricket score app during the final.', 'Final match nerathula oru cricket score app.'),
        },
      },
      {
        id: 'up', name: 'A bigger table', tech: 'Vertical autoscaling',
        good: {
          sim: { slots: 1, tables: 1, rate: 0, groups: [{ at: 0.3, n: 3, over: 2, kind: 'bride', need: 10.5 }, { at: 14, n: 3, over: 9, kind: 'bride', need: 10.5 }], patience: 99, grow: { after: 1, takes: 4 }, loop: 35, cut: true, show: ['up'] },
          shop: words(
            'Today only brides come, and each wants a very big pattern. One artist works without a break, so Rani puts a bigger table there, with places for three. Now three artists draw on one bride at the same time. Each bride is ready much sooner.',
            'Inniku kalyana ponnunga mattum thaan varanga, ovvoruthar-kum romba periya design venum. Oru artist nikkama velai seiyuranga, so Rani anga periya table poduranga, adhula moonu perukku edam. Ippo ore ponnu-ku moonu artist ore nerathula poduranga. Ovvoru ponnum romba seekiram ready aagidranga.'),
          computer: words(
            'Today only very big reports are needed. One server with one core works without a break, so the rule makes it bigger, with three cores. A core is the part that does the work. This report can use all three cores of one server, so it is ready much sooner.',
            'Inniku romba periya report mattum thaan venum. Oru core irukura server nikkama velai seiyudhu, so rule adha perusu aakudhu, ippo moonu core. Velai seiyura part thaan core. Indha report oru server oda moonu core-aiyum onna use pannum, so romba seekiram ready aagidudhu.'),
        },
        bad: {
          sim: { slots: 1, tables: 1, rate: [[0, 0.32], [5, 0.32], [10, 0.75], [18, 0.75], [20, 0.4], [60, 0.4]], patience: 6.5, grow: { at: 9, takes: 8 }, loop: 40, cut: true, show: ['up'] },
          shop: words(
            'Rani has only this one table, and more people come. So she wants a bigger one. But she must close the table while she changes it. Nobody can sit down, the line grows, and some people leave.',
            'Rani kitta indha oru table thaan iruku, innum neraya per varanga. So periya table poda nenaikuranga. Aana maathura varaikum table-a moodanum. Yaarum ukkara mudiyala, line valarudhu, sila per kelambidranga.'),
          computer: words(
            'The team has only this one server, and more requests come. So the rule makes it bigger. But here the server must stop and start again for that. Nothing is answered, the line grows, and some requests fail.',
            'Team kitta indha oru server thaan iruku, innum neraya request varudhu. So rule adha perusu aakudhu. Aana inga adhukaaga server ninnu, marubadiyum start aaganum. Edhukum badhil varala, line valarudhu, sila request fail aagudhu.'),
        },
        gain: {
          shop: words('One big job gets faster, and there is still only one table to look after.', 'Oru periya velai vegama mudiyum, paathuka vendiya table-um ore onnu thaan.'),
          computer: words('One big job can get faster, and the app can stay on one server.', 'Oru periya velai vegama mudiyalam, app-um ore server laye irukalam.'),
        },
        cost: {
          shop: words('The table is closed while it changes, and three artists cost more than one. And no table can be bigger than the room.', 'Maathura varaikum table moodi irukum, moonu artist-ku oruthara vida adhiga kaasu. Room-a vida perusa oru table poda mudiyadhu.'),
          computer: words('Often the app must start again to change its size. Newer tools can sometimes do it while it runs. A bigger machine costs more, and it has a limit.', 'Size maatha neraya neram app marubadiyum start aaganum. Pudhu tool sila neram odum bodhe maathum. Periya machine-ku kaasu adhigam, adhukum oru limit iruku.'),
        },
        when: {
          shop: words('Each person needs a lot of work, and a short stop is fine.', 'Ovvoruthar-kum neraya velai iruku, konja neram moodinaalum paravailla na.'),
          computer: words('The app must stay on one machine, or nobody knows how big it should be.', 'App ore machine la thaan irukanum, illana adhu evlo perusa irukanum nu yaarukum theriyala na.'),
        },
        real: {
          shop: words('A train gets more coaches in the holidays. It is still one train.', 'Leave nerathula train-ku innum neraya coach serpanga. Aanalum adhu ore train thaan.'),
          computer: words('A database that gets more cores and memory when an online shopping app is busy.', 'Shopping app busy aana, innum core-um memory-um kidaikura oru database.'),
        },
      },
      {
        id: 'room', name: 'One more room', tech: 'Cluster (node) autoscaling',
        good: {
          sim: { slots: 6, tables: 3, rooms: 3, opening: 2.5, rate: [[0, 0.9], [6, 0.9], [9, 1.7], [18, 1.7], [22, 1.25], [30, 1.2], [34, 0.5], [54, 0.5]], rule: { kind: 'line', per: 2, min: 3, max: 4, timer: 4 }, loop: 56, cut: true, show: ['rule', 'timer'] },
          shop: words(
            'In this shop a room has places for three tables, and all three are open. More people come, so one more artist comes, but she finds no place. So Rani opens the next room, and the artist puts her table there. When the crowd is gone, Rani closes that room and pays no rent for it.',
            'Indha kadai la oru room la moonu table-ku thaan edam, moonum open-a iruku. Innum neraya per varanga, so innoru artist varanga, aana avangaluku edam illa. So Rani adutha room-a thorakuranga, artist anga table poduranga. Kootam pona apram Rani andha room-a mooduranga, adhuku vaadagai illa.'),
          computer: words(
            'Here the app runs in small copies, and one machine has space for three copies. More requests come, so one more copy is ordered, but there is no space for it. So the autoscaler starts another machine, and the copy runs there. When the crowd is gone, that machine is stopped and costs nothing.',
            'Inga app chinna chinna copy-a odudhu, oru machine la moonu copy-ku thaan edam. Innum neraya request varudhu, so innoru copy venum, aana adhuku edam illa. So autoscaler innoru machine-a start pannudhu, copy anga odudhu. Kootam pona apram andha machine nikkudhu, adhuku kaasu illa.'),
        },
        bad: {
          sim: { slots: 6, tables: 3, rooms: 3, opening: 8, rate: [[0, 0.8], [4, 0.8], [5, 1.7], [20, 1.6], [24, 1.1], [60, 1.1]], patience: 6.6, rule: { kind: 'line', per: 2, min: 3, max: 4, down: false }, loop: 40, cut: true, show: ['rule'] },
          shop: words(
            'A big crowd comes, and the next room is locked and dusty. One more artist is already here, but she must stand and wait until the room is clean. That takes longer than her way to the shop. The line grows, and some people leave.',
            'Periya kootam varudhu, adutha room pootti iruku, ore dhoosi. Innoru artist vandhutanga, aana room clean aagura varaikum avanga ninnutu irukanum. Avanga kadai-ku vandha nerathai vida idhuku innum neram aagudhu. Line valarudhu, sila per kelambidranga.'),
          computer: words(
            'A big crowd comes, and a new machine must start first. One more copy is already ordered, but it must wait until the machine is ready. That takes longer than the start of a copy. The line grows, and some requests fail.',
            'Periya kootam varudhu, aana mudhalla oru pudhu machine start aaganum. Innoru copy order panniyaachu, aana machine ready aagura varaikum adhu wait pannanum. Oru copy start aagura nerathai vida idhuku innum neram aagudhu. Line valarudhu, sila request fail aagudhu.'),
        },
        gain: {
          shop: words('A full room is not the end, because one more can be opened. And nobody pays rent for an empty room.', 'Room full aanaalum mudinjuduchu nu illa, innoru room thorakalam. Kaali room-ku yaarum vaadagai kuduka vendam.'),
          computer: words('A full machine is not the end, because one more can be started. And nobody pays for an empty machine.', 'Machine full aanaalum mudinjuduchu nu illa, innoru machine start pannalam. Kaali machine-ku yaarum kaasu katta vendam.'),
        },
        cost: {
          shop: words('You wait two times: for the room and for the artist. It needs a rule for the artists too.', 'Rendu thadava wait pannanum: room-kaaga, artist-kaaga. Artist-ku oru thani rule-um venum.'),
          computer: words('You wait two times: for the machine and for the copy. It needs a rule for the copies too.', 'Rendu thadava wait pannanum: machine-kaaga, copy-kaaga. Copy-ku oru thani rule-um venum.'),
        },
        when: {
          shop: words('Many artists work for you, and one room is often too small.', 'Neraya artist unaku velai seiyuranga, oru room adikadi podhala na.'),
          computer: words('Many small apps share your machines, and the machines are often full.', 'Neraya chinna app un machine-a share pannudhu, machine adikadi full aagudhu na.'),
        },
        real: {
          shop: words('A wedding hall opens its second dining hall when the first one is full.', 'Kalyana mandapam la mudhal saapadu hall full aana, rendavadhu hall-a thorapanga.'),
          computer: words('A company that runs many small apps on shared machines, as people do with Kubernetes.', 'Neraya chinna app-a share panna machine la ottura oru company, Kubernetes la pannura maari.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
