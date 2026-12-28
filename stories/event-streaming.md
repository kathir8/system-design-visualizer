State: written
Round: 2

# Event streaming

Folder: `src/topics/event-streaming/`. Words: `content.js` and `types.js`. The Builder adds every `sim:`, `labels` and `moods`.

## The story

A tea shop stands behind the wall of a cricket ground, so Divya looks over the wall and calls each ball, while Arun adds up the runs and Banu counts the outs.
First each ball is only called once, and Arun, who also serves the tea, misses a six, so his board is wrong from then on.
Then Divya writes every ball on a long paper on the wall, and everybody reads it at an own clip: later, again, or from the very start.

Why it differs from the nearest topics: in "Message queue" a slip goes to one worker and is then gone. Here nothing is taken away. In "Publish and subscribe" a shop sends copies to each home, and a new home never gets old pages.
Here nobody sends copies: there is **one** paper, and the readers come to it. New for the learner: the order with numbers, the own place of each reader, and reading again from the start. No other topic has a cricket ground or a scorer.

## People and places

| In the shop | In the computer | Notes |
|---|---|---|
| Divya on a stool, looks over the wall | the phone at the ground, the producer | In steps 6 and 7 two friends too (three phones) |
| A ball: a small box with its number and `4`, `6`, `1`, `0` or `OUT` | an event | The **same box in both views**. Six in one colour, out in another, not red |
| The long paper on the wall | the log | Rows of six boxes (one over is six balls), new row below. The wall has room for **four rows (24 balls)** in every step, so nothing must be cut in steps 1 to 7. In step 9 the posters are gone and there is room for more rows. For the sizes see "Phone layout" |
| A clip with the first letter of the reader | the offset, a small marker with the name | It sits **on the next ball to read**. When all is read, it sits on the empty place behind the last ball |
| Arun, board "Runs" | service Runs | He is also the tea master. Away = he stands at the tea table with his back to the paper. In Computer view the service is grey, "stopped" |
| Banu, board "Outs" | service Outs | Never away in the steps |
| Chitra, board "Sixes" | service Sixes | In steps 4, 8 and 9, and only in the types where the table says so |
| Deepak | step 5: Runs with new code. Types: another copy of the same service | A helper of the shop. In step 5 he is new and does not know that a six is 6. In the types `first`, `after`, `once` he takes over (and knows it now). In steps 7 and in `key` and `turn` the helpers can have no names |
| Grandfather | service Story | Only in step 9 and `all` bad |
| Customers on a bench who look at the boards | people with the app | They only sit there. Nobody leaves in this topic, so nothing is "lost" in the sense of the shared checks |

A small tag beside each board can say "Right" or "4 too low" (both views). Never say "wrong" while a reader is only a little behind: compare the board with the balls **up to the clip**, and show "not read yet" as an own number.

List of balls, so that all the words come true: `1 4 0 6 1 OUT | 2 4 1 6 0 4 | 1 6 OUT 2 4 1 | 6 1 0 4 2 6 | 1 4 OUT 2 6 1 | 0 4 1 2 6 4`. Repeat it when more are needed.

Speed (calculated with a small script): a new ball every 2.4 s, a reader needs 0.6 s for one ball. After a break of 14 s a reader is at the end again about 5 s later. Writing takes hardly any time, except in step 6 and group 1.

## Steps

