// Every common type of proxy, taught with a good day and a bad day.
// `name` and `tech` are always English. Code lives in notes.js, not here. Every explanation has a `shop` and a
// `computer` version, each in `en` and `ta`, and the page shows the one that matches the picture.
const both = (en, ta) => ({ en, ta })

export const typesIntro = {
  title: 'Two sides, eight ways to help',
  text: both(
    'Someone in the middle can help in many ways. One checks where you go, one never looks inside, one keeps copies. Some work for the people who ask, and some work for the shop. No single way is best every day. Pick one, and see its good day and its bad day.',
    'Naduvula nikkuravanga pala vidhama help pannalam. Oruthar nee enga pora nu paapanga, oruthar ulla paakave maatanga, oruthar copy vechirupanga. Silar kekkuravanga pakkam, silar kadai pakkam. Ore oru vazhi ella naalum set aagadhu. Onna select panni, adhoda nalla naal, ketta naal rendaiyum paaru.'),
}

export const typeGroups = [
  {
    title: 'Who goes out for you?',
    types: [
      {
        id: 'named', name: 'The helper you send', tech: 'Forward proxy',
        good: {
          sim: { scene: 'shops', students: 3, helper: 'mani', forward: true, rest: 5, rule: { shop: 2, may: [0] }, wishes: [[[2, 'ludo'], [0, 'chips'], [1, 'pen']], [[2, 'ludo'], [1, 'book']], [[1, 'pen'], [0, 'bun']]] },
          shop: both(
            'Mani knows each student by name. Anu learns about games in college, so she may use the game shop. When Bala asks for the game shop, he gets nothing. All other slips go out, and those students get their things.',
            'Mani anna-ku ovvoru student-aiyum per solli theriyum. Anu college la game pathi padikuranga, so avanga mattum game kadai use pannalam. Bala game kadai kettaa, avarukku onnum kidaikadhu. Matha slip ellam pogum, andha students-ku avanga kettadhu varum.'),
          computer: both(
            'Each phone was told to use this proxy, and it logs in with a name. So the proxy can have a rule for each person. Anu may open the game website. The same request from Bala fails. All other requests get an answer.',
            'Indha proxy-a use pannanum nu ovvoru phone layum setting iruku, per solli login pannum. So ovvoruthar-kum thani rule vekkalam. Anu game website open pannalam. Adhe request Bala anuppuna fail aagum. Matha ella request-kum badhil varum.'),
        },
        bad: {
          sim: { scene: 'shops', students: 4, helper: 'mani', forward: true, alone: [3], rest: 6, rule: { shop: 2 }, wishes: [[[0, 'chips'], [1, 'pen']], [[1, 'book'], [0, 'bun']], [[1, 'pen'], [0, 'chips']], [[2, 'ludo'], [0, 'bun'], [1, 'book']]] },
          shop: both(
            'Dev is new in the hostel, and nobody told him about Mani. He walks out to the shops himself, also to the game shop. The shops write his room number in their books. The rule works only for those who go to Mani.',
            'Dev hostel-ku pudhusu, Mani anna pathi yaarum avar kitta sollala. Avare kadai-ku nadandhu poraar, game kadai-kum poraar. Kadai book la avar room number-a ezhudhikuranga. Mani anna kitta poravangaluku mattum thaan andha rule.'),
          computer: both(
            'Dev has a new phone, and nobody put the proxy into its settings. It goes straight to every website, also to the blocked one. The websites see its own address. The rule works only for phones that use the proxy.',
            'Dev kitta pudhu phone, adhula proxy setting yaarum podala. Adhu nera ella website-kum pogudhu, block panna website-kum kooda. Website-ku adhoda sondha address theriyudhu. Proxy use pannura phone-ku mattum thaan andha rule.'),
        },
        gain: {
          shop: both('Mani knows who asks, so each student can have their own rule.', 'Yaaru kekkuranga nu Mani anna-ku theriyum, so ovvoru student-kum thani rule vekkalam.'),
          computer: both('The proxy knows who asks, so each person can have their own rule.', 'Yaaru kekkuranga nu proxy-ku theriyum, so ovvoruthar-kum thani rule vekkalam.'),
        },
        cost: {
          shop: both('Every new student must be told. And Mani can still tell a shop who asked, if he wants to.', 'Ovvoru pudhu student kittaiyum sollanum. Apram, Mani anna nenachaa yaaru kettanga nu kadai la solla mudiyum.'),
          computer: both('Every phone and laptop needs the setting. And some proxies write your address into the request, so the website can still see it.', 'Ovvoru phone layum laptop layum setting podanum. Apram, sila proxy un address-a request laye ezhudhi anuppum, so website-ku adhu theriyalam.'),
        },
        when: {
          shop: both('You know all the people, and you can tell each of them what to do.', 'Ellaraiyum unaku theriyum, ovvoruthar kittaiyum solla mudiyum na.'),
          computer: both('You own the phones and laptops, and you want rules for each person.', 'Phone, laptop ellam unnodadhu, ovvoruthar-kum thani rule venum na.'),
        },
        real: {
          shop: both('An office boy who buys lunch for everyone. The hotel knows only him, not who eats what.', 'Office la ellarukum lunch vaangura anna. Hotel-ku avara mattum thaan theriyum, yaaru enna saapiduranga nu theriyadhu.'),
          computer: both('Office laptops. The company sets them up so that websites open only through its proxy.', 'Office laptop. Website ellam company proxy vazhiya mattum open aagura madhiri avanga setting pottuduvanga.'),
        },
      },
      {
        id: 'gate', name: 'The helper at the gate', tech: 'Transparent proxy',
        good: {
          sim: { scene: 'shops', students: 4, helper: 'gate', apart: 3.4, rest: 12, wishes: [[[0, 'chips'], [1, 'pen'], [2, 'ludo']], [[1, 'book'], [2, 'ludo'], [0, 'bun']], [[2, 'ludo'], [0, 'chips'], [1, 'pen']], [[0, 'bun'], [2, 'ludo'], [1, 'book']]] },
          shop: both(
            'The hostel has only one gate, and Mani stands there now. He stops every student, takes the slip and goes for them. Dev is new and knows nothing about it, but Mani goes for him too.',
            'Hostel-ku ore oru gate thaan, ippo Mani anna anga nikkuraar. Avar ella student-aiyum niruthi, slip-a vaangi, avare poraar. Dev pudhusu, avarukku idhu pathi onnum theriyadhu, aana avar slip-um ippadi thaan pogudhu.'),
          computer: both(
            'All requests leave through one network, and the network hands them to the proxy. No phone has a setting for it. The new phone does not even know that there is a proxy, but its requests pass through it too.',
            'Ella request-um ore network vazhiya thaan veliya pogudhu, andha network adha proxy kitta kudukudhu. Endha phone layum setting illa. Proxy iruku nu pudhu phone-ku theriyave theriyadhu, aana adhoda request-um adhu vazhiya thaan pogudhu.'),
        },
        bad: {
          sim: { scene: 'shops', students: 3, helper: 'gate', box: true, rest: 6, rule: { thing: 'chips' }, wishes: [[[0, 'chips'], [1, 'pen']], [[1, 'book'], [0, 'chips']], [[2, 'ludo'], [0, 'chips'], [0, 'bun']]] },
          shop: both(
            'The rule says: no chips. But today every slip is in a locked box, and only the shop name is written outside. Mani cannot see what is inside. So he brings chips into the hostel and does not know it.',
            'Rule: chips vendam. Aana innaiku ella slip-um poottu potta box la iruku, veliya kadai peru mattum thaan. Ulla enna iruku nu Mani anna-ku theriyadhu. So avare chips-a hostel-kulla kondu varaar, adhu avarukke theriyadhu.'),
          computer: both(
            'The rule says: no videos. But today every request is locked with HTTPS. The proxy sees where a request goes, but not what is inside. So videos come in through the proxy, and it does not know it.',
            'Rule: video vendam. Aana innaiku ella request-um HTTPS la lock aagi iruku. Request enga pogudhu nu proxy-ku theriyum, ulla enna iruku nu theriyadhu. So video ellam proxy vazhiyave ulla varudhu, adhu proxy-ke theriyadhu.'),
        },
        gain: {
          shop: both('Nobody has to be told, and nobody can walk past.', 'Yaar kittaiyum solla vendam, yaarum avara thaandi poga mudiyadhu.'),
          computer: both('No phone needs a setting, and every phone in the network is included.', 'Endha phone layum setting vendam, network la irukura ella phone-um idhula serum.'),
        },
        cost: {
          shop: both('The students did not choose him, and many do not know that he reads their slips. He cannot read a locked box.', 'Students avara select pannala, avar slip-a padikuraar nu niraya perukku theriyadhu. Poottu potta box-a avar padika mudiyadhu.'),
          computer: both('People do not know that it is there. It cannot ask for a login, and it cannot read what HTTPS locks.', 'Adhu iruku nu yaarukum theriyadhu. Adhu login kekka mudiyadhu, HTTPS lock pannadha padikavum mudiyadhu.'),
        },
        when: {
          shop: both('Many new people come every day, and you cannot talk to each one.', 'Dhinamum pudhusa niraya per varanga, ovvoruthar kittaiyum pesa mudiyadhu na.'),
          computer: both('Guests bring their own phones into your network, and you cannot change their settings.', 'Guest ellam avanga sondha phone-oda un network-ku varanga, avanga setting-a nee maatha mudiyadhu na.'),
        },
        real: {
          shop: both('The gate of an apartment. The watchman takes every parcel at the gate, even for a guest who came today.', 'Apartment gate. Innaiku vandha guest-ku parcel vandha kooda, watchman gate laye vaangi vechupaar.'),
          computer: both('Wi-Fi in a college or a hotel. Your phone has no proxy setting, but the network can still send your requests through one.', 'College illana hotel Wi-Fi. Un phone la proxy setting illa, aana network un request-a proxy vazhiya anuppa mudiyum.'),
        },
      },
      {
        id: 'closed', name: 'Carries a closed box', tech: 'Tunnel (CONNECT, SOCKS)',
        good: {
          sim: { scene: 'shops', students: 3, helper: 'mani', tunnel: true, box: true, rest: 6, wishes: [[[0, 'chips'], [1, 'pen'], [2, 'ludo']], [[1, 'book'], [2, 'ludo'], [0, 'bun']], [[2, 'ludo'], [0, 'chips'], [1, 'pen']]] },
          shop: both(
            'Each student locks the slip in a box and writes only the shop name on it. Mani carries the box and never opens it. The shop opens it and sends a locked box back. Nobody on the way can read it, not even Mani.',
            'Ovvoru student-um slip-a box la pottu poottuduvanga, veliya kadai peru mattum ezhudhuvanga. Mani anna adha thorakkama kondu povaar. Kadai la thorandhu, badhil-aiyum poottu potta box la anuppuvanga. Vazhila yaarum padika mudiyadhu, Mani anna kooda thaan.'),
          computer: both(
            'Each phone tells the proxy only which website it wants. The proxy opens a way to it and passes everything along. This way is called a tunnel. The tunnel locks nothing. The phone locks its words with HTTPS, so the proxy cannot read them.',
            'Endha website venum nu mattum phone proxy kitta sollum. Proxy anga oru vazhi thorandhu, ellathaiyum apdiye anuppum. Indha vazhiku peru tunnel. Tunnel edhaiyum lock pannadhu. Phone thaan HTTPS vechu lock pannudhu, so proxy-aala adha padika mudiyadhu.'),
        },
        bad: {
          sim: { scene: 'shops', students: 3, helper: 'mani', tunnel: true, box: true, rest: 5, wishes: [[[1, 'paper']], [[1, 'paper']], [[1, 'paper']]] },
          shop: both(
            'Today all three students want the same exam paper. One walk and a few copies would be enough. But Mani cannot look inside the boxes, so he does not know. He walks again and again for the same paper.',
            'Innaiku moonu students-kum ore exam paper thaan venum. Oru thadava poi, copy eduthaa podhum. Aana box-kulla enna nu Mani anna-ku theriyadhu. So adhe paper-kaaga marubadi marubadi nadakuraar.'),
          computer: both(
            'Today all three phones want the same big file, locked with HTTPS. One copy in the proxy would be enough. But the proxy cannot look inside, so it does not know. The same file is fetched again and again.',
            'Innaiku moonu phone-kum ore periya file thaan venum, HTTPS lock-oda. Proxy la oru copy irundhaa podhum. Aana ulla enna nu proxy-ku theriyadhu. So adhe file marubadi marubadi varudhu.'),
        },
        gain: {
          shop: both('If you lock the box, your secret stays secret, also from the one who carries it.', 'Box-a nee poottina, un ragasiyam ragasiyama irukum, kondu poravangaluku kooda theriyadhu.'),
          computer: both('With HTTPS, what you send stays secret, also from the proxy. Without it, the proxy can read everything. A SOCKS proxy can carry more than websites, such as mail or chat.', 'HTTPS irundha, nee anuppuradhu ragasiyama irukum, proxy-ku kooda theriyadhu. Adhu illana, proxy ellathaiyum padika mudiyum. SOCKS proxy website mattum illa, mail, chat kooda kondu pogum.'),
        },
        cost: {
          shop: both('Mani cannot keep copies, and he cannot check what is inside. He still knows which shop you use.', 'Mani anna copy vechuka mudiyadhu, ulla enna nu check panna mudiyadhu. Endha kadai nu mattum avarukku theriyum.'),
          computer: both('When HTTPS locks a request, the proxy cannot keep copies, and it cannot check what is inside. It still knows which website you use.', 'Request-a HTTPS lock panna, proxy copy vechuka mudiyadhu, ulla enna nu check panna mudiyadhu. Endha website nu mattum adhuku theriyum.'),
        },
        when: {
          shop: both('The slip is secret, such as a letter to the bank.', 'Slip ragasiyam na, bank-ku pora letter madhiri.'),
          computer: both('The request is secret, such as a login or a payment. Today that is almost every website.', 'Request ragasiyam na, login illana payment madhiri. Ippo mukkalvaasi website ippadi thaan.'),
        },
        real: {
          shop: both('A courier. He reads the name on the packet, but he does not open it.', 'Courier. Packet mela irukura peru-a padipaar, aana adha thorakka maataar.'),
          computer: both('Paying with a card from your own phone in the office network. The proxy knows the shopping website, but not your card number. An office laptop can be different. The office can set it up so that its proxy opens the lock and reads everything.', 'Office network la un sondha phone la card vechu pay pannura. Endha shopping website nu proxy-ku theriyum, un card number theriyadhu. Office laptop na vera madhiri irukalam. Proxy lock-a thorandhu ellathaiyum padikura madhiri office adhula setting poda mudiyum.'),
        },
      },
      {
        id: 'open', name: 'A stranger who goes for anybody', tech: 'Open proxy',
        good: {
          sim: { scene: 'shops', students: 3, helper: 'guru', rest: 2.5, wishes: [[[0, 'list'], [1, 'list'], [2, 'list']], [], []] },
          shop: both(
            'Guru stands at the bus stand and goes to any shop for anybody, for free. Anu only wants to see a price list. She sends Guru. He tells the shop nothing about her, and he brings the list.',
            'Bus stand la Guru nikkuraar, yaaru kettaalum endha kadai-kum free-a povaar. Anu-ku oru price list mattum paakanum. Avanga Guru-va anuppuranga. Avar kadai la Anu pathi edhuvum sollala, list-a kondu varaar.'),
          computer: both(
            'This proxy is on the internet, and anybody can use it for free. Anu only wants to look at a price list. The proxy asks for her and does not pass on her address. The page comes back.',
            'Indha proxy internet la iruku, yaaru venalum free-a use pannalam. Anu-ku oru price list mattum paakanum. Avangalukaaga proxy kekkudhu, avanga address-a anuppala. Page thirumba varudhu.'),
        },
        bad: {
          sim: { scene: 'shops', students: 3, helper: 'guru', notes: true, ads: true, rest: 5, wishes: [[[0, 'chips'], [1, 'pen'], [2, 'ludo']], [[1, 'book'], [2, 'ludo'], [0, 'bun']], [[2, 'ludo'], [0, 'chips'], [1, 'pen']]] },
          shop: both(
            'Nobody knows who Guru really is. He reads every slip and writes it in his own book: who asked, and for what. The book gets full. He also puts an ad paper into every thing he brings.',
            'Guru yaaru nu unmaiya yaarukum theriyadhu. Avar ella slip-aiyum padichu, yaaru kettanga, enna kettanga nu than book la ezhudhikuraar. Book niraiyudhu. Avar kondu vara ella porul-kullaiyum oru vilambara paper-um vekkuraar.'),
          computer: both(
            'Nobody knows who runs this proxy. It writes down which address opens which website, and its list gets long. When a page is not locked with HTTPS, it can also change it. Today it puts an ad into every such page.',
            'Indha proxy-a yaaru nadathuranga nu yaarukum theriyadhu. Endha address endha website open pannudhu nu adhu ezhudhi vechukudhu, list neelama aagudhu. HTTPS lock illadha page-a adhu maathavum mudiyum. Innaiku andha madhiri ella page layum oru vilambaram podudhu.'),
        },
        gain: {
          shop: both('It is free, and the shop does not learn who you are.', 'Free, apram nee yaaru nu kadai-ku theriyadhu.'),
          computer: both('It is free, and the website does not get your address. If you log in, it still knows you.', 'Free, apram un address website-ku theriyadhu. Aana nee login panna, nee yaaru nu theriyum.'),
        },
        cost: {
          shop: both('Guru knows everything that the shop does not know. You must trust a stranger.', 'Kadai-ku theriyadhadhu ellam Guru-ku theriyum. Theriyadha oruthara nambanum.'),
          computer: both('The proxy knows what the website does not know. Bad people use open proxies to hide, so many websites block them.', 'Website-ku theriyadhadhu proxy-ku theriyum. Ketta aalunga olinjuka open proxy use pannuvanga, so niraya website adha block pannum.'),
        },
        when: {
          shop: both('It is only a small thing that anybody may know. Never give him a secret or money.', 'Yaaruku therinjalum paravala nu irukura chinna vishayam na mattum. Ragasiyamo kaaso avar kitta kudukaadha.'),
          computer: both('You only want to look at a page that is not secret. Never type a password or pay through it.', 'Ragasiyam illadha oru page-a paaka mattum na. Adhu vazhiya password podaadha, pay pannaadha.'),
        },
        real: {
          shop: both('You ask a stranger in the crowd to buy your cinema ticket. Maybe it goes well. Maybe not.', 'Koottathula theriyadha oruthar kitta cinema ticket vaanga solluradhu. Nallabadiyaavum mudiyalam, illaamalum pogalam.'),
          computer: both('Free websites that open another page for you. People use them to look at a page without showing their own address.', 'Innoru page-a unakaaga open pannura free website. Than address-a kaattaama page paaka silar idha use pannuvanga.'),
        },
      },
    ],
  },
  {
    title: 'What does the front desk do for the shop?',
    types: [
      {
        id: 'rooms', name: 'One desk, many rooms', tech: 'Reverse proxy (path routing)',
        good: {
          sim: { scene: 'print', town: [0, 5, 3, 7, 1], desk: true, box: true, places: 4, events: [{ at: 4, room: true }, { at: 5.5, line: true }] },
          shop: both(
            'Blue orders go to printing, yellow to binding and pink to photos. Today the shop opens a new room for ID cards. Selvi adds one line to her list, and the green orders go there. The door to the road stays the same.',
            'Blue order printing-ku, yellow binding-ku, pink photos-ku. Innaiku kadai la ID card-ku pudhu room open aagudhu. Selvi akka than list la oru line serkuranga, green order anga pogudhu. Road pakkam kadhavu adhe thaan.'),
          computer: both(
            'Blue requests want pages, yellow ones payments and pink ones photos. Today a new server for search starts. The reverse proxy gets one new line in its settings, and the green requests go there. The address for all apps stays the same.',
            'Blue request pages-ku, yellow payments-ku, pink photos-ku. Innaiku search-ku pudhu server start aagudhu. Reverse proxy setting la oru pudhu line, green request anga pogudhu. App ellathukum address adhe thaan.'),
        },
        bad: {
          sim: { scene: 'print', town: [0, 5, 3, 7, 1], desk: true, box: true, at: [1, 0, 2], list: [0, 1, 2] },
          shop: both(
            'Printing and binding changed places in the night, and nobody told Selvi. Her list is old. She sends the blue and yellow orders to the wrong room, and those people go home with nothing. Only the pink ones are fine.',
            'Raathiri printing-um binding-um edam maaridichu, Selvi akka kitta yaarum sollala. Avanga list pazhasu. Blue, yellow order ellam thappana room-ku pogudhu, avanga verum kaiyoda thirumbi poranga. Pink mattum thaan sariya nadakudhu.'),
          computer: both(
            'Pages and payments swapped addresses in the night, and nobody changed the settings of the reverse proxy. It sends the blue and yellow requests to the wrong server, and they fail. Only the pink ones get an answer.',
            'Raathiri pages-um payments-um address maathikichu, reverse proxy setting-a yaarum maathala. Blue, yellow request ellam thappana server-ku poi fail aagudhu. Pink-ku mattum thaan badhil varudhu.'),
        },
        gain: {
          shop: both('One door for everything. A new room needs only one new line in the list.', 'Ellathukum ore kadhavu. Pudhu room-ku list la oru line podhum.'),
          computer: both('One address for everything. A new server needs only a small change in one place.', 'Ellathukum ore address. Pudhu server-ku ore edathula chinna maatram podhum.'),
        },
        cost: {
          shop: both('The list must always be right. One wrong line, and all orders of that colour go wrong.', 'List eppovum correct-a irukanum. Oru line thappu na, andha colour order ellam thappa pogum.'),
          computer: both('The settings must always be right. One wrong line, and all requests of that kind go wrong.', 'Setting eppovum correct-a irukanum. Oru line thappu na, andha vagai request ellam thappa pogum.'),
        },
        when: {
          shop: both('Different rooms do different work, but people should not need to know that.', 'Vera vera room vera vera vela seiyudhu, aana adhu makkaluku theriya vendam na.'),
          computer: both('Different servers do different work, but the app should know only one address.', 'Vera vera server vera vera vela seiyudhu, aana app-ku ore address theriyanum na.'),
        },
        real: {
          shop: both('A bank with one enquiry desk. You ask there, and your paper goes to the right person.', 'Bank la ore enquiry desk. Anga kuduthaa podhum, un paper sariyana aal kitta pogum.'),
          computer: both('A shopping app. Photos, search and payment work on different servers, but the app talks to one address.', 'Shopping app. Photo, search, payment ellam vera vera server, aana app ore address kitta thaan pesum.'),
        },
      },
      {
        id: 'share', name: 'Shares the work', tech: 'Load balancer',
        good: {
          sim: { scene: 'print', every: 1.25, file: true, share: true, same: 0, work: 2.2, desk: true, box: true },
          shop: both(
            'Exam time. Everyone wants printing, so all three rooms print today. Selvi sends the orders to the rooms in turn, one, two, three. No room has too much work, and nobody waits long.',
            'Exam time. Ellarukum printing thaan venum, so innaiku moonu room-um print pannudhu. Selvi akka onnu, rendu, moonu nu mura padi order anuppuranga. Endha room-kum romba vela illa, yaarum romba neram wait pannala.'),
          computer: both(
            'Exam time. Everyone wants the same kind of page, so all three servers do the same work today. The reverse proxy sends the requests to them in turn. No server has too much work, and the answers come fast.',
            'Exam time. Ellarukum ore vagai page thaan venum, so innaiku moonu server-um ore vela seiyudhu. Reverse proxy mura padi request anuppudhu. Endha server-kum romba vela illa, badhil fast-a varudhu.'),
        },
        bad: {
          sim: { scene: 'print', every: 1.25, file: true, share: true, same: 0, cupboard: true, desk: true, box: true },
          shop: both(
            'All three rooms take paper from one small cupboard, and only one person can reach in at a time. Selvi shares the orders well, but every room waits at the cupboard. The line at the desk grows, and some people leave.',
            'Moonu room-um ore oru chinna cupboard la irundhu thaan paper edukanum, oru nerathula oruthar thaan eduka mudiyum. Selvi akka order-a nalla thaan pirikuranga, aana ella room-um cupboard kitta wait pannudhu. Desk la line perusa aagi, sila per kelambidranga.'),
          computer: both(
            'All three servers need data from one slow database. The reverse proxy shares the requests well, but every server waits for the database. The requests pile up at the proxy, and some fail.',
            'Moonu server-kum ore oru slow database la irundhu data venum. Reverse proxy request-a nalla thaan pirikudhu, aana ella server-um database-kaaga wait pannudhu. Proxy kitta request serndhutte pogudhu, sila fail aagudhu.'),
        },
        gain: {
          shop: both('Many rooms work together like one big room.', 'Niraya room serndhu oru periya room madhiri vela seiyum.'),
          computer: both('Many servers work together like one big server, and one of them can rest or be repaired.', 'Niraya server serndhu oru periya server madhiri vela seiyum. Onnu rest edukalam, repair-um pannalam.'),
        },
        cost: {
          shop: both('It does not help when the rooms wait for something that they all share.', 'Ella room-um ore vishayathukaaga wait pannuna, pirichu kuduthum use illa.'),
          computer: both('It does not help when the slow part is behind the servers, such as one database for all.', 'Slow part server-ku pinnadi irundhaa, pirichu kuduthum use illa. Ellathukum ore database irukura madhiri.'),
        },
        when: {
          shop: both('One room is not enough for the work, and all rooms can do the same.', 'Velaiku oru room podhala, ella room-um adhe vela seiya mudiyum na.'),
          computer: both('One server is not enough, and you have more servers that do the same work.', 'Oru server podhala, adhe vela seiya innum server iruku na.'),
        },
        real: {
          shop: both('A temple kitchen on a festival day. One person takes the orders, and three cooks make the same food.', 'Thiruvizha naal la koil samayal. Oruthar order vaanguvanga, moonu per adhe saapadu samaipanga.'),
          computer: both('Exam results day. Lakhs of people open the same website, and many equal servers answer behind one address.', 'Exam results naal. Latcha kanakula per ore website open pannuvanga, ore address-ku pinnadi niraya server badhil sollum.'),
        },
      },
      {
        id: 'copies', name: 'Keeps copies at the desk', tech: 'Caching proxy',
        good: {
          sim: { scene: 'print', town: [0, 5, 3, 7, 1, 4], gap: 0.6, same: 0, copies: true, desk: true, box: true },
          shop: both(
            'Today everybody wants the same exam timetable. After the first one, Selvi keeps a pile of copies at her desk and gives them out at once. The rooms have almost nothing to do.',
            'Innaiku ellarukum ore exam timetable thaan venum. Mudhal thadavaiku apram Selvi akka copy ellam desk laye vechukuranga, ketta udane kudukuranga. Room-ku kitta thatta velaiye illa.'),
          computer: both(
            'Today everybody opens the same page. After the first time, the reverse proxy keeps a copy and answers by itself, at once. The servers have almost nothing to do. A place for copies is called a cache.',
            'Innaiku ellarum ore page thaan open pannuranga. Mudhal thadavaiku apram reverse proxy oru copy vechukudhu, adhuve udane badhil sollum. Server-ku kitta thatta velaiye illa. Copy vekkura edathuku peru cache.'),
        },
        bad: {
          sim: { scene: 'print', town: [0, 5, 3, 7, 1, 4], gap: 0.6, same: 2, copies: true, unique: true, desk: true, box: true },
          shop: both(
            'Today everybody wants a print of their own photo, and no two are the same. Selvi looks through her pile each time and finds nothing. Every order still has to go to a room.',
            'Innaiku ellarukum avanga avanga photo print venum, onnu madhiri innonnu illa. Selvi akka ovvoru thadavaiyum copy-kulla thedi paakuranga, onnum illa. Ella order-um room-ku thaan poga vendi iruku.'),
          computer: both(
            'Today everybody opens a page made only for them, such as their own exam marks. No two are the same. The proxy looks for a copy each time and finds nothing. Every request still has to go to a server.',
            'Innaiku ellarum avangaluku mattum aana page open pannuranga, avanga sondha exam mark madhiri. Onnu madhiri innonnu illa. Proxy ovvoru thadavaiyum copy thedudhu, onnum illa. Ella request-um server-ku thaan poga vendi iruku.'),
        },
        gain: {
          shop: both('People get their paper at once, and the rooms can rest.', 'Paper udane kidaikum, room-kum rest.'),
          computer: both('Answers come at once, and the servers have less work.', 'Badhil udane varum, server-kum vela kammi.'),
        },
        cost: {
          shop: both('A copy can be old. And a paper made for one person must never go to another person.', 'Copy pazhasa irukalam. Apram oruthar-kaana paper innoruthar kaiku pogave koodadhu.'),
          computer: both('A copy can be old. And a page made for one user must never go to another user, so the settings need care.', 'Copy pazhasa irukalam. Apram oru user-kaana page innoru user-ku pogave koodadhu, so setting-a gavanama podanum.'),
        },
        when: {
          shop: both('Many people ask for the same paper, and it does not change often.', 'Niraya per ore paper kekkuranga, adhu adikadi maaradhu na.'),
          computer: both('Many people ask for the same page or picture, and it does not change often.', 'Niraya per ore page illana picture kekkuranga, adhu adikadi maaradhu na.'),
        },
        real: {
          shop: both('A railway enquiry desk with a pile of printed timetables. Nobody has to make a new one for you.', 'Railway enquiry desk la print panna timetable adukki irukum. Unakaaga pudhusa onnu ezhudha vendam.'),
          computer: both('A news website on election day. Lakhs of people read the same page, so a copy is enough for most of them.', 'Election naal la news website. Latcha kanakula per ore page padipanga, so mukkalvaasi perukku oru copy podhum.'),
        },
      },
      {
        id: 'lock', name: 'Opens every lock', tech: 'TLS termination proxy',
        good: {
          sim: { scene: 'print', town: [0, 5, 3, 7, 1, 4, 2, 6], gap: 0.6, work: 3.4, desk: true, box: true, lock: true, events: [{ at: 5, lock: true }], loop: 16 },
          shop: both(
            'Every order comes in a locked box, and a lock must be changed from time to time. Today is that day. Selvi changes the one lock at her desk. The three rooms go on working and notice nothing.',
            'Ella order-um poottu potta box la varudhu, poottu-va appo appo maathanum. Innaiku andha naal. Selvi akka desk la irukura ore oru poottu-va maathuranga. Moonu room-um thodarndhu vela seiyudhu, avangaluku onnum theriyala.'),
          computer: both(
            'Every request comes locked with HTTPS. For this a server needs a certificate. That is a small file that proves the website is the real one, and it works only until a fixed date. Today a new one is put into the reverse proxy, only there. The three servers go on working and notice nothing.',
            'Ella request-um HTTPS lock-oda varudhu. Adhuku oru certificate venum. Adhu, idhu unmaiyana website thaan nu kaatura oru chinna file, oru date varaikum thaan sellum. Innaiku pudhu certificate-a reverse proxy la mattum podurom. Moonu server-um thodarndhu vela seiyudhu, adhuku onnum theriyala.'),
        },
        bad: {
          sim: { scene: 'print', town: [0, 5, 3, 7, 1], desk: true, box: true, thief: true },
          shop: both(
            'Behind the desk every slip is open. Today a thief is inside the shop. He stands between the desk and the rooms, and he reads every slip that goes past him.',
            'Desk-ku pinnadi ella slip-um thorandhe iruku. Innaiku oru thirudan kadai-kulla vandhutaan. Desk-kum room-kum naduvula ninnu, thaandi pora ella slip-aiyum padikuraan.'),
          computer: both(
            'Behind the reverse proxy every request is open. Today a bad program is inside the network. It sits between the proxy and the servers, and it reads every request that goes past it.',
            'Reverse proxy-ku pinnadi ella request-um lock illama thaan pogudhu. Innaiku oru ketta program network-kulla vandhuduchu. Proxy-kum server-kum naduvula ukkandhu, thaandi pora ella request-aiyum padikudhu.'),
        },
        gain: {
          shop: both('One key and one lock to look after. The rooms only do their real work.', 'Oru saavi, oru poottu mattum paathukitta podhum. Room ellam avanga sondha vela mattum paakum.'),
          computer: both('One place for the certificate, the proof that the website is real. The servers save the work of opening and closing locks.', 'Unmaiyana website nu kaatura certificate-ku ore edam. Lock thorandhu moodura vela server-ku illa.'),
        },
        cost: {
          shop: both('Slips are open inside the shop. If the shop is big, lock them again before they go to the rooms.', 'Kadai-kulla slip thorandhu irukum. Periya kadai na, room-ku anuppura munnadi marubadiyum poottanum.'),
          computer: both('Requests are open inside your network. If you cannot trust it fully, lock them again on the way to the servers.', 'Un network-kulla request thorandhu irukum. Andha network-a muzhusa namba mudiyala na, server-ku anuppum bodhu marubadiyum lock pannanum.'),
        },
        when: {
          shop: both('You have many rooms, and the way between desk and rooms is safe.', 'Niraya room iruku, desk-kum room-kum naduvula safe na.'),
          computer: both('You have many servers, and the network between proxy and servers is safe.', 'Niraya server iruku, proxy-kum server-kum naduvula network safe na.'),
        },
        real: {
          shop: both('The post desk of a big office. One person opens the letters and takes them to the right tables.', 'Periya office oda post desk. Oruthar letter ellam thorandhu, sariyana table-ku kudupanga.'),
          computer: both('A shopping website. The “https” in your browser often ends at the proxy in front, not at the server that keeps your cart.', 'Shopping website. Un browser la theriyura “https” mukkalvaasi munnadi irukura proxy varaikum thaan, cart vechirukura server varaikum illa.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
