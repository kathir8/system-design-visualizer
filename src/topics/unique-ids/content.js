// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// The first view is the village: heading "In the village", button "Village".

export const steps = [
  {
    title: 'Two with the same name',
    shop: {
      en: 'The children of a village plant trees in three groups. Each tree gets a tag with the name of a child. Velu gives water to the trees that need it, and a note tells him which one. “Vani” is easy. Then the note says “Asha”. But there are two girls called Asha! Velu goes to the first tree he sees. The other tree was the thirsty one, and it dries up.',
      ta: 'Oru oorla pasanga moonu group-a pirinju maram nadranga. Ovvoru marathulaiyum oru kuzhandhai oda per potta tag. Thanni venungura marathuku Velu thanni oothuvanga, endha maram nu oru note sollum. “Vani” easy. Apram note la “Asha” nu varudhu. Aana Asha nu rendu ponnunga irukanga! Velu mudhalla kannula patta marathuku poranga. Thaagama irundhadhu innonnu, adhu kaanju poiduchu.',
    },
    computer: {
      en: 'An app saves bus bookings under the name of the traveller. When somebody has paid, a request tells the app which booking to mark. “Vani” is easy. Then a request says “Asha”. But two bookings have this name! The app marks the first one it finds. The other Asha was the one who paid, and her booking is cancelled.',
      ta: 'Oru app bus booking-a payanam pannuravanga per la save pannudhu. Yaaravadhu panam kattuna, endha booking-a mark pannanum nu oru request sollum. “Vani” easy. Apram oru request “Asha” nu varudhu. Aana andha per la rendu booking iruku! App mudhalla kidaicha booking-a mark pannidudhu. Panam kattunadhu innoru Asha, avanga booking cancel aagiduchu.',
    },
  },
  {
    title: 'A number for each one',
    shop: {
      en: 'So Tara sits down at a table and counts. For each new tree, a child runs to her and gets the next number: 1, 2, 3. The number goes on the tag and never changes. Today only a few trees are planted, so nobody waits long. Then the note says “5”. Only one tree has a 5, and Velu goes straight to it.',
      ta: 'So Tara oru table pottu okkandhu ennuranga. Pudhu maram natta, oru kuzhandhai avanga kitta odi poi adutha number vaangum: 1, 2, 3. Andha number tag la irukum, eppovum maaradhu. Inaiku konja maram thaan, so yaarum romba neram wait pannala. Apram note la “5” nu varudhu. 5 potta maram onne onnu thaan, Velu neraa anga poranga.',
    },
    computer: {
      en: 'Now one database counts. For each new booking, a server asks it and gets the next number: 1, 2, 3. The number stays with the booking and never changes. Such a number is called an ID. When no other booking has the same one, it is a unique ID. Then a request says “5 is paid”. Only one booking has ID 5, so the right one is marked.',
      ta: 'Ippo oru database ennudhu. Pudhu booking vandha, server adhu kitta kettu adutha number vaangum: 1, 2, 3. Andha number booking koodave irukum, eppovum maaradhu. Indha maari number-ku peru ID. Vera endha booking-kum adhe number illana, adhu unique ID. Apram oru request “5 paid” nu varudhu. ID 5 onne onnu thaan, so correct-ana booking mark aagudhu.',
    },
  },
  {
    title: 'Everybody asks at one place',
    shop: {
      en: 'The village wants many more trees. The groups plant fast, but every tree needs its own trip to Tara. So trees without a number wait everywhere. Then Tara goes to eat. Three children stand at the empty table, and no tree gets a number until she is back.',
      ta: 'Oorukku innum neraya maram venum. Group ellam fast-a nadranga, aana ovvoru marathukum oru thadava Tara kitta odanum. So number illadha maram ella edathulaiyum wait pannudhu. Apram Tara saapida poranga. Kaali table munnadi moonu pasanga nikkuranga. Tara thirumbi varra varaikum endha marathukum number kidaikala.',
    },
    computer: {
      en: 'Many more people book. The three servers save quickly, but every booking needs its own trip to the one database that counts. So bookings without an ID wait everywhere. Then this database stops. Three requests hang, and no booking gets an ID until it runs again.',
      ta: 'Innum neraya per book pannuranga. Moonu server-um fast-a save pannudhu, aana ovvoru booking-kum ennura database-ku oru thadava poitu varanum. So ID illadha booking ella edathulaiyum wait pannudhu. Apram andha database ninnududhu. Moonu request badhil illama nikkudhu. Database thirumba odura varaikum endha booking-kum ID kidaikala.',
    },
  },
  {
    title: 'Everyone counts alone',
    shop: {
      en: '“Then we count ourselves!” say the groups. Now nobody runs, and each tree gets its number at once. But all three groups start with 1. So there are three trees with a 1, three with a 2 and three with a 3. The note says “2”. Velu waters the 2 of Group A. The thirsty 2 of Group C dries up.',
      ta: '“Appo naangale ennikurom!” nu pasanga solluranga. Ippo yaarum oda vendam, ovvoru marathukum udane number. Aana moonu group-um 1 la irundhu aarambikuranga. So 1 potta maram moonu, 2 moonu, 3 moonu. Note la “2” nu varudhu. Velu, Group A oda 2 ku thanni oothuranga. Thaagama irundha Group C oda 2 kaanju poiduchu.',
    },
    computer: {
      en: 'So each server gets its own counter and its own database. Now nobody has to ask, and each booking gets its ID at once. But all three servers start with 1. So there are three bookings with ID 1, three with 2 and three with 3. The same ID twice is called a collision. One database would refuse the second one, but here each sees only its own. A request says “2 is paid”. The app marks the 2 of Server A. The 2 of Server C was paid, and it is cancelled.',
      ta: 'So ovvoru server-kum sondha counter, sondha database. Ippo yaaraiyum kekka vendam, ovvoru booking-kum udane ID. Aana moonu server-um 1 la irundhu aarambikudhu. So ID 1 la moonu booking, 2 la moonu, 3 la moonu. Ore ID rendu thadava vandha, adhuku peru collision. Ore database-a irundha rendavadha yethukaadhu, aana inga ovvonnukum adhoda booking mattum thaan theriyum. Oru request “2 paid” nu varudhu. App, Server A oda 2-va mark pannudhu. Panam vandhadhu Server C oda 2-ku, aana adhu cancel aagiduchu.',
    },
  },
  {
    title: 'Take four at a time',
    shop: {
      en: 'Now Tara counts for everybody again, but she gives each group a bundle with four numbers. Group A has 1 to 4, Group B has 5 to 8, and Group C has 9 to 12. So no number comes twice. A child runs only once for four trees. When Tara goes to eat, the groups just go on, because their bundles are not empty yet.',
      ta: 'Marubadiyum Tara thaan ellarukum ennuranga, aana ippo ovvoru group-kum naalu number iruka oru kattu kudukuranga. Group A kitta 1 la irundhu 4, Group B kitta 5 la irundhu 8, Group C kitta 9 la irundhu 12. So endha number-um rendu thadava varadhu. Naalu marathuku oru thadava odina podhum. Tara saapida ponaalum pasanga nadradha niruthala, yaen na kattu innum kaali aagala.',
    },
    computer: {
      en: 'Now one database counts for everybody again, but it gives each server a block with four IDs. Server A has 1 to 4, Server B has 5 to 8, and Server C has 9 to 12. So no ID comes twice. A server asks only once for four bookings. Real blocks are often much bigger. When the database stops for a short time, the servers just go on, because their blocks are not empty yet.',
      ta: 'Marubadiyum oru database thaan ellarukum ennudhu, aana ippo ovvoru server-kum naalu ID iruka oru block kudukudhu. Server A kitta 1 la irundhu 4, Server B kitta 5 la irundhu 8, Server C kitta 9 la irundhu 12. So endha ID-um rendu thadava varadhu. Naalu booking-ku oru thadava ketta podhum. Unmaiyana block perumbaalum innum romba perusa irukum. Database konja neram ninnaalum server ellam vela seiyum, yaen na block innum kaali aagala.',
    },
  },
  {
    title: 'A long number by luck',
    shop: {
      en: 'Today Tara is on a trip, so there are no bundles. Each group has a box with ten cards, 0 to 9. A child draws a card without looking, writes it on the tag and puts it back. With one card for a tag there are just ten numbers. Soon two trees have a 7! So now they draw eight times for one tag. The tags are long, but no two are the same.',
      ta: 'Inaiku Tara oorla illa, so kattum illa. Ovvoru group kittaiyum 0 la irundhu 9 varaikum pathu card iruka oru box. Oru kuzhandhai paakama oru card eduthu, tag la ezhudhitu, thirumba box la podum. Ore oru card na, pathu number thaan iruku. Seekirame rendu marathuku 7 vandhuduchu! So ippo oru tag-ku ettu thadava edukuranga. Tag neelam thaan, aana endha rendum onna illa.',
    },
    computer: {
      en: 'Now there is no counter at all. Each server makes a random number, and random means by luck. With only one digit there are just ten IDs. Soon two servers have a booking with a 7! So now each ID gets eight digits, and no two are the same. A real one of this kind has 32 signs, digits and letters, and is called a UUID. There are so many that nobody expects the same one twice.',
      ta: 'Ippo counter-e illa. Ovvoru server-um oru random number podudhu, random na adhirshtathula varradhu. Ore oru digit na, pathu ID thaan iruku. Seekirame rendu server la 7 vandhuduchu! So ippo ovvoru ID-kum ettu digit, endha rendum onna illa. Unmaiyana ID la digit-um letter-um serndhu 32 irukum, adhuku peru UUID. Adhula evlo irukuna, ore ID rendu thadava varum nu yaarum edhirpaaka maatanga.',
    },
  },
  {
    title: 'Time, who, and count',
    shop: {
      en: 'Luck does not tell you which tree is old and which is new. So the groups write three things on the tag: the time, the letter of the group, and a count. The second tree of Group A at 10:01 gets “10:01 A 2”. In the next minute the count starts at 1 again. No tag comes twice, nobody asks Tara, and a later time means a newer tree.',
      ta: 'Adhirshtathula vandha number-a paatha, edhu pazhaya maram, edhu pudhusu nu theriyadhu. So group ellam tag la moonu vishayam ezhudhuranga: neram, group oda letter, apram oru count. 10:01 ku Group A oda rendavadhu marathuku “10:01 A 2”. Adutha nimisham count marubadi 1 la irundhu. Endha tag-um rendu thadava varadhu, Tara kitta yaarum kekka vendam, tag la late-ana neram irundha, adhu pudhu maram.',
    },
    computer: {
      en: 'A random ID does not tell you which booking is old and which is new. So the servers put three things together: the time, the letter of the server, and a count. The second booking of Server A at 10:01 gets “10:01 A 2”. This is called a Snowflake ID. A real one counts in thousandths of a second, has a number for each server, and packs it all into one long number.',
      ta: 'Random ID-a paatha, edhu pazhaya booking, edhu pudhusu nu theriyadhu. So server ellam moonu vishayatha onna serkudhu: neram, server oda letter, apram oru count. 10:01 ku Server A oda rendavadhu booking-ku “10:01 A 2”. Idhuku peru Snowflake ID. Unmaiyana ID, oru second-a aayirama pirichu ennum, ovvoru server-kum oru number vechirukum, ellathaiyum ore neela number-a maathidum.',
    },
  },
  {
    title: 'A clock goes back',
    shop: {
      en: 'The watch of Group B is two minutes fast. Somebody sees it and sets it right, so the watch goes back. Soon it shows 10:04 for the second time, and there are two trees with “10:04 B 1”! So the children make a rule and try again. Never write a time before your last tag. Now the new tree waits a moment, until the watch has caught up. Then they count on: “10:05 B 2”.',
      ta: 'Group B oda watch rendu nimisham fast. Yaaro adha paathu sari pannuranga, so watch pinnadi pogudhu. Konja nerathula adhu rendavadhu thadava 10:04 kaatudhu, “10:04 B 1” nu rendu maram vandhuduchu! So pasanga oru rule pottu marubadi try pannuranga. Kadaisi tag-ku munnadi irukura nerathai ezhudha koodadhu. Ippo pudhu maram konjam wait pannudhu, watch andha nerathuku varra varaikum. Apram count-a thodaruranga: “10:05 B 2”.',
    },
    computer: {
      en: 'The clock of Server B is two minutes fast. It is set right, so it goes back. Soon it shows 10:04 for the second time, and a second booking gets “10:04 B 1”! In one table, a database would refuse it. So the servers get a rule, and we try again. Never use a time before your last ID. Now the new booking waits a moment, until the clock has caught up. Then the server counts on: “10:05 B 2”.',
      ta: 'Server B oda clock rendu nimisham fast. Adha sari pannumbodhu clock pinnadi pogudhu. Konja nerathula adhu rendavadhu thadava 10:04 kaatudhu, innoru booking-kum “10:04 B 1” vandhuduchu! Ore table la irundha database adha yethukaadhu. So server-ku oru rule kuduthu marubadi try pannurom. Kadaisi ID-ku munnadi irukura nerathai use panna koodadhu. Ippo pudhu booking konjam wait pannudhu, clock andha nerathuku varra varaikum. Apram server count-a thodarudhu: “10:05 B 2”.',
    },
  },
  {
    title: 'You use this every day',
    shop: {
      en: 'Today is the big planting day. Each group plants one tree after the other, with hardly a break. When a field is full, the group goes on to the next one. In the end there are more than a hundred trees. Nobody runs to a table and no tree waits, and still no number comes twice.',
      ta: 'Inaiku periya maram nadura naal. Ovvoru group-um onnu pinnadi onna, kitta thatta niruthaama nadranga. Oru field full aana, adutha field-ku poidranga. Kadaisila nooru marathuku mela aagiduchu. Yaarum table-ku oda vendam, endha maramum wait pannala. Appavum endha number-um rendu thadava varala.',
    },
    computer: {
      en: 'It is midnight on New Year, and lakhs of people send a wish. It is the same when everybody books a train for Deepavali. Many servers save at the same moment, and each one makes its own IDs. No server has to ask, no booking waits, and still no ID comes twice. In a chat app, such an ID also helps to keep the messages in the right order.',
      ta: 'New Year naduraathiri, latcha kanakula per wish anuppuranga. Deepavali-ku ellarum train book pannumbodhum adhe kadhai thaan. Neraya server ore nerathula save pannudhu, ovvonnum thaane ID podudhu. Endha server-um yaaraiyum kekka vendam, endha booking-um wait pannala. Appavum endha ID-um rendu thadava varala. Chat app la message-a correct-ana order la vechukavum indha ID udhavum.',
    },
  },
]

