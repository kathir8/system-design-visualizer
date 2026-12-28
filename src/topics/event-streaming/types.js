// Every type of event streaming, taught with a good day and a bad day.
// `name` and `tech` are always English. Code for each type lives in notes.js, not here. Every explanation has a `shop` and a
// `computer` version, each in `en` and `ta`, and the page shows the one that matches the picture.
const words = (en, ta) => ({ en, ta })

export const typesIntro = {
  title: 'Three things you must decide',
  text: words(
    'Whoever keeps everything in a long list must decide three things. Where does a new one go, if there are many lists? What happens to the old ones? And what if a reader stops in the middle? For cricket scores the answer is not the same as for votes or prices. That is why there are different types. Pick one, and see its good day and its bad day.',
    'Ellathaiyum neela list la vecha, moonu vishayam mudivu pannanum. Neraya list irundha, pudhusu edhula pogum? Pazhayadhu enna aagum? Padikuravanga naduvula ninnu pona enna aagum? Cricket score-ku oru badhil na, vote-kum vilaikum vera badhil. Adhanala thaan ivlo types. Onna select panni, adhoda nalla naal, ketta naal rendaiyum paaru.'),
}

export const typeGroups = [
  {
    title: 'Where does a new one go?',
    types: [
      {
        id: 'key', name: 'Same match, same paper', tech: 'Partition by key',
        good: {
          shop: words(
            'There are three matches, and all three are equally quick. Each match has its own paper, and each helper reads one paper. All balls of a match come one after the other, in the right order. No helper gets behind.',
            'Moonu match, moonum ore speed. Ovvoru match-kum thani paper, ovvoru helper-um oru paper padikuranga. Oru match oda ball ellam onnu pinnadi onna, correct varisaila varudhu. Endha helper-um pin thangala.'),
          computer: words(
            'There are three matches, and all three send equally many events. The key is the match number, so each match has its own partition here. All events of a match are read in the right order. No consumer gets behind.',
            'Moonu match, moonum ore alavu event anuppudhu. Key match number, so inga ovvoru match-kum thani partition. Oru match oda event ellam correct varisaila padikapadudhu. Endha consumer-um pin thangala.'),
        },
        bad: {
          shop: words(
            'Match 1 is very quick today, and the other two are slow. So most of the balls go to paper 1. Its helper cannot keep up, and more and more balls wait there. The other two helpers mostly have nothing to do, but a match may not change its paper.',
            'Inaiku match 1 romba vegam, matha rendum slow. So mukkalvaasi ball paper 1 ku thaan pogudhu. Andha helper-aala mudiyala, anga padikaadha ball yeritte pogudhu. Matha rendu helper mukkalvaasi neram summa irukanga, aana oru match than paper-a maatha koodadhu.'),
          computer: words(
            'Match 1 sends very many events today, and the other two send few. So most of the events go to partition 1. Its consumer cannot keep up, and the lag grows. The other two consumers mostly have nothing to do. This is called a hot partition.',
            'Inaiku match 1 romba neraya event anuppudhu, matha rendum konjam thaan. So mukkalvaasi event partition 1 ku thaan pogudhu. Andha consumer-aala mudiyala, lag yeritte pogudhu. Matha rendu consumer mukkalvaasi neram summa iruku. Idhuku peru hot partition.'),
        },
        gain: {
          shop: words('The balls of one match stay in the right order.', 'Oru match oda ball ellam correct varisaila irukum.'),
          computer: words('Events with the same key stay in the right order.', 'Ore key irukura event ellam correct varisaila irukum.'),
        },
        cost: {
          shop: words('If one match is much quicker, its helper gets too much work, and the other helpers cannot take it over.', 'Oru match mattum romba vegam na, adhoda helper-ku velai romba adhigam aagum. Matha helpers adha eduthuka mudiyadhu.'),
          computer: words('One key with very many events can overload its partition, and more consumers do not help there.', 'Oru key-ku mattum romba neraya event vandha, andha partition-aala mudiyadhu. Consumer add pannalum adhuku help aagadhu.'),
        },
        when: {
          shop: words('It matters what came first and what came next.', 'Edhu mudhal, edhu adutha nu mukkiyam na.'),
          computer: words('The order matters for each customer, order or ride.', 'Ovvoru customer, order, illana ride-kum varisai mukkiyam na.'),
        },
        real: {
          shop: words('A clinic with a file for each patient. All visits of one person are in the same file, one after the other.', 'Clinic la ovvoru patient-kum oru file. Oruthar vandha ella thadavaiyum adhe file la, onnu pinnadi onna irukum.'),
          computer: words('A cab app. The key is the number of the ride, so the car moves on the map in the right order.', 'Oru cab app. Key ride number, so map la car correct varisaila nagarum.'),
        },
      },
      {
        id: 'turn', name: 'Turn by turn', tech: 'No key (spread evenly)',
        good: {
          shop: words(
            'The customers vote: Will the red team or the blue team win? Divya writes the votes on three papers in turn: 1, 2, 3, then 1 again. Each helper counts one paper, and the board shows all votes together. Each paper gets the same number, and for votes the order is not important.',
            'Red team jeyikuma, blue team jeyikuma nu customers vote podranga. Divya vote-a moonu paper la mura vechu ezhudhuranga: 1, 2, 3, apram marubadiyum 1. Aaluku oru paper ennuranga, board la ella vote-um serndhu theriyum. Ovvoru paper-kum ore alavu, vote-ku varisai mukkiyam illa.'),
          computer: words(
            'The app takes votes: Will the red team or the blue team win? The events have no key, so they go to the three partitions in turn: 1, 2, 3, then 1 again. Each consumer counts one partition, and the screen shows all votes together. Each partition gets the same number, and for votes the order is not important.',
            'Red team jeyikuma, blue team jeyikuma nu app la vote. Event-ku key illa, so moonu partition-kum mura vechu pogudhu: 1, 2, 3, apram marubadiyum 1. Ovvoru consumer-um oru partition-a ennudhu, screen la ella vote-um serndhu theriyum. Ovvoru partition-kum ore alavu, vote-ku varisai mukkiyam illa.'),
        },
        bad: {
          shop: words(
            'Now Divya writes the score of one match, such as 10, then 16, then 20, on the three papers in turn. All three helpers change the same board. The second helper is slow today and comes with an old score. So the board goes back, from 20 to 16.',
            'Ippo Divya ore match oda score-a, 10, apram 16, apram 20 nu, moonu paper la mura vechu ezhudhuranga. Moonu helper-um ore board-a thaan maathuranga. Rendavadhu helper inaiku slow, pazhaya score-oda varanga. So board pinnadi pogudhu, 20 la irundhu 16 ku.'),
          computer: words(
            'Now the events are the score of one match, such as 10, then 16, then 20. They go to the three partitions in turn, and all three consumers change the same number. The second consumer is slow and comes with an old score. So the number goes back, from 20 to 16.',
            'Ippo event ellam ore match oda score: 10, apram 16, apram 20. Adhu moonu partition-kum mura vechu pogudhu, moonu consumer-um ore number-a thaan maathudhu. Rendavadhu consumer slow, pazhaya score-oda varudhu. So number pinnadi pogudhu, 20 la irundhu 16 ku.'),
        },
        gain: {
          shop: words('Every paper gets the same amount of work.', 'Ella paper-kum ore alavu velai.'),
          computer: words('Every partition gets about the same number of events.', 'Ella partition-kum kitta thatta ore alavu event.'),
        },
        cost: {
          shop: words('Nobody knows the right order between two papers.', 'Rendu paper-ku naduvula edhu mudhal nu yaarukum theriyadhu.'),
          computer: words('There is no sure order between two partitions.', 'Rendu partition-ku naduvula varisai urudhi illa.'),
        },
        when: {
          shop: words('Each slip counts for itself, and the order is not important.', 'Ovvoru slip-um thani thani, varisai mukkiyam illa na.'),
          computer: words('Each event counts for itself, and there are very many of them.', 'Ovvoru event-um thani thani, adhuvum romba neraya varudhu na.'),
        },
        real: {
          shop: words('Counting votes in a school election. The papers go to three tables, and at the end the numbers are added.', 'School election la vote ennuradhu. Paper ellam moonu table-ku pogum, kadaisila number-a kootiduvanga.'),
          computer: words('A website that counts how many people open each page.', 'Ovvoru page-aiyum ethana per open panranga nu ennura website.'),
        },
      },
    ],
  },
  {
    title: 'What happens to the old ones?',
    types: [
      {
        id: 'time', name: 'Cut off the oldest', tech: 'Retention by time or size',
        good: {
          shop: words(
            'The wall has room for four rows. When a new row starts, Divya cuts off the oldest one. Arun, Banu and Chitra are quick today, and they have read the old row long before. So the wall is never too full, and all boards are right.',
            'Suvathula naalu row-ku edam. Pudhu row aarambikum bodhu, Divya romba pazhaya row-a vetti eduthuduvanga. Arun, Banu, Chitra inaiku fast, andha pazhaya row-a eppovo padichutanga. So suvaru nirambi vazhiyadhu, ella board-um correct.'),
          computer: words(
            'The log keeps at most 24 events. When it is full, a whole block of the oldest ones is deleted. Runs, Outs and Sixes are quick today, and they have read the old events long before. So the log never gets too big, and all numbers are right.',
            'Log maximum 24 event vechukum. Adhu full aana, romba pazhaya event oru block-a delete aagum. Runs, Outs, Sixes inaiku fast, andha pazhaya event-a eppovo padichuduchu. So log romba perusa aagadhu, ella number-um correct.'),
        },
        bad: {
          shop: words(
            'Today Divya keeps only two rows on the wall, and Arun is away for a very long time. When he comes back, his next ball is cut off. He can only start at the oldest ball on the wall. The runs in between are missing, and his board stays too low.',
            'Inaiku Divya suvathula rendu row mattum thaan vechukuranga, Arun romba neram kadaila illa. Thirumbi vandhu paatha, avanga adutha ball-a vettiyachu. Suvathula irukuradhulaye romba pazhaya ball la irundhu thaan aarambika mudiyum. Naduvula pona run kidaikala, so board kammiyave iruku.'),
          computer: words(
            'The log keeps at most 12 events, and Runs is down for a very long time. When it is up again, its next event is deleted. At best, it can start at the oldest event that is left. The runs in between are missing, and its number stays too low.',
            'Log maximum 12 event thaan vechukum, Runs romba neram down. Marubadi up aagi paatha, adhoda adutha event delete aagiduchu. Best case la, irukuradhulaye pazhaya event la irundhu aarambika mudiyum. Naduvula pona run kidaikala, so number kammiyave iruku.'),
        },
        gain: {
          shop: words('The paper never needs more room than you have.', 'Unkitta irukura edathuku mela paper pogave pogadhu.'),
          computer: words('The log does not grow for ever, and you know how much space it needs.', 'Log valandhutte pogadhu, evlo edam venum nu unaku theriyum.'),
        },
        cost: {
          shop: words('Who is away too long misses something, and nobody tells Divya to wait.', 'Romba neram illadhavangaluku konjam miss aagum. Avangalukaaga Divya wait panna maatanga.'),
          computer: words('A consumer that is down too long misses events. The log does not wait for it.', 'Romba neram down-a irukura consumer-ku event miss aagum. Log adhukaaga wait pannadhu.'),
        },
        when: {
          shop: words('Old balls soon become useless, and nobody is away for long.', 'Pazhaya ball seekirama use illama poidum, yaarum romba neram illama poga maatanga na.'),
          computer: words('Old events soon become useless. Many tools do it like this if you change nothing.', 'Pazhaya event seekirama use illama poidum na. Nee edhuvum maathala na, neraya tool ippadi thaan seiyum.'),
        },
        real: {
          shop: words('Old newspapers at home. They stay for a month, read or not, and then they are sold by weight.', 'Veetla irukura pazhaya newspaper. Padichalum padikalanaalum oru maasam irukum, apram edaiku poturuvom.'),
          computer: words('An app that shows where your bus is. Nobody needs the places from last week.', 'Un bus enga iruku nu kaatura app. Pona vaaram bus irundha edam yaarukum vendam.'),
        },
      },
      {
        id: 'last', name: 'Keep only the last one of each name', tech: 'Log compaction',
        good: {
          shop: words(
            'Now each slip on the paper has a name and all runs of this player so far: “Kumar 4”, later “Kumar 12”. From time to time Divya takes out the older slips of each name. The last one always stays. A new reader comes, reads only two slips, and has the right runs of both players.',
            'Ippo paper la ovvoru slip-layum oru peru, andha player idhu varaikum adicha ella run-um irukum: “Kumar 4”, apram “Kumar 12”. Appo appo Divya ovvoru peroda pazhaya slip-a eduthuduvanga. Kadaisi slip eppovum irukum. Pudhu aal vandhu, rendu slip mattum padichu, rendu player oda run-um correct-a therinjikuranga.'),
          computer: words(
            'Now the key of each event is a player, and the value is all runs so far: “Kumar 4”, later “Kumar 12”. From time to time the older events of each key are deleted. The last one always stays. A new consumer starts, reads only two events, and has the right runs of both players.',
            'Ippo ovvoru event oda key oru player, value idhu varaikum adicha ella run-um: “Kumar 4”, apram “Kumar 12”. Appo appo ovvoru key oda pazhaya event delete aagum. Kadaisi event eppovum irukum. Pudhu consumer aarambichu, rendu event mattum padichu, rendu player oda run-um correct-a vechukudhu.'),
        },
        bad: {
          shop: words(
            'Here each slip has only the runs of one ball: “Kumar +4”, later “Kumar +1”. Divya takes out the older slips again. A new reader adds up what is left, and gets only 1 run for Kumar. The other runs were on the slips that are gone.',
            'Inga ovvoru slip-layum oru ball oda run mattum thaan: “Kumar +4”, apram “Kumar +1”. Divya marubadiyum pazhaya slip-a eduthuduranga. Pudhu aal irukuradha kootina, Kumar-ku 1 run thaan varudhu. Matha run ellam edutha slip la irundhuchu.'),
          computer: words(
            'Here each event has only the runs of one ball: “Kumar +4”, later “Kumar +1”. The older events of each key are deleted again. A new consumer adds up what is left, and gets only 1 run for Kumar. The other runs were in the deleted events.',
            'Inga ovvoru event-layum oru ball oda run mattum thaan: “Kumar +4”, apram “Kumar +1”. Ovvoru key oda pazhaya event marubadiyum delete aagudhu. Pudhu consumer irukuradha kootina, Kumar-ku 1 run thaan varudhu. Matha run ellam delete aana event la irundhuchu.'),
        },
        gain: {
          shop: words('The paper stays short, and still nobody is missing on it.', 'Paper chinnadhave irukum, aanaalum yaar perum vidupadadhu.'),
          computer: words('The log stays small, and still has the newest value of every key.', 'Log chinnadhave irukum, aanaalum ella key-kum pudhu value irukum.'),
        },
        cost: {
          shop: words('You cannot see any more how it was before.', 'Munnadi eppadi irundhuchu nu ini paaka mudiyadhu.'),
          computer: words('The older values are gone, so you cannot see how a value changed.', 'Pazhaya value poidum. So oru value eppadi maarichu nu paaka mudiyadhu.'),
        },
        when: {
          shop: words('Each slip says everything about its name, and only the newest one counts.', 'Ovvoru slip-um andha peru pathi muzhusa sollum, pudhusu mattum thaan mukkiyam na.'),
          computer: words('Each event has the whole value of its key, and only the newest one counts.', 'Ovvoru event-layum key oda muzhu value irukum, pudhusu mattum thaan mukkiyam na.'),
        },
        real: {
          shop: words('The price board of a vegetable shop. A new price for onions comes, and the old one is wiped off.', 'Kaai kadaila irukura price board. Vengayathuku pudhu vilai vandha, pazhaya vilaiya azhichuduvanga.'),
          computer: words('A shopping app that tells its other programs the address of each customer. Only the newest address counts.', 'Oru shopping app, ovvoru customer oda address-a than matha program-kum sollum. Pudhu address mattum thaan mukkiyam.'),
        },
      },
      {
        id: 'all', name: 'Keep everything', tech: 'Unlimited retention',
        good: {
          shop: words(
            'Divya cuts off nothing. Late in the match a customer asks, “How many fours?” Nobody counted them. Chitra puts a clip on ball 1, which is still there, and counts. Her answer is right for the whole match.',
            'Divya edhaiyum vettala. Match mudiya pora nerathula oru customer, “Ethana four?” nu kekuranga. Adha yaarum ennala. Ball 1 innum angaye iruku, so Chitra anga oru clip pottu ennuranga. Avanga badhil muzhu match-kum correct.'),
          computer: words(
            'The log deletes nothing. Late in the match the app must show the fours too. A new service, Fours, starts at event 1, which is still there, and counts. Its number is right for the whole match.',
            'Log edhaiyum delete pannadhu. Match mudiya pora nerathula app la four-um kaatanum. Fours nu oru pudhu service, event 1 la irundhu aarambichu ennudhu, adhu innum angaye iruku. Adhoda number muzhu match-kum correct.'),
        },
        bad: {
          shop: words(
            'The paper is from many matches now. It covers the wall, and lies on the tables and the benches. The customers have no place to sit. Grandfather wants to read from ball 1, but it takes very long, and he is still far from the end.',
            'Ippo neraya match oda paper serndhuduchu. Suvaru full, table mela, bench mela ellam paper. Customers-ku ukkaara edam illa. Thatha ball 1 la irundhu padika paakuranga, aana romba neram aagudhu, innum kadaisiku romba dhooram.'),
          computer: words(
            'The log is from many matches now. It fills one disk after the other, and hardly any space is left. The service Story wants to read from event 1, but it takes very long, and it is still far from the end.',
            'Ippo log la neraya match serndhuduchu. Onnu pinnadi onna disk ellam niraiyudhu, edam konjam thaan micham. Story service event 1 la irundhu padika paakudhu, aana romba neram aagudhu, innum kadaisiku romba dhooram.'),
        },
        gain: {
          shop: words('You can answer every new question about the past.', 'Nadandhadha pathi endha pudhu kelvikum badhil solla mudiyum.'),
          computer: words('A new service can always start at the very first event.', 'Pudhu service eppovum mudhal event la irundhu aarambikalam.'),
        },
        cost: {
          shop: words('The paper needs more and more room, and it takes long to read it all.', 'Paper-ku edam adhigama venum, ellathaiyum padika romba neram aagum.'),
          computer: words('It needs more and more space on disks, and a full replay takes long. Private data of people may not always be kept for ever.', 'Disk la edam adhigama venum, muzhu replay romba neram aagum. Oruthar oda private data-va eppovum ippadi vechuka mudiyadhu.'),
        },
        when: {
          shop: words('Old things may never get lost.', 'Pazhayadhu eppovume tholaiya koodadhu na.'),
          computer: words('The history itself is important, and you can pay for the space.', 'Nadandha history-e mukkiyam, andha edathuku selavu panna mudiyum na.'),
        },
        real: {
          shop: words('A school that keeps the marks of every year. Even after twenty years you can ask for yours.', 'Ella varusha mark-aiyum vechirukura school. Irubadhu varusham kazhichum un mark-a kekalam.'),
          computer: words('A money app that can show each payment since the first day.', 'Mudhal naal la irundhu ovvoru payment-aiyum kaatura oru panam app.'),
        },
      },
    ],
  },
  {
    title: 'What if a reader stops in the middle?',
    types: [
      {
        id: 'first', name: 'Move the clip, then work', tech: 'At most once',
        good: {
          shop: words(
            'Chitra rings a bell for each six. She moves her clip first, and rings after that. Once she is called away in between. Deepak takes over at the clip, so this six gets no bell. Nobody minds, and no six ever gets two bells.',
            'Ovvoru six-kum Chitra bell adikuranga. Mudhal-la clip-a nagathuvanga, apram thaan bell. Oru thadava naduvula avangala yaaro koopiduranga. Deepak clip irukura edathula irundhu thodarndhutanga, so andha six-ku bell illa. Adhu paravala, endha six-kum rendu bell varadhu.'),
          computer: words(
            'The service Bell makes a sound on your phone for each six. It saves its offset first, and makes the sound after that. Once it stops in between. Another copy goes on at the saved offset, so this six gets no sound. Nobody minds, and no six ever makes two sounds.',
            'Ovvoru six-kum Bell service un phone la oru sound podum. Mudhal-la offset-a save pannum, apram thaan sound. Oru thadava naduvula adhu ninnuduchu. Innoru copy, save aana offset la irundhu thodarudhu, so andha six-ku sound illa. Adhu paravala, endha six-kum rendu sound varadhu.'),
        },
        bad: {
          shop: words(
            'Arun works like this for the runs. He moves his clip behind a four, and is called away before he adds it. Deepak takes over at the clip. Nobody adds this four any more, and the board stays 4 runs too low.',
            'Arun run-kum ippadiye seiyuranga. Oru four-a thaandi clip-a nagathitanga, aana adha kootradhuku munnadi yaaro koopiduranga. Deepak clip irukura edathula irundhu thodaruranga. Andha four-a ini yaarum kootala, so board la 4 run kammiyave iruku.'),
          computer: words(
            'Runs works like this too. It saves its offset behind a four, and stops before it adds it. Another copy goes on at the saved offset. Nobody adds this four any more, and the number stays 4 too low.',
            'Runs service-um ippadiye seiyudhu. Oru four-a thaandi offset-a save pannuduchu, aana adha kootradhuku munnadi ninnuduchu. Innoru copy, save aana offset la irundhu thodarudhu. Andha four-a ini yaarum kootala, so number la 4 kammiyave iruku.'),
        },
        gain: {
          shop: words('Nothing is done twice.', 'Edhuvum rendu thadava nadakadhu.'),
          computer: words('No event is worked on twice, and it is simple.', 'Endha event-kum rendu thadava velai nadakadhu, idhu simple-um kooda.'),
        },
        cost: {
          shop: words('If a reader goes in the middle, one ball can get lost.', 'Padikuravanga naduvula pona, oru ball vidupadalam.'),
          computer: words('If a consumer stops in the middle, some events are never worked on.', 'Consumer naduvula ninna, sila event-ku velaiye nadakadhu.'),
        },
        when: {
          shop: words('One less is fine, but two times is annoying.', 'Onnu koranja paravala, aana rendu thadava vandha erichal na.'),
          computer: words('A lost event does no harm, but a double one does.', 'Oru event tholanja paravala, aana rendu thadava vandha thappu na.'),
        },
        real: {
          shop: words('Cricket on the radio. If you miss a sentence, nobody says it again, and you still enjoy the match.', 'Radio la cricket. Oru varthai miss aana, marubadi solla maatanga. Aanaalum match-a rasichu kekalam.'),
          computer: words('The small hearts that fly over a live video. If one is missing, nobody sees it.', 'Live video mela parakura chinna heart. Onnu varala na, yaarukum theriyadhu.'),
        },
      },
      {
        id: 'after', name: 'Work, then move the clip', tech: 'At least once',
        good: {
          shop: words(
            'Banu has a list with the names of all players. When somebody is out, Divya writes the name on the paper too. Banu puts a line through the name, and then moves her clip. Once she is called away in between. Deepak takes over at the clip and puts a line through the same name again. The list is still right.',
            'Banu kitta ella player perum irukura oru list iruku. Yaaravadhu out aana, Divya paper la avanga peraiyum ezhudhuvanga. Banu andha peru mela oru kodu pottu, apram clip-a nagathuvanga. Oru thadava naduvula avangala yaaro koopiduranga. Deepak clip irukura edathula irundhu thodarndhu, adhe peru mela marubadi kodu podranga. Appovum list correct thaan.'),
          computer: words(
            'Outs has a list with the names of all players. When somebody is out, the event has the name in it. Outs marks this name as “out”, and then saves its offset. Once it stops in between. Another copy goes on at the saved offset and marks the same name again. The list is still right.',
            'Outs kitta ella player perum irukura oru list iruku. Yaaravadhu out aana, event-laye avanga peru irukum. Outs andha pera “out” nu mark panni, apram offset-a save pannum. Oru thadava naduvula adhu ninnuduchu. Innoru copy, save aana offset la irundhu thodarndhu, adhe pera marubadi mark pannudhu. Appovum list correct thaan.'),
        },
        bad: {
          shop: words(
            'Arun works like this for the runs. He adds a four, and is called away before he moves his clip. Deepak takes over at the clip and adds the same four again. The board stays 4 runs too high.',
            'Arun run-kum ippadiye seiyuranga. Oru four-a kootitanga, aana clip-a nagathuradhuku munnadi yaaro koopiduranga. Deepak clip irukura edathula irundhu thodarndhu, adhe four-a marubadi kooturanga. So board la 4 run adhigamave iruku.'),
          computer: words(
            'Runs works like this too. It adds a four, and stops before it saves its offset. Another copy goes on at the saved offset and adds the same four again. The number stays 4 too high.',
            'Runs service-um ippadiye seiyudhu. Oru four-a kootiduchu, aana offset-a save pannuradhuku munnadi ninnuduchu. Innoru copy, save aana offset la irundhu thodarndhu, adhe four-a marubadi kootudhu. So number la 4 adhigamave iruku.'),
        },
        gain: {
          shop: words('No ball is forgotten.', 'Endha ball-um vidupadadhu.'),
          computer: words('No event is forgotten, even when a consumer stops.', 'Consumer ninnaalum, endha event-um vidupadadhu.'),
        },
        cost: {
          shop: words('If a reader goes in the middle, the same ball can count twice.', 'Padikuravanga naduvula pona, ore ball rendu thadava serndhudalam.'),
          computer: words('The same event can come twice, so the work must be safe to repeat.', 'Ore event rendu thadava varalam. So marubadi senjaalum thappu varadha maari velai irukanum.'),
        },
        when: {
          shop: words('Nothing may be missing, and doing it twice changes nothing.', 'Edhuvum vidupada koodadhu, rendu thadava senjaalum onnum maaradhu na.'),
          computer: words('Most of the time. Kafka works like this if you change nothing.', 'Mukkalvaasi neram idhu thaan. Nee edhuvum maathala na, Kafka ippadi thaan velai seiyum.'),
        },
        real: {
          shop: words('The teacher calls the names in class. If she calls a name twice, you say “Yes” again, and you are still one child.', 'Class la teacher attendance edukuranga. Un pera rendu thadava koopitaalum, marubadi “Yes” solluva, aana nee ore oru aal thaan.'),
          computer: words('A parcel app marks your parcel as “arrived”. If this happens twice, it still says “arrived”.', 'Oru parcel app un parcel-a “arrived” nu mark pannum. Rendu thadava mark pannaalum, “arrived” nu thaan irukum.'),
        },
      },
      {
        id: 'once', name: 'Result and place on one card', tech: 'Exactly once',
        good: {
          shop: words(
            'Arun has no clip now. For each ball he writes a new card with both on it: “29 runs, up to ball 12”. Then he hangs it over the old card. Once he is called away with a card in his hand. The old card still hangs there, so Deepak knows where to go on. The board is always right.',
            'Ippo Arun kitta clip illa. Ovvoru ball-kum oru pudhu card, adhula rendum irukum: “29 run, ball 12 varaikum”. Adha pazhaya card mela maattuvanga. Oru thadava card kaila irukum bodhe avangala yaaro koopiduranga. Pazhaya card innum angaye iruku, so enga irundhu thodaranum nu Deepak-ku theriyum. Board eppovum correct.'),
          computer: words(
            'Runs saves two things together in its database: the number 29, and the offset. Both are saved, or none of them. Once it stops before it saves. The old number and the old offset are still there together, so another copy goes on at the right event. The number is always right.',
            'Runs rendu vishayatha onna database la save pannum: number 29, apram offset. Rendum save aagum, illana rendume aagadhu. Oru thadava save pannuradhuku munnadi adhu ninnuduchu. Pazhaya number-um pazhaya offset-um onnave iruku, so innoru copy correct event la irundhu thodarudhu. Number eppovum correct.'),
        },
        bad: {
          shop: words(
            'Chitra tries this with her bell. But she cannot ring the bell and hang the card in the same moment. She rings, and is called away before the new card hangs. Deepak sees the old card and rings for the same six again. The card is right, but the bell was heard twice.',
            'Chitra idhaiye bell-kum try pannuranga. Aana bell adikuradhum, card maaturadhum ore nerathula seiya mudiyadhu. Bell adichitanga, pudhu card maaturadhuku munnadi yaaro koopiduranga. Deepak pazhaya card-a paathu, adhe six-ku marubadi bell adikuranga. Card correct, aana bell rendu thadava kettuchu.'),
          computer: words(
            'Bell tries this with its sound. But the sound is on your phone, not in the database, so they cannot be saved together. It makes the sound, and stops before it saves. Another copy sees the old offset and makes the same sound again. The saved number is right, but the sound came twice.',
            'Bell service idhaiye sound-kum try pannudhu. Aana sound un phone la, database la illa, so rendaiyum onna save panna mudiyadhu. Sound pottuduchu, save pannuradhuku munnadi ninnuduchu. Innoru copy pazhaya offset-a paathu, adhe sound-a marubadi podudhu. Save aana number correct, aana sound rendu thadava vandhuduchu.'),
        },
        gain: {
          shop: words('Each ball counts one time on the board, also when somebody goes in the middle.', 'Yaaravadhu naduvula ponaalum, board la ovvoru ball-um ore oru thadava thaan serum.'),
          computer: words('Each event counts one time in the result, also when a consumer stops.', 'Consumer ninnaalum, result la ovvoru event-um ore oru thadava thaan serum.'),
        },
        cost: {
          shop: words('Each ball needs a new card, so it is more work. And it does not help for a bell.', 'Ovvoru ball-kum pudhu card, so velai adhigam. Bell maari vishayathuku idhu help pannadhu.'),
          computer: words('It is more work for the program. And it does not help for things outside, such as a mail or a sound.', 'Program-ku velai adhigam. Mail, sound maari velila pogura vishayathuku idhu help pannadhu.'),
        },
        when: {
          shop: words('You add things up, and the result must be right.', 'Nee kooti kanakku podra, result correct-a irukanum na.'),
          computer: words('You add things up, such as money, and the result and the offset can be saved together.', 'Panam maari edhavadhu kootra, result-um offset-um onna save panna mudiyum na.'),
        },
        real: {
          shop: words('A bank passbook. The payment and the new total are printed in the same line.', 'Bank passbook. Potta panamum, pudhu total-um ore line la print aagum.'),
          computer: words('A wallet app that adds up your money from a list of payments.', 'Payment list-a vechu un panatha kootra oru wallet app.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
