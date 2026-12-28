// Every common way of service discovery, taught with a good day and a bad day.
// `name` and `tech` are always English. Code for each type lives in notes.js, not here. Every explanation has a `shop` and a
// `computer` version, each in `en` and `ta`, and the page shows the one that matches the picture.

export const typesIntro = {
  title: 'Three questions, and answers that fit together',
  text: {
    en: 'Every harbour must answer three questions. Who finds the ice cart? Who writes on the board? And how does the board notice that a cart is gone? No single answer is right everywhere. It depends on how many ask, how often things change, and how much you want to look after yourself. The answers work together as a set. The tool Eureka is one set: look for yourself, each cart tells it, listen for the bell. Kubernetes is another: one counter looks for all, somebody walks and looks, ask each cart. A slip and a helper beside each seller are special kinds of looking for yourself. And somebody who walks and looks also sees that a cart is gone, so then you only ask who can really sell.',
    ta: 'Ovvoru harbour-um moonu kelvi-ku badhil sollanum. Ice vandiya yaar kandupidikuranga? Board la yaar ezhudhuranga? Oru vandi poiduchu nu board-ku eppadi theriyum? Ella edathukum ore badhil set aagadhu. Evlo per kekuranga, evlo adikadi maarudhu, neeye evlo paathuka ready, idha poruthu thaan edhu sari nu irukum. Badhil ellam oru set-a serndhu velai seiyum. Eureka ngura tool oru set: neeye thedu, ovvoru vandi-um sollum, mani satham kelu. Kubernetes innoru set: ellarukum oru counter thedum, oruthar nadandhu paapanga, ovvoru vandi kittaiyum kelu. Slip-um, ovvoru seller pakkathula irukura helper-um, neeye thedura vazhi oda special type thaan. Nadandhu paakuravanga oru vandi poiduchu nu-m paathuduvanga, so appo yaaraala unmaiya vikka mudiyum nu mattum ketta podhum.',
  },
}

