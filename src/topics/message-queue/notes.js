// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
import { allTypes } from './types.js'

const note = (line, en, ta) => ({ line, en, ta })
// One file for each type, with the name of that type. list[id] is the file and its three notes.
const variants = (list) => allTypes.map(({ id, name, tech }) => ({ id, name, tech, file: list[id][0], notes: list[id].slice(1).map((n) => note(...n)) }))

const lock = ['Take the first free message, and lock it for 30 seconds. This is the clip from step 7. After three tries nobody takes it, as in step 8.', 'Free-ya irukura mudhal message-a edu, 30 second-ku lock podu. Idhu thaan step 7 la paatha clip. Moonu thadava try panna apram yaarum adha eduka maatanga, step 8 maari.']
const booked = ['Only write it down, and answer 202 at once. Nobody waits for the ticket here.', 'Ezhudhi vechutu, udane 202 nu badhil sollu. Inga yaarum ticket-ku wait panna vendam.']
const done = ['The ack. Only now the message goes away. If the program stops before this line, the message comes again.', 'Idhu thaan ack. Ippo thaan message pogum. Indha line-ku munnadi program ninnuta, message marubadi varum.']
const put = ['The slip goes into the tray, and the answer goes out at once.', 'Slip tray-ku pogudhu, badhil udane pogudhu.']

