const words = (en, ta) => ({ en, ta })

export const steps = [
  {
    title: 'The same fault spoils all five',
    shop: words(
      'At a cloth bag workshop in Tiruppur, Jaya checks the prints. Imran keeps the printing press running. Each bag should get a peacock with a big, wide tail. Look at the first one. Where is the tail? The frame has slipped. Jaya sends a fresh bag every 2 seconds while Imran looks for the fault. Five bags go in. All five come back spoiled.',
      'Tiruppur la oru workshop. Thuni pai mela potta print sariyaa irukkaanu Jaya paakkuraanga. Print podura machine-a Imran paathukkuraanga. Ovvoru pai layum thogaiya virichuttu oru mayil irukkanum. Mudhal paiya paaru. Thogaiya kaanom! Frame nagandhuduchu. Imran enna problem nu paakkumbodhu Jaya 2 second-ku oru pudhu pai anuppuraanga. Anju pai anuppinaanga. Anjum veenaayiduchu.'),
    computer: words(
      'A shopping site needs photos for five different products. The server that builds the page asks another service for each photo. The first call comes back with an error. In our picture a new call goes out every 2 seconds. The same fault hits all five calls. Five trips, and the page still has five empty spaces.',
      'Shopping site la anju porulukku photo venum. Page-a ready pannura server ovvoru photo-vukkum vera oru service kitta kekkudhu. Mudhal call-ku error varudhu. Namma padathula 2 second-ku oru pudhu call pogudhu. Adhe problem anju call-layum varudhu. Anju thadava poi vandhum page la anju idamum kaali.'),
  },
  {
    title: 'Stop after two in a row',
    shop: words(
      'Replay the same five bags. This time Jaya draws a cross for each spoiled print. She wipes the crosses away after a good print. Two tails are missing in a row, so she starts a 6-second timer. While it runs, she puts the next three bags straight onto a shelf. See how clean they are?',
      'Adhe anju paiya vechu thirumba paappom. Ippo print sari illainaa Jaya oru cross poduraanga. Nallaa vandhaa cross ellaam azhichiduvaanga. Aduthaduthu rendu pai la thogai illa. Udane 6 second-ku timer vekkuraanga. Adhu odumbodhu adutha moonu paiyaiyum neraa shelf la vekkuraanga. Moonum eppadi pudhusu maadhiriye irukku paaru!'),
    computer: words(
      'Run those five calls again. This time the page server counts failures in a row. A success clears the count. After two failures, it stops calls to the photo service for 6 seconds. This guard is a circuit breaker. Picture a wire. Closed means the ends touch and calls pass. Open means a gap. The next three calls get an error right here.',
      'Adhe anju call-a thirumba paaru. Ippo page server aduthaduthu ethana call fail aagudhunu ennudhu. Oru call success aanaa count thirumba zero. Rendu call fail aanadhum 6 second-ku photo service pakkam call anuppala. Ippadi thadukkuradhukku peru circuit breaker. Oru wire-a nenachu paaru. Closed na rendu munaiyum thottukkum, call pogum. Open na naduvula gap. Adutha moonu call-kum ingaye error varudhu.'),
  },
  {
    title: 'It works again. Who knows?',
    shop: words(
      'Watch both ends of the table. Jaya starts her 6-second timer as the second spoiled bag comes back. Imran straightens the loose frame just 2 seconds later. Two more bags still go on the shelf. Jaya checks the print itself. With no new bag coming back, she has no fresh tail to look at.',
      'Table oda rendu pakkamum paaru. Rendaavadhu pai veenaagi vandhadhum Jaya 6 second-ku timer vekkuraanga. Verum 2 second la Imran loose-aana frame-a sari panniduraanga. Adutha rendu pai innum shelf-ku thaan pogudhu. Jaya print-a paathu thaane mudivu pannuvaanga? Pudhu pai edhuvum thirumbi varala. Thogai vandhuchaannu eppadi theriyum?'),
    computer: words(
      'Watch the two servers. The second error starts the 6-second pause. Just 2 seconds later the photo service is ready again. Two more calls still stop at the page server. Why? Its breaker only sees the results of calls it sends. The timer keeps running even though the other server is ready.',
      'Rendu server-aiyum paaru. Rendaavadhu error vandhadhum 6 second gap aarambikkudhu. Verum 2 second la photo service thirumba ready. Adutha rendu call-um page server kittaye ninnududhu. Yen? Anuppina call-ku enna badhil varudhunu vechu thaan breaker mudivu pannum. Andha pakkam server ready aanaalum inga timer innum odudhu.'),
  },
  {
    title: 'Let just one through',
    shop: words(
      'Imran has fixed the frame. The 6 seconds are up. The timer alone sends nothing. There are more bags today. Jaya waits for the next one. She sends just that bag to see how it turns out. Another bag arrives while she waits. Onto the shelf it goes. Then out comes a peacock with its whole tail! Jaya wipes the crosses away and sends bags as usual.',
      'Imran frame-a sari pannittaanga. 6 second mudinjiduchu. Innaikku innum pai varudhu. Timer mudinja udane pai poiduma? Adutha pai varanum la! Vandhadhum Jaya andha oru paiya mattum anuppi paakkuraanga. Adhu thirumbi varradhukkulla innoru pai varudhu. Adha shelf la vekkuraanga. Ippo paaru, mayilukku muzhu thogaiyum vandhuduchu! Jaya cross-a azhichuttu vazhakkam pola pai anuppuraanga.'),
    computer: words(
      'More products appear. The service is ready. After 6 seconds the breaker lets the next real call test it. This is half-open. In our picture only one test call can go through. A call that comes while the test is running gets an error here. The test brings back a photo. The breaker clears the count, closes and lets normal calls through again.',
      'Innum porul varudhu. Photo service ready. 6 second mudinjadhum aduthu vara nijamaana call-a vechu breaker test pannudhu. Idhuku peru half-open. Namma padathula oru test call mattum pogalaam. Adhu mudiyuradhukkulla innoru call vandhaa ingaye error varum. Test call-ku photo vandhuduchu. Breaker count-a zero aakki closed aagudhu. Ippo vazhakkam pola call pogum.'),
  },
  {
    title: 'What if that one fails?',
    shop: words(
      'This time the frame takes longer to fix. After the first 6-second rest, Jaya sends one bag as before. Another goes on the shelf while she waits. The tail is missing again. She starts a full 6 seconds of rest right away. Imran fixes the frame during that rest. The next test shows a whole tail and work starts again.',
      'Indha thadava frame-a sari panna late aagudhu. Mudhal 6 second gap mudinjadhum Jaya munna maadhiri oru pai anuppuraanga. Adhu thirumbi vara munnaadi innoru paiya shelf la vekkuraanga. Thirumbavum thogai illa. Udane marubadiyum muzhu 6 second-ku timer vekkuraanga. Andha gap la Imran frame-a sari panniduraanga. Aduthu anuppi paakkumbodhu thogai muzhuzaa varudhu. Velai thirumba aarambikkudhu.'),
    computer: words(
      'This time the photo service is still down after the first 6-second pause. Another call is blocked while the test runs. The test fails. That single failure opens the breaker again. It starts a fresh 6-second pause without waiting for two failures. The service recovers during this pause. The next test succeeds, so the breaker closes and normal calls can go through.',
      'Indha thadava mudhal 6 second gap mudinjum photo service sari aagala. Test nadakkumbodhu innoru call ingaye ninnududhu. Test call fail aagudhu. Adhuve podhum, breaker thirumba open aagudhu. Rendu failure varaikkum kaathirukkaama pudhusa 6 second gap vidudhu. Adhukkulla service sari aagudhu. Adutha test success, breaker closed aagudhu. Ippo vazhakkam pola call pogalaam.'),
  },
  {
    title: 'What if every other try fails?',
    shop: words(
      'Now the frame slips back and forth. One tail is missing, the next is fine. It happens twice. Each good print wipes away the cross, so Jaya sends a fifth bag. Play it again with a different rule. Jaya checks the last four prints. She stops if at least half are bad. Two are spoiled. She starts the 6-second rest and saves the fifth bag.',
      'Ippo frame munnum pinnum aadudhu. Oru pai la thogai illa, adutha pai la nallaa irukku. Ippadi rendu thadava nadakkudhu. Nalla print vandhadhum cross-a azhichiduraanga. So Jaya anjaavadhu paiyaiyum anuppuraanga. Ippo vera maadhiri paappom. Jaya kadaisi naalu print-a paakkuraanga. Paadhi illa adhukku mela veenaanaa niruthanum. Naalula rendu veenaayiduchu. 6 second gap viduraanga. Anjaavadhu pai thappichuduchu!'),
    computer: words(
      'Now the service has trouble on every other call. An error, a photo, an error, a photo. Each success clears the count, so the fifth call goes through. Try a different rule. Wait for four results, then look at the last four. Stop for 6 seconds if at least half failed. Two out of four is a 50% failure rate. The fifth call stops here.',
      'Ippo oru call vittu oru call la problem. Error, photo, error, photo. Ovvoru success-kum count zero aagudhu. So anjaavadhu call pogudhu. Vera rule vechu paaru. Naalu result vandha apram kadaisi naalu result-a paaru. Paadhi illa adhukku mela fail aanaa 6 second gap vidu. Naalula rendu fail na failure rate 50%. Anjaavadhu call ingaye ninnududhu.'),
  },
  {
    title: 'A second choice',
    shop: words(
      'Back to the loose frame and the rule of two bad prints in a row. This buyer has ticked “Plain is fine” on the order. During the 6-second rest, Jaya takes the three clean bags off the shelf and packs them plain. She keeps the two spoiled ones out. Only a fresh print can tell her if the tail is back.',
      'Thirumba andha loose frame. Aduthaduthu rendu print sari illainaa niruthura pazhaya rule thaan. Indha order la “Padam illaattiyum paravaalla” nu vaanguravanga tick pannirukkaanga. 6 second gap la Jaya shelf la vecha moonu nalla paiyaiyum padam illaamale pack pannuraanga. Veenaana rendu paiya serkkala. Thogai thirumba varudhaanu theriyanumna pudhusa print panni paakkanum.'),
    computer: words(
      'Go back to two failures in a row. During the 6-second pause, the page server has a second choice for each blocked call. It shows a grey picture symbol it already has. This spare choice is a fallback. Three symbols appear without a trip to the photo service. None counts as a successful photo call, so the breaker stays open during the pause.',
      'Aduthaduthu rendu failure vandhaa niruthura pazhaya rule-ku thirumba polaam. 6 second gap la thadutha ovvoru call-kum page server vera onnu kaattudhu. Adhukitta erkanave irukkura grey colour icon. Indha rendaavadhu choice-ku peru fallback. Photo service kitta pogaamale moonu icon theriyudhu. Idhula edhuvume photo call success nu count aagaadhu. So gap mudiyura varaikkum breaker open thaan.'),
  },
  {
    title: 'Keep one place free for other work',
    shop: words(
      'This order needs pictures. No plain bags. Imran has fixed the frame, but peacocks take longer today. Jaya has two boards to carry bags. Two peacock bags come close together. Both boards are away when a bag for the lotus press arrives. It cannot go. Try again with one board kept for lotuses. Now the second peacock bag stays behind and the lotus comes back first.',
      'Indha order-ku padam venum. Verum pai vendaam. Imran frame-a sari pannittaanga, aana innaikku mayil poda late aagudhu. Pai eduthuttu poga Jaya kitta rendu palagai irukku. Mayil poda rendu pai aduthaduthu varudhu. Rendu palagaiyum poirukkumbodhu thaamarai poda oru pai varudhu. Adha anuppa mudiyala. Ippo oru palagaiya thaamaraikku thaniyaa vechu paaru. Rendaavadhu mayil pai ingaye nikkudhu, thaamarai mudhalla vandhududhu.'),
    computer: words(
      'This page needs real photos. The service is slow, but our breaker counts only failed photo calls. It stays closed. Two photo calls come close together and take both workers on the page server. A price call cannot start. Try again with one worker saved for prices. The second photo call is turned away and the price comes back first. Keeping work apart like this is called a bulkhead.',
      'Indha page-ku nijamaana photo venum. Service slow, aana namma breaker fail aana photo call-a mattum thaan ennum. Oru photo call kooda fail aagala. So breaker closed thaan. Aduthaduthu rendu photo call varudhu. Page server la irukkura rendu worker-um busy. Price call-a aarambikka mudiyala. Ippo oru worker-a price-ku thaniyaa vechu paaru. Rendaavadhu photo call-a thiruppi anuppidudhu, price mudhalla varudhu. Ippadi velaiya pirichu vekkiradhukku peru bulkhead.'),
  },
]

