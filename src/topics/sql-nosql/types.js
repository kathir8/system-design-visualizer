// Five common types of database, each taught with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
const BUSES = [{ no: 1, to: 'Ooty', leaves: '5:00', left: 3 }, { no: 2, to: 'Madurai', leaves: '9:00', left: 6 }]
const NINE = ['Asha', 'Bala', 'Chitra', 'Dinesh', 'Esha', 'Farook', 'Gita', 'Hari', 'Indu']
const TO = [1, 1, 2, 1, 1, 2, 2, 2, 1]
const LUNCH = [2, 4, 1, 3, 2, 5, 1, 2, 3]
const THINGS = ['Books', 'Umbrella', 'Camera', 'Shoes', 'Blue shirt', 'Toys', 'Lunch box', 'Towel', 'Football', 'Red shirt', 'Blanket', 'Torch']
const token = (no) => ({ do: 'GET', token: no })
const lost = { do: 'GET', thing: 'Red shirt' }

export const typesIntro = {
  title: 'Not every question needs the same box',
  text: {
    en: 'What do you want to find quickly: a total, one whole thing, the end of a long story, or who is linked to whom? No way of keeping things is quick for all of them. So there are SQL databases, and four common kinds of NoSQL. There are also special ones, for example to search for words in long texts.',
    ta: 'Unaku edhu fast-a kidaikanum? Oru total-a, oru mulu vishayam-a, neelamana kadhai oda kadaisi part-a, illa yaar yaaroda link nu theriyanuma? Ellathukum fast-ana ore vazhi nu onnu kidaiyadhu. Adhanala SQL oru pakkam, NoSQL la mukkiyamana naalu vagai innoru pakkam. Periya text la word thedura maari special database-um iruku.',
  },
}