export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Small part',
    about: {
      en: 'The page does not see the queue. But it must tell people the truth: the booking is there, and the ticket comes later. This one page fits all four types.',
      ta: 'Page-ku queue theriyadhu. Aana adhu unmaiya sollanum: booking aachu, ticket apram varum. Indha ore page naalu type-kum podhum.',
    },
    samples: [
      {
        name: 'JavaScript', comment: '//', file: 'frontend.js',
        notes: [
          note("fetch('/orders'", 'Send the booking to our web server. It puts the message into the queue.', 'Booking-a namma web server-ku anuppu. Adhu message-a queue la podum.'),
          note('answer.status !== 202', 'The number 202 means “accepted”. The server has the booking, but the work is not done yet.', '202 na “accepted”. Booking server kitta vandhuduchu, aana velai innum mudiyala.'),
          note("'Booked. Your ticket", 'Do not write “Here is your ticket”. Say what is true now, and what comes later.', '“Indha un ticket” nu ezhudhadha. Ippo enna aachu, apram enna varum nu sollu.'),
        ],
      },
      {
        name: 'Angular', comment: '//', file: 'frontend.angular.ts',
        notes: [
          note("this.http.post('/orders'", 'Send the booking to our web server. With “response” we also see the status number.', 'Booking-a namma web server-ku anuppu. “response” potta status number-um theriyum.'),
          note('answer.status === 202', 'The number 202 means “accepted”. The ticket is not ready yet, and the page says so.', '202 na “accepted”. Ticket innum ready aagala, page adha solludhu.'),
          note('error: ()', 'No good answer does not always mean no booking. Maybe it is in the queue, and only the answer got lost. So people should check for it before they book again.', 'Nalla badhil varala na, booking aagala nu uruthiya solla mudiyadhu. Adhu queue la irundhu, badhil mattum tholanjirukalam. So marubadi book pannura munnadi booking iruka nu paakanum.'),
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Mainly used here',
    about: {
      en: 'The web server puts messages in, and workers take them out. Both samples need no extra package. In Node.js the queue is a small table in a file, so a restart loses nothing. In C# it lives in the memory of one program, so a restart loses it. For many servers, people use RabbitMQ or Amazon SQS.',
      ta: 'Web server message-a ulla podum, worker velila edukum. Rendu sample-kum extra package vendam. Node.js la queue oru file la irukura chinna table, so restart aanaalum edhuvum tholaiyadhu. C# la adhu ore program oda memory la iruku, so restart aana poidum. Neraya server irundha RabbitMQ, illana Amazon SQS use pannuvanga.',
    },
    samples: [
      {
        name: 'Node.js', comment: '//',
        variants: variants({
          plain: ['backend.plain.mjs', ['WHERE id = (SELECT id', ...lock], ['put.run(JSON', ...booked], ['ack.run(message.id)', ...done]],
          strict: ['backend.strict.mjs', ['SELECT id FROM queue WHERE tries < 3 OR', 'Look only at the oldest message. If it is locked, everybody waits, also a free worker.', 'Romba pazhaya message-a mattum paaru. Adhu lock aagi irundha ellarum wait pannanum, free-ya irukura worker kooda.'], ['put.run(JSON', ...booked], ['ack.run(message.id)', 'The ack. Only after this line, the next message may start.', 'Idhu thaan ack. Indha line-ku apram thaan adutha message aarambikalam.']],
          first: ['backend.first.mjs', ['ORDER BY urgent DESC, id', 'First the urgent ones, and then the oldest. This one line makes it a priority queue.', 'Mudhal-la avasaramanadhu, apram pazhayadhu. Indha ore line thaan idha priority queue aakudhu.'], ['const soon =', 'The server decides what is urgent, and not the person. Otherwise everybody says that it is urgent.', 'Edhu avasaram nu server mudivu pannum, aal illa. Illana ellarume avasaram nu solluvanga.'], ['ack.run(message.id)', ...done]],
          later: ['backend.later.mjs', ['AND start_at <= ?', 'A message whose time has not come is skipped. This is the small clock on the slip.', 'Neram varadha message-a vittudum. Idhu thaan slip la irundha chinna clock.'], ['Date.now() + 10 * 60 * 1000', 'It may start in ten minutes. Until then the message lies in the file, and no program has to count.', 'Pathu nimisham kazhichu aarambikalam. Adhu varaikum message file la irukum, endha program-um enna vendam.'], ["'is paid' : 'is free again'", 'The worker looks at how it is now. If nobody paid, the seat goes back.', 'Ippo eppadi iruku nu worker paakum. Yaarum kaasu kattala na, seat thirumba free aagum.']],
        }),
      },
      {
        name: 'C#', comment: '//',
        variants: variants({
          plain: ['backend.plain.cs', ['queue.Writer.TryWrite(order);', ...put], ['catch when (order.Tries < 2)', 'It failed? Then it goes back to the end of the queue. The third time it goes to the dead letters.', 'Fail aacha? Queue oda kadaisiku thirumba pogum. Moonavadhu thadava dead letter-ku pogum.'], ['_ = Worker(number)', 'Three workers, one queue. Each order goes to only one of them, as in step 5.', 'Moonu worker, ore queue. Ovvoru order-um oruthar kitta mattum thaan pogum, step 5 maari.']],
          strict: ['backend.strict.cs', ['queue.Writer.TryWrite(order);', ...put], ['await foreach', 'One loop, one order at a time. The next one starts when this one is done.', 'Ore loop, oru nerathula ore order. Idhu mudinja apram thaan adutha order.'], ['for (var tries = 1', 'Try the same order again, up to three times, and nobody passes it. So the order of the messages stays right.', 'Adhe order-a moonu thadava varaikum try pannu, yaarum adha thaandi poga mudiyadhu. So message oda varisai correct-ave irukum.']],
          first: ['backend.first.cs', ['CreateUnboundedPrioritized', 'This kind of queue sorts by itself. It comes with .NET 9 and newer.', 'Indha queue thaanave sort pannum. .NET 9 la irundhu idhu iruku.'], ['a.StartsAt.CompareTo', 'The show that starts first is the most urgent. The person does not decide it.', 'Mudhal-la aarambikura show thaan romba avasaram. Adha aal mudivu panna mudiyadhu.'], ['await foreach', 'The worker does not know about the sorting. It always gets the most urgent order.', 'Sorting pathi worker-ku theriyadhu. Adhuku eppovum romba avasaramana order kidaikum.']],
          later: ['backend.later.cs', ['PutLater(order, TimeSpan', 'Answer at once, and put the order into the queue ten minutes later.', 'Udane badhil sollu, pathu nimisham kazhichu order-a queue la podu.'], ['await Task.Delay(wait)', 'This waits in memory, and blocks nobody. But a restart forgets it, so real apps keep the time in a queue service or a database.', 'Idhu memory la wait pannum, yaaraiyum thadukadhu. Aana restart aana marandhudum, so real app neratha queue service illana database la vechukum.'], ['paid.Contains(order.Seat)', 'The worker looks at how it is now. If nobody paid, the seat goes back.', 'Ippo eppadi iruku nu worker paakum. Yaarum kaasu kattala na, seat thirumba free aagum.']],
        }),
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Important part',
    about: {
      en: 'Somebody must run the queue, and watch how long it gets. Terraform makes the queues in Amazon SQS. KEDA adds workers in Kubernetes when many messages wait, and takes them away again.',
      ta: 'Queue-a yaaravadhu run pannanum, adhu evlo neelama iruku nu paakanum. Terraform, Amazon SQS la queue create pannum. Neraya message wait panna, KEDA Kubernetes la worker-a serkum, apram kuraikum.',
    },
    samples: [
      {
        name: 'Terraform', comment: '#',
        variants: variants({
          plain: ['devops.plain.tf', ['visibility_timeout_seconds', 'A worker has 30 seconds. If no ack comes by then, others can see the message again. Make it longer than your work.', 'Worker-ku 30 second. Adhukulla ack varala na, message mathavangaluku marubadi theriyum. Un velaiya vida idha neelama vei.'], ['maxReceiveCount', 'After three tries, the message goes to the dead letter queue. This is step 8.', 'Moonu thadava try panna apram, message dead letter queue-ku pogum. Idhu thaan step 8.'], ['message_retention_seconds', 'SQS keeps a message for 14 days at most. It counts from the day the message was first sent, so look at the dead letters soon.', 'SQS oru message-a maximum 14 naal thaan vechukum. Message mudhal-la vandha naal-la irundhu idhu ennum, so dead letter-a seekirama paaru.']],
          strict: ['devops.strict.tf', ['"orders.fifo"', 'The name of a FIFO queue must end with .fifo. Each message also names its group, such as the booking, and the order is kept inside a group.', 'FIFO queue oda peru .fifo nu mudiyanum. Ovvoru message-um than group-a sollum, example-ku booking number. Andha group kulla varisai maaradhu.'], ['content_based_deduplication', 'If the same text is sent twice within five minutes, SQS keeps only one.', 'Anju nimishathukulla adhe text rendu thadava vandha, SQS onna mattum vechukum.'], ['"orders-dead.fifo"', 'The dead letter queue of a FIFO queue must be FIFO too.', 'FIFO queue-ku dead letter queue-um FIFO-va thaan irukanum.']],
          first: ['devops.first.tf', ['toset(["urgent", "normal"])', 'SQS has no setting for urgent messages. So we make two queues.', 'SQS la avasara message-ku setting illa. So rendu queue create pannurom.'], ['"orders-${each.key}"', 'This makes the names orders-urgent and orders-normal. The web server chooses one of them.', 'Idhu orders-urgent, orders-normal nu rendu peru create pannum. Edhula podanum nu web server mudivu pannum.'], ['maxReceiveCount', 'Both queues share one dead letter queue. After three tries, a message goes there.', 'Rendu queue-kum ore dead letter queue. Moonu thadava try panna apram message anga pogum.']],
          later: ['devops.later.tf', ['delay_seconds', 'Nobody sees a new message for ten minutes. The longest time here is 15 minutes.', 'Pudhu message pathu nimisham yaarukum theriyadhu. Inga maximum 15 nimisham.'], ['visibility_timeout_seconds', 'This is another clock. It starts only when a worker takes the message.', 'Idhu vera clock. Worker message-a edutha apram thaan idhu aarambikum.'], ['maxReceiveCount', 'After three tries, the message goes to the dead letter queue.', 'Moonu thadava try panna apram message dead letter queue-ku pogum.']],
        }),
      },
      {
        name: 'KEDA', comment: '#', file: 'devops.keda.yaml',
        notes: [
          note('maxReplicaCount: 10', 'Never more than ten workers. So a big rush cannot make a big bill.', 'Pathu worker-ku mela eppovum pogadhu. So periya rush vandhaalum bill perusa aagadhu.'),
          note('queueLength: "5"', 'About five messages for one worker. With 30 messages, KEDA wants six workers. This is step 5, done by a machine.', 'Oru worker-ku kitta thatta anju message. 30 message irundha KEDA-ku aaru worker venum. Step 5-a inga machine-e seiyudhu.'),
          note('provider: aws', 'KEDA reads the length of the queue with an AWS role. No key is written in this file.', 'AWS role vechu KEDA queue oda neelatha paakum. Indha file la endha key-um illa.'),
        ],
      },
    ],
  },
]