export const tryIt = {
  title: 'Now it is your turn',
  shop: words(
    'Jaya has 11 bags. Start with no rest. Then stop after 1 or 2 spoiled prints in a row. Rest for 2 or 6 seconds. Let Imran fix the frame at 5 or 13 seconds. Which choice spoils fewer bags? Which puts new bags on the shelf even after the fix?',
    'Jaya kitta 11 pai irukku. Mudhalla gap vidaama paaru. Apram 1 pai veenaanaa illa aduthaduthu 2 pai veenaanaa niruthu. 2 illa 6 second gap vidu. Imran 5 illa 13 second la frame-a sari pannattum. Eppadi vechaa kammi pai veenaagum? Eppadi vechaa sari aana apramum pudhu pai shelf-ku pogum?'),
  computer: words(
    'Send 11 photo requests. Start without a breaker. Then open it after 1 or 2 failures in a row. Pause for 2 or 6 seconds. Let the service recover at 5 or 13 seconds. Can you cut failed calls without blocking too many calls after recovery?',
    '11 photo request anuppu. Mudhalla breaker illaama paaru. Apram 1 failure illa aduthaduthu 2 failure vandhaa breaker open aagattum. 2 illa 6 second gap vidu. Service 5 illa 13 second la sari aagattum. Sari aana apram romba call-a thadukkaama failure-a kuraikka mudiyudha?'),
}