export const tryIt = {
  title: 'Now it is your turn',
  shop: {
    en: 'Now the trees are yours. Choose how a tree gets its number. Let the groups plant faster, or send Tara to eat. Draw only one card, or draw eight. Set a watch back, with the rule and without it. When do two trees get the same number, and when do trees wait?',
    ta: 'Ippo indha maram ellam unnodadhu. Oru marathuku number eppadi varanum nu nee mudivu pannu. Group-a innum fast-a nada vidu, illana Tara-va saapida anuppu. Ore oru card edu, illana ettu edu. Oru watch-a pinnadi thiruppu, rule odavum, rule illamalum. Eppo rendu marathuku ore number varudhu? Eppo maram wait pannudhu?',
  },
  computer: {
    en: 'Now the servers are yours. Choose how a booking gets its ID. Let more bookings come, or stop the database that counts. Use one random digit, or use eight. Set a clock back, with the rule and without it. When do two bookings get the same ID, and when do bookings wait?',
    ta: 'Ippo indha server ellam unnodadhu. Oru booking-ku ID eppadi varanum nu nee mudivu pannu. Innum neraya booking varattum, illana ennura database-a niruthu. Ore oru random digit use pannu, illana ettu use pannu. Oru clock-a pinnadi thiruppu, rule odavum, rule illamalum. Eppo rendu booking-ku ore ID varudhu? Eppo booking wait pannudhu?',
  },
}

