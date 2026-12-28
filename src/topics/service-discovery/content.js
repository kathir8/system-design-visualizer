// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    title: 'Two numbers on a paper',
    shop: {
      en: 'Stella sells fish at the harbour. Without ice, fish goes bad. So her helper Anto runs for ice again and again. The ice carts stand at poles, and each pole has a number. Stella wrote two numbers on a paper: Pole 1 and Pole 3. Anto runs to one of them, and comes back with ice every time.',
      ta: 'Stella harbour la meen vikkuranga. Ice illana meen kettu poidum. So avanga helper Anto thirumba thirumba ice vaanga oduranga. Ice vandi ellam pole pakkathula nikkudhu, ovvoru pole-kum oru number. Stella oru paper la rendu number ezhudhi vechurukanga: Pole 1, Pole 3. Anto adhula onnuku oduranga, ovvoru thadavaiyum ice-oda varanga.',
    },
    computer: {
      en: 'A service is a program that does one job for other programs. Here the Orders service needs the Payments service again and again. Two copies of Payments are running, and each has its own address. Both addresses are written in the settings of Orders. Each request goes to one of them, and each one gets its answer.',
      ta: 'Service na matha program-ku oru velaiya seiyura program. Inga Orders service-ku thirumba thirumba Payments service venum. Payments oda rendu copy odudhu, ovvonnukum oru address. Rendu address-um Orders oda settings la ezhudhi iruku. Ovvoru request-um adhula onnuku pogudhu, ellathukum badhil varudhu.',
    },
  },
  {
    title: 'The carts do not stay',
    shop: {
      en: 'Raja has sold all his ice and goes home. Siva moves to Pole 5, and then Pandi comes to Pole 2. But the paper still says 1 and 3. Anto runs to both poles, finds nobody, and comes back with nothing. Two carts full of ice are standing there, and the paper does not know them.',
      ta: 'Raja kitta ice ellam vithu poiduchu, avanga veetuku kelambitanga. Siva Pole 5 ku maaruranga, apram Pandi Pole 2 ku varanga. Aana paper la innum 1, 3 nu thaan iruku. Anto rendu pole-kum oduranga, anga yaarum illa, verum kaiyoda thirumbi varanga. Ice niranja rendu vandi anga nikkudhu, aana paper-ku adhu theriyala.',
    },
    computer: {
      en: 'One copy of Payments stops. Another one is replaced by a new copy on a different machine, and that has a new address. Then one more copy starts. But the settings of Orders still have the two old addresses. Nobody answers there, so the requests fail, while two good copies have nothing to do.',
      ta: 'Payments oda oru copy ninnududhu. Innonnuku badhila vera machine la oru pudhu copy varudhu, adhuku pudhu address. Apram innoru copy-um start aagudhu. Aana Orders oda settings la innum pazhaya rendu address thaan iruku. Anga irundhu badhil varadhu, so request ellam fail aagudhu. Nalla irukura rendu copy velai illama summa iruku.',
    },
  },
  {
    title: 'One board for everybody',
    shop: {
      en: 'Das, who looks after the harbour, hangs up a big board. Each ice man calls out his pole, and Das writes it down. Stella throws her paper away. Now Anto runs to the board first, reads the numbers, and then runs to a pole. He finds ice every time.',
      ta: 'Das thaan harbour-a paathukuranga. Avanga ippo oru periya board maatturanga. Ovvoru ice-karar-um avanga pole number-a sathama solluranga, Das adha ezhudhuranga. Stella andha paper-a thooki pottutanga. Ippo Anto mudhalla board-ku odi, number-a padichutu, apram thaan pole-ku oduranga. Ovvoru thadavaiyum ice kidaikudhu.',
    },
    computer: {
      en: 'Now there is one list for everybody. It is called the service registry. Each copy of Payments sends its address, and the registry writes it down. Orders only knows the name, Payments. Before each request it asks the registry where Payments is now. Finding a service by its name like this is called service discovery.',
      ta: 'Ippo ellarukum podhuvana oru list iruku. Idhuku peru service registry. Payments oda ovvoru copy-um adhoda address-a anuppudhu, registry adha ezhudhi vechikudhu. Orders-ku Payments ngura per mattum thaan theriyum. Ovvoru request-ku munnadiyum, “Payments ippo enga iruku?” nu registry kitta kekudhu. Ippadi per vechu service-a kandupidikuradhuku peru service discovery.',
    },
  },
  {
    title: 'Say hello, say goodbye',
    shop: {
      en: 'Raja comes to Pole 3 and calls, “Ice at 3!” Das writes it down at once. Before Pandi goes home, he calls, “Bye!”, and Das wipes his pole off the board. Siva wants to stand at Pole 1. So he says bye, moves, and calls again from there. The board is always right, and Anto never runs for nothing.',
      ta: 'Raja Pole 3 ku vandhu “Ice at 3!” nu solluranga, Das udane adha ezhudhuranga. Pandi veetuku pogura munnadi “Bye!” solluranga, Das avanga pole-a board la irundhu azhikuranga. Siva Pole 1 la nikka aasai paduranga. So bye sollitu, maari, anga irundhu thirumba solluranga. Board eppovum correct-a iruku, Anto oru thadava kooda summa odala.',
    },
    computer: {
      en: 'A new copy starts and signs in with its address. This is called registering. A copy that is stopped in the normal way signs off first. When a copy is replaced on another machine, the old one signs off, and the new one signs in with a new address. The registry is always right here, and no request goes to an empty address.',
      ta: 'Oru pudhu copy start aagi, adhoda address-oda sign in pannudhu. Idhuku peru register pannuradhu. Normal-a niruthura copy, mudhalla sign off pannidum. Oru copy-ku badhila vera machine la innonnu vandha, pazhasu sign off pannum, pudhusu pudhu address-oda sign in pannum. Inga registry eppovum correct, endha request-um kaali address-ku pogala.',
    },
  },
  {
    title: 'Gone without a word',
    shop: {
      en: 'A wheel of Raja’s cart breaks. He rolls away in a hurry and forgets to tell Das. So Pole 3 stays on the board. Anto believes the board, and now he runs to Pole 3 first, every time. Nobody is there. He must run on to Pole 1, and Stella gets her ice late.',
      ta: 'Raja vandi oda chakkaram odanjuduchu. Avanga avasarama kelambitanga, Das kitta solla marandhutanga. So Pole 3 innum board la iruku. Anto board-a nambi, ippo ovvoru thadavaiyum mudhalla Pole 3 ku thaan oduranga. Anga yaarum illa. Apram Pole 1 ku oda vendi iruku, Stella-ku ice late-a kidaikudhu.',
    },
    computer: {
      en: 'A copy of Payments crashes, which means that it stops suddenly. Then it cannot sign off, so its address stays in the registry. Orders believes the list and now asks there first, every time. It waits, gets no answer, and tries the next address. So each answer comes late.',
      ta: 'Payments oda oru copy crash aagudhu, adhavadhu thideer nu ninnududhu. Appo adhaala sign off panna mudiyadhu, so adhoda address registry laye irukudhu. Orders list-a nambi, ippo ovvoru thadavaiyum mudhalla anga thaan kekudhu. Wait pannudhu, badhil varadhu, apram adutha address-a try pannudhu. So ovvoru badhil-um late-a varudhu.',
    },
  },
  {
    title: 'Ring your bell',
    shop: {
      en: 'Now every cart rings a bell again and again, and Das listens. Each ring fills the bar beside its pole on the board. Raja’s cart breaks again, and his bell is silent. Anto runs there once for nothing. Then the bar is empty, and Das wipes Pole 3. Later Raja comes to Pole 4 and calls, and he is on the board again.',
      ta: 'Ippo ovvoru vandi-um thirumba thirumba mani adikudhu, Das kettutte irukanga. Ovvoru thadava mani adikum bodhum, board la andha pole pakkathula irukura bar full aagudhu. Raja vandi marubadiyum odanjuduchu, avanga mani satham illa. Anto oru thadava mattum anga summa oduranga. Apram bar kaali aagudhu, Das Pole 3-a azhikuranga. Konja neram kazhichu Raja Pole 4 ku vandhu solluranga, thirumba board la vandhuduranga.',
    },
    computer: {
      en: 'Now each copy sends a short message again and again: “I am still here.” This is called a heartbeat. If none comes for a set time, the registry removes the address. In our picture this takes 6 seconds. In the real tool Eureka it is normally 90. Until then the list is wrong, so Orders still tries the next address when one is silent.',
      ta: 'Ippo ovvoru copy-um “naan innum iruken” nu oru chinna message-a thirumba thirumba anuppudhu. Idhuku peru heartbeat. Kurippitta neram varaikum adhu varala na, registry andha address-a eduthudum. Nam picture la idhu 6 second. Eureka ngura unmaiyana tool la normal-a 90 second. Adhu varaikum list thappu thaan, so oru address badhil sollala na Orders innum aduthadha try pannudhu.',
    },
  },
  {
    title: 'The board is covered',
    shop: {
      en: 'Each time Anto reads the board, he also writes the numbers on a slip. Now it rains, and Das covers the board. Anto runs with his slip and still brings ice. But then Siva moves from Pole 1 to Pole 5, and the slip does not know it. Now Anto runs to Pole 1 first, for nothing. When the rain stops, each cart calls again, and the board is right.',
      ta: 'Ovvoru thadava board-a padikum bodhum, Anto andha number-a oru slip laiyum ezhudhikuranga. Ippo mazhai, Das board-a moodi vekkuranga. Anto slip-a vechu odi, innum ice kondu varanga. Aana apram Siva Pole 1 la irundhu Pole 5 ku maaruranga, slip-ku adhu theriyadhu. Ippo Anto mudhalla Pole 1 ku summa oduranga. Mazhai ninnadhum ovvoru vandi-um thirumba solludhu, board correct aagudhu.',
    },
    computer: {
      en: 'Each time Orders asks, it also saves the list. Now the registry itself is down. Orders uses its saved list and still gets answers. But then one copy of Payments is replaced and has a new address, and the saved list is old. So the first try fails, and only the second one works. When the registry is back, each copy signs in again. In real life a registry often runs on three or more machines, so that one may stop.',
      ta: 'Ovvoru thadava kekum bodhum, Orders andha list-a save-um pannikudhu. Ippo registry-e down. Orders save panna list-a vechu innum badhil vaangudhu. Aana apram Payments oda oru copy-ku badhila innonnu varudhu, adhuku pudhu address, save panna list pazhasu. So mudhal try fail aagudhu, rendavadhu thaan work aagudhu. Registry thirumba vandhadhum, ovvoru copy-um marubadi sign in pannudhu. Real-la registry adikadi moonu illana adhuku mela machine la odum, appo thaan onnu ninnalum paravala.',
    },
  },
  {
    title: 'Somebody else looks for you',
    shop: {
      en: 'There is also another way. Rekha opens an ice counter. Anto does not read the board any more, he always goes to her. She reads the board, runs to the right pole, and gives him the ice. Pandi comes and Raja goes home, and Anto does not have to know. But the ice makes one more stop, so he waits a little longer.',
      ta: 'Innoru vazhi-um iruku. Rekha oru ice counter open pannuranga. Anto ippo board-a padikuradhu illa, eppovum avanga kitta thaan poranga. Rekha board-a padichu, correct-ana pole-ku odi, ice-a Anto kitta kudukuranga. Pandi varanga, Raja veetuku poranga, Anto-ku adhu theriyave vendam. Aana ice innoru edathula ninnu varudhu, so avanga konjam adhiga neram wait pannuranga.',
    },
    computer: {
      en: 'Until now Orders asked the registry itself and picked an address. This is called client-side discovery. Here is the other way. Orders sends each request to one address that stays the same, a load balancer. It knows the list and passes the request on. This is called server-side discovery. Copies come and go, and Orders does not have to know. But each request makes one more stop.',
      ta: 'Idhu varaikum Orders-e registry kitta kettu, oru address-a select pannuchu. Idhuku peru client-side discovery. Innoru vazhi idhu. Orders ella request-aiyum maaradha ore address-ku anuppudhu, adhu oru load balancer. Adhuku list theriyum, request-a sariyana copy-ku anuppum. Idhuku peru server-side discovery. Copy varum, pogum, Orders-ku adhu theriya vendam. Aana ovvoru request-um innoru edathula ninnu poganum.',
    },
  },
  {
    title: 'You use this every day',
    shop: {
      en: 'It is the day before Christmas, and everybody wants fish. Three sellers need ice now, and each has a helper who reads the board. In the morning there is one ice cart. Then a second and a third one come and call. In the evening two of them say bye and go home. All day long, every helper comes back with ice.',
      ta: 'Naalaiku Christmas, ellarukum meen venum. Ippo moonu perukku ice venum, ovvoruthar kittaiyum board-a padikura oru helper irukanga. Kaalaila ore oru ice vandi. Apram rendavadhu, moonavadhu vandi vandhu solludhu. Saayangalam adhula rendu bye sollitu veetuku pogudhu. Naal full-a, ella helper-um ice-oda thaan thirumbi varanga.',
    },
    computer: {
      en: 'It is Friday evening, and many people book film seats and order snacks in one app. Orders, Booking and Refunds all need Payments. More copies of Payments start, sign in, and get requests at once. Late at night two of them sign off. You notice nothing, your payment just works. A cricket final or a big online sale can work like this too.',
      ta: 'Friday saayangalam, niraya per ore app la cinema seat book panni, snacks order pannuranga. Orders, Booking, Refunds moonukum Payments venum. Payments oda innum sila copy start aagi, sign in pannudhu, udane request vara aarambikudhu. Raathiri late-a adhula rendu sign off pannudhu. Unaku edhuvum theriyadhu, un payment correct-a mudinjudum. Cricket final, periya online sale kooda ippadi odalam.',
    },
  },
]

