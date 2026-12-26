// Every type of replication: a good day, a bad day, and when to choose it.
// Headings and names are English. Explanations have `en` and `ta`.
const say = (shop, computer) => ({ shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })

export const typesIntro = {
  title: 'Two choices, six types',
  text: {
    en: 'There are two questions. When may you hear “Done”: at once, or only when a copy has the change too? And who may write: one, or everybody? Each answer makes something better and something else worse. So there is more than one type.',
    ta: 'Rendu kelvi iruku. Eppo “Done” nu sollalam: udaneva, illana oru copy laiyum maatram vandha apram ah? Apram yaar ezhudhalam: oruthar mattuma, illana ellaruma? Ovvoru badhil laiyum edho onnu nalladhaagum, innonnu mosamaagum. Adhanaala thaan onnuku mela type iruku.',
  },
}

export const typeGroups = [
  {
    title: 'When do you hear “Done”?',
    types: [
      {
        id: 'async', name: 'Say it at once', tech: 'Asynchronous',
        good: {
          sim: { read: 0.7, write: 0.2, near: 5, far: 5, badge: true },
          ...say(
            ['The other shops are far away. But the main shop does not wait for them. It writes the change, says “Done” at once, and the helpers ride later. So nobody stands around, even when the way is long.',
              'Matha kadai ellam romba dhooram. Aana main kadai avangalukaaga wait pannadhu. Maatratha ezhudhi, udane “Done” sollidum, helper apram cycle la povanga. So vazhi evlo dhooram irundhaalum, yaarum summa nikka vendam.'],
            ['The replicas are far away. But the primary does not wait for them. It saves the change, says “Done” at once, and sends it later. So every change is quick, even when the way is long.',
              'Replica ellam romba dhooram. Aana primary adhukaaga wait pannadhu. Change-a save panni, udane “Done” sollidum, apram thaan anuppum. So vazhi evlo dhooram irundhaalum, ovvoru change-um fast.']),
        },
        bad: {
          sim: { read: 0.6, write: 0.13, pack: 2.6, badge: true, crash: { after: 1, every: 4, open: 13 } },
          ...say(
            ['Somebody hears “Done”. But the main shop closes before the helpers leave. Another shop becomes the main shop, and its book does not have this change. The person comes back, and the line is not there. The change is lost.',
              'Oruthar “Done” nu kekuranga. Aana helper kelambaradhuku munnadi main kadai moodiduchu. Vera kadai main kadai aagudhu, adhoda book la indha maatram illa. Avanga thirumba vandhu paatha, andha line-e illa. Maatram tholanjuduchu.'],
            ['Somebody gets “Done”. But the primary stops before the change is sent. A replica becomes the primary, and it does not have this change. The person asks again, and the row is not there. The change is lost.',
              'Oruthar-ku “Done” varudhu. Aana change anuppuradhuku munnadi primary ninnuduchu. Oru replica primary aagudhu, aana adhula indha change illa. Avanga marubadi ketta, andha row-e illa. Change tholanjuduchu.']),
        },
        gain: say(
          ['It is quick. A closed or far shop never stops the main shop.', 'Idhu fast. Moodina kadaiyo dhoorathu kadaiyo main kadaiya eppavum nippaatadhu.'],
          ['It is quick. A stopped or far replica never blocks the primary.', 'Idhu fast. Ninnu pona replica-vo dhoorathu replica-vo primary-a eppavum thadukkadhu.']),
        cost: say(
          ['The other books are late. And a change can get lost, although somebody heard “Done”.', 'Matha book ellam late-a irukum. “Done” nu ketta apramum oru maatram tholaya vaaippu iruku.'],
          ['The replicas are late. And a change can get lost, although the app got “Done”.', 'Replica ellam late-a irukum. App-ku “Done” vandha apramum oru change tholaya vaaippu iruku.']),
        when: say(
          ['Speed is more important than the last few lines, or the shops are far from each other.', 'Kadaisi sila line-a vida speed mukkiyam na, illana kadaigal romba dhoorama irundha.'],
          ['Speed is more important than the last few changes, or the machines are far from each other. In PostgreSQL and MySQL, replication works like this until you change a setting.', 'Kadaisi sila change-a vida speed mukkiyam na, illana machine-gal romba dhoorama irundha. PostgreSQL, MySQL la setting maathura varaikum replication ippadi thaan vela seiyum.']),
        real: say(
          ['A cricket score on boards in many streets. If the last run comes a little late, nobody is angry.', 'Pala theru la irukura board la cricket score. Kadaisi run konjam late-a vandha yaarum kova pada maatanga.'],
          ['The number of likes under a video. For a moment, two people may see different numbers.', 'Oru video keezha irukura like count. Oru nimisham rendu per vera vera number paakalam.']),
      },
      {
        id: 'sync', name: 'Wait for every copy', tech: 'Synchronous',
        good: {
          sim: { read: 0.6, write: 0.13, pack: 0.3, wait: 'all', patience: 14, badge: true, crash: { after: 1, every: 4, open: 6 } },
          ...say(
            ['The main shop writes the change with a pencil and sends the helpers. Only when both other shops say yes, it says “Done”. Then the main shop closes. But every book has the change, so nothing is lost.',
              'Main kadai maatratha pencil la ezhudhi, helper-a anuppudhu. Matha rendu kadaiyum sari nu sonna apram thaan “Done” sollum. Apram main kadai moodiduchu. Aana ella book laiyum andha maatram iruku, so edhuvum tholaiyala.'],
            ['The primary sends the change and waits. Only when both replicas say yes, it says “Done”. Then the primary stops. But every replica has the change, so nothing is lost.',
              'Primary change-a anuppi, wait pannudhu. Rendu replica-vum yes sonna apram thaan “Done” sollum. Apram primary ninnuduchu. Aana ella replica laiyum andha change iruku, so edhuvum tholaiyala.']),
        },
        bad: {
          sim: { read: 0.6, write: 0.16, near: 1.3, far: 1.3, wait: 'all', badge: true, patience: 8, events: [{ at: 5, every: 32, do: 'close', shop: 2, calm: true }, { at: 27, every: 32, do: 'open' }] },
          ...say(
            ['Shop 3 is closed today. The main shop waits for its yes, and that does not come. So nobody hears “Done”. The people stand and wait, and in the end they give up and leave. One closed shop stops all changes.',
              'Inniku Shop 3 moodi iruku. Adhu sari nu sollum nu main kadai wait pannudhu, aana badhil varadhu. So yaarukum “Done” kidaikala. Makkal ninnu paathu, kadaisi la kelambidranga. Oru kadai moodinadhala ella maatramum ninnuduchu.'],
            ['Database 3 has stopped. The primary waits for its yes, and that does not come. So nobody gets “Done”. The changes wait, and in the end they fail. One stopped replica blocks all changes.',
              'Database 3 ninnuduchu. Adhu yes sollum nu primary wait pannudhu, aana badhil varadhu. So yaarukum “Done” varala. Change ellam wait panni, kadaisi la fail aagudhu. Oru replica ninnadhala ella change-um thadaipadudhu.']),
        },
        gain: say(
          ['Whoever hears “Done” can be sure: the change is in every book.', '“Done” nu ketta, andha maatram ella book laiyum iruku nu urudhiya nambalam.'],
          ['Whoever gets “Done” can be sure: the change is on every machine.', '“Done” vandha, andha change ella machine laiyum iruku nu urudhiya nambalam.']),
        cost: say(
          ['Every change is as slow as the farthest shop. And one closed shop stops all changes.', 'Romba dhoorathula irukura kadai evlo slow-o, ovvoru maatramum avlo slow. Oru kadai moodina ella maatramum ninnudum.'],
          ['Every change is as slow as the slowest replica. And one stopped replica blocks all changes.', 'Romba slow-ana replica evlo slow-o, ovvoru change-um avlo slow. Oru replica ninna ella change-um ninnudum.']),
        when: say(
          ['No line may ever get lost, there are only a few changes, and the shops are close to each other.', 'Oru line kooda tholaya koodadhu, maatram kammi, kadaigal ellam pakkathula irundha.'],
          ['No change may ever get lost, there are only a few changes, and the machines are close to each other.', 'Oru change kooda tholaya koodadhu, change kammi, machine-gal ellam pakkathula irundha.']),
        real: say(
          ['The date of a wedding. Nobody prints the cards before both families say yes.', 'Kalyana thethi. Rendu kudumbamum sari nu solluradhuku munnadi yaarum pathirikai adika maatanga.'],
          ['An app that sends money from a bank account. It is better to wait a moment than to lose a payment.', 'Bank account la irundhu panam anuppura app. Oru payment tholaiyuradha vida, konja neram wait pannuradhu nalladhu.']),
      },
      {
        id: 'semi', name: 'Wait for one copy', tech: 'Semi-synchronous',
        good: {
          sim: { read: 0.6, write: 0.22, wait: 'one', badge: true, events: [{ at: 5, every: 32, do: 'close', shop: 2 }, { at: 27, every: 32, do: 'open' }] },
          ...say(
            ['Shop 3 is closed today. But the main shop needs only one yes, and it comes from Shop 2. So people wait a little, and then they hear “Done”. Each change is now in two books, and the work goes on.',
              'Inniku Shop 3 moodi iruku. Aana main kadaiku oru sari podhum, adhu Shop 2 la irundhu varudhu. So makkal konjam wait panni, “Done” nu kekuranga. Ovvoru maatramum ippo rendu book la iruku, velaiyum nikkala.'],
            ['Database 3 has stopped. But the primary needs only one yes, and it comes from Database 2. So each change waits a little, and then it gets “Done”. It is now on two machines, and the work goes on.',
              'Database 3 ninnuduchu. Aana primary-ku oru yes podhum, adhu Database 2 la irundhu varudhu. So ovvoru change-um konjam wait panni, “Done” vaangidum. Adhu ippo rendu machine la iruku, velaiyum nikkala.']),
        },
        bad: {
          sim: { read: 0.8, write: 0.14, wait: 'one', far: 7, askLate: 2, readAt: [2, 1, 2, 0], badge: true },
          ...say(
            ['Shop 2 is near, and its yes comes quickly. Then the main shop says “Done”. But the helper is still on the long way to Shop 3. Whoever asks there now gets an old answer, although the change is done.',
              'Shop 2 pakkathula iruku, adhoda sari seekiram vandhudum. Udane main kadai “Done” sollidum. Aana Shop 3 ku pora helper innum vazhi la thaan irukaanga. Maatram mudinjirundhaalum, ippo anga kettaa pazhaya badhil thaan kidaikum.'],
            ['Database 2 is near, and its yes comes quickly. Then the primary says “Done”. But the change is still on the long way to Database 3. Whoever asks there now gets an old answer, although the change is done.',
              'Database 2 pakkathula iruku, adhoda yes seekiram vandhudum. Udane primary “Done” sollidum. Aana change innum Database 3 ku pora vazhi la thaan iruku. Change mudinjirundhaalum, ippo anga kettaa pazhaya badhil thaan varum.']),
        },
        gain: say(
          ['If the main shop closes, one other shop surely has the change. And one closed shop does not stop the work.', 'Main kadai moodinaalum, innoru kadai la andha maatram kandippa irukum. Oru kadai moodinaalum vela nikkadhu.'],
          ['If the primary stops, one replica surely has the change. And one stopped replica does not block the work.', 'Primary ninnaalum, oru replica la andha change kandippa irukum. Oru replica ninnaalum vela nikkadhu.']),
        cost: say(
          ['Each change waits for the nearest shop. And the other shop can still give old answers.', 'Ovvoru maatramum pakkathu kadaikaaga konjam wait pannanum. Innoru kadai innum pazhaya badhil sollalam.'],
          ['Each change waits for the quickest replica. And the other replica can still give old answers.', 'Ovvoru change-um romba fast-ana replica-kaaga konjam wait pannanum. Innoru replica innum pazhaya badhil sollalam.']),
        when: say(
          ['You do not want to lose a line, but the work must go on when one shop is closed. There should be at least two other shops.', 'Line tholaya koodadhu, aana oru kadai moodinaalum vela nadakanum na. Kurainjadhu innum rendu kadai irukanum.'],
          ['You do not want to lose a change, but the work must go on when one replica stops. There should be at least two replicas.', 'Change tholaya koodadhu, aana oru replica ninnaalum vela nadakanum na. Kurainjadhu rendu replica irukanum.']),
        real: say(
          ['You give a key to a neighbour before a journey. One neighbour is enough, not the whole street.', 'Oorukku poradhuku munnadi, oru neighbour kitta saavi kudupom. Oruthar podhum, theruve venam.'],
          ['An online store with many orders. An order must be on two machines before you see “Order placed”.', 'Neraya order vara online store. “Order placed” nu nee paakuradhuku munnadi, order rendu machine la irukanum.']),
      },
    ],
  },
  {
    title: 'Who may write?',
    types: [
      {
        id: 'single', name: 'One main shop', tech: 'Single leader',
        good: {
          sim: { read: 0.6, write: 0.16, badge: true, readOn: [0, 1, 3], pair: { h: 2, at: [0, 0] } },
          ...say(
            ['Two people want House 3 at the same moment. Both must go to the main shop, one after the other. The first one gets the house. The second one hears at once: “Taken.” So no house is ever given to two people.',
              'Rendu per ore nerathula House 3 kekuranga. Rendu perum main kadaiku thaan poganum, onnu onna. Mudhal aal-ku veedu kidaikudhu. Rendavadhu aal-ku udane “Taken” nu solliduvanga. So oru veeda rendu per-ku kudukave maatanga.'],
            ['Two people want House 3 at the same moment. Both changes must go to the primary, one after the other. The first one is saved. The second one hears at once: “Taken.” So two changes never fight.',
              'Rendu per ore nerathula House 3 kekuranga. Rendu change-um primary-ku thaan poganum, onnu onna. Mudhal change save aagudhu. Rendavadhuku udane “Taken” nu badhil varum. So rendu change-um eppavum mothikadhu.']),
        },
        bad: {
          sim: { read: 0.4, write: 1.5, badge: true, patience: 7, readAt: [1, 2], readOn: [3], writeOn: [0, 1, 2] },
          ...say(
            ['On moving day, everybody wants to change something, and only the main shop may write. Its line grows, and some give up and leave. Shop 2 and Shop 3 have almost nothing to do, but they cannot help.',
              'Veedu maarura naal, ellarum edhavadhu maathanum, aana main kadai mattum thaan ezhudhalam. Anga line perusa aagi, sila per kelambidranga. Shop 2, Shop 3 ku velaiye illa, aana avangalaala udhava mudiyala.'],
            ['On a busy day, everybody wants to save something, and only the primary may write. Its line grows, and some changes fail. The two replicas have almost nothing to do, but they cannot help.',
              'Busy-ana naal, ellarum edhavadhu save pannanum, aana primary mattum thaan ezhudhalam. Anga line perusa aagi, sila change fail aagudhu. Rendu replica-kum velaiye illa, aana adhala udhava mudiyala.']),
        },
        gain: say(
          ['It is simple. One shop decides, so two changes never fight.', 'Idhu simple. Ore kadai mudivu pannum, so rendu maatram eppavum mothikadhu.'],
          ['It is simple. One database decides the order, so two changes never fight.', 'Idhu simple. Edhu mudhalla nu ore database mudivu pannum, so rendu change eppavum mothikadhu.']),
        cost: say(
          ['All changes go through one shop. When it closes, nobody can change anything until there is a new main shop.', 'Ella maatramum ore kadai vazhiya thaan. Adhu moodina, pudhu main kadai varra varaikum yaaralaiyum edhaiyum maatha mudiyadhu.'],
          ['All changes go through one database. When it stops, nobody can save until there is a new primary.', 'Ella change-um ore database vazhiya thaan. Adhu ninna, pudhu primary varra varaikum yaaralaiyum save panna mudiyadhu.']),
        when: say(
          ['Many people ask, and only a few change something. Most shops are like that, so start with this one.', 'Neraya per kekuranga, konjam per thaan maathuranga na. Perumbaalum ippadi thaan irukum, so idhula irundhu aarambi.'],
          ['Many people read, and only a few save something. Most apps are like that, so start with this one.', 'Neraya per padikuranga, konjam per thaan save pannuranga na. Perumbaalaana app ippadi thaan, so idhula irundhu aarambi.']),
        real: say(
          ['A school timetable. Only the office changes it, and each class has a copy on the wall.', 'School timetable. Office mattum thaan adha maathum, ovvoru class laiyum suvathula oru copy irukum.'],
          ['A news website. A few people write the news, and very many read it.', 'News website. Konjam per news ezhudhuvanga, romba romba per adha padipanga.']),
      },
      {
        id: 'multi', name: 'Every shop may write', tech: 'Multi-leader',
        good: {
          sim: { who: 'all', read: 0.6, write: 0.24, firstWrite: 1, writeOn: [0, 1, 2], readOn: [3], badge: true, events: [{ at: 6, every: 34, do: 'road', on: false }, { at: 22, every: 34, do: 'road', on: true }] },
          ...say(
            ['The road between the shops is closed. But every shop may write, so people change things in any of the three. For some time the books are different. Then the road opens, the helpers ride, and soon all books are the same again.',
              'Kadaigaluku naduvula road moodi iruku. Aana ella kadaiyum ezhudhalam, so makkal endha kadai laiyum maathalam. Konja neram book ellam vera vera irukum. Apram road thorandhu, helper cycle la poi, seekirame ella book-um marubadi ore maari aagidum.'],
            ['The network between the databases is cut. But every database may write, so people save things in any of the three. For some time the data is different. Then the network is back, the changes are sent, and soon all have the same data again.',
              'Database-galuku naduvula network cut aayiduchu. Aana ella database-um ezhudhalam, so makkal endha database laiyum save pannalam. Konja neram data vera vera irukum. Apram network vandhu, change ellam anuppi, seekirame ellathulaiyum ore data aagidum.']),
        },
        bad: {
          sim: { who: 'all', read: 0.5, write: 0.07, firstWrite: 2, readOn: [0, 1, 3], readAt: [0], near: 2.2, far: 2.2, badge: true, pair: { h: 2, at: [1, 2] } },
          ...say(
            ['Two people want House 3 at the same moment, one in Shop 2 and one in Shop 3. Both books say “Free”, so both hear “Done”. Then the helpers meet the other line. Only one name can stay. The other person comes back and has lost the house.',
              'Rendu per ore nerathula House 3 kekuranga, oruthar Shop 2 la, innoruthar Shop 3 la. Rendu book laiyum “Free” nu iruku, so rendu perukum “Done”. Apram helper poi paatha, anga vera per iruku. Oru per thaan irukka mudiyum. Innoruthar thirumba vandhu, veedu poiduchu nu therinjukuranga.'],
            ['Two people want House 3 at the same moment, one at Database 2 and one at Database 3. Both rows say “Free”, so both get “Done”. Then the two changes meet. Only one can stay. The other person asks again, and the house is lost. This is a write conflict.',
              'Rendu per ore nerathula House 3 kekuranga, oruthar Database 2 la, innoruthar Database 3 la. Rendu row laiyum “Free” nu iruku, so rendu perukum “Done”. Apram rendu change-um sandhikudhu. Onnu thaan irukka mudiyum. Innoruthar marubadi ketta, veedu poiduchu. Idhuku peru write conflict.']),
        },
        gain: say(
          ['You can change things in the nearest shop, even when the road is closed.', 'Road moodi irundhaalum, pakkathu kadai laiye maathikalam.'],
          ['You can save in the nearest database, even when the network between them is cut.', 'Naduvula network cut aanaalum, pakkathu database laiye save pannalam.']),
        cost: say(
          ['Two shops can write different things about the same house. Then a rule must choose, and somebody loses.', 'Rendu kadai ore veeta pathi vera vera ezhudhalam. Appo oru rule thaan mudivu pannum, yaaro oruthar-ku nashtam.'],
          ['Two databases can save different things in the same row. Then a rule must choose, and one change is lost.', 'Rendu database ore row la vera vera save pannalam. Appo oru rule thaan mudivu pannum, oru change poidum.']),
        when: say(
          ['Shops in different towns must go on alone, and two of them almost never change the same line.', 'Vera vera oor la irukura kadai thaniya nadakanum, aana rendu kadai ore line-a maathuradhu romba kammi na.'],
          ['Databases in different countries must go on alone, and two of them almost never change the same row.', 'Vera vera naatula irukura database thaniya odanum, aana rendu database ore row-a maathuradhu romba kammi na.']),
        real: say(
          ['Two sisters write one shopping list at home and in the shop, and join the two later.', 'Rendu akka thangachi ore vaanga vendiya list-a, veetla oruthar, market la oruthar ezhudhi, apram onna serpanga.'],
          ['A calendar on your phone and on your laptop. You can change both without internet, and later they meet.', 'Un phone laiyum laptop laiyum irukura calendar. Internet illama rendu laiyum maathalam, apram onna sendhukum.']),
      },
      {
        id: 'leaderless', name: 'Write to all, ask two', tech: 'Leaderless',
        good: {
          sim: { who: 'none', read: 0.5, write: 0.16, near: 1.1, far: 1.1, numbers: true, askLate: 2, readAt: [2, 1, 2, 0], events: [{ at: 4, every: 30, do: 'close', shop: 2 }, { at: 13, every: 30, do: 'open' }] },
          ...say(
            ['There is no main shop. A change goes to all three shops, and two yeses are enough. Shop 3 was closed, so its book has old lines. But every question goes to two shops, and the line with the higher number is newer. So the answer is always right.',
              'Inga main kadai nu onnu illa. Oru maatram moonu kadaikum pogum, rendu sari podhum. Shop 3 moodi irundhadhala, adhoda book la pazhaya line iruku. Aana ovvoru kelviyum rendu kadaiku pogudhu, periya number irukura line thaan pudhusu. So badhil eppavum correct.'],
            ['There is no primary. A change goes to all three databases, and two yeses are enough. Database 3 had stopped, so it has old rows. But every question goes to two databases, and the row with the higher number is newer. So the answer is always right.',
              'Inga primary nu onnu illa. Oru change moonu database-kum pogum, rendu yes podhum. Database 3 ninnu irundhadhala, adhula pazhaya row iruku. Aana ovvoru kelviyum rendu database-ku pogudhu, periya number irukura row thaan pudhusu. So badhil eppavum correct.']),
        },
        bad: {
          sim: { who: 'none', read: 0.5, write: 0.16, near: 1.1, far: 1.1, numbers: true, events: [{ at: 4, every: 32, do: 'close', shop: 0 }, { at: 4.1, every: 32, do: 'close', shop: 2 }, { at: 26, every: 32, do: 'open' }] },
          ...say(
            ['Two shops are closed, and only one is open. It has a book, but nobody can say if its lines are the newest. The rule needs two shops for every question and every change. So people leave with nothing until a second shop opens.',
              'Rendu kadai moodi iruku, onnu mattum thaan thorandhiruku. Adhula book iruku, aana andha line ellam pudhusa nu yaaralaiyum solla mudiyadhu. Ovvoru kelvikum ovvoru maatrathukum rendu kadai venum nu rule. So innoru kadai thorakura varaikum makkal verum kaiyoda poranga.'],
            ['Two databases have stopped, and only one is running. It has data, but nobody can say if its rows are the newest. The rule needs two databases for every question and every change. So all requests fail until a second one is back.',
              'Rendu database ninnuduchu, onnu mattum thaan odudhu. Adhula data iruku, aana andha row ellam pudhusa nu yaaralaiyum solla mudiyadhu. Ovvoru kelvikum ovvoru change-kum rendu database venum nu rule. So innonnu thirumba varra varaikum ella request-um fail aagudhu.']),
        },
        gain: say(
          ['No shop is special. One of three may close, and nobody has to wait for a new main shop.', 'Endha kadaiyum special illa. Moonula onnu moodalam, pudhu main kadaikaaga yaarum wait panna vendam.'],
          ['No database is special. One of three may stop, and nobody has to wait for a new primary.', 'Endha database-um special illa. Moonula onnu nikkalam, pudhu primary-kaaga yaarum wait panna vendam.']),
        cost: say(
          ['Every question needs two shops, so it takes longer. And two people can still write about the same house at the same time.', 'Ovvoru kelvikum rendu kadai venum, so konjam neram aagum. Rendu per ore veeta pathi ore nerathula ezhudhura vaaippum iruku.'],
          ['Every question needs two machines, so there is more work. And two changes to the same row can still meet.', 'Ovvoru kelvikum rendu machine venum, so vela adhigam. Ore row-ku vara rendu change mothikura vaaippum iruku.']),
        when: say(
          ['The work must never stop because of one closed shop, and there are very many changes.', 'Oru kadai moodinadhala vela nikkave koodadhu, maatramum romba adhigam na.'],
          ['Saving must never stop because of one broken machine, and there are very many changes.', 'Oru machine odanjadhala save aaguradhu nikkave koodadhu, change-um romba adhigam na.']),
        real: say(
          ['You ask two friends when the bus leaves. If they say different things, you trust the one with the newer timetable.', 'Bus eppo kelambum nu rendu friends kitta kekura. Vera vera sonna, pudhu timetable vechirukuravanga solluradha nambuva.'],
          ['A website that saves every step of very many visitors. One broken machine must not stop it.', 'Romba per varra website, avanga pannura ovvoru step-aiyum save pannum. Oru machine odanjaalum adhu nikka koodadhu.']),
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
