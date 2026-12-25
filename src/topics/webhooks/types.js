// The four common kinds of webhook, each taught with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
const both = (shop, computer) => ({ shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
const one = { shops: [{}] }

export const typesIntro = {
  title: 'Four kinds of webhook',
  text: {
    en: 'Every webhook knocks at your door. But some bring the whole news, and some only say that there is news. Some come for each small thing, and some collect first. And some need an answer from you before anything can go on. The best kind depends on how much news there is, and how exact it must be.',
    ta: 'Ella webhook-um un kadhava thattum. Aana sila webhook full news-um konduvarum, sila webhook “news iruku” nu mattum sollum. Sila webhook ovvoru chinna vishayathukum varum, sila webhook serthu vechu varum. Innum sila webhook, nee badhil sonna thaan adutha velai nadakum. Evlo news varudhu, evlo correct-a irukanum nu paathu select pannanum.',
  },
}

export const typeGroups = [
  {
    title: 'What does the note say?',
    types: [
      {
        id: 'full', name: 'The whole news', tech: 'Full event',
        good: {
          sim: { every: 4.1, work: 2.6, ...one },
          ...both(
            ['Lorries come one after the other today. Each note already says how many boxes came. The helper walks once for each note, and the shop never has to walk. The board stays right.', 'Inaiku lorry onnu mela onnu varudhu. Ethana box vandhudhu nu ovvoru note-laye iruku. Ovvoru note-kum helper oru thadava nadandha podhum, kadai-la irundhu yaarum poga vendam. Board correct-ave iruku.'],
            ['Payments come one after the other today. Each message already says how much was paid. One request for each payment is enough, and the app never has to ask back. The list stays right.', 'Inaiku payment onnu mela onnu varudhu. Evlo kaasu vandhudhu nu ovvoru message-laye iruku. Ovvoru payment-kum ore request podhum, app thirumba kekka vendam. List correct-ave iruku.']),
        },
        bad: {
          sim: { every: 5.5, changes: true, ...one },
          ...both(
            ['Today two boxes come each time, and soon one bad box is thrown away. But the note is already written, and it still says two. The shop believes the old note, so there are too many boxes on its board.', 'Inaiku ovvoru thadavaiyum rendu box varudhu, konja nerathula ketta box onna thooki poduranga. Aana note munnadiye ezhudhiyaachu, adhula innum rendu nu thaan iruku. Kadai andha pazhaya note-a nambudhu, so board la box adhigama iruku.'],
            ['Today people pay ₹200, and soon ₹100 goes back to them. But the message is already written, and it still says ₹200. The app believes the old message, so there is too much money in its list.', 'Inaiku ellarum ₹200 katturanga, konja nerathula ₹100 avangaluke thirumbi pogudhu. Aana message munnadiye ezhudhiyaachu, adhula innum ₹200 nu thaan iruku. App andha pazhaya message-a nambudhu, so list la kaasu adhigama iruku.']),
        },
        gain: both(
          ['One walk brings everything. The shop can start to work, even if the office is closed by then.', 'Ore nadai la ellame vandhudum. Adhukulla office moodinaalum, kadai velaiya aarambikalam.'],
          ['One request brings everything. The app can start to work, even if the payment server is down by then.', 'Ore request la ellame vandhudum. Adhukulla payment server down aanaalum, app velaiya aarambikalam.']),
        cost: both(
          ['The note can be old when you read it. And everybody who sees the note can read it all.', 'Nee padikum bodhu note pazhasa irukalam. Note-a paakura ellarum full-a padichudalam.'],
          ['The message can be old when you read it. It is bigger, and private things travel in it.', 'Nee padikum bodhu message pazhasa irukalam. Adhu perusu, private vishayamum adhulaye pogudhu.']),
        when: both(
          ['The news does not change after it is written, or there is a lot of it.', 'Ezhudhuna apram news maaradhu na, illana neraya news varum na.'],
          ['The event does not change after it is sent, or there are a lot of events.', 'Anuppuna apram event maaradhu na, illana neraya event varum na.']),
        real: both(
          ['A wedding card. The day, the time and the hall are all on it.', 'Kalyana pathirikai. Naal, neram, mandapam ellame adhulaye iruku.'],
          ['A message to a chat group when somebody adds new code. It says who, what and where.', 'Yaaravadhu pudhu code potta, chat group-ku vara message. Yaaru, enna, enga nu ellame adhula irukum.']),
      },
      {
        id: 'thin', name: 'Only a knock', tech: 'Thin event',
        good: {
          sim: { every: 7.5, changes: true, thin: true, ...one },
          ...both(
            ['Again two boxes come, and one bad box is thrown away. But this note says only, “There is news.” So somebody from the shop walks to the office and asks. The office tells what is true now, and the board is right.', 'Marubadiyum rendu box varudhu, ketta box onna thooki poduranga. Aana indha note “News iruku” nu mattum solludhu. So kadai-la irundhu oruthar office-ku poi kekkuranga. Ippo enna unmaiyo adha office solludhu, board correct.'],
            ['Again people pay ₹200, and ₹100 goes back. But this message says only, “There is news,” with a number. So the app asks the payment server for it. The answer is what is true now, and the list is right.', 'Marubadiyum ₹200 katturanga, ₹100 thirumbi pogudhu. Aana indha message “News iruku” nu mattum solludhu, kooda oru number. So app payment server kitta adha kekkudhu. Ippo enna unmaiyo adhu badhil-a varudhu, list correct.']),
        },
        bad: {
          sim: { every: 4.1, work: 2.6, thin: true, ...one },
          ...both(
            ['Many lorries today. For each note, somebody from the shop must also walk to the office. Walking and writing take so long that the next note is already here. So the notes on the nail grow and grow.', 'Inaiku neraya lorry. Ovvoru note-kum kadai-la irundhum oruthar office-ku nadakanum. Nadandhu, ezhudhi mudikuradhukulla adutha note vandhududhu. So aani la note yeritte pogudhu.'],
            ['Many payments today. For each message, the app must also ask the payment server. Asking and writing take so long that the next message is already here. So the queue grows and grows.', 'Inaiku neraya payment. Ovvoru message-kum app payment server kittayum kekkanum. Kettu, ezhudhi mudikuradhukulla adutha message vandhududhu. So queue yeritte pogudhu.']),
        },
        gain: both(
          ['The shop always hears what is true now. Nobody on the street can read anything important.', 'Ippo enna unmaiyo adhu thaan eppovum kadai-ku theriyum. Theru-la yaarum mukkiyamana edhaiyum padika mudiyadhu.'],
          ['The app always gets what is true now. The message is small, and nothing private is in it.', 'Ippo enna unmaiyo adhu thaan eppovum app-ku varum. Message chinnadhu, private-a edhuvum adhula illa.']),
        cost: both(
          ['One more walk for each note. And if the office is closed, the shop knows nothing.', 'Ovvoru note-kum innoru nadai. Office moodirundha, kadai-ku edhuvum theriyadhu.'],
          ['One more request for each message. And if the payment server is down, the app must wait.', 'Ovvoru message-kum innoru request. Payment server down aana, app wait pannanum.']),
        when: both(
          ['The news can still change, or it is private.', 'News innum maaralam na, illana adhu private na.'],
          ['The data can still change, or it is private.', 'Data innum maaralam na, illana adhu private na.']),
        real: both(
          ['The post office leaves a slip: “A letter is here for you.” You go and get it.', 'Post office oru slip vechutu pogum: “Unga letter inga iruku.” Nee poi vaanganum.'],
          ['A bank message that says, “You have a new statement. Open the app to read it.”', '“Pudhu statement vandhuruku, app-a open panni paarunga” nu bank anuppura message.']),
      },
    ],
  },
  {
    title: 'How does it come?',
    types: [
      {
        id: 'batch', name: 'Many in one trip', tech: 'Batched events',
        good: {
          sim: { every: 0.7, batch: 5, work: 1.4, ...one },
          ...both(
            ['Small boxes come without a break today. The helper does not run for each one. The office collects the notes, and the helper brings all of them together. A few walks are enough for a lot of news.', 'Inaiku chinna chinna box gap-e illama varudhu. Ovvonnukum helper odala. Office note-a serthu vekkudhu, helper ellathaiyum onna konduvaranga. Konja nadai laye neraya news vandhududhu.'],
            ['Small payments come without a break today. The payment server does not send a request for each one. It collects them, and sends all of them together. A few requests are enough for a lot of news.', 'Inaiku chinna chinna payment gap-e illama varudhu. Ovvonnukum payment server request anuppala. Serthu vechu, ellathaiyum onna anuppudhu. Konja request laye neraya news vandhududhu.']),
        },
        bad: {
          sim: { every: 7, batch: 12, ...one },
          ...both(
            ['Today only a few lorries come. But the helper still goes only at fixed times. So the boxes stand in the sun, and their notes lie in the office for a long time.', 'Inaiku konja lorry thaan varudhu. Aanalum helper kurippitta nerathula mattum thaan poranga. So box veyil la nikkudhu, note romba neram office-laye kedakudhu.'],
            ['Today only a few payments come. But the payment server still sends only at fixed times. So the news lies there for a long time, and the app does not know it.', 'Inaiku konja payment thaan varudhu. Aanalum payment server kurippitta nerathula mattum thaan anuppudhu. So news romba neram ange kedakudhu, app-ku theriyala.']),
        },
        gain: both(
          ['Far fewer walks and knocks. The shop can do many notes in one go.', 'Nadai-um kadhavu thatturadhum romba kammi. Kadai neraya note-a ore moochula mudikalam.'],
          ['Far fewer requests. The app can save many events in one go.', 'Request romba kammi. App neraya event-a ore moochula save pannalam.']),
        cost: both(
          ['News waits until the next walk. And if one walk fails, all its notes are late.', 'Adutha nadai varaikum news wait pannanum. Oru nadai fail aana, adhula irundha ella note-um late.'],
          ['News waits until the next request. If one request fails, all its events must come again.', 'Adutha request varaikum news wait pannanum. Oru request fail aana, adhula irundha ella event-um marubadi varanum.']),
        when: both(
          ['There is a lot of small news, and a few minutes do not matter.', 'Chinna chinna news neraya, konja nimisham late aana paravala na.'],
          ['There are a lot of small events, and a few minutes do not matter.', 'Chinna chinna event neraya, konja nimisham late aana paravala na.']),
        real: both(
          ['The school diary. The teacher writes all notes of the day in it, and it goes home once.', 'School diary. Teacher andha naal note ellathaiyum adhula ezhudhuvanga, oru thadava veetuku pogum.'],
          ['A mail service that tells your server which of 10,000 festival mails were opened.', '10,000 festival mail la edhellam open pannanga nu un server-ku sollura mail service.']),
      },
      {
        id: 'ask', name: 'Wait for your answer', tech: 'Blocking webhook',
        good: {
          sim: { every: 6, ask: true, think: [0.5], ...one },
          ...both(
            ['Today the helper asks a question: “A lorry has one box. Do you want it?” The lorry waits at the gate for the answer. The shop says yes or no at once, so no lorry waits long.', 'Inaiku helper oru kelvi kekkuranga: “Lorry la oru box iruku. Venuma?” Badhil vara varaikum lorry gate-laye nikkum. Kadai udane venum illa vendam nu solludhu, so endha lorry-um romba neram nikkala.'],
            ['Today the payment server asks a question: “Somebody wants to pay ₹100. Is that fine?” The payment waits for the answer. The app says yes or no at once, so no payment waits long.', 'Inaiku payment server oru kelvi kekkudhu: “Oruthar ₹100 katta poranga. OK va?” Badhil vara varaikum payment appadiye nikkum. App udane yes illa no solludhu, so endha payment-um romba neram nikkala.']),
        },
        bad: {
          sim: { every: 8.5, ask: true, think: [6, 0.6], ...one },
          ...both(
            ['Today the shop often thinks too long. The helper cannot stay, and goes back without an answer. Then the lorry drives away, and the shop gets nothing. A late “yes” helps nobody.', 'Inaiku kadai adikkadi romba neram yosikudhu. Helper nikka mudiyama, badhil illama thirumbi poranga. Apram lorry kelambi poidum, kadai-ku onnum kidaikadhu. Late-a “venum” nu sonna yaarukum use illa.'],
            ['Today the app often thinks too long. The payment server cannot wait, and goes on without an answer. Then the payment fails, and the app gets nothing. A late “yes” helps nobody.', 'Inaiku app adikkadi romba neram yosikudhu. Payment server-ala wait panna mudiyala, badhil illama adutha velaiya paakudhu. So payment fail, app-ku onnum kidaikadhu. Late-a “yes” sonna yaarukum use illa.']),
        },
        gain: both(
          ['The shop decides, before anything happens.', 'Edhuvum nadakuradhuku munnadiye, kadai thaan mudivu pannum.'],
          ['The app decides, before anything happens. Your own rules work inside another system.', 'Edhuvum nadakuradhuku munnadiye, app thaan mudivu pannum. Un rules innoru system kulla velai seiyum.']),
        cost: both(
          ['Everything waits for the shop. If the shop is slow or closed, the work at the gate stops.', 'Ellame kadai-kaaga wait pannum. Kadai slow-a irundha illa moodirundha, gate la velai ninnudum.'],
          ['Everything waits for the app. If the app is slow or down, the other system stops or goes on without it.', 'Ellame app-kaaga wait pannum. App slow-a irundha illa down aana, andha system ninnudum, illana app-a vittutu poidum.']),
        when: both(
          ['The answer changes what happens next, and the shop can give it at once.', 'Badhil-a poruthu thaan adutha velai na, adha kadai udane solla mudiyum na.'],
          ['The answer changes what happens next, and the app can give it in a moment.', 'Badhil-a poruthu thaan adutha velai na, adha app oru nodila solla mudiyum na.']),
        real: both(
          ['The watchman calls your flat: “A guest is here. Can I send them up?” The guest waits at the gate.', 'Watchman un flat-ku call pannuvaru: “Guest vandhurukanga. Mela anuppava?” Guest gate-laye wait pannuvanga.'],
          ['You call a helpline. The phone system asks the company’s server what to say to you, and you wait.', 'Nee oru helpline-ku call pannura. Un kitta enna sollanum nu phone system andha company server kitta kekkum, nee wait pannuva.']),
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
