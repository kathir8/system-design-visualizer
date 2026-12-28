// Every common way of rate limiting, taught with a good day and a bad day.
// `name` and `tech` are always English. Code for each type lives in notes.js, not here. Every explanation has a `shop` and a
// `computer` version, each in `en` and `ta`, and the page shows the one that matches the picture.
const words = (en, ta) => ({ en, ta })

export const typesIntro = {
  title: 'Two questions: how to count, and where',
  text: {
    en: 'Every limit must answer two questions. How do you count? And where do you count? No single answer is best everywhere. One way is very simple, but lets too many in for a moment. Another is exact, but must remember a lot. One lets a few in together, another makes all of them wait for their turn. So pick one answer for each question, and put them together. Many websites even count in both places.',
    ta: 'Ovvoru limit-um rendu kelvi-ku badhil sollanum. Eppadi ennuradhu? Enga ennuradhu? Ella edathukum ore badhil set aagadhu. Oru vazhi romba simple, aana konja neram adhigama ulla vittudum. Innonnu correct-a ennum, aana niraya nyabagam vechukanum. Onnu sila pera onna ulla vidum, innonnu ellaraiyum mura padi wait panna vekkum. So ovvoru kelvi-kum oru badhil-a select panni, rendaiyum serthuko. Neraya website rendu edathulayum ennudhu.',
  },
}

