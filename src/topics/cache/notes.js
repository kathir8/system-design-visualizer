// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
const note = (line, en, ta) => ({ line, en, ta })
const variant = (id, name, file, notes) => ({ id, name, file, notes })

// The notes of a type say the same for both languages. Only the marked lines are different.
const about = {
  aside: [
    ['A copy is there, and its minute is not over. This is a hit, and the database is not asked.', 'Copy iruku, adhoda oru nimisham innum mudiyala. Idhu hit, database-a kekka vendam.'],
    ['A miss: this code asks the database, and then keeps a copy. If ten people miss at the same moment, the database is asked up to ten times.', 'Miss: indha code database-a kettutu, oru copy vechukudhu. Ore nerathula pathu perku miss aana, database pathu thadava varaikum kekkapadum.'],
    ['After a change the copy is deleted. The next one who asks gets the new text.', 'Maatrathuku apram copy delete aagudhu. Aduththu kekuravangaluku pudhu text kidaikum.'],
  ],
  read: [
    ['The cache remembers that a trip to the database has started. So ten people who ask at the same moment wait for this one trip.', 'Database ku oru trip start aana udane, cache adha nyabagam vechukudhu. So ore nerathula kekura pathu perum, andha ore trip-kaaga wait pannuvanga.'],
    ['The cache gets the way to the database only once, here. It does the rest by itself.', 'Database-a eppadi kekkanum nu cache-ku inga ore thadava solrom. Mathadha adhuve paathukum.'],
    ['After a change the cache forgets its copy.', 'Maatrathuku apram cache andha copy-a marandhudum.'],
  ],
  around: [
    ['A copy may stay for one minute. An old one can be shown for that long, but not longer.', 'Copy oru nimisham irukalam. Pazhasu avlo neram thaan theriyum, adhuku mela illa.'],
    ['Only something that somebody reads gets a place in the cache.', 'Yaaravadhu padikuradhu mattum thaan cache la edam pidikum.'],
    ['A new text goes only to the database. There is no line for the cache here.', 'Pudhu text database ku mattum thaan pogudhu. Inga cache-ku oru line kooda illa.'],
  ],
  through: [
    ['The first read brings a copy. It has no time limit, because each change also goes to the cache.', 'Mudhal thadava padikkumbodhu copy varudhu. Adhuku time limit illa, yen na ovvoru maatramum cache-kum pogudhu.'],
    ['First the database is changed. If this fails, the cache keeps the old text, which is still right.', 'Mudhalla database maarudhu. Idhu fail aana, cache la pazhaya text irukum, adhu innum sari thaan.'],
    ['Then the cache gets the same text. The next one who asks does not need the database.', 'Apram cache-kum adhe text pogudhu. Aduththu kekuravangaluku database vendam.'],
  ],
  behind: [
    ['The cache remembers which papers the database does not have yet. If the program stops now, these changes are lost.', 'Database la innum illaadha paper edhellam nu cache nyabagam vechukudhu. Program ippo ninna, indha maatram ellam poidum.'],
    ['The new text goes only to the cache, so saving is very fast.', 'Pudhu text cache ku mattum thaan pogudhu, so save romba vegama aagum.'],
    ['Only the newest text is written. Ten changes in five seconds are one trip to the database.', 'Pudhusa irukura text mattum thaan ezhudhapadum. Anju second la pathu maatram na, database ku ore trip.'],
  ],
  lru: [
    ['Only three copies fit. Real caches count the memory, not the copies.', 'Moonu copy ku mattum thaan edam. Nejamaana cache la copy illa, memory-a thaan ennuvanga.'],
    null,
    ['When there is one too many, the copy that was not used for the longest time goes.', 'Onnu adhigama aana, romba nerama use aagaadha copy veliya pogum.'],
  ],
  lfu: [
    ['Only three copies fit here.', 'Inga moonu copy ku mattum thaan edam.'],
    ['Each time a copy is used, its number goes up by one.', 'Copy use aagura ovvoru thadavaiyum, adhoda number onnu yerum.'],
    ['The copy with the smallest number goes. Here numbers never go down, so an old favourite can stay for ever.', 'Romba chinna number irukura copy veliya pogum. Inga number korayave koraiyaadhu, so pazhaya favourite eppavum irundhudalam.'],
  ],
}
const lruUse = {
  js: ['A Map keeps its order. Whoever is used goes to the end, so the oldest is always in front.', 'Map andha order-a vechukum. Use aanadhu kadaisi ku pogum, so pazhasu eppavum munnadi irukum.'],
  cs: ['Each use gives the copy the next number of a counter. So the smallest number was not used for the longest time.', 'Ovvoru thadava use aagumbodhum copy-ku aduththa number kidaikum. So chinna number na, adhu romba nerama use aagala.'],
}
const names = {
  aside: 'The helper gets it', read: 'The tray has a keeper', around: 'Only to the office', through: 'To both places', behind: 'Tray now, office later',
  lru: 'Not wanted for the longest time', lfu: 'Wanted the fewest times',
}
const backend = (end, lines) => Object.keys(names).map((id) => variant(id, names[id], `backend.${id}.${end}`,
  lines[id].map((line, i) => note(line, ...(about[id][lines.order?.[id]?.[i] ?? i] ?? lruUse[end === 'cs' ? 'cs' : 'js'])))))

