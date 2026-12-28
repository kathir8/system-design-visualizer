// Every common way to make a second try safe, with a good day and a bad day.
// `name` and `tech` are always English. Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
const both = ([en, ta], [cen, cta]) => ({ shop: { en, ta }, computer: { en: cen, ta: cta } })
const facts = both

export const typesIntro = {
  title: 'Six ways to make twice safe',
  text: {
    en: 'There are two questions. Can the words themselves be safe, so that nobody has to remember anything? And if not, what shows that it is the same wish: the day, the words, or a number? Every answer has its price. The six ways do not fight with each other, and many systems use more than one.',
    ta: 'Rendu kelvi iruku. Sollura vaarthaiye safe-a irukuma, yaarum edhaiyum nyabagam vechuka vendama? Illana, idhu adhe order thaan nu edhu kaatum: andha naala, andha vaarthaiya, illa oru number-a? Ovvonnukum oru selavu iruku. Aarum onnuku onnu edhiri illa, neraya system onnuku mela use pannum.',
  },
}

export const typeGroups = [
  {
    title: 'Can the words be safe without a number?',
    types: [
      {
        id: 'set', name: 'Say how many in all', tech: 'Set the value (PUT)',
        good: both(
          ['This is about the board for every morning. Ramya does not say “One more”. She says “Make it 2”. The call is cut, so she says it again. Murali writes a 2 over the 2, and the board is right. Nobody has to remember anything.', 'Idhu dhinamum kaalaikana board pathi. Ramya “Innum onnu” nu sollala, “2 aakunga” nu solluranga. Call cut, so marubadi solluranga. Murali 2 mela innoru 2 ezhudhuranga, board correct-a iruku. Yaarum edhaiyum nyabagam vechuka vendam.'],
          ['This is about the table for every morning. The app does not send “add one”. It sends “set it to 2”. The answer is lost, so it sends that again. The server writes a 2 over the 2, and the table is right. Nobody has to remember anything.', 'Idhu dhinamum kaalaikana table pathi. App “onnu serthuko” nu anuppala, “2 nu vei” nu anuppudhu. Badhil tholanjududhu, so marubadi anuppudhu. Server 2 mela innoru 2 ezhudhudhu, table correct-a iruku. Yaarum edhaiyum nyabagam vechuka vendam.']),
        bad: both(
          ['Ramya says “Make it 2”, and the call is cut. A little later, Arul calls because guests come: “Make it 3.” Now Ramya tries again: “Make it 2.” That wipes out the 3 of Arul. The family needs 3, and the board says 2.', 'Ramya “2 aakunga” nu solluranga, call cut. Konja nerathula guests varanga nu Arul call pannuranga: “3 aakunga.” Ippo Ramya marubadi solluranga: “2 aakunga.” Arul sonna 3 azhinjududhu. Veetuku vendiyadhu 3, board la irukuradhu 2.'],
          ['Ramya’s phone sends “set it to 2”, and the answer is lost. A little later, Arul’s phone sends “set it to 3”, because guests come. Now Ramya’s phone tries again: “set it to 2”. That wipes out the 3 of Arul. The family needs 3, and the table says 2.', 'Ramya phone “2 nu vei” nu anuppudhu, badhil tholanjududhu. Konja nerathula guests varanga nu Arul phone “3 nu vei” nu anuppudhu. Ippo Ramya phone marubadi anuppudhu: “2 nu vei”. Arul vecha 3 azhinjududhu. Veetuku vendiyadhu 3, table la irukuradhu 2.']),
        gain: facts(
          ['The easiest way of all. No numbers to make, no list of them, only other words.', 'Ellathaiyum vida easy. Number uruvaaka vendam, list vendam, vaarthaiya maathina podhum.'],
          ['The easiest way of all. No keys to make, to save or to delete.', 'Ellathaiyum vida easy. Key uruvaakavum vendam, save pannavum vendam, delete pannavum vendam.']),
        cost: facts(
          ['It works only when you know the whole number. And if somebody else changes it in between, a second try wipes that out.', 'Muzhu number theriyum bodhu thaan idhu velai seiyum. Naduvula vera yaaravadhu maathina, rendavadhu thadava sonnadhu adha azhichidum.'],
          ['It works only when the app knows the whole value. And if somebody else changes it in between, a retry wipes that out.', 'App-ku muzhu value theriyum bodhu thaan idhu velai seiyum. Naduvula vera yaaravadhu maathina, retry adha azhichidum.']),
        when: facts(
          ['There is one line for each door, and mostly one person changes it.', 'Ovvoru door-kum oru line iruku, mukkalvaasi oruthar thaan adha maathuvanga na.'],
          ['There is one row that you change, and mostly one user changes it. Settings, a profile, an address.', 'Maathura row onnu thaan, mukkalvaasi oru user thaan adha maathuvanga na. Settings, profile, address maari.']),
        real: facts(
          ['The button of a lift. Press it five times, and the lift still comes once.', 'Lift button. Anju thadava amukkinaalum, lift oru thadava thaan varum.'],
          ['The settings of an app. You choose Tamil as the language, and a second “Save” changes nothing.', 'App settings. Language-a Tamil nu vechutu, rendavadhu thadava “Save” pannaalum edhuvum maaradhu.']),
      },
      {
        id: 'version', name: 'Only if nothing changed', tech: 'Conditional request (If-Match)',
        good: both(
          ['Now a letter stands beside each number, and each change gets a new letter. Ramya knows that it is A. She says, “If it is still A, make it 2.” Now it is B, but the call is cut. Arul asks, and hears “2, letter B”. He says, “If it is still B, make it 3.” Now it is C. When Ramya tries again with A, Murali says, “No, it is C now.” So the 3 of Arul stays.', 'Ippo ovvoru number pakkathulayum oru letter iruku, ovvoru maatrathukum pudhu letter varum. Ippo A nu Ramya-ku theriyum. “Innum A nu irundha, 2 aakunga” nu solluranga. Ippo adhu B, aana call cut. Arul ketta, “2, letter B” nu badhil varudhu. “Innum B nu irundha, 3 aakunga” nu solluranga. Ippo adhu C. Ramya marubadi A nu sollum bodhu, Murali “Illa, ippo C” nu solluranga. So Arul sonna 3 appadiye iruku.'],
          ['Now each row has a tag, a short text that is new after each change. A request can carry the tag that the app saw, in a header called If-Match. Ramya’s phone sends, “If the tag is A, set it to 2.” Now the tag is B, but the answer is lost. Arul’s phone reads the row and sends, “If the tag is B, set it to 3.” When Ramya’s phone tries again with A, the server answers 412: the tag is C now. So the 3 of Arul stays.', 'Ippo ovvoru row-kum oru tag iruku, adhu oru chinna text, ovvoru maatrathukum pudhusa maarum. App paatha tag-a request-oda If-Match nu oru header la anuppalam. Ramya phone “Tag A na, 2 nu vei” nu anuppudhu. Ippo tag B, aana badhil tholanjududhu. Arul phone row-a padichutu “Tag B na, 3 nu vei” nu anuppudhu. Ramya phone marubadi A-oda anuppum bodhu, server 412 nu badhil anuppudhu: ippo tag C. So Arul vecha 3 appadiye iruku.']),
        bad: both(
          ['Today nobody else calls. Ramya says, “If it is still A, make it 2”, and the call is cut. She tries again, and Murali says, “No, it is B now.” Was that her own first call, or did somebody else do it? She does not know, so she must call a third time and ask how many it is.', 'Innaiku vera yaarum call pannala. Ramya “Innum A nu irundha, 2 aakunga” nu solluranga, call cut. Marubadi try pannum bodhu, Murali “Illa, ippo B” nu solluranga. Adhu avanga mudhal call-aala aanadha, illa vera yaaravadhu maathinaangala? Avangaluku theriyala, so moonavadhu thadava call panni evlo nu kekanum.'],
          ['Today nobody else changes the row. The app sends, “If the tag is A, set it to 2”, and the answer is lost. It tries again, and the server says no, the tag is B now. Was that its own first request, or did somebody else do it? The app does not know, so it must send a third request and read the row.', 'Innaiku vera yaarum row-a maathala. App “Tag A na, 2 nu vei” nu anuppudhu, badhil tholanjududhu. Marubadi try pannum bodhu, server illa, ippo tag B nu solludhu. Adhu adhoda mudhal request-aala aanadha, illa vera yaaravadhu maathinaangala? App-ku theriyala, so moonavadhu request anuppi row-a padikanum.']),
        gain: facts(
          ['A late second try does not wipe out what somebody else changed. Each change has a new letter, so the old one does not fit any more.', 'Late-a rendavadhu thadava sonnaalum, matha aalunga maathinadhu azhiyadhu. Ovvoru maatrathukum pudhu letter, so pazhasu poruthama irukadhu.'],
          ['A late retry does not wipe out what somebody else changed. Each change has a new tag, so the old one does not fit any more. It also helps when two users save at the same time.', 'Late-a retry vandhaalum, vera yaaravadhu maathinadhu azhiyadhu. Ovvoru maatrathukum pudhu tag, so pazhasu poruthama irukadhu. Rendu user ore nerathula save pannumbodhum idhu udhavum.']),
        cost: facts(
          ['You must first ask for the letter. And a “No” can be your own first call, so you must ask once more.', 'Mudhal-la letter enna nu kekanum. “Illa” nu badhil vandha, adhu un mudhal call-aala kooda irukalam, so innoru thadava kekanum.'],
          ['The app must read the row first, to get its tag. And a “no” can come from its own first request, so it must read again. Some servers notice this and say yes.', 'Tag venum na, app mudhal-la row-a padikanum. “Illa” nu badhil vandha, adhu adhoda mudhal request-aala kooda irukalam, so marubadi padikanum. Sila server idha kandupidichu, sari nu solludum.']),
        when: facts(
          ['More than one person changes the same line.', 'Ore line-a oruthar-ku mela maathuvanga na.'],
          ['More than one user changes the same row, and nobody may wipe out the work of the other.', 'Ore row-a oru user-ku mela maathuvanga, yaarum innoruthar velaiya azhika koodadhu na.']),
        real: facts(
          ['The light at the stairs. “If it is still off, press the switch.” Without looking, a second press turns it off again.', 'Padikattu light. “Innum off-a irundha, switch-a podu.” Paakama rendavadhu thadava amukkina, light thirumba off aagidum.'],
          ['A page that many people write together. If somebody saved before you, it says no, and shows you the new text first.', 'Neraya per serndhu ezhudhura oru page. Unaku munnadi yaaravadhu save pannirundha, illa nu solli, mudhal-la pudhu text-a kaatum.']),
      },
    ],
  },
  {
    title: 'What shows that it is the same wish?',
    types: [
      {
        id: 'once', name: 'One for each door and day', tech: 'Natural key with a unique rule',
        good: both(
          ['Murali has a rule for new cans: each door gets one a day. Ramya calls without any number, and he writes “Mon, Door 5”. The call is cut, and she calls again. He finds Door 5 for Monday, so he writes nothing. One can comes.', 'Pudhu can-ku Murali oru rule vechirukanga: oru door-ku oru naal-ku onnu. Ramya number edhuvum illama call pannuranga, avanga “Mon, Door 5” nu ezhudhuranga. Call cut, avanga marubadi call pannuranga. Monday-ku Door 5 munnadiye iruku, so avanga edhuvum ezhudhala. Oru can varudhu.'],
          ['The table for new orders has a rule: only one row for each day and door. Ramya’s app sends no key, and the server saves “Mon, Door 5”. The answer is lost, and the app tries again. There is already a row for Door 5 on Monday, so the database takes no second one. One can comes.', 'Pudhu order table la oru rule iruku: oru naal, oru door-ku oru row thaan. Ramya app key edhuvum anuppala, server “Mon, Door 5” nu save pannudhu. Badhil tholanjududhu, app marubadi try pannudhu. Monday-ku Door 5 row munnadiye iruku, so database rendavadha yethukala. Oru can varudhu.']),
        bad: both(
          ['Today guests come. Ramya orders one can and hears “OK”. Later she sees that one is not enough, and calls again. But for Murali, Door 5 had its can today, so he says no. She wanted two, and for her second wish she gets nothing.', 'Innaiku guests varanga. Ramya oru can order panni “OK” nu kekuranga. Apram onnu pathaadhu nu theriyudhu, marubadi call pannuranga. Aana Murali-ku, Door 5 innaiku vaangiyaachu, so mudiyadhu nu solluranga. Avangaluku rendu venum, rendavadhuku onnum kidaikadhu.'],
          ['Today guests come. Ramya orders one can and sees “OK”. Later she sees that one is not enough, and orders again. But the database has a row for Door 5 today, so the server says no. She wanted two, and for her second order she gets nothing.', 'Innaiku guests varanga. Ramya oru can order panni “OK” nu paakuranga. Apram onnu pathaadhu nu theriyudhu, marubadi order pannuranga. Aana database la Door 5-ku innaiku oru row iruku, so server mudiyadhu nu solludhu. Avangaluku rendu venum, rendavadhu order-ku onnum kidaikadhu.']),
        gain: facts(
          ['Nobody needs a number. The order itself shows what it is, and this works also after a long time.', 'Yaarukum number vendam. Andha order-e adhu enna nu kaatidum, romba naal aanaalum idhu velai seiyum.'],
          ['No key is needed. The data itself shows what it is, and the rule works as long as the row is there.', 'Key vendam. Andha data-ve adhu enna nu kaatidum, row irukura varaikum rule velai seiyum.']),
        cost: facts(
          ['It fits only when there can really be just one. If somebody wants a second one, the rule stands in the way.', 'Nijamave onnu thaan irukka mudiyum na thaan idhu podhum. Yaarukavadhu rendavadhu venum na, rule thadukum.'],
          ['It fits only when there can really be just one. If a user wants a second one, the rule stands in the way.', 'Nijamave onnu thaan irukka mudiyum na thaan idhu podhum. Oru user-ku rendavadhu venum na, rule thadukum.']),
        when: facts(
          ['One is really the most that makes sense.', 'Onnuku mela artham-e illa na.'],
          ['The data has something that is there only once, such as a register number, or a seat in one show.', 'Data la oru thadava mattum irukura edhavadhu iruku na, register number, illana oru show la oru seat maari.']),
        real: facts(
          ['The attendance book at school. One line for each child and day, however often the name is called.', 'School attendance book. Per-a ethana thadava koopitaalum, oru pillaiku oru naal-ku oru line thaan.'],
          ['A site for an exam form. One form for each register number, and a second one is not taken.', 'Exam form podura site. Oru register number-ku oru form thaan, rendavadhu yethukadhu.']),
      },
      {
        id: 'finger', name: 'The same words in five minutes', tech: 'Content-based deduplication',
        good: both(
          ['Murali has another rule: the same words within five minutes are the same wish. Ramya calls at 9:00, and the call is cut. At 9:01 she says the same words again. He remembers them, and gives the same answer. One can comes, and she needed no number.', 'Murali innoru rule vechirukanga: anju nimishathukulla adhe vaarthai vandha, adhu adhe order thaan. Ramya 9:00 ku call pannuranga, call cut. 9:01 ku adhe vaarthaiya marubadi solluranga. Avangaluku nyabagam iruku, adhe badhila solluranga. Oru can varudhu, number thevai padala.'],
          ['The server has another rule: the same content within five minutes is the same order. Ramya’s app sends at 9:00, and the answer is lost. At 9:01 it sends the same content again. The server remembers it, and gives the same answer. One can comes, and the app needed no key.', 'Server innoru rule vechiruku: anju nimishathukulla adhe content vandha, adhu adhe order thaan. Ramya app 9:00 ku anuppudhu, badhil tholanjududhu. 9:01 ku adhe content-a marubadi anuppudhu. Server-ku nyabagam iruku, adhe badhila anuppudhu. Oru can varudhu, app-ku key thevai padala.']),
        bad: both(
          ['Ramya orders a can at 9:00, and hears “OK”. At 9:02, Arul calls Yamuna. He wants one more, for his friends, and he uses the same words. She thinks that it is the same wish, and says “OK” again. Nobody notices the mistake. At five, one can comes, but the family wanted two.', 'Ramya 9:00 ku oru can order panni “OK” nu kekuranga. 9:02 ku Arul, Yamuna-ku call pannuranga. Avanga friends-ku innonnu venum, aana adhe vaarthaiya solluranga. Yamuna idhu adhe order nu ninachu, marubadi “OK” nu solluranga. Thappu yaarukum theriyala. Anju manikku oru can varudhu, veetuku vendiyadhu rendu.'],
          ['Ramya orders a can at 9:00, and sees “OK”. At 9:02, Arul orders one more from his own phone, for his friends. The content is the same. The server thinks that it is the same order, and answers “OK” again. Nobody notices the mistake. At five, one can comes, but the family wanted two.', 'Ramya 9:00 ku oru can order panni “OK” nu paakuranga. 9:02 ku Arul avanga friends-kaaga innonnu order pannuranga, avanga phone la irundhu. Content onnu thaan. Server idhu adhe order nu ninachu, marubadi “OK” nu badhil anuppudhu. Thappu yaarukum theriyala. Anju manikku oru can varudhu, veetuku vendiyadhu rendu.']),
        gain: facts(
          ['The callers do nothing new. They need not even know the rule.', 'Call pannuravanga pudhusa edhuvum seiya vendam. Rule theriyanum nu kooda illa.'],
          ['The apps stay as they are. They need not even know the rule.', 'App edhuvum maara vendam. Rule theriyanum nu kooda illa.']),
        cost: facts(
          ['Two real wishes with the same words look like one, and nobody notices it at first. And after five minutes, a second try counts as new.', 'Nijamana rendu order-um ore vaarthai na onnu maari theriyum, yaarum udane gavanikka maatanga. Anju nimishathuku apram na, rendavadhu try pudhu order aagidum.'],
          ['Two real orders with the same content look like one, and nobody notices it at first. And after five minutes, a retry counts as new.', 'Nijamana rendu order-um ore content na onnu maari theriyum, yaarum udane gavanikka maatanga. Anju nimishathuku apram na, retry pudhu order aagidum.']),
        when: facts(
          ['You cannot ask the callers for a number, and nobody says the same thing twice on purpose.', 'Call pannuravanga kitta number keka mudiyadhu, yaarum venumne ore vishayatha rendu thadava solla maatanga na.'],
          ['You cannot change the apps that send, and each message is different anyway, for example because a time or an order number is in it.', 'Anuppura app-a maatha mudiyadhu, aana ovvoru message-um eppadiyum vera maari irukum na. For example, adhula time illana order number irukum.']),
        real: facts(
          ['A tea shop. Somebody calls “Two teas!” twice. The tea master thinks that it is the same order, only louder.', 'Tea kadai. Oruthar “Rendu tea!” nu rendu thadava kathuranga. Adhe order thaan, innum sathama solluranga nu tea master ninaikuranga.'],
          ['A queue for messages, such as an Amazon SQS FIFO queue. If you turn this on, it takes a message with the same content only once in five minutes.', 'Message queue, Amazon SQS FIFO queue maari. Idha on panna, adhe content irukura message-a anju nimishathula oru thadava thaan yethukum.']),
      },
      {
        id: 'key', name: 'The number of the caller', tech: 'Idempotency key',
        good: both(
          ['Ramya calls with slip 12, and the call is cut. She says 12 again, and Murali finds it. Then she really wants a second can. She says the same words, but with slip 13. So he knows that this is a new wish. She wanted two, and two cans come.', 'Ramya slip 12-oda call pannuranga, call cut. Marubadi 12 nu solluranga, Murali adha kandupidikuranga. Apram avangaluku nijamave rendavadhu can venum. Adhe vaarthai thaan, aana slip 13. So idhu pudhu order nu avangaluku theriyudhu. Vendiyadhu rendu, vandhadhum rendu can.'],
          ['The app sends an order with key 12, and the answer is lost. It sends 12 again, and the server finds it. Then Ramya really wants a second can. The content is the same, but the key is 13. So the server knows that this is a new order. She wanted two, and two cans come.', 'App key 12-oda oru order anuppudhu, badhil tholanjududhu. Marubadi 12-a anuppudhu, server adha kandupidikudhu. Apram Ramya-ku nijamave rendavadhu can venum. Content onnu thaan, aana key 13. So idhu pudhu order nu server-ku theriyudhu. Vendiyadhu rendu, vandhadhum rendu can.']),
        bad: both(
          ['Ramya orders one can with slip 14 and hears “OK”, but she forgets to tear it off. Then guests come, and she wants 2 more cans. She says 14 again. Murali looks: “14 was for 1 can.” So he says no. She must take slip 15 and call once more.', 'Ramya slip 14-oda oru can order panni “OK” nu kekuranga, aana adha kizhika marandhuduranga. Apram guests varanga, innum 2 can venum, marubadiyum 14 nu solluranga. Murali paathutu, “14 oru can-ku aache” nu solli, mudiyadhu nu solluranga. Avanga slip 15-a eduthu innoru thadava call pannanum.'],
          ['The app orders one can with key 14 and gets “OK”, but by mistake it keeps the key. Then guests come, and Ramya wants 2 more cans. The app sends 14 again. The server looks and answers 422: 14 was for 1 can. The app must make key 15 and send the order once more.', 'App key 14-oda oru can order panni “OK” vaangudhu, aana thappa andha key-a appadiye vechukudhu. Apram guests varanga, Ramya-ku innum 2 can venum, app marubadiyum 14-a anuppudhu. Server paathutu 422 nu badhil anuppudhu: 14 oru can-ku. App key 15 uruvaaki, order-a innoru thadava anuppanum.']),
        gain: facts(
          ['If the caller uses the numbers in the right way, a second try is not taken for a new wish, also with the same words. And the caller gets the same answer again.', 'Number-a correct-a use panna, vaarthai onna irundhaalum rendavadhu try pudhu order maari theriyadhu. Adhoda adhe badhil marubadi kidaikum.'],
          ['If the app uses the keys in the right way, a retry is not taken for a new order, also with the same content. And the app gets the same answer again.', 'App key-a correct-a use panna, content onna irundhaalum retry pudhu order maari theriyadhu. Adhoda app-ku adhe badhil marubadi kidaikum.']),
        cost: facts(
          ['Every caller must use the numbers in the right way. And Murali must keep a list, and clean it.', 'Call pannura ellarum number-a correct-a use pannanum. Murali oru list vechutu, adha clean pannitum irukanum.'],
          ['Every app must use the keys in the right way. And the server must save them with the answers, and delete old ones.', 'Ella app-um key-a correct-a use pannanum. Server adha badhil-oda save pannitu, pazhasa delete pannanum.']),
        when: facts(
          ['The same order can come twice on purpose, and a mistake costs money.', 'Adhe order venumne rendu thadava varalam, aana thappu nadandha panam pogum na.'],
          ['A request makes something new, and a mistake costs money. This is the usual way for payments and orders.', 'Request pudhusa edhavadhu uruvaakudhu, thappu nadandha panam pogum na. Payment-kum order-kum vazhakkama idhu thaan.']),
        real: facts(
          ['A cheque of a bank. Each one has its own number, and it is paid only once.', 'Bank cheque. Ovvonnukum thani number iruku, oru cheque-ku oru thadava thaan panam varum.'],
          ['A shop site that asks a payment service for money. It sends the payment again with the same key, and you pay once.', 'Payment service kitta panam kekkura oru shopping site. Adhe key-oda payment-a marubadi anuppinaalum, nee oru thadava thaan panam kudupa.']),
      },
      {
        id: 'token', name: 'The shop gives the number', tech: 'Server-made token',
        good: both(
          ['Ramya makes no numbers of her own. First she asks for a number, and Murali opens the empty line 31. Then she says, “31, one can.” The call is cut, and she says 31 again. The line is full already, so he only gives the answer again. One can comes.', 'Ramya sondhama number ezhudhala. Mudhal-la avanga oru number kekuranga, Murali 31 nu oru kaaliyana line thorakuranga. Apram “31, oru can” nu solluranga. Call cut, avanga marubadi 31 nu solluranga. Line munnadiye nirambi iruku, so avanga badhila mattum marubadi solluranga. Oru can varudhu.'],
          ['Ramya’s app makes no keys. First it asks for a number, and the server saves the empty row 31. Then it sends, “31, one can.” The answer is lost, and it sends 31 again. The row is full already, so the server only sends the answer again. One can comes.', 'Ramya app key edhuvum uruvaakala. Mudhal-la adhu oru number kekudhu, server 31 nu oru kaaliyana row save pannudhu. Apram app “31, oru can” nu anuppudhu. Badhil tholanjududhu, marubadi 31-a anuppudhu. Row munnadiye nirambi iruku, so server badhila mattum marubadi anuppudhu. Oru can varudhu.']),
        bad: both(
          ['Ramya asks for a number. Murali opens line 31, but the call is cut before she hears it. So she asks again and gets 32, and with 32 she orders. That is three calls for one can. And line 31 stays in the book, empty, until somebody cleans up.', 'Ramya oru number kekuranga. Murali 31 nu line thorakuranga, aana avanga adha kekkuradhuku munnadi call cut. So marubadi kekuranga, 32 kidaikudhu, adha vechu order pannuranga. Oru can-ku moonu call. Yaaravadhu clean pannura varaikum, line 31 book la kaaliya ve irukum.'],
          ['The app asks for a number. The server saves row 31, but the answer with the number is lost. So the app asks again and gets 32, and with 32 it orders. That is three requests for one can. And row 31 stays in the database, empty, until somebody cleans up.', 'App oru number kekudhu. Server 31 nu row save pannudhu, aana andha number irukura badhil tholanjududhu. So app marubadi kekudhu, 32 kidaikudhu, adha vechu order pannudhu. Oru can-ku moonu request. Yaaravadhu clean pannura varaikum, row 31 database la kaaliya ve irukum.']),
        gain: facts(
          ['Only the shop makes the numbers, so two people do not get the same one. And the callers need no pad.', 'Kadai mattum thaan number kudukum, so rendu per-ku ore number varadhu. Call pannuravangaluku pad-um vendam.'],
          ['Only the server makes the numbers, so two apps do not get the same one. And the apps need no code to make keys.', 'Server mattum thaan number uruvaakum, so rendu app-ku ore number varadhu. Key uruvaakura code-um app-ku vendam.']),
        cost: facts(
          ['One more call for each order. And some numbers are given out, but never used.', 'Ovvoru order-kum innoru call adhigam. Sila number kuduthuduvanga, aana adha yaarum use panna maatanga.'],
          ['One more request for each order. And some numbers are given out, but never used.', 'Ovvoru order-kum innoru request adhigam. Sila number kuduthudum, aana adha yaarum use panna maatanga.']),
        when: facts(
          ['The order takes some steps anyway, and you do not want to ask everybody to make numbers.', 'Order-ku eppadiyum sila step iruku, ellaraiyum number ezhudha solla virupam illa na.'],
          ['The user must open a page before the order anyway. Then the number can come with the page.', 'Order pannuradhuku munnadi user eppadiyum oru page thorakanum na. Appo andha page-oda number-um varalam.']),
        real: facts(
          ['The token at a bank. First you get a number, then it is your turn, and each number is used once.', 'Bank token. Mudhal-la oru number vaanguva, apram un murai varum, oru number oru thadava thaan use aagum.'],
          ['A form on a website. The page brings a number that you do not see. If you press “Send” twice, that number is already used.', 'Website la oru form. Page kooda unaku theriyadha oru number varum. “Send” nu rendu thadava amukkina, andha number munnadiye use aayirukum.']),
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
