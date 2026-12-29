// All words of the story. `en` is simple English, `ta` is Tanglish. A plain string is always English.
import { C, E, H, M, P, T } from './sim.js'

const words = (en, ta) => ({ en, ta })
export const usual = [T, M, T, P, T, M, T, T, M, P] // what most students want

export const steps = [
  {
    sim: { every: 1, wants: usual, show: 'waiting' },
    title: 'Every paper is far away',
    shop: words(
      'This copy shop is near a college. The exams are close, and every student wants a copy of a paper. But the originals are in the college office, far away. For each student a helper walks there and back, and the line gets long.',
      'College pakkathula oru copy kadai. Exam varudhu, so ella students-kum oru paper oda copy venum. Aana original ellam college office la, romba dhoorathula iruku. Ovvoru student-kaagavum oru helper anga nadandhu poitu varanga, line neelama aagudhu.'),
    computer: words(
      'The exams are close, and many users open the college app. All data is in the database. For each request the server asks the database again, and that takes long. So the requests wait in a long line.',
      'Exam varudhu, neraya users college app-a thorakuranga. Ella data-vum database la iruku. Ovvoru request-kum server marubadiyum database-a kekudhu, adhuku romba neram aagudhu. So request ellam neela line la wait pannudhu.'),
  },
  {
    sim: { every: 1, tray: 3, wants: usual, show: 'walks' },
    title: 'Keep a copy at hand',
    shop: words(
      'Most students want the same few papers. So the helper now makes one more copy and puts it on a tray in the shop. The next student who wants this paper gets it from the tray. After the first few walks, nobody has to walk any more.',
      'Mukkalvaasi students-ku adhe sila paper thaan venum. So helper ippo innoru copy eduthu kadai la oru tray la vekuranga. Adhe paper kekura aduththa student-ku tray la irundhe kudukuranga. Mudhal konjam nadaikku apram, yaarum nadakka vendam.'),
    computer: words(
      'Most users want the same few things. So the server now keeps a copy of each answer in a place that is close and fast. The next request gets the copy, and the database has nothing to do. This place for copies is called a cache.',
      'Mukkalvaasi users-ku adhe sila vishayam thaan venum. So server ippo ovvoru badhiloda copy-aiyum pakkathulaye, vegamaana oru edathula vechukudhu. Aduththa request-ku andha copy pogudhu, database-ku velaiye illa. Copy vekura indha edathuku peru thaan cache.'),
  },
  {
    sim: { every: 1.4, tray: 3, wants: [T, M, T, H, T, M, T, C], show: 'walks' },
    title: 'On the tray, or not?',
    shop: words(
      'The tray has only three places, so not every paper can be there. When the paper is on the tray, the student has it in a moment. When it is not there, a helper must walk, and this student waits longer. More than half of the papers are found on the tray.',
      'Tray la moonu edam thaan iruku, so ella paper-um anga irukaadhu. Paper tray la irundha, student-ku udane kidaikum. Illana helper nadandhu poganum, andha student konjam neram wait pannanum. Paadhiku mela paper tray laye kidaikudhu.'),
    computer: words(
      'The cache is small, so not every answer can be there. When the copy is there, we call it a hit, and the answer is fast. When it is not there, we call it a miss, and the server must ask the database. More than half of the requests are hits.',
      'Cache chinnadhu, so ella badhilum anga irukaadhu. Copy anga irundha adhu hit, badhil vegama varum. Illana adhu miss, server database-a kekkanum. Paadhiku mela request ellam hit thaan.'),
  },
  {
    sim: { every: 1.6, tray: 3, wants: [T, M, T, E, T, M, T, H, T, M, T, P], show: 'walks' },
    title: 'The tray is full',
    shop: words(
      'A new copy comes, but the tray is full. So one copy must go. Which one? The one that nobody wanted for the longest time. The Timetable and Maths are wanted again and again, so they stay on the tray.',
      'Pudhu copy varudhu, aana tray full. So oru copy veliya poganum. Edhu? Romba nerama yaarum kekkaadha copy thaan. Timetable-um Maths-um thirumba thirumba kekuranga, so adhu rendum tray laye irukum.'),
    computer: words(
      'A new copy comes, but the cache is full. So one copy must go. The cache drops the one that was not used for the longest time. This rule is called LRU, least recently used. The Timetable and Maths are used again and again, so they stay.',
      'Pudhu copy varudhu, aana cache full. So oru copy veliya poganum. Romba nerama use aagaadha copy-a cache thooki podum. Indha rule-ku peru LRU, least recently used. Timetable-um Maths-um thirumba thirumba use aagudhu, so adhu rendum irukum.'),
  },
  {
    sim: { every: 1.2, tray: 3, wants: usual, changes: { paper: T, first: 8, every: 30 }, show: 'old' },
    title: 'The copy is old',
    shop: words(
      'The office changes the Timetable, and the number on it goes up. The new one is in the office, but nobody tells the shop. The old copy is still on the tray. So the students are served fast, but they go home with a wrong exam date.',
      'Office la Timetable-a maathitaanga, adhu mela irukura number yerudhu. Pudhusu office la iruku, aana kadai-ku yaarum sollala. Pazhaya copy innum tray laye iruku. So students-ku seekiram kidaikudhu, aana thappana exam date-oda veetuku poranga.'),
    computer: words(
      'The Timetable changes in the database, and its number goes up. But nobody tells the cache, and the old copy is still there. So the answers are fast, but they are wrong. An old copy like this is called stale.',
      'Database la Timetable maaridhu, adhoda number yerudhu. Aana cache-ku yaarum sollala, pazhaya copy innum anga iruku. So badhil vegama varudhu, aana thappa iruku. Indha maari pazhaya copy-ku peru stale.'),
  },
  {
    sim: { every: 1.4, tray: 3, ttl: 10, wants: usual, changes: { paper: T, first: 7, every: 12, fresh: 2 }, show: 'old' },
    title: 'Every copy has a clock',
    shop: words(
      'Now every copy on the tray has a small clock. When its time is over, the copy is thrown away. For the next student who wants it, a helper walks to get a new one. After a change, some students still get an old paper, but only for a short time.',
      'Ippo tray la irukura ovvoru copy-kum oru chinna clock. Neram mudinja, andha copy-a thooki poduvanga. Aduththa student adha ketta, helper nadandhu poi pudhusa kondu varuvanga. Paper maarina apram kooda sila students-ku pazhaya paper kidaikum, aana konja neram mattum thaan.'),
    computer: words(
      'Now every copy in the cache has a time limit. When its time is over, the copy is deleted. At the next request for it, the server asks the database again. This limit is called TTL, time to live. After a change, some answers are still old, but only for a short time.',
      'Ippo cache la irukura ovvoru copy-kum oru time limit. Neram mudinja, copy delete aagum. Aduththa thadava adhuku request vandha, server marubadiyum database-a kekum. Indha limit-ku peru TTL, time to live. Data maarina apram kooda sila badhil pazhasa irukum, aana konja neram mattum thaan.'),
  },
  {
    sim: { every: 1.3, tray: 3, call: true, wants: usual, changes: { paper: T, first: 8, every: 14 }, show: 'old' },
    title: 'The office calls',
    shop: words(
      'Now the office calls the shop at once when a paper changes. The shop throws this copy away. The next student waits for a walk, but gets the new paper. Nobody goes home with an old one.',
      'Ippo oru paper maarina, office udane kadai-ku phone pannuvanga. Kadai la andha copy-a thooki poduvanga. Aduththa student oru nadaikku wait pannanum, aana pudhu paper kidaikum. Yaarum pazhaya paper-oda pogala.'),
    computer: words(
      'Now the cache hears at once when the data changes, and deletes this copy. The next request must wait for the database, but its answer is new. Nobody gets an old answer. This is called invalidation. It is not easy, because no change may be forgotten.',
      'Ippo data maarina udane cache-ku theriyum, andha copy-a delete pannidum. Aduththa request database-kaaga wait pannanum, aana badhil pudhusa irukum. Yaarukum pazhaya badhil varala. Idhuku peru invalidation. Idhu easy illa, yen na oru maatratha kooda marakka koodaadhu.'),
  },
  {
    sim: { every: 0.8, tray: 3, yesterday: [[T, 1], [M, 1], [P, 1]], wants: [T, T, M, T, T, T, P, T], sign: true, show: 'walks' },
    title: 'You use this every day',
    shop: words(
      'It is the evening before the exam, and a crowd wants the same Timetable. The shop is as small as before. But almost every copy comes from the tray, so the line stays short.',
      'Naalaiku exam. Innaiku saayandhiram oru koottame adhe Timetable-a kekudhu. Kadai munna maari chinnadhu thaan. Aana kitta thatta ella copy-um tray la irundhu varudhu, so line chinnadhave iruku.'),
    computer: words(
      'It is the same on exam results day, or when all of India looks at one cricket score. Almost every answer comes from a cache. Your phone has a cache too. A photo that you have seen before opens at once.',
      'Exam results varra naal, illana India full-a ore cricket score paakura neram, idhe kadhai thaan. Kitta thatta ella badhilum cache la irundhu varum. Un phone layum oru cache iruku. Munnadi paatha photo udane open aagum.'),
  },
]

