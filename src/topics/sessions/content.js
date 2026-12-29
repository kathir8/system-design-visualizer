// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    sim: { counters: 1, people: 3, keep: 'head' },
    title: 'The tea master knows you',
    shop: {
      en: 'In this tea shop, every third tea is free. There is one tea master, who keeps every count in the head: one tea for Anu, two teas for Ravi. So everybody gets the free tea at the right time.',
      ta: 'Indha tea kadai la, ovvoru moonavadhu tea-um free. Ore oru tea master, ella kanakaiyum manasula vechukuvanga: Anu ku oru tea, Ravi ku rendu tea. So ellarukum sariyaana nerathula free tea kidaikudhu.',
    },
    computer: {
      en: 'You shop in an app. Two taps put two things in your cart, and the third tap buys them. Each tap is a new request, and the server keeps your cart in its memory in between. What a server remembers about you for a while is called a session.',
      ta: 'Oru app la shopping pannura. Rendu tap la rendu porul cart ku pogudhu, moonavadhu tap la adha vaangura. Ovvoru tap-um oru pudhu request, naduvula un cart-a server than memory la vechirukum. Server un pathi konja neram nyabagam vechukuradhu peru session.',
    },
  },
  {
    sim: { counters: 1, people: 3, keep: 'head', shift: { who: 2 } },
    title: 'A new tea master comes',
    shop: {
      en: 'The tea master goes home, and a new one comes. The tea is just as good, but the new head is empty. Ravi had two teas and now wants the free one. “I do not know your count,” says the new tea master. The count is lost, and Ravi has to start again.',
      ta: 'Tea master veetuku poidranga, pudhu tea master varanga. Tea adhe maari nalla iruku, aana pudhu aaluku edhuvum theriyadhu. Ravi rendu tea kudichachu, ippo free tea kekkuranga. “Unga kanaku enaku theriyadhu” nu pudhu tea master solluranga. Kanaku poiduchu, Ravi marubadiyum mudhalla irundhu aarambikkanum.',
    },
    computer: {
      en: 'The server starts again, for example because it gets a new version of the app. Its memory is empty now. Ravi had two things in the cart and wants to buy them, but the cart is lost. So Ravi has to start again.',
      ta: 'Server restart aagudhu, app oda pudhu version podum bodhu ipdi nadakum. Ippo adhoda memory kaali. Ravi cart la rendu porul vechu vaanga paakuranga, aana cart poiduchu. So Ravi marubadiyum mudhalla irundhu aarambikkanum.',
    },
  },
  {
    sim: { counters: 2, people: 6, keep: 'head' },
    title: 'Two counters, two heads',
    shop: {
      en: 'More people come, so a second counter opens. A helper sends you to the counter that is free. Anu had one tea at Counter 1 and one at Counter 2, and each tea master knows only about one. So Anu gets no free tea. The count is lost, and the others lose theirs too.',
      ta: 'Innum neraya per varanga, so rendavadhu counter thirakkuranga. Edhu free-a iruko, anga oru helper unna anuppuvanga. Anu Counter 1 la oru tea, Counter 2 la oru tea kudichanga. Ovvoru tea master-kum oru tea pathi mattum thaan theriyum. So Anu ku free tea illa. Kanaku poiduchu, mathavanga kanakum adhe maari poidudhu.',
    },
    computer: {
      en: 'More users come, so there are two servers. A load balancer sends each request to one that is free. One thing of the cart is in the memory of Server 1, and the other one is in Server 2. When Anu wants to buy, one thing is missing. The cart is lost, and the others lose theirs too.',
      ta: 'Innum neraya users varanga, so ippo rendu server. Edhu free-a iruko, anga load balancer request-a anuppum. Cart la oru porul Server 1 memory la, innonnu Server 2 la. Anu vaanga paakumbodhu onna kaanom. Cart poiduchu, mathavanga cart-um adhe maari poidudhu.',
    },
  },
  {
    sim: { counters: 2, people: 6, keep: 'same', closing: { counter: 1, at: 9, shut: 11, again: 22 } },
    title: 'Always the same counter',
    shop: {
      en: 'Now the helper sends you back to the same counter every time. That tea master knows you, and the count is right. But then Counter 2 closes. Its people have to go to Counter 1, where nobody knows them. Their counts are lost. Later Counter 2 opens again, with a new tea master who knows nobody.',
      ta: 'Ippo helper unna ovvoru thadavaiyum adhe counter ku thaan anuppuvanga. Andha tea master-ku unna theriyum, kanaku sariya iruku. Aana apram Counter 2 moodiduranga. Anga irundhavanga Counter 1 ku poganum, anga avangala yaarukum theriyadhu. Avanga kanaku poiduchu. Apram Counter 2 marubadiyum thirakum, aana pudhu tea master-ku yaarayum theriyadhu.',
    },
    computer: {
      en: 'Now the load balancer sends you to the same server every time. This is called a sticky session. That server has your cart. But then Server 2 stops, and its memory is gone. Its users go to Server 1, which knows nothing about them. Their carts are lost. Later Server 2 starts again, with an empty memory.',
      ta: 'Ippo load balancer unna ovvoru thadavaiyum adhe server ku anuppum. Idhu peru sticky session. Un cart andha server la iruku. Aana apram Server 2 ninnududhu, adhoda memory-um poiduchu. Adhoda users Server 1 ku poranga, adhuku avanga pathi edhuvum theriyadhu. Avanga cart poiduchu. Apram Server 2 marubadiyum start aagum, aana adhoda memory kaaliya irukum.',
    },
  },
  {
    sim: { counters: 2, people: 6, keep: 'book' },
    title: 'One book for everybody',
    shop: {
      en: 'Now no tea master keeps a count in the head. All counts are in one book, under your name. Every tea master looks into the book first, and then writes the new tea in it. You can go to any counter, and your count is always right.',
      ta: 'Ippo endha tea master-um kanaka manasula vechuka vendam. Ella kanakum ore book la, un per la iruku. Ovvoru tea master-um mudhalla book-a paapanga, apram pudhu tea-va adhula ezhudhuvanga. Nee endha counter ku ponaalum, un kanaku eppavum sariya irukum.',
    },
    computer: {
      en: 'Now no server keeps a cart in its memory. All carts are in one shared store. Your phone sends its session ID with each request, often in a cookie, and any server can find your cart. A server that keeps nothing about you between two requests is called stateless.',
      ta: 'Ippo endha server-um cart-a than memory la vechukaadhu. Ella cart-um oru shared store la iruku. Un phone ovvoru request kudavum than session ID-a anuppum, mukkalvaasi cookie la. Adha vechu endha server-um un cart-a kandupidikum. Rendu request-ku naduvula un pathi edhuvum vechukaadha server-ku peru thaan stateless.',
    },
  },
  {
    sim: { counters: 3, people: 6, keep: 'book', closing: { counter: 1, at: 5, shut: 9, again: 8 } },
    title: 'Counters may come and go',
    shop: {
      en: 'Counter 2 closes, and later it opens again with a new tea master. Its people simply go to another counter. The tea master there looks into the same book. No count is lost, because no count was in that head.',
      ta: 'Counter 2 moodiduranga, apram pudhu tea master oda marubadiyum thirakkuranga. Anga irundhavanga vera counter ku poidranga. Anga irukura tea master-um adhe book-a thaan paapanga. Endha kanakum pogala, yen na andha master manasula endha kanakum illa.',
    },
    computer: {
      en: 'Server 2 stops, and later a new one starts in its place. Its requests simply go to another server, which asks the same store. No cart is lost, because no cart was in that server. So you can add, remove and replace stateless servers at any time.',
      ta: 'Server 2 ninnududhu, apram adhe edathula pudhusu onnu start aagudhu. Adhoda request vera server ku pogum, adhuvum adhe store-a thaan kekkum. Endha cart-um pogala, yen na andha server la endha cart-um illa. So stateless server-a eppa venaalum serkalam, edukkalam, maathalam.',
    },
  },
  {
    sim: { counters: 2, people: 6, keep: 'card' },
    title: 'Or you carry the count yourself',
    shop: {
      en: 'There is also a way without a book. You carry a small card, and the tea master puts a stamp on it for each tea. Only the shop has this stamp. Any tea master can look at your card and see your count. With two stamps the next tea is free, and you get a new card.',
      ta: 'Book illaamalum oru vazhi iruku. Nee oru chinna card vechirupa, ovvoru tea-kum tea master adhula oru stamp poduvanga. Indha stamp kadai kitta mattum thaan iruku. Endha tea master-um un card-a paathu kanaka therinjipanga. Rendu stamp irundha adutha tea free, unaku pudhu card kidaikum.',
    },
    computer: {
      en: 'There is also a way without a store. The server writes a small note, and your phone brings it with each request. The server signs the note, so it sees at once if somebody changed it. Such a note is called a signed token, and JWT is a well-known kind. Anybody who has it can read it, so never put a secret in it.',
      ta: 'Store illaamalum oru vazhi iruku. Server oru chinna note ezhudhum, un phone ovvoru request kudavum adha kondu varum. Server andha note la sign pannum, so yaaraavadhu maathina udane therinjidum. Indha note peru signed token, JWT adhula famous-aana onnu. Adha vechirukura yaar venaalum padikalam, so adhula ragasiyam edhuvum podaadha.',
    },
  },
  {
    sim: {
      counters: 1, people: 2, slots: 4, keep: 'book',
      plan: { loop: 50, parts: [{ at: 0, counters: 1, people: 2 }, { at: 4, counters: 4 }, { at: 6.5, people: 6, rush: true }, { at: 28, people: 2, rush: false }, { at: 42, counters: 1 }] },
    },
    title: 'You use this every day',
    shop: {
      en: 'On a normal evening one counter is enough. Then the cricket final starts, and many more people want tea. Three more counters open before the crowd comes, and they close again later. Every count stays right, because all the counts are in the book.',
      ta: 'Saadharana saayandhiram la oru counter podhum. Apram cricket final aarambikudhu, innum neraya per-ku tea venum. Kootam varradhuku munnadiye innum moonu counter thirakkuranga, apram andha moonum moodiduranga. Ella kanakum book la irukuradhala, eppavum sariya iruku.',
    },
    computer: {
      en: 'On a normal evening one server is enough. Then a big online sale starts, and many more users come. Three more servers start before the crowd comes, and they stop again later. You put things in your cart, and they are still there when you pay. You never see that another server answered.',
      ta: 'Saadharana saayandhiram la oru server podhum. Apram periya online sale aarambikudhu, innum neraya users varanga. Kootam varradhuku munnadiye innum moonu server start aagudhu, apram andha moonum ninnudum. Nee cart la porul podura, kaasu kattumbodhum adhu appadiye iruku. Vera server badhil sollichu nu unaku theriyave theriyadhu.',
    },
  },
]

