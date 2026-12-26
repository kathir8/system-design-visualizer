// The common kinds of caches, each with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
import { B, C, E, G, H, M, P, T } from './sim.js'
import { usual } from './content.js'

const words = (en, ta) => ({ en, ta })
const many = (n, list) => Array(n).fill(list).flat()

export const typesIntro = {
  title: 'How do people use a cache?',
  text: words(
    'Every cache keeps copies, but three things must be decided. Who gets something that is missing? Where does something new go first? And which copy goes when there is no place? Each answer has a strong side and a weak side, so there is more than one type.',
    'Ella cache-um copy vechukum, aana moonu vishayam mudivu pannanum. Illaadhadha yaaru kondu varuvanga? Pudhusa vandhadhu mudhalla enga pogum? Edam illana endha copy veliya pogum? Ovvoru badhilukum oru nalla pakkam, oru kashtamaana pakkam iruku, so onnuku mela type iruku.'),
}

export const typeGroups = [
  {
    title: 'A copy is missing: who gets it?',
    types: [
      {
        id: 'aside', name: 'The helper gets it', tech: 'Cache-aside',
        good: {
          sim: { every: 1.4, tray: 3, wants: usual, teachers: { first: 7, every: 16, papers: [T] }, show: 'walks' },
          shop: words('A helper looks at the tray first. If the paper is missing, the same helper walks and puts a copy there. When a teacher brings a new Timetable, a helper takes it to the office, and the old copy is thrown away at once. Nobody gets an old one.', 'Helper mudhalla tray-a paapanga. Paper illana, avangale nadandhu poi, oru copy-a anga vepanga. Teacher pudhu Timetable kondu vandha, helper adha office la kudupanga, udane pazhaya copy-a thooki poduvanga. Yaarukum pazhasu kidaikala.'),
          computer: words('The app looks in the cache first. If the answer is missing, the app asks the database and puts a copy there. When somebody saves a new Timetable, the app writes it to the database and deletes the old copy. Nobody gets an old one.', 'App mudhalla cache la paakum. Badhil illana, app-e database-a kettu, oru copy-a anga vekum. Yaaravadhu pudhu Timetable save panna, app adha database la ezhudhitu, pazhaya copy-a delete pannum. Yaarukum pazhasu varala.'),
        },
        bad: {
          sim: { every: 0.75, tray: 3, ttl: 6, wants: [T], show: 'walks' },
          shop: words('Everybody wants the Timetable. When the time of its copy is over, all three helpers see an empty place, and all three walk for the same paper. The line grows, only because one copy is gone.', 'Ellarukum Timetable thaan venum. Adhoda copy neram mudinja, moonu helpers-um edam kaali nu paapanga, moonu perum adhe paper-kaaga nadapanga. Ore oru copy ponadhala line perusa aagudhu.'),
          computer: words('Everybody wants the Timetable. When the time of its copy is over, three requests miss it, and all three ask the database for the same thing. With a thousand requests this can stop a database. It is called a cache stampede.', 'Ellarukum Timetable thaan venum. Adhoda copy neram mudinja, moonu request-ku adhu kidaikala, moonume adhe vishayatha database kitta kekudhu. Aayiram request na database-e ninnudalam. Idhuku peru cache stampede.'),
        },
        gain: {
          shop: words('It is simple, and only papers that somebody wants are on the tray. If the tray breaks, the helpers can still walk to the office.', 'Idhu simple, yaaravadhu ketta paper mattum thaan tray la irukum. Tray odanjaalum, helpers office ku nadandhu poga mudiyum.'),
          computer: words('It is simple, and only data that somebody wants is in the cache. If the cache stops, the app can still ask the database.', 'Idhu simple, yaaravadhu ketta data mattum thaan cache la irukum. Cache ninnaalum, app database-a kekka mudiyum.'),
        },
        cost: {
          shop: words('The first student always waits. And every helper must know the rules and remember to throw old copies away.', 'Mudhal student eppavum wait pannanum. Ovvoru helper-kum rule theriyanum, pazhaya copy-a thooki poda marakka koodaadhu.'),
          computer: words('The first request is always slow. And every part of the app must know the rules and remember to delete old copies.', 'Mudhal request eppavum medhuva thaan. App oda ovvoru part-kum rule theriyanum, pazhaya copy-a delete panna marakka koodaadhu.'),
        },
        when: {
          shop: words('Papers are read far more often than they change. This is the usual way, so start with it.', 'Paper maaruradha vida romba adhigama padikkapadumbodhu. Idhu thaan saadharana vazhi, so idhula irundhu aarambi.'),
          computer: words('Data is read far more often than it changes. This is the usual way, so start with it.', 'Data maaruradha vida romba adhigama padikkapadumbodhu. Idhu thaan saadharana vazhi, so idhula irundhu aarambi.'),
        },
        real: {
          shop: words('You look in your fridge first. Only if there is no milk, you go out and buy some.', 'Mudhalla un fridge la paapa. Paal illana mattum thaan veliya poi vaanguva.'),
          computer: words('A shopping app keeps the pages of popular products like this.', 'Oru shopping app famous-aana product page-a indha maari thaan vechukum.'),
        },
      },
      {
        id: 'read', name: 'The tray has a keeper', tech: 'Read-through',
        good: {
          sim: { every: 0.85, tray: 3, ttl: 7, wants: [T], keeper: true, show: 'walks' },
          shop: words('The tray has a keeper now, and the helpers only ask the keeper. Everybody wants the Timetable. When its time is over, only the keeper walks, one time for all who wait. The helpers stay in the shop.', 'Ippo tray-ku oru keeper irukanga, helpers avanga kitta mattum thaan kepanga. Ellarukum Timetable venum. Adhoda neram mudinja, keeper mattum thaan nadapanga, wait pannura ellarukum serthu ore thadava. Helpers kadai laye irupanga.'),
          computer: words('The app only asks the cache, and the cache itself gets what is missing. Everybody wants the Timetable. When its time is over, the cache asks the database one time for all who wait.', 'App cache kitta mattum thaan kekum, illaadhadha cache-e eduthutu varum. Ellarukum Timetable venum. Adhoda neram mudinja, wait pannura ellarukum serthu cache database-a ore thadava kekum.'),
        },
        bad: {
          sim: { every: 1.2, tray: 3, wants: usual, keeper: true, away: { at: 9 }, show: 'waiting' },
          shop: words('Today the keeper goes home early. The office is open and the helpers are free. But they may only ask the keeper, so nobody gets a paper any more. Everybody waits.', 'Innaiku keeper seekirame veetuku poitanga. Office thirandhu iruku, helpers-um free thaan. Aana avanga keeper kitta mattum thaan kekka mudiyum, so apram yaarukum paper kidaikala. Ellarum wait pannuranga.'),
          computer: words('Today the cache stops. The database is running and the app is running. But the app can only ask the cache, so nobody gets an answer any more. Every request waits.', 'Innaiku cache ninnuduchu. Database odudhu, app-um odudhu. Aana app cache kitta mattum thaan kekka mudiyum, so apram yaarukum badhil illa. Ella request-um wait pannudhu.'),
        },
        gain: {
          shop: words('The helpers have an easy job. And for one missing paper there is only one walk.', 'Helpers-ku velai easy. Oru paper illana, ore oru nadai thaan.'),
          computer: words('The app stays simple, because the cache does the work. Many caches of this kind also ask only once for one missing thing.', 'App simple-a irukum, yen na velaiya cache pannidum. Indha maari neraya cache, oru vishayam illana ore thadava mattum thaan kekum.'),
        },
        cost: {
          shop: words('Without the keeper nothing works. And the first student still waits.', 'Keeper illana edhuvum nadakaadhu. Mudhal student ippavum wait pannanum.'),
          computer: words('The app needs the cache all the time. The cache must also know how to read your database.', 'App-ku cache eppavum venum. Un database-a eppadi padikanum nu cache-kum theriyanum.'),
        },
        when: {
          shop: words('Many helpers need the same papers, and you want the rules in one place only.', 'Neraya helpers-ku adhe paper venum, rule ore edathula mattum irukanum na.'),
          computer: words('Many parts of an app read the same data, and you want the rules in one place only.', 'App oda neraya part adhe data-va padikudhu, rule ore edathula mattum irukanum na.'),
        },
        real: {
          shop: words('In a big medicine shop you ask one person. That person brings what is missing from the store room.', 'Periya medical shop la nee oruthar kitta kepa. Illaadhadha avanga store room la irundhu kondu varuvanga.'),
          computer: words('A video website works like this. The place near you gets a missing video from the main servers by itself.', 'Video website indha maari thaan. Un pakkathula irukura edam, illaadha video-va main server la irundhu thaanave eduthukum.'),
        },
      },
    ],
  },
  {
    title: 'Something is new: where does it go first?',
    types: [
      {
        id: 'around', name: 'Only to the office', tech: 'Write-around',
        good: {
          sim: { every: 1.5, tray: 2, write: 'around', wants: [T, M], teachers: { first: 4, every: 5, papers: [E, H, C, B, G] }, show: 'walks' },
          shop: words('Teachers bring many new papers that nobody wants today. A helper takes each one only to the office. So the tray keeps its two places for the Timetable and Maths.', 'Teachers neraya pudhu paper kondu varanga, aana innaiku adha yaarum kekala. Helper ovvondraiyum office ku mattum kondu poranga. So tray oda rendu edamum Timetable-kum Maths-kum thaan.'),
          computer: words('Many new things are saved that nobody reads today. The app writes them only to the database. So the cache keeps its two places for the Timetable and Maths.', 'Neraya pudhu vishayam save aagudhu, aana innaiku adha yaarum padikala. App adha database la mattum ezhudhudhu. So cache oda rendu edamum Timetable-kum Maths-kum thaan.'),
        },
        bad: {
          sim: { every: 1.3, tray: 3, write: 'around', ttl: 16, wants: [T, M, T], teachers: { first: 7, every: 12, fresh: 3, papers: [T] }, show: 'old' },
          shop: words('A teacher brings a new Timetable, and it goes only to the office. The tray still has the old one. So students get an old paper, until the time of that copy is over.', 'Teacher pudhu Timetable kondu varanga, adhu office ku mattum thaan pogudhu. Tray la innum pazhasu thaan. So andha copy oda neram mudiyura varaikum, students-ku pazhaya paper kidaikudhu.'),
          computer: words('Somebody saves a new Timetable, and it goes only to the database. The cache still has the old one. So users get an old answer, until the time of that copy is over.', 'Yaaro pudhu Timetable save pannuranga, adhu database ku mattum thaan pogudhu. Cache la innum pazhasu thaan. So andha copy oda neram mudiyura varaikum, users-ku pazhaya badhil varudhu.'),
        },
        gain: {
          shop: words('The tray is only for papers that students really want.', 'Students nejamaave kekura paper-ku mattum thaan tray.'),
          computer: words('The cache is only for data that somebody really reads.', 'Yaaravadhu nejamaave padikura data-ku mattum thaan cache.'),
        },
        cost: {
          shop: words('The first student who wants the new paper waits for a walk. And if an old copy is on the tray, it stays there for a while.', 'Pudhu paper-a kekura mudhal student oru nadaikku wait pannanum. Tray la pazhaya copy irundha, adhu konja neram angaye irukum.'),
          computer: words('The first request for the new data is slow. And if an old copy is in the cache, it stays there for a while.', 'Pudhu data-va kekura mudhal request medhuva irukum. Cache la pazhaya copy irundha, adhu konja neram angaye irukum.'),
        },
        when: {
          shop: words('Many papers come in, and most of them are not wanted soon.', 'Neraya paper varudhu, aana mukkalvaasi seekiram yaarum kekka maatanga na.'),
          computer: words('A lot is written, and most of it is not read soon.', 'Neraya ezhudhapadudhu, aana mukkalvaasi seekiram yaarum padikka maatanga na.'),
        },
        real: {
          shop: words('Old bills go straight into the cupboard. They never lie on the table.', 'Pazhaya bill ellam nera cupboard ku pogum. Table mela vekkave maatanga.'),
          computer: words('An app writes down everything that happens in a log. Almost nobody reads it, so it does not go into the cache.', 'Nadakura ellathaiyum app oru log la ezhudhum. Adha kitta thatta yaarum padikka maatanga, so adhu cache ku pogaadhu.'),
        },
      },
      {
        id: 'through', name: 'To both places', tech: 'Write-through',
        good: {
          sim: { every: 1.4, tray: 3, write: 'through', wants: usual, teachers: { first: 7, every: 10, papers: [T] }, show: 'old' },
          shop: words('A teacher brings a new Timetable. A helper takes it to the office, and at the same time a copy goes on the tray. Then the teacher goes. The next student gets the new one from the tray, without a walk.', 'Teacher pudhu Timetable kondu varanga. Helper adha office la kudukuranga, adhe nerathula oru copy tray kum pogudhu. Apram thaan teacher poranga. Aduththa student-ku pudhusu tray la irundhe kidaikudhu, nadai vendam.'),
          computer: words('Somebody saves a new Timetable. It is written to the database, and also to the cache. Only then the app says “saved”. The next request gets the new one from the cache, without the database.', 'Yaaro pudhu Timetable save pannuranga. Adhu database layum ezhudhapadudhu, cache layum ezhudhapadudhu. Apram thaan app “saved” nu sollum. Aduththa request-ku pudhusu cache la irundhe varudhu, database vendam.'),
        },
        bad: {
          sim: { every: 1.6, tray: 3, write: 'through', wants: [T, M], teachers: { first: 4, every: 2.6, papers: [E, H, C, B, G] }, show: 'walks' },
          shop: words('Many teachers bring papers that no student wants today. Each one gets a place on the tray, and pushes the Timetable or Maths out. So the helpers walk for teachers, and then again for students.', 'Neraya teachers innaiku endha student-um kekkaadha paper-a kondu varanga. Ovvondrukum tray la oru edam, Timetable illana Maths veliya pogudhu. So helpers teachers-kaaga nadakuranga, apram students-kaaga marubadiyum nadakuranga.'),
          computer: words('Many new things are saved that nobody reads today. Each one gets a place in the cache, and pushes the Timetable or Maths out. So the database works for every write, and then again for the reads.', 'Innaiku yaarum padikkaadha neraya pudhu vishayam save aagudhu. Ovvondrukum cache la oru edam, Timetable illana Maths veliya pogudhu. So database ovvoru write-kum velai seiyudhu, apram read-kum marubadiyum velai seiyudhu.'),
        },
        gain: {
          shop: words('A copy on the tray is as new as the one in the office. And no paper can get lost.', 'Tray la irukura copy, office la irukuradhu maariye pudhusu. Endha paper-um tholaiyaadhu.'),
          computer: words('A copy in the cache is as new as the database. And no saved change can get lost with the cache.', 'Cache la irukura copy, database maariye pudhusu. Cache ninnaalum, save aana maatram edhuvum pogaadhu.'),
        },
        cost: {
          shop: words('The teacher waits until both are done. And the tray fills up with papers that nobody may want.', 'Rendum mudiyura varaikum teacher wait pannanum. Yaarum kekkaadha paper-aala kooda tray neranjudum.'),
          computer: words('Each save takes longer, because two places are written. And the cache fills up with things that nobody may read.', 'Rendu edathula ezhudhanum, so ovvoru save-kum neram jaasthi. Yaarum padikkaadha vishayathaala kooda cache neranjudum.'),
        },
        when: {
          shop: words('A new paper is wanted soon after it comes, and an old one would be a problem.', 'Pudhu paper vandha udane kepanga, pazhasu kudutha prachana aagum na.'),
          computer: words('New data is read soon after it is saved, and an old answer would be a problem.', 'Pudhu data save aana udane padipanga, pazhaya badhil vandha prachana aagum na.'),
        },
        real: {
          shop: words('A shop owner changes a price in the price book, and on the board at the door, both at once.', 'Kadai owner vilaiya maathumbodhu, price book layum, vaasal board layum, rendulayum onna maathuvanga.'),
          computer: words('When you change your name in an app, you want to see the new name right away.', 'App la un per-a maathina, pudhu per udane theriyanum nu ninaipa.'),
        },
      },
      {
        id: 'behind', name: 'Tray now, office later', tech: 'Write-behind',
        good: {
          sim: { every: 1.7, tray: 3, write: 'behind', wants: [T, T, M], teachers: { first: 4, every: 2, papers: [T, T, M] }, show: 'walks' },
          shop: words('Teachers change the Timetable and Maths again and again. Each new paper is put on the tray, and the teacher can go at once. Later the keeper of the tray takes the newest ones to the office, many changes in one walk.', 'Teachers Timetable-aiyum Maths-aiyum thirumba thirumba maathuranga. Ovvoru pudhu paper-um tray la vekuranga, teacher udane pogalam. Apram tray oda keeper pudhusa irukuradha mattum office ku kondu poranga, neraya maatram, ore nadai.'),
          computer: words('The Timetable and Maths change again and again. Each change is written only to the cache, and the app says “saved” at once. Later the cache writes the newest ones to the database, many changes in one trip.', 'Timetable-um Maths-um thirumba thirumba maarudhu. Ovvoru maatramum cache la mattum ezhudhapadudhu, app udane “saved” nu solludhu. Apram cache pudhusa irukuradha mattum database la ezhudhum, neraya maatram, ore trip.'),
        },
        bad: {
          sim: { every: 1.7, tray: 3, write: 'behind', wants: [T, M], teachers: { first: 4, every: 2.5, papers: [T, M] }, spill: { first: 13, every: 15 }, show: 'lost' },
          shop: words('Somebody spills tea on the tray. Some new papers were only there, and nobody had taken them to the office yet. They are lost, although the teachers were told that all is fine.', 'Yaaro tray mela tea-ya kottitaanga. Sila pudhu paper anga mattum thaan irundhuchu, innum office ku kondu pogala. Adhu poiduchu, aana teachers kitta ellam ok nu sollitaanga.'),
          computer: words('The cache restarts, and its memory is empty. Some changes were only there, and not in the database yet. They are lost, although the app had said “saved”.', 'Cache restart aachu, adhoda memory kaali. Sila maatram anga mattum thaan irundhuchu, innum database la illa. Adhu poiduchu, aana app “saved” nu solliduchu.'),
        },
        gain: {
          shop: words('Teachers never wait for a walk, and many changes need only one walk.', 'Teachers endha nadaikkum wait panna vendam, neraya maatrathuku ore nadai podhum.'),
          computer: words('Saving is very fast, and many changes need only one trip to the database.', 'Save pannuradhu romba vegam, neraya maatrathuku database ku ore trip podhum.'),
        },
        cost: {
          shop: words('If something happens to the tray, new papers are lost. And the office is always a little behind.', 'Tray-ku edhaavadhu aana, pudhu paper poidum. Office eppavum konjam pinnaadi thaan irukum.'),
          computer: words('If the cache stops, new changes are lost. And the database is always a little behind.', 'Cache ninna, pudhu maatram ellam poidum. Database eppavum konjam pinnaadi thaan irukum.'),
        },
        when: {
          shop: words('The same papers change very often, and losing the last few changes is not so bad.', 'Adhe paper romba adikkadi maarudhu, kadaisi sila maatram ponaalum paravailla na.'),
          computer: words('The same data changes very often, and losing the last few changes is not so bad.', 'Adhe data romba adikkadi maarudhu, kadaisi sila maatram ponaalum paravailla na.'),
        },
        real: {
          shop: words('A waiter writes your orders on a small pad, and takes them to the kitchen together.', 'Waiter un order ellam oru chinna pad la ezhudhi, apram onna kitchen ku kondu povanga.'),
          computer: words('A video app counts the views like this. It does not write to the database for each single view.', 'Video app views-a indha maari ennalam. Ovvoru view-kum database la ezhudha vendam.'),
        },
      },
    ],
  },
  {
    title: 'The cache is full: which copy goes?',
    types: [
      {
        id: 'lru', name: 'Not wanted for the longest time', tech: 'LRU, least recently used',
        good: {
          sim: { every: 1.4, tray: 2, wants: [...many(10, [T, M]), ...many(10, [P, E])], show: 'walks' },
          shop: words('First everybody wants the Timetable and Maths. Then the next exam comes, and everybody wants Physics and English. The tray follows quickly. After a few walks the new papers are there, and the others are gone.', 'Mudhalla ellarum Timetable-um Maths-um kekuranga. Apram aduththa exam varudhu, ellarum Physics-um English-um kekuranga. Tray seekirama maarudhu. Konjam nadaikku apram pudhu paper anga iruku, mathadhu poiduchu.'),
          computer: words('First everybody reads the Timetable and Maths. Then the next exam comes, and everybody reads Physics and English. The cache follows quickly. After a few misses the new copies are there, and the others are gone.', 'Mudhalla ellarum Timetable-um Maths-um padikuranga. Apram aduththa exam varudhu, ellarum Physics-um English-um padikuranga. Cache seekirama maarudhu. Sila miss-ku apram pudhu copy anga iruku, mathadhu poiduchu.'),
        },
        bad: {
          sim: { every: 2.1, tray: 3, yesterday: [[T, 3], [M, 3]], wants: [E, H, C, B, T, G, M, P], show: 'walks' },
          shop: words('Now one student after the other wants a different paper. Each of these copies is new, so it stays for now, and the Timetable is pushed out. When somebody wants the Timetable again, it is not there. Almost nothing is found on the tray.', 'Ippo ovvoru student-um vera vera paper kekuranga. Ovvoru copy-um pudhusu, so adhu irukum, Timetable veliya pogudhu. Yaaravadhu marubadiyum Timetable ketta, adhu anga illa. Tray la kitta thatta edhuvum kidaikala.'),
          computer: words('Now one request after the other wants something different. Each of these copies is new, so it stays for now, and the Timetable is pushed out. When somebody wants the Timetable again, it is not there. Almost every request is a miss.', 'Ippo ovvoru request-um vera vera vishayam kekudhu. Ovvoru copy-um pudhusu, so adhu irukum, Timetable veliya pogudhu. Yaaravadhu marubadiyum Timetable ketta, adhu anga illa. Kitta thatta ella request-um miss thaan.'),
        },
        gain: {
          shop: words('It is simple, and it quickly follows what students want now.', 'Idhu simple, students ippo enna kekuraangalo adhuku yetha maari seekiram maarum.'),
          computer: words('It is simple, and it quickly follows what users want now.', 'Idhu simple, users ippo enna kekuraangalo adhuku yetha maari seekiram maarum.'),
        },
        cost: {
          shop: words('A row of papers that are wanted only once can push out all the good ones.', 'Ore oru thadava kekura paper varisaiya vandha, nalla paper ellathaiyum veliya thallidum.'),
          computer: words('One program that reads everything once can push out all the good copies.', 'Ellathaiyum ore thadava padikura oru program, nalla copy ellathaiyum veliya thallidum.'),
        },
        when: {
          shop: words('What students want today is a good hint for what they want next. That is often true.', 'Students innaiku kekuradhu, aduththu enna kepanga nu solludhu na. Mukkalvaasi idhu sari thaan.'),
          computer: words('What was used just now is likely to be used again. That is often true, so many caches work like this.', 'Ippo use aanadhu marubadiyum use aagum na. Mukkalvaasi idhu sari thaan, so neraya cache indha maari velai seiyudhu.'),
        },
        real: {
          shop: words('The clothes that you wear often lie on top. What you did not wear for a year goes into the trunk.', 'Nee adikkadi podura thuni mela irukum. Oru varushama podaadhadhu petti ku pogum.'),
          computer: words('Your phone closes the app that you did not open for the longest time.', 'Romba nerama nee thorakkaadha app-a un phone close pannidum.'),
        },
      },
      {
        id: 'lfu', name: 'Wanted the fewest times', tech: 'LFU, least frequently used',
        good: {
          sim: { every: 1.8, tray: 3, drop: 'lfu', yesterday: [[T, 5], [M, 5]], wants: [T, E, M, H, T, C, M, B, T, G, M, P], show: 'walks' },
          shop: words('Many students want a different paper, one after the other. But the helpers count how often each copy was wanted. The Timetable and Maths have high numbers, so they stay, and each time only the third place changes.', 'Neraya students vera vera paper kekuranga, oruthar apram oruthar. Aana ovvoru copy-aiyum evlo thadava kettaanga nu tray la ennuranga. Timetable-kum Maths-kum periya number, so adhu irukum, moonavadhu edam mattum thaan maarudhu.'),
          computer: words('Many requests want something different, one after the other. But the cache counts how often each copy was used. The Timetable and Maths have high numbers, so they stay, and each time only the third place changes.', 'Neraya request vera vera vishayam kekudhu, onnu apram onnu. Aana ovvoru copy-um evlo thadava use aachu nu cache ennudhu. Timetable-kum Maths-kum periya number, so adhu irukum, moonavadhu edam mattum thaan maarudhu.'),
        },
        bad: {
          sim: { every: 1.6, tray: 3, drop: 'lfu', yesterday: [[T, 9], [M, 8]], wants: [P, E, P, H, E, P], show: 'walks' },
          shop: words('Yesterday everybody wanted the Timetable and Maths. Today nobody wants them. But their numbers are high, so they stay on the tray and take two places. Physics is wanted often now, but it is pushed out again and again.', 'Nethu ellarum Timetable-um Maths-um kettaanga. Innaiku yaarum kekala. Aana adhoda number perusu, so adhu tray laye irundhu rendu edatha pudichutu iruku. Physics-a ippo adikkadi kekuranga, aana adhu thirumba thirumba veliya pogudhu.'),
          computer: words('Yesterday everybody read the Timetable and Maths. Today nobody reads them. But their numbers are high, so they stay in the cache and take two places. Physics is read often now, but it is pushed out again and again.', 'Nethu ellarum Timetable-um Maths-um padichaanga. Innaiku yaarum padikala. Aana adhoda number perusu, so adhu cache laye irundhu rendu edatha pudichutu iruku. Physics-a ippo adikkadi padikuranga, aana adhu thirumba thirumba veliya pogudhu.'),
        },
        gain: {
          shop: words('Papers that are always wanted stay, even when many others are wanted once.', 'Eppavum kekura paper irukum, vera neraya paper-a ore oru thadava kettaalum kooda.'),
          computer: words('Data that is always wanted stays, even when a program reads everything once.', 'Eppavum venum-aana data irukum, oru program ellathaiyum ore thadava padichaalum kooda.'),
        },
        cost: {
          shop: words('Somebody must count. And old favourites stay too long, if the numbers never go down.', 'Yaaravadhu ennanum. Number korayave illana, pazhaya favourite romba neram irukum.'),
          computer: words('The cache must count each use. And old favourites stay too long, so good caches make old numbers smaller with time.', 'Ovvoru use-aiyum cache ennanum. Pazhaya favourite romba neram irukum, so nalla cache pazhaya number-a neram poga poga koraikum.'),
        },
        when: {
          shop: words('The same papers are wanted for weeks, and many others are wanted only once.', 'Adhe paper-a vaara kanakula kekuranga, vera neraya paper ore oru thadava thaan na.'),
          computer: words('The same data is popular for a long time, and many other things are read only once.', 'Adhe data romba naal famous, vera neraya vishayam ore oru thadava thaan padikapadudhu na.'),
        },
        real: {
          shop: words('A hotel always has idli batter ready, because people order idli every day.', 'Hotel la idli maavu eppavum ready-a irukum, yen na idli-ya dhinamum order pannuranga.'),
          computer: words('A music app can keep the songs ready that people play all year.', 'Varusham full-a kekura paatta music app ready-a vechuka mudiyum.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
