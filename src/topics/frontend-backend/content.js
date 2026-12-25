// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    sim: { solo: true, seats: 3 },
    title: 'One person does everything',
    shop: {
      en: 'This shoe shop has one person for everything. They talk to you, and they also run to the shelves for each box. While they are away, the others just sit. Some give up and leave.',
      ta: 'Indha shoe kadai la ellathukum ore aal thaan. Unkitta pesuradhum avanga, shelf-ku odi poi box eduthutu varadhum avanga. Avanga pona neram mathavanga summa ukkandhu irukanga. Sila per porumai illama kelambi poranga.',
    },
    computer: {
      en: 'Here one program does everything. It draws every screen, and it also searches for the shoes. While it searches, all the screens stand still. Some people give up and leave.',
      ta: 'Inga ellathukum ore program thaan. Ella screen-aiyum adhu thaan varaiyum, shoe-aiyum adhu thaan thedum. Thedura neram ella screen-um apdiye nikkudhu. Sila per porumai illama kelambi poranga.',
    },
  },
  {
    sim: { seats: 3 },
    title: 'A front and a back',
    shop: {
      en: 'Now there is a wall. In the front, each customer gets a salesperson. In the back room, a worker finds the boxes. A small basket on a rope runs between them. Everyone gets a box, and nobody gives up.',
      ta: 'Ippo naduvula oru suvar. Munnadi, ovvoru customer-kum oru salesperson. Pinnadi room la, oru worker box-a thedi edukuranga. Naduvula kayiru la oru chinna koodai poitu varudhu. Ellarukum box kidaikudhu, yaarum kelambi pogala.',
    },
    computer: {
      en: 'Now there are two parts. The part you see and tap is the frontend, and it runs on each phone. The part that does the work behind it is the backend, and it runs on a server.',
      ta: 'Ippo rendu part. Nee paathu tap pannura part thaan frontend, adhu ovvoru phone laiyum odum. Pinnadi vela seiyura part thaan backend, adhu server la odum.',
    },
  },
  {
    sim: { seats: 3, small: true },
    title: 'Small things need no trip',
    shop: {
      en: '“Can I see it in red?” The salesperson has every colour on the table and shows it at once. The basket does not move. The back room is not even asked.',
      ta: '“Red la kaatunga?” Ella colour-um table mela-ye iruku, salesperson udane kaaturanga. Koodai nagarave illa. Pinnadi room-a yaarum kekkave illa.',
    },
    computer: {
      en: 'You tap on red, and the picture turns red at once. The frontend can do that by itself. No request goes out. The backend is not even asked.',
      ta: 'Nee red-a tap pannura, padam udane red aagudhu. Adha frontend thaniyave seiyum. Endha request-um veliya pogala. Backend-a yaarum kekkave illa.',
    },
  },
  {
    sim: { seats: 3 },
    title: 'Big things come from the back',
    shop: {
      en: '“Do you have size 8?” Only the back room knows. The slip goes there in the basket, and the box comes back. While you wait, you can still look at other colours.',
      ta: '“Size 8 iruka?” Adhu pinnadi room-ku mattum thaan theriyum. Slip koodai la anga pogum, box thirumbi varum. Nee wait pannura neram, matha colour ellam paathutu irukalam.',
    },
    computer: {
      en: '“Is size 8 there?” Only the backend knows. The frontend sends a request, and a small circle turns until the answer comes. While you wait, you can still look at other colours.',
      ta: '“Size 8 iruka?” Adhu backend-ku mattum thaan theriyum. Frontend oru request anuppum, badhil vara varaikum oru chinna vattam suthitu irukum. Andha neram nee matha colour ellam paathutu irukalam.',
    },
  },
  {
    sim: { seats: 3, habits: ['good', 'forgets', 'good'] },
    title: 'The front catches mistakes early',
    shop: {
      en: 'The customer at seat 2 forgets to say the size. The salesperson sees it at once and asks. Only a complete slip goes into the basket, so no trip is wasted.',
      ta: 'Seat 2 la irukuravanga size solla marandhutanga. Salesperson adha udane paathu kekkuranga. Ellam ezhudhuna slip mattum thaan koodai la pogum, so oru trip-um waste aagadhu.',
    },
    computer: {
      en: 'On phone 2, the size is missing. The frontend sees it at once and says so. Only a complete request goes out, so no trip is wasted.',
      ta: 'Phone 2 la size podala. Frontend adha udane paathu sollidudhu. Ellam iruka request mattum thaan veliya pogum, so oru trip-um waste aagadhu.',
    },
  },
  {
    sim: { seats: 3, habits: ['good', 'good', 'cheats'], book: true },
    title: 'The back always checks again',
    shop: {
      en: 'The customer at seat 3 writes “Paid” on a slip and puts it into the basket. But they never paid. The back room does not trust the slip. It looks into its own book and says no.',
      ta: 'Seat 3 la irukuravanga slip la avangale “Paid” nu ezhudhi koodai la podranga. Aana kaasu kudukala. Pinnadi room slip-a apdiye nambadhu. Adhoda sondha note-a paathu, mudiyadhu nu sollidum.',
    },
    computer: {
      en: 'The person with phone 3 changes the frontend, and it sends “Paid”. Anyone can do that on their own phone. So the backend does not trust it. It looks into its own data and says no.',
      ta: 'Phone 3 vechirukuravanga frontend-a maathi, “Paid” nu anuppa vekkuranga. Avanga avanga phone la yaar venalum adha seiyalam. So backend adha apdiye nambadhu. Adhoda sondha data-va paathu, mudiyadhu nu sollidum.',
    },
  },
  {
    sim: { seats: 3, events: [{ at: 7, stop: true }, { at: 17, start: true }], loop: 22 },
    title: 'The back stops, the front is still there',
    shop: {
      en: 'The light goes out in the back room for some time. The front is still open, and you can still look at every colour. But the basket comes back empty, and you go home with nothing.',
      ta: 'Pinnadi room la konja neram current illa. Munnadi kadai open-a thaan iruku, ella colour-um paakalam. Aana koodai kaaliya thirumbi varudhu, verum kaiyoda veetuku pogura.',
    },
    computer: {
      en: 'The backend stops for some time. The frontend is still on your phone, and you can still look at every colour. But each order fails, and the screen says “Try again later”.',
      ta: 'Backend konja neram nikkudhu. Frontend un phone la apdiye iruku, ella colour-um paakalam. Aana ovvoru order-um fail aagudhu, screen la “Try again later” nu varudhu.',
    },
  },
  {
    sim: { seats: 4, kinds: ['shop', 'stall', 'van', 'stall'] },
    title: 'You use this every day',
    shop: {
      en: 'School opens on Monday, and every child needs shoes. The shop sells in its front room, at two stalls and from a van. There are many fronts, but one back room sends all the boxes.',
      ta: 'Monday school open, ella pasangalukum shoe venum. Kadai munnadiyum vikuranga, rendu stall laiyum vikuranga, oru van laiyum vikuranga. Front neraya iruku, aana ella box-um ore pinnadi room la irundhu thaan varudhu.',
    },
    computer: {
      en: 'You order on a laptop, on a phone or on a tablet. Each one has its own frontend. Behind them all, one backend answers. Food apps, train booking and banks work like this too.',
      ta: 'Nee laptop la order pannalam, phone la pannalam, tablet laiyum pannalam. Ovvonnukum thani frontend iruku. Ellathukum pinnadi ore backend thaan badhil solludhu. Food app, train booking, bank ellam ipdi thaan.',
    },
  },
]

