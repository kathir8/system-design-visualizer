// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
import { allTypes } from './types.js'

const note = (line, en, ta) => ({ line, en, ta })
// One file for each type, with the name of that type. list[id] is the file and its three notes.
const variants = (list) => allTypes.map(({ id, name, tech }) => ({ id, name, tech, file: list[id][0], notes: list[id].slice(1).map((n) => note(...n)) }))

// The same three ideas come back in many files.
const once = ['The order app says it once, and gets an answer at once. It does not know who listens.', 'Order app ore oru thadava sollum, udane badhil kidaikum. Yaaru kekkuranga nu adhuku theriyadhu.']
const open = ['The connection stays open, so the server can send at any time. The browser calls this Server-Sent Events.', 'Connection open-aave irukum, so server eppo venalum anuppalam. Browser la idhuku peru Server-Sent Events.']
const gone = ['The page is closed? Then nobody listens here any more, and no copy goes out.', 'Page close aayiducha? Appo inga yaarum kekkala, copy-um pogadhu.']
const allow = ['Without this policy the topic cannot write into the queue, and nothing arrives.', 'Indha policy illana topic-aala queue la ezhudha mudiyadhu, edhuvum vandhu seradhu.']
const queue = ['Each reader has its own queue. So a slow reader does not hold up the others.', 'Ovvoru reader-kum than queue iruku. So oruthar slow na, mathavanga wait panna vendam.']

