// Six common ways to keep people who work at the same time apart, each with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
const give = (from, to, n, more) => ({ do: 'GIVE', from, to, n, ...more })
const count = { do: 'COUNT' }
const ask = (who) => ({ do: 'ASK', who })
const two = { slips: true, locks: true, workers: 2 }

const TOO_MUCH = { ...two, rule: 'zero', asks: [give('Ravi', 'Meena', 14), ask('Meena')], pair: { every: 6.4, gap: 2.15 } }
const FAMILY = { ...two, rule: 'pair', together: true }
// Everybody needs Meena's number.
const OTHERS = ['Ravi', 'Devi', 'Kumar', 'Latha', 'Mani']
const WEDDING = [...OTHERS.map((n) => give(n, 'Meena', 2)), ...OTHERS.map((n) => give('Meena', n, 2))]
const APART = [give('Ravi', 'Meena', 3), give('Devi', 'Kumar', 2), give('Latha', 'Mani', 4), give('Meena', 'Ravi', 3), give('Kumar', 'Devi', 2), give('Mani', 'Latha', 4)]

export const typesIntro = {
  title: 'How strictly must they be kept apart?',
  text: {
    en: 'It is safest when everybody waits for everybody. But that is slow. So a database lets you choose how much one transaction may see of the others. These steps are called isolation levels. And when two want the same row, there are two ways: wait at the start, or check at the end.',
    ta: 'Ellarum ellarukkagavum wait panna adhu thaan romba safe. Aana adhu slow. So oru transaction mathadhoda vela-ya evlo paakalam nu database la nee choose pannalam. Idhuku peru isolation level. Rendu perukku ore row venum na, rendu vazhi iruku: aarambathula wait pannuradhu, illana kadaisila check pannuradhu.',
  },
}