export const tryIt = {
  title: 'Now it is your turn',
  shop: {
    en: 'Tap a cart, and it goes away without a word. Tap an empty pole, and a cart comes. First Anto has only the paper. Then let him read the board. Turn the bells on, and send a cart away again. At last, cover the board and move the carts around. Only one cart rolls at a time, and until it is done, the poles and buttons wait.',
    ta: 'Oru vandiya tap pannu, adhu edhuvum sollama poidum. Kaali pole-a tap pannu, oru vandi varum. Mudhalla Anto kitta paper mattum thaan iruku. Apram avangala board-a padika vei. Mani-ya on panni, marubadi oru vandiya anuppu. Kadaisila board-a moodi, vandi ellam maathi paaru. Oru nerathula oru vandi thaan urulum, adhu mudiyura varaikum pole-um button-um wait pannum.',
  },
  computer: {
    en: 'Tap a copy, and it crashes. Tap an empty address, and a new copy starts. First Orders has only its settings. Then let it ask the registry. Turn the heartbeats on, and crash a copy again. At last, stop the registry and change the copies. Only one copy starts or stops at a time, and until it is done, the addresses and buttons wait.',
    ta: 'Oru copy-a tap pannu, adhu crash aagidum. Kaali address-a tap pannu, oru pudhu copy start aagum. Mudhalla Orders kitta settings mattum thaan iruku. Apram adha registry kitta keka vei. Heartbeat-a on panni, marubadi oru copy-a crash pannu. Kadaisila registry-a niruthi, copy ellam maathi paaru. Oru nerathula oru copy thaan start aagum illana nikkum, adhu mudiyura varaikum address-um button-um wait pannum.',
  },
}