export const tryIt = {
  sim: { every: 1.3, tray: 0, places: 4, wants: [T, M, T, P, T, M, T, E, T, M, T, H], trying: true, show: 'old' },
  title: 'Now it is your turn',
  shop: words(
    'This time the copy shop is yours. It has no tray yet, and the line gets long. Give the tray some places. Then change the Timetable in the office, and see who gets an old one. Can you give everybody the right paper, and fast?',
    'Indha thadava copy kadai unnodadhu. Innum tray illa, line neelama aagudhu. Tray-ku konjam edam kudu. Apram office la Timetable-a maathi, yaaruku pazhasu kidaikudhu nu paaru. Ellarukum sariyaana paper-a, seekirama kuduka mudiyuma?'),
  computer: words(
    'This time the server is yours. It has no cache yet, and the requests wait long. Give the cache some places. Then change the Timetable in the database, and see who gets an old answer. Can you make every answer right, and fast?',
    'Indha thadava server unnodadhu. Innum cache illa, request ellam romba neram wait pannudhu. Cache-ku konjam edam kudu. Apram database la Timetable-a maathi, yaaruku pazhaya badhil varudhu nu paaru. Ella badhilum sariyavum vegamavum kuduka mudiyuma?'),
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  done: { shop: 'People served', computer: 'Answers' },
  time: 'Time to get it',
  found: { shop: 'Found on the tray', computer: 'Cache hits' },
  walks: { shop: 'Walks', computer: 'Database trips' },
  old: { shop: 'Old papers given', computer: 'Old answers' },
  lost: { shop: 'New papers lost', computer: 'Changes lost' },
  waiting: 'Waiting',
  size: { shop: 'Places on the tray', computer: 'Places in the cache' },
  ttl: { shop: 'How long may a copy stay?', computer: 'Time to live (TTL)' },
  keeps: [[6, '6 seconds'], [15, '15 seconds'], [0, 'No limit']],
  call: { shop: 'The office calls after a change', computer: 'Delete the copy after a change' },
  change: 'Change the Timetable',
  empty: { shop: 'Spill tea on the tray', computer: 'Restart the cache' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: words(...shop), computer: words(...computer) })
