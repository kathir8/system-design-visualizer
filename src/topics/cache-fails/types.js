// The common ways to protect a cache and its database, each with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
const words = (en, ta) => ({ en, ta })

export const typesIntro = {
  title: 'Four problems, and no single cure',
  text: words(
    'A cache can fail in four ways. One copy is gone, all copies are gone, there never was a copy, or everybody wants the same one. What helps with one problem does nothing for another. That is why there are so many ways, and big apps use several of them together. Pick one, and see its good day and its bad day.',
    'Cache naalu vidhama sodhapalam. Oru copy pochu, ella copy-um pochu, copy-e eppovum illa, illa ellarukum ore copy venum. Oru prachanaiku help pannuradhu innonnuku help pannadhu. Adhanala thaan ivlo vazhi iruku, periya app ellam palavatha onna use pannum. Onna select panni, adhoda nalla naal, ketta naal rendaiyum paaru.'),
}

export const typeGroups = [
  {
    title: 'One copy is gone: who gets a new one?',
    types: [
      {
        id: 'lock', name: 'One goes, the others wait', tech: 'Lock (request coalescing)',
        good: {
          shop: words(
            'Two rows are wiped at the same moment, Bus 5 and Bus 2. Kannan sends one person for each. The others wait beside the board. Two people walk, and everybody who waited gets an answer.',
            'Rendu row ore nerathula azhiyudhu, Bus 5-um Bus 2-um. Kannan ovvonnukum oruthara anuppuranga. Mathavanga board pakkathula wait pannuranga. Rendu per thaan nadakuranga, wait panna ellarukum badhil kidaikudhu.'),
          computer: words(
            'Two copies are deleted at the same moment, Bus 5 and Bus 2. There is one lock for each. So one request for each bus goes to the database, and the others wait. The database gets two questions, and everybody who waited gets an answer.',
            'Rendu copy ore nerathula delete aagudhu, Bus 5-um Bus 2-um. Ovvonnukum oru lock. So ovvoru bus-kum oru request thaan database-ku pogudhu, mathadhu wait pannudhu. Database-ku rendu kelvi thaan, wait panna ella request-kum badhil kidaikudhu.'),
        },
        bad: {
          shop: words(
            'The one who goes stops at the tea stall and forgets the others. They wait for Bus 5, and more and more people join them. Only after a long time Kannan loses patience and sends a second person.',
            'Ponavar vazhila tea kadai la ukkandhu mathavangala marandhudaranga. Avanga ellam Bus 5-kaaga wait pannuranga, innum innum per serndhutte poranga. Romba neram kazhichu thaan Kannan porumai ilandhu rendavadhu aal-a anuppuranga.'),
          computer: words(
            'The one request with the lock gets stuck on the way. The others wait for Bus 5, and more and more requests join them. Only when the lock is too old does the app let a second request go.',
            'Lock vechiruka andha oru request vazhila maatikichu. Mathadhu ellam Bus 5-kaaga wait pannudhu, innum innum request serndhutte pogudhu. Lock romba pazhasa aana apram thaan, app rendavadhu request-a anuppudhu.'),
        },
        gain: {
          shop: words('For one row there is one walk, no matter how many people want it.', 'Oru row-ku ore oru nadai, evlo per kettalum seri.'),
          computer: words('For one copy the database gets one question, no matter how many requests want it.', 'Oru copy-ku database-ku ore oru kelvi, evlo request vandhalum seri.'),
        },
        cost: {
          shop: words('Everybody else must wait. And you need a rule for the case that the one who goes does not come back.', 'Matha ellarum wait pannanum. Ponavar thirumbi varala na enna pannanum nu oru rule-um venum.'),
          computer: words('All other requests must wait. And the lock needs a time limit, for the case that its request never comes back.', 'Matha request ellam wait pannanum. Lock vechiruka request thirumbi varala na mathadhu maatikum, so lock-kum oru time limit venum.'),
        },
        when: {
          shop: words('Many people want the same row, a wrong time is not allowed, and a short wait is fine.', 'Neraya perukku adhe row venum, thappana time solla koodadhu, konjam wait pannalam na.'),
          computer: words('Many requests want the same copy, an old answer is not allowed, and a short wait is fine.', 'Neraya request-ku adhe copy venum, pazhaya badhil kudukka koodadhu, konjam wait pannalam na.'),
        },
        real: {
          shop: words('The power is out in your street. One neighbour calls the power office and tells everybody.', 'Un theruvula current pochu. Pakkathu veetla oruthar EB office-ku phone panni ellarukum solluranga.'),
          computer: words('A news website. When the copy of the first page is deleted, one request builds the page and thousands wait a moment.', 'Oru news website. Mudhal page oda copy delete aana, oru request andha page-a ready pannum, aayirakanakkana request konja neram wait pannum.'),
        },
      },
      {
        id: 'early', name: 'Go before the clock runs out', tech: 'Refresh ahead',
        good: {
          shop: words(
            'Kannan has a helper now, Ezhil. Most people want Bus 5 and Bus 2. Before the clock of one of these rows runs out, Ezhil walks to Murugan and brings the new time. So the row is never wiped, and nobody has to wait.',
            'Kannan-ku ippo oru helper, Ezhil. Mukkalvaasi perukku Bus 5-um Bus 2-um thaan venum. Andha row oda neram mudiyaradhuku munnadiye Ezhil Murugan kitta poi pudhu time-a kettutu varanga. So andha row azhiyave azhiyadhu, yaarum wait panna vendam.'),
          computer: words(
            'A small program works in the background. Most requests want Bus 5 and Bus 2. Before the time limit of one of these copies is over, the program asks the database and renews the copy. So it is never deleted, and no request has to wait.',
            'Background la oru chinna program vela seiyudhu. Mukkalvaasi request-ku Bus 5-um Bus 2-um thaan venum. Andha copy oda time limit mudiyaradhuku munnadiye, program database kitta kettu copy-a pudhusu pannidum. So adhu delete aagave aagadhu, endha request-um wait panna vendam.'),
        },
        bad: {
          shop: words(
            'It is late at night, and hardly anybody comes. But Ezhil still renews every row before its clock runs out. He walks again and again for rows that hardly anybody reads. He walks more often than people come to the board.',
            'Raathiri romba neram aachu, yaarum avlova varala. Aana Ezhil innum ovvoru row-aiyum neram mudiyaradhuku munnadi pudhusu pannitte irukanga. Yaarum avlova padikaadha row-kaaga thirumba thirumba nadakuranga. Board-ku varavangala vida Ezhil nadakuradhu thaan adhigam.'),
          computer: words(
            'It is late at night, and hardly any request comes. But the program still renews every copy before its time limit is over. Again and again it asks the database for copies that hardly anybody reads. The database gets more questions from the program than the cache gets from users.',
            'Raathiri romba neram aachu, request-e avlova varala. Aana program innum ovvoru copy-aiyum time limit mudiyaradhuku munnadi pudhusu pannitte iruku. Yaarum avlova padikaadha copy-kaaga thirumba thirumba database-a kekudhu. Users cache kitta kekuradha vida, program database kitta kekuradhu thaan adhigam.'),
        },
        gain: {
          shop: words('The popular rows are always there, and nobody waits for a walk.', 'Ellarum kekura row eppovum board la irukum, oru nadaikaaga yaarum wait panna vendam.'),
          computer: words('The popular copies are always there, and no user waits for the database.', 'Ellarum kekura copy eppovum cache la irukum, database-kaaga endha user-um wait panna vendam.'),
        },
        cost: {
          shop: words('Ezhil also walks for rows that nobody reads. You must know before which rows people want.', 'Yaarum padikaadha row-kum Ezhil nadakanum. Endha row venum nu munnadiye theriyanum.'),
          computer: words('The database also works for copies that nobody reads. You must know before which ones are popular.', 'Yaarum padikaadha copy-kum database vela seiyanum. Edhu popular nu munnadiye theriyanum.'),
        },
        when: {
          shop: words('A few rows are wanted all day, and nobody should ever wait for them.', 'Sila row naal full-a venum, adhukaaga yaarum wait panna koodadhu na.'),
          computer: words('A few copies are wanted all the time, and the question to the database takes long.', 'Sila copy eppovum venum, database la adha kekka romba neram aagum na.'),
        },
        real: {
          shop: words('At home you buy a new gas cylinder before the old one is empty.', 'Veetla gas cylinder theernthu poradhuku munnadiye pudhusu book pannuvom.'),
          computer: words('A shopping app builds the list of today’s best offers every few minutes, before anybody asks.', 'Oru shopping app innaiku best offers list-a konja nimishathuku oru thadava, yaarum kekuradhuku munnadiye ready pannidum.'),
        },
      },
      {
        id: 'stale', name: 'Read the old one until then', tech: 'Stale while revalidate',
        good: {
          shop: words(
            'The clock of the row of Bus 5 runs out. But Kannan does not wipe it. He marks it as old and sends his helper Ezhil to Murugan. Until Ezhil is back, people read the old row. The bus is still coming at the same time, so nobody is wrong and nobody waits.',
            'Bus 5 row oda neram mudinjudhu. Aana Kannan adha azhikala. Pazhasu nu oru mark potutu, avanga helper Ezhil-a Murugan kitta anuppuranga. Avanga thirumbi vara varaikum ellarum pazhaya row-a padikuranga. Bus innum adhe time-ku thaan varudhu, so yaarukum thappa pogala, yaarum wait pannala.'),
          computer: words(
            'The time limit of the copy of Bus 5 is over. But the app does not delete it. It marks the copy as old, and one question goes to the database in the background. Until the answer comes, users get the old copy. The time of the bus is still the same, so nobody is wrong and nobody waits.',
            'Bus 5 copy oda time limit mudinjudhu. Aana app adha delete pannala. Pazhasu nu mark pannidudhu, background la oru kelvi database-ku pogudhu. Badhil vara varaikum users-ku pazhaya copy kidaikudhu. Bus time innum adhe thaan, so yaarukum thappa pogala, yaarum wait pannala.'),
        },
        bad: {
          shop: words(
            'The clock of the row runs out again. But today Bus 5 comes ten minutes earlier than the old row says. Until Kannan’s helper Ezhil is back, everybody who wants Bus 5 reads the wrong time. They go away happy, and they will miss the bus.',
            'Row oda neram marubadiyum mudinjudhu. Aana innaiku Bus 5, pazhaya row la irukuradha vida pathu nimisham munnadiye varudhu. Kannan oda helper Ezhil thirumbi vara varaikum, Bus 5 kekura ellarum thappana time-a padikuranga. Sandhoshama poiduranga, aana bus-a miss pannuvanga.'),
          computer: words(
            'The time limit is over again. But today Bus 5 comes ten minutes earlier than the old copy says. Until the new answer is in the cache, every request for Bus 5 gets the wrong time. The app is fast, but these users will miss the bus.',
            'Time limit marubadiyum mudinjudhu. Aana innaiku Bus 5, pazhaya copy la irukuradha vida pathu nimisham munnadiye varudhu. Pudhu badhil cache-ku vara varaikum, Bus 5 kekura ella request-kum thappana time thaan kidaikudhu. App fast thaan, aana andha users bus-a miss pannuvanga.'),
        },
        gain: {
          shop: words('Nobody ever waits beside the board, and there is only one walk.', 'Board pakkathula yaarum wait panna vendam, ore oru nadai thaan.'),
          computer: words('Every answer is fast, and the database gets only one question.', 'Ella badhilum fast, database-ku ore oru kelvi thaan.'),
        },
        cost: {
          shop: words('Some people read an old time. So the old row may stay only for a short while.', 'Sila per pazhaya time-a padipanga. So pazhaya row konja neram mattum thaan irukalam.'),
          computer: words('Some users get an old answer. So you say how long an old copy may be used, for example 30 seconds.', 'Sila users-ku pazhaya badhil kidaikum. So pazhaya copy-a evlo neram use pannalam nu nee sollanum, udharanathuku 30 second.'),
        },
        when: {
          shop: words('A slightly old time hurts nobody, and waiting is worse.', 'Konjam pazhaya time-ala yaarukum prachana illa, wait pannuradhu thaan mosam na.'),
          computer: words('A slightly old answer is fine, and speed matters more.', 'Konjam pazhaya badhil paravala, speed thaan mukkiyam na.'),
        },
        real: {
          shop: words('You read yesterday’s newspaper at the barber until today’s paper comes.', 'Salon la innaiku paper vara varaikum nethu paper-a padichitu irupom.'),
          computer: words('The list of trending videos. If it is one minute old, nobody notices.', 'Trending videos list. Adhu oru nimisham pazhasa irundha yaarukum theriyadhu.'),
        },
      },
    ],
  },
  {
    title: 'All copies are gone: how does the database survive?',
    types: [
      {
        id: 'jitter', name: 'A different clock for each row', tech: 'TTL jitter',
        good: {
          shop: words(
            'Kannan writes all rows in one go, but he sets each small clock differently. The rows are wiped one after another, never two at once. Murugan gets one question, then a rest, then the next one.',
            'Kannan ella row-aiyum onna ezhudhuranga, aana ovvonnukum vera vera neram. Onnu pinnadi onna thaan azhiyudhu, ore nerathula rendu illa. Murugan-ku oru kelvi, konjam rest, apram adutha kelvi.'),
          computer: words(
            'The app saves all copies at once, but each one gets a slightly different time limit. They are deleted one after another, never two at once. The database gets one question, then a rest, then the next one.',
            'App ella copy-aiyum onna save pannudhu, aana ovvonnukum konjam vera time limit. Onnu pinnadi onna thaan delete aagudhu, ore nerathula rendu illa. Database-ku oru kelvi, konjam rest, apram adutha kelvi.'),
        },
        bad: {
          shop: words(
            'Every small clock is set differently. But suddenly it rains, and the rain washes the whole board clean. All six rows are gone at once, long before their clocks ran out. Now six people walk to Murugan, and the different clocks did not help.',
            'Ovvoru row-kum vera vera neram. Aana thideernu mazhai, board full-a kazhuvi vittuduchu. Neram mudiyaradhuku romba munnadiye aaru row-um onna pochu. Ippo aaru per Murugan kitta nadakuranga, vera vera neram kuduthadhu help pannala.'),
          computer: words(
            'Every copy has a different time limit. But suddenly the cache restarts, and its memory is empty. All six copies are gone at once, long before their time limit was over. Now six requests go to the database, and the jitter did not help.',
            'Ovvoru copy-kum vera vera time limit. Aana thideernu cache restart aagudhu, memory kaali. Time limit mudiyaradhuku romba munnadiye aaru copy-um onna pochu. Ippo aaru request database-ku pogudhu, jitter help pannala.'),
        },
        gain: {
          shop: words('The walks are spread over the day. It costs Kannan nothing, he only sets the clock differently.', 'Nadai ellam naal full-a pirinjidum. Kannan-ku idhu extra velaiye illa, chinna clock-a vera vera maari set pannanum, avlo thaan.'),
          computer: words('The questions are spread over time. It is one small line of code.', 'Kelvi ellam pirinji varum. Oru chinna line code podhum.'),
        },
        cost: {
          shop: words('Some rows are wiped a little earlier than needed. And it does not help when the whole board is washed clean.', 'Sila row thevaiyana nerathuku konjam munnadiye azhiyum. Board full-a kazhuvi pona idhu help pannadhu.'),
          computer: words('Some copies are deleted a little earlier than needed. And it does not help when the whole cache is lost.', 'Sila copy thevaiyana nerathuku konjam munnadiye delete aagum. Cache full-a pochu na idhu help pannadhu.'),
        },
        when: {
          shop: words('Many rows are written at the same moment. Then always do it.', 'Neraya row-a ore nerathula ezhudhura na. Appo eppovum idha pannu.'),
          computer: words('Many copies are saved at the same moment, for example every night. Then always do it.', 'Neraya copy-a ore nerathula save pannura na, udharanathuku ovvoru raathiriyum. Appo eppovum idha pannu.'),
        },
        real: {
          shop: words('Schools and offices open at different times, so not everybody is on the road at once.', 'School oru neram, office oru neram open aagum. So ellarum ore nerathula road la irukka maatanga.'),
          computer: words('A shopping app loads all products into the cache at night. Each one gets a slightly different time limit.', 'Oru shopping app raathiri ella product-aiyum cache la podum. Ovvonnukum konjam vera time limit.'),
        },
      },
      {
        id: 'warm', name: 'Fill the board before opening', tech: 'Cache warming',
        good: {
          shop: words(
            'The board is empty in the morning, and the gate is still shut. Kannan walks to Murugan with a list. Murugan asks for all six buses in one phone call, and Kannan writes six rows. Then the gate opens and a crowd comes in. Everybody finds the right row at once.',
            'Kaalaila board kaali, gate innum moodi iruku. Kannan oru list-oda Murugan kitta poranga. Murugan ore phone call la aaru bus-aiyum kettu solluranga, Kannan aaru row-aiyum ezhudhuranga. Apram gate open aagudhu, koottam ulla varudhu. Ellarukum avanga row udane kidaikudhu.'),
          computer: words(
            'The cache is empty after a restart, and no user is let in yet. With one single question the app asks the database for all six buses, and puts six copies in the cache. Then the app opens, and many requests come. All of them find their copy at once.',
            'Restart-ku apram cache kaali, innum endha user-um ulla varala. App mudhalla ore kelvi la database kitta aaru bus-aiyum kettu, aaru copy-aiyum cache la podudhu. Apram app open aagudhu, neraya request varudhu. Ella request-kum adhoda copy udane kidaikudhu.'),
        },
        bad: {
          shop: words(
            'Kannan fills the board with buses 1 to 6, like every day. But today there is a temple festival, and everybody wants the special buses 7, 8 and 9. They are not on the board. So people walk and wait, as if Kannan had done nothing. For each new row he must wipe one that nobody wants.',
            'Kannan ella naalum pola bus 1 la irundhu 6 varaikum ezhudhi vekuranga. Aana innaiku kovil thiruvizha, ellarukum special bus 7, 8, 9 thaan venum. Adhu board la illa. So marubadiyum nadai, marubadiyum wait, Kannan onnume pannadha maari. Ovvoru pudhu row-kum, yaarum kekadha oru row-a azhikanum.'),
          computer: words(
            'The app fills the cache with buses 1 to 6, like every day. But today there is a temple festival, and everybody wants the special buses 7, 8 and 9. They are not in the cache. So requests go to the database and wait, as if the app had done nothing. For each new copy the app deletes one that nobody wants.',
            'App ella naalum pola bus 1 la irundhu 6 varaikum cache la podudhu. Aana innaiku kovil thiruvizha, ellarukum special bus 7, 8, 9 thaan venum. Adhu cache la illa. So request database-ku pogudhu, wait pannudhu, app onnume pannadha maari. Ovvoru pudhu copy-kum, yaarum kekadha oru copy-a app delete pannudhu.'),
        },
        gain: {
          shop: words('The first people of the day do not have to walk.', 'Kaalaila mudhalla varavanga nadakka vendam.'),
          computer: words('The first users do not wait, and the database does not get everybody at once.', 'Mudhalla vara users wait panna vendam, database-ku ellarum onna vara maatanga.'),
        },
        cost: {
          shop: words('The gate opens a little later. And you must guess what people will want.', 'Gate konjam late-a open aagum. Enna venum nu munnadiye guess pannanum.'),
          computer: words('The app starts a little later. And you must guess what users will want.', 'App konjam late-a start aagum. Users-ku enna venum nu munnadiye guess pannanum.'),
        },
        when: {
          shop: words('A crowd comes right at the opening, and you know what it will ask.', 'Open aana udane koottam varum, enna kekum nu theriyum na.'),
          computer: words('You restart the cache, or a big sale starts at a fixed time, and you know what users will want.', 'Cache-a restart pannura, illa oru periya sale correct time-ku aarambikudhu, users-ku enna venum nu theriyum na.'),
        },
        real: {
          shop: words('A tiffin shop makes the first idlis before it opens its door.', 'Tiffin kadai la kadhava thorakuradhuku munnadiye mudhal idli ready-a irukum.'),
          computer: words('Before a big online sale, the pages of the best offers are already put in the cache.', 'Periya online sale-ku munnadiye, best offers page ellam cache la pottu vechuduvanga.'),
        },
      },
      {
        id: 'few', name: 'Only three may go', tech: 'Concurrency limit',
        good: {
          shop: words(
            'The board is broken today. Without it Kannan cannot keep track of who has gone for which bus. So nobody can wait for his call, and everybody would have to walk. Murugan could never answer all of them. So Kannan lets only three people go at a time. The others hear “Sorry, come back later”. The line stays short, and Murugan answers one question after another without a stop.',
            'Innaiku board udanji pochu. Adhu illama, yaar endha bus-kaaga poirukanga nu Kannan-ala nyabagam vechuka mudiyala. So avanga solluvanga nu yaarum wait panna mudiyadhu, ellarume nadakanum. Avlo perukku Murugan-ala badhil solla mudiyadhu. So Kannan ore nerathula moonu per-a mattum anuppuranga. Mathavangaluku “Sorry, apram vaanga” nu solluranga. Line chinnadhave iruku, Murugan nikkama onnu pinnadi onna badhil solluranga.'),
          computer: words(
            'The cache is down today, so every request would go to the database. It could never answer all of them. So the app lets only three go at a time. The others get “Please try later” at once. The line at the database stays short, and it keeps on answering.',
            'Innaiku cache ninnu pochu, so ella request-um database-ku thaan poganum. Avlo request-ku adhu badhil solla mudiyadhu. So app ore nerathula moonu request-a mattum vidudhu. Mathadhuku udane “Please try later” nu badhil varudhu. Database la line chinnadhave iruku, adhu nikkama badhil sollitte iruku.'),
        },
        bad: {
          shop: words(
            'The board is still broken. Now the driver of Bus 5 comes and must ask where to stop his bus. But three people are already on the way. Kannan’s rule only counts and does not ask who it is. So the driver is sent away like everybody else.',
            'Board innum udanji thaan iruku. Ippo Bus 5 driver vandhu, bus-a enga niruthanum nu kekanum. Aana munnadiye moonu per poirukanga. Kannan rule ennikaiya mattum thaan paakum, yaaru nu kekadhu. So driver-aiyum matha ellar maari thirumbi anupiduranga.'),
          computer: words(
            'The cache is still down. Now a request comes that wants to pay for a ticket. But three requests are already at the database. The limit only counts and does not look at what the request wants. So the payment is sent away like everything else.',
            'Cache innum ninnu thaan iruku. Ippo oru ticket-ku panam katta oru request varudhu. Aana munnadiye moonu request database la iruku. Limit ennikaiya mattum thaan paakum, request-ku enna venum nu paakadhu. So payment-aiyum matha ellam maari thirumbi anupidudhu.'),
        },
        gain: {
          shop: words('Murugan can go on working, even when the board is gone. Some people get an answer, not nobody.', 'Board illana kooda Murugan vela seiya mudiyum. Yaarukume illama poradhuku, sila perukavadhu badhil kidaikum.'),
          computer: words('The database can go on working, even when the cache is gone. Some users get an answer, not nobody.', 'Cache illana kooda database vela seiyum. Yaarukume illama poradhuku, sila users-kavadhu badhil kidaikum.'),
        },
        cost: {
          shop: words('Many people are sent away with nothing, and important ones too.', 'Neraya per onnume kidaikama thirumbi poranga, mukkiyamana aalum thaan.'),
          computer: words('Many users see an error. Without a second rule, important requests are refused too.', 'Neraya users-ku error varum. Innoru rule illana, mukkiyamana request-aiyum thirumbi anupidum.'),
        },
        when: {
          shop: words('Without the board, far more people would walk than Murugan can answer.', 'Board illana, Murugan samaalikuradha vida romba adhigam per nadapanga na.'),
          computer: words('Without the cache, the database would get far more requests than it can answer.', 'Cache illana, database samaalikuradha vida romba adhigam request varum na.'),
        },
        real: {
          shop: words('A doctor gives only thirty tokens a day. Whoever comes later is asked to come tomorrow.', 'Oru doctor oru naalaiku muppadhu token thaan kuduppanga. Apram varavanga naalaiku varanum.'),
          computer: words('In the first minutes of ticket booking, some users see “Please try again”, so the others can book. Sending some away on purpose is called load shedding.', 'Ticket booking mudhal konja nimisham, sila users-ku “Please try again” varum. Adhanala mathavanga book panna mudiyudhu. Ippadi therinje silara thirumbi anuppuradhuku peru load shedding.'),
        },
      },
    ],
  },
  {
    title: 'It does not exist: how do you say no?',
    types: [
      {
        id: 'none', name: 'Write down the “no”', tech: 'Negative caching',
        good: {
          shop: words(
            'Many people ask for the old Bus 11, and a few for Bus 12. For each number one person walks, and Murugan says “No such bus”. Kannan writes it at the bottom of the board. After two walks nobody has to go any more.',
            'Neraya per pazhaya Bus 11-a kekuranga, sila per Bus 12-a. Ovvoru number-kum oruthar nadakuranga, Murugan “Andha bus-e illa” nu solluranga. Kannan adha board oda adiyila ezhudhuranga. Rendu nadaikku apram yaarum poga vendam.'),
          computer: words(
            'Many requests ask for the old Bus 11, and a few for Bus 12. For each number one request goes to the database, and it says “No such bus”. The app saves this answer in the cache. After two questions the database is left in peace.',
            'Neraya request pazhaya Bus 11-a kekudhu, konjam Bus 12-a. Ovvoru number-kum oru request database-ku pogudhu, adhu “Andha bus-e illa” nu sollum. App indha badhil-a cache la save pannidum. Rendu kelvikku apram database-ku thollai illa.'),
        },
        bad: {
          shop: words(
            'Children play at the bus stand. Each one invents a new number: 21, 23, 25 and so on. Kannan writes down every “no”, but nobody asks for the same number again. There is a new walk every time, and there is room for only the last four numbers. The line at Murugan’s window grows.',
            'Pasanga bus stand la vilaiyaduranga. Ovvorutharum oru pudhu number-a solluranga: 21, 23, 25 nu. Kannan ovvoru “illa”-vaiyum ezhudhuranga, aana adhe number-a yaarum marubadi kekala. Ovvoru thadavaiyum pudhu nadai, board la kadaisi naalu number-ku thaan idam. Murugan jannal la line neelama aagudhu.'),
          computer: words(
            'A bad program sends requests. Each one has a new, invented number: 21, 23, 25 and so on. The app saves every “no”, but it has room for only the last four, and nobody asks for the same number again. Every one of them is a new question, and requests pile up at the database.',
            'Oru ketta program request anuppudhu. Ovvonnulayum oru pudhu, summa sonna number: 21, 23, 25 nu. App ovvoru “illa”-vaiyum save pannudhu, aana kadaisi naaluku thaan idam, adhe number-a yaarum marubadi kekavum illa. Ovvonnum pudhu kelvi, database la request serndhutte pogudhu.'),
        },
        gain: {
          shop: words('It is easy. Each wrong number needs only one walk.', 'Idhu romba easy. Ovvoru thappana number-kum ore oru nadai thaan.'),
          computer: words('It is easy. Each wrong key asks the database only once until its time limit is over.', 'Idhu romba easy. Ovvoru thappana key-um, time limit mudiyara varaikum ore oru thadava thaan database-a kekum.'),
        },
        cost: {
          shop: words('It takes a place on the board. And if a new bus gets this number, the board says “no” for a while.', 'Board la idam pogum. Andha number la pudhu bus vandha, konja neram board “illa” nu thaan sollum.'),
          computer: words('It takes space in the cache. And if this key is created later, the cache says “no” for a while.', 'Cache la idam pogum. Andha key apram pudhusa vandha, konja neram cache “illa” nu thaan sollum.'),
        },
        when: {
          shop: words('People ask for the same wrong numbers again and again.', 'Adhe thappana number-a thirumba thirumba kekuranga na.'),
          computer: words('The same missing keys are asked for again and again, for example from an old link.', 'Adhe illadha key-a thirumba thirumba kekudhu na, udharanathuku oru pazhaya link la irundhu.'),
        },
        real: {
          shop: words('A paper on the door of a mobile shop says “No recharge here”. Nobody has to go in and ask.', 'Mobile kadai kadhavu la “No recharge here” nu oru paper. Yaarum ulla poi kekka vendam.'),
          computer: words('DNS does this. When a website name does not exist, that answer is remembered for a while too.', 'DNS ippadi thaan pannum. Oru website peru illana, andha “illa” ngura badhil-aiyum konja neram nyabagam vechukum.'),
        },
      },
      {
        id: 'list', name: 'A list of all real numbers', tech: 'Allow list or Bloom filter',
        good: {
          shop: words(
            'The children invent numbers again. But now a line at the bottom of the board says “Real buses: 1 to 6”. Kannan points to it and sends the children away at once. Only when the row of Bus 2 is wiped, one person walks. Murugan does not even hear the children.',
            'Pasanga marubadiyum number-a summa solluranga. Aana ippo board oda adiyila “Real buses: 1 to 6” nu ezhudhi iruku. Kannan adha kaati, pasangala udane anupiduranga. Bus 2 row azhiyum bodhu mattum oruthar nadakuranga. Pasanga vandhadhe Murugan-ku theriyadhu.'),
          computer: words(
            'The bad program invents numbers again. But now the app has a list of all real buses: 1 to 6. A number that is not in the list gets a “no” at once. Only when the copy of Bus 2 is deleted, one request goes on. The database sees nothing of the bad program.',
            'Andha ketta program marubadiyum number-a summa anuppudhu. Aana ippo app kitta ella nijamana bus oda list iruku: 1 la irundhu 6. List la illadha number-ku udane “illa” thaan. Bus 2 copy delete aagum bodhu mattum oru request pogudhu. Ketta program vandhadhe database-ku theriyadhu.'),
        },
        bad: {
          shop: words(
            'Today a new Bus 8 starts, and it already stands there. But nobody changed the list. It still says “Real buses: 1 to 6”. So everybody who asks for Bus 8 is sent away, although the bus is standing right there.',
            'Innaiku pudhu Bus 8 aarambikudhu, bus angaye nikkudhu. Aana list-a yaarum maathala. Innum “Real buses: 1 to 6” nu thaan iruku. So Bus 8 kekura ellaraiyum thirumbi anupiduranga, bus angaye nikkum bodhu kooda!'),
          computer: words(
            'Today a new Bus 8 starts, and it is already in the database. But nobody added it to the list in the app. So every request for Bus 8 gets a “no”, although the database knows it.',
            'Innaiku pudhu Bus 8 aarambikudhu, database la munnadiye iruku. Aana app la irukura list la adha yaarum serkala. So Bus 8 kekura ella request-kum “illa” nu badhil varudhu, database-ku adhu theriyum bodhu kooda.'),
        },
        gain: {
          shop: words('Even new, invented numbers are stopped at the board. Nobody walks for them.', 'Summa sonna pudhu number kooda board laye ninnudum. Adhukaaga yaarum nadakka vendam.'),
          computer: words('Even new, invented keys are stopped before the database. When the list gets too long, a Bloom filter helps. It is a very small summary of the list, and it can say for sure that a key is not in it.', 'Summa sonna pudhu key kooda database-ku munnadiye ninnudum. List romba neelama aana, Bloom filter help pannum. Adhu andha list oda romba chinna summary, oru key list la illa nu adhu urudhiya sollum.'),
        },
        cost: {
          shop: words('Every new bus must go on the list first. If somebody forgets it, a real bus gets a “no”.', 'Ovvoru pudhu bus-um mudhalla list la varanum. Marandhuta, nijamana bus-ku “illa” nu sollidum.'),
          computer: words('Every new key must be added. A Bloom filter also makes small mistakes: now and then it lets a wrong key pass. But it never stops a key that was added.', 'Ovvoru pudhu key-aiyum serkanum. Bloom filter chinna thappum pannum: eppovavadhu oru thappana key-a ulla vittudum. Aana serthu vecha key-a eppovum thadukadhu.'),
        },
        when: {
          shop: words('People ask for many different wrong numbers, and new buses are rare.', 'Vera vera thappana number neraya kekuranga, pudhu bus eppovavadhu thaan varum na.'),
          computer: words('Many different wrong keys come, for example from an attack, and you know all real keys.', 'Vera vera thappana key neraya varudhu, udharanathuku oru attack la, nijamana key ellam unaku theriyum na.'),
        },
        real: {
          shop: words('At a wedding hall somebody has the list of guests. Who is not on it does not get in.', 'Function hall vaasal la oruthar kitta guest list irukum. Adhula peru illana ulla poga mudiyadhu.'),
          computer: words('When you choose a user name, an app can check in a moment that nobody has it yet.', 'Nee user name select pannum bodhu, adhu vera yaarukum illa nu app oru nodi la check panna mudiyum.'),
        },
      },
    ],
  },
  {
    title: 'Everybody wants the same copy: how do you share it?',
    types: [
      {
        id: 'copies', name: 'The same row on each board', tech: 'Hot key copies',
        good: {
          shop: words(
            'Most people want Bus 5. Kannan knew this and wrote its row on both boards. People go to the board where fewer people stand. Both boards are busy, and no long line grows.',
            'Mukkalvaasi perukku Bus 5 thaan venum. Kannan-ku idhu munnadiye theriyum, so andha row-a rendu board layum ezhudhitanga. Enga koottam kammiyo, anga poi padikuranga. Rendu board-um busy, aana neela line illa.'),
          computer: words(
            'Most requests want Bus 5. The team knew this, so its copy is on both cache servers. Each request goes to the one that has less to do. Both are busy, and nothing piles up.',
            'Mukkalvaasi request-ku Bus 5 thaan venum. Team-ku idhu munnadiye theriyum, so adhoda copy rendu cache server layum iruku. Edhuku vela kammiyo, request anga pogum. Rendum busy, aana edhuvum serala.'),
        },
        bad: {
          shop: words(
            'Bus 5 is on both boards again. But today everybody suddenly wants Bus 2, because there is a big match in that town. Nobody expected it. Bus 2 is only on the left board, so the line there grows and grows.',
            'Bus 5 marubadiyum rendu board layum iruku. Aana innaiku ellarukum thideernu Bus 2 venum, andha oorula oru periya match. Yaarum idha edhirpaakala. Bus 2 left board la mattum thaan iruku, so anga line neelama aagitte pogudhu.'),
          computer: words(
            'Bus 5 is on both cache servers again. But today everybody suddenly wants Bus 2, because there is a big match in that town. Nobody expected it. Bus 2 is only in Cache 1, so more and more requests wait there.',
            'Bus 5 marubadiyum rendu cache server layum iruku. Aana innaiku ellarukum thideernu Bus 2 venum, andha oorula oru periya match. Yaarum idha edhirpaakala. Bus 2 Cache 1 la mattum thaan iruku, so anga innum innum request wait pannudhu.'),
        },
        gain: {
          shop: words('Twice as many people can read the same row at the same moment.', 'Adhe row-a ore nerathula rendu madangu per padika mudiyum.'),
          computer: words('Two servers can answer for the same key. With more copies it can be even more.', 'Ore key-ku rendu server badhil sollum. Copy adhigam aana, innum neraya server sollum.'),
        },
        cost: {
          shop: words('Every change must be written on each board. And you must notice which row is wanted so much.', 'Ovvoru maatrathaiyum ella board layum ezhudhanum. Endha row-ku ivlo koottam nu gavanikanum.'),
          computer: words('Every change must go to each copy. And you must find out which key is hot.', 'Ovvoru maatramum ella copy-kum poganum. Endha key hot nu kandupidikanum.'),
        },
        when: {
          shop: words('One row is wanted far more than the others, and you know which one.', 'Oru row matha row-a vida romba adhigama venum, adhu edhu nu theriyum na.'),
          computer: words('One key is wanted so much that its server cannot keep up, and you know which key.', 'Oru key-ku avlo request, adhoda server samaalika mudiyala, adhu endha key nu theriyum na.'),
        },
        real: {
          shop: words('On results day the school hangs the same list on three walls, not on one.', 'Results naal la school la adhe list-a oru sevuthula illa, moonu sevuthula ottuvanga.'),
          computer: words('The score of a cricket final. Everybody asks for the same small number, so there are many copies of it.', 'Cricket final score. Ellarum adhe chinna number-a thaan kekuranga, so adhuku neraya copy irukum.'),
        },
      },
      {
        id: 'pocket', name: 'A slip in the pocket', tech: 'Local cache',
        good: {
          shop: words(
            'Two guides stand near the gate. Each one has a small slip with the time of Bus 5. Whoever wants Bus 5 gets the answer from a guide. Only the others go to the board. Now and then a guide looks at the board and writes a new slip.',
            'Gate pakkathula rendu guide nikkuranga. Ovvoruthar kittayum Bus 5 time ezhudhina oru chinna slip. Bus 5 venumna guide kitta kettukalam. Mathavanga mattum thaan board-ku poranga. Appo appo guide board-a paathu pudhu slip ezhudhuvanga.'),
          computer: words(
            'The app runs on two servers. Each one keeps the time of Bus 5 in its own memory. Requests for Bus 5 are answered right there. Only the others go to the cache that both servers share. Now and then each server gets a new copy from that cache.',
            'App rendu server la odudhu. Ovvonnum Bus 5 time-a adhoda sondha memory laye vechiruku. Bus 5 request-ku angaye badhil kidaikudhu. Matha request mattum thaan rendum share pannura cache-ku pogudhu. Appo appo ovvoru server-um andha cache la irundhu pudhu copy edukum.'),
        },
        bad: {
          shop: words(
            'Somebody comes back from Murugan with a new time for Bus 5, and Kannan writes it on the board. But the guides still have their old slips. One guide looks at the board earlier than the other. So for a while one tells the new time and the other the old one.',
            'Oruthar Murugan kitta irundhu Bus 5-ku pudhu time kondu varanga, Kannan adha board la ezhudhuranga. Aana guide rendu per kittayum innum pazhaya slip thaan. Oru guide munnadi board-a paakuranga, innoruthar apram thaan. So konja neram oruthar pudhu time-a solluranga, innoruthar pazhaya time-a.'),
          computer: words(
            'A request brings a new time for Bus 5 from the database, and the app puts it in the shared cache. But both servers still have an old copy in their own memory. One of them gets the new copy earlier than the other. So for a while one user sees the new time and another one the old time.',
            'Oru request database la irundhu Bus 5-ku pudhu time kondu varudhu, app adha share pannura cache la podudhu. Aana rendu server oda sondha memory layum innum pazhaya copy thaan. Oru server munnadi pudhu copy edukudhu, innonnu apram thaan. So konja neram oru user-ku pudhu time theriyudhu, innoru user-ku pazhasu.'),
        },
        gain: {
          shop: words('Most people do not go to the board at all. A bigger crowd needs only more guides.', 'Mukkalvaasi per board-ku pogave vendam. Koottam adhigam aana, innum sila guide podhum.'),
          computer: words('It is the fastest way, because nothing goes over the network. The shared cache has a calm day.', 'Idhu thaan romba fast, yen na network la edhuvum poga vendam. Share pannura cache nimmadhiya irukum.'),
        },
        cost: {
          shop: words('Slips can be old, and two guides can say two different things.', 'Slip pazhasa irukalam, rendu guide rendu vera badhil sollalam.'),
          computer: words('The copies can be old and different from each other. And each server needs memory for them.', 'Copy pazhasa irukalam, onnukonnu vera maari irukalam. Ovvoru server-kum adhukaaga memory venum.'),
        },
        when: {
          shop: words('Very many people want a few rows, and a time that is a little old is fine.', 'Romba neraya perukku sila row thaan venum, konjam pazhaya time paravala na.'),
          computer: words('A few keys are extremely popular, and an answer that is some seconds old is fine.', 'Sila key romba romba popular, sila second pazhaya badhil paravala na.'),
        },
        real: {
          shop: words('A bus conductor has the fares in the head and does not look at the list each time.', 'Bus conductor-ku ticket vilai ellam manasulaye irukum, ovvoru thadavaiyum list-a paakka maatanga.'),
          computer: words('During a big sale, the servers of a shopping app keep the first page in their own memory for a few seconds.', 'Periya sale appo, shopping app oda server ellam mudhal page-a sila second sondha memory laye vechukalam.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
