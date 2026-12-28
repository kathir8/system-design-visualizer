// The common ways to make unique IDs, each taught with a good day and a bad day.
// `name` and `tech` are always English. Code for each type lives in notes.js, not here.
// Every explanation has a `shop` (Village) and a `computer` version, each in `en` and `ta`.
const words = (en, ta) => ({ en, ta })

export const typesIntro = {
  title: 'Many ways to one number',
  text: words(
    'A small place and a big place need different numbers. Sometimes one person can count for all. Sometimes nobody can be asked, or the newest must be easy to find. Short, in order, and without asking: it is hard to get all three. So there are different types. One extra kind is made from the thing itself, so the same thing always gets the same ID.',
    'Chinna edathuku oru maari number venum, periya edathuku vera maari. Sila neram oruthare ellarukum ennalam. Sila neram yaaraiyum kekka mudiyadhu, illana pudhusu edhu nu seekiram theriyanum. Number chinnadha, order la, yaaraiyum kekkama varanum na, moonum onna kidaikuradhu kashtam. Adhanala thaan vera vera type. Porula vechu ID podura oru vagai kooda iruku, adhula ore porulukku eppovum ore ID thaan varum.',
  ),
}

export const typeGroups = [
  {
    title: 'Who gives out the numbers?',
    types: [
      {
        id: 'counter', name: 'One table counts', tech: 'Auto-increment, sequence',
        good: {
          shop: words(
            'Only a few trees are planted today, one after the other. For each one, a child runs to Tara and gets the next number. The numbers are short and easy to say. And tree 6 always got its number after tree 5.',
            'Inaiku konja maram thaan, onnu pinnadi onna nadranga. Ovvonnukum oru kuzhandhai Tara kitta odi poi adutha number vaangudhu. Number chinnadhu, solla easy. 6 potta marathuku, 5 potta marathuku apram thaan number kidaichuruku.'),
          computer: words(
            'Only a few bookings come, one after the other. For each one, a server asks the database and gets the next ID. The IDs are short and easy to read. And booking 6 always got its ID after booking 5.',
            'Konja booking thaan, onnu pinnadi onna varudhu. Ovvonnukum server database kitta kettu adutha ID vaangudhu. ID chinnadhu, padikka easy. Booking 6-ku, booking 5-ku apram thaan ID kidaichuruku.'),
        },
        bad: {
          shop: words(
            'Tara gets a headache and goes home. Nobody else knows the next number. The children stand at the empty table, and more and more trees wait without a number.',
            'Tara-ku thalaivali, veetuku poidranga. Adutha number enna nu vera yaarukum theriyadhu. Pasanga kaali table munnadi nikkuranga, number illama wait pannura maram adhigam aagitte pogudhu.'),
          computer: words(
            'The database that counts stops. No other machine knows the next ID. The requests of the servers hang, and more and more bookings wait without an ID.',
            'Ennura database ninnududhu. Adutha ID enna nu vera endha machine-kum theriyadhu. Server anuppuna request badhil illama nikkudhu, ID illama wait pannura booking adhigam aagitte pogudhu.'),
        },
        gain: {
          shop: words('It is very simple. Short numbers, always going up.', 'Romba simple. Chinna number, eppovum yerikitte pogum.'),
          computer: words('It is very simple, and the database does it for you. The IDs are small and always go up.', 'Romba simple, database-e paathukum. ID chinnadhu, eppovum yerikitte pogum.'),
        },
        cost: {
          shop: words('Everybody needs the one table. And who sees tree 57 can guess that there is a tree 56 too.', 'Ellarukum andha oru table venum. 57 potta maratha paathavanga, 56-um irukum nu guess pannidalam.'),
          computer: words('Everybody needs the one database. And who sees ID 57 can guess ID 56, and about how many bookings you have.', 'Ellarukum andha oru database venum. ID 57-a paathavanga 56-a guess pannidalam, unkitta evlo booking iruku nu kooda therinjidum.'),
        },
        when: {
          shop: words('All trees stand near one table.', 'Ella maramum oru table pakkathulaye irundha.'),
          computer: words('You have one main database. This is a good start for most apps.', 'Oru main database thaan iruku na. Mukkalvaasi app-ku idhu nalla aarambam.'),
        },
        real: {
          shop: words('A doctor’s waiting room. One person gives out the tokens: 1, 2, 3.', 'Doctor clinic. Oruthar token kudupanga: 1, 2, 3.'),
          computer: words('A small web shop with one database: order 1, order 2, order 3.', 'Oru database vechiruka chinna web shop: order 1, order 2, order 3.'),
        },
      },
      {
        id: 'steps', name: 'Everybody jumps by three', tech: 'Counter with steps',
        good: {
          shop: words(
            'There are three groups, so each one always jumps by three. Group A takes 1, 4, 7. Group B takes 2, 5, 8. Group C takes 3, 6, 9. They agreed on this once, and now nobody has to ask. No number comes twice.',
            'Moonu group iruku, so ovvoruthar-um moonu moonaa thaandi poranga. Group A-ku 1, 4, 7. Group B-ku 2, 5, 8. Group C-ku 3, 6, 9. Idha oru thadava pesi mudivu pannitanga, ippo yaaraiyum kekka vendam. Endha number-um rendu thadava varadhu.'),
          computer: words(
            'There are three servers, and each one has its own counter that jumps by three. Server A takes 1, 4, 7. Server B takes 2, 5, 8. Server C takes 3, 6, 9. This is set once, and then no server has to ask. No ID comes twice.',
            'Moonu server iruku, ovvonnukum moonu moonaa thaandura sondha counter. Server A-ku 1, 4, 7. Server B-ku 2, 5, 8. Server C-ku 3, 6, 9. Idha oru thadava set panna podhum, apram endha server-um yaaraiyum kekka vendam. Endha ID-um rendu thadava varadhu.'),
        },
        bad: {
          shop: words(
            'Two groups started and jump by two: A takes 1, 3, 5, and B takes 2, 4, 6. Now Group C comes and jumps by three: 3, 6, 9. But nobody told A and B to change. So the 3, the 6 and the 9 are there twice.',
            'Mudhalla rendu group thaan, so rendu rendaa thaandranga: A-ku 1, 3, 5, B-ku 2, 4, 6. Ippo Group C vandhu moonu moonaa thaandranga: 3, 6, 9. Aana A-vum B-um maathanum nu yaarum sollala. So 3, 6, 9 moonum rendu thadava iruku.'),
          computer: words(
            'Two servers started and jump by two: A takes 1, 3, 5, and B takes 2, 4, 6. Now Server C starts and jumps by three: 3, 6, 9. But A and B still have the old setting. So the IDs 3, 6 and 9 are there twice. Each server has its own database, so none of them sees it.',
            'Mudhalla rendu server thaan, so rendu rendaa thaandudhu: A-ku 1, 3, 5, B-ku 2, 4, 6. Ippo Server C start aagi moonu moonaa thaandudhu: 3, 6, 9. Aana A-kum B-kum innum pazhaya setting thaan. So ID 3, 6, 9 moonum rendu thadava iruku. Ovvoru server-kum sondha database, so edhukum idhu theriyala.'),
        },
        gain: {
          shop: words('The numbers are short, and nobody walks to a table.', 'Number chinnadhu, yaarum table-ku poga vendam.'),
          computer: words('The IDs are small, and each server counts alone, also when another one stops.', 'ID chinnadhu. Innoru server ninnaalum, ovvonnum thaniya ennum.'),
        },
        cost: {
          shop: words('A new group means a new rule for all. And a bigger number is not always a newer tree.', 'Pudhu group vandha ellarukum pudhu rule. Periya number na pudhu maram nu solla mudiyadhu.'),
          computer: words('One more server means a new setting on all of them, and it must start above all old IDs. And a bigger ID is not always newer.', 'Innoru server vandha ellathulaiyum setting maathanum, adhuvum pazhaya ID ellathukum mela aarambikanum. Periya ID na pudhusu nu solla mudiyadhu.'),
        },
        when: {
          shop: words('There are a few groups, and this will not change for a long time.', 'Konja group thaan, adhuvum romba naalaiku maaradhu na.'),
          computer: words('You have two or three databases that all take new rows, and this number stays the same.', 'Rendu moonu database, ellame pudhu row vaangudhu, andha ennikkai maaradhu na.'),
        },
        real: {
          shop: words('The two sides of many streets. One side has the houses 1, 3, 5, and the other side has 2, 4, 6.', 'Neraya street la oru pakkam veedu 1, 3, 5, edhir pakkam 2, 4, 6.'),
          computer: words('A school app with one database in each of two buildings. Both save new students, also when the line between them is cut.', 'Rendu building, ovvonnulaiyum oru database vechiruka school app. Naduvula connection cut aanaalum rendume pudhu student-a save pannum.'),
        },
      },
      {
        id: 'blocks', name: 'A bundle for each group', tech: 'ID blocks (Hi/Lo)',
        good: {
          shop: words(
            'This time each bundle has six numbers. The three children run to Tara once. Then Tara goes home, and it does not matter. For all 18 trees, no child has to run again, and no tree waits.',
            'Indha thadava ovvoru kattulaiyum aaru number. Moonu pasangalum oru thadava Tara kitta poranga. Apram Tara veetuku poidranga, aana adhunala prachanai illa. 18 marathukum yaarum thirumba oda vendam, endha maramum wait pannala.'),
          computer: words(
            'This time each block has six IDs. The three servers ask the database once. Then the database stops, and it does not matter. For all 18 bookings, no server has to ask again, and no booking waits.',
            'Indha thadava ovvoru block laiyum aaru ID. Moonu server-um oru thadava database-a kekudhu. Apram database ninnududhu, aana adhunala prachanai illa. 18 booking-kum endha server-um thirumba kekka vendam, endha booking-um wait pannala.'),
        },
        bad: {
          shop: words(
            'Group B has used only the 5, and then the children lose their bundle. The 6, the 7 and the 8 are gone. The group gets a new bundle and goes on with 13. In Tara’s list three numbers stay empty for ever, and people ask: where are these trees?',
            'Group B 5-a mattum thaan use pannirukanga, adhukulla kattu tholanju poiduchu. 6, 7, 8 ini illa. Avanga pudhu kattu vaangi 13 la irundhu thodaruranga. Tara oda list la moonu number eppovum kaali thaan. Ellarum kekuranga: andha maram ellam enga?'),
          computer: words(
            'Server B has used only ID 5, and then it restarts and forgets its block. The IDs 6, 7 and 8 are lost. The server gets a new block and goes on with 13. In the list three IDs stay empty for ever, and people ask: where are these bookings?',
            'Server B ID 5-a mattum thaan use pannuchu, apram restart aagi block-a marandhuduchu. ID 6, 7, 8 poiduchu. Adhu pudhu block vaangi 13 la irundhu thodarudhu. List la moonu ID eppovum kaali thaan. Ellarum kekuranga: andha booking ellam enga?'),
        },
        gain: {
          shop: words('Short numbers, no double, and very few trips.', 'Chinna number, rendu thadava varadhu, romba konja thadava odina podhum.'),
          computer: words('Small IDs, no double, and very few questions to the database.', 'Chinna ID, rendu thadava varadhu, database-a romba konja thadava thaan kekkum.'),
        },
        cost: {
          shop: words('Some numbers are never used, and the numbers do not show which tree is newer.', 'Sila number use aagave aagadhu, edhu pudhu maram nu number-a vechu solla mudiyadhu.'),
          computer: words('Some IDs are never used, and the IDs do not show which booking is newer.', 'Sila ID use aagave aagadhu, edhu pudhu booking nu ID-a vechu solla mudiyadhu.'),
        },
        when: {
          shop: words('Many groups plant fast, and short numbers are important.', 'Neraya group fast-a nadranga, number-um chinnadha irukanum na.'),
          computer: words('Many servers save a lot into one database, and small numbers are important.', 'Neraya server oru database la romba save pannudhu, number-um chinnadha irukanum na.'),
        },
        real: {
          shop: words('Bill books with ready numbers. Each salesman takes one book along: 1 to 100, or 101 to 200.', 'Number potta bill book. Ovvoru salesman-um onnu eduthutu poranga: 1 to 100, illana 101 to 200.'),
          computer: words('A shop app on tablets. In the morning each tablet gets a block of bill numbers, and it can also sell without internet.', 'Tablet la odura shop app. Kaalaila ovvoru tablet-kum bill number block kidaikum, internet illanaalum bill poda mudiyum.'),
        },
      },
    ],
  },
  {
    title: 'How does it work without asking?',
    types: [
      {
        id: 'random', name: 'Eight cards by luck', tech: 'UUID version 4',
        good: {
          shop: words(
            'Groups A and B draw their numbers and ask nobody. Later Group C comes too. It needs no letter on the tag, no bundle and no rule from the others. It takes a box with cards and starts at once. Still no number comes twice.',
            'Group A-vum B-um card eduthu number podranga, yaaraiyum kekala. Apram Group C-um varanga. Tag la letter vendam, kattu vendam, mathavanga rule-um vendam. Oru card box eduthu udane aarambikuranga. Appavum endha number-um rendu thadava varala.'),
          computer: words(
            'Servers A and B make random IDs and ask nobody. Later Server C starts too. It needs no server number, no block and no setting from the others. It starts at once. Still no ID comes twice.',
            'Server A-vum B-um random ID podudhu, yaaraiyum kekala. Apram Server C-um start aagudhu. Server number vendam, block vendam, matha server oda setting-um vendam. Udane aarambikudhu. Appavum endha ID-um rendu thadava varala.'),
        },
        bad: {
          shop: words(
            'Today Tara writes every tree into her book, and the numbers there must be in order. But a number by luck belongs anywhere, often on a full page. Then she must cut the page in two and put half of the lines on a new page. Meanwhile the children wait.',
            'Inaiku Tara ella maratha-um avanga book la ezhudhuranga, anga number order la irukanum. Aana adhirshtathula vandha number enga venaalum varum, adikadi full-ana page la. Appo andha page-a rendaa pirichu, paadhi line-a pudhu page ku maathanum. Adhu varaikum pasanga wait pannuranga.'),
          computer: words(
            'Now the database saves every booking in the order of the IDs. But a random ID belongs anywhere, often on a full page. Then the database must cut the page in two and move half of the rows to a new page. This is called a page split. In our picture the servers wait for it.',
            'Ippo database ella booking-aiyum ID order la save pannudhu. Aana random ID enga venaalum varum, adikadi full-ana page la. Appo database andha page-a rendaa pirichu, paadhi row-va pudhu page ku maathanum. Idhuku peru page split. Namma picture la server ellam adhu varaikum wait pannudhu.'),
        },
        gain: {
          shop: words('Everybody can start at any time, at any place, and ask nobody.', 'Yaar venaalum, eppo venaalum, enga venaalum aarambikalam. Yaaraiyum kekka vendam.'),
          computer: words('Any server, or even a phone without internet, can make one. It says nothing about time or place.', 'Endha server-um poda mudiyum, internet illadha phone kooda. Neram, edam pathi adhu edhuvum solladhu.'),
        },
        cost: {
          shop: words('The number is long, hard to say aloud, and has no order.', 'Number neelam, vaaila solla kashtam, order-um illa.'),
          computer: words('It is long, 36 signs when you write it with its lines. And in a big table, random places make saving slower.', 'Adhu neelam, naduvula varra kodu-oda 36 ezhuthu. Periya table la random edam na, save pannuradhu slow aagum.'),
        },
        when: {
          shop: words('The groups do not know each other, and nobody must see when a tree was planted.', 'Group-ku oruthara oruthar theriyadhu, eppo nattadhu nu yaarukum theriya koodadhu na.'),
          computer: words('IDs are made in many places that do not know each other, or the ID must not show the time.', 'Onnukonnu theriyadha neraya edathula ID varudhu, illana ID la neram theriya koodadhu na.'),
        },
        real: {
          shop: words('A pack of 52 playing cards. Shuffle it well, and you will not get the same order again, because so many are possible.', '52 cards iruka oru seettu kattu. Nalla kalachu potta, adhe varisai marubadi varaadhu, yaen na avlo vidhama varalam.'),
          computer: words('A notes app. You write a note in the train without internet, and the phone gives it an ID by itself.', 'Notes app. Internet illama train la oru note ezhudhura, phone-e adhuku ID kuduthidum.'),
        },
      },
      {
        id: 'timerandom', name: 'Time first, then luck', tech: 'UUID version 7, ULID',
        good: {
          shop: words(
            'Now the tag starts with the time, and then come two digits by luck. Tara writes the trees into her book again. The time only goes up, so a new tree never belongs on an old page. Here it is always the last page. When that page is full, she just takes an empty one. She never cuts a page.',
            'Ippo tag la mudhalla neram, apram adhirshtathula varra rendu digit. Tara marubadiyum maratha ellam book la ezhudhuranga. Neram munnadi thaan pogum, so pudhu maram pazhaya page ku pogadhu. Inga adhu eppovum kadaisi page la thaan varudhu. Andha page full aana, oru kaali page edutha podhum. Page-a pirikave vendam.'),
          computer: words(
            'Now the ID starts with the time, and then comes a random part, here two digits. The database saves the bookings in the order of the IDs again. The time only goes up, so a new booking hardly ever belongs on an old page. Here it is always the last page. When that page is full, the database takes an empty one. In our picture there is no page split.',
            'Ippo ID la mudhalla neram, apram oru random paadhi, inga rendu digit. Database marubadiyum booking ellam ID order la save pannudhu. Neram munnadi thaan pogum, so pudhu booking pazhaya page ku poradhu romba aridhu. Inga adhu eppovum kadaisi page la thaan varudhu. Andha page full aana, database oru kaali page edukum. Namma picture la page split-e illa.'),
        },
        bad: {
          shop: words(
            'The first tree of the day gets a ribbon. All three groups plant in the same minute: first A, then B, then C. So the time is the same, and only luck decides the order in the book. C stands on top there, and the ribbon goes to the wrong tree.',
            'Inaiku natta mudhal marathuku oru ribbon. Moonu group-um ore nimishathula nadranga: mudhalla A, apram B, apram C. Neram onnu thaan, so book la order-a adhirshtam thaan mudivu pannudhu. Anga C mela iruku, ribbon thappana marathuku pogudhu.'),
          computer: words(
            'The first booking of the day gets a gift. All three servers save in the same minute, and our picture counts time only in minutes: first A, then B, then C. So the time in the ID is the same, and only the random part decides the order. The ID of C comes first, and the gift goes to the wrong booking.',
            'Inaiku mudhal booking-ku oru gift. Namma picture nerathai nimishama thaan ennudhu, moonu server-um ore nimishathula save pannudhu: mudhalla A, apram B, apram C. ID la neram onnu thaan, so random paadhi thaan order-a mudivu pannudhu. C oda ID mudhalla varudhu, gift thappana booking-ku pogudhu.'),
        },
        gain: {
          shop: words('Nobody is asked, and a later time means a newer tree.', 'Yaaraiyum kekka vendam, tag la late-ana neram irundha, adhu pudhu maram.'),
          computer: words('Nobody is asked, no server needs a number, and saving into a big table stays quick.', 'Yaaraiyum kekka vendam, server-ku number-um vendam, periya table la save pannuradhum fast-a irukum.'),
        },
        cost: {
          shop: words('It is long, and everybody can read when the tree was planted. In the same minute, only luck decides the order.', 'Neelam, eppo nattadhu nu yaar venaalum padichidalam. Ore nimishathula nattadhuku order-a adhirshtam thaan mudivu pannum.'),
          computer: words('It is as long as the other UUIDs, and everybody can read the time from it. Two IDs from the same moment can be in the wrong order.', 'Matha UUID maariye neelam, adhula irundhu nerathai yaar venaalum padichidalam. Ore nerathula vandha rendu ID order thappa irukalam.'),
        },
        when: {
          shop: words('Many groups plant without asking, and the book must stay in order.', 'Neraya group kekkama nadranga, book-um order la irukanum na.'),
          computer: words('Many servers make IDs, and they are the main key of a big table. For new apps this is often a good choice.', 'Neraya server ID podudhu, adhu periya table oda main key na. Pudhu app-ku idhu perumbaalum nalla choice.'),
        },
        real: {
          shop: words('A gift coupon from a shop. It has a date, and a code of mixed letters and digits that nobody can guess.', 'Kadai la kudukura gift coupon. Adhula oru date irukum, apram letter-um digit-um kalandha oru code, adha yaaraalaiyum guess panna mudiyadhu.'),
          computer: words('A payment app that keeps lakhs of payments a day. The newest ones are together, and most people ask for these.', 'Oru naalaiku latcha kanakula payment save pannura payment app. Pudhusu ellam onna irukum, mukkalvaasi per adha thaan kekuranga.'),
        },
      },
      {
        id: 'snowflake', name: 'Time, group, count', tech: 'Snowflake ID',
        good: {
          shop: words(
            'Group A is very quick and plants three trees in one minute: “10:01 A 1”, “10:01 A 2” and “10:01 A 3”. Group B plants in this minute too, but with its own letter. So no tag comes twice, and the tags are still short.',
            'Group A romba fast, ore nimishathula moonu maram nadranga: “10:01 A 1”, “10:01 A 2”, “10:01 A 3”. Adhe nimisham Group B-um nadranga, aana avanga letter vera. So endha tag-um rendu thadava varadhu, tag-um chinnadhave iruku.'),
          computer: words(
            'Server A is very busy and saves three bookings in one minute: “10:01 A 1”, “10:01 A 2” and “10:01 A 3”. Server B saves in this minute too, but with its own letter. So no ID comes twice, and the IDs are only half as long as a UUID.',
            'Server A romba busy, ore nimishathula moonu booking save pannudhu: “10:01 A 1”, “10:01 A 2”, “10:01 A 3”. Adhe nimisham Server B-um save pannudhu, aana adhoda letter vera. So endha ID-um rendu thadava varadhu, UUID-a vida paadhi neelam thaan.'),
        },
        bad: {
          shop: words(
            'A new group comes and paints a B on its sign. But there is a Group B already! In the same minute both plant their first tree. Both write “10:01 B 1”. It happens again and again, because nobody checked the letters.',
            'Oru pudhu group vandhu avanga board la B nu ezhudhuranga. Aana Group B munnadiye iruku! Ore nimishathula rendu perum mudhal maratha nadranga. Rendu perum “10:01 B 1” nu ezhudhuranga. Idhu thirumba thirumba nadakudhu, yaen na letter-a yaarum check pannala.'),
          computer: words(
            'A new server starts and gets the letter B. But there is a Server B already! In the same minute both save their first booking. Both make the ID “10:01 B 1”. Each one has its own database, so neither of them sees the double. It happens again and again, because nobody checked the letters.',
            'Oru pudhu server start aagudhu, adhuku B nu letter kidaikudhu. Aana Server B munnadiye iruku! Ore nimishathula rendum mudhal booking-a save pannudhu. Rendum “10:01 B 1” nu ID podudhu. Rendukum sondha database, so rendukume idhu theriyala. Idhu thirumba thirumba nadakudhu, yaen na letter-a yaarum check pannala.'),
        },
        gain: {
          shop: words('Nobody is asked, the tag is short, and the time stands in front.', 'Yaaraiyum kekka vendam, tag chinnadhu, neram mudhalla iruku.'),
          computer: words('Nobody is asked for each ID, the IDs are nearly in the order of time, and each one needs only half the space of a UUID.', 'Ovvoru ID-kum yaaraiyum kekka vendam, ID ellam kitta thatta neram order la varum, UUID-ku thevaiyana edathula paadhi podhum.'),
        },
        cost: {
          shop: words('Somebody must give each group its own letter, and all watches must be right. In the same minute, the letter decides the order, not who was first.', 'Ovvoru group-kum oru thani letter-a yaaravadhu kudukanum, ella watch-um correct-a irukanum. Ore nimishathula yaar mudhalla nu paakaadhu, letter thaan order-a mudivu pannum.'),
          computer: words('Each server needs its own number, and good clocks. Two IDs from the same moment can be in the wrong order. JavaScript cannot hold such a big number exactly, so send it as text.', 'Ovvoru server-kum thani number venum, nalla clock-um venum. Ore nerathula vandha rendu ID order thappa irukalam. Ivlo periya number-a JavaScript-aala correct-a vechuka mudiyadhu, so text-a anuppu.'),
        },
        when: {
          shop: words('Many groups plant very fast, and the newest trees must be easy to find.', 'Neraya group romba fast-a nadranga, pudhu maram seekiram kidaikanum na.'),
          computer: words('You have very many new things each second, and you want them short and nearly in the order of time.', 'Ovvoru second-um romba neraya pudhusa varudhu, adhu chinnadhavum kitta thatta neram order layum venum na.'),
        },
        real: {
          shop: words('A bus ticket from the conductor. It has the time, the number of the bus, and a count.', 'Conductor kudukura bus ticket. Adhula neram, bus number, apram oru count irukum.'),
          computer: words('Messages in a big chat app. The documentation of Discord shows that each message there has a Snowflake ID.', 'Periya chat app la message ellam. Discord-la ovvoru message-kum Snowflake ID thaan nu avanga documentation laye iruku.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