export const moods = {
  none: say(
    ['There is no tray, so a helper walks for every paper. Give the tray some places.', 'Tray illa, so ovvoru paper-kum oru helper nadakuranga. Tray-ku konjam edam kudu.'],
    ['There is no cache, so every request goes to the database. Give the cache some places.', 'Cache illa, so ovvoru request-um database ku pogudhu. Cache-ku konjam edam kudu.']),
  cold: say(
    ['Not many copies are on the tray yet. So the helpers must walk first, until the copies are there.', 'Tray la innum neraya copy illa. So copy ellam vara varaikum, helpers mudhalla nadakanum.'],
    ['Not many copies are in the cache yet. So the database gets the work first, until the copies are there.', 'Cache la innum neraya copy illa. So copy ellam vara varaikum, database-ku thaan velai.']),
  old: say(
    ['There is a newer Timetable in the office, but the tray has the old one. Nothing tells the shop. Give the copies a time limit, or let the office call.', 'Office la pudhu Timetable iruku, aana tray la pazhasu thaan iruku. Kadai-ku yaarum sollala. Copy-ku oru time limit kudu, illana office-a phone panna sollu.'],
    ['There is a newer Timetable in the database, but the cache has the old one. Nothing tells the cache. Set a time to live, or delete the copy after a change.', 'Database la pudhu Timetable iruku, aana cache la pazhasu thaan iruku. Cache-ku yaarum sollala. Oru time to live vei, illana maarina udane copy-a delete pannu.']),
  oldShort: say(
    ['The Timetable has changed, and the copy on the tray is old. When its time is over, the next student who asks gets the new one.', 'Timetable maaridhu, tray la irukura copy pazhasu. Adhoda neram mudinja, aduththu kekura student-ku pudhusu kidaikum.'],
    ['The Timetable has changed, and the copy in the cache is old. When its time is over, the next request gets the new one.', 'Timetable maaridhu, cache la irukura copy pazhasu. Adhoda neram mudinja, aduththa request-ku pudhusu kidaikum.']),
  line: say(
    ['Some people have waited long, because a walk to the office takes time. When more papers are found on the tray, the line gets short.', 'Office ku nadandhu poitu vara neram aagum, so sila per romba neram wait pannitaanga. Tray la neraya paper kidaicha, line korayum.'],
    ['Some requests have waited long, because the database takes time. When more answers are found in the cache, the line gets short.', 'Database-ku neram aagum, so sila request romba neram wait pannuchu. Cache la neraya badhil kidaicha, line korayum.']),
  calls: say(
    ['The Timetable has changed, and its old copy is thrown away. So a helper must walk again. Many changes mean many walks.', 'Timetable maaridhu, pazhaya copy-a thooki potaachu. So oru helper marubadiyum nadakanum. Neraya maatram na, neraya nadai.'],
    ['The Timetable has changed, and its old copy is deleted. So the database is asked again. Many changes mean many database trips.', 'Timetable maaridhu, pazhaya copy delete aachu. So marubadiyum database-a kekkanum. Neraya maatram na, neraya database trip.']),
  filled: say(
    ['The helpers had to walk a lot until now. But the tray is full of copies, so fewer walks are needed.', 'Ippo varaikum helpers romba nadandhaanga. Aana tray full-a copy iruku, so ini nadai korayum.'],
    ['The database had a lot to do until now. But the cache is full of copies, so fewer trips are needed.', 'Ippo varaikum database-ku romba velai. Aana cache full-a copy iruku, so ini trip korayum.']),
  soon: say(
    ['Most papers come from the tray now. But a walk still takes time, and everybody in that line waits.', 'Ippo mukkalvaasi paper tray la irundhu varudhu. Aana oru nadaikku innum neram aagum, andha line la ellarum wait pannanum.'],
    ['Most answers come from the cache now. But the database still takes time, and every request in that line waits.', 'Ippo mukkalvaasi badhil cache la irundhu varudhu. Aana database-ku innum neram aagum, andha line la ella request-um wait pannum.']),
  small: say(
    ['Many papers are not found on the tray, so the helpers walk a lot. Give the tray more places.', 'Neraya paper tray la kidaikala, so helpers romba nadakuranga. Tray-ku innum konjam edam kudu.'],
    ['Many answers are not found in the cache, so the database works a lot. Give the cache more places.', 'Neraya badhil cache la kidaikala, so database-ku romba velai. Cache-ku innum konjam edam kudu.']),
  short: say(
    ['The copies are thrown away too soon, so the helpers walk a lot. Let the copies stay longer.', 'Copy-a romba seekiram thooki poduranga, so helpers romba nadakuranga. Copy innum konja neram irukatum.'],
    ['The copies are deleted too soon, so the database works a lot. Give them a longer time to live.', 'Copy romba seekiram delete aagudhu, so database-ku romba velai. Time to live-a konjam jaasthi pannu.']),
  good: say(
    ['Most papers come from the tray, and nobody waits long. Now change the Timetable in the office.', 'Mukkalvaasi paper tray la irundhu varudhu, yaarum romba neram wait pannala. Ippo office la Timetable-a maathi paaru.'],
    ['Most answers come from the cache, and nobody waits long. Now change the Timetable in the database.', 'Mukkalvaasi badhil cache la irundhu varudhu, yaarum romba neram wait pannala. Ippo database la Timetable-a maathi paaru.'], true),
  ttl: say(
    ['Each copy goes away when its time is over. Change the Timetable, and count the old papers.', 'Neram mudinja ovvoru copy-um poidum. Timetable-a maathi, evlo pazhaya paper pogudhu nu ennu.'],
    ['Each copy is deleted when its time is over. Change the Timetable, and count the old answers.', 'Neram mudinja ovvoru copy-um delete aagum. Timetable-a maathi, evlo pazhaya badhil varudhu nu ennu.'], true),
  call: say(
    ['The office calls the shop after each change. Change the Timetable as often as you like: nobody gets an old one.', 'Ovvoru maatrathuku apram office kadai-ku phone pannuvanga. Timetable-a evlo thadava venaalum maathu: yaarukum pazhasu kidaikaadhu.'],
    ['The copy is deleted after each change. Change the Timetable as often as you like: nobody gets an old answer.', 'Ovvoru maatrathuku apram copy delete aagum. Timetable-a evlo thadava venaalum maathu: yaarukum pazhaya badhil varaadhu.'], true),
}