| Step | The one new idea | In the shop, what moves | In the computer | True all the time |
|---|---|---|---|---|
| 1 | Said once is gone | Divya calls. The ball is a speech bubble that flies to both readers and fades. Arun is at the tea table from 8 to 11 s (ball 4, a six at 9.6 s, passes him) and from 27 to 30 s (ball 12, a four). Loop 45 s | The phone sends two cards, the one to a stopped Runs falls down | No paper, no clips, nothing is kept. Banu's board is always right. After the six Arun's board is always too low until the loop ends (at the end 33, and 43 is right) |
| 2 | A list where new things only go to the end, and reading takes nothing away | Divya writes. The paper gets longer. Arun and Banu look at the new ball, and it stays. No clips in this step, both are quick | Phone, log, two services | The number of balls on the paper never gets smaller. Each ball goes to the end, numbers without a gap. Both boards are right (at most about 1 s late) |
| 3 | Each reader has an own place | Now the clips are there. Arun is away from 8 to 22 s, his clip stands still, about six balls come behind it, Banu's clip goes on. Then his clip jumps from ball to ball and is at the end at about 27 s. Loop 45 s | Offsets | While Arun is away his clip does not move, Banu is never more than one or two balls behind, and Divya never stops. After 27 s Arun's board is right |
| 4 | A new reader can start with the old ones | Start with 4 balls. At 14 s a customer asks "How many sixes?" (bubble). Chitra comes, clip on ball 1, reads, and is at the end at about 21 s. Loop 45 s | Service Sixes starts | Divya writes at the same speed before and after. Chitra's clip starts at 1. Arun and Banu do not wait. After 22 s "Sixes" is right |
| 5 | Read again after a mistake | Arun is at the tea table the whole time, today with many customers. Deepak stands at the board "Runs" and has the clip. Start with 8 balls, he counts 4 for each six (16, and 18 is right). At about 8 s the customer's bubble "A six is six runs!", at 10 s he wipes the board (0) and puts the clip on ball 1. At the end again at about 19 s, now with the right sum. Loop 36 s. The loop starts again with the mistake | Runs has a small tag "new code", then "corrected". Offset back to 1, replay | Arun never counts here. Banu's clip never goes back. No ball is written again. The paper does not change because of the replay. After 20 s the board is right |
| 6 | Several papers, one for each match | Loop 36 s. Part 1, 12 s: one paper, three writers in a line at its end. Writing takes 1.4 s, each match has a ball every 2.4 s. So about 8 balls are written and 7 slips are in the hands at the end of part 1. The boxes have three colours (matches), mixed. Part 2, 24 s: two empty papers are hung up too (on a phone below it). **Paper 1 stays with all its mixed old balls**, and below them only balls of match 1 come. Matches 2 and 3 go to papers 2 and 3. The slips in the hands are gone after about 7 s. At the end paper 1 has about 21 balls (four rows), the others about 12 or 13 | Three phones, one partition, then two more. The old events stay in partition 1. Key = match 1, 2, 3 | No ball ever disappears or moves. In part 1 never more than one writes, and after 5 s somebody always waits. In part 2 each **new** ball goes to the paper of its match, and the balls of a match are in order. No readers in this picture |
| 7 | Share the papers in a group | Loop 36 s. Three papers, start with 3 balls that are not read. Part 1, 16 s: Arun alone, 1.2 s for each ball (0.6 to count, 0.6 to run), so "not read yet" grows to about 10. Then two helpers come, each stays at one paper. "Not read yet" is down to 0 to 2 after 3 to 4 s. One board for each paper | One copy of Runs, then three: a consumer group. Number "Lag" | One clip for each paper, not for each person. Each paper has exactly one reader. In part 1 the number grows (look at it over some seconds), after about 20 s it stays small |
| 8 | Old ones go after a time, read or not | Room for four rows (24 balls). Start with 20 balls. At 12 s ball 25 starts a new row and row 1 is cut off, at 26.4 s row 2, at 40.8 s row 3. Arun is away from 14 to 24 s. His next ball (26) is still there. At 30 s Chitra comes. The oldest ball is 13 now, her clip goes there, and she is near the end when the loop ends. Loop 48 s | Retention deletes a whole block of old events. Sixes starts at the oldest that is left | Never more than four rows. Numbers stay (a cut paper starts with ball 7, then 13, not 1). The boards of Arun and Banu stay right after a cut, and they never miss a ball. Chitra never has a clip on a ball before 13. Give her board a small tag "from ball 13" |
| 9 | Where you meet it | Evening, lamps, many customers. In steps 1 to 8 old posters hang beside and below the paper. Now they lie in a corner, and the wall has room for eight rows, so nothing is cut (at the end 24 balls). In the Computer picture a small tag "Delete: never". Balls every 2 s, start with 2. Arun, Banu, Chitra at the end of the paper. Grandfather comes at 16 s, starts at 1 and is at the end at about 24 s. Loop 44 s | Runs, Outs, Sixes and Story, and phones with the score | Four own clips. Each ball is written once. Free room on the wall all the time. Divya and the three others do not wait for Grandfather |

