const words = (en, ta) => ({ en, ta })

export const typesIntro = {
  title: 'Which clock runs, and when do we try again?',
  text: words(
    'A clock can time one part, one try or the whole job. Use several together. A fresh clock for the next piece cannot stop a slow trickle. The clock for the whole job can. If another try is safe, choose a gap. You can mix a growing gap with a random wait.',
    'Oru pagudhikku, oru try-ku, illa moththa velaikkum time paakkalaam. Moonaiyum serthum use pannalaam. Konjam konjama vandhaa ovvoru thadavaiyum clock thirumba odum. Appo eppo niruthuradhu? Moththa time mudinjadhum niruthalaam. Thirumba kekkuradhu safe na evlo gap vidalaamnu paaru. Gap-a koottitte poi kooda random-a konjam time serkkalaam.'),
}

export const typeGroups = [
  {
    title: 'Which part is stuck?',
    types: [
      {
        id: 'pool', name: 'Wait for a free megaphone', tech: 'Pool timeout',
        good: {
          shop: words(
            'Blue’s captain is using the only megaphone. Meena gives herself 2 seconds to get it. After 1 second Blue puts it down. Meena picks it up with a second to spare and can now call Ravi.',
            'Ore oru megaphone. Adhu Blue captain kitta irukku. Meena 2 second paakkalaamnu nikkuranga. 1 second la Blue captain adha keezha vechadhum Meena eduthukkuraanga. Innum oru second irukku. Ippo Ravi-a koopidalaam.'),
          computer: words(
            'The app keeps one connection ready to share. A photo is using it, so the next task waits up to 2 seconds to borrow it. The photo finishes after 1 second. The waiting task gets the connection and can send its question.',
            'App kitta share panna oru connection irukku. Adhula photo vandhuttu irukku. Adutha velaikku connection kedaikka 2 second varaikkum wait pannalaam. 1 second la photo vandhuduchu. Ippo connection kedaichudhu, kelviya anuppalaam.'),
        },
        bad: {
          shop: words(
            'Blue needs the megaphone for 3 seconds today. Meena gives up waiting at 2 seconds. When Blue finally puts it down, Meena’s hands are already back by her sides. Ravi never hears a question from her.',
            'Innaikku Blue captain-ku megaphone 3 second venum. Meena 2 second la wait pannuradha niruthuranga. Blue captain adha keezha vekkumbodhu Meena kaiya irakkittaanga. Ravi kitta edhuvum kekkala.'),
          computer: words(
            'The photo takes 3 seconds to finish. The next task waits only 2 seconds for the shared connection. It stops before it can send anything. The connection comes free a second later, but there is nobody left waiting for it.',
            'Photo vara 3 second aagudhu. Adutha velaikku connection kedaikka 2 second thaan wait pannum. Edhuvum anuppaama ninnuduchu. Oru second kazhichu connection free aagudhu. Ippo yaarum wait pannala.'),
        },
        gain: {
          shop: words(
            'Meena can put her hand down because she knows how long to wait.',
            'Evlo neram paakkanumnu theriyum, so Meena kaiya irakkidalaam.'),
          computer: words(
            'Even if every connection stays busy, the next task can stop waiting on time.',
            'Ella connection-um busy naalum adutha vela nerathukku wait pannuradha niruthalaam.'),
        },
        cost: {
          shop: words(
            'If Blue takes a little longer, Meena misses her turn without asking anything.',
            'Blue captain konjam late panninaa Meena kelvi kekkaamale chance poidum.'),
          computer: words(
            'A task can fail before sending anything, even if the server is ready.',
            'Server ready-a irundhaalum edhuvum anuppuradhukku munnaadiye vela fail aagalaam.'),
        },
        when: {
          shop: words(
            'Several captains share one megaphone and each has other things to do before warm-up.',
            'Ore megaphone-a neraya captain use pannuranga, warm up munnaadi vera velaiyum irukku na.'),
          computer: words(
            'Many tasks share a small pool, so borrowing a connection can take time.',
            'Neraya velaikku chinna pool-a share pannumbodhu connection kedaikka late aagalaam.'),
        },
        real: {
          shop: words(
            'At a school, you wait two minutes for the only skipping rope before choosing another game.',
            'School la ore skipping rope. Rendu nimisham paathuttu kedaikkalanaa vera game aadalaam.'),
          computer: words(
            'A travel app waits for a free connection before fetching the next photo of a hotel.',
            'Travel app adutha hotel photo edukka oru connection free aagura varaikkum wait pannudhu.'),
        },
      },
      {
        id: 'connect', name: 'Wait for a wave', tech: 'Connect timeout',
        good: {
          shop: words(
            'Meena raises her hand to catch Ravi’s eye before speaking. She gives him 2 seconds to wave back. After 1 second he looks up from his list and waves. Now she can start asking about Red.',
            'Meena pesuradhukku munnaadi kaiya thookkuranga. Ravi thirumba kai kaatta 2 second paakkuranga. 1 second la Ravi list la irundhu nimirndhu kai kaatturanga. Ippo Red pathi kekkalaam.'),
          computer: words(
            'The phone needs a new connection before it can ask for a platform. It allows 2 seconds to open one. The server answers the opening signal after 1 second. With the connection ready, the phone can send the train number.',
            'Platform kekka phone-ku pudhu connection venum. Adha open panna 2 second irukku. Mudhal signal-ku server 1 second la badhil anuppudhu. Connection ready, ippo train number-a anuppalaam.'),
        },
        bad: {
          shop: words(
            'Ravi is still reading when Meena’s 2 seconds run out. She lowers her hand without calling out. Ravi looks up and waves at 3 seconds. By then she has stopped looking, so he never hears her question.',
            '2 second aagiyum Ravi list-a padichuttu irukkaanga. Meena edhuvum kekkaama kaiya irakkuranga. 3 second la Ravi nimirndhu kai kaatturanga. Meena ippo andha pakkam paakkala. Kelviyum kekkala.'),
          computer: words(
            'The opening signal goes out, but the answer takes 3 seconds. The phone stops trying to connect after 2 seconds. The late signal cannot open that abandoned connection. The phone never sends its train number on this try.',
            'Mudhal signal pogudhu, badhil vara 3 second aagudhu. Phone 2 second la connect pannuradha niruthudhu. Late-a vandha signal vechu andha connection-a ippo open panna mudiyadhu. Indha thadava train number pogala.'),
        },
        gain: {
          shop: words(
            'A short wait for a wave leaves Meena time to get ready to play.',
            'Kai kaatturaangala nu konjam neram paathaa Meena-ku aada ready aaga time irukkum.'),
          computer: words(
            'A slow start cannot use up all the time set aside for the answer.',
            'Aarambame slow naalum badhilukku vecha neram moththamum adhulaye pogaadhu.'),
        },
        cost: {
          shop: words(
            'Meena can miss a wave if Ravi needs another second to finish reading.',
            'Ravi padichu mudikka innum oru second aanaa Meena kai kaatturadha miss pannalaam.'),
          computer: words(
            'A short limit can cut off a connection that just needed a little longer.',
            'Limit romba kammi na innum konjam nerathula ready aagura connection-um poidum.'),
        },
        when: {
          shop: words(
            'The ground is noisy and Meena needs to see Ravi looking before she speaks.',
            'Ground la satham adhigam, Ravi paakkuraangalaanu paathuttu Meena pesanum na.'),
          computer: words(
            'A new connection must open before you can send even the first question.',
            'Mudhal kelviye anuppa pudhu connection open aaganum na.'),
        },
        real: {
          shop: words(
            'At a busy tea stall, you raise your hand and wait for a nod before calling out your order.',
            'Tea kadai la kootam irundhaa kaiya thookkuva. Kadaikaaranga thalai aattina apram order solluva.'),
          computer: words(
            'A phone opening an exam results site limits how long it waits to connect before asking for marks.',
            'Exam result site la mark kekka munnaadi phone connect aaga evlo neram wait pannanumnu limit irukku.'),
        },
      },
      {
        id: 'write', name: 'Get the words out', tech: 'Write timeout',
        good: {
          shop: words(
            'Meena splits her question into two parts. She gets “Red” out in 1.5 seconds. She has another 2 seconds to say “Court?” That takes 1.5 seconds too. Ravi hears both parts even though the whole question takes 3 seconds.',
            'Meena kelviya rendaa pirikkuranga. “Red” solla 1.5 second. “Court?” nu kekka pudhusa 2 second irukku. Adhukkum 1.5 second aagudhu. Moththam 3 second aanaalum Ravi-ku rendum kekkudhu.'),
          computer: words(
            'The phone sends its question in two pieces. Each piece has 2 seconds to go out. The first takes 1.5 seconds. The next gets its own turn and takes another 1.5 seconds. Both go out in 3 seconds without hitting either limit.',
            'Phone kelviya rendaa pirichu anuppudhu. Ovvoru pagudhikkum 2 second irukku. Mudhal pagudhi poga 1.5 second. Adutha pagudhikkum pudhusa time kedaikkudhu, adhukkum 1.5 second. Moththam 3 second la rendum limit-kulla poidudhu.'),
        },
        bad: {
          shop: words(
            'Meena says “Red” in 1.5 seconds and starts coughing. She cannot get the next word out in the 2 seconds she allows for it. At 3.5 seconds she stops trying to speak. Ravi heard a name but no question.',
            'Meena 1.5 second la “Red” nu sonna udane irumal varudhu. Adutha 2 second la avangalaala adutha vaartha solla mudiyala. 3.5 second la pesuradha niruthuranga. Ravi-ku peru mattum kettudhu, kelvi kekkala.'),
          computer: words(
            'The first piece goes out in 1.5 seconds. The next gets stuck because the phone cannot send more data. After waiting 2 seconds for that piece, the phone stops at 3.5 seconds. The first piece has already left the phone.',
            'Mudhal pagudhi 1.5 second la poidudhu. Phone-aala innum data anuppa mudiyala, aduthadhu maattikkudhu. Adhukku 2 second wait pannittu 3.5 second la phone niruthudhu. Mudhal pagudhi erkanave veliya pochu.'),
        },
        gain: {
          shop: words(
            'Meena can take a breath because each word gets its own stretch of time.',
            'Ovvoru vaarthaikkum thaniya time irukku, Meena moochu vittuttu pesalaam.'),
          computer: words(
            'A long message can go through as long as each piece goes out in time.',
            'Ovvoru pagudhiyum nerathukku ponaa periya message-a konjam konjama anuppalaam.'),
        },
        cost: {
          shop: words(
            'If Meena stops halfway, Ravi has only a name to go on.',
            'Meena paadhiyila niruthinaa Ravi kitta team peru mattum thaan irukkum.'),
          computer: words(
            'If sending stops halfway, part of the question may already be on its way.',
            'Anuppumbodhu fail aanaalum kelviyila konjam erkanave poirukkalaam.'),
        },
        when: {
          shop: words(
            'A long question comes in parts and a pause can stop Meena halfway.',
            'Periya kelviya konjam konjama kekkumbodhu Meena paadhiyila nikka vaaippu irundhaa.'),
          computer: words(
            'An upload could stall while sending a piece, even after a quick start.',
            'Upload vegama aarambichaalum oru pagudhiya anuppumbodhu nikka vaaippu irundhaa.'),
        },
        real: {
          shop: words(
            'At a post office, you pass bundles through a narrow slot and stop if one stays stuck.',
            'Post office la chinna ottai vazhiya kattu katta kuduppa. Oru kattu maattikittaa niruthuva.'),
          computer: words(
            'A student sends a large video to a class website and limits the wait for each piece to go out.',
            'Oru student class website-ku periya video anuppuranga. Ovvoru pagudhiyum poga evlo neram wait pannanumnu limit vekkuraanga.'),
        },
      },
      {
        id: 'read', name: 'Listen for the next word', tech: 'Read timeout',
        good: {
          shop: words(
            'Meena gives Ravi 2 seconds for each word. She hears “Court” after 1.5 seconds and starts counting again. Another 1.5 seconds later she hears “2”. The answer took 3 seconds, but neither silence was too long.',
            'Meena ovvoru vaarthaikkum 2 second kudukkuranga. 1.5 second la “Court” nu kettadhum thirumba enna aarambikkuranga. Innum 1.5 second la “2” nu kekkudhu. Badhil vara 3 second aachu. Naduvula engayum romba gap illa.'),
          computer: words(
            'The phone waits up to 2 seconds for the next piece of a reply. The first arrives after 1.5 seconds and starts a fresh wait. The second arrives 1.5 seconds later. The whole reply takes 3 seconds and still gets through.',
            'Reply oda adutha pagudhikku phone 2 second varaikkum wait pannum. 1.5 second la mudhal pagudhi vandhadhum clock thirumba odudhu. Aduthu 1.5 second la innonnu varudhu. Moththam 3 second aanaalum full reply kedaichudhu.'),
        },
        bad: {
          shop: words(
            'Ravi says “Court” after 1.5 seconds and drops the list. While he picks it up, Meena’s next 2 seconds run out. At 3.5 seconds she stops listening. He says “2” at 4 seconds, too late for her to hear it.',
            '1.5 second la Ravi “Court” nu solraanga. List keezha vizhudhu. Adha edukkuradhukkulla Meena kudutha adutha 2 second mudinjudhu. 3.5 second la Meena vera pakkam thirumbittaanga. 4 second la Ravi sonna “2” avangalukku kekkala.'),
          computer: words(
            'The first piece arrives after 1.5 seconds. Then the network stalls. The phone waits 2 seconds for the next piece and stops reading at 3.5 seconds. That piece reaches the phone at 4 seconds, too late to finish this reply.',
            '1.5 second la mudhal pagudhi varudhu. Apram network ninnududhu. Adutha pagudhikku phone 2 second wait panni 3.5 second la padikkuradha niruthudhu. 4 second la thaan adhu vandhu serudhu. Ippo reply-a mudikka mudiyala.'),
        },
        gain: {
          shop: words(
            'Meena can hear a long answer because the count starts again with each word.',
            'Ovvoru vaartha vandhadhum thirumba ennuradhaala Meena periya badhilaiyum kekkalaam.'),
          computer: words(
            'A long download can finish because each new piece starts a fresh wait.',
            'Ovvoru pagudhi vandhadhum time pudhusa kedaikkum, so periya download-um mudiyalaam.'),
        },
        cost: {
          shop: words(
            'A word now and then can keep Meena listening for a very long time.',
            'Appappo oru vaartha vandhaa romba neram Meena kettutte iruppaanga.'),
          computer: words(
            'A slow trickle keeps restarting this clock, so the whole job needs a separate limit.',
            'Konjam konjama vandhaa indha clock thirumba odum. Moththa velaikkum thani limit venum.'),
        },
        when: {
          shop: words(
            'Ravi reads a long list and Meena needs to notice when he falls silent.',
            'Ravi periya list-a padikkumbodhu satham eppo nikkudhunu Meena paakkanum na.'),
          computer: words(
            'You need to spot a stalled download without cutting off a long, steady one.',
            'Nalla pogura periya download-a niruthaama ninnu pona download-a kandupidikkanum na.'),
        },
        real: {
          shop: words(
            'At a music lesson, you wait for the next line from the teacher before singing it back.',
            'Paattu class la teacher adutha variya paadura varaikkum kaathuttu adha thirumba paaduva.'),
          computer: words(
            'A phone playing a video waits for the next piece and warns you if the gap gets too long.',
            'Phone la video paakkumbodhu adutha pagudhi vara romba late aanaa warning varum.'),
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
          shop: words(
            'Meena gives each call 2 seconds. A drum hides the first answer. When her time runs out, she asks again with a fresh 2 seconds. The drum has stopped, so this time she hears “Court 2” before her watch runs out.',
            'Meena ovvoru thadavaiyum 2 second wait pannuranga. Melam sathathula mudhal badhil kekkala. Time mudinjadhum thirumba kekkuranga. Ippo pudhusa 2 second irukku. Melam ninnuduchu, time mudiyuradhukkulla “Court 2” nu kettuduchu.'),
          computer: words(
            'The phone allows 2 seconds for each try. A reply gets lost on the way back. At 2 seconds the phone asks again and starts a fresh clock. The network is back, so the new answer arrives in 1.5 seconds and the phone shows “2”.',
            'Phone ovvoru try-kum 2 second kudukkudhu. Mudhal reply vazhiyila tholainjudhu. 2 second la phone thirumba kekkudhu, clock pudhusa odudhu. Network vandhuduchu. Ippo 1.5 second la badhil vandhu phone la “2” theriyudhu.'),
        },
        bad: {
          shop: words(
            'Meena allows 1 second per call today. Ravi needs 1.5 seconds to get an answer back to her. She stops listening, rests for 1 second and asks again. Both times she turns away just before Ravi’s answer reaches her.',
            'Innaikku Meena oru thadavaikku 1 second thaan kudukkuranga. Ravi badhil solli adhu kekka 1.5 second aagudhu. Meena thirumbi 1 second gap vittuttu marubadiyum kekkuranga. Rendu thadavaiyum badhil vara konjam munnaadiye thirumbittaanga.'),
          computer: words(
            'Each reply takes 1.5 seconds, but the phone waits only 1 second per try. It pauses for 1 second before trying again. Both replies arrive half a second after their own clocks expire. Two good answers and still no platform number!',
            'Badhil vara 1.5 second aagudhu. Phone oru try-ku 1 second thaan wait pannudhu. 1 second gap vittu thirumba kekkudhu. Rendu reply-um adhoda time mudinju ara second kazhichu varudhu. Rendu badhilum sari, aana platform number innum theriyala!'),
        },
        gain: {
          shop: words(
            'Meena has time to ask again because one missed answer cannot take the whole morning.',
            'Oru badhilukkaaga kaalai fulla kaathirukka vendaam. Meena-ku thirumba kekka neram irukku.'),
          computer: words(
            'A short first wait can leave time for another try after the network recovers.',
            'Mudhal wait chinnadhaa irundhaa network vandhadhum thirumba try panna time irukkum.'),
        },
        cost: {
          shop: words(
            'If Meena turns away too soon, she misses even a clear answer.',
            'Meena seekirame thirumbittaa theliva sonna badhil kooda kekkaadhu.'),
          computer: words(
            'A limit below the usual reply time throws away answers that would have worked.',
            'Vazhakkamaa badhil vara time-a vida limit kammi na nalla badhilum miss aagum.'),
        },
        when: {
          shop: words(
            'A short burst of noise might pass before Meena needs to ask again.',
            'Meena thirumba kekkuradhukkulla satham ninnu pogalaam na.'),
          computer: words(
            'The request is safe to repeat and another try could still finish in time.',
            'Thirumba anuppuradhu safe, innoru try mudikkavum neram irukku na.'),
        },
        real: {
          shop: words(
            'At an apartment door, you wait a little after each knock before deciding whether to knock again.',
            'Flat vaasalla ovvoru thadava thattinadhum konjam paathuttu thirumba thattanuma nu mudivu pannuva.'),
          computer: words(
            'A map app gives each search a short wait so it can repeat a lost request before you leave.',
            'Nee kelamburadhukkulla tholanja request-a thirumba anuppa map app ovvoru search-kum konjam time kudukkudhu.'),
        },
      },
      {
        id: 'total', name: 'Stop at the whistle', tech: 'Overall deadline',
        good: {
          shop: words(
            'The captains have 11 seconds before warm-up. Their first calls clash. Green waits 2 seconds, takes a 1-second break and rolls 6. That puts the next call at 9 seconds. Green hears “3” at 10.5 seconds, just before the whistle.',
            'Warm up vara 11 second irukku. Mudhalla ellarum onna kathittaanga. Green captain 2 second wait panni 1 second gap viduranga. Dice la 6 varudhu. So 9 second la thirumba kekkuranga. 10.5 second la “3” nu kettuduchu. Aduthu whistle!'),
          computer: words(
            'One clock gives the phones 11 seconds for everything. The first wave fails. Phone 3 uses 2 seconds waiting, then 1 second plus 6 extra seconds before trying again. It sends at 9 seconds and gets “3” at 10.5 seconds. All three tickets show platforms.',
            'Ellathukkum serthu ore clock, 11 second. Mudhal thadava moonum fail. Phone 3 mudhalla 2 second wait pannudhu. Apram 1 second kooda extra 6 second gap. 9 second la thirumba anuppudhu, 10.5 second la “3” varudhu. Moonu ticket layum platform theriyudhu.'),
        },
        bad: {
          shop: words(
            'This time warm-up starts in 8 seconds. The captains get the same rolls. Red and Blue hear their answers, but Green is counting down to a call at 9 seconds. The whistle cuts that count short. Green starts stretching with a blank space.',
            'Ippo warm up-ku 8 second thaan. Dice la adhe number varudhu. Red-kum Blue-kum badhil kettuduchu. Green captain 9 second la kekka ennittu irukkanga. Adhukkulla whistle adichuduchu. Paper la idam kaali, Green captain stretch panna aarambikkuranga.'),
          computer: words(
            'The phones now have 8 seconds altogether. The same gaps put the last retry at 9 seconds. Phones 1 and 2 get their answers. Phone 3 reaches the deadline while it is still waiting to retry. Its ticket opens with a question mark.',
            'Ippo moththam 8 second thaan. Adhe gap vittaa kadaisi retry 9 second la thaan varum. Phone 1, 2-ku badhil varudhu. Phone 3 retry panna kaathirukkumbodhe time mudinjidudhu. Ticket la kelvi kuri theriyudhu.'),
        },
        gain: {
          shop: words(
            'Everyone can start stretching together because even the breaks count towards the finish time.',
            'Gap-um serthu time paakkuradhaala ellarum onna stretch panna aarambikkalaam.'),
          computer: words(
            'The ticket opens on time because the last retry cannot push the deadline back.',
            'Kadaisi retry-aala deadline-a thalli poda mudiyadhu. Ticket nerathukku theriyum.'),
        },
        cost: {
          shop: words(
            'Green may have to start warming up without knowing which court to use.',
            'Endha court nu theriyaamale Green captain warm up panna vendi varalaam.'),
          computer: words(
            'A retry that could have worked may never start because the overall time runs out.',
            'Moththa time mudinjudhaa vela seiya vaaippulla retry kooda aarambikkaadhu.'),
        },
        when: {
          shop: words(
            'Warm-up must start together even if one captain still needs a court number.',
            'Oru captain-ku court number varalanaalum ellarum onna warm up aarambikkanum na.'),
          computer: words(
            'The user needs the ticket on time even if one detail is missing.',
            'Oru vivaram illaatiyum ticket nerathukku venum na.'),
        },
        real: {
          shop: words(
            'At a railway station, you stop looking for snacks when it is time to board the train.',
            'Railway station la snacks thedittu irundhaalum train era neram aanaa theduradha niruthiduva.'),
          computer: words(
            'A ticket screen gives all its lookups one end time so a slow platform check cannot hide the ticket.',
            'Platform check slow aanaalum ticket theriyanum. Adhanaala ticket screen la ella kelvikkum ore mudivu neram.'),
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
          shop: words(
            'One drumbeat covers Ravi’s reply. Meena listens for 2 seconds and calls again the moment her wait ends. The beat is over. Ravi reads the same list and she hears “Court 2” without taking an extra break.',
            'Melam adichadhula Ravi sonnadhu kekkala. Meena 2 second paathuttu udane thirumba koopiduranga. Ippo melam ninnuduchu. Ravi adhe list-a paathu solraanga. Extra gap vidaamale Meena-ku “Court 2” nu kekkudhu.'),
          computer: words(
            'One reply gets lost during a short network break. The phone waits 2 seconds, then repeats the read straight away. The network has already recovered. The second answer gets through and the phone shows platform 2 without an extra pause.',
            'Network konjam neram pochu, oru reply tholainjudhu. Phone 2 second wait pannittu udane thirumba kekkudhu. Adhukkulla network vandhuduchu. Rendaavadhu badhil vandhu extra gap illaamale platform 2 nu theriyudhu.'),
        },
        bad: {
          shop: words(
            'The drum keeps playing through both calls. Meena waits 2 seconds and asks again at once, giving Ravi no quiet moment to answer. He calls back twice. After 4 seconds Meena has used both tries and her paper is still blank.',
            'Rendu thadavaiyum melam adichutte irukku. Meena 2 second paathuttu udane kekkuranga. Satham koraiyave illa. Ravi rendu thadava badhil solraanga. 4 second la rendu try-um mudinjiduchu, Meena oda paper innum kaali.'),
          computer: words(
            'The return path stays broken for 4 seconds. The phone repeats its question as soon as the first 2 seconds run out. The server sends both answers into the same break. The second wait ends with the platform still missing.',
            'Reply vara vazhi 4 second sari aagala. Mudhal 2 second mudinjadhum phone udane thirumba kekkudhu. Server rendu badhilum anuppudhu, rendum vazhiyila tholainjudhu. Rendaavadhu wait mudinjum platform theriyala.'),
        },
        gain: {
          shop: words(
            'If the noise is already gone, Meena gets her answer without another pause.',
            'Satham erkanave ninnuduchuna Meena extra gap vidaamale badhil vaangalaam.'),
          computer: words(
            'When the trouble has passed, a quick retry saves the time of an extra gap.',
            'Problem sari aayiduchuna udane retry pannaa gap vidura time micham.'),
        },
        cost: {
          shop: words(
            'Meena can waste both calls if the drum keeps playing through the second one.',
            'Rendaavadhu thadavaiyum melam adichaa Meena ketta rendu kelviyum waste aagum.'),
          computer: words(
            'An immediate retry adds work while the same problem may still block replies.',
            'Adhe problem innum badhila thadukkumbodhu udane retry pannaa extra vela thaan.'),
        },
        when: {
          shop: words(
            'The noise was a single beat and Meena can safely ask the same thing.',
            'Melam oru thadava thaan adichadhu, Meena adhe kelviya thirumba kekkalaam na.'),
          computer: words(
            'One reply went missing, the fault looks brief and the read is safe to repeat.',
            'Oru reply tholainjudhu, problem chinnadhu, thirumba padikkuradhu safe na.'),
        },
        real: {
          shop: words(
            'At a vegetable market, you ask the price again as soon as a loud auto passes.',
            'Kaai market la sathamaa pona auto thaandinadhum vilaiya udane thirumba keppa.'),
          computer: words(
            'A cricket scores app repeats a read once immediately after losing a reply during a brief signal drop.',
            'Konja neram signal poi reply tholainjaa cricket score app udane oru thadava thirumba kekkudhu.'),
        },
      },
      {
        id: 'fixed', name: 'Leave the same gap', tech: 'Fixed backoff',
        good: {
          shop: words(
            'Meena waits 2 seconds for an answer and leaves another 2 seconds before each new call. The drum covers the answers to her calls at 0 and 4 seconds. It stops at 7 seconds. She calls at 8 seconds and finally hears Ravi.',
            'Meena badhilukku 2 second paathuttu ovvoru thadavaiyum innum 2 second gap viduranga. 0, 4 second la kettadhukku melam sathathula badhil kekkala. 7 second la melam ninnuduchu. 8 second la thirumba kekkuranga. Ippo Ravi solradhu kekkudhu.'),
          computer: words(
            'Each try gets 2 seconds. The phone leaves the same 2-second gap after each timeout. Replies to the requests at 0 and 4 seconds get lost. The network recovers at 7 seconds, so the request at 8 seconds gets an answer.',
            'Oru try-ku 2 second. Ovvoru timeout apramum adhe 2 second gap. 0, 4 second la anuppina request-ku reply tholainjudhu. 7 second la network thirumba vandhuduchu. 8 second la anuppina request-ku badhil varudhu.'),
        },
        bad: {
          shop: words(
            'All three captains start together. Each listens for 2 seconds and leaves the same 2-second gap. They call at 0, 4 and 8 seconds. Ravi gets a rest between calls, but every time he looks up he hears three names at once. All three spaces stay blank.',
            'Moonu captain-um onna aarambikkuranga. Aalukku 2 second wait, adhe 2 second gap. 0, 4, 8 second la koopiduranga. Naduvula Ravi-ku gap kedaikkudhu. Aana ovvoru thadavaiyum moonu perum onna kathuranga. Moonu idamum kaali.'),
          computer: words(
            'All three phones time out together after 2 seconds. They each wait another 2 seconds. That puts the three waves at 0, 4 and 8 seconds. The server recovers between waves, but each new wave stalls it again. Nine requests get no answers.',
            'Moonu phone-um 2 second la onna timeout aagudhu. Moonum innum 2 second gap vidudhu. 0, 4, 8 second la request onna varudhu. Naduvula server sari aagudhu, adutha alai vandhadhum thirumba ninnududhu. Onbadhu request-kum badhil illa.'),
        },
        gain: {
          shop: words(
            'Meena can count the same two seconds each time without watching a changing list of gaps.',
            'Gap evlo nu ovvoru thadavaiyum paakka vendaam. Meena adhe rendu second ennalaam.'),
          computer: words(
            'One fixed gap makes it easy to work out when the next try starts.',
            'Ore gap na adutha try eppo aarambikkumnu easy-a sollalaam.'),
        },
        cost: {
          shop: words(
            'Equal breaks keep the captains together if they all start at the same time.',
            'Ellarum onna aarambichaa ore gap vittum thirumba onna thaan koopiduvaanga.'),
          computer: words(
            'Phones that fail together can keep hitting the server together after every pause.',
            'Onna fail aagura phone ellam ovvoru gap apramum server-a onna koopidalaam.'),
        },
        when: {
          shop: words(
            'Only one captain is asking, so the steady beat cannot line up several voices.',
            'Oru captain mattum kekkuranga, so ore gap vittaalum kural kalakkaadhu.'),
          computer: words(
            'One small job can pause regularly without joining a crowd of other retries.',
            'Oru chinna vela mattum thaan, matha retry kooda seraama ore gap vidalaam na.'),
        },
        real: {
          shop: words(
            'At a clinic, a nurse pauses for the same few seconds between calls for a missing patient.',
            'Clinic la patient-a kaanomna nurse ovvoru thadava koopidumbodhum ore alavu gap viduvaanga.'),
          computer: words(
            'A laptop waits the same few seconds between attempts to fetch a file from a home computer.',
            'Laptop veetla irukkura computer kitta file kekkumbodhu ovvoru try-kum ore alavu gap vidudhu.'),
        },
      },
      {
        id: 'linear', name: 'Add one more second', tech: 'Linear backoff',
        good: {
          shop: words(
            'Meena adds 1 second to her break each time the drum hides an answer. After each 2-second wait she counts 1, then 2, then 3 extra seconds. The drum stops at 11 seconds. Her fourth call at 12 seconds gets a clear answer.',
            'Melathula badhil kekkaadha ovvoru thadavaiyum Meena gap-a 1 second kootturanga. Badhilukku 2 second paathuttu extra gap 1, apram 2, apram 3 second. 11 second la melam nikkudhu. 12 second la naalaavadhu thadava kekkumbodhu theliva badhil kekkudhu.'),
          computer: words(
            'After each 2-second timeout the phone adds 1 second to the last gap. Gaps of 1, 2 and 3 seconds put the next tries at 3, 7 and 12 seconds. The network comes back at 11 seconds. The fourth try gets through.',
            'Ovvoru 2 second timeout apramum phone gap-a 1 second koottudhu. Gap 1, 2, 3 second na adutha try 3, 7, 12 second la varum. 11 second la network thirumba varudhu. Naalaavadhu try la badhil kedaikkudhu.'),
        },
        bad: {
          shop: words(
            'Today the drum keeps playing beyond 14 seconds. Even after gaps of 1, 2 and 3 seconds, Meena makes her last call at 12 seconds. She stops listening at 14 seconds. Half a second later the drum stops, but her four turns are over.',
            'Innaikku 14 second thaandiyum melam adikkudhu. 1, 2, 3 second gap vittum Meena kadaisiya 12 second la kekkuranga. 14 second la wait pannuradha niruthuranga. Ara second kazhichu melam nikkudhu. Adhukkulla naalu chance-um mudinjiduchu.'),
          computer: words(
            'The gaps grow by only 1 second each time. The fourth request leaves at 12 seconds and its wait ends at 14 seconds. The network recovers at 14.5 seconds. The phone has already used all four tries, so no platform appears.',
            'Ovvoru thadavaiyum gap 1 second thaan koodudhu. Naalaavadhu request 12 second la pogudhu, 14 second la wait mudiyudhu. 14.5 second la network varudhu. Naalu try-um mudinjiduchu, so platform theriyala.'),
        },
        gain: {
          shop: words(
            'Meena gives Ravi more time by counting one extra second after each missed answer.',
            'Badhil kekkalanaa Meena oru second adhigama ennuranga. Ravi-ku innum konjam gap kedaikkudhu.'),
          computer: words(
            'The server gets a little more rest each time without a sudden jump in delay.',
            'Gap ore adiya koodaama server-ku ovvoru thadavaiyum konjam adhiga rest kedaikkudhu.'),
        },
        cost: {
          shop: words(
            'A long drum roll can outlast all four calls because the breaks grow slowly.',
            'Gap medhuvaa kooduradhaala naalu thadava kettum melam nikkaama irukkalaam.'),
          computer: words(
            'Small increases may use up the last try before a long outage ends.',
            'Konjam konjama koottinaa network thirumba varradhukkulla kadaisi try-um mudiyalaam.'),
        },
        when: {
          shop: words(
            'The noise is fading and a slightly longer pause might be enough to hear Ravi.',
            'Satham koraiyudhu, innum konjam gap vittaa Ravi solradhu kekkum na.'),
          computer: words(
            'You expect a short recovery and want to add the same small delay each time.',
            'Seekirame sari aagum, ovvoru thadavaiyum adhe alavu gap koottanum na.'),
        },
        real: {
          shop: words(
            'At home, you give a sleepy brother one more minute between each pair of wake-up calls.',
            'Veetla thambi thoongittu irundhaa ovvoru thadava ezhuppumbodhum gap-a oru nimisham koottuva.'),
          computer: words(
            'A photo app adds one more second to the gap each time a picture fails to load.',
            'Photo load aagaadha ovvoru thadavaiyum app gap-a innum oru second koottudhu.'),
        },
      },
      {
        id: 'double', name: 'Double the break', tech: 'Capped exponential backoff',
        good: {
          shop: words(
            'Meena doubles her break after each missed answer but never waits more than 4 extra seconds. She counts 1, 2, 4 and 4 again. The drum stops at 18 seconds. Her fifth call at 19 seconds comes after the noise, so she hears Ravi.',
            'Badhil kekkalanaa Meena gap-a double pannuranga. Extra gap maximum 4 second. 1, 2, 4, apram thirumba 4. 18 second la melam nikkudhu. 19 second la anjaavadhu thadava ketkumbodhu satham illa, Ravi sonnadhu kekkudhu.'),
          computer: words(
            'Each try gets 2 seconds. The phone doubles the gap until it reaches 4 seconds, then keeps it there. The gaps are 1, 2, 4 and 4 seconds. The network recovers at 18 seconds, just before the fifth request leaves at 19 seconds. That one succeeds.',
            'Oru try-ku 2 second. Phone gap-a 4 second varaikkum double pannudhu, apram adhukku mela koottala. Gap 1, 2, 4, 4 second. 18 second la network vandhuduchu. 19 second la anjaavadhu request pogudhu. Adhukku badhil varudhu.'),
        },
        bad: {
          shop: words(
            'All three captains count the same breaks of 1, 2, 4 and 4 seconds. Ravi gets a longer rest, but the captains still finish counting together. Even the fifth call at 19 seconds sounds like one big jumble. Nobody gets a court number.',
            'Moonu captain-um adhe 1, 2, 4, 4 second gap viduranga. Ravi-ku adhigama rest kedaikkudhu. Aana ellarum onna enni mudikkuranga. 19 second la anjaavadhu thadavaiyum kural kalandhududhu. Yaarukkum court number kedaikkala.'),
          computer: words(
            'All three phones double their gaps together. At the 4-second cap they keep using the same gap. Each wave still stalls the server, right up to the fifth wave at 19 seconds. The phones stop after 15 requests with no answers.',
            'Moonu phone-um onna gap-a double pannudhu. 4 second maximum vandhadhum adhe gap thaan. Ovvoru alai varumbodhum server ninnududhu. 19 second la anjaavadhu alaiyum appadithaan. 15 request anuppittu niruthudhu, badhil onnum illa.'),
        },
        gain: {
          shop: words(
            'Ravi gets longer breaks while Meena never needs to count past four between tries.',
            'Ravi-ku adhigama gap kedaikkudhu. Meena naalukku mela enna vendaam.'),
          computer: words(
            'The server gets longer breaks while the cap keeps any one gap from growing too large.',
            'Server-ku adhigama rest kedaikkum. Maximum vechadhu naala oru gap romba perusaagaadhu.'),
        },
        cost: {
          shop: words(
            'A longer break still ends together if every captain follows the same count.',
            'Ellarum ore maadhiri enninaa periya gap kooda ore nerathula mudiyum.'),
          computer: words(
            'The cap limits each gap, so you still need a separate limit on tries.',
            'Maximum ovvoru gap-kum thaan. Ethana try nu thaniya limit vekkanum.'),
        },
        when: {
          shop: words(
            'The drum may play for a while but Meena still needs another chance soon.',
            'Melam konjam neram adikkalaam, aana Meena seekirame thirumba kekkanum na.'),
          computer: words(
            'Recovery could take time, but a single long pause would keep the user waiting too long.',
            'Sari aaga time edukkum, aana ore gap romba perusaa irundhaa user kaathitte iruppaanga na.'),
        },
        real: {
          shop: words(
            'At a bus stop you check the road after one minute, then two, then four, then every four minutes.',
            'Bus stop la oru nimisham kazhichu road-a paappa, apram rendu, naalu, adhukkapram naalu nimishathukku oru thadava.'),
          computer: words(
            'A backup app doubles the pause between failed reads until it reaches its longest allowed pause.',
            'Backup app padikka mudiyalana gap-a double pannum. Maximum vandhaa adhukku mela koottaadhu.'),
        },
      },
      {
        id: 'dice', name: 'Roll your own die', tech: 'Backoff with jitter',
        good: {
          shop: words(
            'Three voices clash. After listening for 2 seconds and resting for 1, each captain rolls a die. They add 1, 3 and 6 seconds. Now they call at 4, 6 and 9 seconds. Ravi hears each name clearly and all three get court numbers.',
            'Moonu kuralum kalandhuduchu. 2 second wait, 1 second gap apram aalukku oru dice urutturanga. Extra 1, 3, 6 second viduranga. Ippo 4, 6, 9 second la koopiduranga. Ravi-ku ovvoru perum theliva kekkudhu. Moonu perukkum court number kedaichudhu.'),
          computer: words(
            'The first wave times out at 2 seconds. Each phone adds a random wait to a 1-second break. They pick 1, 3 and 6 seconds. Requests leave at 4, 6 and 9 seconds. The server can finish each one before the next arrives, so all three succeed.',
            'Mudhal alai 2 second la timeout aagudhu. Ovvoru phone-um 1 second gap kooda random-a time serkkudhu. 1, 3, 6 second varudhu. 4, 6, 9 second la request pogudhu. Aduthadhu vara munnaadi server mudichududhu. Moonukkum badhil varudhu.'),
        },
        bad: {
          shop: words(
            'This time all three dice show 3. Each captain has already spent 2 seconds listening and 1 second resting. They count the same 3 extra seconds and shout at 6 seconds. Ravi hears another jumble. Two calls each and still three blank spaces.',
            'Indha thadava moonu dice layum 3. Erkanave 2 second wait, 1 second gap. Ellarum extra 3 second ennittu 6 second la onna kathuranga. Ravi-ku thirumba kural kalandhu kekkudhu. Aalukku rendu thadava kettum moonu idamum kaali.'),
          computer: words(
            'Each phone makes its own random pick, but all three pick 3 seconds. Add the 2-second timeout and the 1-second break. The retries all leave at 6 seconds. The server stalls again. Six requests have gone out and no phone has an answer.',
            'Ovvoru phone-um thaniya random number edukkudhu. Moonukkum 3 second vandhuduchu. 2 second timeout, 1 second gap serthaa 6 second la ella retry-um onna pogudhu. Server thirumba ninnududhu. Aaru request pochu, oru phone-kum badhil illa.'),
        },
        gain: {
          shop: words(
            'Different rolls can separate the voices so Ravi can hear each team name clearly.',
            'Vera vera number vandhaa kural kalakkaadhu, Ravi-ku ovvoru team perum theliva kekkum.'),
          computer: words(
            'Different waits can split a wave into requests the server has time to finish.',
            'Gap vera veraa irundhaa request pirinju varum, server mudikka time kedaikkum.'),
        },
        cost: {
          shop: words(
            'A big roll makes a captain wait longer, and two rolls can still match.',
            'Periya number vandhaa adhigama wait pannanum. Rendu perukkum ore number varalaam.'),
          computer: words(
            'The extra delay costs time and random choices can still put retries together.',
            'Extra gap-ku time aagum. Random-a eduthaalum retry onna varalaam.'),
        },
        when: {
          shop: words(
            'The captains keep shouting together because the same break ends at the same moment.',
            'Ore gap ore nerathula mudinju captain ellarum thirumba onna kathuranga na.'),
          computer: words(
            'Many phones fail together and would otherwise send their next requests at the same instant.',
            'Neraya phone onna fail aagi adutha request-aiyum onna anuppa vaaippu irundhaa.'),
        },
        real: {
          shop: words(
            'At a family picnic, children draw numbers from a bag to decide how many seconds to wait before running.',
            'Family picnic la pasanga pai la irundhu number edukkuranga. Athana second wait pannittu oduvaanga.'),
          computer: words(
            'After a power cut, home devices can each wait a random time before reconnecting to the same service.',
            'Current pona apram veetla ovvoru device-um random-a konjam wait pannittu adhe service-kku thirumba connect aagalaam.'),
        },
      },
      {
        id: 'hint', name: 'Wait as long as Ravi asks', tech: 'Retry-After',
        good: {
          shop: words(
            'Ravi needs to open his folded list. He holds up three fingers and asks Meena for 3 seconds. She counts from the moment she sees his hand. When she asks again, the list is open and he can tell her “Court 2”.',
            'Ravi madichu vecha list-a pirikkanum. Moonu viral kaatti “3 second kudu” nu solraanga. Meena kaiya paathadhum enna aarambikkuranga. Thirumba kekkumbodhu list ready. Ravi “Court 2” nu solraanga.'),
          computer: words(
            'The server is busy. It sends 503, meaning it cannot help right now, with a wait of 3 seconds in Retry-After. The phone counts from the moment that reply arrives. It asks again after 3 seconds. The server is ready and returns platform 2.',
            'Server busy. “Ippo mudiyala” nu 503 anuppudhu. Kooda Retry-After la 3 second nu irukku. Reply vandhadhum phone enna aarambikkudhu. 3 second kazhichu thirumba kekkudhu. Ippo server ready, platform 2 nu badhil varudhu.'),
        },
        bad: {
          shop: words(
            'Ravi holds up three fingers again. He needs 3 seconds to open the list, but the warm-up whistle is only 2 seconds away. Meena looks at her watch and skips the next call. She starts stretching without a court number.',
            'Ravi thirumba moonu viral kaatturanga. List-a pirikka 3 second venum. Aana whistle adikka innum 2 second thaan. Meena watch-a paathuttu thirumba koopidala. Court number illaamale stretch panna aarambikkuranga.'),
          computer: words(
            'The busy server sends another 503 with a 3-second wait in Retry-After. The phone checks its deadline. Only 2 seconds remain, so there is no time for that retry. It skips the request and shows the ticket without a platform.',
            'Busy server thirumba 503 anuppudhu. Retry-After la 3 second. Phone deadline-a paakkudhu. Innum 2 second thaan, retry panna time pathaadhu. Thirumba anuppala. Ticket theriyudhu, platform number illa.'),
        },
        gain: {
          shop: words(
            'Ravi gets time to open the list because Meena sees how long he needs.',
            'Evlo time venumnu Meena-ku theriyudhu, so Ravi-ku list-a pirikka time kedaikkudhu.'),
          computer: words(
            'The server can suggest a useful pause so the app need not guess.',
            'Server evlo neram wait pannanumnu sollalaam. App guess panna vendaam.'),
        },
        cost: {
          shop: words(
            'If Ravi needs too long, Meena must start warming up without an answer.',
            'Ravi-ku romba time venumna Meena badhil illaamale warm up aarambikkanum.'),
          computer: words(
            'The suggested wait can use up the remaining time before another request can start.',
            'Sonna gap mudiyuradhukkulla adutha request anuppura time mudinjidalaam.'),
        },
        when: {
          shop: words(
            'Ravi can see how much work remains and can tell Meena how long to wait.',
            'Ravi-ku innum evlo vela irukkunu theriyum, Meena-kitta evlo neram wait pannanumnu solla mudiyum na.'),
          computer: words(
            'A safe request gets a suggested wait that still leaves time for another try.',
            'Thirumba anuppuradhu safe, sonna gap vittum adutha try-ku time irukku na.'),
        },
        real: {
          shop: words(
            'At a bakery the baker asks you to come back in ten minutes because the buns are still baking.',
            'Bakery la bun innum vegudhu, pathu nimisham kazhichu vaanganu solraanga.'),
          computer: words(
            'A busy exam results site asks a phone to wait before it tries to fetch the marks again.',
            'Exam result site busy na mark-a thirumba kekkuradhukku munnaadi konjam wait panna solludhu.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((group) => group.types)