export const tryIt = {
  sim: { seats: 3, habits: ['good', 'forgets', 'cheats'], book: true },
  title: 'Now it is your turn',
  shop: {
    en: 'This time the shop is yours. Seat 2 always forgets the size, and seat 3 writes “Paid” without paying. Switch off a check, stop the back room, or let one person do everything.',
    ta: 'Indha thadava kadai unnodadhu. Seat 2 eppovum size solla marandhuduvanga, seat 3 kaasu kudukama “Paid” nu ezhudhuvanga. Oru check-a off pannu, pinnadi room-a niruthu, illana ellathaiyum oruthare seiya vidu.',
  },
  computer: {
    en: 'This time the app is yours. Phone 2 always forgets the size, and phone 3 sends “Paid” without paying. Switch off a check, stop the backend, or let one program do everything.',
    ta: 'Indha thadava app unnodadhu. Phone 2 eppovum size poda marandhudum, phone 3 kaasu kudukama “Paid” nu anuppum. Oru check-a off pannu, backend-a niruthu, illana ellathaiyum ore program seiya vidu.',
  },
}

export const labels = {
  done: { shop: 'Got a box', computer: 'Orders done' },
  looks: 'Colours shown',
  trips: { shop: 'Trips to the back', computer: 'Requests sent' },
  lost: 'Got nothing',
  wrong: 'Went wrong',
  refused: 'Refused',
  caught: 'Caught early',
  time: 'Time each',
  who: 'Who does the work?',
  split: 'Front and back',
  alone: { shop: 'One person', computer: 'One program' },
  frontCheck: { shop: 'The front checks the slip', computer: 'The frontend checks' },
  backCheck: { shop: 'The back checks the slip', computer: 'The backend checks' },
  backOn: { shop: 'The back room is open', computer: 'The backend is on' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  good: say(
    ['The front catches the missing size, and the back says no to the false “Paid”. Now switch off a check.', 'Vitu pona size-a front kandupidikudhu, poiyana “Paid”-ku back mudiyadhu nu solludhu. Ippo oru check-a off pannu.'],
    ['The frontend catches the missing size, and the backend says no to the false “Paid”. Now switch off a check.', 'Vitu pona size-a frontend kandupidikudhu, poiyana “Paid”-ku backend mudiyadhu nu solludhu. Ippo oru check-a off pannu.'], true),
  trips: say(
    ['Nothing goes wrong, but seat 2 needs two trips for one box. The back finds the mistake, only later.', 'Thappu edhuvum nadakala, aana seat 2-ku oru box-ku rendu trip aagudhu. Thappa back thaan kandupidikudhu, aana late-a.'],
    ['Nothing goes wrong, but phone 2 needs two requests for one order. The backend finds the mistake, only later.', 'Thappu edhuvum nadakala, aana phone 2-ku oru order-ku rendu request aagudhu. Thappa backend thaan kandupidikudhu, aana late-a.']),
  cheated: say(
    ['Seat 3 gets shoes without paying, because the back room trusts every slip. The front cannot stop that.', 'Seat 3 kaasu kudukamale shoe vaangitu poranga, yen na back endha slip-aiyum nambidudhu. Adha front-ala thadukka mudiyadhu.'],
    ['Phone 3 gets shoes without paying, because the backend trusts every request. The frontend cannot stop that.', 'Phone 3 kaasu kudukamale shoe vaangudhu, yen na backend endha request-aiyum nambidudhu. Adha frontend-ala thadukka mudiyadhu.']),
  nobody: say(
    ['Nobody checks anything. Seat 2 gets the wrong size, and seat 3 does not pay. Switch the checks on again.', 'Yaarum edhaiyum paakala. Seat 2-ku thappana size varudhu, seat 3 kaasu kudukala. Check-a marubadi on pannu.'],
    ['Nobody checks anything. Phone 2 gets the wrong size, and phone 3 does not pay. Switch the checks on again.', 'Yaarum edhaiyum paakala. Phone 2-ku thappana size varudhu, phone 3 kaasu kudukala. Check-a marubadi on pannu.']),
  stopped: say(
    ['You can still see every colour, but every basket comes back empty. Open the back room again.', 'Ella colour-um innum paakalam, aana ella koodai-um kaaliya thirumbi varudhu. Pinnadi room-a marubadi open pannu.'],
    ['You can still see every colour, but every order fails. Switch the backend on again.', 'Ella colour-um innum paakalam, aana ella order-um fail aagudhu. Backend-a marubadi on pannu.']),
  alone: say(
    ['One person runs between the seats and the shelves. The others wait too long, and some leave.', 'Oruthare seat-kum shelf-kum odi odi vela seiyuranga. Mathavanga romba neram wait pannuranga, sila per kelambi poranga.'],
    ['One program draws the screens and does the work. The others wait too long, and some leave.', 'Ore program screen-aiyum varaiyudhu, velaiyum seiyudhu. Mathavanga romba neram wait pannuranga, sila per kelambi poranga.']),
}

export const recap = {
  line: {
    en: 'The frontend is the part you see and tap, and it runs on your phone. The backend is the part behind it, on a server. The frontend makes things quick and easy, and the backend keeps them true and safe.',
    ta: 'Nee paathu tap pannura part frontend, adhu un phone la odum. Adhuku pinnadi server la irukura part backend. Frontend ellathaiyum vegama, easy-a aakum. Backend ellathaiyum unmaiya, bathirama vechukum.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'People look at something and also change shared things, such as orders, seats or money. Show it in the frontend, and decide it in the backend.',
        ta: 'Oru vishayatha paakavum venum, order, seat, kaasu maari ellarukum podhuvanadha maathavum venum na. Frontend la kaatu, mudiva backend la edu.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'The page is the same for everyone, or the app works alone, like a calculator. Then there is nothing for a backend to do.',
        ta: 'Page ellarukum onnu thaan, illana app thaniyave vela seiyum, calculator maari. Appo backend-ku vela-ye illa.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'Small things happen at once. The important rules stay on the server, not on the phone of the user. And many kinds of screens can use one backend.',
        ta: 'Chinna vishayam udane nadakum. Mukkiyamana rule ellam server la irukum, user oda phone la illa. Neraya vidhamana screen-um ore backend-a use pannalam.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'There are two parts to build, and they must agree on every request. Each question to the back takes time, and some checks are written twice.',
        ta: 'Rendu part kattanum, ovvoru request-um eppadi irukanum nu rendum othukanum. Pinnadi kekkura ovvoru kelvi-kum neram aagum, sila check-a rendu thadava ezhudhanum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'Frontend: HTML, CSS, JavaScript, Angular, React and Vue, or Kotlin and Swift for phone apps. Backend: Node.js, C#, Java, Python and Go.',
        ta: 'Frontend-ku: HTML, CSS, JavaScript, Angular, React, Vue. Phone app-ku Kotlin, Swift. Backend-ku: Node.js, C#, Java, Python, Go.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'You tap on red and the picture turns red. Who did that?',
    options: ['The backend', 'The frontend, by itself', 'The database'],
    right: 1,
    why: { en: 'The colours are already on your phone, so no request is needed.', ta: 'Colour ellam munnadiye un phone la iruku, so endha request-um thevai illa.' },
  },
  {
    q: 'The frontend already checks every order. Does the backend still need to check?',
    options: ['Yes, always', 'No, once is enough', 'Only on busy days'],
    right: 0,
    why: { en: 'Anyone can change the frontend on their own phone, or send a request without it.', ta: 'Avanga avanga phone la irukura frontend-a yaar venalum maathalam, illana adhu illamale request anuppalam.' },
  },
  {
    q: 'An app opens and shows its pictures, but every order fails. What probably stopped?',
    options: ['The frontend', 'The screen of the phone', 'The backend'],
    right: 2,
    why: { en: 'What you see comes from the frontend, and it still works. Orders need the backend.', ta: 'Nee paakuradhu frontend, adhu innum vela seiyudhu. Order-ku backend venum.' },
  },
  {
    q: 'Where do you keep a secret key?',
    options: ['In the frontend, well hidden', 'Only in the backend', 'In both'],
    right: 1,
    why: { en: 'Everything in the frontend lies on the phone of the user, so they can read it all.', ta: 'Frontend la irukura ellame user oda phone la thaan iruku, so avanga ellathaiyum padika mudiyum.' },
  },
]
