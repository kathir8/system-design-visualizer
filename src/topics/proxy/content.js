// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    title: 'Every shop knows your room',
    shop: {
      en: 'Anu, Bala and Charu live in a hostel. When they need something, each of them walks to a shop across the road. Every shop writes the room number and the thing in its book. Soon every shop knows what each room buys.',
      ta: 'Anu, Bala, Charu moonu perum oru hostel la irukanga. Edhavadhu venum na, avangavanga road-a cross panni kadai-ku nadandhu poranga. Ovvoru kadai-yum room number-aiyum, vaanguna porul-aiyum than book la ezhudhi vechukudhu. Konja nerathula endha room enna vaangudhu nu ella kadai-kum theriyum.',
    },
    computer: {
      en: 'Three phones open websites directly, with nobody in between. Every website sees the address that a request comes from, the IP address, and can write it down. With it, the website can guess that the same phone came back, and what it looked at before.',
      ta: 'Moonu phone-um neraa website open pannudhu, naduvula yaarum illa. Request endha address la irundhu varudhu nu ella website-kum theriyum, adhu thaan IP address. Adha website ezhudhi vechuka mudiyum. Adha vechu, adhe phone marubadiyum vandhuduchu, munnadi enna paathuchu nu website-aala oralavu kandupidika mudiyum.',
    },
  },
  {
    title: 'One helper goes for everyone',
    shop: {
      en: 'Now the students give a slip to Mani, the hostel helper. He walks to the shop and brings the thing back. The shops write only “Mani” in their books. No shop knows which room asked.',
      ta: 'Ippo students, hostel helper Mani anna kitta oru slip kudukuranga. Avar kadai-ku poi porul-a vaangitu varuvaar. Kadai book la “Mani” nu mattum thaan iruku. Endha room kettadhu nu endha kadai-kum theriyadhu.',
    },
    computer: {
      en: 'Now the phones send every request to one computer first. It asks the website for them and brings the answer back. The websites see only the address of this computer. But if you log in, a website still knows you. This computer is called a proxy. Proxy means someone who does a thing for you.',
      ta: 'Ippo phone ellam mudhalla oru computer-ku request anuppudhu. Adhu avangalukaaga website kitta kettu, badhil-a kondu varudhu. Website-ku indha computer oda address mattum thaan theriyum. Aana nee login panna, nee yaaru nu website-ku theriyum. Indha computer-ku peru proxy. Proxy na, unakaaga oru velaiya seiyuravanga nu artham.',
    },
  },
  {
    title: 'The helper can say no',
    shop: {
      en: 'It is exam week. The hostel gives Mani one rule: no game shop. He looks at the shop name on every slip. A slip for the game shop goes back, and that student gets nothing. All other slips go out as before.',
      ta: 'Ippo exam vaaram. Hostel la Mani anna-ku ore oru rule: game kadai vendam. Avar ovvoru slip layum kadai peru-a paapaar. Game kadai slip na thirupi kuduthuduvaar, andha student-ku onnum kidaikadhu. Matha slip ellam eppovum pola pogum.',
    },
    computer: {
      en: 'A proxy can have rules. It looks at the website name in every request. A request for a blocked website fails at the proxy and never goes out. All other requests pass. Many schools and offices use a proxy for this.',
      ta: 'Proxy-ku rule vekkalam. Ovvoru request layum website peru-a adhu paakum. Block panna website na, request proxy laye fail aagidum, veliya pogave pogadhu. Matha request ellam pogum. Niraya school, office idhukaaga thaan proxy vechirukanga.',
    },
  },
  {
    title: 'Three doors, and two have changed',
    shop: {
      en: 'Now look at the big print shop across the road. It has three rooms: printing, binding and photos. Each room has its own door to the road. Today printing and binding changed places. Mani and the people of the town still go to the old doors, and many go home with nothing.',
      ta: 'Ippo road-ku andha pakkam irukura periya print kadai-a paaru. Anga moonu room: printing, binding, photos. Ovvoru room-kum road pakkam thani kadhavu. Innaiku printing-um binding-um edam maaridichu. Mani anna-vum oor makkalum innum pazhaya kadhavuku thaan poranga, niraya per verum kaiyoda thirumbi poranga.',
    },
    computer: {
      en: 'This website has three servers: pages, payments and photos. Each server has its own address, and every app must know all three. Today pages and payments swapped their addresses. The apps still use the old ones, so many requests reach the wrong server and fail.',
      ta: 'Indha website-ku moonu server: pages, payments, photos. Ovvonnukum thani address, ella app-um moonaiyum therinju vechukanum. Innaiku pages-um payments-um address maathikichu. App ellam innum pazhaya address thaan use pannudhu, so niraya request thappana server-ku poi fail aagudhu.',
    },
  },
  {
    title: 'One desk in front of all rooms',
    shop: {
      en: 'Now the shop has only one door to the road, and Selvi sits there at a desk. She takes every order and sends it to the right room. The finished work comes back to her desk. The rooms change places again. They tell only Selvi, and she changes her list. Nobody outside notices, and everyone gets their work.',
      ta: 'Ippo kadai-ku road pakkam ore oru kadhavu thaan, anga desk la Selvi akka irukanga. Ella order-aiyum avanga vaangi, sariyana room-ku anuppuvanga. Mudicha vela thirumba avanga desk-ku varum. Room ellam marubadiyum edam maarudhu. Selvi akka kitta mattum solluvanga, avanga than list-a maathiduvanga. Veliya yaarukum adhu theriyave theriyadhu. Ellarukum vela mudinju kaiku varudhu.',
    },
    computer: {
      en: 'Now one more server stands in front. The apps know only its address. It sends every request to the right server and passes the answer back. The servers behind it swap their addresses again. Only the settings of this server in front are changed, and no app notices. This server in front is called a reverse proxy.',
      ta: 'Ippo munnadi innoru server nikkudhu. App-ku adhoda address mattum therinja podhum. Adhu ovvoru request-aiyum sariyana server-ku anuppi, badhil-a thirupi kudukum. Pinnadi irukura server marubadiyum address maathikudhu. Munnadi irukura server oda setting-a mattum maathuna podhum, endha app-kum adhu theriyadhu. Munnadi nikkura indha server-ku peru reverse proxy.',
    },
  },
  {
    title: 'She opens every lock for them',
    shop: {
      en: 'Nobody on the road should read an order. So every order comes in a locked box. Selvi has the key and opens every box at her desk. The rooms get an open slip and only do their work. The finished work goes out in a locked box again.',
      ta: 'Road la yaarum order-a padika koodadhu. So ella order-um poottu potta box la varudhu. Saavi Selvi akka kitta iruku, desk laye ella box-aiyum avanga thorakuranga. Room-ku thorandha slip thaan pogum, avanga vela mattum paatha podhum. Mudicha vela marubadiyum poottu potta box la veliya pogudhu.',
    },
    computer: {
      en: 'Nobody on the internet should read a request. So every request travels locked. This is HTTPS. The reverse proxy opens the lock for all servers, and it locks every answer again. This work is called TLS termination. The servers behind it do not have to do it.',
      ta: 'Internet la yaarum request-a padika koodadhu. So ella request-um lock panni pogudhu. Idhu thaan HTTPS. Ella server-kaagavum reverse proxy-e lock-a thorakum, badhil-a marubadiyum lock pannum. Indha velaiku peru TLS termination. Pinnadi irukura server idha seiya vendam.',
    },
  },
  {
    title: 'Two helpers, two sides',
    shop: {
      en: 'Follow one locked box. A student gives it to Mani, and Mani gives it to Selvi. She opens it and gives the slip to a room. Mani works for the students, so the shop never sees which student asked. Selvi works for the shop, so Mani never sees which room did the work.',
      ta: 'Oru poottu potta box-a mattum follow pannu. Student adha Mani anna kitta kudupanga, avar Selvi akka kitta kudupaar. Avanga adha thorandhu, slip-a oru room-ku kudupanga. Mani anna students pakkam, so endha student kettanga nu kadai-ku theriyadhu. Selvi akka kadai pakkam, so endha room vela senjadhu nu Mani anna-ku theriyadhu.',
    },
    computer: {
      en: 'Follow one locked request. It goes through two proxies. The first one works for the phones and hides them. It is a forward proxy. The second one works for the servers and hides them. It is a reverse proxy. Ask only this: which side does it work for?',
      ta: 'Lock panna oru request-a mattum follow pannu. Adhu rendu proxy vazhiya pogudhu. Mudhal proxy phone pakkam, phone ellathaiyum maraikum. Adhu forward proxy. Rendavadhu server pakkam, server ellathaiyum maraikum. Adhu reverse proxy. Idha mattum kelu: adhu yaaru pakkam vela seiyudhu?',
    },
  },
  {
    title: 'The desk is empty',
    shop: {
      en: 'Selvi goes to lunch. All three rooms are open, but nobody can reach them without her, so people go home with nothing. Then her friend Latha sits down at the desk, and the orders move again. When Selvi is back, Latha rests.',
      ta: 'Selvi akka saapida poranga. Moonu room-um open thaan, aana avanga illama yaarum anga poga mudiyadhu, so ellarum verum kaiyoda thirumbi poranga. Apram avanga friend Latha akka desk la ukkaaruranga, order ellam marubadiyum pogudhu. Selvi akka thirumba vandha, Latha akka rest edupanga.',
    },
    computer: {
      en: 'The reverse proxy stops. All three servers are fine, but no request reaches them, so every request fails. Then a second reverse proxy takes over, and the answers come again. This is why big websites keep a second one ready. When the first one is back, the second one rests.',
      ta: 'Reverse proxy ninnududhu. Moonu server-um nalla thaan iruku, aana endha request-um anga poi seradhu, so ellam fail aagudhu. Apram rendavadhu reverse proxy velaiya eduthukudhu, badhil marubadiyum varudhu. Adhanala thaan periya website rendavadha ready-a vechirukum. Mudhal proxy thirumba vandha, rendavadhu rest edukum.',
    },
  },
  {
    title: 'You use this every day',
    shop: {
      en: 'Tomorrow is the last day for college projects. Mani brings locked boxes from the hostel, and many more people come from the town. Everyone goes to the same desk. Selvi sends each order to its room, all three rooms are busy, and nobody goes home without their work.',
      ta: 'College project kudukka naalaiku thaan kadaisi naal. Mani anna hostel la irundhu poottu potta box kondu varaar, oor la irundhum niraya per varanga. Ellarum ore desk-ku thaan poranga. Selvi akka ovvoru order-aiyum adhoda room-ku anuppuranga. Moonu room-um busy, aana yaarum vela mudiyama thirumbala.',
    },
    computer: {
      en: 'You book a train ticket, or you buy something in an online sale. Many people do the same, and all their apps know only one address. Behind it, all the servers are busy. Big websites usually have a reverse proxy there. In a school or an office, your request may pass a forward proxy first.',
      ta: 'Nee train ticket book pannura, illana online sale la vaangura. Innum niraya per adhe thaan pannuranga, ella app-kum ore oru address thaan theriyum. Adhuku pinnadi ella server-um busy. Periya website la podhuva anga oru reverse proxy irukum. School illana office la irundha, un request mudhalla oru forward proxy vazhiya pogalam.',
    },
  },
]

