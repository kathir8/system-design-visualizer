// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.
export const steps = [
  {
    sim: { shops: 1, read: 1.5, patience: 8 },
    title: 'One book, one long line',
    shop: {
      en: 'Rani’s shop helps families find a house. One book says which houses are free, and who lives in the others. Now the whole town needs a house, and everybody must ask here. The line grows, and some give up and leave.',
      ta: 'Rani kadai la, kudumbangaluku vaadagai veedu kandupudichu kudupanga. Endha veedu kaaliya iruku, matha veetla yaar irukanga nu ore oru book la iruku. Ippo oore veedu theduthu, ellarum inga thaan vandhu kekanum. Line perusa aagudhu, sila per kelambidranga.',
    },
    computer: {
      en: 'An app helps families find a house. One database knows which houses are free. Now too many people ask at the same time, and one database cannot answer them all quickly. The line grows, and some requests fail.',
      ta: 'Oru app, vaadagai veedu theda udhavudhu. Endha veedu kaaliya iruku nu ore oru database-ku thaan theriyum. Ippo romba per ore nerathula kekuranga, oru database-ala ellarukum seekirama badhil solla mudiyala. Line perusa aagudhu, sila request fail aagudhu.',
    },
  },
  {
    sim: { shops: 1, read: 0.7, events: [{ at: 8, every: 999, do: 'ruin', shop: 0 }] },
    title: 'The book gets wet',
    shop: {
      en: 'One day the rain comes through the roof, and the book is ruined. Nobody remembers which houses are free. There is no second book. Now everybody goes home with nothing.',
      ta: 'Oru naal koora vazhiya mazhai thanni vandhu, book naasama poiduchu. Endha veedu kaaliya irundhuchu nu yaarukum nyabagam illa. Vera book-um illa. Ippo ellarum verum kaiyoda thaan veetuku poranga.',
    },
    computer: {
      en: 'One day the disk breaks, and all the data is gone. Nobody can say which houses are free. There is no second copy. Now every request fails.',
      ta: 'Oru naal disk odanju, data ellam poiduchu. Endha veedu kaaliya iruku nu yaaralaiyum solla mudiyala. Innoru copy-um illa. Ippo vara ella request-um fail aagudhu.',
    },
  },
  {
    sim: { read: 1.4, events: [{ at: 8, every: 30, do: 'ruin', shop: 2 }, { at: 13, every: 30, do: 'copy', shop: 2 }] },
    title: 'The same book in three shops',
    shop: {
      en: 'Rani asks at every house and writes the book again. This time she opens three shops. Each shop has a full copy of the book. The people spread out, so the lines stay short. When the rain ruins one book, the other two still have every line. Soon that shop gets a new copy.',
      ta: 'Rani ovvoru veetlaiyum kettu, book-a marubadi ezhudhuranga. Indha thadava moonu kadai thorakuranga. Ovvoru kadai laiyum mulu book oda copy iruku. Makkal pirinju poradhala, line chinnadhave iruku. Mazhai la oru book naasama ponaalum, matha rendulaiyum ella line-um appadiye iruku. Seekirame andha kadaikum pudhu copy vandhudum.',
    },
    computer: {
      en: 'All the data must be typed in again. This time three databases have it. This is called replication, and each copy is called a replica. The questions are shared, so the lines stay short. When one database loses its data, the other two still have everything. Soon it gets a new copy.',
      ta: 'Data ellathaiyum marubadi type panna vendi irundhuchu. Indha thadava moonu database laiyum adhu iruku. Idhuku peru replication, ovvoru copy-kum peru replica. Kelvigal pirinju poradhala, line chinnadhave iruku. Oru database data-va tholaichaalum, matha rendulaiyum ellame iruku. Seekirame adhukum pudhu copy vandhudum.',
    },
  },
  {
    sim: { read: 0.8, write: 0.2, badge: true },
    title: 'Only one shop writes',
    shop: {
      en: 'But the book keeps changing. If every shop wrote on its own, the three books would soon be different. So all changes go to one shop, the main shop. It writes them first. Then helpers on cycles take each change to the other two shops.',
      ta: 'Aana book maarikitte irukum. Ovvoru kadaiyum thaniya ezhudhuna, moonu book-um seekirame vera vera aagidum. So ella maatramum ore kadaiku, main kadaiku pogudhu. Mudhalla anga ezhudhuvanga. Apram cycle la helper ovvoru maatrathaiyum matha rendu kadaikum eduthutu povanga.',
    },
    computer: {
      en: 'But the data keeps changing. If every database took its own changes, the copies would soon be different. So all changes go to one database, called the primary. It saves them first. Then it sends each change to the other two, the replicas.',
      ta: 'Aana data maarikitte irukum. Ovvoru database-um thaniya change eduthukitta, copy ellam seekirame vera vera aagidum. So ella change-um ore database-ku pogudhu, adhuku peru primary. Mudhalla adhu save pannum. Apram ovvoru change-aiyum matha rendukum, adhavadhu replica-ku, anuppum.',
    },
  },
  {
    sim: { read: 0.8, write: 0.12, far: 6, askLate: 2, badge: true, readAt: [2, 1, 2, 0] },
    title: 'An old answer',
    shop: {
      en: 'Shop 3 is far away, and the helper needs time to get there. The main shop has a new line, but the book in Shop 3 still has the old one. Whoever asks about it there now gets an old answer. A little later that book is right again.',
      ta: 'Shop 3 romba dhooram, helper anga poga neram aagum. Main kadai la pudhu line iruku, aana Shop 3 book la innum pazhaya line thaan iruku. Ippo anga adha pathi yaar kettaalum pazhaya badhil thaan kidaikum. Konja nerathula andha book-um correct aagidum.',
    },
    computer: {
      en: 'Database 3 is far away, and each change needs time to get there. The primary has the new row, but this replica still has the old one. Whoever asks for it here now gets an old answer. This delay is called replication lag.',
      ta: 'Database 3 romba dhooram, ovvoru change-um anga poga neram aagum. Primary la pudhu row iruku, aana indha replica la innum pazhaya row thaan iruku. Ippo inga adha kettaa pazhaya badhil thaan varum. Indha thaamadhathuku peru replication lag.',
    },
  },
  {
    sim: { read: 0.6, write: 0.12, far: 6, own: true, badge: true, readAt: [1, 2] },
    title: 'Ask where it is new',
    shop: {
      en: 'Somebody has just taken a house, and wants to see their name in the book. In Shop 3 it may not be there yet. So they look in the main shop, where every change is written first. All the others still ask in Shop 2 and Shop 3.',
      ta: 'Oruthar ippo thaan oru veedu eduthaanga, book la avanga per-a paaka aasaipaduranga. Shop 3 la adhu innum vandhirukadhu. So main kadai laiye paakuranga, anga thaan ella maatramum mudhalla ezhudhuvanga. Mathavanga ellam eppavum pola Shop 2, Shop 3 la kekuranga.',
    },
    computer: {
      en: 'Somebody has just saved a change, and wants to see it. Replica 3 may not have it yet. So the app sends this one question to the primary. All the other questions still go to the replicas. This is called reading your own writes.',
      ta: 'Oruthar ippo thaan oru change save pannanga, adha paaka aasaipaduranga. Replica 3 la adhu innum vandhirukadhu. So app indha oru kelviya mattum primary-ku anuppum. Matha kelvigal ellam replica-ku thaan pogum. Idhuku peru reading your own writes.',
    },
  },
  {
    sim: { read: 0.9, write: 0.25, badge: true, events: [{ at: 8, every: 32, do: 'close', shop: 'main', calm: true }, { at: 22, every: 32, do: 'open' }] },
    title: 'The main shop closes',
    shop: {
      en: 'The main shop closes without warning. The others have the book too, so they still answer. But for a short time nobody can change anything. Then a shop with the newest book becomes the main shop. When the closed shop opens again, it gets a new copy.',
      ta: 'Main kadai thideer nu moodiduchu. Matha kadai laiyum book irukuradhala, anga badhil kidaikudhu. Aana konja neram yaaralaiyum edhaiyum maatha mudiyadhu. Apram pudhusa irukura book vechiruka oru kadai main kadai aagidum. Moodina kadai marubadi thorakum bodhu, adhuku pudhu copy kidaikum.',
    },
    computer: {
      en: 'The primary stops without warning. The replicas have the data too, so they still answer. But for a short time nobody can save anything. Then a replica with the newest data becomes the primary. This is called failover. The old one comes back as a replica.',
      ta: 'Primary thideer nu ninnuduchu. Replica laiyum data irukuradhala, adhu badhil sollum. Aana konja neram yaaralaiyum edhaiyum save panna mudiyadhu. Apram pudhusa data vechiruka oru replica primary aagidum. Idhuku peru failover. Pazhaya primary oru replica-va thirumba varum.',
    },
  },
  {
    sim: { read: 0.8, badge: true, photo: true, events: [{ at: 7, every: 32, do: 'wipe', shop: 0 }, { at: 19, every: 32, do: 'photo', shop: 0 }] },
    title: 'A mistake is copied too',
    shop: {
      en: 'By mistake, Rani crosses out the whole book. The helpers do not ask why. They take this to the other shops too, and soon everybody goes home with nothing. So three books do not help against a mistake. But Rani has a photo of last night’s book, and writes it again.',
      ta: 'Rani thappa mulu book-aiyum adichidranga. Yen nu helper kekala. Idhaiyum matha kadaiku eduthutu poidranga, seekirame ellarum verum kaiyoda veetuku poranga. So thappu nadandha moonu book irundhum use illa. Aana nethu raathiri book-a Rani photo eduthu vechirukanga, adha paathu marubadi ezhudhuranga.',
    },
    computer: {
      en: 'By mistake, somebody deletes all the rows. Replication copies this too, and soon every request fails. So replicas do not help against a mistake. What helps is a backup. That is a copy from an earlier time, such as last night. It brings the rows back.',
      ta: 'Yaaro thappa ella row-aiyum delete pannitanga. Replication adhaiyum copy pannidum, seekirame ella request-um fail aagudhu. So thappu nadandha replica udhavadhu. Backup thaan udhavum. Adhu munnadi eduthu vecha copy, udharanathuku nethu raathiri eduthadhu. Row ellam adhula irundhu thirumba varum.',
    },
  },
  {
    sim: { read: 2.8, write: 0.15, serve: 0.4, patience: 14, badge: true, events: [{ at: 9, every: 44, do: 'close', shop: 2, calm: true }, { at: 18, every: 22, do: 'open' }, { at: 31, every: 44, do: 'close', shop: 'main', calm: true }] },
    title: 'You use this every day',
    shop: {
      en: 'It is June. School opens soon, and many families move. The whole town asks in the three shops, and the changes go to the main shop. Now and then one shop closes, and its people walk to another. Everybody gets an answer, and no change is lost.',
      ta: 'June maasam. School thorakka pogudhu, neraya kudumbam veedu maaruranga. Oore moonu kadai laiyum kekudhu, maatram ellam main kadaiku pogudhu. Appappo oru kadai moodum, anga irundhavanga vera kadaiku nadandhu povanga. Ellarukum badhil kidaikudhu, endha maatramum tholaiyala.',
    },
    computer: {
      en: 'School opens soon, and the house app has a very busy day. Three databases share the questions, and the changes go to the primary. Now and then one of them stops, and the others go on. The page with your exam results can work in the same way.',
      ta: 'School thorakka pogudhu, veedu app-ku romba busy-ana naal. Moonu database-um kelvigala pirichukudhu, change ellam primary-ku pogudhu. Appappo onnu ninnudum, mathadhu thodarndhu odum. Un exam result varra page kooda ippadi vela seiyalam.',
    },
  },
]