export const recap = {
  line: words('A circuit breaker remembers trouble across calls, stops new calls for a while and lets a few through to test recovery.',
    'Circuit breaker mundhina call la vandha problem-a nyabagam vechukkum. Konja neram pudhu call-a niruthittu apram konjam anuppi sari aachaannu paakkum.'),
  points: [
    { head: 'Use it when', body: words(
      'Many requests depend on the same service. If it stays down, even new requests keep wasting time on it.',
      'Neraya request-ku ore service venum. Adhu sari aagala na pudhu request kooda adhukku wait panni neratha waste pannum.') },
    { head: 'You may not need it when', body: words(
      'One user left a box blank. Skip that error when counting service failures. Ask that user to fill it in. Other users can still get good answers.',
      'Oruthanga oru box-a kaaliyaa vittuttaanga. Adha service failure nu enna vendaam. Avangakitta adha fill panna sollu. Mathavangalukku innum nalla badhil kedaikkum.') },
    { head: 'What you gain', tone: 'gain', body: words(
      'A timeout ends one wait. A retry asks again. An open breaker saves later callers the trip and gives the struggling service a rest.',
      'Timeout vandhaa oru wait mudiyum. Retry na thirumba kekkuradhu. Breaker open aanaa aduthu vara call anga poga vendaam. Andha service-kum konjam rest kedaikkum.') },
    { head: 'What it costs', tone: 'cost', body: words(
      'Stop too early and useful calls get blocked. Wait too long to test and a healthy service can sit idle.',
      'Seekirame niruthinaa nallaa pogura call-um ninnudum. Test panna romba late panninaa sari aana service summa irukkum.') },
    { head: 'Tools people use', body: words(
      'Resilience4j can count failed calls and slow calls. Polly can open a breaker when enough calls have finished and too many failed.',
      'Resilience4j la fail aana call-aiyum slow-aana call-aiyum ennalaam. Polly la thevaiyaana alavukku call mudinju adhula neraya fail aanaa breaker open aagum.') },
  ],
}