export const typeGroups = [
  {
    title: 'What do you want to find quickly?',
    types: [
      {
        id: 'relational', name: 'Linked lists', tech: 'Relational (SQL)',
        good: {
          sim: {
            store: 'tables', loop: 16, buses: BUSES, columns: ['bus', 'seats'], trips: [],
            people: [['Asha', 'Ooty', 2], ['Bala', 'Ooty', 2], ['Esha', 'Ooty', 1]].map(([name, to, seats], i) => ({ name, first: 0.3 + i * 2.4, script: [{ do: 'BOOK', once: true, to, seats }] })),
          },
          shop: {
            en: 'The Ooty bus has three free seats. Asha takes two. Bala wants two as well, but the bus list says that only one is left, so Kavi says no. Esha takes the last one. The two lists always agree, and no seat is given twice.',
            ta: 'Ooty bus la moonu seat kaali. Asha rendu eduthukuranga. Bala-kum rendu venum, aana onnu thaan bakki nu bus list solludhu, so Kavi mudiyadhu nu solluranga. Kadaisi seat Esha-ku. Rendu list-um eppavum ore kanakku kaatum, ore seat rendu perukku pogave pogadhu.',
          },
          computer: {
            en: 'The Ooty bus has three free seats. Asha takes two. Bala wants two as well, but only one is left, so the database says no. Esha takes the last one. The two tables change together, so they always agree, and no seat is sold twice.',
            ta: 'Ooty bus la moonu seat kaali. Asha rendu eduthukuranga. Bala-kum rendu venum, aana onnu thaan bakki, so database mudiyadhu nu sollum. Kadaisi seat Esha-ku. Rendu table-um onna maarum, so kanakku eppavum correct, ore seat rendu thadava vikkadhu.',
          },
        },
        bad: {
          sim: {
            store: 'tables', crowd: { rate: 1.4, patience: 5.5 }, buses: BUSES.map(({ left, ...b }) => b), columns: ['bus'],
            trips: NINE.map((name, i) => ({ no: i + 1, name, bus: TO[i] })),
          },
          shop: {
            en: 'It is holiday time, and every family asks when its bus leaves. Each answer needs both lists, and they are at one desk. The line gets long, and some families give up and leave.',
            ta: 'Holiday time, ella family-um bus eppo nu kekkuranga. Ovvoru badhil-kum rendu list-um venum, adhu rendum ore desk la thaan iruku. Line perusa aagudhu, sila family kaduppu aagi kelambidranga.',
          },
          computer: {
            en: 'It is holiday time, and everyone asks when the bus leaves. Each answer needs both tables, and they are on one server. The requests pile up, and some fail.',
            ta: 'Holiday time, ellarum bus eppo nu kekkuranga. Ovvoru badhil-kum rendu table-um venum, adhu rendum ore server la thaan iruku. Request serndhutte pogudhu, sila fail aagudhu.',
          },
        },
        gain: {
          shop: {
            en: 'Each thing is written once. The total is always right, and you can ask questions that nobody planned.',
            ta: 'Ovvoru vishayam-um oru thadava thaan ezhudhanum. Total eppavum correct, yosikadha kelvi kooda kekkalam.',
          },
          computer: {
            en: 'Each fact is saved once. Rows that break the rules are refused, and you can ask questions that nobody planned.',
            ta: 'Ovvoru vishayam-um oru thadava thaan save aagum. Rule-a meerura row-a yethukadhu, yosikadha kelvi kooda kekkalam.',
          },
        },
        cost: {
          shop: {
            en: 'You must plan the boxes before the first line. And lists that need each other are hard to share out between many desks.',
            ta: 'Mudhal line-ku munnadiye enna enna box venum nu plan pannanum. Onnuku onnu thevaiyana list-a neraya desk-ku pirikuradhum kashtam.',
          },
          computer: {
            en: 'You must plan the columns before the first row. A bigger server helps for a long time, but sharing linked tables out between many servers is hard work.',
            ta: 'Mudhal row-ku munnadiye columns-a plan pannanum. Periya server vaangina romba naal samaalikalam, aana link aana table-a neraya server-ku pirikuradhu kashtam.',
          },
        },
        when: {
          shop: {
            en: 'All lines are alike, and a mistake costs money.',
            ta: 'Ella line-um ore maari iruku, oru thappu nadandha kaasu poidum na.',
          },
          computer: {
            en: 'All rows are alike and linked, and they must be exact.',
            ta: 'Ella row-um ore maari, link-um iruku, romba correct-a irukanum na.',
          },
        },
        real: {
          shop: {
            en: 'The attendance book of a school. The same boxes for every child, and it is easy to count who came.',
            ta: 'School attendance book. Ella pasangalukum adhe box, yaar yaar vandhanga nu ennuradhu easy.',
          },
          computer: {
            en: 'Bank accounts and ticket booking. Every rupee and every seat must be right.',
            ta: 'Bank account, ticket booking. Ovvoru rubaa-vum ovvoru seat-um correct-a irukanum.',
          },
        },
      },
      {
        id: 'document', name: 'One envelope each', tech: 'Document (NoSQL)',
        good: {
          sim: {
            store: 'envelopes',
            envelopes: [{ name: 'Asha', to: 'Ooty', lunch: 2, boat: 'Yes', guide: 'Tamil' }, { name: 'Bala', to: 'Ooty', cake: 'Yes', lunch: 1 }, { name: 'Chitra', to: 'Madurai', pass: 'Yes' }, { name: 'Dinesh', to: 'Ooty', wheelchair: 1, lunch: 3, guide: 'Hindi' }],
            people: NINE.slice(0, 4).map((name, i) => ({ name, script: [{ do: 'PLAN', i }] })),
          },
          shop: {
            en: 'Four families, four very different trips. One has a boat ride, one has a cake, one needs a wheelchair. Everyone asks for the whole plan, and each time Kavi opens only one envelope.',
            ta: 'Naalu family, naalu vidhamana trip. Oruthar-ku boat ride, oruthar-ku cake, oruthar-ku wheelchair. Ellarum avanga mulu plan-a kekkuranga, ovvoru thadavaiyum Kavi ore oru envelope thaan open pannuranga.',
          },
          computer: {
            en: 'Four people, four very different trips. One has a boat ride, one has a cake, one needs a wheelchair. Everyone asks for the whole plan, and each time the database reads only one document.',
            ta: 'Naalu per, naalu vidhamana trip. Oruthar-ku boat ride, oruthar-ku cake, oruthar-ku wheelchair. Ellarum avanga mulu plan-a kekkuranga, ovvoru thadavaiyum database ore oru document thaan padikudhu.',
          },
        },
        bad: {
          sim: {
            store: 'envelopes', look: 0.6, first: 0.3, rest: 1.6,
            envelopes: NINE.map((name, i) => ({ name, to: BUSES[TO[i] - 1].to, lunch: LUNCH[i] })),
            people: [{ name: 'Cook', script: [{ do: 'LUNCHES' }] }, { name: 'Asha', script: [{ do: 'PLAN', i: 0 }] }, { name: 'Bala', script: [{ do: 'PLAN', i: 1 }] }],
          },
          shop: {
            en: 'The cook asks, “How many lunches in total?” No envelope knows that. Kavi has to open all nine, one after the other. Asha and Bala want only their own plan, but they wait behind the cook.',
            ta: 'Cook “Mothama ethana lunch?” nu kekkuranga. Adhu endha envelope-kum theriyadhu. Kavi onbadhaiyum onnu onna open panni paakanum. Asha-kum Bala-kum avanga plan mattum thaan venum, aana cook pinnadi wait pannuranga.',
          },
          computer: {
            en: 'The kitchen asks, “How many lunches in total?” No document knows that. The database has to read all nine, one after the other. Asha and Bala want only their own plan, but they wait behind it.',
            ta: 'Kitchen “Mothama ethana lunch?” nu kekkudhu. Adhu endha document-kum theriyadhu. Database onbadhaiyum onnu onna padikanum. Asha-kum Bala-kum avanga plan mattum thaan venum, aana adhuku pinnadi wait pannuranga.',
          },
        },
        gain: {
          shop: {
            en: 'Everything about one family is in one place, and each envelope can be different.',
            ta: 'Oru family pathi ellame ore edathula irukum, ovvoru envelope-um vera maari irukalam.',
          },
          computer: {
            en: 'Everything about one thing comes with one read, and each document can be different.',
            ta: 'Oru vishayam pathi ellame ore read la varum, ovvoru document-um vera maari irukalam.',
          },
        },
        cost: {
          shop: {
            en: 'The same thing is written in many envelopes, and nobody checks if one of them has a mistake.',
            ta: 'Ore vishayam neraya envelope la ezhudhirukum, adhula onnu thappa irundha yaarukum theriyadhu.',
          },
          computer: {
            en: 'The same thing is saved in many documents. Unless you set rules, nothing checks if a part is missing. Totals are slow if you did not plan for them.',
            ta: 'Ore vishayam neraya document la save aagirukum. Nee rule podalana, edhavadhu part illana kooda yaarum check panna maatanga. Plan pannadha total ellam slow.',
          },
        },
        when: {
          shop: {
            en: 'Each family is different, and you nearly always need the whole trip of one family.',
            ta: 'Ovvoru family-um vera maari, unaku mukkalvaasi oru family oda mulu trip thaan venum na.',
          },
          computer: {
            en: 'Each thing is different, and you nearly always read one whole thing at a time.',
            ta: 'Ovvonnum vera maari, mukkalvaasi oru vishayatha mulusa padikura na.',
          },
        },
        real: {
          shop: {
            en: 'The file of a patient in a hospital. Everything about one person is in one file, and every file is different.',
            ta: 'Hospital la irukura patient file. Oruthar pathi ellame ore file la, ovvoru file-um vera maari.',
          },
          computer: {
            en: 'The product pages of a shopping app. A phone has memory, a saree has a length, rice has a weight.',
            ta: 'Shopping app oda product page. Phone-ku memory, saree-ku length, arisi-ku weight.',
          },
        },
      },
      {
        id: 'keyvalue', name: 'Token and locker', tech: 'Key-value (NoSQL)',
        good: {
          sim: { store: 'lockers', look: 0.4, travel: 1, lockers: THINGS, crowd: { rate: 1 }, asks: [7, 2, 11, 5, 9, 1, 12, 4, 8, 3, 10, 6].map(token) },
          shop: {
            en: 'Families leave their bags in lockers for the day. Each one has a token with a number. You show token 7, and Kavi goes straight to locker 7. One look is enough, so the crowd moves fast.',
            ta: 'Families bag-a locker la vechutu poranga. Ovvoruthar kittaiyum number potta oru token. Token 7 kaata, Kavi nera locker 7-ku poranga. Ore oru look podhum, so koottam fast-a nagarudhu.',
          },
          computer: {
            en: 'Every shopping cart in the app has a number, called the key. The app says key 7, and the database goes straight to it. One look is enough, so many requests get a quick answer.',
            ta: 'App la ovvoru shopping cart-kum oru number iruku, adhu peru key. App “key 7” nu sonna, database nera anga poidum. Ore oru look podhum, so neraya request-kum badhil fast-a varudhu.',
          },
        },
        bad: {
          sim: { store: 'lockers', travel: 1, lockers: THINGS, crowd: { rate: 0.5 }, asks: [token(3), lost, token(8), token(5)] },
          shop: {
            en: 'Some families lost their token. They say, “Our bag has a red shirt inside.” The numbers do not help now. Kavi must open one locker after the other, and the others wait behind.',
            ta: 'Sila family token-a tholachutanga. “Enga bag la oru red shirt iruku” nu solluranga. Ippo number edhukum udhavadhu. Kavi onnu onna locker-a open panni paakanum, mathavanga pinnadi wait pannuranga.',
          },
          computer: {
            en: 'Sometimes the app asks, “Which cart has a red shirt?” The keys do not help now. The only way is to look into one cart after the other, and the other requests wait behind.',
            ta: 'Sila neram app “Endha cart la red shirt iruku?” nu kekkudhu. Ippo key edhukum udhavadhu. Onnu onna ella cart-aiyum paakanum, matha request ellam pinnadi wait pannudhu.',
          },
        },
        gain: {
          shop: {
            en: 'Very quick. It does not matter if there are ten lockers or ten thousand.',
            ta: 'Romba fast. Pathu locker-a, pathaayiram locker-a, edhuvum kavalai illa.',
          },
          computer: {
            en: 'The simplest and one of the quickest. It is easy to share the keys out between many servers.',
            ta: 'Romba simple, romba fast. Key-a neraya server-ku pirikuradhum easy.',
          },
        },
        cost: {
          shop: {
            en: 'The number is all you can ask for. Without the token you are lost.',
            ta: 'Number vechu mattum thaan kekka mudiyum. Token illana avlo thaan.',
          },
          computer: {
            en: 'You can ask only by the key. The database does not know what is inside the value.',
            ta: 'Key vechu mattum thaan kekka mudiyum. Value kulla enna iruku nu database-ku theriyadhu.',
          },
        },
        when: {
          shop: {
            en: 'People always come back with their number.',
            ta: 'Ellarum eppavum avanga number-oda thaan varuvanga na.',
          },
          computer: {
            en: 'You always know the key, and speed is what matters.',
            ta: 'Key unaku eppavum theriyum, speed thaan mukkiyam na.',
          },
        },
        real: {
          shop: {
            en: 'The slipper stand at a temple. You give your slippers, get a token, and get them back with it.',
            ta: 'Kovil la seruppu stand. Seruppa kuduthu token vaangura, token-a kaati thirumba vaangura.',
          },
          computer: {
            en: 'Your login and your cart in a shopping app. They must be there at once on every page.',
            ta: 'Shopping app la un login-um cart-um. Ovvoru page laiyum adhu udane kidaikanum.',
          },
        },
      },
      {
        id: 'wide', name: 'A strip for each bus', tech: 'Wide-column (NoSQL)',
        good: {
          sim: { store: 'strips', strips: 4, rest: 0.6, people: [{ name: 'Asha', script: [{ do: 'WHERE', bus: 1 }] }] },
          shop: {
            en: 'Each bus has its own long strip of paper. At every stop, the town is written at the end of that strip. All four buses write at the same time, and nobody waits. Asha asks where Bus 2 went, and one strip is enough.',
            ta: 'Ovvoru bus-kum oru neelamana paper strip iruku. Ovvoru stop laiyum, andha town per strip oda kadaisila ezhudhuvanga. Naalu bus-um ore nerathula ezhudhudhu, yaarum wait panna vendam. Bus 2 enga pochu nu Asha kekkuranga, oru strip-e podhum.',
          },
          computer: {
            en: 'Each bus has a small device that sends its place at every stop. The place is added at the end of the row of that bus. All four write at the same time, and none waits. For the trip of Bus 2, one row is enough.',
            ta: 'Ovvoru bus laiyum oru chinna device iruku, adhu ovvoru stop laiyum edatha anuppum. Andha bus oda row la kadaisila adhu serum. Naalum ore nerathula ezhudhudhu, edhuvum wait pannadhu. Bus 2 oda trip-ku, oru row-e podhum.',
          },
        },
        bad: {
          sim: { store: 'strips', strips: 4, parked: true, rest: 1.2, people: [{ name: 'Asha', script: [{ do: 'STOPPED', stop: 'Karur' }] }] },
          shop: {
            en: 'In the evening all buses are back. Asha left a bag at the stop in Karur, and asks which buses were there. The strips are made for each bus, not for each town. So Kavi must read every strip from start to end.',
            ta: 'Saayangalam ella bus-um thirumbi vandhachu. Asha Karur stop la oru bag-a vittutanga, endha bus ellam anga ponudhu nu kekkuranga. Strip bus vaariya thaan iruku, town vaariya illa. So Kavi ella strip-aiyum mudhal la irundhu kadaisi varaikum padikanum.',
          },
          computer: {
            en: 'In the evening all buses are back. Asha lost a bag in Karur, and asks which buses were there. The rows are made for each bus, not for each town. So the database must read every row from start to end.',
            ta: 'Saayangalam ella bus-um thirumbi vandhachu. Asha Karur la oru bag-a tholachutanga, endha bus ellam anga ponudhu nu kekkuranga. Row bus vaariya thaan iruku, town vaariya illa. So database ella row-aiyum mudhal la irundhu kadaisi varaikum padikanum.',
          },
        },
        gain: {
          shop: {
            en: 'Many can write at the same time, and the newest line is always at the end.',
            ta: 'Neraya per ore nerathula ezhudhalam, pudhu line eppavum kadaisila irukum.',
          },
          computer: {
            en: 'It takes in a huge number of new entries, on many servers at the same time.',
            ta: 'Neraya server la, ore nerathula, kodi kanakkula pudhu entry vandhaalum vaangikum.',
          },
        },
        cost: {
          shop: {
            en: 'You must know the questions first. For a new question you need a new set of strips.',
            ta: 'Enna kelvi varum nu munnadiye theriyanum. Pudhu kelvi-ku pudhusa strips podanum.',
          },
          computer: {
            en: 'You must know the questions first. For a new question, you often save the same data again in another order.',
            ta: 'Enna kelvi varum nu munnadiye theriyanum. Pudhu kelvi-ku, adhe data-va vera order la marubadiyum save panna vendi varum.',
          },
        },
        when: {
          shop: {
            en: 'New lines come all day long, and you read them one bus at a time.',
            ta: 'Naal full-a pudhu line vandhutte iruku, padikuradhu oru bus oru bus-a na.',
          },
          computer: {
            en: 'New data comes every second, from very many places, and you read it by one known key.',
            ta: 'Neraya edathula irundhu ovvoru second-um data varudhu, nee oru key vechu padikura na.',
          },
        },
        real: {
          shop: {
            en: 'The milk card at home. Each house has one card, and each morning one more line is added.',
            ta: 'Veetla irukura paal card. Ovvoru veetukum oru card, dhinamum kaalaila oru line serum.',
          },
          computer: {
            en: 'Live places of many buses, readings of electric meters, or the messages of a very big chat app.',
            ta: 'Neraya bus oda live location, current meter reading, illana romba periya chat app oda message.',
          },
        },
      },
      {
        id: 'graph', name: 'Pins and threads', tech: 'Graph (NoSQL)',
        good: {
          sim: { store: 'towns', people: [{ name: 'Asha', script: [{ do: 'NEAR', from: 0 }] }] },
          shop: {
            en: 'On the wall, each town is a pin, and each direct bus is a thread between two pins. Asha asks, “Where can I go from Salem with one change of bus?” Kavi follows the threads from Salem, and does not look at the other towns.',
            ta: 'Suvathula ovvoru town-um oru pin, ovvoru direct bus-um rendu pin-ku naduvula oru thread. “Salem la irundhu oru bus maari enga ellam pogalam?” nu Asha kekkuranga. Kavi Salem la irundhu thread-a pudichutte poranga, matha town-a paakave illa.',
          },
          computer: {
            en: 'In a social app, each person is a point, and each friendship is a line between two points. Who are the friends of the friends of Asha? The database follows the lines from Asha, and does not look at the other people.',
            ta: 'Social app la ovvoruthar-um oru point, ovvoru friendship-um rendu point-ku naduvula oru line. Asha oda friends-oda friends yaaru? Database Asha la irundhu line-a pudichutte pogum, mathavangala paakave paakadhu.',
          },
        },
        bad: {
          sim: { store: 'towns', rest: 1.6, people: [{ name: 'Asha', script: [{ do: 'HOTELS' }] }] },
          shop: {
            en: 'Now Asha asks how many of the towns have a hotel. No thread leads from one hotel to the next. So Kavi must look at every pin on the wall, and the threads do not help.',
            ta: 'Ippo ethana town la hotel iruku nu Asha kekkuranga. Oru hotel la irundhu innoru hotel-ku thread edhuvum illa. So Kavi suvathula irukura ella pin-aiyum paakanum, thread edhukum udhavala.',
          },
          computer: {
            en: 'Now Asha asks how many of the people have a photo. No line leads from one photo to the next. So the database must look at every person, and the lines do not help.',
            ta: 'Ippo ethana peruku photo iruku nu Asha kekkuranga. Oru photo la irundhu innoru photo-ku line edhuvum illa. So database ellaraiyum onnu onna paakanum, line edhukum udhavala.',
          },
        },
        gain: {
          shop: {
            en: 'Questions about the way from one to the next are quick, even on a very big wall.',
            ta: 'Onnula irundhu innonnuku eppadi pogalam nu kekkura kelvi fast, suvar evlo perusa irundhalum.',
          },
          computer: {
            en: 'Questions with many steps from one to the next are what it is made for. They can stay quick, even with very many people.',
            ta: 'Onnula irundhu innonnuku nu neraya step irukura kelvi-ku thaan idhu. Romba neraya per irundhalum fast-a irukalam.',
          },
        },
        cost: {
          shop: {
            en: 'For simple counting it is no help. And it is hard to cut the wall in two, because threads would break.',
            ta: 'Summa ennuradhuku idhu udhavadhu. Suvatha rendaa vettavum mudiyadhu, thread ellam arundhudum.',
          },
          computer: {
            en: 'For simple counting it is no better than the others. And it is hard to share out between servers, because the lines cross from one to the other.',
            ta: 'Summa ennuradhuku mathadha vida idhu better illa. Neraya server-ku pirikuradhum kashtam, line onnula irundhu innonnuku pogum.',
          },
        },
        when: {
          shop: {
            en: 'The way between things matters more than the things.',
            ta: 'Vishayangala vida, adhukulla irukura vazhi thaan mukkiyam na.',
          },
          computer: {
            en: 'The links matter more than the things, and you follow many links for one answer.',
            ta: 'Link thaan mukkiyam, oru badhil-ku neraya link-a follow pannanum na.',
          },
        },
        real: {
          shop: {
            en: 'The family tree on the wall of a grandparent. You follow the lines to see who is a cousin.',
            ta: 'Thatha veetu suvathula irukura family tree. Yaar yaaruku cousin nu line-a pudichu paakalam.',
          },
          computer: {
            en: '“People you may know” in a social app, or finding a ring of fake accounts.',
            ta: 'Social app la varum “People you may know”, illana fake account koottatha kandupidikuradhu.',
          },
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