export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Important part',
    about: {
      en: 'The fastest request is the one that is never sent. The page can keep an answer for a short time by itself. These samples stay the same for every type of cache behind the server.',
      ta: 'Anuppave anuppaadha request thaan romba vegam. Page-e badhila konja neram vechuka mudiyum. Server pinnaadi endha type cache irundhaalum, indha samples maaraadhu.',
    },
    samples: [
      {
        name: 'JavaScript', file: 'frontend.js', comment: '//',
        notes: [
          note('copy.until > Date.now()', 'There is a copy, and its time is not over. So nothing goes to the server.', 'Copy iruku, adhoda neram innum mudiyala. So server ku edhuvum pogaadhu.'),
          note('copies.set(name', 'Keep the answer, together with the moment when it is too old.', 'Badhilaiyum, adhu eppo pazhasa aagum nu andha nerathaiyum serthu vechuko.'),
          note('copies.delete(name)', 'We changed the paper, so our copy is old. Other people can still see an old one, but not longer than their copies stay.', 'Naama paper-a maathitom, so namma copy pazhasu. Mathavanga innum pazhasa paakalam, aana avanga copy irukura varaikum mattum thaan.'),
        ],
      },
      {
        name: 'Angular', file: 'frontend.angular.ts', comment: '//',
        notes: [
          note("providedIn: 'root'", 'There is only one Papers service in the app. So all parts of the page share the same copies.', 'App la ore oru Papers service thaan. So page oda ella part-um adhe copy-a share pannum.'),
          note('return of(copy.paper)', 'The copy is given back as if the server had answered. The rest of the page sees no difference.', 'Server badhil sonna maariye copy thirumba varudhu. Page oda matha part-ku endha vithyaasamum theriyaadhu.'),
          note('this.copies.delete(name)', 'After a change our own copy is thrown away.', 'Maatrathuku apram namma copy-a thooki podurom.'),
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Mainly used here',
    about: {
      en: 'Here you decide how the cache works. Every sample does the same small job: read a paper, and change a paper. The database here only pretends to be slow. The cache is in the memory of the program, so you need nothing extra, only Node.js or the .NET 10 SDK. If you have many servers, they can share one Redis instead. The line “Try it” in each sample shows how to ask. The program curl is already on Windows and Mac.',
      ta: 'Cache eppadi velai seiyanum nu inga thaan mudivu pannuvanga. Ella sample-um ore chinna velai thaan: oru paper-a padikum, illana maathum. Inga database medhuva irukura maari nadikudhu, avlo thaan. Cache program oda memory laye iruku, so vera edhuvum install panna vendam, Node.js illana .NET 10 SDK podhum. Neraya server irundha, ellam serndhu oru Redis-a use pannalam. Eppadi kekkanum nu ovvoru sample la “Try it” line la iruku. curl Windows, Mac rendulayum munnadiye irukum.',
    },
    samples: [
      {
        name: 'Node.js', comment: '//',
        variants: backend('mjs', {
          aside: ['copy.until > Date.now()', 'await database.read(name)', 'cache.delete(name)'],
          read: ['this.copies.set(name', 'new Cache((name)', 'cache.forget(name)'],
          around: ['const KEEP', 'cache.set(name', 'await database.write(name, text)'],
          through: ['cache.has(name)) return', 'await database.write(name, text)', 'cache.set(name, text) // then'],
          behind: ['const waiting', 'cache.set(name, text) // fast', 'await database.write(name, cache.get(name))'],
          lru: ['const PLACES', 'cache.set(name, text) // used', 'cache.keys().next()'],
          lfu: ['const PLACES', 'copy.uses++', 'const [least]'],
        }),
      },
      {
        name: 'C#', comment: '//',
        variants: backend('cs', {
          aside: ['copy.Until > DateTime.UtcNow', 'await ReadDatabase(name)', 'cache.TryRemove(name'],
          order: { read: [1, 2, 0] }, // the class stands at the end of the C# file
          read: ['new Cache(ReadDatabase)', 'cache.Forget(name)', 'copies[name] = (text = load(name)'],
          around: ['var keep', 'cache[name] = (text', 'await WriteDatabase(name, text)'],
          through: ['cache.TryGetValue(name', 'await WriteDatabase(name, text)', 'cache[name] = text; // then'],
          behind: ['var waiting', 'cache[name] = text; // fast', 'await WriteDatabase(name, cache[name])'],
          lru: ['const int Places', '++clock', 'cache.MinBy'],
          lfu: ['const int Places', 'copy.Uses + 1', 'cache.MinBy'],
        }),
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Important part',
    about: {
      en: 'Here the cache gets its own machine, its memory and its limits. Who gets a missing answer, and where a change goes first, is decided in the backend code. So there is one sample for each tool. Only the rule for a full cache is a setting, and Redis has it.',
      ta: 'Cache-ku thani machine, memory, limit ellam inga thaan kudupanga. Illaadha badhila yaaru eduthutu varanum, maatram mudhalla enga poganum nu backend code la mudivu pannuvanga. So ovvoru tool-kum ore oru sample thaan. Cache full aana enna pannanum ngura rule mattum thaan setting, adhu Redis la iruku.',
    },
    samples: [
      {
        name: 'Redis', file: 'devops.redis.conf', comment: '#',
        notes: [
          note('maxmemory 256mb', 'The size of the cache. On most machines Redis has no limit without this line, and could use up all the memory.', 'Idhu thaan cache oda size. Indha line illana mukkalvaasi machine la Redis-ku limit illa, full memory-aiyum eduthukalam.'),
          note('maxmemory-policy allkeys-lru', 'Which copy goes when it is full. This line is LRU. For LFU, use the other line that is shown below it.', 'Full aana endha copy veliya poganum. Indha line LRU. LFU venum na, keezha kaatirukura innoru line-a use pannu.'),
          note('save ""', 'Nothing is saved on the disk. After a restart the cache is empty, and fills up again from the database.', 'Disk la edhuvum save aagaadhu. Restart-ku apram cache kaali, database la irundhu marubadiyum neranjidum.'),
        ],
      },
      {
        name: 'NGINX', file: 'devops.nginx.conf', comment: '#',
        notes: [
          note('proxy_cache_path', 'The place for the copies. When it is bigger than 100m, the ones not used for the longest time go first.', 'Copy ellam vekura edam. 100m-ku mela pona, romba nerama use aagaadhadhu mudhalla veliya pogum.'),
          note('proxy_cache_valid', 'A good answer stays for 10 seconds. A change does not delete it, so users can see an old one for that long.', 'Nalla badhil 10 second irukum. Maatram vandhaalum adhu delete aagaadhu, so users avlo neram pazhasa paakalam.'),
          note('proxy_cache_lock on', 'When many people want the same missing copy, normally only one request goes to the backend, and the others wait.', 'Illaadha oru copy-a neraya per kettaalum, saadharanama ore oru request thaan backend ku pogum, mathadhu wait pannum.'),
        ],
      },
    ],
  },
]