Phone layout (drawing 380 wide, for a 320 px phone): one box is 44 x 26 units, six in a row are 264, and `OUT` still has letters of about 10 px. Scenes with **one** paper: full width, readers and boards below.
Scenes with **three** papers (steps 6 and 7, `key`, `turn`): the papers hang **below each other**, each with rows of six, a label "1", "2", "3" on its left, and its reader and board on its right in the free 90 units. In step 6 the writers stand on the right.
Most rows of paper 1 / 2 / 3 at the end of the loop: step 6: 4 / 3 / 3, step 7: 3 / 3 / 3, `key` good: 2 / 2 / 2, `key` bad: 4 / 1 / 1, `turn` good: 2 / 2 / 2, `turn` bad: 1 / 1 / 1. So never more than 10 rows, about 280 units high, and nothing has to disappear.
On wide screens the three papers hang side by side. Only `all` bad uses very small boxes, without numbers to read.

Steps 1 to 5 build on each other. Step 6 and 7 are about many events, step 8 is about the old ones and says why "start at ball 1" is not always possible any more. Step 9 says why nothing is cut there.
In all steps a reader reads, works and then moves the clip (type `after`), and nobody goes away in the middle of a ball.

## Types

Group 1 "Where does a new one go?", group 2 "What happens to the old ones?", group 3 "What if a reader stops in the middle?". One type of each group is always chosen in a real log.
Left out on purpose: windows (sums for each minute), because this is stream processing and not a way to keep events, and share groups of Kafka, where many consumers share one partition like in a queue.

In group 1 a helper needs 2.2 s for one ball (0.45 a second), and writing takes 0.5 s.