export const recap = {
  line: {
    en: 'Service discovery finds the copies of a service that are running now. You ask with a name, and you get addresses that work.',
    ta: 'Oru service oda endha copy ellam ippo odudhu nu service discovery kandupidikum. Per solli kelu, velai seiyura address kidaikum.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'Copies of your services often start, stop or get a new address, for example with auto scaling, containers or new releases.',
        ta: 'Un service oda copy ellam adikadi start aagudhu, nikkudhu, illana pudhu address vaangudhu na. Auto scaling, container, pudhu release ellam ippadi thaan.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'You have one or two servers, and their addresses do not change. Then a name in the settings or in normal DNS is enough. In Kubernetes it is already built in, so do not build your own.',
        ta: 'Onnu rendu server thaan iruku, adhoda address maaradhu na. Appo settings layo normal DNS layo oru per podhum. Kubernetes la idhu munnadiye iruku, so nee thaniya onnu kattadha.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'Nobody has to change addresses by hand. New copies get work at once, and dead ones are left out after a short time. Services only need to know a name.',
        ta: 'Yaarum address-a kaiyaala maatha vendam. Pudhu copy-ku udane velai pogum, ninnu pona copy-a konja nerathula vittudum. Service-ku oru per mattum therinja podhum.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'The registry is one more part to look after, and many need it, so it should run on several machines. Its list can be a few seconds behind. So the one who asks still needs a time limit and a second try.',
        ta: 'Registry innoru part, adhaiyum paathukanum. Adhu niraya perukku thevai, so pala machine la odanum. Adhoda list sila second pinnadi irukalam. So kekuravanga innum oru time limit-um, innoru try-um vechukanum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'Consul and Eureka are registries. etcd and ZooKeeper can keep such a list too. Kubernetes and AWS Cloud Map offer it ready to use. Istio is a service mesh.',
        ta: 'Consul, Eureka rendum registry. etcd, ZooKeeper-um indha maari list-a vechukum. Kubernetes, AWS Cloud Map la idhu ready-a iruku. Istio oru service mesh.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'Two addresses are fixed in the settings. Then both copies move. What happens?',
    options: [
      'Requests go to the old addresses and fail',
      'The settings change by themselves',
    ],
    right: 0,
    why: { en: 'In step 2 the paper still said 1 and 3, and nobody was there any more.', ta: 'Step 2 la paper innum 1, 3 nu sonnuchu, aana anga yaarum illa.' },
  },
  {
    q: 'A copy crashes and cannot sign off. How does the registry find out?',
    options: [
      'The copy sends a last message',
      'It hears no heartbeat for a set time',
    ],
    right: 1,
    why: { en: 'In step 6 the bell was silent, the bar ran empty, and only then the pole was wiped.', ta: 'Step 6 la mani satham ninnuduchu, bar kaali aachu, apram thaan pole-a azhichanga.' },
  },
  {
    q: 'The registry is down for a minute. What can a service do?',
    options: [
      'Use the list that it saved last time',
      'Nothing works until the registry is back',
    ],
    right: 0,
    why: { en: 'In step 7 the slip still brought ice. It just gets older with each change.', ta: 'Step 7 la slip vechu innum ice kidaichudhu. Aana ovvoru maatrathukum adhu pazhasu aagitte pogum.' },
  },
  {
    q: 'Which words mean that a load balancer looks up the copies for you?',
    options: [
      'Client-side discovery',
      'Server-side discovery',
    ],
    right: 1,
    why: { en: 'In step 8 Rekha read the board. Anto only had to know her counter.', ta: 'Step 8 la Rekha board-a padichanga. Anto-ku avanga counter mattum therinja podhum.' },
  },
]