export const tryIt = {
  title: 'Now it is your turn',
  shop: {
    en: 'Take Mani away and look at the book of the shop. Take the front desk away and let two rooms change places. Or tap Mani or Selvi in the picture to send them for tea.',
    ta: 'Mani anna illama vittu, kadai book-a paaru. Desk-a eduthutu, rendu room-a edam maathi paaru. Illana picture la Mani anna-vaiyo Selvi akka-vaiyo tap panni tea kudika anuppu.',
  },
  computer: {
    en: 'Turn the forward proxy off and look at the list of addresses. Turn the reverse proxy off and let two servers swap addresses. Or tap a proxy in the picture to stop it.',
    ta: 'Forward proxy-a off panni, address list-a paaru. Reverse proxy-a off panni, rendu server oda address-a maathi paaru. Illana picture la oru proxy-a tap panni niruthu.',
  },
}

export const recap = {
  line: {
    en: 'A proxy stands in the middle and does the asking or the answering for someone else. A forward proxy works for the people who ask. A reverse proxy works for the servers.',
    ta: 'Proxy naduvula ninnu, innoruthar-kaaga kekkum illana badhil sollum. Forward proxy kekkuravanga pakkam. Reverse proxy server pakkam.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'Forward: a school or office wants one way out, with rules. Reverse: a website has more than one server, or wants to hide its servers and do HTTPS in one place.',
        ta: 'Forward: school illana office la veliya poga ore vazhi, adhuku rules venum na. Reverse: website-ku onnuku mela server irundha, illana server-a maraichu, HTTPS-a ore edathula paathuka venum na.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'You have one small website on one server, and the company that runs it for you already takes care of HTTPS. At home, most people need no forward proxy.',
        ta: 'Oru server la oru chinna website thaan, HTTPS-a hosting company-e paathukudhu na. Veetla mukkalvaasi perukku forward proxy thevaiye illa.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'One place for rules, locks and copies. The side behind it stays hidden. You can move, add or repair servers, and nobody outside has to change anything.',
        ta: 'Rules, lock, copy ellathukum ore edam. Pinnadi irukuravanga veliya theriya maatanga. Server-a maathalam, add pannalam, repair pannalam, veliya yaarum edhaiyum maatha vendam.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'Every request makes one more stop. If the proxy stops, everything behind it is cut off. It sees a lot, so you must trust the people who run it.',
        ta: 'Ovvoru request-um innoru edathula ninnu pogum. Proxy ninna, adhuku pinnadi irukura ellame cut aagidum. Adhuku niraya vishayam theriyum, so adha nadathuravanga mela nambikkai venum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'Reverse proxy: NGINX, HAProxy, Envoy, Traefik and Caddy. Forward proxy: Squid. A load balancer for websites is often a reverse proxy too.',
        ta: 'Reverse proxy-ku NGINX, HAProxy, Envoy, Traefik, Caddy. Forward proxy-ku Squid. Website-ku vekkura load balancer-um mukkalvaasi oru reverse proxy thaan.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'Your office sends all requests through one computer, and it blocks game websites. What is it?',
    options: [
      'A reverse proxy',
      'A forward proxy',
    ],
    right: 1,
    why: { en: 'It works for the people who ask, like Mani in step 3.', ta: 'Adhu kekkuravanga pakkam vela seiyudhu, step 3 la Mani anna madhiri.' },
  },
  {
    q: 'You move a server behind a reverse proxy to a new address. Who must know?',
    options: [
      'Only the reverse proxy',
      'Every app that uses the website',
    ],
    right: 0,
    why: { en: 'In step 5 only Selvi changed her list. Nobody outside had to know.', ta: 'Step 5 la Selvi akka mattum than list-a maathunanga. Veliya yaarukum theriya vendi illa.' },
  },
  {
    q: 'A free proxy on the internet lets anybody use it. What is the danger?',
    options: [
      'It works only at night',
      'A stranger can see where you go, and you cannot check that stranger',
    ],
    right: 1,
    why: { en: 'Remember Guru at the bus stand. He writes everything in his own book.', ta: 'Bus stand Guru nyabagam iruka? Avar ellathaiyum than book la ezhudhi vechukuraar.' },
  },
  {
    q: 'The reverse proxy stops, but all servers behind it are fine. What do people see?',
    options: [
      'Errors, because no request reaches the servers',
      'Nothing changes, because the servers are fine',
    ],
    right: 0,
    why: { en: 'In step 8 all the rooms were open, but the desk was empty.', ta: 'Step 8 la ella room-um open, aana desk kaali.' },
  },
]