export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Small part',
    about: {
      en: 'A page can be a subscriber too. Here it is the screen of the people who pack the orders. It opens one connection, and new orders come by themselves. The server decides what this reader gets, so this one page fits all six types.',
      ta: 'Page-um oru subscriber-a irukalam. Inga adhu order pack pannuravanga paakura screen. Oru connection open pannum, pudhu order thaanave varum. Indha reader-ku enna pogum nu server mudivu pannum, so indha ore page aaru type-kum podhum.',
    },
    samples: [
      {
        name: 'JavaScript', comment: '//', file: 'frontend.js',
        notes: [
          note("new EventSource('/events?reader=stock')", 'The page says who it is, and the connection stays open. This works in every modern browser.', 'Page than yaaru nu sollum, connection open-aave irukum. Ella pudhu browser-laiyum idhu velai seiyum.'),
          note('events.onmessage', 'This runs for each new message. The page does not have to ask again and again.', 'Ovvoru pudhu message-kum idhu run aagum. Page marubadi marubadi kekka vendam.'),
          note('events.onerror', 'If the connection breaks, the browser mostly tries again by itself. Tell people that the list may be old now.', 'Connection cut aana, neraya neram browser thaanave marubadi try pannum. List pazhasa irukalam nu user-ku sollu.'),
        ],
      },
      {
        name: 'Angular', comment: '//', file: 'frontend.angular.ts',
        notes: [
          note("new EventSource('/events?reader=stock')", 'The component says who it is, and the connection stays open.', 'Component than yaaru nu sollum, connection open-aave irukum.'),
          note('this.orders.update', 'Each new message goes to the top of the list, and Angular draws it.', 'Ovvoru pudhu message-um list oda mela pogum, Angular adha kaatum.'),
          note('this.events.close()', 'Unsubscribe when the page goes away. Otherwise the connection stays open for nothing.', 'Page pogum bodhu unsubscribe pannu. Illana connection summa open-aave irukum.'),
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Mainly used here',
    about: {
      en: 'Here you can see what a broker does: it has a list, and sends a copy to each reader. Both samples need no extra package. The broker is only a few lines inside one server, so a restart forgets everything. Real systems use a separate program for this, such as Redis or RabbitMQ.',
      ta: 'Broker enna seiyudhu nu inga paakalam: adhu kitta oru list iruku, ovvoru reader-kum oru copy anuppum. Rendu sample-kum extra package vendam. Inga broker ore server kulla konja line thaan, so restart aana ellam marandhidum. Unmaiyana system la idhuku Redis, RabbitMQ maari thani program iruku.',
    },
    samples: [
      {
        name: 'Node.js', comment: '//',
        variants: variants({
          all: ['backend.all.mjs', ['of online.values()', 'Every open connection gets a copy. There is no question who wants it.', 'Open-a irukura ovvoru connection-kum oru copy. Yaaruku venum nu kelviye illa.'], ['publish(await read(req))', ...once], ["'text/event-stream'", ...open]],
          topic: ['backend.topic.mjs', ['const lists =', 'Each topic has its own list. A new reader is one more name here, and the order app stays as it is.', 'Ovvoru topic-kum thani list. Pudhu reader na inga innoru peru, order app apdiye irukum.'], ['of lists[topic]', 'Only the names on the list of this topic get a copy.', 'Indha topic oda list la irukura peruku mattum copy pogum.'], ["publish('reviews'", 'A review goes to its own topic. So the stock reader never sees it.', 'Review than topic-ku pogum. So stock reader adha paakave paakadhu.']],
          pattern: ['backend.pattern.mjs', ["report: 'orders.*'", 'One wish for many topics. It also fits topics that come later.', 'Neraya topic-ku ore oru wish. Apram vara topic-kum adhu podhum.'], ['const fits =', 'With a star at the end, only the beginning must be the same. Without it, the whole name must be the same.', 'Kadaisila star irundha, aarambam mattum onna irundha podhum. Star illana muzhu perum onna irukanum.'], ["publish('orders.paid'", 'Good names are important. The part before the dot is the family.', 'Nalla peru mukkiyam. Dot-ku munnadi irukuradhu thaan andha kudumbam.']],
          read: ['backend.read.mjs', ["order.city === 'Chennai'", 'This rule looks into the message, and not only at its name.', 'Indha rule message oda pera mattum illa, ullaiyum paakum.'], ['if (wants(message))', 'Every message is checked against every rule. With many rules this takes time.', 'Ovvoru message-um ovvoru rule-odaiyum check aagum. Neraya rule irundha idhuku neram aagum.'], ['publish(await read(req))', ...once]],
          live: ['backend.live.mjs', ['if (!connection) continue', 'Nobody is there, so this copy is lost. No error comes, and nobody knows it.', 'Anga yaarum illa, so indha copy poidum. Error varadhu, yaarukum theriyadhu.'], ['publish(await read(req))', ...once], ["res.on('close'", ...gone]],
          keep: ['backend.keep.mjs', ['box.push(message)', 'Each copy goes into the box first, also when the reader is away.', 'Reader illadha nerathulaiyum, ovvoru copy-um mudhal-la box-ku pogum.'], ['if (box.length > 1000)', 'A box needs a limit. Otherwise a reader who never comes back fills the memory.', 'Box-ku oru limit venum. Illana thirumbi varadha reader-aala memory full aagidum.'], ['online.has(name) &&', 'The reader is there? Then send the oldest one first. A real broker also waits for an OK before it forgets a copy.', 'Reader vandhacha? Appo pazhayadha mudhal-la anuppu. Unmaiyana broker, OK vandha apram thaan copy-a marakum.']],
        }),
      },
      {
        name: 'C#', comment: '//',
        variants: variants({
          all: ['backend.all.cs', ['in online.Values', 'Every reader that is there gets a copy. There is no question who wants it.', 'Anga irukura ovvoru reader-kum oru copy. Yaaruku venum nu kelviye illa.'], ['Publish(order);', ...once], ['"text/event-stream"', ...open]],
          topic: ['backend.topic.cs', ['["orders"] = ["stock", "bill"]', 'Each topic has its own list. A new reader is one more name here, and the order app stays as it is.', 'Ovvoru topic-kum thani list. Pudhu reader na inga innoru peru, order app apdiye irukum.'], ['in lists[topic]', 'Only the names on the list of this topic get a copy.', 'Indha topic oda list la irukura peruku mattum copy pogum.'], ['Publish("reviews"', 'A review goes to its own topic. So the stock reader never sees it.', 'Review than topic-ku pogum. So stock reader adha paakave paakadhu.']],
          pattern: ['backend.pattern.cs', ['["report"] = "orders.*"', 'One wish for many topics. It also fits topics that come later.', 'Neraya topic-ku ore oru wish. Apram vara topic-kum adhu podhum.'], ['wish.EndsWith(".*") ?', 'With a star at the end, only the beginning must be the same. Without it, the whole name must be the same.', 'Kadaisila star irundha, aarambam mattum onna irundha podhum. Star illana muzhu perum onna irukanum.'], ['Publish("orders.paid"', 'Good names are important. The part before the dot is the family.', 'Nalla peru mukkiyam. Dot-ku munnadi irukuradhu thaan andha kudumbam.']],
          read: ['backend.read.cs', ['order.City == "Chennai"', 'This rule looks into the message, and not only at its name.', 'Indha rule message oda pera mattum illa, ullaiyum paakum.'], ['if (wants(order)', 'Every message is checked against every rule. With many rules this takes time.', 'Ovvoru message-um ovvoru rule-odaiyum check aagum. Neraya rule irundha idhuku neram aagum.'], ['    Publish(order);', ...once]],
          live: ['backend.live.cs', ['out var copies)) continue;', 'Nobody is there, so this copy is lost. No error comes, and nobody knows it.', 'Anga yaarum illa, so indha copy poidum. Error varadhu, yaarukum theriyadhu.'], ['    Publish(order);', ...once], ['online.TryRemove', ...gone]],
          keep: ['backend.keep.cs', ['BoundedChannelFullMode.DropOldest', 'A box has room for 1000 copies. If it is full, the oldest one is thrown out.', 'Oru box la 1000 copy-ku idam. Adhu full aana, romba pazhaya copy veliya poidum.'], ['box.Writer.TryWrite(order)', 'Each copy goes into the box, also when the reader is away.', 'Reader illadha nerathulaiyum, ovvoru copy-um box-ku pogum.'], ['await foreach', 'The reader is there? Then the oldest one comes first. A real broker also waits for an OK before it forgets a copy.', 'Reader vandhacha? Appo pazhayadhu mudhal-la varum. Unmaiyana broker, OK vandha apram thaan copy-a marakum.']],
        }),
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Important part',
    about: {
      en: 'Somebody must run the broker, and decide who may read what. Terraform makes the topics in Amazon SNS, and a queue in Amazon SQS for each reader. Redis has a small and very quick broker inside, but it keeps nothing.',
      ta: 'Broker-a yaaravadhu run pannanum, yaaru edha padikalam nu mudivu pannanum. Terraform, Amazon SNS la topic create pannum, ovvoru reader-kum Amazon SQS la oru queue create pannum. Redis kulla oru chinna, romba fast broker iruku, aana adhu edhaiyum eduthu vekaadhu.',
    },
    samples: [
      {
        name: 'Terraform', comment: '#',
        variants: variants({
          all: ['devops.all.tf', ['toset(["website"', ...queue], ['endpoint  = each.value.arn', 'No filter here, so each queue gets a copy of every message. This is fan-out.', 'Inga filter illa, so ovvoru queue-kum ella message oda copy-um varum. Idhu thaan fan-out.'], ['"sqs:SendMessage"', ...allow]],
          topic: ['devops.topic.tf', ['readers = {', 'The whole list in one line. A new reader is one more name here, and the order app does not change.', 'Muzhu list-um ore line la. Pudhu reader na inga innoru peru, order app maaradhu.'], ['toset(["orders", "reviews"])', 'Two topics, one for each kind of message.', 'Rendu topic, ovvoru vidhamana message-kum onnu.'], ['aws_sns_topic.topic[each.value].arn', 'Here each queue is joined to the topic it wants.', 'Inga ovvoru queue-um adhuku venungra topic oda seradhu.']],
          pattern: ['devops.pattern.tf', ['name = "events"', 'SNS cannot subscribe to many topics with a star. So all messages go to one topic, and each has a name.', 'SNS la star vechu neraya topic-ku subscribe panna mudiyadhu. So ella message-um ore topic-ku pogum, ovvonnukum oru peru irukum.'], ['prefix = "orders."', 'Take every message whose name begins with “orders.”. The sender must put this name into the message attributes.', '“orders.” nu aarambikura ella message-aiyum edu. Anuppuravanga indha pera message attributes la podanum.'], ['"sqs:SendMessage"', ...allow]],
          read: ['devops.read.tf', ['filter_policy_scope', 'SNS looks into the text of the message. The text must be JSON.', 'SNS message kulla irukuradha paakum. Adhu JSON-a irukanum.'], ['city = ["Chennai"]', 'Only orders from Chennai come into this queue. A change here can take up to 15 minutes to work.', 'Chennai order mattum indha queue-ku varum. Inga onna maathina, adhu velai seiya 15 nimisham varaikum aagalam.'], ['"sqs:SendMessage"', ...allow]],
          live: ['devops.live.tf', ['message_retention_seconds = 60', 'A copy that nobody takes is deleted after one minute. For news that must not wait at all, use Redis.', 'Yaarum edukadha copy oru nimishathula delete aagidum. Wait-e panna koodadha news-ku Redis use pannu.'], ['protocol  = "sqs"', 'SNS brings the copy to this queue. The website takes it from there.', 'SNS copy-a indha queue-ku kondu varum. Website anga irundhu edukum.'], ['"sqs:SendMessage"', ...allow]],
          keep: ['devops.keep.tf', ['message_retention_seconds = 1209600', 'Copies wait here for up to 14 days while Bill is down. If you write nothing, it is four days.', 'Bill down-a irundha, copy inga 14 naal varaikum wait pannum. Onnum ezhudhala na naalu naal.'], ['endpoint  = aws_sqs_queue.reader.arn', 'The queue is the subscriber, and not Bill itself. The queue is always there.', 'Bill illa, indha queue thaan subscriber. Queue eppovum anga irukum.'], ['"sqs:SendMessage"', ...allow]],
        }),
      },
      {
        name: 'Redis', comment: '#', file: 'devops.redis.txt',
        notes: [
          note('PSUBSCRIBE orders.*', 'A pattern for many topics. Redis calls a topic a channel. Whoever is not connected misses the message for ever.', 'Neraya topic-ku ore pattern. Redis la topic-ku peru channel. Connect aagadhavangaluku andha message kidaikave kidaikadhu.'),
          note('PUBLISH orders.new', 'The answer is a number: how many readers got the message. If it is 0, nobody was there.', 'Badhil oru number: evlo reader-ku message pochu nu. 0 na, anga yaarum illa.'),
          note('client-output-buffer-limit', 'With 32 MB waiting, the connection closes at once. With 8 MB, it closes after 60 seconds. So one slow reader cannot fill the memory.', '32 MB wait panna connection udane close aagum. 8 MB na 60 second kazhichu close aagum. So oru slow reader-aala memory full aagadhu.'),
        ],
      },
    ],
  },
]