export const tryIt = {
  sim: { trying: true, read: 0.8, write: 0.2, far: 3.6, pack: 1.8, badge: true, patience: 14 },
  title: 'Now it is your turn',
  shop: {
    en: 'Now the three shops are yours. Press a shop to close it or to open it again. Close the main shop just after somebody hears “Done”. Is the change still there? Then choose when the main shop may say “Done”, and try again.',
    ta: 'Ippo moonu kadaiyum unnudhu. Oru kadaiya amukkuna adhu moodum, marubadi amukkuna thorakum. Yaaravadhu “Done” nu ketta udane main kadaiya moodu. Andha maatram innum iruka nu paaru. Apram main kadai eppo “Done” sollalam nu maathi, marubadi try pannu.',
  },
  computer: {
    en: 'Now the three databases are yours. Press one to stop it or to start it again. Stop the primary just after somebody gets “Done”. Is the change still there? Then choose when the primary may say “Done”, and try again.',
    ta: 'Ippo moonu database-um unnudhu. Onna amukkuna adhu nikkum, marubadi amukkuna start aagum. Yaarukaavadhu “Done” vandha udane primary-a nippaatu. Andha change innum iruka nu paaru. Apram primary eppo “Done” sollalam nu maathi, marubadi try pannu.',
  },
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  done: { shop: 'Got an answer', computer: 'Answered' },
  lost: { shop: 'Got nothing', computer: 'Failed' },
  old: 'Old answers',
  gone: 'Lost changes',
  saved: 'Changes done',
  waiting: 'Waiting',
  read: { shop: 'People who ask', computer: 'Questions' },
  write: { shop: 'People who change something', computer: 'Changes' },
  perSecond: 'each second',
  when: { shop: 'The main shop says “Done”', computer: 'The primary says “Done”' },
  open: { shop: 'Open shops', computer: 'Running databases' },
  one: { shop: 'Shop', computer: 'Database' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  fine: say(
    ['The main shop says “Done” at once. That is quick. But what if it closes before the helpers leave?', 'Main kadai udane “Done” solludhu. Idhu fast. Aana helper kelambaradhuku munnadi adhu moodina enna aagum?'],
    ['The primary says “Done” at once. That is quick. But what if it stops before the change is sent?', 'Primary udane “Done” solludhu. Idhu fast. Aana change anuppuradhuku munnadi adhu ninna enna aagum?'], true),
  fineOne: say(
    ['“Done” comes only when one more shop has the change too. If the main shop closes now, that shop still knows it.', 'Innoru kadai laiyum maatram ezhudhina apram thaan “Done”. Ippo main kadai moodinaalum, andha kadaiku adhu theriyum.'],
    ['“Done” comes only when one replica has the change too. If the primary stops now, that replica still knows it.', 'Oru replica laiyum change save aana apram thaan “Done”. Ippo primary ninnaalum, andha replica-ku adhu theriyum.'], true),
  fineAll: say(
    ['“Done” comes only when all three books have the change. That is very safe, but everybody waits for the far shop.', 'Moonu book laiyum maatram vandha apram thaan “Done”. Idhu romba safe, aana dhoorathu kadaikaaga ellarum wait pannanum.'],
    ['“Done” comes only when all three databases have the change. That is very safe, but everybody waits for the far one.', 'Moonu database laiyum change vandha apram thaan “Done”. Idhu romba safe, aana dhoorathula irukuradhukaaga ellarum wait pannanum.'], true),
  alone: say(
    ['Only one shop is open. It works, but now there is only one book. Open another shop.', 'Ore oru kadai thaan thorandhiruku. Vela nadakudhu, aana ippo oru book thaan iruku. Innoru kadaiya thora.'],
    ['Only one database is running. It works, but now there is only one copy. Start another one.', 'Ore oru database thaan odudhu. Vela nadakudhu, aana ippo oru copy thaan iruku. Innonna start pannu.']),
  closed: say(
    ['All shops are closed. Nobody can ask and nobody can change anything. Open a shop.', 'Ella kadaiyum moodi iruku. Yaaralaiyum kekavum mudiyadhu, maathavum mudiyadhu. Oru kadaiya thora.'],
    ['All databases have stopped. Nobody can read and nobody can save. Start one.', 'Ella database-um ninnuduchu. Yaaralaiyum padikavum mudiyadhu, save pannavum mudiyadhu. Onna start pannu.']),
  noMain: say(
    ['The main shop is closed. People can still ask, but nobody can change anything. Soon another shop becomes the main shop.', 'Main kadai moodi iruku. Kelvi kekalam, aana edhaiyum maatha mudiyadhu. Seekirame vera kadai main kadai aagum.'],
    ['The primary has stopped. People can still read, but nobody can save. Soon a replica becomes the primary.', 'Primary ninnuduchu. Padikalam, aana save panna mudiyadhu. Seekirame oru replica primary aagum.']),
  gone: say(
    ['A change is lost. The main shop said “Done” and closed before the other books had it. Let “Done” wait for one copy.', 'Oru maatram tholanjuduchu. Main kadai “Done” solliduchu, aana matha book-ku adhu poradhuku munnadi moodiduchu. “Done” oru copy-kaaga wait pannatum.'],
    ['A change is lost. The primary said “Done” and stopped before the replicas had it. Let “Done” wait for one copy.', 'Oru change tholanjuduchu. Primary “Done” solliduchu, aana replica-ku adhu poradhuku munnadi ninnuduchu. “Done” oru copy-kaaga wait pannatum.']),
  goneSafe: say(
    ['A change is lost. All the shops that knew it are closed. Open them sooner next time, or do not close all of them.', 'Oru maatram tholanjuduchu. Adhu therinja ella kadaiyum moodi iruku. Adutha thadava seekiram thora, illana ellathaiyum moodadha.'],
    ['A change is lost. All the databases that knew it have stopped. Start them sooner next time, or do not stop all of them.', 'Oru change tholanjuduchu. Adhu therinja ella database-um ninnuduchu. Adutha thadava seekiram start pannu, illana ellathaiyum nippaatadha.']),
  stuck: say(
    ['The main shop waits for a shop that is closed, so nobody hears “Done”. Open it, or let “Done” wait for fewer copies.', 'Main kadai moodina kadaikaaga wait pannudhu, so yaarukum “Done” kidaikala. Adha thora, illana kammi copy-kaaga wait panna vei.'],
    ['The primary waits for a database that has stopped, so nobody gets “Done”. Start it, or let “Done” wait for fewer copies.', 'Primary ninnu pona database-kaaga wait pannudhu, so yaarukum “Done” varala. Adha start pannu, illana kammi copy-kaaga wait panna vei.']),
  copying: say(
    ['A shop has just opened. First it gets a new copy of the book, and then it helps again.', 'Oru kadai ippo thaan thorandhiruku. Mudhalla adhuku pudhu copy varum, apram marubadi udhavum.'],
    ['A database has just started. First it gets a new copy of the data, and then it helps again.', 'Oru database ippo thaan start aayiruku. Mudhalla adhuku pudhu copy varum, apram marubadi udhavum.']),
  crowdAll: say(
    ['All shops are open, and still the line is too long. Some give up. Let fewer people come.', 'Ella kadaiyum thorandhum line romba perusa iruku. Sila per kelambidranga. Kammi per vara vei.'],
    ['All databases are running, and still too many are waiting. Some requests fail. Send fewer requests.', 'Ella database-um odiyum romba request wait pannudhu. Sila request fail aagudhu. Kammiya anuppu.']),
  crowd: say(
    ['The line is too long, and some give up. Open more shops, or let fewer people come.', 'Line romba perusa iruku, sila per kelambidranga. Innum kadai thora, illana kammi per vara vei.'],
    ['Too many are waiting, and some requests fail. Start more databases, or send fewer requests.', 'Romba request wait pannudhu, sila request fail aagudhu. Innum database start pannu, illana kammiya anuppu.']),
  old: say(
    ['Somebody got an old answer. The change was not in that book yet. If “Done” waits for all copies, this does not happen.', 'Oruthar-ku pazhaya badhil kidaichuduchu. Andha book-ku maatram innum varala. “Done” ella copy-kaagavum wait panna, idhu nadakadhu.'],
    ['Somebody got an old answer. That replica did not have the change yet. If “Done” waits for all copies, this does not happen.', 'Oruthar-ku pazhaya badhil vandhuduchu. Andha replica-ku change innum varala. “Done” ella copy-kaagavum wait panna, idhu nadakadhu.']),
}

export const recap = {
  line: {
    en: 'Replication keeps the same data in more than one place. More people can ask at the same time, and one broken machine is not the end. But a copy can be a little late.',
    ta: 'Replication na ore data-va onnuku mela pattha edathula vechukuradhu. Neraya per ore nerathula kekalam, oru machine odanjaalum ellam mudinjudadhu. Aana oru copy konjam late-a irukalam.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'Many people read and only a few change something, the data must not be lost with one machine, or your users live far away from each other.',
        ta: 'Neraya per padichu, konjam per mattum maathum bodhu. Oru machine poradhala data poga koodadhu na. Illana un users romba dhoora dhoorama irundha.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'The app is small, a short stop does no harm, and a backup each night is enough. And if the changes are too many, copies do not help. Then you split the data. This is called sharding.',
        ta: 'App chinnadhu, konja neram ninnaalum paravala, dhinam raathiri backup podhum na. Maatram romba adhigama irundha copy udhavadhu. Appo data-vaiye pirikanum, adhuku peru sharding.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'More questions get an answer, and an answer can come from near you. When one machine stops, another takes over.',
        ta: 'Neraya kelviku badhil kidaikum, pakkathula irundhe badhil varum. Oru machine ninna, innonnu poruppu eduthukum.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'More machines to pay for and to watch. Copies can be late, so somebody may see old data. If you wait for all copies, every change is slower. And you still need a backup.',
        ta: 'Neraya machine-ku kaasu, avlaiyum gavanikanum. Copy late aana, sila per pazhaya data-va paapanga. Ella copy-kum wait panna, ovvoru maatramum slow aagum. Backup-um kandippa venum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'PostgreSQL, MySQL, SQL Server, MongoDB and Redis can keep replicas. Cassandra has no main machine. With cloud databases, a replica is often only a setting.',
        ta: 'PostgreSQL, MySQL, SQL Server, MongoDB, Redis ellam replica vechukum. Cassandra la main machine-e kedaiyadhu. Cloud database la, replica perumbaalum oru setting thaan.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'You change your name in an app, and the next page still shows the old name. What is the likely reason?',
    options: ['The change was deleted', 'The page asked a replica that is a little late', 'The primary is always slow'],
    right: 1,
    why: { en: 'The change is in the primary, but not yet in that replica, as in step 5. For a short time the app can ask the primary, as in step 6.', ta: 'Change primary la iruku, aana andha replica-ku innum varala, step 5 maari. Konja neram app primary kitta kekalam, step 6 maari.' },
  },
  {
    q: 'You have three copies of the data. Why do you still need a backup?',
    options: ['A mistake is copied to all three', 'Copies forget the data after a day'],
    right: 0,
    why: { en: 'Replication copies every change, also a wrong one, as in step 8. Only an older copy still has what was deleted.', ta: 'Replication ella change-aiyum copy pannum, thappana change-aiyum thaan, step 8 maari. Delete aanadhu pazhaya copy la mattum thaan irukum.' },
  },
  {
    q: 'The primary cannot save all the changes in time. You add two more replicas. What happens?',
    options: ['Changes are three times as quick', 'The primary has less to save', 'It does not help, all changes still go to the primary'],
    right: 2,
    why: { en: 'Replicas help with questions, not with changes. Every change still goes through the one primary.', ta: 'Replica kelvigaluku thaan udhavum, change-ku illa. Ella change-um andha ore primary vazhiya thaan pogum.' },
  },
  {
    q: 'The primary says “Done” at once and stops one moment later. Can the change be lost?',
    options: ['Yes, if no replica had it yet', 'No, “Done” always means that it is safe'],
    right: 0,
    why: { en: 'Only the primary knew it. If “Done” waits for at least one replica, another machine has the change too.', ta: 'Primary-ku mattum thaan adhu therinjirundhuchu. “Done” oru replica-kaavadhu wait panna, innoru machine laiyum andha change irukum.' },
  },
]
