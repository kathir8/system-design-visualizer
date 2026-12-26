// The ways to remember somebody, each with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
const words = (en, ta) => ({ en, ta })

export const typesIntro = {
  title: 'Where can the memory be?',
  text: {
    en: 'Somebody must remember you, but it can be in different places. If it stays with the one who serves you, it is fast and simple, but it can get lost. If it is kept somewhere else, anybody can serve you, but there is one more thing to look after. So people choose what fits.',
    ta: 'Yaaravadhu unna nyabagam vechukanum, aana adha vera vera edathula vekalam. Unaku help pannuravanga kittaye irundha, vegam, simple, aana adhu tholaiyalam. Vera edathula vecha, yaar venaalum unaku help pannalam, aana paathuka innum oru vishayam jaasthi. So avangaluku edhu set aagumo, adha select pannuvanga.',
  },
}

export const typeGroups = [
  {
    title: 'It stays with the one who serves you',
    types: [
      {
        id: 'head', name: 'In the head', tech: 'In server memory',
        good: {
          sim: { counters: 1, people: 4, keep: 'head' },
          shop: words('One small tea shop, one tea master, four people. The tea master knows every count, and does not need to look anywhere. Everybody gets the free tea at the right time.', 'Oru chinna tea kadai, ore tea master, naalu per. Tea master-ku ella kanakum theriyum, engaiyum paaka vendam. Ellarukum sariyaana nerathula free tea kidaikudhu.'),
          computer: words('One small app, one server, four users. The server has every cart in its own memory, and does not need to ask anybody. Everybody can buy the full cart.', 'Oru chinna app, ore server, naalu users. Server than memory laye ella cart-aiyum vechiruku, yaaraiyum kekka vendam. Ellarum full cart-aiyum vaanga mudiyudhu.'),
        },
        bad: {
          sim: { counters: 3, people: 6, keep: 'head' },
          shop: words('Now there are three tea masters, and each one knows only the teas from one counter. You had two teas, but at two counters. Nobody knows about both, so most counts are lost.', 'Ippo moonu tea master, ovvoruthar-kum avanga counter la kudicha tea mattum thaan theriyum. Nee rendu tea kudicha, aana rendu counter la. Rendum yaarukume theriyadhu, so mukkalvaasi kanaku poiduchu.'),
          computer: words('Now there are three servers, and each one knows only its own requests. You put two things in the cart, but on two servers. No server has both, so most carts are lost.', 'Ippo moonu server, ovvonnukum adhuku vandha request mattum thaan theriyum. Nee cart la rendu porul potta, aana rendu server la. Rendum endha server kittaiyum illa, so mukkalvaasi cart poiduchu.'),
        },
        gain: {
          shop: words('It is the fastest and simplest way. No book, no card, nothing to look for.', 'Idhu thaan romba vegam, romba simple. Book illa, card illa, edhaiyum theda vendam.'),
          computer: words('It is the fastest and simplest way. No other system is needed.', 'Idhu thaan romba vegam, romba simple. Vera endha system-um thevai illa.'),
        },
        cost: {
          shop: words('When the tea master goes home, all counts are gone. And a second counter does not know you.', 'Tea master veetuku pona, ella kanakum poidum. Rendavadhu counter-kum unna theriyadhu.'),
          computer: words('When the server restarts, all carts are gone. And a second server does not know you.', 'Server restart aana, ella cart-um poidum. Rendavadhu server-kum unna theriyadhu.'),
        },
        when: {
          shop: words('There is one counter, and starting again is not a big problem.', 'Ore oru counter thaan, marubadiyum mudhalla irundhu aarambichaalum paravailla na.'),
          computer: words('There is one server, such as a small tool for your own team, and a new login now and then is fine.', 'Ore oru server, un team-ku mattum oru chinna tool maari, appappo marubadiyum login panninaalum paravailla na.'),
        },
        real: {
          shop: words('The small shop in your street knows what your family owes, without writing it down.', 'Un theru la irukura chinna kadai-ku, unga veetu baaki evlo nu ezhudhaamale theriyum.'),
          computer: words('A small game on one server keeps the running match in its memory.', 'Oru chinna game, ore server la, nadandhutu irukura match-a than memory la vechirukum.'),
        },
      },
      {
        id: 'same', name: 'Always the same counter', tech: 'Sticky session',
        good: {
          sim: { counters: 3, people: 6, keep: 'same' },
          shop: words('Three counters, and the helper sends you to your own one every time. Two people belong to each counter. That tea master knows them, so no count is lost.', 'Moonu counter, helper ovvoru thadavaiyum unna un counter ku thaan anuppuvanga. Ovvoru counter-kum rendu per. Andha tea master-ku avangala theriyum, so endha kanakum pogala.'),
          computer: words('Three servers, and the load balancer sends you to your own one every time. Two users belong to each server. It has their carts, so no cart is lost.', 'Moonu server, load balancer ovvoru thadavaiyum unna un server ku thaan anuppum. Ovvoru server-kum rendu users. Avanga cart anga iruku, so endha cart-um pogala.'),
        },
        bad: {
          sim: { counters: 2, people: 6, keep: 'same', shift: { first: 6, every: 18 } },
          shop: words('Now the tea masters change, one counter after the other. You still go to your own counter, but the new tea master there does not know you. So counts are lost at every change.', 'Ippo tea master ellam maaruranga, oru counter-ku apram innonnu. Nee un counter ku thaan pora, aana anga irukura pudhu tea master-ku unna theriyadhu. So ovvoru thadava maarumbodhum sila per kanaku poiduchu.'),
          computer: words('Now a new version of the app comes, and the servers restart one after the other. You still go to your own server, but its memory is empty. So carts are lost at every new version.', 'Ippo app oda pudhu version varudhu, server ellam onnu onna restart aagudhu. Nee un server ku thaan pora, aana adhoda memory kaali. So ovvoru pudhu version-kum sila cart poiduchu.'),
        },
        gain: {
          shop: words('You can have many counters, and the tea masters do not have to change how they work.', 'Neraya counter vekalam, tea master-um avanga velaiya maathave vendam.'),
          computer: words('You can have many servers, and the app can stay as it is. Only the load balancer gets a new setting.', 'Neraya server vekalam, app appadiye irukalam. Load balancer la mattum oru pudhu setting.'),
        },
        cost: {
          shop: words('When a counter closes or its tea master changes, the counts there are lost. And you must wait for your counter, also when another one is free.', 'Counter moodinaalo, tea master maarinaalo, anga irundha kanaku poidum. Vera counter free-a irundhaalum, un counter-kaaga nee wait pannanum.'),
          computer: words('When a server stops or restarts, the carts there are lost. And some servers can be busy while others are free.', 'Server ninnaalo, restart aanaalo, anga irundha cart poidum. Sila server busy-a irukumbodhu, matha server summa irukalam.'),
        },
        when: {
          shop: words('The tea masters keep counts in the head and cannot change that now, and a lost count is not so bad.', 'Tea master kanaka manasula thaan vechukuvanga, ippo adha maatha mudiyadhu, oru kanaku ponaalum perusa prachana illa na.'),
          computer: words('An old app keeps sessions in its memory and cannot be changed soon, and a lost session is not so bad.', 'Oru pazhaya app session-a memory la vechiruku, seekiram maatha mudiyadhu, oru session ponaalum perusa prachana illa na.'),
        },
        real: {
          shop: words('You always go to the same doctor, because this one knows your story.', 'Nee eppavum adhe doctor kitta thaan pova, yen na avangaluku thaan un kadhai theriyum.'),
          computer: words('Many older office websites run on two or three servers in this way.', 'Neraya pazhaya office website, rendu moonu server la ipdi thaan odudhu.'),
        },
      },
      {
        id: 'copy', name: 'Everybody tells everybody', tech: 'Session replication',
        good: {
          sim: { counters: 2, people: 5, keep: 'copy', slots: 2, closing: { counter: 1, at: 8, shut: 9, again: 9 } },
          shop: words('After each tea, the tea master tells the count to the other counter too. Now Counter 2 closes. Its people go to Counter 1, and that tea master already knows them. No count is lost.', 'Ovvoru tea-kum apram, tea master andha kanaka innoru counter-kum solluranga. Ippo Counter 2 moodiduranga. Anga irundhavanga Counter 1 ku poranga, andha tea master-ku avangala munnadiye theriyum. Endha kanakum pogala.'),
          computer: words('After each request, the server sends a copy of the cart to the other server too. Now Server 2 stops. Its users go to Server 1, which already has their carts. No cart is lost.', 'Ovvoru request-kum apram, server andha cart oda copy-a innoru server-kum anuppudhu. Ippo Server 2 ninnududhu. Adhoda users Server 1 ku poranga, adhula avanga cart munnadiye iruku. Endha cart-um pogala.'),
        },
        bad: {
          sim: { counters: 4, people: 6, keep: 'copy' },
          shop: words('Now there are four counters. After each tea, a tea master must tell three others. They talk more than they make tea, and with each new counter it gets worse.', 'Ippo naalu counter. Ovvoru tea-kum apram, oru tea master matha moonu per kittaiyum sollanum. Tea poduradha vida pesuradhu thaan jaasthi, counter serka serka innum mosam aagum.'),
          computer: words('Now there are four servers. After each request, a server must send copies to three others. They copy more than they answer, and with each new server it gets worse.', 'Ippo naalu server. Ovvoru request-kum apram, oru server matha moonu server-kum copy anuppanum. Badhil sollura velai-a vida copy anuppura velai thaan jaasthi, server serka serka innum mosam aagum.'),
        },
        gain: {
          shop: words('Any counter knows you, and one counter may close. No book is needed.', 'Endha counter-kum unna theriyum, oru counter moodalam. Book-um thevai illa.'),
          computer: words('Any server knows you, and one server may stop. No extra store is needed.', 'Endha server-kum unna theriyum, oru server nikkalam. Thaniya store-um thevai illa.'),
        },
        cost: {
          shop: words('Every tea master must know all the people, and must tell every change to all others.', 'Ovvoru tea master-um ella per-aiyum nyabagam vechukanum, ovvoru maatrathaiyum mathavanga ellar kittaiyum sollanum.'),
          computer: words('Every server needs memory for all users, and must send every change to all others.', 'Ovvoru server-kum ella users-kum podhumaana memory venum, ovvoru maatrathaiyum matha ella server-kum anuppanum.'),
        },
        when: {
          shop: words('There are only two or three counters, and a count must not get lost.', 'Rendu moonu counter thaan iruku, kanakum tholaiya koodadhu na.'),
          computer: words('There are only two or three servers, and your web server software can already do it.', 'Rendu moonu server thaan iruku, un web server software-ke idhu munnadiye theriyum na.'),
        },
        real: {
          shop: words('Two nurses share one patient, and each tells the other what was given.', 'Rendu nurse oru patient-a paathukuranga, enna marundhu kuduthanga nu oruthar innoruthar kitta solluvanga.'),
          computer: words('Java web servers such as Tomcat can copy sessions within a small group.', 'Tomcat maari Java web server, oru chinna group kulla session-a copy panna mudiyum.'),
        },
      },
    ],
  },
  {
    title: 'It is kept somewhere else',
    types: [
      {
        id: 'book', name: 'One book', tech: 'Shared session store',
        good: {
          sim: { counters: 3, people: 6, keep: 'book', shift: { first: 6, every: 16 } },
          shop: words('All tea masters change, one counter after the other. The new ones have never seen you, but they look into the book. No count is lost, you only wait a moment.', 'Ella tea master-um maaruranga, oru counter-ku apram innonnu. Pudhusa vandhavanga unna paathadhe illa, aana book-a paakuranga. Endha kanakum pogala, konja neram mattum wait pannuva.'),
          computer: words('A new version of the app comes, and all servers restart one after the other. Their memory is empty, but they ask the store. No cart is lost, you only wait a moment.', 'App oda pudhu version varudhu, ella server-um onnu onna restart aagudhu. Adhoda memory kaali, aana store-a kekkudhu. Endha cart-um pogala, konja neram mattum wait pannuva.'),
        },
        bad: {
          sim: { counters: 3, people: 6, keep: 'book', gone: { at: 7 } },
          shop: words('Somebody took the book away. The tea masters are all there, but nobody can look up a count. So everybody stands and waits, at every counter.', 'Yaaro book-a eduthutu poitanga. Tea master ellarum irukanga, aana yaaraalum kanaka paaka mudiyala. So ella counter layum ellarum ninnu wait pannuranga.'),
          computer: words('The store has stopped. The servers are all running, but no server can look up a cart. So every request waits, at every server.', 'Store ninnuduchu. Server ellam odudhu, aana endha server-aalayum cart-a paaka mudiyala. So ella server layum ella request-um wait pannudhu.'),
        },
        gain: {
          shop: words('Any tea master can help you, and counters may come and go. A count can be changed or crossed out at any time.', 'Endha tea master-um unaku help pannalam, counter varalam pogalam. Oru kanaka eppa venaalum maathalam, adikkalam.'),
          computer: words('Any server can help you, and servers may come and go. A session can be ended at any time, for example to log out a lost phone.', 'Endha server-um unaku help pannalam, server varalam pogalam. Oru session-a eppa venaalum mudikalam, tholanja phone-a logout panna maari.'),
        },
        cost: {
          shop: words('Each time somebody must look into the book, and without the book nothing works. So keep a second copy of it.', 'Ovvoru thadavaiyum book-a paakanum, book illana edhuvum nadakadhu. So adhuku innoru copy vechuko.'),
          computer: words('Each request also has to ask the store, and without the store nothing works. So run a second copy of the store too.', 'Ovvoru request-um store-aiyum kekkanum, store illana edhuvum nadakadhu. So store-kum innoru copy oda vei.'),
        },
        when: {
          shop: words('There are many counters, tea masters change often, and counts must be right.', 'Neraya counter, tea master adikkadi maaruvanga, kanakum sariya irukanum na.'),
          computer: words('There are many servers, or they change often. For most apps with a login this is a good first choice.', 'Neraya server, illana adhu adikkadi maarum na. Login irukura mukkalvaasi app-ku idhu nalla mudhal choice.'),
        },
        real: {
          shop: words('In a bank, any branch can tell your balance, because all of them look at the same records.', 'Bank la endha branch layum un balance solluvanga, yen na ellarum adhe kanaka thaan paakuranga.'),
          computer: words('A shopping app shows the same cart on your phone and on your laptop.', 'Shopping app la, phone layum laptop layum adhe cart thaan theriyum.'),
        },
      },
      {
        id: 'card', name: 'Your own card', tech: 'Signed token',
        good: {
          sim: { counters: 3, people: 6, keep: 'card', closing: { counter: 1, at: 6, shut: 9, again: 8 } },
          shop: words('Everybody has a card with stamps. There is no book, and no tea master remembers anything. Counter 2 closes, and its people simply show their cards at another counter. No count is lost.', 'Ellar kittaiyum stamp potta card iruku. Book illa, endha tea master-um edhuvum nyabagam vechukala. Counter 2 moodiduranga, anga irundhavanga avanga card-a vera counter la kaamikuranga. Endha kanakum pogala.'),
          computer: words('Every phone has a note that the server has signed. There is no store, and no server remembers anything. Server 2 stops, and its users simply bring their notes to another server. No cart is lost.', 'Ovvoru phone kittaiyum server sign panna oru note iruku. Store illa, endha server-um edhuvum nyabagam vechukala. Server 2 ninnududhu, adhoda users avanga note-a vera server ku kondu poranga. Endha cart-um pogala.'),
        },
        bad: {
          sim: { counters: 2, people: 6, keep: 'card', copier: 5 },
          shop: words('Mani made copies of a full card. The stamps are real, and there is no book that says “this card was already used”. So Mani gets a free tea every time.', 'Mani oru full card-a copy eduthu vechirukanga. Stamp nejam thaan, “indha card munnadiye use aayiduchu” nu solla book-um illa. So Mani ku ovvoru thadavaiyum free tea kidaikudhu.'),
          computer: words('Mani kept a copy of a signed note that is good for one gift. The signature is real, and there is no store that says “this note was already used”. So Mani gets the gift every time.', 'Oru gift-kaaga server sign panna note-a Mani copy eduthu vechirukanga. Signature nejam thaan, “indha note munnadiye use aayiduchu” nu solla store-um illa. So Mani ku ovvoru thadavaiyum gift kidaikudhu.'),
        },
        gain: {
          shop: words('No book is needed. Any tea master can help you after one look at your card.', 'Book thevai illa. Un card-a oru thadava paatha podhum, endha tea master-um help pannalam.'),
          computer: words('No store has to be asked. Any server can check the signature by itself.', 'Endha store-aiyum kekka vendam. Endha server-um signature-a thaane check pannikalam.'),
        },
        cost: {
          shop: words('You cannot take a card back that is out there. So write a last day on it. And the card is small.', 'Veliya pona card-a thirumbi vaanga mudiyadhu. So adhula oru kadaisi naal ezhudhu. Card-um chinnadhu thaan.'),
          computer: words('A token that is out there is hard to cancel, so give it a short life. It is sent with each request, so it must be small.', 'Veliya pona token-a cancel pannuradhu kashtam, so adhuku konja neram mattum kudu. Adhu ovvoru request kudavum pogum, so chinnadha irukanum.'),
        },
        when: {
          shop: words('There are many shops that share no book, and only a little must be remembered.', 'Neraya kadai, pothuvaana book illa, konjam vishayam mattum nyabagam vechuka vendi iruku na.'),
          computer: words('Many different services must know who you are, and only a little must be remembered, such as your user number.', 'Neraya vera vera service-ku nee yaaru nu theriyanum, un user number maari konjam vishayam mattum podhum na.'),
        },
        real: {
          shop: words('A bus pass: the conductor looks at it, and does not call the office.', 'Bus pass maari: conductor adha paapanga, office-ku phone panna maatanga.'),
          computer: words('“Log in with” another account often gives the app a signed token about you.', 'Vera oru account vechu login pannumbodhu, mukkalvaasi app-ku un pathi oru signed token thaan kidaikum.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