export const typeGroups = [
  {
    title: 'How do you count?',
    types: [
      {
        id: 'bell', name: 'Wipe the board at the bell', tech: 'Fixed window',
        good: {
          shop: words('Vicky’s tins come one by one over the whole round. Pushpa makes a dot for each, and wipes the boards when the bell rings. One small board for each family is all she needs. The line stays short.',
            'Vicky oda tin oru round fulla onnu onna varudhu. Pushpa ovvonnukum oru pulli vekkuranga, bell adicha board-a azhikuranga. Ovvoru family-kum oru chinna board podhum. Line chinnadhave iruku.'),
          computer: words('The requests of App 1 come one by one over the whole window. The limiter adds one for each, and goes back to zero when the time is over. One small number for each app is all it needs. The line stays short.',
            'App 1 oda request oru window fulla onnu onna varudhu. Limiter ovvonnukum onnu kootum, neram mudinja thirumba zero. Ovvoru app-kum oru chinna number podhum. Line chinnadhave iruku.'),
        },
        bad: {
          shop: words('Today all three have more tins than dots. Each yellow slip says the same: come after the bell. So right after the bell they all run together, and nine tins go in at once. The line gets long. Slowly it gets short again, and then the next bell brings the next crowd.',
            'Inaiku moonu perukum pulli-a vida adhigama tin iruku. Ella yellow slip-um onna thaan solludhu: bell adicha apram vaa. So bell adicha udane ellarum onna odi varanga, onbadhu tin onna ulla pogudhu. Line perusa aagudhu. Konjam konjama kuraiyudhu, aana adutha bell adutha kootatha kondu varudhu.'),
          computer: words('Today all three apps have more requests than the limit. Each Retry-After points to the same moment, the start of the next window. So then they all ask together, and nine requests go in at once. The line gets long. Slowly it gets short again, and then the next window brings the next crowd.',
            'Inaiku moonu app kittaiyum limit-a vida adhigama request iruku. Ella Retry-After-um ore nerathai thaan kaatudhu, adutha window aarambikura neram. So appo ellam onna kekudhu, onbadhu request onna ulla pogudhu. Line perusa aagudhu. Konjam konjama kuraiyudhu, aana adutha window adutha kootatha kondu varudhu.'),
        },
        gain: {
          shop: words('Very easy. Everybody understands it, and there is almost nothing to remember.', 'Romba easy. Ellarukum puriyum, nyabagam vechuka kitta thatta edhuvum illa.'),
          computer: words('Very easy to write. One number and one end time for each caller.', 'Ezhudha romba easy. Ovvoru caller-kum oru number, oru mudivu neram, avlo thaan.'),
        },
        cost: {
          shop: words('Around the bell, twice as many tins can go in for a short time.', 'Bell adikura nerathula, konja neram double tin ulla poga mudiyum.'),
          computer: words('Around the change of the window, twice the limit can get in for a short time.', 'Window maarura nerathula, konja neram limit-a vida double ulla poga mudiyum.'),
        },
        when: {
          shop: words('A rough limit is enough, and a short crowd after the bell does no harm.', 'Summaara oru limit podhum, bell adicha apram konja neram kootam vandhaalum paravala na.'),
          computer: words('A rough limit is enough, or the limit is for a long time, such as one day.', 'Summaara oru limit podhum, illana limit neraya nerathuku, example-ku oru naalaiku na.'),
        },
        real: {
          shop: words('A ration shop. On the first day of the month the count starts again for every family.', 'Ration kadai. Maasa mudhal naal ella family-kum count thirumba aarambikum.'),
          computer: words('The API of GitHub. It tells you how many requests are left in this window, and when the count starts again.', 'GitHub oda API. Indha window la innum ethana request micham, count eppo thirumba aarambikum nu adhu sollum.'),
        },
      },
      {
        id: 'times', name: 'Write down every time', tech: 'Sliding window log',
        good: {
          shop: words('No bell today. For each tin, Pushpa writes the exact time on the paper of the family. The paper moves on slowly, and after 9 seconds that time is gone from it. Vicky sends three tins, and soon three more. The first three are still on his paper, so the others must wait. There are never more than three in any 9 seconds.',
            'Inaiku bell illa. Ovvoru tin-kum Pushpa correct-ana nerathai andha family oda paper la ezhudhuranga. Paper medhuva nagarum, 9 second apram andha neram adhula irukadhu. Vicky moonu tin anuppuranga, konja nerathula innum moonu. Mudhal moonum innum paper la iruku, so matha tin wait pannanum. Endha 9 second eduthaalum moonuku mela illave illa.'),
          computer: words('For each request, the limiter saves the exact time in a list for this app, and removes it when it is 9 seconds old. App 1 sends three requests, and soon three more. The first three are still in its list, so the others must wait. There are never more than three in any 9 seconds.',
            'Ovvoru request-kum limiter correct-ana nerathai andha app oda list la save pannudhu, 9 second aana adha eduthududhu. App 1 moonu request anuppudhu, konja nerathula innum moonu. Mudhal moonum innum list la iruku, so mathadhu wait pannanum. Endha 9 second eduthaalum moonuku mela illave illa.'),
        },
        bad: {
          shop: words('Bhaskar has a new quick machine, so eight tins are allowed. All three families send a lot, and nobody is over the limit. But Pushpa must write a time for every single tin. Soon more than twenty times are on her papers. With the bell she would need only three numbers.',
            'Bhaskar kitta pudhu fast machine iruku, so ettu tin varaikum OK. Moonu family-um neraya anuppuranga, yaarum limit-a thaandala. Aana ovvoru tin-kum Pushpa oru neram ezhudhanum. Konja nerathula avanga paper la irubadhuku mela neram iruku. Bell irundha moonu number podhum.'),
          computer: words('The server is quicker now, so eight requests are allowed. All three apps send a lot, and none is over the limit. But the limiter must save a time for every single request. Soon it keeps more than twenty times. With a fixed window it would need only three numbers.',
            'Server ippo innum fast, so ettu request varaikum OK. Moonu app-um neraya anuppudhu, edhuvum limit-a thaandala. Aana ovvoru request-kum limiter oru neram save pannanum. Konja nerathula adhu irubadhuku mela neram vechuruku. Fixed window na moonu number podhum.'),
        },
        gain: {
          shop: words('It is exact. No trick with the bell works, because there is no bell.', 'Idhu correct-a ennum. Bell-e illa, so bell-a vechu yaaraalayum yemaatha mudiyadhu.'),
          computer: words('It is exact. There is no edge of a window where more can slip in.', 'Idhu correct-a ennum. Adhigama ulla nuzhaiya window edge nu onnu illave illa.'),
        },
        cost: {
          shop: words('A lot of writing, and a lot of paper when the limit is big.', 'Neraya ezhudhanum. Limit perusa irundha neraya paper-um venum.'),
          computer: words('A lot of memory and work. With a limit of 5,000 there can be 5,000 times for each caller.', 'Neraya memory, neraya vela. Limit 5,000 na, ovvoru caller-kum 5,000 neram kooda irukalam.'),
        },
        when: {
          shop: words('Only a few tins are allowed, and one too many really hurts.', 'Konjam tin thaan OK, onnu adhigama ponaalum problem na.'),
          computer: words('The limit is small and must be exact, such as five tries for a password.', 'Limit chinnadhu, correct-a irukanum, example-ku password-ku anju try na.'),
        },
        real: {
          shop: words('Medicine with the rule “at most three in any 24 hours”. You write down when you took each one.', '“Endha 24 mani nerathulayum moonuku mela koodadhu” nu sollura marundhu. Ovvonnum eppo edutha nu ezhudhi vekkura la, adhe thaan.'),
          computer: words('A login page that allows five wrong passwords in any 15 minutes. That is only a few times to remember.', 'Endha 15 nimishathulayum anju thappu password varaikum vidura login page. Nyabagam vechuka vendiya neram konjam thaan.'),
        },
      },
      {
        id: 'guess', name: 'Two numbers and a guess', tech: 'Sliding window counter',
        good: {
          shop: words('Pushpa keeps two numbers for each family: this round, and the round before. Right after the bell the old number still counts almost fully, and then less and less. Vicky sends three tins before the bell and three after it. The old three still count, so the bell does not help him.',
            'Pushpa ovvoru family-kum rendu number vekkuranga: indha round, munna round. Bell adicha udane pazhaya number kitta thatta full-a count aagum, apram konjam konjama kuraiyum. Vicky bell-ku munnadi moonu, bell-ku apram moonu tin anuppuranga. Pazhaya moonum innum count aagudhu, so bell avangaluku udhavala.'),
          computer: words('The limiter keeps two numbers for each app: this window, and the window before. At the start of a window the old number still counts almost fully, and then less and less. App 1 sends three requests before the change and three after it. The old three still count, so the change does not help it.',
            'Limiter ovvoru app-kum rendu number vekkudhu: indha window, munna window. Oru window aarambathula pazhaya number kitta thatta full-a count aagum, apram konjam konjama kuraiyum. App 1 window maaruradhuku munnadi moonu, apram moonu request anuppudhu. Pazhaya moonum innum count aagudhu, so andha maatram adhuku udhavala.'),
        },
        bad: {
          shop: words('Vicky sent three tins at the very start of the last round, and then nothing for more than 9 seconds. Now he sends one more. But Pushpa does not know when the old three came. She thinks they came evenly, so her guess is 2.1, a little more than two. With this tin it would be 3.1, and that is over three. The tin is sent home, although the real number is zero.',
            'Vicky pona round oda aarambathulaye moonu tin anuppitanga, apram 9 second-ku mela edhuvum illa. Ippo innum onnu anuppuranga. Aana pazhaya moonu eppo vandhuchu nu Pushpa-ku theriyadhu. Seera vandhirukum nu nenachu, 2.1 nu guess pannuranga, adhu renda vida konjam adhigam. Indha tin-aiyum serthaa 3.1, moona thaandidum. So tin veetuku thirumbi pogudhu, aana unmaiyana number zero thaan.'),
          computer: words('App 1 sent three requests at the very start of the last window, and then nothing for more than 9 seconds. Now it sends one more. But the limiter does not know when the old three came. It takes them as spread evenly, so its guess is 2.1, a little more than two. With this request it would be 3.1, and that is over three. The request gets a 429, although the real number is zero.',
            'App 1 pona window oda aarambathulaye moonu request anuppiduchu, apram 9 second-ku mela edhuvum illa. Ippo innum onnu anuppudhu. Aana pazhaya moonu eppo vandhuchu nu limiter-ku theriyadhu. Seera vandhirukum nu eduthu, 2.1 nu guess pannudhu, adhu renda vida konjam adhigam. Indha request-aiyum serthaa 3.1, moona thaandidum. So request-ku 429 varudhu, aana unmaiyana number zero thaan.'),
        },
        gain: {
          shop: words('Almost as good as writing every time, with only two numbers.', 'Ovvoru nerathaiyum ezhudhura alavuku kitta thatta nalladhu, aana rendu number podhum.'),
          computer: words('Almost as exact as a full list, with only two numbers for each caller.', 'Full list maari kitta thatta correct, aana ovvoru caller-kum rendu number podhum.'),
        },
        cost: {
          shop: words('It is a guess. Sometimes a tin is sent home too early, or one goes in too soon.', 'Idhu oru guess thaan. Sila neram oru tin thevai illama thirumbi pogum, illana onnu seekirame ulla poidum.'),
          computer: words('It is a guess. Sometimes a request gets a 429 too early, or one gets in too soon.', 'Idhu oru guess thaan. Sila neram oru request-ku thevai illama 429 varum, illana onnu seekirame ulla poidum.'),
        },
        when: {
          shop: words('Very many families come, and a small mistake now and then is no problem.', 'Romba neraya family varanga, eppovaavadhu oru chinna thappu vandhaalum paravala na.'),
          computer: words('You have millions of callers and big limits, and a tiny mistake is no problem.', 'Un kitta latcha kanakula caller, periya limit, chinna thappu paravala na.'),
        },
        real: {
          shop: words('You guess how much rice is left at home from last month’s bag, and do not count every spoon.', 'Pona maasa arisi moota la innum evlo micham irukum nu guess pannuva. Ovvoru spoon-aiyum enna maata.'),
          computer: words('Cloudflare wrote that it counts like this. In 400 million requests, only 0.003% were let in or stopped by mistake.', 'Cloudflare ippadi thaan ennudhu nu avangale ezhudhirukanga. 40 kodi request la, 0.003% thaan thappa ulla vandhuchu, illana thappa ninnudhu.'),
        },
      },
      {
        id: 'coins', name: 'A cup of coins', tech: 'Token bucket',
        good: {
          shop: words('Each family has a cup with three coins, and every 3 seconds a new one falls in. Usha was quiet for a long time, so her cup is full. Now guests come, and she sends three tins at once. All three go in, and they are ground quickly. Then her cup fills up again.',
            'Ovvoru family-kum moonu coin irukura oru cup, 3 second-ku oru pudhu coin vizhum. Usha romba neram onnum anuppala, so avanga cup full. Ippo virundhaali varanga, avanga onna moonu tin anuppuranga. Moonum ulla poi, seekiram arainjududhu. Apram cup thirumba fill aagudhu.'),
          computer: words('Each app has a bucket with three tokens, and every 3 seconds a new one comes in. App 2 was quiet for a long time, so its bucket is full. Now somebody opens a page, and App 2 sends three requests at once. All three go in and are answered quickly. Then its bucket fills up again.',
            'Ovvoru app-kum moonu token irukura oru bucket, 3 second-ku oru pudhu token varum. App 2 romba neram onnum kekala, so adhoda bucket full. Ippo yaaro oru page open pannuranga, App 2 onna moonu request anuppudhu. Moonum ulla poi, adhuku seekiram badhil varudhu. Apram bucket thirumba fill aagudhu.'),
        },
        bad: {
          shop: words('It was quiet for some time, and all three cups are full. Then all three families send three tins in the same moment. Each one has enough coins, so all nine go in. The line gets long, and the last ones must wait. A full cup is a small crowd that may come at any time.',
            'Konja neram yaarum varala, moonu cup-um full. Apram moonu family-um ore nerathula moonu moonu tin anuppuranga. Ellar kittaiyum coin iruku, so onbadhum ulla pogudhu. Line perusa aagudhu, kadaisila vandha tin wait pannanum. Full cup na, eppo venumnaalum vara koodiya oru chinna kootam.'),
          computer: words('It was quiet for some time, and all three buckets are full. Then all three apps send three requests in the same moment. Each one has enough tokens, so all nine go in. The line gets long, and the last ones must wait. A full bucket is a small crowd that may come at any time.',
            'Konja neram edhuvum varala, moonu bucket-um full. Apram moonu app-um ore nerathula moonu moonu request anuppudhu. Ella app kittaiyum token iruku, so onbadhum ulla pogudhu. Line perusa aagudhu, kadaisila vandhadhu wait pannanum. Full bucket na, eppo venumnaalum vara koodiya oru chinna kootam.'),
        },
        gain: {
          shop: words('Who was quiet may bring a few tins together. Over a long time the speed is still limited.', 'Konja neram summa irundhavanga sila tin-a onna kondu varalam. Neraya neram paatha, speed-ku innum limit iruku.'),
          computer: words('Real people ask in small bursts, and that is fine here. Over a long time the speed is still limited.', 'Nijama makkal appappo onna sila request anuppuvanga, adhu inga OK. Neraya neram paatha, speed-ku innum limit iruku.'),
        },
        cost: {
          shop: words('You must choose two numbers: how big is the cup, and how often does a coin fall?', 'Rendu number mudivu pannanum: cup evlo perusu, coin evlo nerathuku oru thadava vizhum?'),
          computer: words('You must choose two numbers, the size of the bucket and the speed of the tokens. And the server must be able to take the bursts.', 'Rendu number mudivu pannanum: bucket size, token vara speed. Onna vara request-a server-aala samaalikavum mudiyanum.'),
        },
        when: {
          shop: words('Families are quiet for a long time and then bring a few tins together.', 'Family romba neram summa irundhu, apram onna sila tin kondu varuvanga na.'),
          computer: words('You build an API for apps and people. This way is very common there.', 'App-kum makkal-kum oru API kattura na. Anga idhu romba common-ana vazhi.'),
        },
        real: {
          shop: words('Pocket money. You get a little every week, and you may save some and spend it on one day.', 'Pocket money. Vaaram vaaram konjam varum. Serthu vechu, oru naal la selavu pannalam.'),
          computer: words('Amazon API Gateway. You set the speed of the tokens (rate) and the size of the bucket (burst).', 'Amazon API Gateway. Token vara speed (rate), bucket size (burst) rendaiyum nee set pannalam.'),
        },
      },
      {
        id: 'rack', name: 'A rack with a steady beat', tech: 'Leaky bucket',
        good: {
          shop: words('At the gate each family has a rack for three tins. Every 3 seconds Pushpa lets one tin out of each rack. Vicky brings many tins at once, but they go to the mill one by one, in a steady beat. In front of the mill there is never more than one. If his rack is full, the next tin is sent home.',
            'Gate la ovvoru family-kum moonu tin vekkura oru rack. 3 second-ku oru thadava Pushpa ovvoru rack la irundhum oru tin-a viduranga. Vicky onna neraya tin kondu varanga, aana adhu onnu onna, ore seera mill-ku pogudhu. Mill munnadi onnuku mela irukave irukadhu. Rack full na, adutha tin veetuku thirumbi pogum.'),
          computer: words('At the limiter each app has a small line for three requests. Every 3 seconds one request leaves each line. App 1 sends many at once, but they come to the server one by one, in a steady beat. In front of the server there is never more than one. If the small line is full, the next request gets a 429. The name comes from a bucket with a hole: water goes in fast, and drips out slowly.',
            'Limiter kitta ovvoru app-kum moonu request-ku oru chinna line. 3 second-ku oru thadava ovvoru line la irundhum oru request veliya pogum. App 1 onna neraya anuppudhu, aana adhu onnu onna, ore seera server-ku pogudhu. Server munnadi onnuku mela irukave irukadhu. Chinna line full na, adutha request-ku 429. Oru ottai bucket la irundhu thaan indha peru: thanni vegama ulla pogum, sottu sotta veliya varum.'),
        },
        bad: {
          shop: words('Today only Usha is here, with three tins. The mill has nothing to do. But her tins stand in the rack, and only one goes out every 3 seconds. So she waits a long time for the last flour, and nobody has any use from it.',
            'Inaiku Usha mattum thaan, avanga kitta moonu tin. Mill summa iruku. Aana avanga tin rack la nikkudhu, 3 second-ku onnu thaan veliya pogudhu. So kadaisi maavu-ku avanga romba neram wait pannuranga, idhaala yaarukum edhuvum use illa.'),
          computer: words('Today only App 2 is here, with three requests. The server has nothing to do. But its requests stand in the small line, and only one goes out every 3 seconds. So App 2 waits a long time for the last answer, and nobody has any use from it.',
            'Inaiku App 2 mattum thaan, adhu kitta moonu request. Server summa iruku. Aana request chinna line la nikkudhu, 3 second-ku onnu thaan veliya pogudhu. So kadaisi badhil-ku App 2 romba neram wait pannudhu, idhaala yaarukum edhuvum use illa.'),
        },
        gain: {
          shop: words('The mill gets its work in a steady beat, never as a crowd.', 'Mill-ku vela ore seera varum, kootama varave varadhu.'),
          computer: words('The server gets its work at a steady speed, never as a burst.', 'Server-ku vela ore seerana speed la varum, onna kootama varave varadhu.'),
        },
        cost: {
          shop: words('Tins wait in the rack, also when the mill is free.', 'Mill free-a irundhaalum tin rack la wait pannum.'),
          computer: words('Requests wait, also when the server is free. The waiting ones need memory.', 'Server free-a irundhaalum request wait pannum. Wait pannura request-ku memory-um venum.'),
        },
        when: {
          shop: words('The machine is old and breaks when it gets too much at once.', 'Machine pazhasu, onna adhigama vandha odanjudum na.'),
          computer: words('You send work to a system that can only take a steady speed.', 'Ore seerana speed-a mattum thaangura oru system-ku nee vela anuppura na.'),
        },
        real: {
          shop: words('A funnel for oil. You pour a lot at once, and it runs into the bottle in a thin line.', 'Ennai oothura punal. Onna neraya oothuva, adhu bottle-kulla oru mellisa line-a irangum.'),
          computer: words('The limit in NGINX works like this. With “burst” you say how many requests may wait.', 'NGINX la irukura limit ippadi thaan velai seiyudhu. Ethana request wait pannalam nu “burst” la solluva.'),
        },
      },
    ],
  },
  {
    title: 'Where do you count?',
    types: [
      {
        id: 'gate', name: 'Count at the gate', tech: 'Limit at the gateway',
        good: {
          shop: words('Pushpa counts at the gate, before the line. Vicky’s shop still sends tin after tin. But everything over the limit turns back at the gate. It never stands in the line, and Bhaskar does not even see it. He only does real work.',
            'Pushpa gate laye, line-ku munnadi ennuranga. Vicky kadai innum tin mela tin anuppudhu. Aana limit-ku mela irukuradhu ellam gate laye thirumbidudhu. Adhu line la nikkave nikkadhu, Bhaskar kannuku kooda theriyadhu. Avanga unmaiyana vela mattum thaan paakuranga.'),
          computer: words('The gateway counts, before the line. App 1 still sends request after request. But everything over the limit gets its 429 at the gateway. It never stands in the line, and the server does not even see it. It only does real work.',
            'Gateway line-ku munnadiye ennudhu. App 1 innum request mela request anuppudhu. Aana limit-ku mela irukuradhuku ellam gateway laye 429. Adhu line la nikkave nikkadhu, server-ku adhu vandhadhe theriyadhu. Server unmaiyana vela mattum thaan paakudhu.'),
        },
        bad: {
          shop: words('Today Vicky brings very big tins. Each needs three times as long. But at the gate a tin is a tin, so three big ones are allowed, like three small ones. Vicky keeps to the rule, and still the line grows, and Usha and Joseph wait a long time.',
            'Inaiku Vicky romba periya tin kondu varanga. Ovvonnukum moonu madangu neram aagum. Aana gate la tin na tin thaan, so moonu chinna tin maariye moonu periya tin-um OK. Vicky rule padi thaan nadakuranga, irundhum line perusa aagudhu, Usha, Joseph romba neram wait pannuranga.'),
          computer: words('Today App 1 sends very big requests. Each needs three times as long. But for this gateway a request is a request, so three big ones are allowed, like three small ones. App 1 keeps to the limit, and still the line grows, and App 2 and App 3 wait a long time.',
            'Inaiku App 1 romba periya request anuppudhu. Ovvonnukum moonu madangu neram aagum. Aana indha gateway-ku request na request thaan, so moonu chinna request maariye moonu perusum OK. App 1 limit padi thaan nadakudhu, irundhum line perusa aagudhu, App 2, App 3 romba neram wait pannudhu.'),
        },
        gain: {
          shop: words('What is too much never comes near the mill. And one rule at the gate is good for all machines behind it.', 'Adhigama irukuradhu mill pakkame varadhu. Gate la oru rule podhum, pinnadi irukura ella machine-kum adhu use aagum.'),
          computer: words('What is too much never reaches your servers. And one rule at the gateway is good for all services behind it.', 'Adhigama irukuradhu un server kittaye varadhu. Gateway la oru rule podhum, pinnadi irukura ella service-kum adhu use aagum.'),
        },
        cost: {
          shop: words('At the gate you often do not know how much work is in a tin.', 'Oru tin la evlo vela iruku nu gate la irukuravangaluku mukkalvaasi theriyadhu.'),
          computer: words('The gateway often does not know how much work a request is.', 'Oru request-ku evlo vela aagum nu gateway-ku mukkalvaasi theriyadhu.'),
        },
        when: {
          shop: words('Most tins need about the same work, and you want to stop too many of them early.', 'Mukkalvaasi tin-ku ore alavu vela thaan, adhigama varadha seekirame niruthanum na.'),
          computer: words('You want a first, simple limit for everything, as far in front as possible.', 'Ellathukum mudhal la oru simple limit venum, mudinja alavuku munnadiye venum na.'),
        },
        real: {
          shop: words('Free food at a temple. Each hand gets a stamp at the gate. Who comes a second time is stopped there, not at the big pot.', 'Kovil la anna dhaanam. Gate laye kai la oru stamp vekkuranga. Rendavadhu thadava varavangala angaye niruthuvanga, periya paathiram kitta illa.'),
          computer: words('NGINX or an API gateway in front of the services of an online shop.', 'Oru online kadai oda service-ku munnadi irukura NGINX illana API gateway.'),
        },
      },
      {
        id: 'machine', name: 'Count at the machine', tech: 'Limit in the app',
        good: {
          shop: words('Vicky’s big tins again. But now Bhaskar counts at the machine. He lifts the lid and sees how much is inside. A small tin is one dot, a big one is three. So only one of Vicky’s big tins is ground in each round, and there is time for Usha and Joseph.',
            'Thirumba Vicky oda periya tin. Aana ippo Bhaskar machine kitta ennuranga. Moodiya thorandhu, ulla evlo iruku nu paakuranga. Chinna tin-ku oru pulli, periya tin-ku moonu. So oru round la Vicky oda oru periya tin thaan araipaanga, Usha, Joseph-kum neram iruku.'),
          computer: words('The big requests of App 1 again. But now the app on the server counts. It looks into the request and sees how much work it is. A small one costs one point, a big one three. So only one big request of App 1 is done in each window, and there is time for App 2 and App 3.',
            'Thirumba App 1 oda periya request. Aana ippo server la irukura app-e ennudhu. Request-a paathu evlo vela nu therinjukudhu. Chinnadhuku oru point, perusuku moonu. So oru window la App 1 oda oru periya request thaan nadakum, App 2, App 3-kum neram iruku.'),
        },
        bad: {
          shop: words('Nobody stands at the gate, and Vicky sends small tins without a break. Each one goes into the line first. Only at the machine does Bhaskar look and say, “Too many”. This takes a moment each time. The line fills with tins that he sends away in the end, and Usha and Joseph wait behind them.',
            'Gate la yaarum illa, Vicky break-e illama chinna tin anuppuranga. Ovvonnum mudhalla line la nikkudhu. Machine kitta vandha apram thaan Bhaskar paathu “Romba adhigam” nu solluranga. Ovvoru thadavaiyum idhuku konjam neram aagudhu. Kadaisila avanga thirupi anuppura tin-aale line full aagudhu, Usha, Joseph adhuku pinnadi wait pannuranga.'),
          computer: words('There is no gateway, and App 1 sends small requests without a break. Each one goes into the line first. Only then does the app look at it and answer 429. This takes a moment each time. The line fills with requests that get a 429 in the end, and App 2 and App 3 wait behind them.',
            'Gateway illa, App 1 break-e illama chinna request anuppudhu. Ovvonnum mudhalla line la nikkudhu. Apram thaan server la irukura app adha paathu 429 anuppudhu. Ovvoru thadavaiyum idhuku konjam neram aagudhu. Kadaisila 429 vaangura request-aale line full aagudhu, App 2, App 3 adhuku pinnadi wait pannudhu.'),
        },
        gain: {
          shop: words('Bhaskar knows the work, so he can count what a tin really costs.', 'Bhaskar-ku vela theriyum, so oru tin-ku unmaiya evlo aagum nu avangalaala enna mudiyum.'),
          computer: words('The app knows the user and the work, so it can count what a request really costs.', 'App-ku user-um theriyum, vela-um theriyum. So oru request-ku unmaiya evlo aagum nu adhaala enna mudiyum.'),
        },
        cost: {
          shop: words('Each “no” takes time at the machine, and too many of them block the line.', 'Ovvoru “illa”-kum machine kitta neram aagudhu, adhu adhigamaana line-e ninnudum.'),
          computer: words('Each “no” takes work from the server. And every service must have this code.', 'Ovvoru “illa”-kum server vela paakanum. Ovvoru service layum indha code venum.'),
        },
        when: {
          shop: words('Some tins need much more work than others.', 'Sila tin-ku mathadha vida romba adhiga vela na.'),
          computer: words('Some requests cost much more than others, or the limit depends on what the user paid for. Best with a simple limit in front.', 'Sila request-ku mathadha vida romba selavu, illana user kattura kaasa poruthu limit maarum na. Munnadi oru simple limit-um irundha romba nalladhu.'),
        },
        real: {
          shop: words('A tailor who takes “at most ten hours of work in a week”, not “at most ten dresses”.', '“Vaarathuku pathu dress” nu illama, “vaarathuku pathu mani neram vela” nu order edukura tailor.'),
          computer: words('The GraphQL API of GitHub. It counts points, and a big question costs more points than a small one.', 'GitHub oda GraphQL API. Adhu point thaan ennudhu, periya kelvi-ku chinna kelviya vida adhiga point.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
