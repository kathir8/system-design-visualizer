// Every common way to get a change out of a database, with a good day and a bad day.
// `name` and `tech` are always English. Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
const both = ([en, ta], [cen, cta]) => ({ shop: { en, ta }, computer: { en: cen, ta: cta } })
const facts = both

export const typesIntro = {
  title: 'Five ways out of the book',
  text: {
    en: 'Two questions decide. Must Kamala think of a note for each change, or does it work without that? And how much work is it for everybody? Each way is good for something, and each one has its price. In all five, a change can come twice, so Muthu always keeps his numbers.',
    ta: 'Rendu kelvi thaan mudivu pannum. Ovvoru maatrathukum Kamala note pathi yosikanuma, illa adhu illamaye velai nadakuma? Apram, ellarukum adhu evlo velai? Ovvoru vazhikum oru nalladhu iruku, ovvonnukum oru selavum iruku. Anju vazhilayum oru maatram rendu thadava varalam, so Muthu eppovum number ezhudhi veppanga.',
  },
}

export const typeGroups = [
  {
    title: 'Somebody must think of a note. Who fetches it?',
    types: [
      {
        id: 'poll', name: 'Look for new notes', tech: 'Outbox with polling',
        good: both(
          ['Anand looks in the book every few seconds. When there is a note without a tick, he brings it to the kitchen. Three customers come this morning, and all three notes get there. He needs only the book, and nothing new has to be bought.', 'Anand konja second-ku oru thadava book-a paakuranga. Tick illadha note irundha, adha kitchen-ku kondu poranga. Kaalaila moonu customer varanga, moonu note-um poi serudhu. Avangaluku book mattum podhum, pudhusa edhuvum vaanga vendam.'],
          ['The relay asks the outbox every few seconds. When there is a message without a mark, it sends it to the queue. Three users come this morning, and all three messages get there. It needs only a normal question to the database, and no special tool.', 'Relay konja second-ku oru thadava outbox kitta kekkudhu. Mark illadha message irundha, adha queue-ku anuppudhu. Kaalaila moonu user varanga, moonu message-um poi serudhu. Database kitta oru saadhaarana kelvi podhum, special tool edhuvum vendam.']),
        bad: both(
          ['It is a quiet afternoon. Anand looks into the book again and again, and nearly every look is for nothing. Only Sekar comes. And even then, his note has to wait until Anand looks the next time.', 'Idhu amaidhiyana madhiyam. Anand thirumba thirumba book-a paakuranga, mukkalvaasi paathadhu veen thaan. Sekar mattum thaan varanga. Appavum, Anand adutha thadava paakura varaikum avanga note wait pannanum.'],
          ['It is a quiet afternoon. The relay asks the database again and again, and nearly every question is for nothing. Only Sekar comes. And even then, his message has to wait until the relay asks the next time.', 'Idhu amaidhiyana madhiyam. Relay thirumba thirumba database kitta kekkudhu, mukkalvaasi kelvi veen thaan. Sekar mattum thaan varanga. Appavum, relay adutha thadava kekkura varaikum avanga message wait pannanum.']),
        gain: facts(
          ['Very easy to start. Anyone who can read the book can do it.', 'Aarambikuradhu romba easy. Book padika therinja yaar venalum seiyalam.'],
          ['Very easy to start. It works with every database that has transactions.', 'Aarambikuradhu romba easy. Transaction irukura ella database layum idhu velai seiyum.']),
        cost: facts(
          ['Many looks for nothing, and each note waits a little. If Kamala forgets to write a note, nobody hears of the change.', 'Neraya thadava veena paakanum, ovvoru note-um konjam wait pannanum. Kamala note ezhudha marandhaa, maatram yaarukum theriyadhu.'],
          ['Many questions for nothing, and each message waits a little. If the app forgets to write a message, nobody hears of the change.', 'Neraya kelvi veena pogum, ovvoru message-um konjam wait pannanum. App message ezhudha marandhaa, maatram yaarukum theriyadhu.']),
        when: facts(
          ['The shop is small, and some seconds more do no harm.', 'Kadai chinnadhu, konja second late aanaalum paravala na.'],
          ['The app is small, and some seconds more do no harm. It is a good first way.', 'App chinnadhu, konja second late aanaalum paravala na. Mudhal-la idhula aarambikalam.']),
        real: facts(
          ['The red letter box in your street. The postman opens it at fixed times, and until then your letter waits.', 'Un theru la irukura sivappu thabaal petti. Postman kuripitta nerathula thaan adha thorapanga, adhu varaikum un letter wait pannum.'],
          ['A small shopping app. It looks into its outbox every second, and then sends the mail “Thank you for your order”.', 'Oru chinna shopping app. Adhu second-ku oru thadava outbox-a paathu, “Thank you for your order” nu mail anuppum.']),
      },
      {
        id: 'tail', name: 'Only the notes, from the blue copy', tech: 'Outbox with CDC',
        good: both(
          ['Kamala still writes notes. The blue copy shows the names and the notes, but Anand reads only the notes. As soon as a line is stamped, its note is there, and he brings it. Then Kamala starts to write a V for one lunch. Muthu does not even see it, because each note still says “+1”.', 'Kamala innum note ezhudhuranga. Blue copy la per-um varudhu, note-um varudhu, aana Anand note-a mattum thaan padikuranga. Line la stamp vecha udane, adhoda note anga irukum, avanga kondu poranga. Apram Kamala oru lunch-ku V nu ezhudha aarambikuranga. Muthu-ku adhu theriyave theriyadhu, yen na ovvoru note layum innum “+1” nu thaan iruku.'],
          ['The app still writes its messages into the outbox, and the relay reads only the changes of this table from the log. As soon as a row is saved, its message goes out. Then the app starts to write the number in another form. The kitchen does not even see it, because each message still says “+1”.', 'App innum outbox la message ezhudhudhu, relay log la irundhu andha table oda maatratha mattum padikudhu. Row save aana udane, adhoda message pogudhu. Apram app number-a vera maari ezhudha aarambikudhu. Kitchen-ku adhu theriyave theriyadhu, yen na ovvoru message layum innum “+1” nu thaan iruku.']),
        bad: both(
          ['Kamala writes Nisha in the book, but this time she forgets the note. The blue copy shows her name, but no note, and Anand reads only the notes. There are five names in the book, and the kitchen knows only about four. No note, no news.', 'Kamala book la Nisha per-a ezhudhuranga, aana indha thadava note-a marandhuduranga. Blue copy la avanga per iruku, aana note illa, Anand note-a mattum thaan padikuranga. Book la anju per, kitchen-ku naalu per nu thaan theriyum. Note illana, news illa.'],
          ['The app saves Nisha, but this part of the code writes no message into the outbox. The log shows her new row, but the relay reads only the outbox part of it. There are five users in the database, and the kitchen knows only about four. No message, no news.', 'App Nisha-va save pannudhu, aana code la indha edam outbox-ku message ezhudhala. Log la avanga pudhu row iruku, aana relay outbox-oda maatratha mattum thaan padikudhu. Database la anju user, kitchen-ku naalu per nu thaan theriyum. Message illana, news illa.']),
        gain: facts(
          ['The notes go out at once, in the right order. The book can change, and the kitchen does not care.', 'Note udane pogum, correct order la pogum. Book maaralam, kitchen adha pathi kavalai pada vendam.'],
          ['The messages go out at once, in the right order. The tables of the app can change, and the others do not care.', 'Message udane pogum, correct order la pogum. App oda table maaralam, mathavanga adha pathi kavalai pada vendam.']),
        cost: facts(
          ['Kamala must think of a note for every change. And somebody must know how to read the blue copy.', 'Kamala ovvoru maatrathukum note ezhudha nyabagam vechukanum. Blue copy-a padika therinja aal-um venum.'],
          ['The code must write a message for every change. And one more tool must run, one that can read the log.', 'Code ovvoru maatrathukum message ezhudhanum. Log-a padikura innoru tool-um odanum.']),
        when: facts(
          ['Many others wait for your news, and all of them need the same clear words.', 'Neraya per un news-kaaga wait pannuranga, ellarukum ore maari thelivana vaarthai venum na.'],
          ['Many services wait for your messages, and each team wants to change its tables freely.', 'Neraya service un message-kaaga wait pannudhu, ovvoru team-um avanga table-a free-a maathanum na.']),
        real: facts(
          ['A pay-in slip at the bank. You tear off only the small part that you need, not the whole page of the bank.', 'Bank la panam podura slip. Bank oda muzhu page illa, unaku thevaiyana chinna part-a mattum nee kizhichu eduthupa.'],
          ['A food app. As soon as the order is saved, the restaurant, the rider and the bill hear of it.', 'Oru food app. Order save aana udane, restaurant, rider, bill ellathukum adhu theriyum.']),
      },
    ],
  },
  {
    title: 'Nobody has to think of a note. Who sees the change?',
    types: [
      {
        id: 'log', name: 'The whole blue copy', tech: 'Log-based CDC',
        good: both(
          ['Kamala writes no notes at all. For each change, a new line appears in the blue copy, and Anand reads it. Sekar and Nisha come. Later Balu stops, Kamala rubs out his name, and the copy says “Balu out”. The kitchen hears all three, very soon.', 'Kamala note-e ezhudhuradhu illa. Ovvoru maatrathukum blue copy la oru pudhu line varudhu, Anand adha padikuranga. Sekar-um Nisha-vum varanga. Apram Balu niruthiduranga, Kamala avanga per-a azhikuranga, copy la “Balu out” nu varudhu. Moonum romba seekiram kitchen-ku theriyudhu.'],
          ['The app writes no messages at all. For each change, a new line appears in the log, and the relay reads it. Sekar and Nisha come. Later Balu stops, the app deletes his row, and the log says “Balu deleted”. The kitchen hears all three, very soon.', 'App message-e ezhudhuradhu illa. Ovvoru maatrathukum log la oru pudhu line varudhu, relay adha padikudhu. Sekar-um Nisha-vum varanga. Apram Balu niruthiduranga, app avanga row-a delete pannudhu, log la “Balu deleted” nu varudhu. Moonum romba seekiram kitchen-ku theriyudhu.']),
        bad: both(
          ['From today, Kamala writes a V for one lunch. Nobody told Muthu. The blue copy shows her lines just as they are. Muthu reads “Nisha V” and does not know what it means. So he puts these lines aside, and his number is too low.', 'Innaiku irundhu Kamala oru lunch-ku V nu ezhudhuranga. Muthu kitta yaarum sollala. Blue copy la avanga line appadiye varudhu. Muthu “Nisha V” nu padikuranga, adhuku enna artham nu theriyala. So andha line-a orama veikuranga, avanga number romba kammiya iruku.'],
          ['From today, the column “count” has the name “meals”. Nobody told the kitchen. The log shows the rows just as they are. The kitchen looks for “count” and does not find it. So it puts these messages aside, and its number is too low.', 'Innaiku irundhu “count” column-ku “meals” nu peru. Kitchen-ku yaarum sollala. Log la row appadiye varudhu. Kitchen “count” nu thedudhu, adhu illa. So andha message-a orama veikudhu, adhoda number romba kammiya iruku.']),
        gain: facts(
          ['Nothing is missed, also not a name that is rubbed out. Kamala works as before.', 'Edhuvum vidupadadhu, azhicha per kooda. Kamala munna maari velai seiyalam.'],
          ['Nothing is missed, also not a deleted row. The code of the app stays as it is.', 'Edhuvum vidupadadhu, delete aana row kooda. App oda code maara vendam.']),
        cost: facts(
          ['The others see how Kamala writes in her book, and must follow each change of it. And if nobody reads the copy for long, the drawer gets full.', 'Kamala book la eppadi ezhudhuranga nu mathavangaluku theriyum, adhu maarum bodhu avangalum maaranum. Romba naal yaarum copy-a padikala na, drawer nirambidum.'],
          ['The others see the inside of your tables, and must follow each change. And if the relay is down for long, the log can fill the disk.', 'Un table oda ulla irukuradhu mathavangaluku theriyum, adhu maarum bodhu avangalum maaranum. Relay romba neram down na, log disk-a nirappidalam.']),
        when: facts(
          ['You want to see every change, and you do not want to ask Kamala to do more.', 'Ella maatramum theriyanum, aana Kamala-ku innum velai kuduka vendam na.'],
          ['You need every change of a table, for a search list, a cache or a data warehouse, or you cannot change the app.', 'Oru table oda ella maatramum venum na, search list, cache, data warehouse maari edathuku. Illana app-a maatha mudiyadhu na.']),
        real: facts(
          ['The bill book in a medical shop. Each bill leaves a copy by itself, and in the evening the owner reads the copies.', 'Medical shop oda bill book. Ovvoru bill-kum thaanave oru copy irukum, saayandhiram owner andha copy ellam padipanga.'],
          ['A shopping site. When a price changes in the database, the search page soon shows the new price too.', 'Oru shopping site. Database la price maarina, konja nerathula search page layum pudhu price varum.']),
      },
      {
        id: 'trigger', name: 'The stamp writes the note', tech: 'Trigger-based CDC',
        good: both(
          ['Kamala has a special stamp. Each time she stamps a line, it prints the note beside it, all by itself. Two new customers come, and later Balu stops. There is a note for each of them. She cannot forget one.', 'Kamala kitta oru special stamp iruku. Avanga oru line la stamp vekkum bodhellam, adhu pakkathula note-a thaanave print pannidum. Rendu pudhu customer varanga, apram Balu niruthiduranga. Ovvonnukum oru note iruku. Avanga marakkave mudiyadhu.'],
          ['The database has a rule. Each time a row changes, the rule writes a message beside it, all by itself, in the same transaction. Such a rule is called a trigger. Two new users come, and later Balu stops. There is a message for each of them. The app cannot forget one.', 'Database la oru rule iruku. Oru row maarum bodhellam, andha rule pakkathula oru message-a thaanave ezhudhum, adhe transaction la. Indha maari rule-ku peru trigger. Rendu pudhu user varanga, apram Balu niruthiduranga. Ovvonnukum oru message iruku. App marakkave mudiyadhu.']),
        bad: both(
          ['Now a crowd comes. The special stamp needs extra time for each line, and nobody can go before it is ready. So the line grows. Uma and Hari give up and leave.', 'Ippo koottam varudhu. Ovvoru line-kum andha special stamp-ku adhiga neram aagudhu, adhu mudiyura varaikum yaarum poga mudiyadhu. So line perusa aagudhu. Uma-vum Hari-yum kaduppu aagi kelambiduranga.'],
          ['Now a crowd comes. The trigger needs extra time for each row, and the app must wait until it is ready. So the requests pile up. Uma and Hari give up and leave.', 'Ippo koottam varudhu. Ovvoru row-kum trigger-ku adhiga neram aagudhu, adhu mudiyura varaikum app wait pannanum. So request serndhutte pogudhu. Uma-vum Hari-yum kaduppu aagi kelambiduranga.']),
        gain: facts(
          ['No note is forgotten, whoever stamps the line. And nobody has to read the blue copy.', 'Yaaru stamp vechaalum, endha note-um marandhu pogadhu. Blue copy-a yaarum padika vendam.'],
          ['No message is forgotten, whichever program changes the row. And nobody has to read the log.', 'Endha program row-a maathinaalum, endha message-um marandhu pogadhu. Log-a yaarum padika vendam.']),
        cost: facts(
          ['Each stamp takes longer, and the customers wait for it. If the stamp breaks, Kamala cannot go on at all.', 'Ovvoru stamp-kum adhiga neram, customers adhukaga wait pannanum. Stamp odanja, Kamala velai-e seiya mudiyadhu.'],
          ['Each change takes longer, and the user waits for it. If the trigger has a mistake, the change itself fails too.', 'Ovvoru maatrathukum adhiga neram, user adhukaga wait pannanum. Trigger la thappu irundha, andha maatrame fail aagum.']),
        when: facts(
          ['The blue copy cannot be read, and there is never a big crowd.', 'Blue copy-a padika mudiyadhu, periya koottamum varadhu na.'],
          ['You cannot read the log or change the app, and there are not too many changes.', 'Log-a padika mudiyadhu, app-a maathavum mudiyadhu, maatram romba adhigam illa na.']),
        real: facts(
          ['The bell on a shop door. Whoever opens the door, the bell rings by itself.', 'Kadai kadhavu la irukura mani. Yaaru kadhava thorandhaalum, mani thaanave adikum.'],
          ['An old hospital program that nobody wants to touch. The database itself writes down who changed what.', 'Yaarum thoda virumbadha oru pazhaya hospital program. Yaaru enna maathinaanga nu database-e ezhudhi vechukum.']),
      },
      {
        id: 'query', name: 'Look at the times', tech: 'Query-based CDC',
        good: both(
          ['Beside each name, Kamala writes the time of the last change. Every few seconds, Anand asks only one thing: “What is newer than my last look?” Sekar and Nisha come, and he finds both. No notes and no blue copy are needed.', 'Ovvoru per pakkathulayum, kadaisiya eppo maathunanga nu Kamala time ezhudhuranga. Anand konja second-ku oru thadava onne onnu thaan kekuranga: “Naan kadaisiya paathadhuku apram enna pudhusu?” Sekar-um Nisha-vum varanga, rendu peraiyum avanga kandupidikuranga. Note-um vendam, blue copy-um vendam.'],
          ['In each row, the app saves the time of the last change. Every few seconds, the relay asks only one thing: “Which rows are newer than my last look?” Sekar and Nisha come, and it finds both. No outbox and no reading of the log are needed.', 'Ovvoru row layum, kadaisiya eppo maarichu nu app time save pannudhu. Relay konja second-ku oru thadava onne onnu thaan kekudhu: “Naan kadaisiya paathadhuku apram endha row pudhusu?” Sekar-um Nisha-vum varanga, rendaiyum adhu kandupidikudhu. Outbox-um vendam, log-a padikavum vendam.']),
        bad: both(
          ['Anand finds Sekar. Then Balu stops, and Kamala rubs out his line. When Anand looks again, there is no new time, because the whole line is gone. So Muthu still cooks for Balu. Two names in the book, but three lunches.', 'Anand Sekar-a kandupidikuranga. Apram Balu niruthiduranga, Kamala avanga line-a azhichuduranga. Anand marubadi paakum bodhu, pudhu time edhuvum illa, yen na andha line-e illa. So Muthu innum Balu-kum serthu samaikuranga. Book la rendu per, aana moonu lunch.'],
          ['The relay finds Sekar. Then Balu stops, and the app deletes his row. When the relay looks again, there is no new time, because the whole row is gone. So the kitchen still counts Balu. Two users in the database, but three lunches.', 'Relay Sekar-a kandupidikudhu. Apram Balu niruthiduranga, app avanga row-a delete pannudhu. Relay marubadi paakum bodhu, pudhu time edhuvum illa, yen na andha row-e illa. So kitchen innum Balu-vaiyum serthu ennudhu. Database la rendu user, aana moonu lunch.']),
        gain: facts(
          ['Only the time beside each name is needed. Kamala writes nothing else.', 'Ovvoru per pakkathulayum time irundha podhum. Kamala vera edhuvum ezhudha vendam.'],
          ['Only one more column with the time is needed. Anyone who may read the table can do it.', 'Time-ku innoru column irundha podhum. Table-a padika anumadhi irukura yaar venalum idha seiyalam.']),
        cost: facts(
          ['A line that is gone is never noticed. Two quick changes look like one. And between two looks, nobody hears anything.', 'Azhicha line eppovum theriyadhu. Rendu maatram seekiram nadandha, onnu maari thaan theriyum. Rendu thadava paakura naduvula yaarukum onnum theriyadhu.'],
          ['A deleted row is never noticed. Two quick changes look like one. And between two looks, nobody hears anything.', 'Delete aana row eppovum theriyadhu. Rendu maatram seekiram nadandha, onnu maari thaan theriyum. Rendu thadava kekkura naduvula yaarukum onnum theriyadhu.']),
        when: facts(
          ['Lines are only added or changed, and never rubbed out.', 'Line serpanga, maathuvanga, aana eppovume azhika maatanga na.'],
          ['Rows are only added or changed, and never deleted. Or a deleted row only gets a mark and stays.', 'Row serum, maarum, aana eppovume delete aagadhu na. Illana delete pannuradhuku badhila oru mark mattum pottu, row appadiye irukum na.']),
        real: facts(
          ['The notice board at school. You read only the papers with a new date. If one was taken down, you do not notice.', 'School notice board. Pudhu date irukura paper-a mattum nee padipa. Oru paper-a eduthutaanga na, adhu unaku theriyave theriyadhu.'],
          ['A report that runs every hour, and asks for all orders that are newer than the last time.', 'Oru mani nerathuku oru thadava odura report. Kadaisi thadavaiku apram vandha order ellam kekum.']),
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