export const typeGroups = [
  {
    title: 'Who finds the ice cart?',
    types: [
      {
        id: 'self', name: 'Look for yourself', tech: 'Client-side discovery',
        good: {
          shop: {
            en: 'Stella and Meena each have a helper. Both helpers read the board themselves, pick the next pole in turn, and run straight there. Nobody stands in between. When Raja says bye, no helper goes there any more.',
            ta: 'Stella kitta oru helper, Meena kitta oru helper. Rendu perum avangale board-a padichu, mura padi adutha pole-a select panni, neraa anga oduranga. Naduvula yaarum illa. Raja bye sonnadhum, endha helper-um anga pogala.',
          },
          computer: {
            en: 'Orders and Booking both ask the registry themselves. Each one picks the next address in turn and sends its request straight there. No other computer stands in between. When a copy signs off, nobody asks it any more.',
            ta: 'Orders, Booking rendum thaane registry kitta kekudhu. Ovvonnum mura padi adutha address-a select panni, request-a neraa anga anuppudhu. Naduvula vera computer illa. Oru copy sign off pannadhum, adhu kitta yaarum kekala.',
          },
        },
        bad: {
          shop: {
            en: 'Raja’s cart breaks, and for a few seconds Pole 3 is still on the board. Both helpers run there for nothing. Anto knows what to do and runs on to the next pole. The helper of Meena never learned that. He goes back with nothing.',
            ta: 'Raja vandi odanjuduchu, sila second Pole 3 innum board la iruku. Rendu helper-um anga summa oduranga. Enna pannanum nu Anto-ku theriyum, so adutha pole-ku oduranga. Meena oda helper adha kathukave illa. Avanga verum kaiyoda thirumbi poranga.',
          },
          computer: {
            en: 'A copy crashes, and for a few seconds its address is still in the registry. Orders and Booking both ask there and get no answer. Orders tries the next address. The team of Booking forgot to write that part, so its request fails.',
            ta: 'Oru copy crash aagudhu, sila second adhoda address innum registry la iruku. Orders, Booking rendum anga kettu, badhil varala. Orders adutha address-a try pannudhu. Booking team andha part-a ezhudha marandhutanga, so adhoda request fail aagudhu.',
          },
        },
        gain: {
          shop: { en: 'The shortest way. The helper chooses the pole himself, and there is no counter that can close.', ta: 'Romba kitta vazhi. Helper avangale pole-a select pannuvanga. Mooda koodiya counter edhuvum illa.' },
          computer: { en: 'No extra stop on the way. Each service can choose by its own rule, and there is no load balancer in the middle that can fail.', ta: 'Vazhila extra stop illa. Ovvoru service-um adhoda sondha rule padi select pannalam. Naduvula fail aaga koodiya load balancer-um illa.' },
        },
        cost: {
          shop: { en: 'Every helper must learn it all: read the board, take turns, run on when nobody is there.', ta: 'Ovvoru helper-um ellam kathukanum: board-a padikanum, mura padi poganum, yaarum illana aduthadhuku odanum.' },
          computer: { en: 'This code must be in every service, and in every programming language that you use.', ta: 'Indha code ovvoru service layum venum, nee use pannura ovvoru programming language layum venum.' },
        },
        when: {
          shop: { en: 'There are only a few helpers, all are trained in the same way, and every second counts.', ta: 'Konjam helper thaan, ellarum ore maari kathukitanga, ovvoru second-um mukkiyam na.' },
          computer: { en: 'All your services use the same language and the same ready-made library, or the extra stop is too slow for you.', ta: 'Un service ellam ore language, ore ready-made library use pannudhu na. Illana andha extra stop unaku romba slow na.' },
        },
        real: {
          shop: { en: 'At a railway station you look at the big board yourself and walk to your platform.', ta: 'Railway station la nee neraa periya board-a paathu, un platform-ku nadakura la, adhe thaan.' },
          computer: { en: 'Java services with Eureka. A library in each service gets the list from the registry and picks a copy from it.', ta: 'Eureka use pannura Java service. Ovvoru service kullayum oru library iruku. Adhu registry la irundhu list-a vaangi, oru copy-a select pannum.' },
        },
      },
      {
        id: 'counter', name: 'One counter looks for all', tech: 'Server-side discovery',
        good: {
          shop: {
            en: 'Anto always goes to the ice counter. Rekha reads the board and runs to the right pole. Siva comes to Pole 5, and later Pandi goes home. Rekha knows it from the board. For Anto nothing changes, his way is always the same.',
            ta: 'Anto eppovum ice counter-ku thaan poranga. Rekha board-a padichu, correct-ana pole-ku oduranga. Siva Pole 5 ku varanga, apram Pandi veetuku poranga. Board-a paathu Rekha-ku adhu theriyum. Anto-ku edhuvum maarala, avanga vazhi eppovum onnu thaan.',
          },
          computer: {
            en: 'Orders sends every request to the load balancer, always to the same address. The load balancer knows the list and picks a copy. One copy starts and another one stops. For Orders nothing changes.',
            ta: 'Orders ella request-aiyum load balancer-ku, eppovum ore address-ku anuppudhu. Load balancer-ku list theriyum, adhu oru copy-a select pannum. Oru copy start aagudhu, innonnu nikkudhu. Orders-ku edhuvum maarala.',
          },
        },
        bad: {
          shop: {
            en: 'Rekha is away for a while, and nobody else is at the counter. Three carts full of ice are standing there. But Anto only knows the counter, so he waits a moment and goes back with nothing.',
            ta: 'Rekha konja neram illa, counter la vera yaarum illa. Ice niranja moonu vandi anga nikkudhu. Aana Anto-ku counter mattum thaan theriyum, so konjam wait pannitu, verum kaiyoda thirumbi poranga.',
          },
          computer: {
            en: 'The only load balancer is down. Three good copies of Payments are running. But Orders only knows the address of the load balancer, so its requests fail. That is why people run more than one.',
            ta: 'Irukura ore load balancer down. Payments oda nalla copy moonu odudhu. Aana Orders-ku load balancer address mattum thaan theriyum, so request fail aagudhu. Adhanala thaan onnuku mela vechukuvanga.',
          },
        },
        gain: {
          shop: { en: 'Helpers need to learn nothing. They only know the way to one counter.', ta: 'Helper edhaiyum kathuka vendam. Oru counter-ku vazhi therinja podhum.' },
          computer: { en: 'The services stay simple, in any language. The code for finding a copy is in one place.', ta: 'Endha language-a irundhalum service simple-a irukum. Copy-a kandupidikura code ore edathula iruku.' },
        },
        cost: {
          shop: { en: 'The ice makes one more stop. And the counter must never be empty, so you need a second person.', ta: 'Ice innoru edathula ninnu varum. Counter eppovum kaaliya iruka koodadhu, so rendavadhu aal venum.' },
          computer: { en: 'One more stop for each request, and one more part that must never fail. So you need at least two of them.', ta: 'Ovvoru request-kum innoru stop. Fail aaga koodadha innoru part. So kammiyadhu rendu venum.' },
        },
        when: {
          shop: { en: 'Many different people need ice, and you cannot teach all of them how to read the board.', ta: 'Vera vera aalunga niraya perukku ice venum, ellarukum board padika solli thara mudiyadhu na.' },
          computer: { en: 'Your services are written in different languages, or your platform already gives you this for free.', ta: 'Un service ellam vera vera language la iruku na, illana un platform la idhu munnadiye iruku na.' },
        },
        real: {
          shop: { en: 'A hotel desk that calls an auto for you. You only talk to the desk, and it knows which driver is free.', ta: 'Hotel reception unaku oru auto koopidum. Nee reception kitta mattum pesuva, endha driver free nu avangaluku theriyum.' },
          computer: { en: 'A Service in Kubernetes has one address that stays the same, and passes each request on to a copy that is ready. A load balancer in the cloud with a group of servers works like this too.', ta: 'Kubernetes la oru Service-ku maaradha ore address irukum, adhu ovvoru request-aiyum ready-a irukura oru copy-ku anuppum. Cloud la oru server group munnadi irukura load balancer-um ippadi thaan.' },
        },
      },
      {
        id: 'slip', name: 'A slip that is good for a while', tech: 'DNS discovery',
        good: {
          shop: {
            en: 'Das writes the poles on a slip and says how long it is good. The bar on the slip shows the time that is left. Anto reads the board once and makes four runs with this slip. The runs without the board are quicker. When the time is over, he asks for a new slip.',
            ta: 'Das pole number-a oru slip la ezhudhi, adhu evlo neram sellum nu solluranga. Slip la irukura bar meedhi neratha kaatum. Anto oru thadava board-a paathutu, andha slip-a vechu naalu thadava oduranga. Board-ku pogama odura bodhu seekiram mudiyudhu. Neram mudinjadhum pudhu slip kekuranga.',
          },
          computer: {
            en: 'Here the registry answers as DNS. Orders sends the name, Payments, and gets the addresses, and also how long they are good. This time is called the TTL. Orders asks once and sends four requests with this answer. That is quicker. When the time is over, it asks again.',
            ta: 'Inga registry DNS maari badhil solludhu. Orders Payments ngura per-a anuppudhu, address ellam kidaikudhu, adhu evlo neram sellum nu-m theriyudhu. Indha neratuku peru TTL. Orders oru thadava kettutu, andha badhil-a vechu naalu request anuppudhu. Adhu fast. Neram mudinjadhum marubadi kekudhu.',
          },
        },
        bad: {
          shop: {
            en: 'Now both carts move, soon after Anto got his slip. Both tell Das, and the board is soon right again. But Anto trusts his slip until its time is over. So twice he runs to two empty poles and comes back with nothing. Only the next slip has the new numbers.',
            ta: 'Anto slip vaangina konja nerathula, rendu vandi-um maarudhu. Rendum Das kitta solludhu, board seekirame correct aagudhu. Aana slip oda neram mudiyura varaikum Anto adha nambuvanga. So rendu thadava, rendu kaali pole-ku odi, verum kaiyoda thirumbi varanga. Adutha slip la thaan pudhu number iruku.',
          },
          computer: {
            en: 'Both copies are replaced soon after Orders got its answer. The registry soon has the new addresses. But Orders keeps the old answer until the TTL is over. So two requests fail at both addresses. Some programs keep a DNS answer even longer than the TTL allows.',
            ta: 'Orders-ku badhil kidaicha konja nerathula, rendu copy-kum badhila pudhusu varudhu. Registry la seekirame pudhu address irukudhu. Aana TTL mudiyura varaikum Orders pazhaya badhil-a thaan vechurukum. So rendu request, rendu address layum fail aagudhu. Sila program, TTL-a vida adhiga neram kooda DNS badhil-a vechukum.',
          },
        },
        gain: {
          shop: { en: 'Everybody can read a slip, and there is less running to the board.', ta: 'Slip-a yaar venumnalum padikalam. Board-ku odura velaiyum kammi.' },
          computer: { en: 'Almost every program can already use DNS. No new library is needed, and the registry gets fewer questions.', ta: 'Mukkalvaasi ella program-kum munnadiye DNS theriyum. Pudhu library vendam, registry-kum kammi kelvi thaan varum.' },
        },
        cost: {
          shop: { en: 'The slip gets old. A short time means more trips to the board, a long time means more empty poles.', ta: 'Slip pazhasu aagidum. Kammi neram na board-ku adhiga nadai, adhiga neram na adhiga kaali pole.' },
          computer: { en: 'Answers can be old. A short TTL means more questions, a long TTL means more requests to dead addresses.', ta: 'Badhil pazhasa irukalam. Chinna TTL na adhiga kelvi, periya TTL na ninnu pona address-ku adhiga request.' },
        },
        when: {
          shop: { en: 'The carts move only now and then, and a helper can run on or come again.', ta: 'Vandi eppovaavadhu thaan maarudhu, helper aduthadhuku odalam illana thirumba varalam na.' },
          computer: { en: 'Copies do not change every few seconds, and your programs should work without new code.', ta: 'Copy ellam sila second-ku oru thadava maaradhu, un program pudhu code illama velai seiyanum na.' },
        },
        real: {
          shop: { en: 'The list of night medical shops in the newspaper. It helps for one day, and tomorrow there is a new one.', ta: 'Newspaper la varura night medical shop list. Oru naal-ku udhavum, naalaiku pudhu list varum.' },
          computer: { en: 'Consul answers over DNS, with a TTL of 0 at first, and you can set a longer one. A headless Service in Kubernetes gives the addresses of all its copies over DNS.', ta: 'Consul DNS moolama badhil sollum. Mudhalla TTL 0, nee adha adhiga pannikalam. Kubernetes la headless Service, adhoda ella copy address-aiyum DNS moolama kudukum.' },
        },
      },
      {
        id: 'mate', name: 'A helper beside each seller', tech: 'Sidecar and service mesh',
        good: {
          shop: {
            en: 'Now the harbour puts one helper with a yellow cap beside each seller and each cart. The sellers only say “Ice!” Every helper of a seller has the list in his hand. When Raja says bye, Das tells all of them, and a moment later all three lists change together. The sellers did not have to do anything.',
            ta: 'Ippo harbour, ovvoru seller pakkathulayum ovvoru vandi pakkathulayum, yellow cap potta oru helper-a nikka vekudhu. Seller “Ice!” nu sonna podhum. Seller oda ovvoru helper kaiyilayum list iruku. Raja bye sonnadhum Das ellarkittaiyum solluranga, konja nerathula moonu list-um onna maarudhu. Seller edhuvum seiya thevai illa.',
          },
          computer: {
            en: 'Beside each service runs a small proxy of its own, the yellow box. It is called a sidecar. Orders just sends its request, and its sidecar finds a copy. When a copy signs off, all sidecars get the new list. All sidecars, together with the part that sends them the list, are called a service mesh.',
            ta: 'Ovvoru service pakkathulayum, adhuke nu oru chinna proxy odudhu, andha yellow box. Idhuku peru sidecar. Orders request-a anuppuna podhum, adhoda sidecar oru copy-a kandupidikum. Oru copy sign off pannadhum, ella sidecar-kum pudhu list pogudhu. Ella sidecar-um, adhukellam list anuppura part-um serndhu, adhuku peru service mesh.',
          },
        },
        bad: {
          shop: {
            en: 'The helper of Meena falls asleep. Meena may not send anybody else, so she gets nothing, and the carts are full of ice. The other two sellers go on as before. And the harbour must pay a helper for every seller and every cart, all day long.',
            ta: 'Meena oda helper thoongitanga. Meena vera yaaraiyum anuppa koodadhu, so avangaluku onnum kidaikadhu, aana vandi ellam full-a ice iruku. Matha rendu seller-um eppovum pola vaanguranga. Ovvoru seller-kum, ovvoru vandi-kum oru helper na, naal full-a harbour kaasu kudukanum.',
          },
          computer: {
            en: 'The sidecar of Booking is down. All requests of Booking must go through it, so they fail, and the copies of Payments are fine. Orders and Refunds go on. Each sidecar also needs memory and power, one for every single copy of every service.',
            ta: 'Booking oda sidecar down. Booking oda ella request-um adhu vazhiya thaan poganum, so ellam fail aagudhu, aana Payments copy ellam nalla iruku. Orders, Refunds rendum eppovum pola odudhu. Ovvoru service oda ovvoru copy-kum oru sidecar, ovvonnukum memory-um power-um venum.',
          },
        },
        gain: {
          shop: { en: 'Sellers learn nothing new. One rule from Das reaches all helpers, and all of them work in the same way.', ta: 'Seller pudhusa edhuvum kathuka vendam. Das sollura oru rule ella helper-kum pogum, ellarum ore maari velai seivanga.' },
          computer: { en: 'The code of the services does not change, in any language. The sidecars can also try again, lock the traffic with TLS, and count every request.', ta: 'Endha language-a irundhalum service code maara vendam. Sidecar innum niraya seiyum: marubadi try pannum, TLS vechu pootum, ovvoru request-aiyum ennum.' },
        },
        cost: {
          shop: { en: 'Many more people to pay and to look after. Each ice goes through two more pairs of hands.', ta: 'Innum niraya perukku kaasu kudukanum, avangala paathukanum. Ovvoru ice-um innum rendu per kai maari varum.' },
          computer: { en: 'Many more programs to run and to understand. Each request goes through two more proxies. Some meshes now work without sidecars, to save this.', ta: 'Innum niraya program odanum, adha purinjikanum. Ovvoru request-um innum rendu proxy vazhiya pogum. Idha kammi panna, sila mesh ippo sidecar illamaye velai seiyudhu.' },
        },
        when: {
          shop: { en: 'There are very many sellers, and all of them must follow the same rules.', ta: 'Romba niraya seller irukanga, ellarum ore rule-a follow pannanum na.' },
          computer: { en: 'You have very many services in different languages, and all of them need the same rules for safety and for second tries.', ta: 'Vera vera language la romba niraya service iruku, ellathukum safety-kum marubadi try pannavum ore rule venum na.' },
        },
        real: {
          shop: { en: 'A school trip. Each class has its own teacher, and all teachers get the news in one phone group. The children just ask their teacher.', ta: 'School tour. Ovvoru class-kum oru teacher, ella teacher-kum ore phone group la news varum. Pasanga avanga teacher kitta ketta podhum.' },
          computer: { en: 'Istio puts an Envoy proxy beside each copy of a service in Kubernetes. It also has a mode without sidecars, called ambient.', ta: 'Istio, Kubernetes la oru service oda ovvoru copy pakkathulayum oru Envoy proxy-a vekum. Sidecar illadha oru mode-um iruku, adhuku peru ambient.' },
        },
      },
    ],
  },
  {
    title: 'Who writes on the board?',
    types: [
      {
        id: 'tell', name: 'Each cart tells it', tech: 'Self-registration',
        good: {
          shop: {
            en: 'Pandi comes to Pole 1 and calls out his pole. Later Raja calls “Bye!” and goes home. Das only listens and writes. Nobody else is needed, and the board changes at the same moment.',
            ta: 'Pandi Pole 1 ku vandhu avanga pole-a solluranga. Apram Raja “Bye!” sollitu veetuku poranga. Das kettu ezhudhuranga, avlo thaan. Vera yaarum vendam, board adhe nerathula maarudhu.',
          },
          computer: {
            en: 'A new copy of Payments signs in by itself when it starts. Another one signs off before it stops. The registry only listens and writes. No other program is needed, and the list changes at once.',
            ta: 'Payments oda pudhu copy start aagum bodhu thaane sign in pannudhu. Innonnu nikkura munnadi sign off pannudhu. Registry kettu ezhudhudhu, avlo thaan. Vera program vendam, list udane maarudhu.',
          },
        },
        bad: {
          shop: {
            en: 'Siva is new at this harbour, and nobody told him about Das. He stands at Pole 3 with a full cart and says nothing. So Pole 3 is not on the board, and no helper ever comes to him.',
            ta: 'Siva indha harbour-ku pudhusu, Das pathi avanga kitta yaarum sollala. Full vandi-oda Pole 3 la nikkuranga, aana edhuvum sollala. So Pole 3 board laye illa, endha helper-um avanga kitta varala.',
          },
          computer: {
            en: 'A new copy starts from an old version of the program. That version does not have the code for signing in. The copy is fine and waits for work, but its address is not in the registry. So it never gets a request.',
            ta: 'Program oda pazhaya version la irundhu oru pudhu copy start aagudhu. Andha version la sign in code illa. Copy nalla thaan iruku, velaiku wait pannudhu. Aana adhoda address registry la illa, so adhuku oru request kooda varala.',
          },
        },
        gain: {
          shop: { en: 'Simple and quick. The ice man knows best where he is and when he is ready.', ta: 'Simple, fast. Enga irukom, eppo ready nu ice-karar-ku thaan nalla theriyum.' },
          computer: { en: 'Simple and quick. The program knows best when it is ready for work.', ta: 'Simple, fast. Velaiku eppo ready nu andha program-ku thaan nalla theriyum.' },
        },
        cost: {
          shop: { en: 'Every ice man must know the rule and follow it.', ta: 'Ovvoru ice-karar-um rule-a therinjikitu adha follow pannanum.' },
          computer: { en: 'The code for signing in must be in every service, in every language.', ta: 'Sign in code ovvoru service layum, ovvoru language layum irukanum.' },
        },
        when: {
          shop: { en: 'All ice men are from the same group, and they all know Das.', ta: 'Ella ice-karar-um ore group, ellarukum Das-a theriyum na.' },
          computer: { en: 'You write all the services yourself, and a ready-made library can do the signing in.', ta: 'Ella service-aiyum neeye ezhudhura, sign in velaiya oru ready-made library paathukum na.' },
        },
        real: {
          shop: { en: 'In a big office you sign the book at the gate when you come, and again when you leave.', ta: 'Periya office la varum bodhu gate la iruka book la kaiyezhuthu poduva, pogum bodhum poduva la, adhe thaan.' },
          computer: { en: 'A Java service with the Eureka client signs in by itself, and signs off when it is stopped in the normal way.', ta: 'Eureka client irukura Java service thaane sign in pannum, normal-a niruthuna sign off-um pannum.' },
        },
      },
      {
        id: 'boss', name: 'Somebody walks and looks', tech: 'Third-party registration',
        good: {
          shop: {
            en: 'Nancy walks along the poles again and again. She sees Siva at Pole 3, and as she passes him, Pole 3 comes on the board. Later Raja leaves without a word. She passes the empty pole, and it is wiped. The ice men only sell ice.',
            ta: 'Nancy pole pakkathula thirumba thirumba nadanthutte irukanga. Pole 3 la Siva-va paathu, avangala thaandum bodhu Pole 3 board la varudhu. Apram Raja edhuvum sollama kelambitanga. Nancy andha kaali pole-a thaandum bodhu, adhu azhiyudhu. Ice-karar ice vitha mattum podhum.',
          },
          computer: {
            en: 'A helper program, the registrar, looks at all the addresses again and again. It finds a new copy and writes it in the registry. Later a copy stops without a word, and the registrar removes it. The copies need no code for this.',
            ta: 'Registrar ngura oru helper program, ella address-aiyum thirumba thirumba paakudhu. Oru pudhu copy-a paathu, adha registry la ezhudhudhu. Apram oru copy edhuvum sollama nikkudhu, registrar adha eduthududhu. Copy ellathukum idhuku code vendam.',
          },
        },
        bad: {
          shop: {
            en: 'Nancy is away. Raja leaves, and Pole 4 stays on the board. Siva comes to Pole 3, and nobody writes it down. So Anto runs to the empty pole first, and never to Siva. When Nancy is back, she puts it right.',
            ta: 'Nancy illa. Raja kelambitanga, Pole 4 innum board la iruku. Siva Pole 3 ku varanga, yaarum adha ezhudhala. So Anto mudhalla kaali pole-ku oduranga, Siva kitta pogave illa. Nancy thirumba vandhadhum adha sari pannuranga.',
          },
          computer: {
            en: 'The registrar is down. A copy stops, and its address stays in the registry. A new copy starts, and nobody writes it down. So Orders first asks the dead address, and the new copy gets no work. When the registrar is back, it puts the list right.',
            ta: 'Registrar down. Oru copy ninnududhu, adhoda address innum registry la iruku. Pudhu copy start aagudhu, yaarum adha ezhudhala. So Orders mudhalla ninnu pona address kitta kekudhu, pudhu copy-ku velaiye varala. Registrar thirumba vandhadhum list-a sari pannudhu.',
          },
        },
        gain: {
          shop: { en: 'The ice men need to know nothing. New ones are found too.', ta: 'Ice-karar-ku edhuvum theriya vendam. Pudhusa varavangalaiyum kandupidichuduvanga.' },
          computer: { en: 'The services need no extra code, also old programs that you cannot change.', ta: 'Service-ku extra code vendam. Nee maatha mudiyadha pazhaya program-kum idhu velai seiyum.' },
        },
        cost: {
          shop: { en: 'One more person who must always be there. And between two rounds the board can be old.', ta: 'Eppovum iruka vendiya innoru aal. Rendu round-ku naduvula board pazhasa irukalam.' },
          computer: { en: 'One more part that must keep running. Between two looks the list can be a little old.', ta: 'Odikitte iruka vendiya innoru part. Rendu thadava paakura naduvula list konjam pazhasa irukalam.' },
        },
        when: {
          shop: { en: 'Ice men come from many places, and you cannot teach all of them.', ta: 'Ice-karar pala edathula irundhu varanga, ellarukum solli thara mudiyadhu na.' },
          computer: { en: 'You use a platform that starts the copies itself, so it already knows where they are.', ta: 'Copy-a start pannuradhe un platform thaan na, adhu enga iruku nu adhuku munnadiye theriyum.' },
        },
        real: {
          shop: { en: 'A teacher walks through the exam hall and marks who is there. The students just write.', ta: 'Exam hall la teacher nadandhu, yaar vandhurukanga nu mark pannuvanga. Students ezhudhuna podhum.' },
          computer: { en: 'Kubernetes. It starts the copies, and keeps the list of their addresses for each Service itself.', ta: 'Kubernetes. Adhuve copy-a start pannum, ovvoru Service-kum address list-aiyum adhuve vechukum.' },
        },
      },
    ],
  },
  {
    title: 'How does the board notice that a cart is gone?',
    types: [
      {
        id: 'bell', name: 'Listen for the bell', tech: 'Heartbeat with a time limit',
        good: {
          shop: {
            en: 'Both carts ring their bells. Then Raja’s cart breaks, and he leaves without a word. His bell is silent, and the bar beside Pole 4 runs empty. Das wipes it. Das never had to walk anywhere, and Anto always finds ice at the first pole.',
            ta: 'Rendu vandi-um mani adikudhu. Apram Raja vandi odanju, edhuvum sollama kelambitanga. Avanga mani satham illa, Pole 4 pakkathula irukura bar kaali aagudhu. Das adha azhikuranga. Das engaiyum nadaka vendi illa, Anto-ku mudhal pole laye ice kidaikudhu.',
          },
          computer: {
            en: 'Both copies send heartbeats. Then one of them crashes. No more heartbeats come from it, its time runs out, and the registry removes the address. The registry only had to wait, and every request finds a good copy at the first try.',
            ta: 'Rendu copy-um heartbeat anuppudhu. Apram adhula onnu crash aagudhu. Adhu kitta irundhu heartbeat varala, neram mudinju, registry andha address-a eduthududhu. Registry wait mattum thaan pannuchu, ovvoru request-um mudhal try laye nalla copy-ku pogudhu.',
          },
        },
        bad: {
          shop: {
            en: 'A big ship blows its horn for a long time. All three carts still ring, but Das cannot hear them. All bars run empty, and he wipes all the poles. Anto looks at an empty board and goes back with nothing, and three carts are full of ice.',
            ta: 'Oru periya kappal romba neram horn adikudhu. Moonu vandi-um innum mani adikudhu, aana Das-aala keka mudiyala. Ella bar-um kaali aagudhu, avanga ella pole-aiyum azhichuduranga. Anto kaali board-a paathu, verum kaiyoda thirumbi poranga, aana moonu vandi layum full-a ice iruku.',
          },
          computer: {
            en: 'The network to the registry is down. All three copies are fine and send heartbeats, but none arrives. So the registry removes all of them. Orders gets an empty list, and its requests fail. Eureka has a rule for this: if too many go silent together, it removes nobody.',
            ta: 'Registry-ku pogura network down. Moonu copy-um nalla thaan iruku, heartbeat anuppudhu, aana edhuvum poi serala. So registry ellathaiyum eduthududhu. Orders-ku kaali list kidaikudhu, request fail aagudhu. Eureka la idhuku oru rule iruku: niraya copy onna amaidhi aana, edhaiyum edukadhu.',
          },
        },
        gain: {
          shop: { en: 'Das stays at his board and only listens. It works for many carts.', ta: 'Das board kittaye irundhu ketta podhum. Niraya vandi irundhalum idhu velai seiyum.' },
          computer: { en: 'The registry does not have to reach the copies. It only waits, even for thousands of them.', ta: 'Registry copy kitta poga vendam. Aayiram kanakula irundhalum wait panna podhum.' },
        },
        cost: {
          shop: { en: 'For some seconds the board is wrong. And a silent bell does not always mean that the cart is gone.', ta: 'Sila second board thappa irukum. Mani satham illana, vandi poiduchu nu eppovum artham illa.' },
          computer: { en: 'A short time limit removes good copies by mistake. A long one keeps dead ones on the list.', ta: 'Kammi time limit na nalla copy-aiyum thappa eduthudum. Adhiga time limit na ninnu pona copy list laye irukum.' },
        },
        when: {
          shop: { en: 'There are many carts, and each of them can ring a bell.', ta: 'Niraya vandi iruku, ovvonnaalaiyum mani adika mudiyum na.' },
          computer: { en: 'There are many copies, and each of them can send a small message. The topic Heartbeat will tell you more.', ta: 'Niraya copy iruku, ovvonnaalaiyum oru chinna message anuppa mudiyum na. Heartbeat topic la innum therinjikalam.' },
        },
        real: {
          shop: { en: 'A night watchman who blows his whistle every hour. As long as you hear it, you know that he is there.', ta: 'Night watchman ovvoru mani neramum whistle adipanga. Adhu ketkura varaikum, avanga irukanga nu theriyum.' },
          computer: { en: 'Eureka expects a message every 30 seconds, and normally removes a copy after 90 silent seconds. In etcd an address can be kept for a set time only. It is deleted when no new message comes from the copy in that time.', ta: 'Eureka 30 second-ku oru message edhirpaakum, 90 second amaidhi-ya irundha normal-a andha copy-a eduthudum. etcd la oru address-a kurippitta neram mattum vechukalam. Andha nerathula copy kitta irundhu pudhu message varala na, adhu azhinjudum.' },
        },
      },
      {
        id: 'visit', name: 'Ask each cart', tech: 'Health check',
        good: {
          shop: {
            en: 'Das does not wait for a bell here. He calls to one cart after another, “Any ice?” Raja is still at Pole 3, but his ice is finished. His bell would still ring! He says no, and Das wipes his pole. When Raja has new ice and says yes, Pole 3 is back on the board.',
            ta: 'Inga Das mani-ku wait pannala. Onnu pinnadi onna ovvoru vandi kittaiyum “Any ice?” nu kekuranga. Raja innum Pole 3 la thaan irukanga, aana ice mudinjuduchu. Avanga mani innum adichirukum! Avanga illa nu solluranga, Das andha pole-a azhikuranga. Pudhu ice vandhu Raja aama nu sonnadhum, Pole 3 thirumba board la varudhu.',
          },
          computer: {
            en: 'Here the registry asks one copy after another, “Can you work?” Copy 1 is running, but it cannot reach its database. It would still send heartbeats! It answers no, and is taken off the list. When its database is back, it answers yes and gets requests again.',
            ta: 'Inga registry onnu pinnadi onna ovvoru copy kittaiyum “velai seiya mudiyuma?” nu kekudhu. Copy 1 odudhu, aana adhaala adhoda database-a reach panna mudiyala. Heartbeat innum anuppirukum! Adhu mudiyadhu nu solludhu, so registry adha list la irundhu eduthududhu. Database thirumba vandhadhum, mudiyum nu solli marubadi request vaangudhu.',
          },
        },
        bad: {
          shop: {
            en: 'Today Das only asks, “Are you there?” The lid of Raja’s ice box is stuck, so he cannot sell. But he is there, so he says yes, and Pole 3 stays on the board. Now Anto runs to him first, every time, for nothing.',
            ta: 'Inaiku Das “Are you there?” nu mattum thaan kekuranga. Raja ice petti oda moodi maattikichu, so avangalaala vikka mudiyala. Aana avanga anga thaan irukanga, so aama nu solluranga, Pole 3 board laye iruku. Ippo Anto ovvoru thadavaiyum mudhalla avanga kitta summa oduranga.',
          },
          computer: {
            en: 'Today the registry only asks, “Are you up?” Copy 1 is up, so it says yes. But every real request there ends with an error. The check does not see that, so the address stays on the list. Orders now asks there first, every time, for nothing.',
            ta: 'Inaiku registry “odura-ya?” nu mattum thaan kekudhu. Copy 1 odudhu, so aama nu solludhu. Aana unmaiyana request ellam anga error la mudiyudhu. Check adha paakala, so address list laye iruku. Orders ippo ovvoru thadavaiyum mudhalla anga summa kekudhu.',
          },
        },
        gain: {
          shop: { en: 'Das can ask what really matters: not only who is there, but who has ice.', ta: 'Edhu mukkiyamo adha Das kekalam: yaar irukanga nu mattum illa, yaar kitta ice iruku nu.' },
          computer: { en: 'It can find a copy that is running but cannot do its work. The copy only needs to answer a question.', ta: 'Odura aana velai seiya mudiyadha copy-a kooda kandupidikum. Copy oru kelvi-ku badhil sonna podhum.' },
        },
        cost: {
          shop: { en: 'Das must ask every cart, again and again. And he only learns what he asks for.', ta: 'Das ovvoru vandi kittaiyum thirumba thirumba kekanum. Enna kekurangalo adhu mattum thaan theriyum.' },
          computer: { en: 'Many small questions, all the time, and the registry must be able to reach every copy. A weak question finds little.', ta: 'Eppovum niraya chinna kelvi. Registry-aala ella copy-aiyum reach panna mudiyanum. Kelvi weak na, kammiya thaan kandupidikum.' },
        },
        when: {
          shop: { en: 'A cart can stand there and still have nothing to sell.', ta: 'Vandi anga ninnutu irukum, aana vikka onnum irukadhu na.' },
          computer: { en: 'A copy can be running and still not be ready, for example while it starts or without its database.', ta: 'Copy odum, aana ready-a irukadhu na. Start aagum bodhu, illana database illadha bodhu madhiri.' },
        },
        real: {
          shop: { en: 'You call the medical shop before you go, and ask if they have your tablet. That they are open is not enough.', ta: 'Medical shop-ku pogura munnadi phone panni, un tablet iruka nu kekura. Kadai open nu mattum therinja podhadhu.' },
          computer: { en: 'A readiness probe in Kubernetes. A copy that says no is taken off the list of the Service until it says yes. Consul can ask over HTTP or TCP.', ta: 'Kubernetes la readiness probe. Mudiyadhu nu sollura copy, mudiyum nu sollura varaikum Service list la irukadhu. Consul HTTP illana TCP moolama kekum.' },
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
