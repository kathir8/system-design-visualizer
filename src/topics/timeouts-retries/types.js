const words = (en, ta) => ({ en, ta })

export const typesIntro = {
  title: 'Which clock runs, and when do we try again?',
  text: words(
    'A clock can time one part, one try or the whole job. Use several together. A fresh clock for the next piece cannot stop a slow trickle. The clock for the whole job can. If another try is safe, choose a gap. You can mix a growing gap with a random wait.',
    'Oru pagudhi, oru try, illa moththa velaikkum neram paakkalaam. Serthum use pannalaam. Ovvoru pagudhikkum clock thirumba aarambichaa sottu sottaa varradhu nikkaadhu. Moththa nera limit adha niruthum. Thirumba try pannuradhu safe na gap-a therndhedu. Kooditte pora gap kooda random wait-um serkkalaam.'),
}

export const typeGroups = [
  {
    title: 'Which part is stuck?',
    types: [
      {
        id: 'pool', name: 'Wait for a free megaphone', tech: 'Pool timeout',
        good: {
          shop: words('Meena takes the megaphone as soon as Blue puts it down.', 'Blue keezha vechadhum Meena megaphone-a edukkuraanga.'),
          computer: words('The app takes a connection as soon as another task frees it.', 'Innonnu mudinju connection free aanadhum app adha edukkudhu.'),
        },
        bad: {
          shop: words('Blue still has the only megaphone when Meena stops waiting. She never calls out.', 'Meena wait pannuradha niruthumbodhum ore megaphone Blue kitta thaan. Meena koopidave illa.'),
          computer: words('The only connection stays busy. The wait ends before the app sends anything.', 'Ore connection busy-a irukku. App edhuvum anuppuradhukku munnaadiye wait mudiyudhu.'),
        },
        gain: {
          shop: words('Meena can leave the megaphone alone after a short wait.', 'Konja neram paathuttu Meena megaphone-a vittudalaam.'),
          computer: words('A busy pool cannot keep this task waiting for a connection forever.', 'Pool busy naalum indha vela connection-kaaga kaathitte irukkaadhu.'),
        },
        cost: {
          shop: words('She can miss her turn by a second.', 'Oru second la avanga vaaippa miss pannalaam.'),
          computer: words('A connection may come free a second too late.', 'Innum oru second kaathirundhaa connection kedaichirukkalaam.'),
        },
        when: {
          shop: words('Several captains share one megaphone.', 'Neraya captain ore megaphone-a use pannumbodhu.'),
          computer: words('Several tasks borrow connections from one pool.', 'Neraya velaikku ore pool la irundhu connection edukkumbodhu.'),
        },
        real: {
          shop: words('At the match, the captains share a megaphone.', 'Match la captain ellarum pesura megaphone-a maathi maathi use pannuranga.'),
          computer: words('A travel app fetches many photos over a few shared connections.', 'Travel app konjam connection-a share panni neraya photo edukkudhu.'),
        },
      },
      {
        id: 'connect', name: 'Wait for a wave', tech: 'Connect timeout',
        good: {
          shop: words('Ravi waves back. Now Meena can start her question.', 'Ravi kai asaikkuranga. Ippo Meena kelviya aarambikkalaam.'),
          computer: words('The connection opens in time. Now the app can send its question.', 'Nerathukulla connection ready. Ippo app kelviya anuppalaam.'),
        },
        bad: {
          shop: words('Meena waves until time runs out. Ravi waves back too late.', 'Neram mudiyura varaikkum Meena kai asaikkuranga. Ravi late-a thaan kai asaikkuranga.'),
          computer: words('The app gives up before the connection opens. No question goes out.', 'Connection ready aaguradhukku munnaadi app niruthudhu. Kelvi pogala.'),
        },
        gain: {
          shop: words('She can stop looking for a wave.', 'Kai asaippaangala nu paathutte irukka vendaam.'),
          computer: words('A slow start has a limit.', 'Aarambame slow naalum wait panna oru limit irukku.'),
        },
        cost: {
          shop: words('She may miss a slow wave.', 'Medhuva kai asaichaa miss aagalaam.'),
          computer: words('A slow connection may still have worked.', 'Medhuvaana connection kooda vela senjirukkalaam.'),
        },
        when: {
          shop: words('Ravi must look up before anyone speaks.', 'Pesuradhukku munnaadi Ravi nimirndhu paakkanum na.'),
          computer: words('The app must open a new connection.', 'App pudhu connection aarambikkanum na.'),
        },
        real: {
          shop: words('A captain gets the match official’s eye before speaking.', 'Captain pesuradhukku munnaadi match nadathuravanga gavanatha eerkkuranga.'),
          computer: words('A phone opens a connection to a results site.', 'Phone results site-kku connection aarambikkudhu.'),
        },
      },
      {
        id: 'write', name: 'Get the words out', tech: 'Write timeout',
        good: {
          shop: words('Meena says “Red”, then “Court?” before the wait runs out.', 'Meena “Red” nu sollittu nerathukulla “Court?” nu kekkuranga.'),
          computer: words('The app sends the first piece, then the next one in time.', 'App mudhal pagudhiya anuppittu adutha pagudhiyaiyum nerathukulla anuppudhu.'),
        },
        bad: {
          shop: words('Meena says “Red” and starts coughing. Time runs out before she can say “Court?”', '“Red” nu sonnadhum Meena-ku irumal varudhu. “Court?” nu kekkuradhukkulla neram mudiyudhu.'),
          computer: words('The first piece goes out. The next piece gets stuck on the way out and the app stops sending.', 'Mudhal pagudhi pogudhu. Aduthadha anuppumbodhu maattikkudhu, app anuppuradha niruthudhu.'),
        },
        gain: {
          shop: words('She stops trying to speak through a cough.', 'Irumal naduvula pesa muyarchi pannitte irukka vendaam.'),
          computer: words('A stuck send has a limit.', 'Anuppa mudiyaama maattinaa oru limit irukku.'),
        },
        cost: {
          shop: words('Ravi may hear only half a question.', 'Ravi-ku paadhi kelvi mattum kekkalaam.'),
          computer: words('Some data may already have gone out.', 'Konjam data erkanave poirukkalaam.'),
        },
        when: {
          shop: words('The question comes in parts.', 'Kelvi pagudhi pagudhiya varumbodhu.'),
          computer: words('A large upload can stall halfway.', 'Periya upload paadhiyila nikkalaam na.'),
        },
        real: {
          shop: words('A captain reads out a long team list.', 'Captain neelamaana team list-a vaasikkuranga.'),
          computer: words('A student uploads a match video.', 'Oru student match video upload pannuranga.'),
        },
      },
      {
        id: 'read', name: 'Listen for the next word', tech: 'Read timeout',
        good: {
          shop: words('Ravi says “Court”, then “2”. Each word gets a fresh wait.', 'Ravi “Court” nu sollittu “2” nu solraanga. Ovvoru vaarthaikkum pudhusa neram kedaikkudhu.'),
          computer: words('Two pieces arrive. The wait starts over after the first piece.', 'Rendu pagudhi varudhu. Mudhal pagudhi vandhadhum wait thirumba aarambikkudhu.'),
        },
        bad: {
          shop: words('Ravi says “Court” and drops the list. Meena stops listening before “2”.', 'Ravi “Court” nu sollumbodhu list keezha vizhudhu. “2” nu solradhukkulla Meena gavanikkuradha niruthuranga.'),
          computer: words('The first piece arrives. The gap before the second is too long. The app stops reading.', 'Mudhal pagudhi varudhu. Adutha pagudhi vara romba gap. App padikkuradha niruthudhu.'),
        },
        gain: {
          shop: words('A long silence ends the wait.', 'Romba neram satham illanaa wait mudiyum.'),
          computer: words('The app can stop when data stops coming.', 'Data varaama ninnaa app niruthalaam.'),
        },
        cost: {
          shop: words('One word now and then can keep her listening.', 'Appappo oru vaartha vandhaa kettutte iruppaanga.'),
          computer: words('Tiny pieces can keep this clock starting over.', 'Chinna chinna pagudhi vandhaa indha clock thirumba thirumba aarambikkum.'),
        },
        when: {
          shop: words('Each word matters.', 'Ovvoru vaarthaiyum mukkiyam na.'),
          computer: words('You need to spot a pause in a download.', 'Download naduvula nikkuradha kandupidikkanum na.'),
        },
        real: {
          shop: words('Meena listens for each name on the list.', 'List la ovvoru peraiyum Meena gavanichu kekkuranga.'),
          computer: words('A phone downloads a long video in pieces.', 'Phone oru neelamaana video-va pagudhi pagudhiya download pannudhu.'),
        },
      },
    ],
  },
  {
    title: 'How much time is left?',
    types: [
      {
        id: 'attempt', name: 'Time one call', tech: 'Per-attempt timeout',
        good: {
          shop: words('The drum hides one answer. Meena stops waiting after 2 seconds and hears the next answer on her second try.', 'Melathula oru badhil kekkala. 2 second la Meena wait pannuradha niruthittu rendaavadhu try la badhila kekkuranga.'),
          computer: words('One reply gets lost. After 2 seconds the app tries again and gets an answer.', 'Oru reply tholaiyudhu. 2 second apram app thirumba kekkudhu, badhil varudhu.'),
        },
        bad: {
          shop: words('Meena allows just 1 second. Both times she stops listening too soon.', 'Meena 1 second thaan kudukkuranga. Rendu thadavaiyum seekirame gavanikkuradha niruthiduraanga.'),
          computer: words('With only 1 second per try, both replies arrive too late.', 'Oru try-ku 1 second thaan. Rendu reply-um late-a varudhu.'),
        },
        gain: {
          shop: words('One missed call leaves room for another.', 'Oru thadava kekkalanaalum thirumba kekka neram irukku.'),
          computer: words('One slow try can leave time for another.', 'Oru try slow naalum adutha try-ku neram irukkalaam.'),
        },
        cost: {
          shop: words('Several short waits add up.', 'Chinna chinna wait serndhaa neram aagum.'),
          computer: words('Each try starts a fresh clock.', 'Ovvoru try-kum clock pudhusa odum.'),
        },
        when: {
          shop: words('Meena has time to ask again.', 'Meena-ku thirumba kekka neram irundhaa.'),
          computer: words('A safe request has time for another try.', 'Safe-aana request-a thirumba anuppa neram irundhaa.'),
        },
        real: {
          shop: words('Meena times each call on her watch.', 'Meena ovvoru thadavaiyum watch la neram paakkuranga.'),
          computer: words('A map app gives each search attempt a short wait.', 'Map app ovvoru search try-kum konjam neram kudukkudhu.'),
        },
      },
      {
        id: 'total', name: 'Stop at the whistle', tech: 'Overall deadline',
        good: {
          shop: words('Green hears “3” before the whistle at 11 seconds.', '11 second la whistle adikkuradhukku munnaadiye Green-ku “3” kekkudhu.'),
          computer: words('Phone 3 gets “3” before the 11-second deadline.', '11 second deadline-kulla Phone 3-ku “3” varudhu.'),
        },
        bad: {
          shop: words('At 8 seconds the whistle cuts short Green’s count. No second call.', '8 second la whistle adikkumbodhu Green captain ennuradha niruthuranga. Rendaavadhu thadava koopidala.'),
          computer: words('At 8 seconds the deadline cuts the gap short. Phone 3 never retries.', '8 second la deadline vandhu gap mudiyudhu. Phone 3 retry pannala.'),
        },
        gain: {
          shop: words('Warm-up starts on time.', 'Warm up nerathukku aarambikkudhu.'),
          computer: words('The screen can switch on time.', 'Screen nerathukku maaralaam.'),
        },
        cost: {
          shop: words('One space can stay blank.', 'Oru idam kaaliya irukkalaam.'),
          computer: words('A useful answer may be missing.', 'Thevaiyaana badhil varaama pogalaam.'),
        },
        when: {
          shop: words('The whistle matters more than the last answer.', 'Kadaisi badhila vida whistle mukkiyam na.'),
          computer: words('The user has a time limit for the whole job.', 'Moththa velaikkum user kitta konjam neram thaan irundhaa.'),
        },
        real: {
          shop: words('The captains start warm-up together.', 'Captain ellarum onna warm up aarambikkuranga.'),
          computer: words('A ticket screen opens even if the platform is missing.', 'Platform varala naalum ticket screen open aagudhu.'),
        },
      },
    ],
  },
  {
    title: 'How long before the next try?',
    types: [
      {
        id: 'now', name: 'Ask straight away', tech: 'Immediate retry',
        good: {
          shop: words('One drumbeat hides Ravi’s answer. Meena asks again as soon as her wait ends and hears “2”.', 'Melam oru thadava adikkumbodhu Ravi oda badhil kekkala. Wait mudinjadhum Meena thirumba kekkuranga, “2” nu kekkudhu.'),
          computer: words('One reply gets lost. The app retries as soon as it times out and gets “2”.', 'Oru reply tholaiyudhu. Timeout aanadhum app udane retry pannudhu, “2” varudhu.'),
        },
        bad: {
          shop: words('The drum keeps going. Meena misses both answers.', 'Melam nikkala. Meena-ku rendu badhilum kekkala.'),
          computer: words('The network stays down. Both tries fail.', 'Network innum varala. Rendu try-um fail.'),
        },
        gain: {
          shop: words('No extra pause.', 'Extra gap illa.'),
          computer: words('No extra delay.', 'Konjam kooda kaathirukka vendaam.'),
        },
        cost: {
          shop: words('Two calls can go to waste.', 'Rendu thadava kettum waste aagalaam.'),
          computer: words('More work hits a server that may still be busy.', 'Innum busy-a irukkura server-ku extra vela pogalaam.'),
        },
        when: {
          shop: words('Only one drumbeat got in the way.', 'Melam oru thadava mattum adichaa.'),
          computer: words('A rare glitch may already be over and repeating is safe.', 'Eppavaavadhu vara problem mudinjirukkalaam, thirumba seiradhum safe na.'),
        },
        real: {
          shop: words('Meena repeats a name after a clap.', 'Kai thattina apram Meena pera thirumba solraanga.'),
          computer: words('A scores app asks again after a lost reply.', 'Score app badhil tholanjaa innoru thadava padikka try pannudhu.'),
        },
      },
      {
        id: 'fixed', name: 'Leave the same gap', tech: 'Fixed backoff',
        good: {
          shop: words('Meena leaves 2 seconds after each missed answer. On try 3 the drum is quiet.', 'Badhil kekkaadha ovvoru thadavaiyum Meena 2 second gap viduranga. Try 3 la melam ninnuduchu.'),
          computer: words('The app waits 2 seconds after each timeout. On try 3 the network is back.', 'Ovvoru timeout apramum app 2 second gap vidudhu. Try 3 la network vandhuduchu.'),
        },
        bad: {
          shop: words('All three leave the same 2 seconds. Their voices clash again.', 'Moonu perum adhe 2 second viduranga. Thirumba kural kalandhududhu.'),
          computer: words('All three wait the same 2 seconds. The next wave hits together.', 'Moonum adhe 2 second wait pannudhu. Adutha alai onna varudhu.'),
        },
        gain: {
          shop: words('Just one gap to remember.', 'Oru gap nyabagam irundhaa podhum.'),
          computer: words('One delay to track.', 'Oru delay-a gavanichaa podhum.'),
        },
        cost: {
          shop: words('The same crowd can come back.', 'Adhe kootam thirumba varalaam.'),
          computer: words('Requests can bunch up again.', 'Request thirumba onna varalaam.'),
        },
        when: {
          shop: words('One captain is asking alone.', 'Oru captain mattum kekkumbodhu.'),
          computer: words('One small job can afford regular pauses.', 'Oru chinna velaikku ore alavu gap vidalaam na.'),
        },
        real: {
          shop: words('Meena counts two beats between calls.', 'Meena rendu kuralukku naduvula rendu thaalam ennuranga.'),
          computer: words('A laptop retries a file download on a quiet home network.', 'Veetla network busy illaadhappo laptop file-a thirumba download panna paakkudhu.'),
        },
      },
      {
        id: 'linear', name: 'Add one more second', tech: 'Linear backoff',
        good: {
          shop: words('Meena leaves gaps of 1, 2 and 3 seconds. The drum stops before call 4.', 'Meena 1, 2, 3 second gap viduranga. 4-aavadhu thadava koopiduradhukku munnaadi melam nikkudhu.'),
          computer: words('The gaps grow by 1 second each time, from 1 to 2 to 3. Try 4 works.', 'Gap ovvoru thadavaiyum 1 second koodudhu, 1, 2, 3 nu. Try 4 la vela seiyudhu.'),
        },
        bad: {
          shop: words('The drum plays a little longer. Even the last call gets lost.', 'Melam innum konjam neram adikkudhu. Kadaisi kuralum kekkala.'),
          computer: words('The network comes back just after the last try fails.', 'Kadaisi try fail aana udane network varudhu.'),
        },
        gain: {
          shop: words('A little more time between calls each time.', 'Ovvoru thadavaiyum innum konjam gap.'),
          computer: words('The server gets a little more rest each time.', 'Ovvoru thadavaiyum server-ku konjam adhiga oyvu.'),
        },
        cost: {
          shop: words('The gaps grow slowly.', 'Gap medhuva thaan koodum.'),
          computer: words('Small increases may give too little rest.', 'Konjam konjama kootinaa oyvu pathaama pogalaam.'),
        },
        when: {
          shop: words('A little extra time may help.', 'Konjam extra neram udhavum na.'),
          computer: words('You want the wait to grow in small steps.', 'Wait konjam konjama koodanum na.'),
        },
        real: {
          shop: words('Meena counts one extra beat each time.', 'Meena ovvoru thadavaiyum oru thaalam adhigama ennuranga.'),
          computer: words('A photo app adds a second after each failed read.', 'Photo app ovvoru read fail aagumbodhum oru second serkkudhu.'),
        },
      },
      {
        id: 'double', name: 'Double the break', tech: 'Capped exponential backoff',
        good: {
          shop: words('Meena doubles the gap up to 4 seconds. She counts 1, 2, 4, then 4 again. The last call works.', 'Meena 4 second varaikkum gap-a double pannuranga. 1, 2, 4, apram thirumba 4. Kadaisi thadava badhil kekkudhu.'),
          computer: words('The app doubles the gap but stops growing it at 4 seconds. After gaps of 1, 2, 4 and 4 seconds, it gets a reply.', 'App gap-a double pannudhu, 4 second mela kootala. 1, 2, 4, 4 second gap apram reply varudhu.'),
        },
        bad: {
          shop: words('All three double together. Even after the longest break Ravi hears a jumble.', 'Moonu perum onna double pannuranga. Periya gap apramum Ravi-ku kural kalandhu thaan kekkudhu.'),
          computer: words('All three double together. Even at the cap the requests still clash.', 'Moonum onna double pannudhu. Maximum gap vandhum request onna modhudhu.'),
        },
        gain: {
          shop: words('Ravi gets a longer rest, up to a point.', 'Oru alavu varaikkum Ravi-ku adhiga oyvu kedaikkudhu.'),
          computer: words('A busy server gets longer breaks up to the cap.', 'Maximum varaikkum busy server-ku adhiga oyvu kedaikkudhu.'),
        },
        cost: {
          shop: words('Everyone can still pick the same moment.', 'Ellarum ore neratha therndhedukkalaam.'),
          computer: words('The cap limits each gap. You still need a stopping rule.', 'Maximum ovvoru gap-kum thaan. Eppo niruthanum nu innum mudivu pannanum.'),
        },
        when: {
          shop: words('The drum may go on for a while.', 'Melam konja neram thodaralaam na.'),
          computer: words('Recovery may take a while. Add jitter for many callers.', 'Sari aaga neram aagalaam na. Neraya app irundhaa jitter seru.'),
        },
        real: {
          shop: words('Meena doubles her count until she reaches four.', 'Meena naalu varaikkum ennuradha double pannuranga.'),
          computer: words('A backup app spaces out attempts to read a file.', 'Backup app file-a padikka ovvoru try-kum gap-a kootudhu.'),
        },
      },
      {
        id: 'dice', name: 'Roll your own die', tech: 'Backoff with jitter',
        good: {
          shop: words('The captains add 1, 3 and 6 seconds to the same break. Ravi hears three clear names.', 'Adhe gap kooda captain ellarum 1, 3, 6 second serkkuranga. Ravi-ku moonu team perum theliva kekkudhu.'),
          computer: words('The apps add random waits of 1, 3 and 6 seconds. All three get answers.', 'App ellam random-a 1, 3, 6 second serkkudhu. Moonukkum badhil varudhu.'),
        },
        bad: {
          shop: words('All three dice show 3. The voices clash again.', 'Moonu kattailayum 3. Thirumba kural kalandhududhu.'),
          computer: words('Each app picks 3 seconds. The requests hit together again.', 'Ovvoru app-um 3 second edukkudhu. Request thirumba onna varudhu.'),
        },
        gain: {
          shop: words('Each captain gets a chance to be heard alone.', 'Ovvoru captain kuralum thaniya kekka vaaippu irukku.'),
          computer: words('The next wave can split apart.', 'Adutha alai pirinju varalaam.'),
        },
        cost: {
          shop: words('A high roll means more waiting here.', 'Inga periya en vizhundhaa adhiga wait.'),
          computer: words('Here a larger pick adds more delay.', 'Inga periya number vandhaa delay koodum.'),
        },
        when: {
          shop: words('Several voices clash.', 'Neraya kural kalakkumbodhu.'),
          computer: words('Many apps fail together.', 'Neraya app onna fail aagumbodhu.'),
        },
        real: {
          shop: words('Captains pick their own pauses after a drumbeat.', 'Melam adicha apram ovvoru captain-um thaniya gap therndhedukkuranga.'),
          computer: words('Phones reconnect after a power cut at different times.', 'Current pona apram phone ellam vera vera nerathula thirumba connect aagudhu.'),
        },
      },
      {
        id: 'hint', name: 'Wait as long as Ravi asks', tech: 'Retry-After',
        good: {
          shop: words('“Give me 3 seconds.” Meena waits while Ravi opens the list. Now he can answer.', '“3 second kudu.” Ravi list-a thorakkura varaikkum Meena kaathirukkanga. Ippo Ravi badhil solraanga.'),
          computer: words('A busy server sends 503 with Retry-After of 3 seconds. The app waits 3 seconds from receipt and tries again. It works.', 'Busy server 503 kooda Retry-After 3 second nu anuppudhu. Vandhadhula irundhu app 3 second wait panni retry pannudhu. Vela seiyudhu.'),
        },
        bad: {
          shop: words('Ravi asks for 3 seconds but the whistle is only 2 seconds away. Meena skips the next call.', 'Ravi 3 second kekkuranga. Whistle adikka innum 2 second thaan. Meena thirumba koopidala.'),
          computer: words('Retry-After says 3 seconds. Only 2 seconds remain before the deadline. The app skips the retry.', 'Retry-After 3 second nu solludhu. Deadline-ku innum 2 second thaan. App retry pannala.'),
        },
        gain: {
          shop: words('Ravi gets the time he asks for when it fits.', 'Neram irundhaa Ravi ketta gap kedaikkudhu.'),
          computer: words('The server can tell the app how long to wait.', 'Evlo neram wait pannanum nu server app-kitta sollalaam.'),
        },
        cost: {
          shop: words('The whistle may come first.', 'Whistle mudhalla adikkalaam.'),
          computer: words('The suggested wait may be too long.', 'Sonna gap romba perusa irukkalaam.'),
        },
        when: {
          shop: words('Ravi knows when the list will be ready.', 'List eppo ready nu Ravi-ku therinjaa.'),
          computer: words('A safe request gets a wait time that fits.', 'Safe-aana request-ku sonna gap-kku neram irundhaa.'),
        },
        real: {
          shop: words('Ravi holds up three fingers for three seconds of quiet.', 'Moonu second amaidhi venum nu Ravi moonu viral kaatturanga.'),
          computer: words('A results site asks a scores app to wait before fetching again.', 'Thirumba score edukkuradhukku munnaadi wait panna solludhu results site.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((group) => group.types)
