const words = (en, ta) => ({ en, ta })

export const steps = [
  {
    title: 'Still waiting when it is time to start',
    shop: words(
      'At a village kabaddi match, three captains stand by the rope. Meena calls out to Ravi, who has the match list. “Which court for Red?” A drum drowns out his answer. Blue and Green start warming up at the whistle. Meena is still listening.',
      'Ooru kabaddi match la moonu captain kayiru pakkathula nikkuranga. Match list Ravi kitta irukku. “Red-ku endha court?” nu Meena kekkuranga. Ravi solradhu melam sathathula kekkala. Whistle adichadhum Blue-um Green-um warm up panna aarambikkuranga. Meena innum badhilukkaaga kaathirukkanga.'),
    computer: words(
      'Three phones open a travel app. Phone 1 asks for the platform for its train. The server sends the number, but the reply gets lost. A reminder pops up on all three phones. The other two show their tickets. Phone 1 still shows a spinning circle.',
      'Moonu phone la travel app open aagudhu. Phone 1 thannoda train endha platform nu kekkudhu. Server number anuppudhu, aana reply vazhiyila kaanaama poidudhu. Moonu phone layum reminder varudhu. Matha rendu phone layum ticket theriyudhu. Phone 1 la innum vattam suthitte irukku.'),
  },
  {
    title: 'Give one try two seconds',
    shop: words(
      'Play that moment again. This time Meena watches the second hand. Still no answer after 2 seconds? She stops waiting and joins the warm-up at the whistle. Ravi has already shouted “Court 2”. Meena still has a question mark beside Red.',
      'Adhe nerathukku thirumba polaam. Ippo Meena kadigaarathula second mulla paakkuranga. 2 second aagiyum badhil kekkalaya? Kaathirukkuradha vittutu whistle adichadhum warm up pannuranga. Ravi eppavo “Court 2” nu sollittaanga. Meena oda paper la Red pakkathula innum kelvi kuri thaan.'),
    computer: words(
      'Run it again. Phone 1 stops waiting after 2 seconds. That limit is a timeout. Now it can show the ticket at the reminder, with a question mark for the platform. The server already sent “2”. A timeout only tells us that the phone did not get the answer in time.',
      'Thirumba paaru. Phone 1, 2 second aana udane wait pannuradha niruthudhu. Indha limit-ku peru timeout. Ippo reminder vandhadhum ticket theriyudhu, platform pakkathula kelvi kuri. Server erkanave “2” nu anuppiduchu. Timeout aachuna phone-ku nerathukulla badhil varala nu mattum thaan theriyum.'),
  },
  {
    title: 'The second try gets through',
    shop: words(
      'This time, after those 2 seconds, Meena asks the same question once more. The drum has stopped. “Court 2!” She fills in the number. Look at Ravi’s list. Asking twice has moved no team.',
      'Indha thadava andha 2 second mudinjadhum Meena adhe kelviya marubadiyum kekkuranga. Melam ninnuduchu. “Court 2!” Meena number-a ezhudhikkuranga. Ravi oda list-a paaru. Rendu thadava kettum endha team-um idam maarala.'),
    computer: words(
      'After 2 seconds the phone asks again. That second try is a retry. The network is back and “2” gets through. The ticket count stays at one. Asking for a number twice is safe.',
      '2 second apram phone thirumba kekkudhu. Indha rendaavadhu try-ku peru retry. Network thirumba vandhuduchu, “2” vandhu serudhu. Ticket innum onnu thaan. Number-a rendu thadava kekkuradhu safe.'),
  },
  {
    title: 'Would the same question help?',
    shop: words(
      'Blue asks “Which court?” without saying the team name. “Which team?” Ravi calls back. Blue checks the blank space and stops. Waiting for the drum to stop helped Meena. Waiting cannot fill in a missing name.',
      'Blue captain team peru sollaama “Endha court?” nu kekkuranga. “Endha team?” nu Ravi thirumba kekkuranga. Blue captain kaali idatha paathuttu niruthuranga. Melam nikkura varaikkum kaathirundhadhu Meena-ku udhavichu. Kaathirundhaa mattum team peru vandhuduma?'),
    computer: words(
      'Phone 2 sends a question with the train number missing. The server answers “Train number needed”. The app points to the empty box and stops. A new try can replace a lost reply. Sending the same empty box again will get the same error here.',
      'Phone 2 train number podama kekkudhu. “Train number venum” nu server solludhu. App kaali box-a kaattittu niruthudhu. Thirumba kettadhu-kku badhil kedaikkalaam. Inga adhe box-a kaaliya anuppinaa adhe error thaan varum.'),
  },
  {
    title: 'Three questions become nine calls',
    shop: words(
      'Now all three captains have their team names ready. They shout together. Ravi cannot make out a single name. Every 2 seconds they shout together again. They stop after 3 tries each. Nine calls, and three blank spaces!',
      'Ippo moonu captain kittayum team peru ready. Moonu perum onna kathuranga. Ravi-ku oru peru kooda puriyala. 2 second-ku oru thadava thirumba onna kathuranga. Aaluku 3 thadava kettuttu niruthuranga. Motham onbadhu kural, moonu idamum kaali!'),
    computer: words(
      'Now all three phones have train numbers. They ask together. In our picture the server can handle one request at a time and freezes when three hit together. Every 2 seconds the three try together again. Each stops after 3 tries. Just three questions grew into nine requests and no answers. This is a retry storm.',
      'Ippo moonu phone kittayum train number irukku. Onna kekkudhu. Namma padathula server oru nerathula oru request thaan samaalikkum. Moonu onna vandhaa ninnudum. 2 second-ku oru thadava moonum onna kekkudhu. Ovvoru phone-um 3 thadava try pannittu niruthudhu. Moonu kelvi onbadhu request aayiduchu, badhil onnum illa. Idhuku peru retry storm.'),
  },
  {
    title: 'Longer gaps, same clash',
    shop: words(
      'Keep the 3 tries. After the first 2 seconds of listening, each captain waits 1 more second. After the next 2 seconds, each waits 2 more. Ravi gets longer breaks. But look at the three mouths. They still open together!',
      'Adhe 3 thadava try pannalaam. Mudhal 2 second badhilukku kaathuttu ellarum innum 1 second viduranga. Adutha 2 second mudinju innum 2 second viduranga. Ravi-ku konjam konjama adhiga oyvu kedaikkudhu. Aana moonu perum vaaya thorakkuradhu innum ore nerathula thaan!'),
    computer: words(
      'Keep 3 tries and a 2-second timeout for each. Add a gap after each failure before trying again. That is backoff. Double the gap from 1 second to 2 seconds. That is exponential backoff. The server gets longer breaks, but the requests still hit together.',
      'Ovvoru try-kum 2 second timeout, motham 3 try. Fail aana apram thirumba kekkuradhukku munnaadi konjam gap vidu. Idhuku peru backoff. Gap-a 1 second la irundhu 2 second-a double pannuvom. Idhuku peru exponential backoff. Server-ku adhiga oyvu kedaikkudhu, aana request innum onna thaan varudhu.'),
  },
  {
    title: 'Pick a number without looking',
    shop: words(
      'After the first clash and the usual 1-second break, each captain adds a few seconds by rolling a die. Meena gets 1, Blue gets 3 and Green gets 6. This time Ravi hears one name at a time. Red gets Court 2, Blue gets 1 and Green gets 3. Two dice could still show the same number.',
      'Mudhal thadava kural kalandhu pochu. Vazhakkamaana 1-second gap apram ovvorutharum dhaayam urutti andha alavukku innum konjam second kaathirukkanga. Meena-ku 1, Blue-ku 3, Green-ku 6. Ippo Ravi-ku ovvoru pera thaniya kekkudhu. Red-ku Court 2, Blue-ku 1, Green-ku 3. Rendu perukkum ore en vizhavum vaaippu irukku.'),
    computer: words(
      'After the first timeout each phone adds a random wait to the 1-second gap. This is jitter. This time the phones add 1, 3 and 6 seconds. The server finishes each request before the next one arrives. The platforms appear in order, 2, 1 and 3. Random picks can still match.',
      'Mudhal timeout apram ovvoru phone-um 1-second gap kooda random-a konjam neram serkkudhu. Idhuku peru jitter. Indha thadava 1, 3, 6 second serkkudhu. Adutha request varradhukkulla server mundhinadha mudichududhu. Platform number varisaiya 2, 1, 3 nu varudhu. Random-a eduthaalum ore number varalaam.'),
  },
  {
    title: 'One clock keeps running',
    shop: words(
      'What if warm-up starts in 8 seconds? Try the same rolls. Red and Blue hear their numbers. Green is still counting when the whistle blows. All three start warming up. Green puts the die away with a blank space still on the paper.',
      '8 second la warm up aarambichaa? Adhe engal vizhundhaa enna aagudhunu paaru. Red-kum Blue-kum number kettuduchu. Green captain innum ennittu irukkumbodhe whistle adikkudhu. Moonu perum warm up aarambikkuranga. Green captain paper la idam innum kaali, dhaaya kattaiya eduthu vechuduranga.'),
    computer: words(
      'Give the whole job 8 seconds. This end time is the deadline. Keep the same random picks. The clock runs through tries and gaps alike. Phones 1 and 2 get answers. At 8 seconds Phone 3 stops in the middle of its gap. All three tickets appear. The last platform still shows “?”.',
      'Moththa velaikkum 8 second kuduppom. Mudivu nerathukku peru deadline. Adhe random number-a vechukko. Try pannumbodhum gap layum kadigaaram odum. Phone 1, 2-ku badhil varudhu. 8 second aana udane Phone 3 gap naduvula niruthudhu. Moonu ticket-um theriyudhu. Kadaisi platform innum “?” thaan.'),
  },
]

