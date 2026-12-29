const words = (en, ta) => ({ en, ta })

export const steps = [
  {
    title: 'Still waiting when it is time to start',
    shop: words(
      'At the village kabaddi ground, Meena is the captain of Red. The other two captains lead the Blue and Green teams. Each wants to know which court to use. Ravi runs the matches and has the list. “Which court for Red?” A drum drowns out Ravi’s answer. At 5 seconds the warm-up whistle blows. Blue and Green start stretching. Meena is still listening.',
      'Ooru kabaddi ground la Red team captain Meena. Matha rendu perula oruthanga Blue team captain, innoruthanga Green team captain. Moonu perukkum avanga team endha court la aadumnu theriyanum. Match nadathura Ravi kitta list irukku. “Red-ku endha court?” nu Meena kekkuranga. Melam sathathula Ravi sonnadhu kekkala. 5 second la warm up whistle adikkudhu. Blue-um Green-um kai kaala neetturanga. Meena innum badhilukkaaga kaathirukkaanga.'),
    computer: words(
      'Three phones each have one train ticket. The travel app needs a platform number for each ticket. Phone 1 asks first. The server sends the number, but the reply gets lost. At 5 seconds a reminder pops up on all three phones. The other two show their tickets. Phone 1 still shows a spinning circle.',
      'Moonu phone irukku. Ovvoru phone layum oru train ticket irukku. Ovvoru ticket-kum platform number venum. Travel app la Phone 1 mudhalla kekkudhu. Server number anuppudhu, aana reply vazhiyila tholainjududhu. 5 second la moonu phone layum reminder varudhu. Matha rendu phone la ticket theriyudhu. Phone 1 la mattum innum vattam suthitte irukku.'),
  },
  {
    title: 'Give one try two seconds',
    shop: words(
      'Play that moment again. The drum still covers Ravi’s “Court 2!” This time Meena watches the second hand. After 2 seconds she stops waiting and puts a question mark beside Red. When the whistle blows at 5 seconds, she starts stretching with the others. Look at Ravi’s list. The answer was there all along.',
      'Adhe scene-a thirumba paaru. Ravi “Court 2!” nu solradhu innum melam sathathula kekkala. Ippo Meena watch-a paakkuranga. 2 second aagiyum badhil kekkala. Red pakkathula kelvi kuri pottuttu wait pannuradha niruthuranga. 5 second la whistle adichadhum mathavanga kooda stretch pannuranga. Ravi oda list-a paaru. Adhula aarambathulaye badhil irundhudhu!'),
    computer: words(
      'Run it again. Phone 1 stops waiting after 2 seconds. That limit is a timeout. Now it can show the ticket at the 5-second reminder, with a question mark for the platform. The server already sent “2”. A timeout only tells us that the phone did not get the answer in time.',
      'Thirumba paaru. Phone 1, 2 second aana udane wait pannuradha niruthudhu. Indha limit-ku peru timeout. Ippo 5 second la reminder vandhadhum ticket theriyudhu, platform pakkathula kelvi kuri. Server erkanave “2” nu anuppiduchu. Timeout aachuna phone-ku nerathukulla badhil varala nu mattum thaan theriyum.'),
  },
  {
    title: 'The second try gets through',
    shop: words(
      'This time, after those 2 seconds, Meena asks the same question once more. The drum has stopped. “Court 2!” She fills in the number before the whistle blows at 5 seconds. Look at Ravi’s list. Even after two calls, Red still has the same court.',
      'Indha thadava andha 2 second mudinjadhum Meena adhe kelviya marubadiyum kekkuranga. Melam ninnuduchu. “Court 2!” 5 second la whistle adikkuradhukkulla Meena number-a ezhudhittaanga. Ravi oda list-a paaru. Rendu thadava kettum Red-ku adhe court thaan.'),
    computer: words(
      'After 2 seconds Phone 1 asks the same question again. That second try is a retry. The network is back and “2” gets through. At the 5-second reminder the ticket opens with the platform filled in. Asking for the number twice is safe. The ticket count stays at one.',
      '2 second apram Phone 1 adhe kelviya thirumba kekkudhu. Indha rendaavadhu try-ku peru retry. Network thirumba vandhuduchu, “2” vandhu serudhu. 5 second la reminder vandhadhum platform number-oda ticket theriyudhu. Number-a rendu thadava kekkuradhu safe. Ticket innum onnu thaan.'),
  },
  {
    title: 'Would the same question help?',
    shop: words(
      'The drum is quiet now. Blue’s captain asks “Which court?” but leaves out the team name. “Which team?” Ravi calls back. The captain looks at the blank beside “Team” and stops. When the whistle blows at 5 seconds, the space is still empty. Would asking the same thing again tell Ravi the name?',
      'Ippo melam ninnuduchu. Blue captain “Endha court?” nu kekkuranga. Team pera solla marandhuttaanga. Ravi “Endha team?” nu kekkuranga. Blue captain paper-a paakkuranga. “Team” pakkathula onnum illa! Angaye niruthuranga. 5 second la whistle adikkumbodhum andha idam kaali. Adhe kelviya thirumba kettaa Ravi-ku team peru eppadi theriyum?'),
    computer: words(
      'The network is back. Phone 2 asks for a platform but leaves out the train number. The server answers “Train number needed”. The app points to the empty box and stops. The 5-second reminder opens the ticket without a platform. Sending the same empty box again would get the same error here.',
      'Network thirumba vandhuduchu. Phone 2 train number podama platform kekkudhu. “Train number venum” nu server solludhu. App kaali box-a kaattittu niruthudhu. 5 second la reminder vandhadhum ticket theriyudhu, platform number illa. Inga adhe box-a kaaliya anuppinaa adhe error thaan varum.'),
  },
  {
    title: 'Three questions become nine calls',
    shop: words(
      'Let the captains start earlier so they have 11 seconds before the whistle. The drum is quiet. All three have their team names ready. They shout together. Ravi cannot make out a single name. Every 2 seconds they shout together again. They stop after 3 tries each. Nine calls and three blank spaces when the whistle blows!',
      'Konjam munnaadiye aarambippom. Ippo whistle adikka 11 second irukku. Melam satham illa. Moonu captain-um team pera ready-a vechuttu onna kathuranga. Ravi-ku oru peru kooda puriyala. 2 second-ku oru thadava thirumba onna kathuranga. Aalukku 3 thadava kettuttu niruthuranga. Whistle adikkudhu. Onbadhu thadava kettum moonu idamum kaali!'),
    computer: words(
      'Start earlier so the reminder is 11 seconds away. The network works. All three phones send their train numbers together. In our picture the server handles one request at a time and stalls when three hit together. Every 2 seconds they try together again. Each stops after 3 tries. Three questions turn into nine requests and no answers. This is a retry storm.',
      'Konjam munnaadiye aarambippom. Reminder vara 11 second irukku. Network nallaa irukku. Moonu phone-um train number-a onna anuppudhu. Namma padathula server oru nerathula oru request thaan samaalikkum. Moonu onna vandhaa ninnudum. 2 second-ku oru thadava moonum onna kekkudhu. Ovvoru phone-um 3 thadava try pannittu niruthudhu. Moonu kelvi onbadhu request aayiduchu, badhil onnum illa. Idhuku peru retry storm.'),
  },
  {
    title: 'Longer gaps, same clash',
    shop: words(
      'Keep the quiet ground and the same 11 seconds before the whistle. Each captain gets 3 tries. After listening for 2 seconds, each waits 1 extra second. After the next 2 seconds, each waits 2 more. Ravi gets longer breaks. But look at their mouths. They still open together! The whistle blows with all three spaces empty.',
      'Ground amaidhiya irukku. Whistle adikka adhe 11 second, aalukku 3 try. Mudhal 2 second badhilukku kaathuttu ellarum innum 1 second gap viduranga. Adutha 2 second mudinju innum 2 second viduranga. Ravi-ku ippo konjam adhigama gap kedaikkudhu. Aana moonu perum vaaya thorakkuradhu ore nerathula thaan! Whistle adikkumbodhu moonu idamum kaali.'),
    computer: words(
      'Keep the reminder at 11 seconds, with 3 tries and a 2-second timeout for each. Add a gap after each failure before trying again. That is backoff. Double the gap from 1 second to 2 seconds. That is exponential backoff. The server gets longer breaks, but the requests still hit together. No platform numbers appear.',
      'Reminder adhe 11 second la varum. Motham 3 try, ovvoru try-kum 2 second timeout. Fail aana apram thirumba kekkuradhukku munnaadi konjam gap vidu. Idhuku peru backoff. Gap-a 1 second la irundhu 2 second-a double pannuvom. Idhuku peru exponential backoff. Server-ku konjam adhigama gap kedaikkudhu. Aana request innum onna thaan varudhu. Oru platform number kooda varala.'),
  },
  {
    title: 'Pick a number without looking',
    shop: words(
      'The drum stays quiet, and 11 seconds to the whistle. After the first clash, each captain listens for 2 seconds, takes the usual 1-second break and rolls a die. Each waits that many extra seconds. Meena rolls 1, Blue 3 and Green 6. Ravi hears one name at a time. Before the whistle, Red gets Court 2, Blue gets 1 and Green gets 3.',
      'Melam satham illa. Whistle adikka 11 second irukku. Mudhalla moonu perum onna kathittaanga. 2 second badhilukku kaathuttu vazhakkam pola 1 second gap viduranga. Apram aalukku oru dice urutturanga. Enna number varudho athana second extra wait pannuranga. Meena-ku 1, Blue-ku 3, Green-ku 6. Ravi-ku ippo ovvoru team perum thaniya kekkudhu. Whistle adikkuradhukkulla Red-ku Court 2, Blue-ku 1, Green-ku 3 nu badhil kedaichuduchu.'),
    computer: words(
      'Keep the reminder at 11 seconds. After the first timeout each phone adds a random wait to the 1-second gap. This is jitter. This time the phones add 1, 3 and 6 seconds. The server finishes each request before the next one arrives. The platforms appear in order, 2, 1 and 3. Random picks can still match.',
      'Reminder adhe 11 second la varum. Mudhal timeout apram ovvoru phone-um 1 second gap kooda random-a konjam neram serkkudhu. Idhuku peru jitter. Indha thadava 1, 3, 6 second serkkudhu. Adutha request varradhukkulla server mundhinadha mudichududhu. Platform number varisaiya 2, 1, 3 nu varudhu. Random-a eduthaalum ore number varalaam.'),
  },
  {
    title: 'One clock keeps running',
    shop: words(
      'What if the captains start a little later, with only 8 seconds to the whistle? The drum stays quiet. Try the same rolls. Red and Blue hear their numbers. Green is still counting when the whistle blows. All three start warming up. Green puts the die away with a blank space still on the paper.',
      'Konjam late-a aarambichaa? Whistle adikka ippo 8 second thaan irukku. Melam satham illa. Dice la pona thadava vandha adhe number varudhu. Red-kum Blue-kum badhil kettuduchu. Green captain innum ennittu irukkumbodhe whistle adikkudhu. Moonu perum warm up aarambikkuranga. Green captain dice-a eduthu vechuduranga. Paper la innum andha idam kaali.'),
    computer: words(
      'Start later. The reminder is only 8 seconds away. Make that the last moment the phones can wait. This end time is the deadline. Keep the same random picks. The clock runs through tries and gaps alike. Phones 1 and 2 get answers. At 8 seconds Phone 3 stops in the middle of its gap. All three tickets appear. The last platform still shows “?”.',
      'Konjam late-a aarambippom. Reminder vara 8 second thaan irukku. Adhu varaikkum thaan phone wait pannalaam. Adhu thaan deadline. Adhe random number-a vechukko. Try pannumbodhum gap layum clock odum. Phone 1, 2-ku badhil varudhu. 8 second aana udane Phone 3 gap naduvula niruthudhu. Moonu ticket-um theriyudhu. Kadaisi platform innum “?” thaan.'),
  },
]