export const tryIt = {
  sim: { counters: 1, people: 6, slots: 4, keep: 'head', trying: true },
  title: 'Now it is your turn',
  shop: {
    en: 'This time the tea shop is yours. Open more counters, and see whose count is lost. Then pick another way to remember, and everybody starts a new count. Also close a counter, or let new tea masters come.',
    ta: 'Indha thadava tea kadai unnodadhu. Innum neraya counter thirandhu, yaaroda kanaku pogudhu nu paaru. Apram nyabagam vechuka vera vazhi select pannu, ellarum pudhu kanaku aarambipanga. Oru counter-a moodiyum paaru, illana pudhu tea master-a vara vidu.',
  },
  computer: {
    en: 'This time the servers are yours. Start more servers, and see whose cart is lost. Then pick another way to remember, and everybody starts a new cart. Also stop a server, or restart all of them one by one.',
    ta: 'Indha thadava server ellam unnodadhu. Innum neraya server start panni, yaaroda cart pogudhu nu paaru. Apram nyabagam vechuka vera vazhi select pannu, ellarum pudhu cart aarambipanga. Oru server-a niruthiyum paaru, illana ellathaiyum onnu onna restart pannu.',
  },
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  done: { shop: 'Teas', computer: 'Requests' },
  free: { shop: 'Free teas', computer: 'Carts bought' },
  lost: { shop: 'Counts lost', computer: 'Carts lost' },
  waiting: 'Waiting',
  copied: { shop: 'Free by a copy', computer: 'Gifts by a copy' },
  told: { shop: 'Times told', computer: 'Copies sent' },
  keep: { shop: 'Who remembers the count?', computer: 'Where is the session?' },
  counters: { shop: 'Counters', computer: 'Servers' },
  counter: { shop: 'Counter', computer: 'Server' },
  close: { shop: 'Close a counter', computer: 'Stop a server' },
  swap: { shop: 'New tea masters', computer: 'Restart all, one by one' },
  book: { shop: 'The book is gone', computer: 'The store stops' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  head: say(
    ['One tea master knows every count. Now open a second counter, or let a new tea master come.', 'Ore tea master-ku ella kanakum theriyum. Ippo rendavadhu counter thira, illana pudhu tea master-a vara vidu.'],
    ['One server remembers every cart. Now start a second server, or restart this one.', 'Ore server ella cart-aiyum nyabagam vechiruku. Ippo rendavadhu server start pannu, illana idha restart pannu.'], true),
  split: say(
    ['Each tea master knows only a part of your count, so counts get lost. Pick another way to remember.', 'Ovvoru tea master-kum un kanaku la oru part mattum thaan theriyum, so kanaku pogudhu. Nyabagam vechuka vera vazhi select pannu.'],
    ['Each server has only a part of your cart. When you buy, a part is missing, so the cart counts as lost. Pick another way to remember.', 'Ovvoru server la un cart oda oru part mattum thaan iruku. Vaangumbodhu oru part kaanom, so andha cart tholanja maari thaan. Nyabagam vechuka vera vazhi select pannu.']),
  gone: say(
    ['Some counts were only in a head that is not here any more. They are lost, and these people must start again.', 'Sila kanaku ippo inga illadha oruthar manasula mattum irundhuchu. Adhu poiduchu, avanga marubadiyum mudhalla irundhu aarambikkanum.'],
    ['Some carts were only in a memory that is empty now. They are lost, and these users must start again.', 'Sila cart ippo kaali aana memory la mattum irundhuchu. Adhu poiduchu, andha users marubadiyum mudhalla irundhu aarambikkanum.']),
  same: say(
    ['You always go to the same counter, so your count is right. Now close a counter that has people.', 'Nee eppavum adhe counter ku pora, so un kanaku sariya iruku. Ippo aalunga irukura oru counter-a moodi paaru.'],
    ['You always go to the same server, so your cart is there. Now stop a server that has users.', 'Nee eppavum adhe server ku pora, so un cart anga iruku. Ippo users irukura oru server-a niruthi paaru.'], true),
  shift: say(
    ['New tea masters come, one counter after the other. Watch if anybody loses a count.', 'Pudhu tea master varanga, oru counter-ku apram innonnu. Yaaroda kanakaavadhu pogudha nu paaru.'],
    ['The servers restart, one after the other. Watch if anybody loses a cart.', 'Server ellam onnu onna restart aagudhu. Yaaroda cart-aavadhu pogudha nu paaru.'], true),
  alone: say(
    ['With only one counter there is not much to see. Open a few more, and check that every count stays right.', 'Ore oru counter na paaka perusa onnum illa. Innum konjam counter thirandhu, ella kanakum sariya iruka nu paaru.'],
    ['With only one server there is not much to see. Start a few more, and check that every cart stays right.', 'Ore oru server na paaka perusa onnum illa. Innum konjam server start panni, ella cart-um sariya iruka nu paaru.'], true),
  moved: say(
    ['The people of the closed counter have another counter now, and their new counts are right. Open the closed one again.', 'Moodina counter la irundhavangaluku ippo vera counter, avanga pudhu kanaku sariya iruku. Moodinadha marubadiyum thira.'],
    ['The users of the stopped server have another server now, and their new carts are right. Start the stopped one again.', 'Ninna server la irundhavangaluku ippo vera server, avanga pudhu cart sariya iruku. Ninnadha marubadiyum start pannu.'], true),
  copy: say(
    ['Every tea master tells the others, so all of them know you. But the more counters, the more they talk.', 'Ovvoru tea master-um mathavanga kitta solluranga, so ellarukum unna theriyum. Aana counter jaasthi aana, pechum jaasthi aagum.'],
    ['Every server sends a copy to the others, so all of them know you. But the more servers, the more copies.', 'Ovvoru server-um mathadhuku copy anuppudhu, so ellathukum unna theriyum. Aana server jaasthi aana, copy-um jaasthi aagum.'], true),
  book: say(
    ['All counts are in one book. Close a counter or change the tea masters: nobody loses a count.', 'Ella kanakum ore book la iruku. Counter-a moodu, tea master-a maathu: yaaroda kanakum pogaadhu.'],
    ['All carts are in one store. Stop a server or restart them all: nobody loses a cart.', 'Ella cart-um ore store la iruku. Server-a niruthu, ellathaiyum restart pannu: yaaroda cart-um pogaadhu.'], true),
  noBook: say(
    ['The book is gone, so no tea master knows any count. Everybody waits until the book is back.', 'Book-a kaanom, so endha tea master-kum endha kanakum theriyadhu. Book thirumbi vara varaikum ellarum wait pannanum.'],
    ['The store has stopped, so no server can find any cart. Every request waits until the store is back.', 'Store ninnuduchu, so endha server-aalayum endha cart-aiyum kandupidika mudiyala. Store thirumbi vara varaikum ella request-um wait pannum.']),
  card: say(
    ['Everybody carries their own card. Close a counter or change the tea masters: the cards are still right.', 'Ellarum avanga card-a avangale vechirukanga. Counter-a moodu, tea master-a maathu: card appavum sariya irukum.'],
    ['Every phone carries its own signed token. Stop a server or restart them all: the tokens are still right.', 'Ovvoru phone-um than signed token-a thaane vechiruku. Server-a niruthu, ellathaiyum restart pannu: token appavum sariya irukum.'], true),
  closed: say(
    ['No counter is open, so nobody gets tea. Open one again.', 'Endha counter-um thirandhu illa, so yaarukum tea illa. Onna marubadiyum thira.'],
    ['No server is running, so nobody gets an answer. Start one again.', 'Endha server-um odala, so yaarukum badhil illa. Onna marubadiyum start pannu.']),
}

export const recap = {
  line: {
    en: 'A stateless server keeps nothing about you between two requests. What must be remembered lives in a shared store, or you bring it along. Then any server can help you, and any server may stop.',
    ta: 'Stateless server rendu request-ku naduvula un pathi edhuvum vechukaadhu. Nyabagam vechuka vendiyadhu shared store la irukum, illana neeye kondu varuva. Apo endha server-um unaku help pannalam, endha server-um nikkalam.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'More than one server answers, servers are added and removed, or you put new versions of the app online while people use it. Then keep sessions outside of the servers.',
        ta: 'Onnuku mela server badhil sollumbodhu, server serthu edukumbodhu, illana aalunga use pannumbodhe pudhu version podumbodhu. Apo session-a server-ku veliya vei.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'There is only one small server, and it is fine if people have to log in again after a restart. A page that is the same for everybody needs no session at all.',
        ta: 'Ore oru chinna server, restart-ku apram aalunga marubadiyum login panninaalum paravailla na. Ellarukum ore maari irukura page-ku session-e thevai illa.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'Any server can answer any request. A server can break, restart or be replaced, and nobody loses a cart or a login. Growing is easy: just add one more.',
        ta: 'Endha server-um endha request-kum badhil sollalam. Server odayalam, restart aagalam, maathalam, yaaroda cart-um login-um pogaadhu. Valaradhum easy: innum onnu serthaa podhum.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'The servers must ask the shared store on each request, and if the store stops, everybody has a problem. With a token there is no store, but a copied token is hard to stop before its time is over.',
        ta: 'Ovvoru request-kum server shared store-a kekkanum, store ninna ellarukum prachana. Token na store vendam, aana yaaraavadhu copy panna, adhoda neram mudiyura varaikum adha niruthuradhu kashtam.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'Redis, Valkey and Memcached are well-known stores for sessions, and a normal database works too. JWT is a well-known form of a signed token. NGINX and HAProxy can send you to the same server each time.',
        ta: 'Session vechuka Redis, Valkey, Memcached ellam famous, saadharana database-um podhum. Signed token-ku JWT famous-aana oru vagai. NGINX, HAProxy rendum unna ovvoru thadavaiyum adhe server ku anuppa mudiyum.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'Your shop app runs on two servers. Sometimes one thing is missing in the cart. What is the most likely reason?',
    options: ['The phone is too slow', 'Each server keeps its own part of the cart', 'The cart is too big'],
    right: 1,
    why: { en: 'It is like the two tea masters in step 3. Each one knows only what happened at its own counter.', ta: 'Step 3 la vandha rendu tea master maari thaan. Ovvoruthar-kum avanga counter la nadandhadhu mattum thaan theriyum.' },
  },
  {
    q: 'What does stateless mean for a server?',
    options: ['It keeps nothing about you between two requests', 'It never saves any data anywhere', 'It has no internet address'],
    right: 0,
    why: { en: 'The carts are still saved, but in a shared store or in a note that you bring. The server itself remembers nothing.', ta: 'Cart innum save aagudhu, aana shared store la, illana nee kondu vara note la. Server thaanaga edhuvum nyabagam vechukaadhu.' },
  },
  {
    q: 'You use sticky sessions, and one server breaks. What happens to its users?',
    options: ['Nothing, another server has their carts', 'Their phones stop working', 'Their carts are lost'],
    right: 2,
    why: { en: 'The carts were only in the memory of that server, as in step 4. Another server cannot know them.', ta: 'Step 4 maari, cart andha server oda memory la mattum thaan irundhuchu. Vera server-ku adhu theriya vaaipu illa.' },
  },
  {
    q: 'An app puts a signed token on your phone. Why does the server sign it?',
    options: ['So that nobody can read it', 'So that it sees if somebody changed it', 'So that it is smaller'],
    right: 1,
    why: { en: 'It is like the stamp that only the shop has. Everybody can read the card, but nobody else can make a real stamp.', ta: 'Kadai kitta mattum irukura stamp maari thaan. Card-a yaar venaalum padikalam, aana nejamaana stamp-a vera yaaraalum poda mudiyadhu.' },
  },
]
