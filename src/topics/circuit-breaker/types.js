const words = (en, ta) => ({ en, ta })

export const typesIntro = {
  title: 'When to stop and when to start again',
  text: words(
    'Two failures in a row are easy to spot. What if every other try fails? What if the answers are good but slow? Choose what to watch, which results to count and how many good tests you need to start again. The last two ideas, fallback and bulkhead, can help a circuit breaker. They are separate tools.',
    'Aduthaduthu rendu thadava fail aanaa udane theriyum. Onnu vittu onnu fail aanaa? Badhil sariya irukku, aana romba late aanaa? Edha paakkanum, endha result-a kanakkula edukkanum, ethana test sariyaa vandhaa thirumba aarambikkalaamnu mudivu pannu. Kadaisila vara fallback-um bulkhead-um thani thani tools. Circuit breaker kooda serthu use pannalaam.'),
}

export const typeGroups = [
  {
    title: 'What makes us stop?',
    types: [
      {
        id: 'streak', name: 'Two misses in a row', tech: 'Consecutive failures',
        good: {
          shop: words(
            'The first bag comes back with the peacock’s tail missing. Jaya counts one. The next peacock has no tail either. That makes two misses in a row. Jaya sets the third bag aside before it reaches the press. It is still plain.',
            'Mudhal pai la mayilukku thogaiye illa. Jaya onnu nu ennuranga. Adutha pai layum thogai illa. Aduthaduthu rendu thadava ippadi aayiduchu. Moonaavadhu paiya press-ku anuppaamale Jaya thaniya eduthu vekkuraanga. Adhu innum plain-a irukku.'),
          computer: words(
            'The page server asks for a photo and gets an error. The next call fails too. Two failures in a row open the circuit breaker. The third call gets a “Photo unavailable” error right there. It never reaches the photo service.',
            'Page server photo kekkudhu, error varudhu. Adutha call-um fail aagudhu. Aduthaduthu rendu failure, so circuit breaker open aagudhu. Moonaavadhu call-ku ingaye “Photo unavailable” nu error varudhu. Adhu photo service kitta pogave illa.'),
        },
        bad: {
          shop: words(
            'One peacock has no tail, the next has a fine tail. This happens three times. Each good print takes Jaya’s count back to zero. Half of the six bags are spoiled, yet Jaya never sees two bad prints in a row.',
            'Oru mayilukku thogai illa, adutha mayilukku azhagaa thogai irukku. Ippadiye moonu thadava. Print sariyaa vara ovvoru thadavaiyum Jaya thirumba zero la irundhu ennuranga. Aaru pai la paadhi pochu. Aana aduthaduthu rendu print kettu pogave illa.'),
          computer: words(
            'The first call fails, the second works. That pair repeats twice more. Each good photo clears the failure count. The breaker stays closed and lets all six calls through, even though three of them come back with errors.',
            'Mudhal call fail, adutha call sariyaa pogudhu. Idhe maadhiri innum rendu thadava. Nalla photo vandhadhum failure count zero aagudhu. Aaru call la moonu error vandhaalum breaker closed-a dhaan irukku. Aaru call-um ulla pogudhu.'),
        },
        gain: {
          shop: words('Jaya only has to count from the last good print, so one number is enough.',
            'Kadaisiyaa nalla print vandha apram irundhu enninaa podhum. Jaya-ku ore oru number dhaan.'),
          computer: words('The breaker needs just one count because every success clears the earlier failures.',
            'Ovvoru success-um pazhaya failure-a azhichudum. So breaker-ku ore count podhum.'),
        },
        cost: {
          shop: words('One good tail between two bad prints can hide a lot of wasted cloth.',
            'Rendu mosamaana print naduvula oru thogai sariyaa vandhaa, evlo thuni waste aagudhunu theriyaama poidum.'),
          computer: words('A few successes can keep clearing the count even when many calls fail.',
            'Neraya call fail aanaalum naduvula konjam success vandhaa count thirumba thirumba zero aagum.'),
        },
        when: {
          shop: words('The press sometimes misses one tail, but two misses together usually mean it needs fixing.',
            'Eppavaavadhu oru thogai varaama pogum. Aduthaduthu rendu thadava aanaa press-a sari pannanum na.'),
          computer: words('A single error is common, but several in a row usually mean trouble.',
            'Oru error appappo varum. Aduthaduthu neraya vandhaa dhaan problem nu theriyum na.'),
        },
        real: {
          shop: words('At a dosa stall, the cook checks the pan when two dosas in a row stick to it.',
            'Dosa kadai la aduthaduthu rendu dosa ottikittaa master dosa kallukku enna aachunu paappaanga.'),
          computer: words('A weather app pauses calls to a local weather station after several readings in a row go missing.',
            'Pakkathula irukkura weather station la irundhu aduthaduthu reading varalanaa weather app konja neram kekkuradha niruthum.'),
        },
      },
      {
        id: 'rate', name: 'How many went wrong?', tech: 'Failure rate',
        good: {
          shop: words(
            'Jaya checks four prints and stops if at least half are bad. A tail is missing, then one looks fine. It happens again. Two of the four are bad. That is half, enough for Jaya to stop and put the fifth bag aside.',
            'Jaya naalu print paakkuraanga. Paadhi illa adhukku mela veenaanaa niruthanum. Oru thogai varala, aduthadhu nallaa vandhudhu. Marubadiyum adhe maadhiri. Naalula rendu print pochu. Paadhiye poiduchu, so Jaya niruthittu anjaavadhu paiya thaniya vekkuraanga.'),
          computer: words(
            'The breaker needs at least four results. One call fails, one works, then the same thing happens again. Two failures out of four make 50%. The rule says to open at 50% or more. The fifth call gets an error without going out.',
            'Breaker-ku minimum naalu result venum. Oru call fail, onnu success. Aduthu marubadiyum adhe maadhiri. Naalula rendu failure na 50%. 50% illa adhukku mela aanaa open aaganum. Anjaavadhu call veliya pogaamale error varudhu.'),
        },
        bad: {
          shop: words(
            'Only three bags come in today. All three peacocks come back without tails. Jaya still has one empty place in her row of four results. Her rule needs all four, so it never tells her to stop.',
            'Innaikku moonu pai dhaan varudhu. Moonu mayilukkum thogai varala. Jaya naalu print-ku idam vechurukkaanga. Adhula oru idam innum kaali. Naalum vandhaa dhaan mudivu panna mudiyum. So indha rule padi Jaya niruthave illa.'),
          computer: words(
            'Only three calls finish. All three fail. That is 100%, well above 50%, yet the breaker stays closed. It needs at least four results before it uses the failure rate. Look at the fourth space. It is empty.',
            'Moonu call dhaan mudinjirukku. Moonum fail. 100% aachule, 50%-a vida romba adhigam! Aana breaker innum closed. Failure rate-a vechu mudivu panna minimum naalu result venum. Naalaavadhu idatha paaru, kaaliyaa irukku.'),
        },
        gain: {
          shop: words('Every spoiled bag counts, even when a perfect peacock comes back between two bad ones.',
            'Naduvula oru mayil nallaa vandhaalum kettu pona ovvoru paiyum kanakkula varum.'),
          computer: words('The breaker spots frequent errors even when good replies keep breaking up the run.',
            'Naduvula nalla reply vandhutte irundhaalum adikkadi error varradha breaker kandupidikkum.'),
        },
        cost: {
          shop: words('On a quiet day Jaya can spoil three bags before she even gets to decide.',
            'Vela kammiyaana naalla Jaya mudivu pannuradhukku munnaadiye moonu pai kettu pogalaam.'),
          computer: words('With few calls, the service can fail every time without reaching the minimum count.',
            'Call kammiyaa irundhaa ellame fail aanaalum minimum count varaama pogalaam.'),
        },
        when: {
          shop: words('Bags come often and a good print between bad ones should still count towards the total.',
            'Adikkadi pai varudhu, naduvula nallaa vandha print-aiyum serthu moththam ethanaanu paakkanum na.'),
          computer: words('Calls come often enough to measure what share fails without waiting a long time.',
            'Neraya call varum, romba neram wait pannaamale evlo percent fail aagudhunu paakkalaam na.'),
        },
        real: {
          shop: words('At a fruit market, a buyer checks ten mangoes and puts the basket back if half are rotten.',
            'Pazha market la vaanguravanga pathu maambazham paappaanga. Paadhi azhugi irundhaa koodaiya thirumba vechuduvaanga.'),
          computer: words('A study app can pause video requests when half of the last twenty attempts to load lessons fail.',
            'Study app la kadaisi irubadhu paadam load pannumbodhu paadhi fail aanaa andha service-a koopiduradha konja neram niruthalaam.'),
        },
      },
      {
        id: 'slow', name: 'How many took too long?', tech: 'Slow call rate',
        good: {
          shop: words(
            'Jaya has a rush order. She marks any print that takes more than 2 seconds. The four times are 1, 3, 1 and 3 seconds. Every tail looks fine, but half the prints took too long. She sets the fifth bag aside.',
            'Jaya kitta avasara order. 2 second-ku mela aagura print-ku oru kuri poduraanga. Naalu print-ku 1, 3, 1, 3 second aagudhu. Ella thogaiyum nallaa irukku. Aana paadhi print late. Anjaavadhu paiya thaniya vekkuraanga.'),
          computer: words(
            'People are waiting for the page. Four photos arrive in 1, 3, 1 and 3 seconds. All four are good, but half took more than 2 seconds. That opens the breaker. The fifth call gets an error right away instead of another long wait.',
            'Page vara ellarum wait pannuraanga. Naalu photo vara 1, 3, 1, 3 second aagudhu. Naalum nalla photo dhaan. Aana paadhikku 2 second-ku mela aachu. Breaker open aagudhu. Anjaavadhu call-ku romba neram wait pannaama udane error varudhu.'),
        },
        bad: {
          shop: words(
            'Today there is no rush. The same four bags take 1, 3, 1 and 3 seconds. Both 3-second prints still get marks for taking more than 2 seconds. Jaya sets the fifth bag aside even though she has time and every tail is perfect.',
            'Innaikku avasaram illa. Adhe naalu paikku 1, 3, 1, 3 second aagudhu. 3 second aana rendu print-um 2 second-a thaandiduchu, so rendukkum kuri vizhudhu. Neram irukku, ella thogaiyum sariyaa irukku. Appavum Jaya anjaavadhu paiya thaniya vekkuraanga.'),
          computer: words(
            'A nightly check has plenty of time. Four good photos arrive in 1, 3, 1 and 3 seconds. The breaker still counts anything over 2 seconds as slow. Half are slow, so it blocks the fifth call and the check misses a photo.',
            'Raathiri page-a check panna niraya time irukku. Naalu nalla photo vara 1, 3, 1, 3 second aagudhu. Breaker innum 2 second-ku mela aanaa slow nu ennudhu. Paadhi slow, so anjaavadhu call-a niruthudhu. Oru photo miss aagudhu.'),
        },
        gain: {
          shop: words('Jaya spots a slow press even when the peacocks look just right.',
            'Mayil paakka nallaa irundhaalum press medhuvaa oduradha Jaya kandupidikkuraanga.'),
          computer: words('The breaker can stop new calls before a slow service starts giving errors.',
            'Service slow aagi error vara aarambikkuradhukku munnaadiye pudhu call-a breaker niruthalaam.'),
        },
        cost: {
          shop: words('A time that suits a rush order can leave perfectly good bags unprinted on quieter days.',
            'Avasara order-ku vecha time-a ella naalum use panninaa nalla pai kooda print aagaama pogalaam.'),
          computer: words('One speed rule for every job can block useful calls that had time to finish.',
            'Ella velaikkum ore time limit vechaa mudikka neram irukkura nalla call-um ninnudum.'),
        },
        when: {
          shop: words('There is little time left and slow prints alone could make the order late.',
            'Time kammiyaa irukku, print medhuvaa vandhaale order late aagidum na.'),
          computer: words('A slow answer keeps people waiting even when the answer itself is correct.',
            'Badhil sariyaa vandhaalum late aaguradhaala makkal wait panna vendiyirundhaa.'),
        },
        real: {
          shop: words('At school, a running coach gives the team a rest when half the laps take too long.',
            'School la running practice pannumbodhu paadhi round romba late aanaa coach konja neram rest kuduppaanga.'),
          computer: words('A live scores page can pause calls when too many scores arrive after the next ball.',
            'Live score page la adutha ball potta apram dhaan neraya score varudhu na konja neram call-a niruthalaam.'),
        },
      },
    ],
  },
  {
    title: 'Which results count?',
    types: [
      {
        id: 'count', name: 'Keep the last four', tech: 'Count-based window',
        good: {
          shop: words(
            'Jaya keeps just the last four marks. The first two prints look good. The third misses its tail. The fourth looks good. When the fifth tail goes missing, the oldest good mark drops off. Now two of the last four are bad, so Jaya stops.',
            'Jaya kadaisi naalu kuri mattum vechukkuraanga. Mudhal rendu print nallaa irukku. Moonaavadhula thogai illa. Naalaavadhu nallaa irukku. Anjaavadhulayum thogai varala. Ippo mudhal nalla print oda kuri poidudhu. Kadaisi naalula rendu mosam, so Jaya niruthuranga.'),
          computer: words(
            'The breaker keeps the last four results. Two photos arrive, then an error, then a photo. The fifth call fails and pushes the oldest success out. Two of the last four calls failed. That is half, so the breaker opens.',
            'Breaker kadaisi naalu result-a mattum vechukkum. Rendu photo, oru error, apram oru photo. Anjaavadhu call fail aagudhu. Mudhal success ippo kanakkula illa. Kadaisi naalula rendu failure. Paadhi aayiduchu, so breaker open aagudhu.'),
        },
        bad: {
          shop: words(
            'Two peacocks have no tails. No more bags come for a while. Imran fixes the press. The next two prints look perfect. But Jaya still has the two old marks. Half of her four marks are bad, so she stops a working press.',
            'Rendu mayilukku thogai illa. Konja neram pai edhuvum varala. Imran press-a sari pannittaanga. Adutha rendu print super. Aana pazhaya rendu kuriyum Jaya kitta innum irukku. Naalula paadhi mosam, so nallaa odura press-a Jaya niruthuraanga.'),
          computer: words(
            'Two calls fail. While no one asks for photos, the service recovers. The next two calls work. The two old errors still count because no new results have pushed them out. Half of the four calls failed, so the breaker opens just after the recovery.',
            'Rendu call fail. Yaarum photo kekkaadha nerathula service sari aagiduchu. Adutha rendu call-um success. Innum naalu result dhaan irukku. Adhanaala pazhaya rendu error-um kanakkula irukku. Naalula paadhi fail, so service sari aanadhum breaker open aagudhu.'),
        },
        gain: {
          shop: words('Jaya always knows how many spaces to keep because each new mark replaces the oldest one.',
            'Idam niranjadhum mudhal kuriya eduthuttu pudhusa onnu podalaam. Jaya-ku evlo idam venumnu theriyum.'),
          computer: words('Once the window fills, the breaker compares the same number of results each time.',
            'Window full aana apram ovvoru thadavaiyum ore alavu result-a vechu breaker kanakku paakkum.'),
        },
        cost: {
          shop: words('Even a long break leaves old marks in place until more bags come through.',
            'Evlo neram gap vittaalum adutha pai varra varaikkum pazhaya kuri appadiye irukkum.'),
          computer: words('A quiet spell leaves old errors in the count even after the service recovers.',
            'Call varalanaa service sari aana apramum pazhaya error kanakkula irukkum.'),
        },
        when: {
          shop: words('Bags arrive at a steady pace, so the last four prints are still fresh.',
            'Pai regular-a vandhutte irukkum, kadaisi naalu print-um ippo vandhadhaa irukkum na.'),
          computer: words('Requests keep coming, so new results push old ones out of the count quickly.',
            'Request vandhutte irukku, pudhu result seekirame pazhaya result-a veliya thallidum na.'),
        },
        real: {
          shop: words('At cricket practice, the bowler checks how many of the last six balls hit the stumps.',
            'Cricket practice la bowler kadaisi aaru ball la ethana stump la pattudhunu paappaanga.'),
          computer: words('A busy search site can watch the last hundred calls to see how often searches fail.',
            'Busy-aana search site kadaisi nooru call-a paathu evlo thadava search fail aachunu kanakku paakkalaam.'),
        },
      },
      {
        id: 'time', name: 'Keep the last ten seconds', tech: 'Time-based window',
        good: {
          shop: words(
            'Jaya needs four prints in the last 10 seconds to decide. Two tails go missing. While Imran fixes the press, Jaya wipes off each mark when it is 10 seconds old. Four good prints come back close together. No old marks remain, so Jaya keeps going.',
            'Kadaisi 10 second la naalu print vandhaa dhaan Jaya mudivu pannuvaanga. Rendu thogai varala. Imran press-a sari pannumbodhu ovvoru kuriyaiyum 10 second aanadhum Jaya azhichiduraanga. Aduthu naalu print nallaa vandhudhu, ellaam aduthaduthu. Pazhaya kuri illa, so Jaya niruthala.'),
          computer: words(
            'Two calls fail. The service recovers during a quiet spell. Each error leaves the count after 10 seconds. Four good photos then arrive within 10 seconds. The breaker now has the four results it needs, with no errors, so it stays closed.',
            'Rendu call fail. Call varaadha nerathula service sari aagudhu. Ovvoru error-um 10 second aanaa kanakkula irundhu poidum. Apram 10 second-kulla naalu nalla photo varudhu. Ippo thevaiyaana naalu result irukku, error illa. Breaker closed-a irukku.'),
        },
        bad: {
          shop: words(
            'All four peacocks have tails missing, but the prints come back 12 seconds apart. Jaya wipes off each mark after 10 seconds, before she can add the next one. She never gets four marks together, so her rule never stops the press.',
            'Naalu mayilukkum thogai illa. Aana 12 second-ku oru print dhaan varudhu. Ovvoru kuriyaiyum 10 second aanadhum Jaya azhichiduraanga. Adutha print innum varala. Naalu kuri onnaa serave illa. Indha kanakkupadi press nikkave illa.'),
          computer: words(
            'Four calls fail, one every 12 seconds. Each error drops out of the last 10 seconds before the next one arrives. The breaker sees at most one result at a time. It needs four to decide, so it stays closed.',
            'Naalu call fail, 12 second-ku onnu. Adutha error varradhukkulla pazhaya error kadaisi 10 second kanakkula irundhu poidudhu. Breaker kitta oru nerathula maximum oru result dhaan. Mudivu panna naalu venum, so closed-a irukku.'),
        },
        gain: {
          shop: words('Old marks disappear with time, even if Jaya has no new bags to print.',
            'Jaya kitta pudhu pai illaatiyum neram aagumbodhu pazhaya kuri marainjudum.'),
          computer: words('Old errors drop out on their own, so a past outage stops affecting new decisions.',
            'Pazhaya error thaanaave kanakkula irundhu poidum. Munnaadi service ninnadhu ippo edukkura mudiva baadhikkaadhu.'),
        },
        cost: {
          shop: words('On a quiet day the marks may disappear before Jaya has enough to decide.',
            'Vela kammiyaa irundhaa Jaya mudivu panna podhumaana kuri seruradhukkulla pazhaya kuri poidalaam.'),
          computer: words('A short window can lose results too quickly to reach the minimum number of calls.',
            'Window romba chinnadhaa irundhaa minimum call seruradhukkulla pazhaya result poidalaam.'),
        },
        when: {
          shop: words('Many bags arrive together and Jaya cares most about how the press is working now.',
            'Neraya pai onnaa varudhu, Jaya-ku press ippo eppadi odudhunu paakkanum na.'),
          computer: words('There are enough calls to judge how the service has worked in the last few seconds.',
            'Kadaisi konja second la service eppadi vela senjudhunu paakka podhumaana call irundhaa.'),
        },
        real: {
          shop: words('At a rain gauge in a village, you check how much rain fell in the last hour.',
            'Oorla mazhai alakkura karuvila kadaisi oru mani nerathula evlo mazhai penjudhunu paappa.'),
          computer: words('A busy video site can check what share of its video starts failed in the last minute.',
            'Neraya per paakkura video site la kadaisi oru nimishathula evlo percent video start aagala nu paakkalaam.'),
        },
      },
    ],
  },
  {
    title: 'How much proof do we need to start again?',
    types: [
      {
        id: 'one', name: 'Try one first', tech: 'Single half-open probe',
        good: {
          shop: words(
            'Imran fixes the press during a 6-second pause. When the time is up, Jaya sends just the next bag to see how it comes out. The peacock has its whole tail. One good print is enough, so she sends bags as usual again.',
            '6 second gap la Imran press-a sari pannittaanga. Time mudinjadhum Jaya adutha oru paiya mattum anuppi paakkuraanga. Mayilukku thogai muzhusaa vandhudhu! Oru nalla print podhum, so Jaya pazhaiyapadi pai anuppuraanga.'),
          computer: words(
            'The photo service recovers during a 6-second pause. The breaker lets the next real call through as a test. This is the half-open state. A good photo comes back. One success is enough to close the breaker, so calls go through as usual.',
            '6 second gap la photo service sari aagudhu. Breaker adutha nijamaana call-a mattum test panna vidudhu. Idhuku peru half-open. Nalla photo varudhu. Oru success podhum, breaker close aagudhu. Ippo pazhaiyapadi call pogudhu.'),
        },
        bad: {
          shop: words(
            'After the 6-second pause, Jaya tries one bag. The tail looks perfect, so she starts sending bags as usual. But the next two come back without tails. That first good print was lucky. Two misses in a row make her stop again.',
            '6 second gap apram Jaya oru pai anuppi paakkuraanga. Thogai super, so pazhaiyapadi anuppa aarambikkuraanga. Aana adutha rendu pai layum thogai illa. Mudhal print mattum edho nallaa vandhuduchu. Aduthaduthu rendu miss, Jaya thirumba niruthuraanga.'),
          computer: words(
            'After 6 seconds the test call works. The breaker closes, even though the photo service is still having trouble. The next two calls both fail. Two errors in a row open the breaker again. One good photo let those two calls through.',
            '6 second apram test call success. Photo service la innum problem irundhaalum breaker close aagudhu. Adutha rendu call-um fail. Aduthaduthu rendu error, breaker thirumba open aagudhu. Oru photo nallaa vandhadhaala dhaan andha rendu call-um ulla pochu.'),
        },
        gain: {
          shop: words('One good tail lets Jaya get back to work as soon as she sees it.',
            'Oru thogai nallaa vandhadha paatha udane Jaya thirumba vela aarambikkalaam.'),
          computer: words('A healthy service can start taking normal calls again after just one good reply.',
            'Service sari aanaa ore oru nalla reply vandhadhum pazhaiyapadi call vaangalaam.'),
        },
        cost: {
          shop: words('A single good print can fool Jaya when the press still misses some tails.',
            'Press innum sila thogaiya vittuttaa kooda ore oru nalla print paathu Jaya emaandhudalaam.'),
          computer: words('One lucky reply can bring calls back to a service that still fails often.',
            'Edho oru reply nallaa vandhaa adikkadi fail aagura service-kku thirumba call pogalaam.'),
        },
        when: {
          shop: words('A fresh print usually tells Jaya straight away whether the repair has worked.',
            'Pudhu print onnu paathaale press sari aayiduchaanu Jaya-ku theriyum na.'),
          computer: words('Calls are rare and waiting for several good replies would keep the test going too long.',
            'Call appappo dhaan varum, neraya nalla reply-ku wait panninaa test romba neram pogum na.'),
        },
        real: {
          shop: words('After fixing a puncture at a cycle stand, the mechanic takes one short ride before handing the cycle back.',
            'Cycle stand la puncture ottina apram mechanic oru chinna round ottip paathuttu cycle-a thirumba kuduppaanga.'),
          computer: words('A travel site lets one hotel search through after a pause and resumes normal searches if it works.',
            'Travel site konja neram niruthittu oru hotel search-a vidum. Adhu sariyaa vandhaa pazhaiyapadi search pannalaam.'),
        },
      },
      {
        id: 'several', name: 'Check more than one', tech: 'Multiple half-open probes',
        good: {
          shop: words(
            'Jaya wants two good prints this time. After 6 seconds she tries the next two bags. The first peacock has a fine tail. The second has none. Jaya pauses again and sets the next bag aside. One lucky print could not fool her.',
            'Indha thadava Jaya-ku rendu nalla print venum. 6 second apram adutha rendu paiya anuppi paakkuraanga. Mudhal mayilukku azhagaa thogai irukku. Rendaavadhukku illa. Jaya thirumba niruthittu adutha paiya thaniya vekkuraanga. Oru print-a paathu mattum Jaya emaarala.'),
          computer: words(
            'After 6 seconds the breaker lets through two test calls. Both must work before it closes. The first returns a photo, the second an error. The breaker opens again, so the next call gets an error without reaching the troubled service.',
            '6 second apram breaker rendu test call-a vidudhu. Rendum success aanaa dhaan close aagum. Mudhal call-ku photo, rendaavadhukku error. Breaker thirumba open aagudhu. Adutha call service kitta pogaamale error varudhu.'),
        },
        bad: {
          shop: words(
            'Imran has fixed the press. After the 6-second pause the first test print looks perfect. Jaya needs two, but no more bags come for a long time. Only when the next bag arrives and comes back with its tail can she finish the test.',
            'Imran press-a sari pannittaanga. 6 second gap apram mudhal test print super. Jaya-ku rendu venum, aana romba neram vera pai varala. Kadaisiyaa adutha pai vandhu adhula thogaiyum sariyaa vandha apram dhaan Jaya test-a mudikkuraanga.'),
          computer: words(
            'The service is ready. After 6 seconds the first test call works. Nobody asks for another photo for a long time. The breaker stays half-open because it needs two real calls to succeed. Only the next good reply lets it close.',
            'Service ready. 6 second apram mudhal test call success. Romba neram vera yaarum photo kekkala. Rendu call vandhu rendum success aaganum, so breaker half-open la irukku. Adutha nalla reply vandhadhum dhaan close aagudhu.'),
        },
        gain: {
          shop: words('A second print can catch a missing tail before Jaya sends more bags.',
            'Jaya innum pai anuppuradhukku munnaadiye rendaavadhu print la thogai varalainu therinjidalaam.'),
          computer: words('More than one test gives a patchy service another chance to show its faults.',
            'Appappo fail aagura service la oru test la theriyaadha problem adutha test la theriyalaam.'),
        },
        cost: {
          shop: words('With few bags coming in, even a good press can take time to pass both tests.',
            'Pai kammiyaa vandhaa nalla press kooda rendu test mudikka time aagum.'),
          computer: words('The breaker stays half-open longer when there are too few calls to finish the test.',
            'Test mudikka podhumaana call varalanaa breaker romba neram half-open la irukkum.'),
        },
        when: {
          shop: words('The press sometimes makes a perfect peacock just before it misses another tail.',
            'Press la oru mayil super-a vandhuttu adutha mayilukku thogai varaama pogudhu na.'),
          computer: words('The service can work once and fail again, and new calls come often enough to test.',
            'Service oru thadava vela senju aduthu fail aagalaam, test pannavum adikkadi call varum na.'),
        },
        real: {
          shop: words('At a sweet stall, the cook tastes two laddus from different trays before putting the batch out for sale.',
            'Sweet kadai la vikka vekkura munnaadi master vera vera tray la irundhu rendu laddu saapittup paappaanga.'),
          computer: words('A file sharing site can wait for two successful uploads before allowing the usual flow again.',
            'File share pannura site la rendu upload sariyaa mudinja apram dhaan pazhaiyapadi ella upload-aiyum vidalaam.'),
        },
      },
    ],
  },
  {
    title: 'What else can help?',
    types: [
      {
        id: 'fallback', name: 'Use a second choice', tech: 'Fallback',
        good: {
          shop: words(
            'The order has a tick beside “Plain is fine”. While the press rests, Jaya takes three clean bags from the shelf and packs them without a peacock. The buyer still gets bags. The spoiled prints stay out of the pack.',
            'Order la “Padam illaattiyum paravaalla” nu tick pannirukkaanga. Press-ku gap vittirukkumbodhu Jaya shelf la irukkura moonu nalla paiyaiyum eduthu mayil podaamale pack pannuraanga. Vaanguravangalukku pai kedaikkudhu. Print veenaana paiya pack la serkkala.'),
          computer: words(
            'The breaker is open. Three photo calls stop at the page server. It already has a grey picture symbol, so it can fill those spaces straight away. Three symbols appear. No new call reaches the photo service.',
            'Breaker open-a irukku. Moonu photo call-um page server kittaye nikkudhu. Server kitta erkanave grey colour la oru icon irukku. Adha vechu andha idatha udane nirappudhu. Moonu icon theriyudhu. Photo service-ku pudhu call pogala.'),
        },
        bad: {
          shop: words(
            'This order shows a peacock and says “Peacock only”. The press is resting. Jaya holds up a plain bag beside the order. The cloth is fine, but the bird is missing. The bag goes back on the shelf and the pack stays empty.',
            'Indha order la mayil padam pottu “Mayil dhaan venum” nu irukku. Press-ku ippo gap. Jaya oru verum paiya order pakkathula vechu paakkuraanga. Thuni nallaa irukku, aana mayil illaye! Pai thirumba shelf-ku pogudhu. Pack innum kaali.'),
          computer: words(
            'Someone wants to know the colour of a shirt. The breaker blocks the photo call, so the page shows the same grey symbol. It fills the space but gives no clue about the shirt. Is it blue or green? The page cannot tell you.',
            'Sattai enna colour nu oruthanga paakkuraanga. Breaker photo call-a thadukkudhu, so page la adhe grey colour padam varudhu. Idam niranjiduchu, aana sattai blue-aa green-aa? Page-a paathu solla mudiyala.'),
        },
        gain: {
          shop: words('A plain bag can still meet the order when the buyer has agreed to it.',
            'Vaanguravanga sari nu sollirundhaa padam illaadha paiya vechum order-a mudikkalaam.'),
          computer: words('The page can show a useful second choice without waiting for the service to recover.',
            'Service sari aagura varaikkum wait pannaama page la vera edhaavadhu use aagura maadhiri kaattalaam.'),
        },
        cost: {
          shop: words('A buyer who asked for the bird cannot use a plain bag for that order.',
            'Mayil dhaan venumnu kettavangalukku andha order-ku verum pai kudukka mudiyaadhu.'),
          computer: words('A grey symbol fills the space but cannot show the colour or design.',
            'Grey colour padam vechu idatha nirappalaam. Adhula poruloda colour-um design-um theriyaadhu.'),
        },
        when: {
          shop: words('The buyer needs something to carry things in and the picture is just for fun.',
            'Vaanguravangalukku saamaan eduthuttu poga pai venum, padam summa azhagukku dhaan na.'),
          computer: words('People can still use the page and can see which information is missing.',
            'Endha detail varalainu makkalukku theriyum, adhu illaama kooda page-a use panna mudiyum na.'),
        },
        real: {
          shop: words('At a wedding lunch, guests who are happy with rice get it when the chapatis run out.',
            'Kalyana saappaattula chapathi theendhuduchuna saadham podhum nu solravangalukku saadham poduvaanga.'),
          computer: words('A music app can show a song title and a simple note symbol when the album cover is missing.',
            'Album cover varalanaa music app paattu peraiyum oru chinna music note-aiyum kaattalaam.'),
        },
      },
      {
        id: 'bulkhead', name: 'Keep one place for each job', tech: 'Bulkhead',
        good: {
          shop: words(
            'Jaya has two carrying boards. She keeps one for peacocks and one for lotuses. A bag is still at the slow peacock press when a lotus bag arrives. It can go straight to the lotus press on its own board and comes back first.',
            'Pai eduthuttu poga Jaya kitta rendu palagai irukku. Onnu mayilukku, innonnu thaamaraikku. Mayil poda late aagudhu. Andha pai innum press la irukkumbodhu thaamarai poda oru pai varudhu. Adhukku thani palagai irukku, so neraa thaamarai press-ku poi mudhalla thirumbi varudhu.'),
          computer: words(
            'The page server has two workers. One handles photo calls and the other handles prices. A slow photo call is still running when a price call comes in. The price worker is free, so the price appears before the photo.',
            'Page server la rendu worker. Onnu photo call-ku, innonnu price-ku. Photo vara late aagudhu. Andha call innum mudiyala, adhukkulla price call varudhu. Price worker free-a irukku, so photo vara munnaadiye price theriyudhu.'),
        },
        bad: {
          shop: words(
            'Two bags arrive together, both for peacocks. Jaya sends the first on the peacock board. The other board sits empty because it belongs to the lotus press. No lotus bag comes. Jaya has to put the second peacock bag aside.',
            'Mayil poda rendu pai onnaa varudhu. Jaya mudhal paiya mayil palagai la anuppuraanga. Innoru palagai thaamaraikku vechadhu. Thaamarai poda oru pai kooda varala. Palagai summa irundhaalum rendaavadhu mayil paiya Jaya thaniyaa eduthu vekkuraanga.'),
          computer: words(
            'Two photo calls arrive together. The first takes the only photo worker. The second gets an error at once because there is no free photo worker. No price call comes in, so the other worker sits idle while one photo stays missing.',
            'Rendu photo call onnaa varudhu. Photo-ku ore worker, adhu mudhal call-a eduthukkudhu. Vera photo worker illa, so rendaavadhu call-ku udane error. Price call edhuvum varala. Innoru worker summa irukku, aana oru photo varala.'),
        },
        gain: {
          shop: words('Even when peacocks take a long time, a lotus bag has its own way through.',
            'Mayil poda evlo late aanaalum thaamarai paiya anuppa thani palagai irukku.'),
          computer: words('Slow photo calls cannot take the worker that the page needs for prices.',
            'Photo call evlo slow aanaalum price-ku vecha worker-a adhaala edukka mudiyaadhu.'),
        },
        cost: {
          shop: words('One board can sit empty even when Jaya needs another for the busy press.',
            'Oru press-ku innum oru palagai venumbodhu kooda innoru palagai summa irukkalaam.'),
          computer: words('A new call can fail even with a free worker reserved for another job.',
            'Vera velaikku vecha worker free-a irundhaalum pudhu call fail aagalaam.'),
        },
        when: {
          shop: words('Lotus orders must keep moving even if the peacock press slows down.',
            'Mayil press slow aanaalum thaamarai order nikkaama poganum na.'),
          computer: words('One slow service could use up all the workers that other calls also need.',
            'Oru service slow aanaa matha call-kum thevaiyaana ella worker-aiyum adhuve eduthukkalaam na.'),
        },
        real: {
          shop: words('At a bank, one counter handles pensions while another handles deposits, so a long deposit queue cannot take both.',
            'Bank la oru counter pension-ku, innonnu deposit-ku. Deposit panna periya line irundhaalum rendu counter-aiyum edukka mudiyaadhu.'),
          computer: words('A hospital website can keep workers for booking visits separate from those busy sending large reports.',
            'Hospital website la appointment book panna thani worker vechaa periya report anuppura vela adha eduthukkaadhu.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((group) => group.types)
