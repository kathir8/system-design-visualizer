// Four common ways to join a frontend and a backend, each taught with a good day and a bad day.
// `name` and `tech` are always English. Code for each type lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
const both = (en, ta) => ({ en, ta })

export const typesIntro = {
  title: 'How do the two sides belong together?',
  text: both(
    'Every app has something in front and something behind. But who builds the two sides, and how close are they? One small team wants it simple. Two teams want to work without waiting for each other. Phones and laptops want different answers. And some people do not want to build a back at all. That is why there is more than one way.',
    'Ella app-kum munnadi onnu, pinnadi onnu irukum. Aana rendaiyum yaaru kattuvanga, rendum evlo kitta irukum? Chinna team-ku simple-a irukanum. Rendu team irundha, oruthar innorutharuku wait panna koodadhu. Phone-kum laptop-kum vera vera badhil venum. Sila peruku pinnadi part-a kattave ishtam illa. Adhanala thaan ore vazhi illama neraya vazhi iruku.',
  ),
}

export const typeGroups = [
  {
    title: 'Who builds the front and the back?',
    types: [
      {
        id: 'together', name: 'One room for both', tech: 'One project (full-stack app)',
        good: {
          sim: { seats: 3, room: 'one', models: true, events: [{ at: 8, model: true }], loop: 10 },
          shop: both('A small shop keeps the front and the back in one room, with one team. When a new shoe comes, the team changes the sign in front and the shelf behind at the same moment. So whoever asks for it gets it.',
            'Chinna kadai, munnadiyum pinnadiyum ore room, ore team. Pudhu shoe vandha, munnadi board-aiyum pinnadi shelf-aiyum ore nerathula maathiduvanga. So yaar kettaalum andha shoe kidaikum.'),
          computer: both('The frontend and the backend are one project, with one team. When a new shoe comes, the team changes the screen and the data at the same moment. So whoever orders it gets it.',
            'Frontend-um backend-um ore project, ore team. Pudhu shoe vandha, screen-aiyum data-vaiyum ore nerathula maathiduvanga. So yaar order pannaalum andha shoe kidaikum.'),
        },
        bad: {
          sim: { seats: 3, room: 'one', events: [{ at: 7, close: true }, { at: 13, look: true, open: true }], loop: 19 },
          shop: both('The team wants a new colour in the front. But it is all one room, so the whole shop must close for that. The shelves are full, and still everyone who comes gets nothing.',
            'Munnadi pudhu colour adikanum nu team ninaikuranga. Aana ellam ore room, so mulu kadai-aiyum moodanum. Shelf full-a iruku, aanaalum varavanga ellarukum onnum kidaikadhu.'),
          computer: both('The team wants a new look for the screen. But it is all one project on one server, so the whole app starts again for that. Nothing is wrong with the backend, and still everyone who comes gets nothing.',
            'Screen-ku pudhu look venum nu team ninaikuranga. Aana ellam ore server la ore project, so mulu app-um marubadi start aagudhu. Backend la endha thappum illa, aanaalum varavanga ellarukum onnum kidaikadhu.'),
        },
        gain: {
          shop: both('It is simple. There is one room and one team, and both sides always fit together.', 'Romba simple. Ore room, ore team, rendu pakkamum eppovum onnuku onnu porundhum.'),
          computer: both('It is simple. There is one project to build and to put online, and both sides always fit together.', 'Romba simple. Kattavum online podavum ore project thaan, rendu pakkamum eppovum onnuku onnu porundhum.'),
        },
        cost: {
          shop: both('A small change in the front touches the whole room. With many workers, everyone stands in the way of the others.', 'Munnadi oru chinna maathathuku mulu room-aiyum thodanum. Neraya per vela paatha, oruthar vazhila innoruthar nippanga.'),
          computer: both('A small change in the screen means putting the whole app online again. With many people, everyone waits for the others.', 'Screen la oru chinna maathathuku mulu app-aiyum marubadi online podanum. Neraya per irundha, oruthar innorutharuku wait pannanum.'),
        },
        when: {
          shop: both('The shop is small, and the same people do everything.', 'Kadai chinnadhu, ellathaiyum adhe aalunga thaan seiyuranga na.'),
          computer: both('The app is small or new, and one team builds all of it.', 'App chinnadhu illana pudhusu, ore team thaan ellathaiyum kattudhu na.'),
        },
        real: {
          shop: both('A juice stall. The same people press the fruit and hand you the glass.', 'Juice kadai. Pazham puliyuradhum, glass kudukuradhum adhe aalunga thaan.'),
          computer: both('The website of a school, made and kept by one small team.', 'Oru school oda website. Oru chinna team thaan adha katti paathukudhu.'),
        },
      },
      {
        id: 'separate', name: 'Two rooms, one slip', tech: 'Separate frontend and backend',
        good: {
          sim: { seats: 3, events: [{ at: 6, look: true }], loop: 8 },
          shop: both('The front and the back are two rooms with two teams. They only agree on the slip. The front gets a new colour, and the back room goes on working. Everyone still gets a box.',
            'Munnadiyum pinnadiyum rendu room, rendu team. Slip eppadi irukanum nu mattum pesi vechirukanga. Front-ku pudhu colour varudhu, pinnadi room adhu paatuku vela seiyudhu. Ellarukum innum box kidaikudhu.'),
          computer: both('The frontend and the backend are two projects with two teams. They only agree on how a request looks. The frontend gets a new look, and the backend goes on working. Everyone still gets an answer.',
            'Frontend-um backend-um rendu project, rendu team. Request eppadi irukanum nu mattum pesi vechirukanga. Frontend-ku pudhu look varudhu, backend adhu paatuku vela seiyudhu. Ellarukum innum badhil kidaikudhu.'),
        },
        bad: {
          sim: { seats: 3, events: [{ at: 7, backForm: true }, { at: 17, frontForm: true }], loop: 22 },
          shop: both('The back room starts to use a new slip and tells nobody. The front still sends the old one, and the back cannot read it. Everyone gets nothing, until the front has the new slip too.',
            'Pinnadi room pudhu slip use panna aarambikudhu, yaarukum sollala. Front innum pazhaya slip-a thaan anuppudhu, adha back-ala padika mudiyala. Front-kum pudhu slip varra varaikum ellarukum onnum kidaikadhu.'),
          computer: both('The backend starts to use a new form for requests and tells nobody. The frontend still sends the old one, and the backend cannot read it. Everyone gets nothing, until the frontend uses the new form too.',
            'Backend request-ku pudhu form use panna aarambikudhu, yaarukum sollala. Frontend innum pazhaya form-a thaan anuppudhu, adha backend-ala padika mudiyala. Frontend-um pudhu form-ku maarura varaikum ellarukum onnum kidaikadhu.'),
        },
        gain: {
          shop: both('Each room can change alone, and each team works at its own speed. More fronts can use the same back.', 'Ovvoru room-um thaniya maaralam, ovvoru team-um avanga speed la vela seiyalam. Innum neraya front adhe back-a use pannalam.'),
          computer: both('Each side can change alone, and each team works at its own speed. A website and a phone app can use the same backend.', 'Ovvoru pakkamum thaniya maaralam, ovvoru team-um avanga speed la vela seiyalam. Website-um phone app-um adhe backend-a use pannalam.'),
        },
        cost: {
          shop: both('There are two rooms to look after. Both teams must agree on the slip, and tell each other before it changes.', 'Paathuka rendu room. Slip pathi rendu team-um othukanum, maathuradhuku munnadi solli aaganum.'),
          computer: both('There are two projects to look after. Both teams must agree on the requests, and tell each other before they change.', 'Paathuka rendu project. Request pathi rendu team-um othukanum, maathuradhuku munnadi solli aaganum.'),
        },
        when: {
          shop: both('Different people do the selling and the storing, or you sell in more than one place.', 'Vikuravanga vera, box paathukuravanga vera na. Illana onnuku mela edathula vikura na.'),
          computer: both('Different people build the two sides, or you have a website and a phone app.', 'Rendu pakkathaiyum vera vera aalunga kattuna. Illana website-um phone app-um rendum iruku na.'),
        },
        real: {
          shop: both('A hospital. The desk in front and the lab behind are separate, and one paper form joins them.', 'Hospital. Munnadi desk vera, pinnadi lab vera. Oru paper form thaan rendaiyum inaikudhu.'),
          computer: both('Most shopping and banking apps. The app on your phone is one project, and the backend is another.', 'Mukkalvaasi shopping app, bank app. Un phone la irukura app oru project, backend innoru project.'),
        },
      },
      {
        id: 'helper', name: 'A helper for each kind of customer', tech: 'Backend for frontend (BFF)',
        good: {
          sim: { seats: 4, helpers: ['family', 'school'], kinds: ['family', 'family', 'school', 'school'] },
          shop: both('Families want one pair. Schools want a big carton. So each kind has a helper of its own at the wall. The helper asks the back room, and packs just what these customers need.',
            'Family-ku oru jodi podhum. School-ku periya carton venum. So suvar kitta ovvoru vagaikum thani helper. Helper pinnadi room kitta kettu, avanga customer-ku thevaiyanadha mattum pack pannuvanga.'),
          computer: both('Phones want a short answer. Laptops want the full list. So each kind has a small backend of its own in between. It asks the main backend, and sends just what this screen needs.',
            'Phone-ku chinna badhil podhum. Laptop-ku mulu list venum. So naduvula ovvoru vagaikum thani chinna backend. Adhu main backend kitta kettu, andha screen-ku thevaiyanadha mattum anuppum.'),
        },
        bad: {
          sim: { seats: 4, helpers: ['family', 'school'], kinds: ['family', 'family', 'school', 'school'], events: [{ at: 3, price: true }, { at: 15, tell: true }], loop: 20 },
          shop: both('Each helper keeps a price list. The price changes, and the helper for families hears it at once. Nobody told the helper for schools. So schools get the old price, until somebody remembers.',
            'Ovvoru helper kittaiyum oru price list iruku. Price maarudhu, family helper-ku udane theriyudhu. School helper-ku yaarum sollala. So yaaravadhu nyabagam vandhu solra varaikum school-ku pazhaya price thaan.'),
          computer: both('Each small backend has the price rule in its own code. The rule changes, and the one for phones is changed at once. The one for laptops is forgotten. So laptops show the old price, until somebody remembers.',
            'Ovvoru chinna backend code laiyum price rule iruku. Rule maarudhu, phone-ku irukuradhu udane maarudhu. Laptop-ku irukuradha marandhutanga. So yaaravadhu nyabagam vandhu maathura varaikum laptop la pazhaya price thaan.'),
        },
        gain: {
          shop: both('Every kind of customer gets just what fits. A change for schools does not touch the families.', 'Ovvoru vagai customer-kum avangaluku porundhuradhu mattum kidaikum. School-ku oru maatham panna, family-a adhu thodadhu.'),
          computer: both('Every kind of screen gets just what fits, so phones load less. A change for laptops does not touch the phones.', 'Ovvoru vagai screen-kum adhuku porundhuradhu mattum pogum, so phone kammiya load pannum. Laptop-ku oru maatham panna, phone-a adhu thodadhu.'),
        },
        cost: {
          shop: both('There are more helpers to pay, and one more stop on the way. A rule that every helper keeps must be changed at every helper.', 'Sambalam vaangura helper adhigam, vazhila innum oru stop. Ella helper-um vechiruka rule-a, ovvoru helper kittaiyum maathanum.'),
          computer: both('There are more programs to run, and one more stop on the way. A rule that is copied into each one must be changed in each one.', 'Odura program adhigam, vazhila innum oru stop. Ellathulaiyum copy panna rule-a, ovvonnulaiyum maathanum.'),
        },
        when: {
          shop: both('Your customers want very different things from the same shelves.', 'Adhe shelf la irundhu customer romba vera vera vishayam kekkuranga na.'),
          computer: both('A phone, a laptop and a TV need very different answers from the same data.', 'Adhe data la irundhu phone, laptop, TV moonukum romba vera vera badhil venum na.'),
        },
        real: {
          shop: both('A bank with one counter for families and another one for big companies.', 'Oru bank. Family-ku oru counter, periya company-ku innoru counter.'),
          computer: both('Video apps, where the phone and the TV show very different screens.', 'Video app. Phone la oru maari screen, TV la romba vera maari screen.'),
        },
      },
      {
        id: 'rented', name: 'A rented back room', tech: 'Ready-made backend (BaaS)',
        good: {
          sim: { seats: 4, room: 'rented', workers: 3, others: true },
          shop: both('This shop opened today, and it has no back room of its own. It rents a place in a big store that other shops use too. The workers and the shelves are already there, so everyone gets a box quickly.',
            'Indha kadai inaiku thaan open aachu, sondhama pinnadi room illa. Matha kadai-um use pannura oru periya store la vaadagaiku edam eduthirukanga. Worker, shelf ellam munnadiye iruku, so ellarukum seekiram box kidaikudhu.'),
          computer: both('This app started today, and nobody wrote a backend for it. It rents a ready-made one that other apps use too. The servers and the data store are already there, so everyone gets an answer quickly.',
            'Indha app inaiku thaan start aachu, adhuku yaarum backend ezhudhala. Matha app-um use pannura oru ready-made backend-a vaadagaiku eduthirukanga. Server, data store ellam munnadiye iruku, so ellarukum seekiram badhil kidaikudhu.'),
        },
        bad: {
          sim: { seats: 4, room: 'rented', workers: 3, others: true, printing: true },
          shop: both('One customer in three wants a name on the shoe. The rented store does not do that, and the shop cannot change the store. These customers go home with nothing.',
            'Moonu customer la oruthar shoe mela per venum nu kekkuranga. Vaadagai store adha seiyadhu, kadai-ala andha store-a maathavum mudiyadhu. Andha customer ellam verum kaiyoda poranga.'),
          computer: both('One order in three wants a name on the shoe. The ready-made backend cannot do that, and the team cannot change it. These orders fail.',
            'Moonu order la onnu shoe mela per venum nu kekkudhu. Ready-made backend-ala adhu mudiyadhu, team-ala adha maathavum mudiyadhu. Andha order ellam fail aagudhu.'),
        },
        gain: {
          shop: both('You can open on the first day. Somebody else looks after the store, also when many customers come.', 'Modhal naale kadai open pannalam. Neraya customer vandhaalum store-a vera yaaro paathupanga.'),
          computer: both('You can start on the first day. Somebody else looks after the servers, also when many people come.', 'Modhal naale start pannalam. Neraya per vandhaalum server-a vera yaaro paathupanga.'),
        },
        cost: {
          shop: both('You can only do what the store offers. The rent grows with every box, and moving to another store is hard.', 'Store enna kudukudho adhu mattum thaan seiya mudiyum. Box adhigam aana vaadagai-um adhigam, vera store-ku maaruradhu kashtam.'),
          computer: both('You can only do what the service offers. The price grows with use, and moving to another one is hard.', 'Andha service enna kudukudho adhu mattum thaan seiya mudiyum. Use adhigam aana selavum adhigam, vera onnuku maaruradhu kashtam.'),
        },
        when: {
          shop: both('You want to open soon, and your customers want the usual things.', 'Seekiram kadai open pannanum, customer-um saadharana vishayam thaan kekkuranga na.'),
          computer: both('You want to try an idea soon, with few people and the usual needs.', 'Konja per vechu, saadharana thevaigaloda, oru idea-va seekiram try pannanum na.'),
        },
        real: {
          shop: both('A home cook who sells food from a rented kitchen that others use too.', 'Veetla samaikuravanga, matha per-um use pannura vaadagai kitchen la irundhu saapadu vikuradhu.'),
          computer: both('The first version of a new app, made in a few days with Firebase or Supabase.', 'Oru pudhu app oda modhal version. Firebase illana Supabase vechu konja naal la mudichadhu.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