export const quiz = [
  { q: 'The breaker is open. Where does the next call stop?', options: ['At the caller, before the trip', 'At the photo service'], right: 0,
    why: words('The caller checks the breaker before sending anything to the service.', 'Service-kku edhuvum anuppuradhukku munnaadiye caller breaker-a paakkum.') },
  { q: 'The pause is over. What shows the service can answer again?', options: ['The clock reached zero', 'A test call worked'], right: 1,
    why: words('The clock tells us when to try. The photo coming back shows that this call worked.', 'Eppo try pannanumnu clock sollum. Photo thirumba vandhaa indha call vela senjudhunu theriyum.') },
  { q: 'Our one test call fails. What happens next?', options: ['Wait for a second failure', 'Start a fresh pause'], right: 1,
    why: words('In our half-open rule just one failed test opens the breaker again.', 'Namma half-open rule la oru test fail aanaale breaker thirumba open aagum.') },
  { q: 'Four calls end in error, success, error, success. Which rule opens the breaker?', options: ['At least half of four failed', 'Two failures in a row'], right: 0,
    why: words('Two out of four is half. Each success broke the run of failures.', 'Naalula rendu na paadhi. Naduvula success vandhadhaala aduthaduthu rendu failure varala.') },
  { q: 'Photo calls are slow. What can keep them from taking every worker?', options: ['A spare picture on the page', 'A worker kept for prices from the start'], right: 1,
    why: words('A bulkhead keeps a place for prices even when photo calls take every place they can use.', 'Photo call adhukku irukkura idam ellaam eduthaalum bulkhead price-ku thaniyaa idam vechukkum.') },
]