export const recap = {
  line: {
    en: 'A unique ID is a number that belongs to one thing only, so nobody can mix it up with another one.',
    ta: 'Unique ID na oru porulukku mattum sondhamana number. So adha vera edhoodavum kuzhappika mudiyadhu.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'Nearly always when you save something. Think well about the type when many servers make new IDs at the same time.',
        ta: 'Edhavadhu save panna, kitta thatta eppavume venum. Neraya server ore nerathula pudhu ID podum na, endha type nu nalla yosi.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'You need no special way when one database is enough. Its own counter gives good IDs. And an ID is not needed for things that nobody will ever ask for one by one.',
        ta: 'Oru database podhum na, special-a edhuvum vendam. Adhoda counter-e nalla ID kudukum. Thani thaniya yaarum kekka maatanga nu irukuradhuku ID-e thevai illa.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'You always find exactly the right one, also when two have the same name. And with the right type, many servers work at once and nobody waits for a number.',
        ta: 'Rendu perukku ore per irundhaalum, correct-anadhu thaan kidaikum. Sariyana type na, neraya server onna vela seiyum, number-kaaga yaarum wait panna vendam.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'One counter can make all others wait. Random IDs are long and have no order. IDs with a time need good clocks. And an ID is not a lock: the app must still check who may see the thing behind it.',
        ta: 'Ore oru counter, mathavanga ellaraiyum wait panna vekalam. Random ID neelam, order-um illa. Neram vecha ID-ku nalla clock venum. ID oru pootu illa: adhuku pinnadi irukuradha yaar paakalam nu app thaan check pannanum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'PostgreSQL, MySQL and SQL Server can count by themselves. Most languages can make a UUID, for example with crypto.randomUUID in JavaScript or Guid in C#. Discord uses Snowflake IDs, an idea from Twitter. MongoDB makes an ObjectId with time, luck and a count.',
        ta: 'PostgreSQL, MySQL, SQL Server thaanave ennum. Mukkalvaasi language la UUID poda mudiyum, JavaScript la crypto.randomUUID, C# la Guid maari. Discord use pannuradhu Snowflake ID, andha idea Twitter la irundhu vandhadhu. MongoDB oda ObjectId la neram, random, count moonum iruku.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'Three servers count alone, and each one starts at 1. What happens?',
    options: ['Nothing, it is fast and safe', 'The same ID comes three times', 'The numbers get very long'],
    right: 1,
    why: { en: 'Nobody knows what the others gave out. That was step 4, with three times the number 2.', ta: 'Mathavanga enna number kuduthanga nu yaarukum theriyadhu. Adhu step 4, 2 moonu thadava vandhudhu.' },
  },
  {
    q: 'Why does a UUID work without asking anybody?',
    options: ['There are so many that the same one twice is nearly impossible', 'The servers send each other a list', 'It is a very short number'],
    right: 0,
    why: { en: 'It is long and made by luck. With one digit it went wrong soon, as in step 6.', ta: 'Adhu neelam, adhirshtathula varradhu. Ore oru digit na seekirame thappa aachu, step 6 la paatha maari.' },
  },
  {
    q: 'Your app has one database, and that is enough. What is a simple, good choice?',
    options: ['A Snowflake ID for each server', 'Three counters', 'The counter of the database'],
    right: 2,
    why: { en: 'With one database there is only one place that counts. So no number comes twice.', ta: 'Oru database na, ennura edamum onnu thaan. So endha number-um rendu thadava varadhu.' },
  },
  {
    q: 'A clock is set back. Why is this a danger for Snowflake IDs?',
    options: ['The IDs get too long', 'The same time comes again, so the same ID can come again'],
    right: 1,
    why: { en: 'Time, server and count can all be the same as before. So the server waits, as in step 8.', ta: 'Neram, server, count moonum munnadi maariye varalam. So server wait pannum, step 8 la paatha maari.' },
  },
  {
    q: 'Your booking has the ID 57. You type 58 and see the booking of somebody else. What is missing?',
    options: ['A check who may see this booking', 'A longer ID, that is all', 'A second database'],
    right: 0,
    why: { en: 'Numbers in a row are easy to guess. But also with a long ID, the app must check who asks.', ta: 'Varisaiya vara number-a guess pannuradhu easy. Neelamana ID irundhaalum, kekuradhu yaaru nu app check pannanum.' },
  },
]
