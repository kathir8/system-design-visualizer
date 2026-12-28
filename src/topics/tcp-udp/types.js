// The common ways to send packets, each taught with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` (Balcony) and a `computer` version, each in `en` and `ta`.

export const typesIntro = {
  title: 'Careful, quick, or a bit of both?',
  text: {
    en: 'A story with a missing page is no fun. But an old place of the temple car helps nobody. No single way is best for both. So there are two old ways, TCP and UDP. QUIC is a newer one that tries to take the good side of each. Pick one, and see its good day and its bad day.',
    ta: 'Page miss aana kadhai nalla irukadhu. Aana ther munnadi enga irundhuchu nu ippo therinju enna use? Rendukum ore vazhi set aagadhu. Adhanala TCP, UDP nu rendu pazhaya vazhi iruku. QUIC konjam pudhusu, rendulayum nalladha eduka paakudhu. Onna select panni, adhoda nalla naal, ketta naal rendaiyum paaru.',
  },
}

export const typeGroups = [
  {
    title: 'How sure must it be?',
    types: [
      {
        id: 'tcp', name: 'Careful throw', tech: 'TCP',
        good: {
          shop: {
            en: 'This story has twelve pages. Dev reads slowly, and his small table has places for only three planes. After the hello Kayal throws three. Each time Dev has read a page, he throws an answer: “Room for one more!” Only then does Kayal throw the next one. All twelve pages arrive, and nothing falls off the table.',
            ta: 'Indha kadhai la pannendu page. Dev medhuva padikuranga, avanga chinna table la moonu rocket-ku thaan idam. Hello mudinja udane Kayal moonu veesuranga. Oru page padichu mudicha udane Dev badhil veesuranga: “Innum onnuku idam iruku!” Apram thaan Kayal adutha rocket-a veesuranga. Pannendu page-um vandhu serudhu, table la irundhu edhuvum keezha vizhala.',
          },
          computer: {
            en: 'Your phone sends a longer film to a server that is slow today. The server has little space for packets that wait. In its answers it says how much space is free. The phone sends only as much as fits. So all the packets arrive, and none is thrown away.',
            ta: 'Un phone innum konjam periya film-a anuppudhu, aana server innaiku slow. Wait pannura packet-ku server la konjam idam thaan iruku. Evlo idam free nu adhoda badhil la sollum. Adhuku yetha alavu thaan phone anuppum. So ella packet-um vandhu serudhu, edhuvum veena pogala.',
          },
        },
        bad: {
          shop: {
            en: 'Kayal has one small question for each of three friends: “Are you coming to play?” The careful way needs a hello, a hello back and a “Yes!” for each friend. Only then may the question fly. Six planes fly for each friend, and only two of them are the question and its answer.',
            ta: 'Kayal-ku moonu friends kitta oru chinna kelvi: “Vilaiyada varriya?” Gavanamana vazhi la, ovvoru friend-kum mudhalla hello, thirumba oru hello, apram “Kekkudhu!”. Adhuku apram thaan kelviye pogum. Oru friend-ku aaru rocket parakudhu, adhula rendu thaan kelviyum badhilum.',
          },
          computer: {
            en: 'Your phone has one small question for each of three servers: “What time is it?” TCP needs a hello, a hello back and a “Yes!” for each server. Only then may the question go out. In our picture six packets travel for each server, and only two of them are the question and its answer.',
            ta: 'Un phone-ku moonu server kitta oru chinna kelvi: “Mani enna?” TCP la, ovvoru server-kum mudhalla hello, thirumba oru hello, apram “Kekkudhu!”. Adhuku apram thaan kelviye pogum. Namma picture la oru server-ku aaru packet pogudhu varudhu, adhula rendu thaan kelviyum badhilum.',
          },
        },
        gain: {
          shop: { en: 'Every page arrives, in the right order. And nobody throws faster than the other one can read.', ta: 'Ella page-um vandhu serum, correct-ana order la. Padikura speed-a vida fast-a yaarum veesa maatanga.' },
          computer: { en: 'Every packet arrives, in the right order. And the sender does not send faster than the other side can take.', ta: 'Ella packet-um vandhu serum, correct-ana order la. Andha pakkam vaangikura speed-a vida fast-a anuppadhu.' },
        },
        cost: {
          shop: { en: 'You need a hello first and many answers. One lost plane makes all the later ones wait.', ta: 'Mudhalla hello venum, neraya badhil venum. Oru rocket miss aana, adhuku apram ulladhu ellam wait pannanum.' },
          computer: { en: 'It needs a hello first and many answers. One lost packet makes all the later ones wait.', ta: 'Mudhalla hello venum, neraya badhil venum. Oru packet miss aana, adhuku apram ulladhu ellam wait pannanum.' },
        },
        when: {
          shop: { en: 'Nothing may be missing, and it does not matter if it takes a little longer.', ta: 'Edhuvum miss aaga koodadhu, konjam late aanalum paravala na.' },
          computer: { en: 'You send files, payments, messages or websites, and no part may be missing.', ta: 'File, payment, message, website madhiri edhavadhu anuppura, oru thundu kooda miss aaga koodadhu na.' },
        },
        real: {
          shop: { en: 'A Speed Post letter. The other person signs for it, so you know that it has arrived.', ta: 'Speed Post la oru letter. Vaanguravanga sign poduvanga, so adhu poi serndhudhu nu unaku theriyum.' },
          computer: { en: 'Booking a train ticket. Your name, the date and the payment must all arrive, with nothing missing.', ta: 'Train ticket booking. Un peru, date, payment ellam onnu vidama poi seranum.' },
        },
      },
      {
        id: 'udp', name: 'Just throw', tech: 'UDP',
        good: {
          shop: {
            en: 'The same small question for three friends, but without a hello. Kayal throws the question, and the friend throws the answer. Two planes, and it is done. One question is lost in the wind. No answer comes back, so after a while Kayal simply asks again.',
            ta: 'Adhe moonu friends, adhe chinna kelvi, aana hello illa. Kayal kelviya veesuranga, friend badhil-a veesuranga. Rendu rocket, vela mudinjudhu! Oru kelvi kaathula miss aagudhu. Badhil varala, so konja neram kazhichu Kayal thirumba kekuranga, avlo thaan.',
          },
          computer: {
            en: 'The same small question for three servers, but without a hello. The phone sends the question, and the server sends the answer. Two packets, and it is done. One question is lost on the way. UDP does not notice that. But no answer comes, so after a while the app simply asks again.',
            ta: 'Adhe moonu server, adhe chinna kelvi, aana hello illa. Phone kelviya anuppum, server badhil-a anuppum. Rendu packet, vela mudinjudhu! Oru kelvi vazhila miss aagudhu. UDP adha kandukaadhu. Aana badhil varala, so konja neram kazhichu app-e thirumba kekudhu, avlo thaan.',
          },
        },
        bad: {
          shop: {
            en: 'The long story again, twelve pages. This time Kayal just throws, one plane right after the other. Dev cannot read that fast, and his table has places for only three planes. When it is full, the next plane falls to the street and is lost. Nobody tells Kayal, and Dev’s story jumps.',
            ta: 'Marubadiyum pannendu page kadhai. Indha thadava Kayal onnu pinnadi onna summa veesitte irukanga. Dev-ala avlo fast-a padika mudiyala, table la moonu rocket-ku thaan idam. Adhu full aana, adutha rocket theruvula vizhundhu miss aagudhu. Kayal kitta yaarum sollala. Dev kadhai la nadu nadula page illa.',
          },
          computer: {
            en: 'The longer film again, and the slow server. This time the phone uses UDP and sends one packet right after the other. The server cannot take them that fast, and its small space is soon full. The next packets are thrown away, so they are lost. Nobody tells the phone, and the film jumps.',
            ta: 'Marubadiyum adhe periya film, adhe slow server. Indha thadava phone UDP la onnu pinnadi onna anuppitte iruku. Server-ala avlo fast-a eduka mudiyala, konja nerathula idam full. Adhuku apram vara packet veliya poi miss aagudhu. Phone kitta yaarum sollala. Film nadu nadula jump aagudhu.',
          },
        },
        gain: {
          shop: { en: 'No hello and no waiting. Every plane that lands can be opened at once.', ta: 'Hello illa, wait pannuradhum illa. Vandhu vizhundha udane pirikalam.' },
          computer: { en: 'No hello and no waiting. Every packet that arrives can be used at once.', ta: 'Hello illa, wait pannuradhum illa. Packet vandha udane use pannalam.' },
        },
        cost: {
          shop: { en: 'Planes can be lost or come in the wrong order, and nobody tells you. Nobody says “Slower, please!” either.', ta: 'Rocket miss aagalam, order maari varalam, yaarum solla maatanga. “Konjam medhuva veesu” nu kooda yaarum solla maatanga.' },
          computer: { en: 'Packets can be lost or come in the wrong order, and UDP does not tell you. It does not slow down either. Your app must do that.', ta: 'Packet miss aagalam, order maari varalam, UDP adha sollaadhu. Adhu speed-aiyum kuraikadhu. Adha un app thaan paathukanum.' },
        },
        when: {
          shop: { en: 'Only the newest news counts, or you have just one small question.', ta: 'Pudhu news mattum thaan mukkiyam, illana oru chinna kelvi mattum thaan na.' },
          computer: { en: 'Only “now” counts, or question and answer are both very small.', ta: '“Ippo” mattum thaan mukkiyam, illana kelvi, badhil rendume romba chinnadhu na.' },
        },
        real: {
          shop: { en: 'Someone calls out the bus stops from the front seat. If you miss one, you do not ask for it. You listen for the next.', ta: 'Bus la munnadi irundhu stop pera sathama solluvanga. Onna vitutta, adha thirumba keka maatom. Adutha stop-a gavanipom.' },
          computer: { en: 'A video call with your cousin. If a tiny part is lost, the picture shakes for a moment, and the talk goes on. The small questions to DNS also mostly use UDP.', ta: 'Cousin kooda video call. Oru kutti thundu miss aana, picture oru nimisham aadum, pechu nikkadhu. DNS kitta kekura chinna kelviyum perumbaalum UDP la thaan pogum.' },
        },
      },
      {
        id: 'quic', name: 'Careful, one line for each story', tech: 'QUIC',
        good: {
          shop: {
            en: 'Kayal has two stories, a yellow one and a blue one, and a new kind of plane with stripes. After one hello they all fly, with a number for each colour. One blue plane is lost, so the blue ones after it have to wait. But the yellow story does not wait. Dev opens each yellow page at once.',
            ta: 'Kayal kitta rendu kadhai iruku, onnu yellow, onnu blue. Kodu potta pudhu vagai rocket-um iruku. Oru hello, apram ellam parakudhu, ovvoru colour-kum thani number. Oru blue rocket miss aagudhu, so adhuku apram vara blue wait pannanum. Aana yellow kadhai wait pannaadhu. Yellow page vandha udane Dev pirikuranga.',
          },
          computer: {
            en: 'Your phone sends two films at once, a yellow one and a blue one. QUIC has its own line for each film, called a stream. One blue packet is lost, so the blue ones after it have to wait. But the yellow film does not wait. QUIC is built on UDP, and brings its own numbers, answers and second try.',
            ta: 'Un phone ore nerathula rendu film anuppudhu, onnu yellow, onnu blue. QUIC la ovvoru film-kum thani line iruku, adhuku peru stream. Oru blue packet miss aagudhu, so adhuku apram vara blue wait pannanum. Aana yellow film wait pannaadhu. QUIC UDP mela thaan odudhu. Number, badhil, thirumba anuppuradhu ellam adhuve paathukum.',
          },
        },
        bad: {
          shop: {
            en: 'A watchman stands in front of Dev’s house. He knows the plain white planes, but not the new ones with stripes. So he catches them with a net, and both hellos are lost. No answer comes. In the end Kayal goes back to the careful throw with plain planes. The story arrives, but it starts late.',
            ta: 'Dev veetu munnadi oru watchman nikkuranga. Avangaluku saadharana rocket theriyum, kodu potta pudhu rocket theriyadhu. So adha valai pottu pudichuduranga, rendu hello-vum miss aagudhu. Badhil varala. Kadaisila Kayal pazhaya gavanamana vazhikey, saadharana rocket-ku maariduranga. Kadhai vandhu serudhu, aana late-a thaan start aagudhu.',
          },
          computer: {
            en: 'Some office networks let no UDP through. QUIC is built on UDP, so both of its hellos are lost there. No answer comes. This app tries one way after the other, so only now it goes back to TCP. The network lets that through. The film arrives, but it starts late.',
            ta: 'Sila office network UDP-a ulla vidaadhu. QUIC UDP mela odura vishayam, so adhoda rendu hello-vum anga miss aagudhu. Badhil varala. Indha app onnu mudinja apram thaan innonna try pannum, so ippo thaan TCP-ku maarudhu. Adha network ulla vidudhu. Film vandhu serudhu, aana late-a thaan start aagudhu.',
          },
        },
        gain: {
          shop: { en: 'Nothing is missing, and a lost plane stops only its own story.', ta: 'Edhuvum miss aagadhu. Oru rocket miss aana, adhoda kadhai mattum thaan nikkum.' },
          computer: { en: 'Nothing is missing, and a lost packet stops only its own stream. What you send is locked on the way too, so others cannot read what is inside.', ta: 'Edhuvum miss aagadhu. Oru packet miss aana, adhoda stream mattum thaan nikkum. Nee anuppuradhu vazhila lock panni pogum, so ulla enna iruku nu mathavanga padika mudiyadhu.' },
        },
        cost: {
          shop: { en: 'Not everyone lets the new planes through. So you must still know the old way.', ta: 'Pudhu rocket-a ellarum ulla vida maatanga. So pazhaya vazhiyum therinjirukanum.' },
          computer: { en: 'Some networks block it, so TCP must stay ready as a second way. Good browsers and apps try both at nearly the same time, so people hardly notice it. It is also newer, so not every tool knows it yet.', ta: 'Sila network idha block pannum, so TCP-um ready-a irukanum. Nalla browser-um app-um rendaiyum kitta thatta ore nerathula try pannum, so adhu perusa theriyadhu. Idhu pudhusu, so innum ella tool-kum idhu theriyadhu.' },
        },
        when: {
          shop: { en: 'Many things go to the same house at once, nothing may be missing, and the wind is strong.', ta: 'Ore veetuku neraya vishayam onna pogudhu, edhuvum miss aaga koodadhu, kaathum adhigam na.' },
          computer: { en: 'Many files go at once, nothing may be missing, and people use it on the move, where packets are often lost.', ta: 'Neraya file onna pogudhu, edhuvum miss aaga koodadhu, use pannuravanga veliya suthitte irukanga na. Anga packet adikadi miss aagum.' },
        },
        real: {
          shop: { en: 'Two queues at the ration shop, one for rice and one for oil. If the oil line stops, the rice line goes on.', ta: 'Ration kadai la rendu line, arisi-ku onnu, ennai-ku onnu. Ennai line ninnalum, arisi line pogum.' },
          computer: { en: 'A shopping website with many pictures, opened on the bus. If a part of one picture is lost, the others still appear. Many big websites use QUIC today.', ta: 'Bus la poitte neraya picture irukura shopping website open pannura. Oru picture-oda thundu miss aanalum, mathadhu ellam vandhudum. Ippo neraya periya website QUIC use pannudhu.' },
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