| Type and day | The one idea | What moves (in the computer: the same with events) | True all the time |
|---|---|---|---|
| `key` good | One match stays together | Three matches, each a ball every 3 s, three papers, three helpers | A paper has only balls of its match, in order. Never more than 2 not read on any paper |
| `key` bad | One paper can get too much | Match 1 has a ball every 1.5 s, matches 2 and 3 every 6 s. Start with 4 not read on paper 1. The number grows by about 1 in 5 s, so about 10 when the loop ends after 30 s. Then paper 1 has 24 balls (four rows), the others 5 each | Paper 1 always has more unread balls than the other two together. Helpers 2 and 3 are idle for more than half of the time, and never go to paper 1. Two thirds of all balls are on paper 1 ("most") |
| `turn` good | Even work, order not needed | Votes, a red or a blue slip, one each 1 s, to papers 1, 2, 3, 1 ... Two counters on the board: red and blue | The papers never differ by more than one slip. At most about 2 unread on each paper. The board is the sum of all three |
| `turn` bad | Order gets lost | Slips with the score so far: 10, 16, 20, 21, 25, 27 ..., one each 2 s, in turn. Helpers 1 and 3 need 0.6 s, helper 2 needs 3.4 s. All write on one board | On each paper the slips are in order. The board shows the slip that was finished last. Once in 6 s it goes back to an older score, and about 1 s later it is right again. Mark each step back in red. Show the real newest score beside it. The very first slow slip must be 16, after 20 is on the board, so that the example in the words is seen |
| `time` good | The paper stays short | Like step 8, room for four rows, but nobody is away for long, and Chitra is there from the start | Never more than four rows (24 events). Right after a cut there are 19. Before a cut all three clips are far behind it. All boards are right |
| `time` bad | Too late | Divya keeps two rows (12 balls, right after a cut 7), the rest of the wall is empty, start with 10, a ball each 2 s. Arun is away from 5 to 35 s. When he is back, balls 13 to 18 are gone (14 runs). His clip jumps to ball 19 with a short mark "6 balls missing". Loop 54 s | Never more than two rows. A cut does not wait for the clip. After he is back the board stays 14 too low until the loop ends. The words for the computer say "at best", because another setting starts at the newest event |
| `last` good | Only the newest slip of a name counts | Two batters: 1 Kumar 4, 2 Kumar 5, 3 Ravi 1, 4 Kumar 11, 5 Kumar 12, 6 Ravi 2 (end of the over), 7 Ravi 4, 8 Ravi 8. One slip each 1.5 s, balls without a run get no slip. Twice (after slip 4 and after slip 8) Divya takes out each slip that has a newer one of the same name, and holes close. Then the players have a break, a new reader comes and reads the two that are left | The newest slip of each name is always there. Order and numbers of the slips stay (5 and 8 are left). The list of the new reader is right: Kumar 12, Ravi 8 |
| `last` bad | It is wrong for slips that only add | The same times: Kumar +4, Kumar +1, Ravi +1, Kumar +6, Kumar +1, Ravi +1, Ravi +2, Ravi +4. The new reader gets Kumar 1 and Ravi 4 | The new reader is too low for both names (12 and 8 are right). Show the right number beside it |
| `all` good | A late question gets a full answer | Start with 12 balls. At about 10 s "How many fours?". Chitra (service Fours) starts at 1 and is at the end some seconds later | Nothing is ever cut. After that her number is right |
| `all` bad | It needs room and time | Start with 120 balls, drawn very small. The paper covers wall, tables and benches, customers stand. Grandfather starts at 1. After 45 s he is at about 70 of 142 | He is never nearer than 50 balls to the end. No free bench. In Computer view full disks. Nothing is cut |
| `first` good | One missing is fine here | Chitra: clip, then bell. At one six she is called away between the two. Deepak comes 1.5 s later and goes on at the clip | No six ever has two bells. One six in each loop has none (small tag "No bell", not red). All others have one |
| `first` bad | One missing is bad here | Arun: clip, then add. Away at a four | From then on the board is exactly 4 too low until the loop ends. Never too high |
| `after` good | Twice changes nothing here | In this picture an out ball has the name of the player on it (`OUT` and below it `Ravi`). Banu's list has six short names. She puts a line through the name, then moves the clip. Away in between. Deepak reads the name on the same ball and draws a second line on it | The list always has the right names. No name is missing. The name on the ball is there from the moment it is written |
| `after` bad | Twice is bad here | Arun: add, then clip. Away in between. Deepak adds the same four again | From then on exactly 4 too high. Never too low |
| `once` good | Both in one moment | Cards that hang over each other. Away with the card in his hand, the card falls to the floor. Deepak reads the old card and writes it again | No clip. Sum and ball number on the board always fit together. Board never too high, never too low |
| `once` bad | Things outside do not belong to it | Chitra: bell, then card. Away in between. Deepak rings again | The card is always right. One six in each loop has two bells (red mark "Two times") |

In group 3 somebody goes away **once** in each loop, and Deepak stays until the end. Start with 8 balls, all read (29 runs after ball 12). Then ball 12, a four, comes at 9.6 s: Arun goes away there. The six for Chitra is ball 14 at 14.4 s, and the out for Banu is ball 15 at 16.8 s. Make the moment slow enough: 1 s between the two parts of the work, so that the eye sees which one came first. Loop about 36 s.

## Try it yourself

Scene: one match, Arun and Banu, with the paper, room for four rows, Chitra not there yet.