export const typeGroups = [
  {
    title: 'How much may one see of the others?',
    types: [
      {
        id: 'dirty', name: 'Look at every slip', tech: 'Read uncommitted',
        good: {
          sim: { ...two, peek: true, look: 0.8, asks: [give('Meena', 'Ravi', 3), { ...count, rough: true }, give('Ravi', 'Meena', 3), { ...count, rough: true }], pair: { every: 7.8, gap: 1.7 } },
          shop: {
            en: 'Someone only wants to know about how many coins there are. Selvi is just writing a slip. Arun does not wait for the stamp. Arun counts quickly and also looks at slips that are not finished. The answer is nearly right, and that is good enough here.',
            ta: 'Oruthar “Summa, kitta thatta evlo coin iruku?” nu kekkuranga. Selvi oru slip ezhudhitu irukanga. Arun stamp-ku wait pannala. Mudiyadha slip-aiyum paathu, seekiram ennuranga. Badhil kitta thatta correct, inga adhu podhum.',
          },
          computer: {
            en: 'A request only wants to know about how much money there is. Another transaction is still running. This one does not wait for the commit, and it also reads changes that are not finished. The answer is nearly right, and that is good enough here.',
            ta: 'Oru request-ku kitta thatta evlo panam iruku nu therinja podhum. Innoru transaction innum odudhu. Idhu commit-ku wait pannadhu, mudiyadha change-aiyum padichidum. Badhil kitta thatta correct, inga adhu podhum.',
          },
        },
        bad: {
          sim: { ...TOO_MUCH, peek: true },
          shop: {
            en: 'Ravi has 10 coins and wants to give 14 to Meena. The slip has no stamp yet, but Arun reads it and tells someone: “Meena has 24.” Then the slip is torn up, and Ravi goes home with nothing done. Meena never had 24.',
            ta: 'Ravi kitta 10 coin iruku, aana Meena-ku 14 kudukanum nu kekkuranga. Slip la innum stamp illa, aana Arun adha paathu “Meena kitta 24 iruku” nu solliduranga. Apram slip kizhinjidudhu, Ravi verum kaiyoda kelambuvanga. Meena kitta 24 eppavume illa.',
          },
          computer: {
            en: 'One transaction tries to send more money than there is. Before it ends, another request reads the new number: ₹240. Then the first one fails and is rolled back. The number that was read never counted. This is called a dirty read.',
            ta: 'Oru transaction irukuradha vida adhigama panam anuppa paakudhu. Adhu mudiyuradhuku munnadi, innoru request pudhu number-a padichidudhu: ₹240. Apram mudhal transaction fail aagi rollback aagudhu. Padicha number kanakkulaye illa. Idhuku peru dirty read.',
          },
        },
        gain: {
          shop: { en: 'Nobody waits for a stamp, not even for a big count.', ta: 'Periya kanakku-ku kooda yaarum stamp-ku wait panna vendam.' },
          computer: { en: 'A big read never waits for others, and others do not wait for it.', ta: 'Periya read edhukagavum wait pannadhu, mathadhum adhukaga wait pannadhu.' },
        },
        cost: {
          shop: { en: 'You may tell people numbers that never counted.', ta: 'Kanakkulaye illadha number-a mathavangaluku solla vaaippu iruku.' },
          computer: { en: 'You may read data that is undone a moment later. PostgreSQL does not even offer this. There it works like the next type.', ta: 'Konja nerathula rollback aagura data-va padikka vaaippu iruku. PostgreSQL idha tharadhe illa, anga idhu aduthu irukura type maari thaan vela seiyum.' },
        },
        when: {
          shop: { en: 'You need only a rough number, and a small mistake does no harm.', ta: 'Kitta thatta number podhum, chinna thappu paravala na.' },
          computer: { en: 'You make a rough report, and never when money or stock depends on it.', ta: 'Kitta thatta report podhum na. Panam, stock maari vishayathuku idha eppavum use pannadha.' },
        },
        real: {
          shop: { en: 'Guessing how many people are at a temple festival while they still walk in and out.', ta: 'Kovil thiruvizha la per ulla veliya pogum bodhe, evlo per irupanga nu kitta thatta solluradhu.' },
          computer: { en: 'A page that shows about how many people are watching a match right now.', ta: 'Ippo match-a kitta thatta evlo per paakuranga nu kaatura page.' },
        },
      },
      {
        id: 'committed', name: 'Only stamped slips', tech: 'Read committed',
        good: {
          sim: { ...TOO_MUCH },
          shop: {
            en: 'Again Ravi wants to give more than there is. This time Arun looks only at the book and at stamped slips. So Arun says: “Meena has 10.” The slip is torn up, Ravi goes home with nothing done, and the answer was still right.',
            ta: 'Marubadiyum Ravi irukuradha vida adhigama kuduka paakuranga. Indha thadava Arun book-aiyum stamp potta slip-aiyum mattum thaan paakuranga. So “Meena kitta 10 iruku” nu solluranga. Slip kizhinjidudhu, Ravi verum kaiyoda kelambuvanga, aana badhil correct thaan.',
          },
          computer: {
            en: 'Again a transaction tries to send more money than there is. This time the other request reads only what is committed: ₹100. The first one fails and is rolled back, and the answer was still right.',
            ta: 'Marubadiyum oru transaction irukuradha vida adhigama anuppa paakudhu. Indha thadava innoru request commit aanadha mattum thaan padikudhu: ₹100. Mudhal transaction fail aagi rollback aagudhu, aana badhil correct thaan.',
          },
        },
        bad: {
          sim: { ...two, asks: [give('Mani', 'Ravi', 4), count, give('Ravi', 'Mani', 4), count], pair: { every: 5.8, gap: 0.4 } },
          shop: {
            en: 'Arun counts all coins, one family after the other. While Arun is counting, a slip gets its stamp, and coins move between the first family and the last one. Every number was right when Arun saw it, but the sum is wrong.',
            ta: 'Arun ovvoru kudumbama ella coin-aiyum ennuranga. Ennitu irukum bodhe, oru slip-ku stamp vizhudhu, mudhal kudumbathukum kadaisi kudumbathukum naduvula coin maarudhu. Arun paatha ovvoru number-um appo correct, aana motham thappa varudhu.',
          },
          computer: {
            en: 'A transaction reads the accounts one after the other and adds them up. In the middle, another one commits, and money moves between the first account and the last one. Every number was right when it was read, but the sum is wrong.',
            ta: 'Oru transaction ovvoru account-a padichu kootudhu. Naduvula innonnu commit aagudhu, mudhal account-kum kadaisi account-kum naduvula panam maarudhu. Padicha ovvoru number-um appo correct, aana motham thappa varudhu.',
          },
        },
        gain: {
          shop: { en: 'You never tell people something that is torn up later.', ta: 'Apram kizhiya pora vishayatha yaarukum solla maattom.' },
          computer: { en: 'You never read data that is undone later. Many databases, such as PostgreSQL, use this level if you do not choose.', ta: 'Apram rollback aagura data-va padikka maattom. Nee edhuvum choose pannalana, PostgreSQL maari neraya database idha thaan use pannum.' },
        },
        cost: {
          shop: { en: 'If you look twice, you may see two different numbers.', ta: 'Rendu thadava paatha, rendu vera vera number theriyalam.' },
          computer: { en: 'If one transaction reads twice, it may get two different answers.', ta: 'Ore transaction rendu thadava padicha, rendu vera vera badhil varalam.' },
        },
        when: {
          shop: { en: 'Each question needs only one look into the book.', ta: 'Ovvoru kelvi-kum book-a oru thadava paatha podhum na.' },
          computer: { en: 'Each request is small and simple. For most apps this is a good start.', ta: 'Ovvoru request-um chinnadha, simple-a iruku na. Mukkalvaasi app-ku idhu nalla aarambam.' },
        },
        real: {
          shop: { en: 'A bank passbook. Only what is really done is printed in it.', ta: 'Bank passbook. Unmaiya mudinjadhu mattum thaan adhula print aagum.' },
          computer: { en: 'A shopping app that shows how many shirts are left at this moment.', ta: 'Indha nimisham evlo shirt meedhi iruku nu kaatura shopping app.' },
        },
      },
      {
        id: 'photo', name: 'A photo of the book', tech: 'Repeatable read',
        good: {
          sim: { ...two, photo: true, asks: [give('Mani', 'Ravi', 4), count, give('Ravi', 'Mani', 4), count], pair: { every: 7, gap: 1.3 } },
          shop: {
            en: 'First Arun takes a photo of the book. Then Arun counts from the photo. Selvi can go on working in the book, and the photo does not change. So the sum is always right for the moment of the photo.',
            ta: 'Mudhalla Arun book-a oru photo edukuranga. Apram photo-va paathu ennuranga. Selvi book la vela panninaalum, photo maaradhu. So photo edutha nerathuku motham eppavum correct.',
          },
          computer: {
            en: 'First, the transaction gets a snapshot of the data. It reads only from there. Others can go on changing the rows, and the snapshot does not change. So the sum is always right for the moment of the snapshot.',
            ta: 'Mudhalla transaction-ku data oda oru snapshot kidaikum. Adhula irundhu mattum thaan adhu padikum. Mathadhu row-a maathinaalum, snapshot maaradhu. So snapshot edutha nerathuku motham eppavum correct.',
          },
        },
        bad: {
          sim: { ...FAMILY, photo: true, asks: [give('Ravi', 'Devi', 6), give('Meena', 'Kumar', 6), give('Devi', 'Ravi', 6), give('Kumar', 'Meena', 6)], pair: { every: 6.8, gap: 0.4 } },
          shop: {
            en: 'Ravi and Meena must keep 10 coins together. Now both give 6 away at the same time. Selvi and Arun each look at their own photo, and there it looks fine. They change two different numbers, so nobody notices. Now only 8 are left.',
            ta: 'Ravi-yum Meena-vum serndhu 10 coin vechurukanum. Ippo rendu perum ore nerathula 6 kudukuranga. Selvi-yum Arun-um avanga avanga photo-va paakuranga, anga ellam correct-a theriyudhu. Rendu vera vera number-a maathuradhala yaarum gavanikala. Ippo 8 thaan meedhi.',
          },
          computer: {
            en: 'Two accounts must have ₹100 together. Two transactions each take ₹60 out at the same time. Each looks only at its own snapshot, and there the rule is kept. They change two different rows, so nothing stops them. This is called write skew.',
            ta: 'Rendu account la serndhu ₹100 irukanum. Rendu transaction ore nerathula ₹60 edukudhu. Ovvonnum adhoda snapshot-a mattum paakudhu, anga rule sariya iruku. Rendu vera vera row-a maathuradhala edhuvum thadukkala. Idhuku peru write skew.',
          },
        },
        gain: {
          shop: { en: 'You can count in peace while others go on working.', ta: 'Mathavanga vela pannitu irukum bodhe nee nimmadhiya ennalam.' },
          computer: { en: 'A long report sees the same data from start to end, and nobody has to wait for it. In MySQL this is the normal level.', ta: 'Periya report aarambathula irundhu kadaisi varaikum adhe data-va paakum, adhukaga yaarum wait panna vendam. MySQL la idhu thaan normal level.' },
        },
        cost: {
          shop: { en: 'The photo gets old. And two people with two photos can break a rule together.', ta: 'Photo pazhasu aagidum. Rendu per rendu photo-va paathu, serndhu oru rule-a odaika vaaippu iruku.' },
          computer: { en: 'The snapshot gets old. A rule over several rows can still break. And the database must keep old versions for a while.', ta: 'Snapshot pazhasu aagidum. Pala row serndha rule innum odaiyalam. Pazhaya version-aiyum database konja neram vechurukanum.' },
        },
        when: {
          shop: { en: 'You look at many numbers, and they must fit together.', ta: 'Neraya number paakanum, adhu ellam onnuku onnu porundhanum na.' },
          computer: { en: 'You make a report or a backup from many rows while the app is busy.', ta: 'App busy-a irukum bodhe, neraya row la irundhu report illana backup edukanum na.' },
        },
        real: {
          shop: { en: 'A class photo. Children may walk around later, but in the photo you can count them.', ta: 'Class photo. Apram pasanga odinaalum, photo la avangala ennalam.' },
          computer: { en: 'A bank statement of all accounts at the end of the day.', ta: 'Naal mudivula ella account-oda statement edukura bank app.' },
        },
      },
      {
        id: 'serial', name: 'As if one by one', tech: 'Serializable',
        good: {
          sim: { ...FAMILY, asks: [give('Ravi', 'Devi', 6), give('Meena', 'Kumar', 6), give('Devi', 'Ravi', 6), give('Latha', 'Mani', 2), give('Ravi', 'Devi', 6), give('Meena', 'Kumar', 6), give('Devi', 'Ravi', 6), give('Mani', 'Latha', 2)], pair: { every: 10.6, gap: 0.4 } },
          shop: {
            en: 'The same rule: Ravi and Meena keep 10 coins together. Both want to give 6 away. This time Arun waits until Selvi is finished, and then sees the new numbers. Now it would break the rule. The slip is torn up, and Meena goes home with nothing done.',
            ta: 'Adhe rule: Ravi-yum Meena-vum serndhu 10 coin vechurukanum. Rendu perum 6 kuduka paakuranga. Indha thadava Selvi mudikura varaikum Arun wait panni, pudhu number-a paakuranga. Ippo kudutha rule odaiyum. So slip-a kizhichuduranga, Meena verum kaiyoda kelambuvanga.',
          },
          computer: {
            en: 'The same rule: two accounts must have ₹100 together. This time the second transaction waits and sees what the first one did. Now it would break the rule, so it fails and is rolled back. The result is as if they came one by one.',
            ta: 'Adhe rule: rendu account la serndhu ₹100 irukanum. Indha thadava rendavadhu transaction wait panni, mudhal transaction enna pannuchu nu paakudhu. Ippo panatha anuppina rule odaiyum, so adhu fail aagi rollback aagudhu. Onnu onna vandha maari thaan result.',
          },
        },
        bad: {
          sim: { ...two, rate: 0.5, last: 16, asks: APART.map((g) => ({ ...g, all: true })) },
          shop: {
            en: 'Now everybody wants all six numbers checked before their gift. So the second person at the book must always wait for the first one, even when the gifts are for different families. The line gets long.',
            ta: 'Ippo ellarum, coin kudukuradhuku munnadi aaru number-aiyum paakanum nu kekkuranga. So vera vera kudumbathuku kuduthaalum, book kitta irukura rendavadhu aal eppavum mudhal aalukaga wait pannanum. Line perusa aagudhu.',
          },
          computer: {
            en: 'Now each transaction reads all six rows before it changes two. So the second one must always wait for the first one, even when they change different rows. The line gets long. Some databases do not wait here. They send one back to start again.',
            ta: 'Ippo ovvoru transaction-um rendu row-a maathuradhuku munnadi aaru row-aiyum padikudhu. So vera vera row-a maathinaalum, rendavadhu eppavum mudhal transaction-ku wait pannanum. Line perusa aagudhu. Sila database inga wait pannadhu, onna marubadi aarambika sollidum.',
          },
        },
        gain: {
          shop: { en: 'You can trust the book as if only one person ever worked with it.', ta: 'Oruthar mattum thaan vela pannanga nu nenaikura alavuku book-a nambalam.' },
          computer: { en: 'You can write the code as if no other transaction were there. All rules are kept.', ta: 'Vera transaction-e illa nu nenachu code ezhudhalam. Ella rule-um kaapaathapadum.' },
        },
        cost: {
          shop: { en: 'More waiting, and some slips must be written again.', ta: 'Wait pannuradhu adhigam, sila slip-a marubadi ezhudhanum.' },
          computer: { en: 'More waiting, or more transactions that fail and must start again. Your code must be ready to try again.', ta: 'Wait pannuradhu adhigam, illana neraya transaction fail aagi marubadi aarambikanum. Marubadi try panna un code ready-a irukanum.' },
        },
        when: {
          shop: { en: 'A rule looks at several numbers together, and it must never break.', ta: 'Oru rule pala number-a serthu paakudhu, adhu eppavume odaiya koodadhu na.' },
          computer: { en: 'A rule covers several rows, a mistake is expensive, and there is not too much traffic on the same rows.', ta: 'Oru rule pala row-a serthu paakudhu, thappu nadandha nashtam adhigam, adhe row-ku romba traffic illa na.' },
        },
        real: {
          shop: { en: 'A hospital where one doctor must always be on duty. Two doctors ask for leave on the same day.', ta: 'Eppavum oru doctor duty la irukka vendiya hospital. Rendu doctor ore naal leave kekkuranga.' },
          computer: { en: 'A booking app for a hall, where two bookings must never overlap in time.', ta: 'Hall booking app. Rendu booking ore nerathula vandhuda koodadhu.' },
        },
      },
    ],
  },
  {
    title: 'Two want the same number. What now?',
    types: [
      {
        id: 'lock', name: 'Hold the number', tech: 'Pessimistic lock',
        good: {
          sim: { ...two, asks: WEDDING, pair: { every: 7.4, gap: 0.4 } },
          shop: {
            en: 'Meena has a wedding at home, so every gift needs Meena’s number. Whoever is first puts a padlock on it. The other one waits for a short time and then goes on. No slip has to be written twice.',
            ta: 'Meena veetla kalyanam, so ella gift-kum Meena number venum. Mudhalla varavanga adha pootiduvanga. Innoruthar konja neram wait pannitu, apram vela-ya thodaruvanga. Endha slip-aiyum rendu thadava ezhudha vendam.',
          },
          computer: {
            en: 'One account is very popular, and every payment needs its row. Whichever transaction is first locks the row. The other one waits for a short time and then goes on. No work has to be done twice.',
            ta: 'Oru account romba popular, ella payment-kum adhoda row venum. Mudhalla vara transaction andha row-a lock pannidum. Innonnu konja neram wait pannitu, apram thodarum. Endha vela-yaiyum rendu thadava panna vendam.',
          },
        },
        bad: {
          sim: { ...two, mess: true, asks: [give('Ravi', 'Meena', 3), give('Meena', 'Ravi', 2), give('Devi', 'Kumar', 3), give('Kumar', 'Devi', 2), give('Meena', 'Ravi', 3), give('Ravi', 'Meena', 2), give('Kumar', 'Devi', 3), give('Devi', 'Kumar', 2)], pair: { every: 9.4, gap: 0.3 } },
          shop: {
            en: 'Two families give to each other at the same time. Selvi locks one number and needs the other. Arun has locked that one and needs Selvi’s. Both stand still. After a while Arun tears up the slip and starts again, so Selvi can go on.',
            ta: 'Rendu kudumbam ore nerathula oruthar innorutharku kudukuranga. Selvi oru number-a pooti, innonnu venum nu nikkuranga. Adha Arun pooti vechutu, Selvi kitta irukuradhu venum nu nikkuranga. Rendu perum appadiye nikkuranga. Konja nerathula Arun slip-a kizhichitu marubadi aarambikuranga, so Selvi thodaralam.',
          },
          computer: {
            en: 'Two transactions send money in opposite directions. Each has locked one row and needs the other. Both stand still. This is a deadlock. After a while the database notices it, rolls one back, and that one starts again.',
            ta: 'Rendu transaction edhir edhir-a panam anuppudhu. Ovvonnum oru row-a lock pannitu, innonnukaga nikkudhu. Rendume appadiye nikkudhu. Idhuku peru deadlock. Konja nerathula database adha kandupidichu, onna rollback pannidum, adhu marubadi aarambikum.',
          },
        },
        gain: {
          shop: { en: 'A slip is almost never written twice, even if everybody wants the same number.', ta: 'Ellarukum adhe number venum naalum, slip-a rendu thadava ezhudha vendiyadhu romba kammi.' },
          computer: { en: 'Work is rarely done twice, even if everybody wants the same row.', ta: 'Ellathukum adhe row venum naalum, vela rendu thadava pannuradhu romba kammi.' },
        },
        cost: {
          shop: { en: 'Others wait. And two people can block each other, if each takes the numbers in a different order.', ta: 'Mathavanga wait pannanum. Rendu per vera vera order la number edutha, oruthara oruthar thaduthuduvanga.' },
          computer: { en: 'Others wait. And deadlocks can happen. It helps if every transaction locks the rows in the same order.', ta: 'Mathadhu wait pannanum. Deadlock-um varalam. Ella transaction-um ore order la row-a lock panna adhu udhavum.' },
        },
        when: {
          shop: { en: 'Many people often want the same number, and the work is short.', ta: 'Neraya perukku adikadi adhe number venum, vela-yum chinnadhu na.' },
          computer: { en: 'Many requests often change the same row, and each transaction is short.', ta: 'Neraya request adikadi adhe row-a maathudhu, ovvoru transaction-um chinnadhu na.' },
        },
        real: {
          shop: { en: 'A trial room in a dress shop. You lock the door, and the next one waits.', ta: 'Thuni kadai la trial room. Nee kadhava pootiduva, aduthavanga wait pannuvanga.' },
          computer: { en: 'A train booking app. While you pay, your seat is held for a few minutes. Usually the app saves this as a note, not as a long lock.', ta: 'Train booking app. Nee pay pannura varaikum un seat konja nimisham hold la irukum. Mukkalvaasi app idha periya lock-a illama, oru kurippa save pannum.' },
        },
      },
      {
        id: 'version', name: 'Check before the stamp', tech: 'Optimistic lock',
        good: {
          sim: { slips: true, workers: 2, check: true, rate: 0.45, asks: APART },
          shop: {
            en: 'There are no padlocks here. Everybody starts at once. Just before the stamp, they look once more: is the number still the same? Here people give to different families, so it always is. Nobody waits for the other.',
            ta: 'Inga poottu edhuvum illa. Ellarum udane aarambikuranga. Stamp podradhuku munnadi innoru thadava paakuranga: number innum adhe thaana? Inga vera vera kudumbathuku kudukuradhala, eppavum adhe thaan. Yaarum innorutharukaga wait pannala.',
          },
          computer: {
            en: 'There are no locks while the work goes on. Each row has a version number. Just before the commit the app looks: is the version still the same? Here requests change different rows, so it always is. Nobody waits for the other.',
            ta: 'Vela nadakum bodhu lock edhuvum illa. Ovvoru row-kum oru version number iruku. Commit-ku munnadi app paakum: version innum adhe thaana? Inga request vera vera row-a maathuradhala, eppavum adhe thaan. Edhuvum innonnukaga wait pannala.',
          },
        },
        bad: {
          sim: { slips: true, workers: 2, check: true, asks: WEDDING, pair: { every: 10.8, gap: 1.2 } },
          shop: {
            en: 'Now there is the wedding, and every gift needs Meena’s number. Arun writes a whole slip, looks once more, and the number has changed. The slip is torn up, and Arun begins again. The first slip was work for nothing.',
            ta: 'Ippo kalyanam, ella gift-kum Meena number venum. Arun mulu slip-aiyum ezhudhitu, innoru thadava paatha, number maariduchu. Slip-a kizhichitu, Arun marubadi aarambikuranga. Mudhal slip-ku potta vela veen.',
          },
          computer: {
            en: 'Now every request needs the same row. One does all its work, looks at the version, and it has changed. Everything is rolled back, and it begins again. The first try was work for nothing.',
            ta: 'Ippo ella request-kum adhe row venum. Onnu ella vela-yaiyum mudichitu version-a paatha, adhu maariduchu. Ellam rollback aagi, marubadi aarambikudhu. Mudhal try-ku potta vela veen.',
          },
        },
        gain: {
          shop: { en: 'Nobody waits, and nobody can block anybody.', ta: 'Yaarum wait panna vendam, yaarum yaaraiyum thadukka mudiyadhu.' },
          computer: { en: 'Nobody waits while others think. It also works when a user keeps a page open for a long time.', ta: 'Mathavanga yosikum bodhu yaarum wait panna vendam. User oru page-a romba neram thirandhu vechaalum idhu vela seiyum.' },
        },
        cost: {
          shop: { en: 'If many want the same number, slips are written again and again.', ta: 'Neraya perukku adhe number venum na, slip-a marubadi marubadi ezhudhanum.' },
          computer: { en: 'If many change the same row, work is done again and again. Your code must look at the version and try again.', ta: 'Neraya request adhe row-a maathina, vela marubadi marubadi nadakum. Un code version-a paathu, marubadi try pannanum.' },
        },
        when: {
          shop: { en: 'Two people rarely want the same number.', ta: 'Rendu perukku adhe number venum nradhu apoorvam na.' },
          computer: { en: 'Two requests rarely change the same row, or a user edits something for a long time.', ta: 'Rendu request adhe row-a maathuradhu apoorvam na, illana user oru vishayatha romba neram edit pannuranga na.' },
        },
        real: {
          shop: { en: 'You see the last shirt on the shelf, decide, and look again at the counter if it is still there.', ta: 'Kadaisi shirt-a paathu, yosichu, counter kitta vandhu adhu innum iruka nu marubadi paakuradhu.' },
          computer: { en: 'A shared wiki page. When you save, it tells you that someone else has changed the page.', ta: 'Pala per edit pannura wiki page. Nee save pannum bodhu, vera yaaro maathitanga nu adhu sollum.' },
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
