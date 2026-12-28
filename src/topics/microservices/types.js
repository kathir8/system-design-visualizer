// Every type of this topic, taught with a good day and a bad day.
// `name` and `tech` are always English. Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
const both = (en, ta) => ({ en, ta })
const facts = (shop, computer) => ({ shop: both(...shop), computer: both(...computer) })
const day = (shop, computer) => ({ shop: both(...shop), computer: both(...computer) })

export const typesIntro = {
  title: 'Many ways to cut, and to stay whole',
  text: {
    en: 'Into how many pieces do you cut? One answer does not fit all, because a team of three has other troubles than a company with a hundred teams. If it stays one piece, with or without walls inside, the data is usually in one place too, and you are done. Only with many small pieces do two more questions come. Who keeps the data? And how do you get there from one big piece? For these you choose one answer each.',
    ta: 'Ethana thunda pirikuradhu? Ellarukum ore badhil set aagadhu, yen na moonu per irukura team-ku vera kashtam, nooru team irukura company-ku vera kashtam. Ulla suvar irundhaalum illanaalum, adhu ore thunda irundha, data-um mostly ore edathula thaan irukum, avlo thaan mudinjudhu. Neraya chinna thunda pirichaa mattum innum rendu kelvi varum. Data yaar kitta irukum? Oru periya thundula irundhu anga eppadi poradhu? Indha rendu kelvi-kum ovvoru badhil select pannanum.',
  },
}