export const recap = {
  line: words(
    'A cache is a small, fast place for copies of things that are wanted often. It makes answers fast and saves work. But a copy can be old, so you must decide when it has to go.',
    'Adikkadi venum-aana vishayangaloda copy-a vekura chinna, vegamaana edam thaan cache. Badhil vegama varum, velaiyum korayum. Aana copy pazhasa aagalam, so adhu eppo poganum nu nee mudivu pannanum.'),
  points: [
    { head: 'Use it when', body: words(
      'The same things are read again and again, getting them is slow or costly, and they do not change all the time. Product pages, scores and exam dates are good examples.',
      'Adhe vishayatha thirumba thirumba padikkumbodhu, adha edukka romba neramo selavo aagumbodhu, adhu eppavum maaritte illaadhapo. Product page, score, exam date ellam nalla example.') },
    { head: 'You may not need it when', body: words(
      'The database is already fast enough, almost every request wants something else, or the answer must always be the newest, such as the money in a bank account.',
      'Database munnadiye podhumaana vegathula irundha, ovvoru request-um vera vera vishayam ketta, illana badhil eppavum pudhusa thaan irukanum na, udharanathuku bank account la irukura panam.') },
    { head: 'What you gain', tone: 'gain', body: words(
      'Answers come much faster, and the database has far less to do. So the same machines can help many more people.',
      'Badhil romba vegama varum, database-kum velai romba korayum. So adhe machine-gal innum neraya perku help pannum.') },
    { head: 'What it costs', tone: 'cost', body: words(
      'A copy can be old, and it takes care to delete it at the right time. The cache needs memory. And after a restart it is empty, so the database suddenly gets all the work.',
      'Copy pazhasa irukalam, adha sariyaana nerathula delete panna kavanam venum. Cache-ku memory venum. Restart-ku apram adhu kaali, so database-ku thidirnu ella velaiyum varum.') },
    { head: 'Tools people use', body: words(
      'Redis, Valkey and Memcached are well-known caches that many servers can share. NGINX and Varnish can keep copies of whole pages. Every web browser has its own cache too.',
      'Redis, Valkey, Memcached ellam famous-aana cache, neraya server onna use pannalam. NGINX, Varnish rendum full page oda copy-aiye vechukum. Ovvoru web browser-kum sondhama oru cache iruku.') },
  ],
}