| The learner can | What breaks | How to fix it |
|---|---|---|
| Tap Arun (Runs): he goes away, tap again: he is back | With the paper nothing, he only gets behind. Without the paper, or away too long, runs are missing | Bring him back in time |
| Switch: the paper (the log). A change starts a new match | Without the paper each ball that comes while he is away is gone for ever | Turn the paper on |
| Choice: how much stays: 1 row, 2 rows, 4 rows, everything (at most 6, 12, 24 events, everything) | 1 row and a long break: the next ball is cut off. More rows later do not bring it back | Keep more, then "New match" |
| Button "Count again from the start" (Replay), only with the paper | When old rows are cut off, he starts at the oldest ball that is left, so the board gets even lower | "New match" with "everything". When ball 1 is still there, this button also repairs the board |
| Button "How many sixes?" (Start the service Sixes), only with the paper | After a cut she misses the old sixes | The same |
| Slider: how quick the balls come. Highest: more than 1.7 a second | Arun and Banu get behind for ever | Slower balls. No message may ask for more helpers, because there is no such button here |
| Button "New match" | | Starts again, all boards 0 |

Live messages that are needed: all good; Arun is away and the paper waits for him; Arun is away and there is no paper; he catches up now; balls are missing (no paper); balls are missing (cut off); counted again and now it is right; counted again, but the first balls are gone;
the balls come too quickly. "Runs are missing" must stay until a new match or a full replay. The kinds used here are the types `after`, `time` and `all`.

## Ideas for the code (the Builder decides)

- Backend ("Mainly used here"): a small log without packages. `POST /balls` adds one line with a number to the end, `GET /balls?from=12` gives everything from there on, and a reader that saves its offset. For the types: `key` a hash of the match number, `turn` a counter, `time` deletes old ones, `last` keeps the newest of each key,
  `first`, `after`, `once` differ only in the order of the lines "work" and "save the offset", and `once` writes both in one file in one step.
- Frontend ("Small part"): `EventSource` fits very well. The server sends the number as `id:`, and when the line breaks, the browser asks again with the header `Last-Event-ID`. This is the offset of the browser.
- DevOps ("Important part"): Apache Kafka (create a topic with partitions, `retention.ms`, `cleanup.policy`, reset the offsets of a group) and Redis Streams (`XADD`, `XREADGROUP`, `XACK`, `MAXLEN`). "Which type?" fits for Kafka.

## Facts

Read on the official page itself, except where it says otherwise.

| Fact | Page |
|---|---|
| Event streaming means: collect events, store them for later, work on them now or later. An event says that something happened. It has a key, a value and a time. Producers never wait for consumers. | https://kafka.apache.org/41/getting-started/introduction/ |
| Events are not deleted when they are read. You set how long they stay. Topics are cut into partitions. Events with the same key go to the same partition, and are read in the order in which they were written. | same page |
| The position of a consumer is one number for each partition, the offset of the **next** message to read. A consumer can go back and read again, for example after a mistake in its code. | https://kafka.apache.org/41/design/design/ (Consumer Position) |
| Each partition is read by exactly one consumer of a consumer group at a time. | same page |
| At most once: save the position, then work. At least once: work, then save. Exactly once: the position is stored in the same place as the result, or in one transaction. Things in other systems need the help of that system. Kafka gives at least once by default. | same page (Message Delivery Semantics) |
| Compaction keeps at least the last value of each key. The order and the offsets do not change. It runs in the background from time to time, so the newest part can still have several of one key. | same page (Log Compaction), read also in the repository apache/kafka, `docs/design/design.md` |
| `cleanup.policy` is `delete` by default, `compact` is the other one. `retention.ms` is 7 days by default, `-1` means no limit. `retention.bytes` is a limit by size, with none by default. Old events go in whole segments (so a whole row in the picture). | https://kafka.apache.org/41/configuration/topic-configs/ |
| When the saved offset does not exist any more, `auto.offset.reset` decides: the oldest that is left, the newest, or an error. The default is `latest`. The words say "at best" the oldest. | https://kafka.apache.org/41/configuration/consumer-configs/ |
| The number of partitions cannot be made smaller. The offsets of a group can be set back with `--reset-offsets` while its consumers are stopped. | https://kafka.apache.org/41/operations/basic-kafka-operations/ |
| Azure Event Hubs: offset, consumer groups, replay, retention by time, compaction. Without a partition key the events are spread in turn. More partitions later change which key goes where. | https://learn.microsoft.com/en-us/azure/event-hubs/event-hubs-features |
| Amazon Kinesis Data Streams: shards, partition key, sequence number, retention. | https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html |
| Partitions can be added later. The old events stay where they are. In real life the new number of partitions can also change where a key goes, so people plan this early. | https://kafka.apache.org/41/operations/basic-kafka-operations/ (Modifying topics) |
| Redis Streams: "acts like an append-only log", with consumer groups. | https://redis.io/docs/latest/develop/data-types/streams/ |
| Apache Pulsar: it can keep messages also after they are acknowledged (retention), and a Reader can start at a place of its choice. Without this setting it deletes a message when all subscriptions have acknowledged it. | Official documentation in its repository apache/pulsar-site, `docs/cookbooks-retention-expiry.md` and `docs/concepts-clients.md` (the website is blocked here) |