export const typeGroups = [
  {
    title: 'Into how many pieces?',
    types: [
      {
        id: 'one', name: 'One big cart', tech: 'Monolith',
        good: day(
          ['Here many people order sets, a dosa and a tea. Gopal hands the tea over to Bhanu, and the set is ready at once. It is one line in one book. And the friends have only one cart to look after.',
            'Inga neraya per set order pannuranga, oru dosa, oru tea. Gopal tea-a Bhanu kaila kudukuranga, udane set ready. Ore book la ore line. Friends-ku paathuka vendiyadhum ore oru vandi thaan.'],
          ['Here many people book a seat and a ticket together. One part calls the other inside the same program, and the booking is ready at once. It is one row in one database. And the team has only one program to look after.',
            'Inga neraya per seat-um ticket-um onna book pannuranga. Ore program-kulla oru part innoru part-a kooptudhu, udane booking ready. Ore database la ore row. Team-ku paathuka vendiyadhum ore oru program thaan.']),
        bad: day(
          ['Two friends change something on the same day. The new juicer of Rafi is ready. But the new tea stove of Gopal leaks at the check, and must be repaired first. The cart is one piece, so it stays closed. Rafi waits, Bhanu waits, and so do all the customers.',
            'Ore naal rendu friends edhaiyo maathuranga. Rafi oda pudhu juicer ready. Aana check pannum bodhu Gopal oda pudhu tea adupu leak aagudhu, mudhalla adha repair pannanum. Vandi ore thundu, so adhu close-a ve iruku. Rafi wait pannuranga, Bhanu wait pannuranga, customers ellarum wait pannuranga.'],
          ['Two teams change something in the same release. The new reviews are ready. But the new tickets part fails its test, and must be repaired first. It is all one program, so nothing goes online. The other teams wait, and in our picture, with only one copy, so do all the users.',
            'Ore release la rendu team edhaiyo maathuranga. Pudhu reviews ready. Aana pudhu tickets part test la fail aagudhu, mudhalla adha sari pannanum. Ellam ore program, so edhuvum online pogala. Matha team ellam wait pannuranga. Namma padathula ore oru copy, so users-um wait pannuranga.']),
        gain: facts(
          ['It is simple. Everything is in one place, and handing over takes no time.', 'Simple. Ellam ore edathula iruku, kaimaatha neram aagadhu.'],
          ['It is simple. There is one program to build, test and run, and one part calls another without a network.', 'Simple. Kattavum test pannavum run pannavum ore program. Oru part innoru part-a network illama kooptudum.']),
        cost: facts(
          ['Every small change closes the whole cart. One bad part can stop all of them, and nobody can rent just one part.', 'Ovvoru chinna maathathukum mulu vandi-um close. Oru part ketta ellam ninnudalam, oru part-a mattum vaadagaiku edukka mudiyadhu.'],
          ['Every small change is a release of the whole program. One bad part can stop all of them, and you can only copy all of it.', 'Ovvoru chinna maathathukum mulu program-aiyum release pannanum. Oru part ketta ellam ninnudalam, copy pannina mulusa thaan panna mudiyum.']),
        when: facts(
          ['You are few people, and you are just starting.', 'Neenga konjam per thaan, ippo thaan aarambikureenga na.'],
          ['The team is small, or the app is new and you do not know yet how it will grow.', 'Team chinnadhu na. Illana app pudhusu, adhu eppadi valarum nu innum theriyala na.']),
        real: facts(
          ['The small shop at the corner. The same people sell rice, soap and pens at one counter.', 'Theru mooila irukura chinna kadai. Arisi, soap, pena nu ellathaiyum ore counter la adhe aalunga vikkuranga.'],
          ['The website of a school or a small cinema. One program shows the pages, takes the forms and sends the mails.', 'Oru school oda illana chinna theatre oda website. Ore program page kaatum, form vaangum, mail anuppum.']),
      },
      {
        id: 'modular', name: 'One cart with walls', tech: 'Modular monolith',
        good: day(
          ['It is still one cart, but with walls between the friends. Each has a page of their own in the book, and nobody looks into the page of another. Rafi draws new columns on his page, and nobody else has to stop. The tea for a set goes through a small window, and it is still quick.',
            'Innum adhe oru vandi thaan, aana friends naduvula suvar iruku. Book la ovvoruthar-kum thani page, oruthar page-a innoruthar paaka maatanga. Rafi avanga page la pudhu column poduranga, vera yaarum nikka vendam. Set-ku tea oru chinna jannal vazhiya varudhu, adhu innum fast thaan.'],
          ['It is still one program, but the parts inside are clearly apart. They are called modules. Each has tables of its own, and no other module reads them. The reviews change their tables, and no other module must be changed. The modules talk only through a small, agreed door, and that is still quick.',
            'Innum adhe oru program thaan, aana ulla part ellam thelivaa pirinju iruku. Adhuku peru modules. Ovvonnukum thani table, adha vera module padikadhu. Reviews adhoda table-a maathudhu, vera endha module-aiyum maatha vendam. Modules pesikuradhu munnadiye pesi vecha oru chinna vazhila mattum, adhu innum fast thaan.']),
        bad: day(
          ['The juicer makes a spark, and the fuse burns out. The walls do not help here, because it is still one cart with one fuse. Tea, dosa and juice are all dark, and everybody waits until Bhanu puts in a new fuse.',
            'Juicer la oru spark, fuse poiduchu. Inga suvar help pannaadhu, yen na innum ore vandi, ore fuse. Tea, dosa, juice moonum iruttu. Bhanu pudhu fuse podura varaikum ellarum wait pannuranga.'],
          ['The reviews use up all the memory, and the program stops. The clean modules do not help here, because it is still one program. Tickets, seats and reviews are all down, and everybody waits until the team starts the app again.',
            'Reviews memory muzhusaiyum saaptududhu, program ninnududhu. Suthama pirichu vecha modules inga help pannaadhu, yen na innum ore program. Tickets, seats, reviews moonum down. Team app-a marubadi start pannura varaikum ellarum wait pannuranga.']),
        gain: facts(
          ['Each friend can keep order on their own side. And if they want a small cart later, they already know where to cut.', 'Ovvoruthar-um avanga pakkatha ozhunga vechukalam. Apram chinna vandi venum na, enga vettanum nu munnadiye theriyum.'],
          ['Each team can work on its own module, and there is no network in between. If you want to split later, you already know where to cut.', 'Ovvoru team-um avanga module la vela seiyalam, naduvula network illa. Apram pirikanum na, enga vettanum nu munnadiye theriyum.']),
        cost: facts(
          ['Everybody must respect the walls, also on a busy day. And one fuse and one plug are still for all.', 'Busy-ana naal la kooda ellarum suvar-a madhikanum. Fuse-um plug-um innum ellarukum onnu thaan.'],
          ['Everybody must follow the rules between the modules, also in a hurry. And it is still released, copied and stopped as one program.', 'Avasarathula kooda ellarum modules naduvula irukura rule-a follow pannanum. Release, copy, stop ellam innum ore program-a thaan.']),
        when: facts(
          ['There are more friends than before, but one cart is still enough.', 'Friends munna vida adhigam, aana ore vandi innum podhum na.'],
          ['The app and the team grow, but you do not need services yet.', 'App-um team-um valarudhu, aana innum services thevai illa na.']),
        real: facts(
          ['A kitchen with a shelf for each person at home. Everybody cooks in one room, and nobody takes from another shelf without asking.', 'Veetla ovvoruthar-kum oru shelf irukura kitchen. Samayal ore room la, aana kekaama innoruthar shelf la irundhu yaarum eduka maatanga.'],
          ['A shopping app with one program for goods, orders and bills, where each of them is a module of its own.', 'Oru shopping app. Porul, order, bill ellam ore program, aana ovvonnum thani module.']),
      },
      {
        id: 'small', name: 'Many small carts', tech: 'Microservices',
        good: day(
          ['Rafi puts something new into his cart three times today: another juicer, a cooler, and a brighter lamp. Each time, only his cart is closed for a moment. Gopal and Bhanu do not even notice, and they go on selling.',
            'Rafi innaiku moonu thadava avanga vandi la pudhusa edhaiyo vekkuranga: vera juicer, oru cooler, innum velichama oru light. Ovvoru thadavaiyum konja neram avanga vandi mattum thaan close. Gopal-um Bhanu-um adha gavanikave illa, avanga paatuku vithute irukanga.'],
          ['The reviews team releases three new versions today. Each time, only the reviews stop for a moment, in our picture. The tickets and seats services are not released at all, and they go on answering.',
            'Reviews team innaiku moonu pudhu version release pannuranga. Namma padathula ovvoru thadavaiyum konja neram reviews mattum thaan nikkudhu. Tickets service-um seats service-um release aagave illa, adhu badhil anuppite iruku.']),
        bad: day(
          ['Here everybody orders a full plate: dosa, tea and juice. Nobody wants a plate with something missing. So Prakash must go to all the carts for each order, and wait until he has everything. Then the juice cart has no power. Tea and dosa are fine, but nobody gets a plate until it is back. The carts are cut in the wrong place. They look free, but they hang together like on one rope.',
            'Inga ellarum full plate order pannuranga: dosa, tea, juice. Edhavadhu kammiya irundha andha plate yaarukum vendam. So ovvoru order-kum Prakash ella vandi-kum poi, ellam kidaikura varaikum wait pannanum. Apram juice vandi la current illa. Tea-um dosa-um nalla thaan iruku, aana juice thirumba vara varaikum yaarukum plate kidaikadhu. Vandi ellam thappana edathula vettiyachu. Paaka thaniya theriyum, aana ore kayiru la kattina maari iruku.'],
          ['Here every booking needs all three services, one after the other. It was built so that a booking without one of them does not count, so it waits. Then the reviews service is down. Tickets and seats are fine, but no booking is finished until it is back. The app is cut in the wrong place. The services look free, but they can only work together. This is called a distributed monolith.',
            'Inga ovvoru booking-kum moonu service-um venum, onnu pinnadi onna. Adhula onnu illana kooda booking sellaadhu nu katti irukanga, so adhu wait pannum. Apram reviews service down. Tickets-um seats-um nalla thaan iruku, aana adhu thirumba vara varaikum endha booking-um mudiyala. App thappana edathula vettiyachu. Services paaka thaniya theriyum, aana onna irundha thaan vela seiya mudiyum. Idhuku peru distributed monolith.']),
        gain: facts(
          ['Each cart can change, stop and grow alone, and each friend works at their own speed.', 'Ovvoru vandi-um thaniya maaralam, thaniya nikkalam, thaniya valaralam. Ovvoruthar-um avanga speed la vela seiyalam.'],
          ['Each service can change, stop and grow alone, and each team releases when it is ready.', 'Ovvoru service-um thaniya maaralam, thaniya nikkalam, thaniya valaralam. Ovvoru team-um ready aana udane release pannalam.']),
        cost: facts(
          ['There are many plugs, books and wheels to look after. And whatever needs two carts takes longer.', 'Neraya plug, book, chakram ellam paathukanum. Rendu vandi thevaiyana order-ku neram adhigam.'],
          ['There are many programs and databases to run and to watch. Calls over the network are slower and can fail. And it is hard to find the right place to cut.', 'Neraya program, neraya database run panni paathukanum. Network call slow, fail-um aagalam. Enga vettanum nu kandupidikuradhum kashtam.']),
        when: facts(
          ['There are many friends, and most orders need only one cart.', 'Neraya friends irukanga, mukkalvaasi order-ku ore oru vandi podhum na.'],
          ['There are many teams, the parts really are different, and you have people who can run all of it.', 'Neraya team iruku, part ellam nijamave vera vera, adha ellam run panna aalum iruku na.']),
        real: facts(
          ['A food street. Each stall opens, closes and changes its food as it likes.', 'Food street. Ovvoru stall-um avanga ishtathuku open pannum, close pannum, menu maathum.'],
          ['A big shopping app on a sale day. Search, basket, payment and delivery often have a team and a service of their own.', 'Sale naal la oru periya shopping app. Search, basket, payment, delivery ovvonnukum mostly thani team, thani service.']),
      },
    ],
  },
  {
    title: 'Many pieces: who keeps the data?',
    types: [
      {
        id: 'shared', name: 'One book for all', tech: 'Shared database',
        good: day(
          ['The three small carts still write in one book. Bhanu asks, “How much did we sell so far?” Prakash looks once into the book, adds it up, and has the right answer at once. Nobody has to be asked.',
            'Moonu chinna vandi-um innum ore book la thaan ezhudhudhu. “Ippo varaikum evlo vithurukom?” nu Bhanu kekuranga. Prakash oru thadava book-a paathu kooti, udane sariyana badhil solluranga. Yaar kittayum keka vendam.'],
          ['The three services still use one database. Somebody asks, “How many requests so far?” One question to one database is enough, and the answer is right at once. No other service has to be asked.',
            'Moonu service-um innum ore database-a thaan use pannudhu. “Ippo varaikum evlo request?” nu oruthar kekuranga. Ore database-ku ore kelvi podhum, udane sariyana badhil varudhu. Vera endha service kittayum keka vendam.']),
        bad: day(
          ['Rafi counts all the juice of the whole month, and holds the book for a long time. In our picture, only one can use the book at a time. So Gopal and Bhanu cannot write anything, and cannot sell. Their stoves are hot, and all three lines wait for one book.',
            'Rafi indha maasam mulukka vitha juice-a ennuranga, romba neram book avanga kitta thaan iruku. Namma padathula oru nerathula oruthar thaan book-a use panna mudiyum. So Gopal, Bhanu-aala edhuvum ezhudha mudiyala, vikka mudiyala. Adupu soodu-a iruku, aana moonu line-um oru book-ku wait pannudhu.'],
          ['The reviews do one very long job in the database, and lock the table that all three use. A lock means that the others must wait. So tickets and seats cannot save anything. Nothing is wrong with them, and all three lines wait for one database.',
            'Reviews database la romba neelamana oru velai seiyudhu, moonum use pannura table-a lock pannidudhu. Lock na mathavanga wait pannanum. So tickets, seats-aala edhaiyum save panna mudiyala. Adhula endha problem-um illa, aana moonu line-um oru database-ku wait pannudhu.']),
        gain: facts(
          ['One look shows everything, and there is only one truth.', 'Oru thadava paatha ellam theriyum, unmai onnu thaan.'],
          ['One question can join all the data, and one transaction can save all of it together or not at all.', 'Ore kelvila ella data-vaiyum serkalam. Ore transaction la ellathaiyum onna save pannalam, illana onnume save aagadhu.']),
        cost: facts(
          ['Nobody can change the columns alone, and one who needs long holds up the others.', 'Yaarum thaniya column maatha mudiyadhu. Oruthar romba neram eduthuna mathavanga wait pannanum.'],
          ['Every change of a table must be agreed with all services. One slow job can hold up the others, and if the database stops, all of them stop.', 'Table la edha maathinaalum ella service-um othukanum. Oru slow-ana velai mathadha nirutha mudiyum, database ninna ellam ninnudum.']),
        when: facts(
          ['You just got your small carts, and it is too early to copy the book apart.', 'Chinna vandi ippo thaan vandhadhu, book-a pirika innum neram varala na.'],
          ['You split the program first and the data later, or the data must always be saved together.', 'Mudhalla program-a pirichutu data-va apram pirika poreenga na. Illana data eppovum onna save aaganum na.']),
        real: facts(
          ['One calendar on the kitchen wall for the whole family. Everybody sees everything, and only one can write at a time.', 'Kitchen suvathula mulu family-kum ore calendar. Ellarukum ellam theriyum, oru nerathula oruthar thaan ezhudha mudiyum.'],
          ['An older office app. It was split into some services, and all of them still use the old database.', 'Oru pazhaya office app. Sila service-a pirichachu, aana ellam innum andha pazhaya database-a thaan use pannudhu.']),
      },
      {
        id: 'own', name: 'A book for each cart', tech: 'Database per service',
        good: day(
          ['Each cart has its own book. Gopal sells hundreds of teas, all the same, so writing each line takes too long. He puts a new kind of book in his cart, with only small marks to count. Bhanu and Rafi keep their books, and go on selling.',
            'Ovvoru vandi-kum thani book. Gopal nooru kanakula tea vikkuranga, ellam ore maari, so ovvoru line-a ezhudha neram aagudhu. So avanga vandi la vera maari book vekkuranga, adhula enna kodu mattum poduvanga. Bhanu-um Rafi-um avanga book-a ye vechukitu, vithute irukanga.'],
          ['Each service has its own database. The tickets service only looks up one code at a time, so its team takes a key-value database for it. Seats and reviews keep their databases, and go on answering.',
            'Ovvoru service-kum thani database. Tickets service oru nerathula oru code-a mattum thaan thedum, so andha team adhuku oru key-value database edukuranga. Seats-um reviews-um adhoda database-a ye vechukitu, badhil anuppite iruku.']),
        bad: day(
          ['“How much did we sell so far?” Now Prakash must walk to all three carts and add up three books. While he walks, they go on selling. When he is back, he says 310, but by now it is 410. His answer is old before he says it.',
            '“Ippo varaikum evlo vithurukom?” Ippo Prakash moonu vandi-kum nadandhu poi, moonu book-aiyum kootanum. Avanga nadakkum bodhu inga vithute irukanga. Thirumbi vandhu 310 nu solluranga, aana ippo adhu 410. Avanga solluradhuku munnadiye andha badhil pazhasu aayiduchu.'],
          ['“How many requests so far?” Now somebody must ask all three services and add up three answers. In the meantime they go on working. At the end the sum is 12, but by now it is 16. The answer is old before it is there.',
            '“Ippo varaikum evlo request?” Ippo moonu service kittayum kettu, moonu badhilaiyum kootanum. Adhukulla adhu ellam vela senjute iruku. Kadaisila total 12 nu varudhu, aana ippo adhu 16. Badhil varuradhuku munnadiye pazhasu aayiduchu.']),
        gain: facts(
          ['Everybody can change their own book, and take the kind of book that fits their work.', 'Ovvoruthar-um avanga book-a maathikalam, avanga velaiku yetha book-a vechukalam.'],
          ['Each service can change its own tables, and take the database that fits its work. If one database stops, the others go on.', 'Ovvoru service-um adhoda table-a maathikalam, adhoda velaiku yetha database-a vechukalam. Oru database ninna mathadhu odum.']),
        cost: facts(
          ['A question about everything needs a look into every book. And the books can say different things for some time.', 'Ellathaiyum pathi oru kelvi na, ovvoru book-aiyum paakanum. Konja neram book ellam vera vera sollalam.'],
          ['A question about everything needs an answer from every service. And the databases can say different things for some time. “Saga” and “Strong and eventual consistency” come later.', 'Ellathaiyum pathi oru kelvi na, ovvoru service-um badhil sollanum. Konja neram database ellam vera vera sollalam. “Saga”, “Strong and eventual consistency” apram varum.']),
        when: facts(
          ['The carts really work alone, and nobody wants to wait for the book of another.', 'Vandi ellam nijamave thaniya vela seiyudhu, innoruthar book-ku yaarum wait panna virumbala na.'],
          ['You really want services that change alone. It is the usual way for microservices.', 'Thaniya maarura services nijamave venum na. Microservices-ku idhu thaan vazhakkamana vazhi.']),
        real: facts(
          ['The bank, the school and the hospital each have a file about you. None of them reads the file of another, they ask you.', 'Bank, school, hospital moonu kittayum unna pathi oru file iruku. Oruthar file-a innoruthar padika maatanga, unna thaan kepanga.'],
          ['A big shopping app. The basket may be in a fast key-value store, and the orders in an SQL database.', 'Oru periya shopping app. Basket oru fast-ana key-value store la irukalam, order ellam SQL database la irukalam.']),
      },
    ],
  },
  {
    title: 'Many pieces: how do you get there?',
    types: [
      {
        id: 'fig', name: 'One part at a time', tech: 'Strangler fig pattern',
        good: day(
          ['Everybody comes past Prakash, and he has a sign. At first he sends all of them to the big cart. Then the small juice cart is ready, and from now on he sends the juice people there. Later the tea moves in the same way. All the time everything is sold, and only dosa is left on the big cart.',
            'Ellarum Prakash-a thaandi thaan varanum, avanga kitta oru board iruku. Mudhalla ellaraiyum periya vandi-ku anuppuranga. Apram chinna juice vandi ready, ippo irundhu juice venum na anga anuppuranga. Apram tea-um idhe maari maarudhu. Ivlo neramum ellam vithute iruku, periya vandi la ippo dosa mattum thaan baaki.'],
          ['Every request goes through a proxy at the front. At first it sends all of them to the monolith. Then the new reviews service is ready, and the proxy sends the reviews there. Later the tickets move in the same way. The name comes from a fig plant that grows around an old tree, until it can stand alone.',
            'Ella request-um munnadi irukura oru proxy vazhiya thaan pogum. Mudhalla adhu ellathaiyum monolith-ku anuppudhu. Apram pudhu reviews service ready, reviews-a proxy anga anuppudhu. Apram tickets-um idhe maari maarudhu. Indha peru oru athi chedi la irundhu vandhadhu. Adhu oru pazhaya marathai suthi valarndhu, kadaisila thaniya nikkum.']),
        bad: day(
          ['The juice has moved, the rest has not. Then Prakash goes to eat, and takes the sign with him. Nobody knows where to go now, so all of them wait at the entrance. The carts are open and have nothing to do. When he is back, the line gets shorter.',
            'Juice maariyaachu, mathadhu innum maarala. Appo Prakash saapida poranga, board-aiyum eduthutu poranga. Ippo enga poganum nu yaarukum theriyala, so ellarum vaasal la ye wait pannuranga. Vandi ellam open, aana velaiye illa. Avanga thirumba vandha apram line chinnadhu aagudhu.'],
          ['The reviews have moved, the rest has not. Then the proxy stops. Every request must go through it, so all of them wait at the front. The monolith and the new service run, and have nothing to do. When the proxy is back, the line gets shorter. So run more than one proxy.',
            'Reviews maariyaachu, mathadhu innum maarala. Appo proxy ninnududhu. Ella request-um adhu vazhiya thaan poganum, so ellam munnadiye wait pannudhu. Monolith-um pudhu service-um odudhu, aana velaiye illa. Proxy thirumba vandha apram line chinnadhu aagudhu. So onnuku mela proxy vechuko.']),
        gain: facts(
          ['The selling never has to stop. If a new cart makes trouble, he sends only its people back to the big one.', 'Viyabaram nikkave vendam. Pudhu vandi la problem na, andha customers-a mattum thirumba periya vandi-ku anuppuvanga.'],
          ['The app stays online, and each step is small. If a new service makes trouble, the proxy sends only its requests back to the old part.', 'App online la ye irukum, ovvoru step-um chinnadhu. Pudhu service la problem na, andha request-a mattum proxy thirumba pazhaya part-ku anuppum.']),
        cost: facts(
          ['For a long time you look after the big cart, the small ones and the sign.', 'Romba naal periya vandi, chinna vandi, board nu ellathaiyum paathukanum.'],
          ['For a long time you run the old app, the new services and the proxy together, and their data must agree.', 'Romba naal pazhaya app, pudhu services, proxy ellathaiyum onna run pannanum. Adhoda data-um onnuku onnu othupoganum.']),
        when: facts(
          ['The big cart is important, and you cannot close it for long.', 'Periya vandi mukkiyam, adha romba neram close panna mudiyadhu na.'],
          ['The app is big and people use it every day.', 'App perusu, adha dhinamum makkal use pannuranga na.']),
        real: facts(
          ['You repair the house room by room, and live in the other rooms.', 'Veeta oru oru room-a repair pannuvanga, matha room la kudi irupanga.'],
          ['An old bank app. First only the page with the account balance is new, later the payments, and then the rest.', 'Oru pazhaya bank app. Mudhalla balance page mattum pudhusu, apram payment, apram mathadhu.']),
      },
      {
        id: 'once', name: 'All in one night', tech: 'Big bang rewrite',
        good: day(
          ['The three small carts were built and tried somewhere else. In the night, when nobody comes, the big cart goes and the small ones come. In the morning everything works. Nobody needed a sign, and there were never old and new carts side by side.',
            'Moonu chinna vandi-aiyum vera edathula katti, try panni paathutaanga. Raathiri yaarum varaadha neram periya vandi pogudhu, chinna vandi varudhu. Kaalaila ellam nalla vela seiyudhu. Board thevaipadala, pazhaya vandi-um pudhu vandi-um pakkathula pakkathula nikkavum illa.'],
          ['The three new services were built and tested beside the old app. In the night, when nobody is online, the monolith goes off and the services go on. In the morning everything works. Nobody needed a proxy to share the requests between old and new.',
            'Pazhaya app pakkathula ye moonu pudhu service-um katti test pannitaanga. Raathiri yaarum online la illadha neram monolith off aagudhu, services on aagudhu. Kaalaila ellam nalla vela seiyudhu. Request-a pazhasukum pudhusukum pirika proxy thevaipadala.']),
        bad: day(
          ['In the morning the new carts are there, but their plugs do not fit at this place. The big cart is already sold. So nobody sells anything, and all the people wait until the plugs are changed. It would be the same trouble with one small cart, but here it is all of them at once.',
            'Kaalaila pudhu vandi ellam vandhachu, aana adhoda plug inga set aagala. Periya vandi-a munnadiye vithutaanga. So yaarum edhuvum vikala, plug maathura varaikum ellarum wait pannuranga. Oru chinna vandi na oru problem thaan, inga ellam ore nerathula.'],
          ['In the morning the new services are there, but they cannot reach their databases. The old app is already gone. So nobody gets an answer, and everything waits until it is repaired. With one service it would be a small trouble, but here it is all of them at once.',
            'Kaalaila pudhu services ellam vandhachu, aana andha services-aala database-a reach panna mudiyala. Pazhaya app munnadiye poiduchu. So yaarukum badhil varala, sari pannura varaikum ellam wait pannudhu. Oru service na chinna problem thaan, inga ellam ore nerathula.']),
        gain: facts(
          ['It is over in one night, and you never look after old and new carts together.', 'Ore raathiri la mudinjudum, pazhaya vandi-aiyum pudhu vandi-aiyum onna paathuka vendam.'],
          ['It is over in one night, and you never run old and new together.', 'Ore raathiri la mudinjudum, pazhasaiyum pudhusaiyum onna run panna vendam.']),
        cost: facts(
          ['For a long time you build and nobody sees anything of it. And if something is wrong, all of it is wrong at once.', 'Romba naal kattite irupeenga, yaarum adha paaka maatanga. Edhavadhu thappa pona, ellame ore nerathula thappa pogum.'],
          ['For a long time you build and no user has anything of it. And you find out only on the last day if it works.', 'Romba naal kattite irupeenga, user-ku adhula edhuvum kidaikadhu. Adhu vela seiyudha nu kadaisi naal la thaan theriyum.']),
        when: facts(
          ['The cart is small, and it may be closed for a night or longer.', 'Vandi chinnadhu, oru raathiri illana adhuku melayum close-a irundha paravala na.'],
          ['The app is small, and a break is not a big problem. And keep the old one ready to come back.', 'App chinnadhu, konja neram ninnaalum paravala na. Pazhaya app-a ready-a vechuko, thevai na thirumba maathalam.']),
        real: facts(
          ['Moving to a new house in one day. If the key does not fit, the whole family stands in front of the door.', 'Ore naal la pudhu veetuku maaruradhu. Saavi set aagala na, mulu family-um vaasal la nikkum.'],
          ['A small club makes a new website and changes over on Sunday night.', 'Oru chinna club pudhu website katti, Sunday raathiri maathiduvanga.']),
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