export const tryIt = {
  title: 'Now it is your turn',
  shop: words('Let the captains call together. Give each call 1 or 2 seconds. Try equal breaks, then use the dice. Can you fill all three spaces before the whistle at 8 or 11 seconds?',
    'Moonu captain-um onna kekkattum. Ovvoru thadavaiyum 1 illa 2 second kudu. Ore alavu gap vittu paaru, apram dhaayam uruttu. 8 illa 11 second la whistle adikkuradhukkulla moonu idathaiyum nirappa mudiyudha?'),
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
      'Romba seekiram niruthinaa nalla reply-um miss aagum. Ovvoru retry-um extra vela. Ethana try nu mudivu pannu, retry-a pirichu anuppu, moththa nerathaiyum paaru.') },
    { head: 'Tools people use', body: words('HTTPX can limit the wait for the next piece of a reply. Polly can spread retries out. Envoy can give each try a shorter limit than the whole request.',
      'Reply oda adutha pagudhikku evlo neram wait pannalaam nu HTTPX la limit vekkalaam. Polly la retry-a pirichu anuppalaam. Envoy la moththa request neratha vida ovvoru try-kum kammi neram kudukkalaam.') },
  ],
}

export const quiz = [
  { q: 'A payment times out. What do you know?', options: ['No money moved', 'No answer came in time'], right: 1,
    why: words('The server could have taken the money before the reply got lost.', 'Reply tholaiyuradhukku munnaadiye server kaasu eduthirukkalaam.') },
  { q: 'The train number is missing. What helps?', options: ['Fill it in', 'Send the same empty box again'], right: 0,
    why: words('More time cannot supply the missing number.', 'Innum neram kuduthaa mattum number vandhuduma?') },
  { q: 'Three phones try 3 times each. How many retries is that in all?', options: ['9', '6'], right: 1,
    why: words('Each phone makes 1 first try and 2 retries. Three times 2 is 6.', 'Ovvoru phone-um 1 mudhal try, apram 2 retry. Moonu thadava 2 na 6.') },
  { q: 'All three phones double the same gap together. What might spread them apart?', options: ['Add a random wait to each gap', 'Double every gap together again'], right: 0,
    why: words('Equal gaps can keep the phones together. Jitter gives them a chance to split up.', 'Ore gap vittaa phone ellam onna kekkalaam. Jitter serthaa pirinju vara vaaippu irukku.') },
  { q: 'Only 1 second remains before the deadline. The next try is 3 seconds away. What now?', options: ['Start a fresh clock', 'Stop by the deadline'], right: 1,
    why: words('The gap also uses up the time for the whole job.', 'Gap-um moththa nerathula thaan varum.') },
]