export const tryIt = {
  title: 'Now it is your turn',
  shop: words('Let the captains call together. Give each call 1 or 2 seconds. Try equal breaks, then use the dice. Can you fill all three spaces before the whistle at 8 or 11 seconds?',
    'Moonu captain-um onna kekkattum. Ovvoru thadavaiyum 1 illa 2 second kudu. Ore alavu gap vittu paaru, apram dice uruttu. 8 illa 11 second la whistle adikkuradhukkulla moonu idathulayum number ezhudha mudiyudha?'),
  computer: words('Start three requests together. Set each timeout to 1 or 2 seconds. Compare fixed gaps with jitter. Can you get three answers before the deadline of 8 or 11 seconds?',
    'Moonu request-a onna anuppu. Ovvoru timeout-um 1 illa 2 second-a vei. Ore gap vittum jitter serthum paaru. 8 illa 11 second deadline-kulla moonu badhilum varudha?'),
}

export const recap = {
  line: words('A timeout ends one wait. A retry asks again. Count the gaps too, and stop when the whole job runs out of time.',
    'Timeout vandhaa andha wait mudiyum. Retry na thirumba kekkuradhu. Gap-aiyum serthu ennu. Moththa neram mudinja niruthu.'),
  points: [
    { head: 'Use it when', body: words('Set a time limit when calling another server. Retry if the trouble may pass and repeating the work is safe.',
      'Vera server-a koopidumbodhu time limit vei. Problem konja nerathula sari aagalam, adhe velaiya thirumba seiradhum safe na retry pannu.') },
    { head: 'You may not need it when', body: words('Skip the retry for a missing train number. If a payment reply is lost, check the payment before paying again.',
      'Train number illa na retry vendaam. Payment reply tholanjaa thirumba kaasu katturadhukku munnaadi payment enna aachunu paaru.') },
    { head: 'What you gain', tone: 'gain', body: words('The screen can stop spinning. A short network break can pass before the next try.',
      'Screen la vattam suthuradha niruthalaam. Adutha try-kulla network thirumba vandhudalaam.') },
    { head: 'What it costs', tone: 'cost', body: words('Too short a wait cuts off good replies. Each retry adds work. Set a last try, spread out retries and watch the total time.',
      'Romba seekiram niruthinaa nalla reply-um miss aagum. Ovvoru retry-um extra vela. Ethana try nu mudivu pannu, retry-a vevvera nerathula anuppu, moththa nerathaiyum paaru.') },
    { head: 'Tools people use', body: words('HTTPX can limit the wait for the next piece of a reply. Polly can spread retries out. Envoy can give each try a shorter limit than the whole request.',
      'Reply oda adutha pagudhikku evlo neram wait pannalaam nu HTTPX la limit vekkalaam. Polly la retry-a vevvera nerathula anuppalaam. Envoy la moththa request neratha vida ovvoru try-kum kammi neram kudukkalaam.') },
  ],
}