Simpler than in real life, on purpose:
- In the picture each match has its own paper. In a real log one partition often holds many keys, and the same key always goes to the same one. The Computer words say only "here".
- "In turn" for events without a key: Kafka itself fills one partition with a small batch and then takes another one. The result is also even. The technical name is "No key (spread evenly)".
- One row on the wall is cut when a new one starts. Real tools delete by time or size, some time after the limit is reached.
- `all`: some tools have a longest time, for example Kinesis with 365 days.

For the checks: in `viewWords` use whole words. "ball", "match", "runs", "outs" and "sixes" are used in both views (Runs, Outs and Sixes with a big letter are the services). "phone" is only in Computer view (no Shop text uses it). "row" is only in Shop view. "Paper", "clip", "board", "card", "slip" and "wall" are only in Shop view.

## Problems of the Story checker, round 1

**Story and picture**
1. **`content.js` step 5, "Two steps that contradict each other":** "He added only 4 runs for each six." In steps 3 and 4 the same Arun has the right board, and those balls include sixes. Nothing says why he now counts a six as 4. It also feels unnatural for a scorer.
2. **`content.js` step 6 and plan, "the picture must match its words" and "contradict each other":** "Then each match gets its own paper." / "So the log is cut into three parts." The plan shows three empty papers in part 2, so the first paper and its balls disappear. Step 2 promised "Nothing is rubbed out" and "it still stays there". An empty new log is also not a log "cut into three parts". Say or show where the old balls went.
3. **`content.js` step 8, "contradict each other":** "The wall has room for three rows." With the plan's numbers, step 4 reaches 22 balls and step 5 reaches 23. That is four rows on the same wall, with nothing cut.
4. **`content.js` step 9, the same rule:** "The paper is long enough for the whole match today." Step 8 said that the wall is the limit, not the paper. Step 9 has 24 balls, which is four rows. Nothing says why the wall has room now.
5. **`content.js` step 8, "Can every sentence be seen in the picture?":** "A new reader cannot start at ball 1 any more, only at the oldest ball on the wall." / "A new consumer starts at the oldest event that is left." The plan has no new reader in this step. For the first 12 s, ball 1 is still on the wall, so the sentence is false then.
6. **`types.js` `key` bad, "the picture must match its words":** "So nearly all balls go to paper 1." / "So nearly all events go to partition 1." The plan sends two thirds there, not nearly all. Write "most", or change the numbers. The Tanglish "mukkalvaasi" already fits.
7. **`types.js` `time` good and bad (Computer), "match its words all the time":** "The log keeps 18 events. When there are more, the oldest ones are deleted." / "The log keeps only 12 events". The plan deletes a whole row of six, so right after a cut only 13 or 7 events are left. Write "at most", and say that a whole block goes.
8. **`types.js` `after` good and plan, "Can every sentence be seen" and the lesson "say who told them":** "When somebody is out, she puts a line through the name". A ball box shows only its number and `OUT`, with no name. Nothing shows how Banu, Outs or Deepak know which player is out.
9. **`types.js` `last` good and bad, plan list, facts:** Kumar, Ravi and Vijay score in turns (Kumar, Ravi, Vijay, Kumar, Ravi, Kumar, Vijay ...) with nobody out. In cricket only two batters are in at a time, so this list is impossible in one match. Cricket fans will see it at once. Use two names, put outs in between, or say that there are two matches.
10. **Plan for steps 6 and 7 and group 1, Design (320 px, readable):** the plan says only "Rows of six boxes ... This fits a tall phone picture too", which is for one paper. Three papers side by side on the 380-wide phone drawing leave about 20 units for each box. That is about 15 px on a 320 px phone, too small for a number and `OUT`. `key` bad also needs about 31 balls on paper 1. The plan must give a phone layout, such as papers below each other at full width, and the most rows for each paper.

