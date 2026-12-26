// Every type of sharding: a good day, a bad day, and when to choose it.
// Headings and names are English. Explanations have `en` and `ta`.
const say = (shop, computer) => ({ shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })

export const typesIntro = {
  title: 'Who decides the place?',
  text: {
    en: 'Something must decide where each thing goes: its number, a list, the place it comes from, or what it is. Each way makes something easy and something else hard. The best one depends on what people ask for most. So there is more than one type.',
    ta: 'Ovvonnum enga poganum nu edhavadhu mudivu pannanum: adhoda number, oru list, adhu engirundhu varudhu, illana adhu enna vagai. Ovvoru vazhiyum onna sulabamaakum, innonna kashtamaakum. Makkal adhigama enna kekuranga nu paathu thaan, nalladhu edhu nu solla mudiyum. Adhanaala thaan onnuku mela type iruku.',
  },
}

export const typeGroups = [
  {
    title: 'The number decides',
    types: [
      {
        id: 'range', name: 'Number groups', tech: 'Range sharding',
        good: {
          sim: { rule: 'range', numbers: 'box', rate: 0.5, start: 9, events: [{ at: 2.5, every: 9, do: 'group' }] },
          ...say(
            ['A guide brings the bags of four friends, and has four tokens, one number after another. These numbers belong to the same counter. So the guide with the flag stands in only one line, and gives or gets all four bags there.',
              'Oru guide naalu friends oda bag-a eduthutu varanga, avanga kitta varisaiya naalu token iruku. Indha number ellam ore counter oda pangu. So flag vechiruka guide ore oru line la ninna podhum, naalu bag-um angaye kuduthu vaangikalam.'],
            ['Somebody wants four orders with numbers in a row. These numbers belong to the same database. So the request with the flag asks only one database, and saves or gets all four there.',
              'Oruthar-ku varisaiya naalu order venum. Indha number ellam ore database oda pangu. So flag potta request ore oru database-a kettaa podhum, naalaiyum angaye save panni eduthukalam.']),
        },
        bad: {
          sim: { rule: 'range', rate: 1.4, start: 10, old: true, oldFor: 30, patience: 6, stay: 17 },
          ...say(
            ['The tokens count up, and each new number is in the last group. So everybody goes to Counter 3. Its line grows, its shelf gets full, and some give up and leave. The other two counters are nearly empty.',
              'Token varisaiya yerikitte pogudhu, ovvoru pudhu number-um kadaisi group la thaan. So ellarum Counter 3 ku poranga. Line perusu, shelf full, sila per kelambidranga. Matha rendu counter-um kitta thatta kaali.'],
            ['The numbers count up, and each new one is in the last group. So every new order goes to Database 3. Its line grows, its disk gets full, and some requests fail. The other two databases are nearly empty.',
              'Number varisaiya yerikitte pogudhu, ovvoru pudhu number-um kadaisi group la thaan. So ella pudhu order-um Database 3 ku pogudhu. Line perusu, disk full, sila request fail aagudhu. Matha rendu database-um kitta thatta kaali.']),
        },
        gain: say(
          ['Numbers that follow each other are together. And a new counter can take the next group, so no bag has to move.', 'Adutha adutha number ellam onna irukum. Pudhu counter adutha group-a eduthukalam, so endha bag-um maara vendam.'],
          ['Rows that follow each other are together, such as all orders of one day. And a new database can take the next group.', 'Adutha adutha row ellam onna irukum, udharanathuku oru naaloda ella order-um. Pudhu database adutha group-a eduthukalam.']),
        cost: say(
          ['If the numbers count up, one counter gets all the new bags.', 'Number varisaiya yerina, ore counter-ke ella pudhu bag-um pogum.'],
          ['If the key counts up, one database gets all the new rows. It becomes a hot shard.', 'Key varisaiya yerina, ore database-ke ella pudhu row-um pogum. Adhu hot shard aagidum.']),
        when: say(
          ['People often want things that follow each other, and the new numbers do not all come from the same group.', 'Makkal adikadi varisaiya irukuradha kekuranga, pudhu number ellam ore group la irundhu varala na.'],
          ['You often ask for a part from here to there, such as names from A to C, and new keys are spread over all groups.', 'Inga irundhu anga varaikum nu adikadi kekuranga na, udharanathuku A to C names, apram pudhu key ellam pala group la varudhu na.']),
        real: say(
          ['Exam halls: 1 to 40 sit in Room 1, and 41 to 80 sit in Room 2.', 'Exam hall: 1 to 40 Room 1 la, 41 to 80 Room 2 la ukkaruvanga.'],
          ['An app for a hospital that keeps the visits of each year together, because doctors ask for a whole year.', 'Hospital app, ovvoru varushathoda visit-aiyum onna vechukum. Doctor oru mulu varushatha kekkuradhala.']),
      },
      {
        id: 'hash', name: 'Take turns', tech: 'Hash sharding',
        good: {
          sim: { rule: 'hash', rate: 1.15, start: 14 },
          ...say(
            ['The tokens count up, and still nobody has to worry. The next number always belongs to another counter. All three counters have the same work, the lines stay short, and every shelf has free places.',
              'Token varisaiya yerinaalum prachanai illa. Adutha number eppavum vera counter oda pangu. Moonu counter-kum ore alavu vela, line chinnadhu, ovvoru shelf laiyum edam iruku.'],
            ['The numbers count up, and still there is no hot shard. Here the hash sends the next number to another database. All three have the same work, the lines stay short, and every disk has free space.',
              'Number varisaiya yerinaalum hot shard varala. Inga hash adutha number-a vera database-ku anuppudhu. Moonukum ore alavu vela, line chinnadhu, ovvoru disk laiyum edam iruku.']),
        },
        bad: {
          sim: { rule: 'hash', rate: 0.5, start: 9, patience: 25, events: [{ at: 2.5, every: 9, do: 'group' }] },
          ...say(
            ['A guide brings the bags of four friends, with four numbers, one after another. But numbers that follow each other are at different counters. So the guide with the flag must stand in three lines, one after another, to give the bags and again to get them back.',
              'Oru guide naalu friends oda bag-a eduthutu varanga, varisaiya naalu number. Aana varisaiya irukura number ellam vera vera counter la iruku. So flag vechiruka guide onnuku apram onna moonu line la nikkanum, bag kudukavum, thirumba vaangavum.'],
            ['Somebody wants four orders with numbers in a row. But the hash has put them in different databases. So the request with the flag must ask three databases, to save the orders and again to get them.',
              'Oruthar-ku varisaiya naalu order venum. Aana hash adha vera vera database la pottiruku. So flag potta request moonu database-a kekanum, save pannavum, thirumba edukavum.']),
        },
        gain: say(
          ['The work is shared well, also when the numbers count up.', 'Number varisaiya yerinaalum vela samama pirinjudum.'],
          ['The rows are shared well, also when the key counts up.', 'Key varisaiya yerinaalum row ellam samama pirinjudum.']),
        cost: say(
          ['Numbers that follow each other are far apart. And one more counter means that most bags must move.', 'Varisaiya irukura number ellam pirinju irukum. Innoru counter vandha, mukkalvaasi bag maaranum.'],
          ['A question from here to there goes to all databases. And with this simple sum, one more database means that most rows must move. Consistent hashing makes this smaller.', 'Inga irundhu anga varaikum nu ketta, adhu ella database-kum pogum. Indha sulabamana kanakku la, innoru database vandha mukkalvaasi row maaranum. Consistent hashing idha kammi pannum.']),
        when: say(
          ['People nearly always come with one number, and all counters should have the same work.', 'Makkal eppavum oru number-oda thaan varanga, ella counter-kum ore alavu vela irukanum na.'],
          ['You nearly always ask for one row with its key, such as a user or an order. This is the most common choice.', 'Eppavum key vechu oru row thaan kekura na, udharanathuku oru user illana oru order. Adhigama use aaguradhu idhu thaan.']),
        real: say(
          ['A teacher makes three teams: the children count 1, 2, 3, 1, 2, 3.', 'Teacher moonu team pirikuranga: pasanga 1, 2, 3, 1, 2, 3 nu ennuranga.'],
          ['A chat app that splits its users by their user number.', 'Oru chat app, users-a avanga user number vechu pirikudhu.']),
      },
    ],
  },
  {
    title: 'A list decides',
    types: [
      {
        id: 'list', name: 'Ask the list', tech: 'Directory sharding',
        good: {
          sim: { rule: 'list', shops: 2, room: 3, rate: 0.6, start: 12, events: [{ at: 6, every: 999, do: 'shops', count: 3 }] },
          ...say(
            ['At the door stands a list: which number is at which counter. Then Counter 3 opens. No bag has to move! The list only sends new bags there. Whoever comes back hears the right counter from the list.',
              'Vaasal la oru list iruku: endha number endha counter la iruku nu. Apram Counter 3 thorakudhu. Endha bag-um maara vendam! Pudhu bag-a mattum list anga anuppudhu. Thirumba varravangaluku sariyana counter-a list sollidum.'],
            ['A lookup table knows which order is in which database. Then Database 3 starts. No order has to move! The table only sends new orders there. Whoever asks later gets the right database from the table.',
              'Endha order endha database la iruku nu oru lookup table-ku theriyum. Apram Database 3 start aagudhu. Endha order-um maara vendam! Pudhu order-a mattum table anga anuppudhu. Apram kekuravangaluku sariyana database-a table sollidum.']),
        },
        bad: {
          sim: { rule: 'list', rate: 1.5, start: 12, ask: 0.8, patience: 5 },
          ...say(
            ['Everybody must ask the list first. On a busy day the long line is not at the counters, it is at the list. Some give up and leave there, and the three counters have almost nothing to do.',
              'Ellarum mudhalla list-a kekanum. Busy-ana naal la, periya line counter la illa, list kitta thaan. Sila per angaye kelambidranga, moonu counter-kum kitta thatta velaiye illa.'],
            ['Every request must ask the lookup table first. On a busy day the long line is not at the databases, it is at the table. Some requests fail there, and the three databases have almost nothing to do.',
              'Ovvoru request-um mudhalla lookup table-a kekanum. Busy-ana naal la, periya line database la illa, table kitta thaan. Sila request angaye fail aagudhu, moonu database-kum kitta thatta velaiye illa.']),
        },
        gain: say(
          ['Any bag can be at any counter. A new counter helps at once, and one bag can move without the others.', 'Endha bag-um endha counter laiyum irukalam. Pudhu counter udane udhavum, oru bag-a mattum thaniya maathalam.'],
          ['Any row can be in any database. A new database helps at once, and a very big customer can get one alone.', 'Endha row-um endha database laiyum irukalam. Pudhu database udane udhavum, romba periya customer-ku thaniya onnu kudukalam.']),
        cost: say(
          ['One more stop for everybody. If the list is slow or lost, nobody finds a bag.', 'Ellarukum innoru idathula nikkanum. List slow aana illana tholanja, yaarukum bag kidaikadhu.'],
          ['One more question for each request. If the lookup table is slow or stops, nothing works. So people keep copies of it.', 'Ovvoru request-kum innoru kelvi. Lookup table slow aana illana ninna, edhuvum vela seiyadhu. So adhoda copy vechupanga.']),
        when: say(
          ['The bags are very different, and you want to choose the place for each one yourself.', 'Bag ellam romba vera vera maari iruku, ovvonnukum edatha neeye choose pannanum na.'],
          ['A few customers are much bigger than the rest, and you want to choose the place for each one yourself.', 'Sila customer mathavangala vida romba perusu, ovvorutharkum edatha neeye choose pannanum na.']),
        real: say(
          ['The board at a railway station. It tells for each train which platform it is on.', 'Railway station la irukura board. Endha train endha platform la nu adhu sollum.'],
          ['A billing app for companies. A table says which company is in which database.', 'Company-galuku oru billing app. Endha company endha database la nu oru table sollum.']),
      },
    ],
  },
  {
    title: 'Something else decides',
    types: [
      {
        id: 'gate', name: 'One for each gate', tech: 'Geo sharding',
        good: {
          sim: { rule: 'gate', rate: 1, start: 12 },
          ...say(
            ['The shop has three gates, and each gate has its own counter. People come in and the counter is right there. Nobody walks to another gate, and all three lines stay short.',
              'Kadai-ku moonu gate, ovvoru gate laiyum oru counter. Ulla vandha udane counter anga iruku. Yaarum vera gate-ku nadakka vendam, moonu line-um chinnadhave iruku.'],
            ['The users live in three regions, and each region has its own database. A request finds its data near home. Nothing has to go to another region, and all three lines stay short.',
              'Users moonu region la irukanga, ovvoru region-kum oru database. Request-ku venum-ana data pakkathulaye iruku. Edhuvum vera region-ku poga vendam, moonu line-um chinnadhave iruku.']),
        },
        bad: {
          sim: { rule: 'gate', rate: 1.7, start: 9, share: [1, 1, 12], patience: 6, stay: 17 },
          ...say(
            ['A new bus stop opens at Gate 3, and nearly everybody comes in there. Its line grows, its shelf gets full, and some give up and leave. The other two counters have little to do, and they cannot help.',
              'Gate 3 kitta pudhu bus stop thorandhutanga, kitta thatta ellarum anga thaan varanga. Line perusa aagudhu, shelf full aagudhu, sila per kelambidranga. Matha rendu counter-kum vela kammi, aana avangalaala udhava mudiyala.'],
            ['There is a big feast in Region 3, and nearly all requests come from there. Its line grows, its disk gets full, and some requests fail. The other two databases have little to do, and they cannot help.',
              'Region 3 la periya pandigai, kitta thatta ella request-um anga irundhu thaan varudhu. Line perusa aagudhu, disk full aagudhu, sila request fail aagudhu. Matha rendu database-kum vela kammi, aana adhala udhava mudiyala.']),
        },
        gain: say(
          ['The way is short for everybody. If one gate closes, the others do not notice.', 'Ellarukum vazhi kitta thaan. Oru gate moodinaalum, mathavangaluku theriyave theriyadhu.'],
          ['Answers come from near, so they are quick. And the data can stay in its own country when a law asks for it.', 'Badhil pakkathula irundhu varadhala fast. Sattam kettaa, data andha naatulaye irukalam.']),
        cost: say(
          ['The gates are never equally busy. And you must come back to the gate where your bag is.', 'Ella gate-um ore alavu busy-a irukadhu. Bag irukura gate-ke thirumba varanum.'],
          ['The regions are never equally busy. And when users move to another region, their data is far away or must move too.', 'Ella region-um ore alavu busy-a irukadhu. User vera region-ku pona, avanga data dhoorama irukum, illana adhuvum maaranum.']),
        when: say(
          ['People nearly always come and go through the same gate, and a long walk would be bad.', 'Makkal kitta thatta eppavum ore gate vazhiya thaan vandhu poranga, romba dhooram nadakuradhu kashtam na.'],
          ['Users mostly need the data of their own region, and quick answers are important.', 'Users-ku perumbaalum avanga region data thaan venum, badhil fast-a varanum na.']),
        real: say(
          ['Each part of the town has its own post office, and letters wait in the one near your home.', 'Oorla ovvoru area-kum oru post office. Un letter un veetu pakkathula irukuradhula thaan irukum.'],
          ['A cab app. A ride in Chennai has nothing to do with a ride in Delhi.', 'Cab app. Chennai la pora ride-kum Delhi la pora ride-kum endha sambandhamum illa.']),
      },
      {
        id: 'kind', name: 'One for each kind', tech: 'Functional sharding',
        good: {
          sim: { rule: 'kind', rate: 1, start: 12 },
          ...say(
            ['Counter 1 takes only bags, Counter 2 only helmets, and Counter 3 only umbrellas. Everybody sees at once where to go. Each shelf has just one kind of thing, and the three lines stay short.',
              'Counter 1 la bag mattum, Counter 2 la helmet mattum, Counter 3 la kudai mattum. Enga poganum nu paatha udane theriyum. Ovvoru shelf laiyum ore vagai porul thaan, moonu line-um chinnadhave iruku.'],
            ['Database 1 keeps only users, Database 2 only orders, and Database 3 only photos. The app always knows where to go. Each database has just one kind of data, and the three lines stay short.',
              'Database 1 la users mattum, Database 2 la orders mattum, Database 3 la photos mattum. Enga poganum nu app-ku eppavum theriyum. Ovvoru database laiyum ore vagai data thaan, moonu line-um chinnadhave iruku.']),
        },
        bad: {
          sim: { rule: 'kind', rate: 1.7, start: 9, share: [1, 1, 12], patience: 6, stay: 17 },
          ...say(
            ['It rains, and nearly everybody has an umbrella. All umbrellas belong to Counter 3. Its line grows, its shelf gets full, and some give up and leave. Counter 1 and Counter 2 stand there with little to do.',
              'Mazhai peiyudhu, kitta thatta ellar kitta-um kudai. Kudai ellam Counter 3 oda pangu. Line perusa aagudhu, shelf full aagudhu, sila per kelambidranga. Counter 1, Counter 2 ku vela kammi.'],
            ['It is a wedding day, and nearly everybody sends photos. All photos belong to Database 3. Its line grows, its disk gets full, and some requests fail. Database 1 and Database 2 have little to do.',
              'Kalyana naal, kitta thatta ellarum photo anuppuranga. Photos ellam Database 3 oda pangu. Line perusa aagudhu, disk full aagudhu, sila request fail aagudhu. Database 1, Database 2 ku vela kammi.']),
        },
        gain: say(
          ['It is easy to understand, and each shelf can fit its own things.', 'Purinjukuradhu sulabam, ovvoru shelf-um adhoda porul-ku yetha maari irukalam.'],
          ['It is easy to start with, and each database can fit its own data. Trouble with the photos does not stop the orders.', 'Aarambikuradhu sulabam, ovvoru database-um adhoda data-ku yetha maari irukalam. Photos la prachanai vandhaalum orders nikkadhu.']),
        cost: say(
          ['One kind can still be too much for one counter. Then this rule cannot help any more.', 'Oru vagai mattume oru counter-ku adhigama irukalam. Appo indha rule udhavadhu.'],
          ['One kind can still be too much for one database. And data of two kinds is hard to ask for together.', 'Oru vagai mattume oru database-ku adhigama irukalam. Rendu vagai data-va onna kekuradhum kashtam.']),
        when: say(
          ['There are a few clear kinds, and each of them is small enough for one counter.', 'Theliva sila vagai iruku, ovvonnum oru counter-ku adangum na.'],
          ['The app has clear parts that rarely need each other. Many teams do this first, before they split one table.', 'App la theliva pirinja paguthi iruku, onnuku onnu adhigama thevai illa na. Oru table-a pirikuradhuku munnadi neraya team idha thaan seivanga.']),
        real: say(
          ['A government office: one window for ration cards, another one for the electricity bill.', 'Sarkaar office: ration card-ku oru window, current bill-ku innoru window.'],
          ['A shopping app that keeps its users, its orders and its photos in different databases.', 'Shopping app, users, orders, photos moonaiyum vera vera database la vechukudhu.']),
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