export const quiz = [
  { q: 'A payment times out. What do you know?', options: ['No money moved', 'No answer came in time'], right: 1,
    why: words('The server could have taken the money before the reply got lost.', 'Reply tholaiyuradhukku munnaadiye server kaasu eduthirukkalaam.') },
  { q: 'The train number is missing. What helps?', options: ['Fill it in', 'Send the same empty box again'], right: 0,
    why: words('More time cannot supply the missing number.', 'Innum neram kuduthaa mattum number vandhuduma?') },
  { q: 'Three phones try 3 times each. How many retries is that in all?', options: ['9', '6'], right: 1,
    why: words('Each phone makes 1 first try and 2 retries. Three times 2 is 6.', 'Oru phone-ku mudhalla 1 try, apram 2 retry. Moonu phone, ovvonnukkum 2 retry, moththam 6.') },
  { q: 'All three phones double the same gap together. What might spread them apart?', options: ['Add a random wait to each gap', 'Double every gap together again'], right: 0,
    why: words('Equal gaps can keep the phones together. Jitter gives them a chance to split up.', 'Ore gap vittaa phone ellam onna kekkalaam. Jitter serthaa pirinju vara vaaippu irukku.') },
  { q: 'Only 1 second remains before the deadline. The next try is 3 seconds away. What now?', options: ['Start a fresh clock', 'Stop by the deadline'], right: 1,
    why: words('The gap also uses up the time for the whole job.', 'Gap-um moththa nerathula thaan varum.') },
]