**Facts**

11. **`content.js` step 8 (Computer):** "A new consumer starts at the oldest event that is left." This is not true by default. In Kafka, `auto.offset.reset` is `latest`, so a new group starts at the newest end. Write "can start at the oldest ... at best".
12. **`types.js` `time` bad (Computer):** "It can only start at the oldest event that is left." This is false for the same reason. It can also jump to the newest event, which is Kafka's default, and then it misses even more. The oldest is the best case, not the only one.
13. **`content.js` quiz 1, reason:** "Old events go only when their time is over, or when there is no more room." The type `last` on the same page deletes events because a newer one has the same key. "Only" is wrong.
14. **`content.js` recap, "Tools people use", Redpanda, could not be checked:** docs.redpanda.com is blocked here (403), and its GitHub README does not say what the tool does. The plan's fact table has no source for Pulsar, Redpanda or Redis Streams, so the Writer must add them. Redis Streams is confirmed ("acts like an append-only log"). For Apache Pulsar I could only read its official GitHub sources. They support the name, but by default Pulsar deletes a message once all subscriptions have acknowledged it.

**English**

15. **`content.js` step 3, heading:** "Everyone has an own place" is not correct English. Write "Everyone has their own place".
16. **`types.js` `key` cost (Shop), "say the same in both languages" and "match the picture":** "its paper gets too full". The paper is not full. The helper cannot keep up. The Tanglish says "too much work on that paper", which is something else.

**Tanglish**

17. **`content.js` step 8, both views:** "neratha thirumbi vandhutanga" / "neratha thirumbi vandhuduchu". "neratha" is the object form ("neratha nyabagam vechuka"), not "in time". Write "correct time-ku", as other topics do.
18. **`content.js` step 8 (Shop) and `types.js` `time` bad (Shop):** "suvathula irukura pazhaya ball la irundhu thaan". This says "from an old ball on the wall", but the English says "the oldest". The Computer text has it right: "irukuradhulaye pazhaya".
19. **`types.js` `after` good (Shop) and `last` when (Shop), lesson "per means people":** "andha per mela oru kodu pottu", "adhe per mela marubadi kodu podranga", "andha per pathi muzhusa sollum". This sounds like a line drawn on those people. Write "peru".
20. **`types.js`, spelling:** "nadula" in the intro, but "naduvula" everywhere else. "vela" in `key` cost (Shop) and `turn` gain (Shop), but "velai" everywhere else in this topic.

**Views**

21. **Plan, "For the checks", against `types.js` `last` real (Shop):** the plan says "'phone' is only in Computer view", but the Shop text has "The phone list on the fridge" / "phone number list". `npm run check` would refuse this. Change the example or the plan's word list.

**The Writer's questions**
- **8 types:** this breaks no rule, and other topics also have 8 or 9. `key` good repeats steps 6 and 7, but the rule asks for every common type, also those in the story. Its bad day (hot partition) and all of `turn` are new.
- **Step 6 in one loop:** possible. The times are right (about 7 slips waiting, gone after about 7 s), but problem 2 must be solved.
- **Grid at 320 px:** fine for one paper, not planned for three (problem 10).
- **Tool names:** see problem 14.
