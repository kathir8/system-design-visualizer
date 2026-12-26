// The four common kinds of message queue, each taught with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
const both = (shop, computer) => ({ shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
const change = { workers: 2, speed: [2.6, 0.9], pair: true, come: 12, work: 2.6 } // worker 1 is slow, and each customer changes the order

export const typesIntro = {
  title: 'Four kinds of queue',
  text: {
    en: 'Every queue keeps work until somebody has time. But which one comes next? Often it does not matter, and speed is important. Sometimes the order must be exact. Sometimes one is more urgent than the others. And sometimes the work must not start yet. So there are different queues.',
    ta: 'Ella queue-um, yaaravadhu free aagura varaikum velaiya vechukum. Aana adutha velai edhu? Neraya neram adhu mukkiyam illa, speed thaan mukkiyam. Sila neram order correct-a irukanum. Sila neram onnu mathadha vida avasaram. Innum sila neram velaiya ippo aarambikave koodadhu. Adhunaala thaan vera vera queue iruku.',
  },
}

export const typeGroups = [
  {
    title: 'Which one comes next?',
    types: [
      {
        id: 'plain', name: 'Roughly in line', tech: 'Standard queue',
        good: {
          sim: { workers: 3, come: [1, 1, 1, 1, 1, 5], work: 3 },
          ...both(
            ['Each slip is for another customer today. Three workers print at the same time, and it does not matter whose photo is ready first. No slip waits long.', 'Inaiku ovvoru slip-um vera vera customer-odadhu. Moonu worker ore nerathula print pannuranga, yaaroda photo mudhal-la ready aagudhu nu mukkiyam illa. Endha slip-um romba neram wait pannala.'],
            ['Each message is from another person today. Three workers work at the same time, and it does not matter whose ticket is ready first. No message waits long.', 'Inaiku ovvoru message-um vera vera aalodadhu. Moonu worker ore nerathula velai seiyudhu, yaaroda ticket mudhal-la ready aagudhu nu mukkiyam illa. Endha message-um romba neram wait pannala.']),
        },
        bad: {
          sim: { ...change },
          ...both(
            ['Each customer first wants 10 photos, and then says, “No, 20.” Worker 1 is slow today, and gets the slip with 10. Worker 2 is quick, and is ready with 20 first. Then the old slip is ready last, and the customer gets 10.', 'Ovvoru customer-um mudhal-la 10 photo kekkuranga, apram “Illa, 20” nu solluranga. Worker 1 inaiku slow, “10” nu ezhudhina slip avanga kitta pogudhu. Worker 2 fast, 20-a munnadiye mudichuduranga. Apram pazhaya slip kadaisiya mudiyudhu, so customer-ku 10 thaan kidaikudhu.'],
            ['Each person first books 10 seats, and then changes it to 20. Worker 1 is slow today, and gets the message with 10. Worker 2 is quick, and is ready with 20 first. Then the old message is done last, and the booking says 10.', 'Ovvoruthar-um mudhal-la 10 seat book pannitu, apram 20 nu maathuranga. Worker 1 inaiku slow, “10” nu solra message adhu kitta pogudhu. Worker 2 fast, 20-a munnadiye mudichududhu. Apram pazhaya message kadaisiya mudiyudhu, so booking la 10 nu iruku.']),
        },
        gain: both(
          ['Many workers can work at the same time. It is the quickest and the simplest way.', 'Neraya worker ore nerathula velai seiyalam. Idhu thaan romba fast, romba simple.'],
          ['Many workers can work at the same time. It is the quickest, the simplest and often the cheapest way.', 'Neraya worker ore nerathula velai seiyalam. Idhu thaan fast, simple, neraya neram selavum kammi.']),
        cost: both(
          ['Nobody promises the order. Two slips of the same customer can be ready the wrong way round.', 'Order-ku yaarum promise panna maatanga. Ore customer-oda rendu slip, munna pinna maari ready aagalam.'],
          ['Nobody promises the order. Two messages about the same thing can be done the wrong way round.', 'Order-ku yaarum promise panna maatanga. Ore vishayam pathi rendu message, munna pinna maari mudiyalam.']),
        when: both(
          ['One slip has nothing to do with the next one.', 'Oru slip-kum adutha slip-kum sambandham illa na.'],
          ['One message has nothing to do with the next one. That is so for most work.', 'Oru message-kum adutha message-kum sambandham illa na. Neraya velai ippadi thaan irukum.']),
        real: both(
          ['A dosa stall with three cooks. You get the next free cook, and some dosas are ready sooner.', 'Moonu master irukura dosa kadai. Yaaru free-yo avanga un dosa-va poduvanga, sila dosa munnadiye ready aagum.'],
          ['A mail to everybody who bought in an online sale. It does not matter whose mail goes out first.', 'Online sale la vaanguna ellarukum oru mail. Yaaroda mail mudhal-la pogudhu nu mukkiyam illa.']),
      },
      {
        id: 'strict', name: 'Strictly in line', tech: 'FIFO queue',
        good: {
          sim: { ...change, order: 'strict' },
          ...both(
            ['Again each customer says 10, and then 20. But now the second slip must wait until the first one is ready. So 20 always comes last, and each customer gets the right number.', 'Marubadiyum ovvoru customer-um 10 solli, apram 20 solluranga. Aana ippo mudhal slip ready aagura varaikum rendavadhu slip wait pannanum. So 20 thaan eppovum kadaisi, ellarukum correct number kidaikudhu.'],
            ['Again each person books 10 seats, and then 20. But now the second message must wait until the first one is done. So 20 always comes last, and each booking is right. FIFO means first in, first out.', 'Marubadiyum ovvoruthar-um 10 seat, apram 20 seat book pannuranga. Aana ippo mudhal message mudiyura varaikum rendavadhu message wait pannanum. So 20 thaan eppovum kadaisi, ella booking-um correct. FIFO na first in, first out.']),
        },
        bad: {
          sim: { workers: 2, come: 4.6, order: 'strict', work: [16, 1, 1, 1, 1, 1] },
          ...both(
            ['Now and then somebody wants a very big photo. It takes long, and all small slips behind it must wait. The other worker is free, but may not take the next slip.', 'Appappo oruthar romba periya photo kekkuranga. Adhuku neram aagudhu, pinnadi irukura chinna slip ellam wait pannanum. Innoru worker free-ya irundhaalum, adutha slip-a eduka koodadhu.'],
            ['Now and then somebody books for a very big group. It takes long, and all small messages behind it must wait. The other worker is free, but may not take the next message.', 'Appappo oruthar romba periya group-ku book pannuranga. Adhuku neram aagudhu, pinnadi irukura chinna message ellam wait pannanum. Innoru worker free-ya irundhaalum, adutha message-a eduka koodadhu.']),
        },
        gain: both(
          ['The order is always right. The newest wish of a customer always wins.', 'Order eppovum correct. Customer kadaisiya sonnadhu thaan eppovum nikkum.'],
          ['The order is always right. The newest change always wins.', 'Order eppovum correct. Kadaisiya senja maatram thaan eppovum nikkum.']),
        cost: both(
          ['It is slower. One big slip holds up all the others. Many shops keep the order only for each customer, so that the others can go on.', 'Idhu slow. Oru periya slip ellathaiyum niruthidum. So neraya shop ovvoru customer-kum mattum order paapanga, mathavanga velai thodarum.'],
          ['It is slower. One big message holds up all the others. Many queues keep the order only inside a group, such as one booking, so that the other groups can go on.', 'Idhu slow. Oru periya message ellathaiyum niruthidum. So neraya queue oru group kulla mattum order paakum, example-ku ore booking. Matha group thodarum.']),
        when: both(
          ['A new slip can change an old one, and the last word must win.', 'Pudhu slip pazhaya slip-a maathum, kadaisi vaarthai thaan nikkanum na.'],
          ['A new message can change an old one, such as money in and money out of one account.', 'Pudhu message pazhaya message-a maathum na. Example-ku ore account la kaasu podradhu, edukuradhu.']),
        real: both(
          ['The line for one ration counter. Nobody goes before the person in front.', 'Oru ration kadai counter line. Munnadi irukuravangaluku munna yaarum poga mudiyadhu.'],
          ['A bank app. First the salary comes in, and then the rent goes out. The other way round, the rent would fail.', 'Oru bank app. Mudhal-la sambalam varum, apram vaadagai pogum. Maathi nadandha, vaadagai fail aagidum.']),
      },
      {
        id: 'first', name: 'Urgent first', tech: 'Priority queue',
        good: {
          sim: { come: [1.2, 1.2, 1.2, 1.2, 1.2, 16], work: 2.2, order: 'urgent', urgent: [0, 0, 0, 0, 1, 0] },
          ...both(
            ['Now and then somebody has a train to catch. This slip has a red corner. It goes before the slips that are already waiting, and the photo is ready in time.', 'Appappo oruthar train pudikanum. Avanga slip la oru sivappu corner irukum. Munnadiye wait pannura slip-kellam munna adhu pogudhu, photo nerathuku ready aagidudhu.'],
            ['Now and then somebody books for a show that starts soon. This message has a red corner. It goes before the messages that are already waiting, and the ticket is sent in time.', 'Appappo oruthar innum konja nerathula aarambikura show-ku book pannuranga. Andha message la oru sivappu corner irukum. Munnadiye wait pannura message-kellam munna adhu pogudhu, ticket nerathuku poidudhu.']),
        },
        bad: {
          sim: { come: [...Array(5).fill(1.2), ...Array(80).fill(2.9)], work: 2.2, order: 'urgent', urgent: [1, 1, 1, 0, 1, 1, 1] },
          ...both(
            ['Today almost everybody says that it is urgent. The worker only prints slips with a red corner. The normal slips stay in the tray, and their turn does not come.', 'Inaiku kitta thatta ellarume avasaram nu solluranga. Worker sivappu corner slip-a mattum thaan print pannuranga. Saadharana slip ellam tray-laye iruku, adhuku chance-e varala.'],
            ['Today almost everything is urgent. The worker only takes messages with a red corner. The normal messages stay in the queue, and their turn does not come. This is called starvation.', 'Inaiku kitta thatta ellame avasaram. Worker sivappu corner message-a mattum thaan edukudhu. Saadharana message ellam queue-laye iruku, adhuku chance-e varala. Idhuku peru starvation.']),
        },
        gain: both(
          ['The important slip does not wait behind a full tray.', 'Mukkiyamana slip, niranja tray pinnadi wait panna vendam.'],
          ['The important message does not wait behind a long queue.', 'Mukkiyamana message, neela queue pinnadi wait panna vendam.']),
        cost: both(
          ['Somebody must decide what is urgent. And normal slips can wait for a very long time.', 'Edhu avasaram nu yaaravadhu mudivu pannanum. Saadharana slip romba neram wait panna vendi varalam.'],
          ['Somebody must decide what is urgent. And normal messages can wait for a very long time.', 'Edhu avasaram nu yaaravadhu mudivu pannanum. Saadharana message romba neram wait panna vendi varalam.']),
        when: both(
          ['A few slips cannot wait, and all the others can.', 'Konja slip mattum wait panna mudiyadhu, mathadhu ellam wait pannalam na.'],
          ['A few messages cannot wait, and all the others can.', 'Konja message mattum wait panna mudiyadhu, mathadhu ellam wait pannalam na.']),
        real: both(
          ['The emergency room of a hospital. An accident goes before a cold.', 'Hospital emergency. Jaladhoshathuku munna accident case-a paapanga.'],
          ['The code that you need to log in goes out before the mails about the next sale.', 'Adutha sale pathi mail-ku munna, login panna thevaiyana code poidum.']),
      },
    ],
  },
  {
    title: 'When may the work start?',
    types: [
      {
        id: 'later', name: 'Not before its time', tech: 'Delay queue',
        good: {
          sim: { come: 5, work: 2, dry: 8 },
          ...both(
            ['Customers bring photos that are still wet, and want a frame. The slip has a small clock. The worker may take it only when the clock is empty and the photo is dry. Then the work starts at once.', 'Customer innum eerama irukura photo konduvandhu, frame kekkuranga. Slip la oru chinna clock iruku. Clock kaali aagi, photo kaanja apram thaan worker adha edukalam. Appo udane velai aarambikudhu.'],
            ['Somebody books a seat, and gets some minutes to pay. The message has a small clock. A worker may take it only when the clock is empty. Then it looks at once: is the seat paid, or free again?', 'Oruthar seat book pannuranga, kaasu katta konja nimisham kidaikudhu. Message la oru chinna clock iruku. Clock kaali aana apram thaan worker adha edukalam. Appo udane paakum: kaasu kattiyaacha, illa seat marubadi free-ya?']),
        },
        bad: {
          sim: { come: 3.6, work: 2.2, opens: 20 },
          ...both(
            ['Today all slips have the same time on the clock. Then all of them may start in the same moment, but there is only one worker. The last one starts late. The clock says “not before”, and not “exactly then”.', 'Inaiku ella slip-layum ore neram. Andha neram vandha udane ellame aarambikalam, aana oru worker thaan irukanga. Kadaisi slip late-a thaan aarambikudhu. “Idhuku munna vendam” nu thaan clock solludhu, “correct-a appo” nu illa.'],
            ['Today all messages have the same time on the clock. Then all of them may start in the same moment, but there is only one worker. The last one starts late. The clock says “not before”, and not “exactly then”.', 'Inaiku ella message-layum ore neram. Andha neram vandha udane ellame aarambikalam, aana oru worker thaan iruku. Kadaisi message late-a thaan aarambikudhu. “Idhuku munna vendam” nu thaan clock solludhu, “correct-a appo” nu illa.']),
        },
        gain: both(
          ['Nobody has to remember the time. The slip waits in the tray, and the worker can do other things.', 'Yaarum neratha nyabagam vechuka vendam. Slip tray la wait pannum, worker vera velai paakalam.'],
          ['No program has to stay awake and count the minutes. The message waits in the queue.', 'Endha program-um muzhichitu irundhu nimisham enna vendam. Message queue la wait pannum.']),
        cost: both(
          ['The work can start later than the clock says. And a slip that waits is easy to forget when the plan changes.', 'Clock solluradha vida velai late-a aarambikalam. Plan maaruna, wait pannitu irukura slip-a marandhuduvom.'],
          ['The work can start later than the clock says. Many queues also have a longest time, such as 15 minutes in Amazon SQS.', 'Clock solluradha vida velai late-a aarambikalam. Neraya queue-ku adhigabatcha neram iruku, example-ku Amazon SQS la 15 nimisham.']),
        when: both(
          ['The work makes no sense now, but it does a little later.', 'Ippo senja prayojanam illa, konja neram kazhichu thaan seiyanum na.'],
          ['You want to look again after some time, or try again after an error.', 'Konja neram kazhichu marubadi paakanum, illana error vandha apram marubadi try pannanum na.']),
        real: both(
          ['Dosa batter. You make it in the evening, and nobody uses it before the morning.', 'Dosa maavu. Saayangalam araichu vecha, kaalaila varaikum yaarum adha thoda maatanga.'],
          ['A shopping app. “You left something in your cart,” it writes after an hour.', 'Oru shopping app. “Un cart la edhavadhu vittutiya?” nu oru mani neram kazhichu message varum.']),
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
