// Five common types of database, each taught with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
const both = (en, ta) => ({ en, ta })

export const typesIntro = {
  title: 'Not everything fits in one register',
  text: both(
    'A register with columns is good for many things, but not for all. Sometimes every order looks different. Sometimes only speed counts, or too many people write at once, or the ties between people matter most. So there are different types of databases. These five are the ones most people start with. There are also special ones, for example for searching in long texts.',
    'Column potta register neraya vishayathuku nalladhu, aana ellathukum illa. Sila neram ovvoru order-um vera vera maari irukum. Sila neram speed mattum mukkiyam, illana neraya per ore nerathula ezhudhuvanga, illana yaaru yaaruku sondham nu thaan mukkiyam. Adhanala thaan vera vera type. Mukkalvaasi per indha anjula thaan aarambipanga. Periya text kulla thedura maari special-aanadhum iruku.',
  ),
}

export const typeGroups = [
  {
    title: 'How is the data arranged?',
    types: [
      {
        id: 'relational', name: 'A register with columns', tech: 'Relational database (SQL)',
        good: {
          sim: { store: 'two', lines: 6, says: 'two', every: 4.8, look: 0.7 },
          shop: both(
            'There are two pages: one for orders, one for people. The street of Meena is written only once. She moves, the tailor corrects one line, and all her dresses go to the new street.',
            'Rendu page iruku: onnu order-ku, onnu aalungaluku. Meena oda theru oru edathula mattum thaan ezhudhi iruku. Avanga veedu maarina, tailor oru line-a mattum maathuvanga. Ella dress-um pudhu theruvuku pogum.',
          ),
          computer: both(
            'There are two tables: one for orders, one for people. The street of Meena is saved only once. It changes in one row, and every question about her orders gets the new street.',
            'Rendu table iruku: onnu order-ku, onnu aalungaluku. Meena oda street ore oru edathula thaan save aagi iruku. Oru row maarina podhum, avanga order pathi enna kettaalum pudhu street thaan varum.',
          ),
        },
        bad: {
          sim: { store: 'columns', lines: 5, says: 'columns', every: 2.2, look: 0.5, talk: 0.7, tell: 0.9 },
          shop: both(
            'Someone wants lace, someone wants special buttons. The register has no column for that. So the tailor first draws a new column for everyone, and the line waits. Most boxes in it stay empty. After three new columns the page is full, and the tailor starts a new register.',
            'Oruthar lace kekkuranga, innoruthar special button. Register la adhuku column illa. So tailor modhalla ellarukum serthu pudhu column poduvanga, adhu varaikum line wait pannanum. Andha column la mukkalvaasi kattam kaali. Moonu pudhu column aana apram page-la edam illa, tailor pudhu register aarambipanga.',
          ),
          computer: both(
            'One order has lace, another one has special buttons. The table has no column for that. So first the table itself must be changed, and meanwhile the requests wait. Most cells stay empty. After three new columns, the picture starts again.',
            'Oru order la lace, innonnula special button. Table la adhuku column illa. So modhalla table-aye maathanum, adhu varaikum request wait pannanum. Mukkalvaasi cell kaali. Moonu pudhu column aana apram padam modhalla irundhu varum.',
          ),
        },
        gain: {
          shop: both('Each thing is written once, so two pages never disagree. You can ask almost any question.', 'Ovvoru vishayamum oru thadava thaan ezhudhi irukum, so rendu page vera vera solladhu. Kitta thatta endha kelvi venalum kekkalam.'),
          computer: both('Each fact is saved once, so two places never disagree. SQL can answer almost any question, and rules keep wrong data out.', 'Ovvoru vishayamum oru thadava thaan save aagum, so rendu edam vera vera solladhu. SQL la kitta thatta endha kelvi venalum kekkalam, thappana data-va rule thadukum.'),
        },
        cost: {
          shop: both('You must plan the columns first. A change later means work for the whole register.', 'Column ellam munnadiye yosikanum. Apram maathina, mothha register-kum velai.'),
          computer: both('You must plan the tables first, and later changes need care. One table on many machines is hard.', 'Table ellam munnadiye yosikanum, apram maathurapo kavanam venum. Oru table-a neraya machine la pirikuradhu kashtam.'),
        },
        when: {
          shop: both('All orders look alike, and mistakes are not allowed.', 'Ella order-um ore maari irundhu, thappu nadakave koodadhu na.'),
          computer: both('The data has a clear shape and must be right, such as money, orders and marks. It is the usual first choice.', 'Data-ku thelivana amaippu irundhu, adhu sariya irundhe aaganum na: kaasu, order, mark maari. Mukkalvaasi modhal choice idhu thaan.'),
        },
        real: {
          shop: both('The admission register of a school. Every child is one line, with a number, a name and a class.', 'School oda admission register. Ovvoru kozhandhaikum oru line: number, per, class.'),
          computer: both('Train tickets. One table for trains, one for seats, one for passengers.', 'Train ticket. Train-ku oru table, seat-ku oru table, passenger-ku oru table.'),
        },
      },
      {
        id: 'document', name: 'A folder for each order', tech: 'Document database',
        good: {
          sim: { store: 'folders', lines: 6, says: 'folders', every: 3.6 },
          shop: both(
            'Every order has its own folder. One has a note about lace, another one about buttons, and some have no extra note. Nobody has to draw a column first. Each new order goes in at once.',
            'Ovvoru order-kum thani folder. Onnula lace pathi irukum, innonnula button pathi, sila folder la extra edhuvum irukadhu. Column poda vendiya velai illa. Pudhu order vandha udane ulla poidum.',
          ),
          computer: both(
            'Every order is one document. One has a field for lace, another one for buttons, and some have no extra field. The other documents do not change. Each new order is saved at once.',
            'Ovvoru order-um oru document. Onnula lace nu oru field irukum, innonnula button nu, sila document la extra field-e irukadhu. Matha document edhuvum maaradhu. Pudhu order udane save aagum.',
          ),
        },
        bad: {
          sim: { store: 'copies', lines: 6, says: 'copies', every: 3.4, look: 0.8 },
          shop: both(
            'The street is written in every folder. Meena has two orders, and she moves. The tailor corrects only one folder. The other one still says the old street, so that dress goes to the wrong street, until somebody corrects every folder.',
            'Ovvoru folder la-yum theru ezhudhi iruku. Meena-ku rendu order, avanga veedu maaritanga. Tailor oru folder-a mattum maathuranga. Innonnula innum pazhaya theru thaan, so andha dress thappana theruvuku pogudhu. Yaaravadhu ella folder-aiyum maathura varaikum idhu thaan.',
          ),
          computer: both(
            'The street is saved in every document. Meena has two orders, and she moves. The program changes only one document. The other one still has the old street, so the answer is wrong, until the program changes every copy.',
            'Ovvoru document la-yum street save aagi iruku. Meena-ku rendu order, avanga veedu maaritanga. Program oru document-a mattum maathudhu. Innonnula innum pazhaya street thaan, so badhil thappa varudhu. Ella copy-aiyum maathura varaikum idhu thaan.',
          ),
        },
        gain: {
          shop: both('Every order can look different, and one folder has everything about it.', 'Ovvoru order-um vera maari irukalam, adha pathi ellame ore folder la irukum.'),
          computer: both('Every document can look different, and one read gives you everything about it.', 'Ovvoru document-um vera maari irukalam, oru thadava padicha adha pathi ellam kidaikum.'),
        },
        cost: {
          shop: both('The same words are in many folders. A change must be made in each of them.', 'Adhe vishayam neraya folder la irukum. Maathina ella folder la-yum maathanum.'),
          computer: both('The same data is often saved in many documents. The program must change each copy.', 'Adhe data neraya document la save aagi irukum. Program ovvoru copy-aiyum maathanum.'),
        },
        when: {
          shop: both('The orders are very different from each other, and you mostly need one whole order.', 'Order ellam onnukonnu romba vera maari irundhu, mukkalvaasi oru order muzhusa thevai na.'),
          computer: both('The things you save have different fields, and you mostly read one whole thing at a time.', 'Save pannura vishayam ellam vera vera field-oda irundhu, mukkalvaasi onna muzhusa padipa na.'),
        },
        real: {
          shop: both('The folder of a patient at a doctor. Each one has other papers inside.', 'Doctor kitta irukura patient folder. Ovvonnula-yum vera vera paper irukum.'),
          computer: both('The products of a shopping app. A phone has a battery, a shirt has a size.', 'Shopping app la irukura product. Phone-ku battery irukum, shirt-ku size irukum.'),
        },
      },
      {
        id: 'keyvalue', name: 'A token for each bag', tech: 'Key-value database',
        good: {
          sim: { store: 'hooks', says: 'tokens', every: 2.4, talk: 0.6, look: 0.3, tell: 0.9 },
          shop: both(
            'Finished dresses hang in bags, and each hook has a number. You show your token, and the tailor takes the bag from that hook. Nobody looks into the other bags. It takes only a moment. Then a helper brings the next finished dress, and it hangs there.',
            'Thechu mudicha dress ellam bag la thongudhu, ovvoru hook-kum oru number. Un token-a kaatina, tailor andha hook la irukura bag-a edupanga. Matha bag-a yaarum paaka maatanga. Oru nimisham kooda aagadhu. Apram helper adutha dress-a kondu varuvanga, adhu adhe hook la thongum.',
          ),
          computer: both(
            'Every value has a key. The app sends the key, and the database gives back the value for it. It does not look at any other value. It takes only a moment. The app can also save a new value under the same key.',
            'Ovvoru value-kum oru key iruku. App key-a anuppum, database adhuku uriya value-a kudukum. Matha value edhaiyum paakadhu. Oru nodi thaan aagum. App adhe key la pudhu value-um save pannalam.',
          ),
        },
        bad: {
          sim: { store: 'hooks', says: 'noToken', every: 1.8, look: 0.5 },
          shop: both(
            'Today everyone has lost the token. “It is a red shirt”, says one of them. The numbers do not help with that. So the tailor opens bag after bag, and the line gets long.',
            'Inaiku ellarum token-a tholachutanga. “Adhu oru red shirt” nu oruthar solraanga. Adhuku number udhavadhu. So tailor bag mela bag-a thirandhu paakuranga, line perusa aagudhu.',
          ),
          computer: both(
            'Today nobody knows the key. “Which one is a red shirt?”, asks the app. The keys do not help with that. So the database reads value after value, and the line gets long.',
            'Inaiku yaarukum key theriyadhu. “Endha value red shirt?” nu app kekkudhu. Adhuku key udhavadhu. So database value mela value-a padikudhu, line perusa aagudhu.',
          ),
        },
        gain: {
          shop: both('Nothing is faster than one number and one hook.', 'Oru number, oru hook. Idha vida vegama edhuvum illa.'),
          computer: both('It is very fast and very simple. Many of them keep the values in memory.', 'Romba vegam, romba simple. Neraya key-value database value-a memory la vechukum.'),
        },
        cost: {
          shop: both('Without the token, the tailor cannot help you quickly.', 'Token illana, tailor-ala seekiram udhava mudiyadhu.'),
          computer: both('You need the key. Questions about what is inside the values are slow, or not possible. A value that is only in memory can be lost when the power goes off.', 'Key kattayam venum. Value kulla enna iruku nu ketta romba neram aagum, illana mudiyave mudiyadhu. Memory la mattum irukura value, power pona poidum.'),
        },
        when: {
          shop: both('Everyone comes with a number, and speed counts.', 'Ellarum number-oda varuvanga, speed mukkiyam na.'),
          computer: both('You always know the key, and it must be fast.', 'Eppovum key theriyum, romba vegama venum na.'),
        },
        real: {
          shop: both('The shoe stand at a temple. You give the token, and you get your shoes.', 'Kovil la irukura seruppu stand. Token kudutha, un seruppu kidaikum.'),
          computer: both('Staying logged in. The app sends a long number, and the server finds out who you are.', 'Login-la irukuradhu. App oru periya number anuppum, adha vechu nee yaaru nu server kandupidikum.'),
        },
      },
      {
        id: 'widecolumn', name: 'A notebook for each street', tech: 'Wide-column database',
        good: {
          sim: { store: 'streets', says: 'streets', desks: 4, group: 4, every: 3.2, write: 1.4, talk: 0.6, tell: 0.8 },
          shop: both(
            'So many people come that one register is not enough. Now each street has its own notebook and its own helper. Four people can give their orders at the same time, and nobody waits long.',
            'Neraya per varanga, oru register pathala. Ippo ovvoru theruvukum thani notebook, thani helper. Naalu per ore nerathula order kudukalam, yaarum romba neram wait panna vendam.',
          ),
          computer: both(
            'So many requests come that one machine is not enough. Now the rows of each street are on a machine of their own. Four machines save at the same time, and nobody waits long.',
            'Neraya request varudhu, oru machine pathala. Ippo ovvoru street oda row-um thani machine la iruku. Naalu machine ore nerathula save pannudhu, yaarum romba neram wait panna vendam.',
          ),
        },
        bad: {
          sim: { store: 'streets', says: 'all', every: 4, look: 0.45 },
          shop: both(
            '“How many shirts did all the streets order?” No single notebook knows that. So a helper reads all four notebooks, line after line. That takes long, and the next people wait.',
            '“Ella theruvum serndhu ethana shirt order pannanga?” Endha oru notebook-kum adhu theriyadhu. So helper naalu notebook-aiyum line mela line-a padikuranga. Romba neram aagudhu, aduthavanga wait pannuranga.',
          ),
          computer: both(
            '“How many shirts are there in all the streets?” No single machine knows that. So all four machines must be read, row after row. That takes long, and the next requests wait.',
            '“Ella street-um serndhu ethana shirt?” Endha oru machine-kum adhu theriyadhu. So naalu machine-aiyum row mela row-a padikanum. Romba neram aagudhu, adutha request wait pannudhu.',
          ),
        },
        gain: {
          shop: both('Many people can write at the same time. If more people come, you add one more notebook and one more helper.', 'Neraya per ore nerathula ezhudhalam. Innum aalunga vandha, innoru notebook, innoru helper serthukalam.'),
          computer: both('It can save a huge number of rows. If more come, you add more machines.', 'Evlo row vandhaalum save pannum. Innum adhigam aana, machine-a serthukalam.'),
        },
        cost: {
          shop: both('You must know the street first. A question about all streets is slow.', 'Endha theru nu modhalla theriyanum. Ella theruvum serthu ketta romba neram aagum.'),
          computer: both('You must plan which questions you will ask. A question that needs all machines is slow.', 'Enna kelvi kekka pora nu munnadiye yosikanum. Ella machine-um thevai padura kelvi-ku romba neram aagum.'),
        },
        when: {
          shop: both('People write all day long, and they ask only about one street.', 'Naal muzhuka ezhudhitte irupanga, oru theruva pathi mattum thaan kepanga na.'),
          computer: both('A huge number of rows comes in without a stop, and you always ask in the same way.', 'Nikkama neraya row vandhutte irukum, eppovum ore maari thaan kepa na.'),
        },
        real: {
          shop: both('The milk booth. Every house has its own page, and each morning gets one new line.', 'Paal booth. Ovvoru veetukum thani page, dhinam kaalaila oru pudhu line.'),
          computer: both('A chat app. Every chat has its own rows, one after the other, in the order of time.', 'Chat app. Ovvoru chat-kum thani row, nera varisai-la onnu pinnadi onnu.'),
        },
      },
      {
        id: 'graph', name: 'People joined by strings', tech: 'Graph database',
        good: {
          sim: { store: 'family', says: 'family', every: 6.4, look: 0.55, tell: 1.8 },
          shop: both(
            'It is a wedding, and a whole family wants the same colour. On the wall, strings join the people who are related. The tailor starts at one name and follows the strings. The other family is not even looked at.',
            'Oru kalyanam, kudumbame ore colour kekkuranga. Suvathula sondhakaarangala kayiru vechu inaichirukanga. Tailor oru per la aarambichu, kayira pudichutte poranga. Matha kudumbatha paakave maatanga.',
          ),
          computer: both(
            'Every person is a point, and lines join the people who are related. The database starts at one name and follows the lines. The people of the other family are not even read.',
            'Ovvoru aalum oru point, sondhakaarangala line inaikudhu. Database oru per la aarambichu, line vazhiya pogudhu. Matha kudumbathula irukuravangala padikave padikadhu.',
          ),
        },
        bad: {
          sim: { store: 'family', says: 'sizes', every: 4, look: 0.65 },
          shop: both(
            '“How many people wear size 40?” The strings do not help here. The tailor must go to every person on the wall. That takes long, and the next people wait.',
            '“Size 40 ethana peruku?” Inga kayiru udhavadhu. Suvathula irukura ovvoruthar kittaiyum tailor poi paakanum. Romba neram aagudhu, aduthavanga wait pannuranga.',
          ),
          computer: both(
            '“How many people have size 40?” The lines do not help here. The database must read every person. That takes long, and the next requests wait.',
            '“Size 40 ethana peruku?” Inga line udhavadhu. Database ovvoru aalaiyum padikanum. Romba neram aagudhu, adutha request wait pannudhu.',
          ),
        },
        gain: {
          shop: both('You see at once who belongs to whom, even over many steps.', 'Yaaru yaaruku sondham nu udane theriyum, evlo dhooram ponaalum.'),
          computer: both('It is quick with questions about ties, such as friends of friends, even over many steps.', 'Friend oda friend maari uravu kelvi-ku romba vegam, evlo step ponaalum.'),
        },
        cost: {
          shop: both('It helps little with plain lists and totals.', 'Saadharana list, total ellathukum idhu periya udhavi illa.'),
          computer: both('It is slower with plain lists and totals, and fewer people know how to use it.', 'Saadharana list, total ellathukum idhu medhuva thaan. Idha use panna therinjavangalum kammi.'),
        },
        when: {
          shop: both('You mostly ask who belongs to whom.', 'Mukkalvaasi yaaru yaaruku sondham nu thaan kepa na.'),
          computer: both('The ties between things matter more than the things.', 'Vishayatha vida, adhuku naduvula irukura uravu thaan mukkiyam na.'),
        },
        real: {
          shop: both('An old aunt at a wedding, who knows how everyone is related.', 'Kalyanathula irukura vayasaana athai. Yaaru yaaruku enna sondham nu avangaluku theriyum.'),
          computer: both('“People you may know” in a social app. They are the friends of your friends.', 'Social app la “people you may know”. Un friend oda friend thaan adhu.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