export const quiz = [
  {
    q: 'A page of your app is slow the first time and fast the second time. Why?',
    options: ['The phone got faster', 'The second time it came from a cache', 'The database moved closer'],
    right: 1,
    why: words('The first time was a miss, like the first student in step 2. After that the copy was already there.', 'Mudhal thadava miss, step 2 la vandha mudhal student maari. Adhuku apram copy munnadiye anga irundhuchu.'),
  },
  {
    q: 'You change a price in the database, but the app still shows the old price. What is the most likely reason?',
    options: ['The cache still has the old copy', 'The database forgot the change', 'The internet is slow'],
    right: 0,
    why: words('It is like the old Timetable in step 5. Nobody told the cache that something changed.', 'Step 5 la vandha pazhaya Timetable maari thaan. Edho maaridhu nu cache-ku yaarum sollala.'),
  },
  {
    q: 'What does a TTL of 60 seconds mean?',
    options: ['The answer takes 60 seconds', 'The cache has room for 60 copies', 'After 60 seconds the copy is thrown away'],
    right: 2,
    why: words('It is the small clock on each copy in step 6. So a copy can be old for about a minute, but not longer.', 'Step 6 la ovvoru copy layum irundha chinna clock thaan idhu. So copy oru nimisham varaikum pazhasa irukalam, adhuku mela illa.'),
  },
  {
    q: 'An LRU cache is full and a new copy comes. Which copy goes?',
    options: ['The one that was not used for the longest time', 'The biggest one', 'The newest one'],
    right: 0,
    why: words('Step 4 shows it. Only the last use counts. A copy that was used often can go too, if nobody has asked for it for a long time.', 'Step 4 la paathome. Kadaisiya eppo use aachu nu mattum thaan kanakku. Munnadi adikkadi use aana copy kooda, romba nerama yaarum kekkala na poidum.'),
  },
]
