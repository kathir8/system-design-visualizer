State: written
Round: 3

# Unique IDs

Folder: `src/topics/unique-ids/`. Words: `content.js` and `types.js`. The Builder adds every `sim:`, `labels` and `moods`. The first view is called **Village**, and its heading is "In the village".

## The story

The children of a village plant trees in three groups, and Velu gives water to the tree that his note names.
First the tags have names, and with two Ashas the wrong tree gets the water and the other dries up. Then Tara counts at one table, and everybody waits for her. Then each group counts alone, and there are three trees with a 2.
So they find one good way after the other: a bundle of numbers, a long number by luck, and at last a tag with time, group and count, which nobody has to ask for.

Why it differs from the nearest topics: in "Sharding" and "What is a database" a number is already there, and the question is where the thing lies or how to find it. Here the question is only **where a new number comes from**, and how no number comes twice.
"Sharding" gives numbers one after another from one place, without a problem. Nothing here says that this is wrong: the type `counter` calls it a good start. In "Consistent hashing" luck gives a place on a ring, here luck makes the number.
"Index" shows a list in order, here only one thing is new: a number by luck falls into a full page (`random` bad). "Logical clocks" comes later. Here only one clock goes back, and no word says that times of two clocks cannot be compared exactly.

## People and things

| In the village | In the computer | Notes |
|---|---|---|
| A tree at one of six places of a group. It comes as a small plant from the group and grows in 0.8 s | a booking: a small ticket card, the same size | never put a word into the picture for it, the tag is enough |
| The tag under the tree, with a name or a number. A dashed tag with "?" as long as it has no number | the ID under the booking, or "?" | |
| A group: one child with a spade, who stays below, and the name "Group A" | a server, with a lamp that blinks when it saves, and the name "Server A" | |
| The slot right of the group: nothing, or a notebook with the last own number, a bundle with "5–8", a box with cards, or a watch with "10:04" | a counter, a block, a die, a clock, with the same text | only in the scenes where the table says it |
| The runner: a second child of the group, waits beside the first one, runs up the lane to the table, and back with the tag on the chest | a request: a dot that goes to the database, and comes back with the ID | |
| The second child stays at home in the scenes where nobody asks: steps 4, 6, 7, 8, 9, `steps`, `random` good and `snowflake` | In step 4, step 6, `steps` and `snowflake`: the **own database** of this server, a small cylinder in the same shape as the big one of steps 2 and 3, in the place where the second child stands. It blinks when the server saves a booking. In step 8 it must not be drawn, because there both doubles come from one server, and not in "Try it yourself". In the other scenes of this list the place is empty | always the same place, see Sizes. The slot beside it stays free for the counter, the die or the clock |
| Tara at her long table. When she is away, the chair is empty | the database that counts. When it stops, it is grey with a red cross | steps 2, 3, 5 and the types `counter`, `blocks`, `random` bad, `timerandom` |
| The board beside her | a panel with the same content | the scene decides what stands there, see the tables |
| Velu with a water can. He waits left of the table, walks along the row in front of it, down the lane of a group, gives water, and comes back | a request with the sign ₹ that goes to one booking and marks it as paid | only steps 1, 2 and 4 |
| A thirsty tree: pale leaves and a blue drop beside it | a booking with an open circle: money came, not marked yet | |
| A tree that got water: a small puddle, bright leaves | a green tick | |
| A dried tree: brown, no leaves | a grey card with a cross: cancelled | it is not a person who leaves, so do **not** count it as `lost`. Count it as `dry` |
| Two trees with the same number: both tags red. The live number "Same number" | "Same ID" | a red tag stays red until the loop ends |

Velu always waters exactly the number or name of his note. When several trees have it, he takes the first one that he sees: Group A before B before C.

## Times, the same in every scene

New plant 0.8 s. Runner one way 2.0 s (the time counts, not the distance). Tara 0.8 s for each runner, one after the other, in the order in which they come. The number goes on the tree when the runner passes it on the way back. Counted from the table this is after 0.3 s (top row), 0.9 s (middle row) and 1.5 s (bottom row).
A runner carries one number for the oldest tree of the group without one. A group plants also while its runner is away. Places are filled from top to bottom, left before right.
Where nobody is asked, the plant comes with its tag already on it. Velu: note 0.8 s, way at 130 units a second (phone), 230 (wide), water 1.2 s.
With bundles a runner leaves when the bundle is empty **and** the field still has a free place, and at the very start one after the other at 0.2, 1.1 and 2.0.
All orders are fixed, no chance. Every loop ends with a fade to the start. The times below are the moment when the plant starts. All were calculated with a script. Moving every plant by up to 0.2 s in both directions, 200 times, changed no number in the scenes with Tara. In the scenes with a watch every plant is at least 0.4 s away from a new minute, only in step 9 it is 0.2 s. There a small shift changes only the text of a tag, never whether a number comes twice.

## Steps

| Step | The one new idea | What moves in the village | In the computer | True all the time |
|---|---|---|---|---|
| 1 | A name is not enough | Loop 26 s. Nine trees stand there: A: Latha, Asha, Babu. B: Kumar, Vani, Rani. C: Gopi, Asha, Meenu. Thirsty: Vani, Gopi and the Asha of Group C. Board "Water: Vani" at 1, Velu there at 3.4. "Water: Asha" at 7, he goes to Group A (8.4), which was not thirsty. At 13 the Asha of Group C dries. "Water: Gopi" at 15, there at 18.4 | "Paid: Vani". Rows with names. The dry one is cancelled | The Asha of Group C never gets water. Exactly two tags have the same name. No runner, no Tara, no numbers |
| 2 | One place counts: an ID | Loop 33 s. Plants A 0.5 and 6.5, B 2.5 and 8.5, C 4.5 and 10.5. They get 1 to 6, the last at 14.5. Board "Next number" and the number. From 16.5 on 5 and 3 are thirsty. At 17.5 the board shows "Water: 5", Velu is there at 19.9. 23.5 "Water: 3", there at 26.9 | "Next ID", then "Paid: 5" | No number twice. Never more than two trees without a number. Velu starts only when all runners are at home (16.2). No tree dries |
| 3 | Everybody waits for one | Loop 36 s. A 0.5, B 1, C 1.5, then each every 2.5 s, six trees each. Tara is away from 11 to 21. The three runners stand at the table from about 15 s until she is back | The database stops from 11 to 21 | From 1.5 s on there is always a tree without a number. Up to 12 of 18. While she is away no new number is given: the last one comes down at 11.0. Then they get 7 to 15, and the 15 is on its tree at 34.5. No number twice |
| 4 | Counting alone gives doubles | Loop 22 s. Notebooks in the slots. A 0.5, 3, 5.5. B 1.3, 3.8, 6.3. C 2.1, 4.6, 7.1: each 1, 2, 3. From 9 on the 2 of C is thirsty. 10 "Water: 2", Velu is at the 2 of A at 11.4. At 16 the 2 of C dries | The same with counters | Nobody runs, no tree waits for a number. From 1.3 s on there is a double, from 7.9 s on all nine tags are red. Tara is not there. In the computer each server has its own small database, drawn as said above, and a double is never twice in the same one |
| 5 | A bundle | Loop 30 s. Runners fetch 1–4, 5–8, 9–12, back at 5.0, 5.9, 6.8. Plants A 6, 8.6, 11.2, 13.8. B 6.6, 9.2, 11.8, 14.4. C 7.2, 9.8, 12.4, 15. Tara is away from 6.5 to 14. Then the runners fetch 13–16, 17–20, 21–24. Two more trees each: A 20.5, 23.1. B 21.3, 23.9. C 22.1, 24.7 | Blocks | No tree ever waits for a number. No double. Two trips for six trees. While Tara is away trees get numbers |
| 6 | A long number by luck | Loop 33 s. No Tara. Box with cards in the slots. Part 1, board "Drawn: 1 card": A 0.5 gets 7, B 1.5 gets 3, C 2.5 gets 0, A 4 gets 5, B 5 gets 8, C 6.5 gets 7 (red), A 8 gets 3 (red). At 12 all trees fade in their places (0.5 s). Part 2, board "Drawn: 8 cards", the newest number big on eight cards: a tree every 1.3 s from 13.5 on, A, B, C in turn, 12 trees. Tags on two lines, four digits each | "Random: 1 digit" and "Random: 8 digits" | Part 1: the first double at 6.5. Both doubles are between two different groups, because the words say "two servers". Part 2: no double. Draw the long ones with a fixed start value of the generator, really from 100 million numbers |
| 7 | Time, group and count | Loop 28 s. One minute is 4 s, all three watches show the same, from 10:01 on. A 1, 2.6, 5, 13, 17. B 3.2, 9, 10.5, 18.5, 21. C 6.5, 11, 14.5, 22.5. The tag: "10:01" and below "A 2". Board: the newest tag in three boxes with the words "Time", "Group", "Count". Under them "Oldest: 10:01 A 1" and "Newest: 10:06 C 1" | "Time", "Server", "Count" | No double, nobody runs, no tree waits. The newest tag is always the biggest, because in each minute the groups plant in the order of their letters. The count starts at 1 in each minute |
| 8 | The clock goes back | Loop 38 s. One minute is 3 s. The watch of B is 2 minutes fast. Part 1: A 2, 8. C 5, 11. B 1 (10:03 B 1), 4.2 (10:04 B 1), 7.2 (10:05 B 1). At 8.2 it goes back from 10:05 to 10:03, with an arrow. B 10.2 (10:04 B 1, red), 13.2 (10:05 B 1, red). At 18 all trees fade in their places (0.5 s). Part 2 from 19 on is the same, but with the rule. The board shows "Last: 10:05 B 1" and "Watch: 10:04". The tree of 29.2 has "?" and waits until the watch shows 10:05 at 31.0, and gets "10:05 B 2". The tree of 32.2 gets "10:05 B 3" | "Clock: 10:04" | Part 1: two doubles, only in Group B. Part 2: no double, only one tree ever waits, and A and C never wait |
| 9 | Where you meet it | Loop 43 s. A plants at 0.2, B at 0.5, C at 0.8, then each every 1.0 s. After the sixth tree the group stops for a moment: the sixth stands for 0.6 s, then all six fade **in their places** in 0.4 s (nothing slides), and 0.2 s later the next plant starts. So one field takes 7.0 s, and each group fills six fields. One minute is 3 s, so the counts are 1 to 3. Here the watches start at **12:00**, because the words speak of midnight, and end at 12:14. The live number "Trees" goes over 100 at about 39 s and ends at 108 | The number "Bookings". The midnight and the train are only in the words | No double among all of them. Nobody runs, no "?" |

The steps fit together: 1 why, 2 what, 3 one place is too few, 4 many places are wrong, 5 share out before, 6 no sharing at all, 7 order comes back, 8 what the time needs, 9 all together.
Step 5 does not contradict step 3: there every single tree needs a trip, here one trip is for four.

## Types

Two groups: "Who gives out the numbers?" and "How does it work without asking?".
Left out on purpose: UUID versions 3 and 5 and other IDs made from the thing itself, because they do not give a **new** number but know the same thing again (one sentence in the introduction says so). UUID versions 1, 2, 6 and 8: old, or for special cases, and RFC 9562 says to use 7 instead of 1 and 6. MongoDB's ObjectId is a mix of `timerandom` and `snowflake` and stands under the tools. Short IDs for links belong to "URL shortener".

| Type and day | The one idea | What moves (both views) | True all the time |
|---|---|---|---|
| `counter` good | Few trees, one place | Loop 32 s. One tree every 3 s from 0.5 on, A, B, C in turn, nine trees, numbers 1 to 9. Board "Next number" | The numbers go up in the order of planting. Never more than two without a number. No double |
| `counter` bad | No number without Tara | Loop 30 s. A 0.5, B 2, C 3.5, then each every 4.5 s. Tara is gone from 10 on until the end. Four trees have a number | After 10 no number is given. The number of waiting trees only grows, up to 14. The runners stand at the table |
| `steps` good | Share out the numbers once | Loop 24 s. A 0.5, 4.5, 8.5, 12.5, 16.5. B 1 s later, C 2 s later. A 1 4 7 10 13, B 2 5 8 11 14, C 3 6 9 12 15. Board, three lines: "Group A: 1, 4, 7 …" | Nobody runs, no Tara, no double |
| `steps` bad | The rule is old | Loop 26 s. A every 3 s from 0.5: 1 3 5 7 9 11. B every 3 s from 1.5: 2 4 6 8 10 12. The place of C is empty until 10. C 11, 14, 17: 3, 6, 9, all red, each at once. Board: "Group A: 1, 3, 5 …", "Group B: 2, 4, 6 …", and from 10 on "Group C: 3, 6, 9 …" | A and B never change their rule. Each number of C is a double. In the computer the own database of each server is there, and that of C comes with it at 10. Never a double inside one of them |
| `blocks` good | One trip is enough | Loop 25.5 s. Bundles with **six**: 1–6, 7–12, 13–18. A 6, B 6.8, C 7.6, then every 3.3 s, six trees each. Tara is away from 7 on | After 6.8 no runner moves. No "?" and no double |
| `blocks` bad | A lost bundle leaves holes | Loop 26.5 s. Bundles with four. A 6, 11.5, 17, 22.5. C 7.2, 12.7, 18.2, 23.7. B 6.6 gets 5. At 10 the bundle of B fades in its slot, and a red cross stands there until the new one comes. Nothing moves. The runner fetches 13–16 (back at 14.9). B 16.5, 20, 23: 13, 14, 15. Board: 16 small boxes, 1 to 16, filled when a tree has the number. 6, 7 and 8 get a red dashed edge at 10 | 6, 7 and 8 never get a tree. No double. Tara is there |
| `random` good | Anybody can begin | Loop 28 s. Eight digits. A 1 and every 3.5 s, B 2.2 and every 3.5 s, six trees each. The place of C is empty until 9, then C 10.5 and every 3.5 s, five trees. Board as in step 6, part 2 | No double, nobody runs. C begins without any contact to somebody |
| `random` bad | A number by luck falls into a full page | Loop 32 s. A 0.5, B 2.5, C 4.5, then each every 6 s, 12 trees. The runner brings a slip up (no text on it), Tara writes 0.8 s. The board is her book: pages side by side with four lines, only the first four digits. The numbers in the order of planting: 4320 8809 1323 6077 6553 3706 7754 4430 6676 5059 2818 8567. When the right page is full, she first cuts it (2.5 s, scissors): two lines stay, two go to a new page. Cuts end at 13.8, 21.9 and 25.2 | Every page is in order, and the pages too. Three cuts, four pages in the end. While she cuts nobody else is served |
| `timerandom` good | A new number belongs at the end | Loop 32 s. The same times. One minute is 4 s. The second part in the order of planting: 72 18 35 90 27 51 83 46 29 64 70 12, so "10:01 72", "10:01 18", "10:02 35" and so on. Three pages with a line such as "10:05 64" | Never a cut. Only the last page gets a new line. Two trees share each minute, so inside that page a new line can also stand above the line before it. No runner waits longer than 0.8 s |
| `timerandom` bad | In the same minute luck decides | Loop 18 s. All watches show 10:01 all the time. A 0.5 "10:01 81", B 1.5 "10:01 46", C 2.5 "10:01 13". Slots: "1st", "2nd", "3rd". The runners bring slips, and Tara writes until about 6.1. The page: 13, 46, 81. At 8.6 a ribbon flies from the first line of the page along the row and down the lane of C to its tree (1.5 s) | The first in the book is the last that was planted. The ribbon is never at tree A |
| `snowflake` good | Many in one minute, each with its count | Loop 26 s. One minute is 4 s. A 0.5, 1.7, 2.9, 9, 10.2, 17. B 2.2, 11, 18.2. C 5, 13, 21. Board as in step 7 | No double. Nobody runs |
| `snowflake` bad | The same letter twice | Loop 24 s. The third group also has the name "Group B" ("Server B") and is painted new at 0. Second place: 1, 6, 13. Third place: 2.5, 9.5, 14. A 3, 10, 18. Doubles "10:01 B 1" from 2.5 on and "10:04 B 1" from 14 on | Doubles only between the two groups with a B. All watches are right. In the computer both servers with a B have an own database, and never a double inside one of them |

In all book scenes the tree has its tag from the start. Only the slip needs the way to Tara. In `random` bad the runner of a group brings the next slip when he is back.

## Try it yourself

Scene: three groups, six places each, no Velu. When all six trees of a group have a number, and the last one stands for 0.6 s, they fade in their places in 0.4 s, as in step 9. The next plant starts 0.2 s later. No runner of this group is out then, because no tree needs a number. The other groups see no change. When a field is full of trees without a number, the group stops until one gets its number.

| The learner can | What breaks | How to fix it |
|---|---|---|
| Choose the way: "Ask Tara" / "Each counts alone" / "By luck" / "Time, group, count" (Computer: "One counter", "Own counters", "Random", "Snowflake"). A new choice starts with empty fields, and all old numbers are forgotten | "Each counts alone": doubles at once | any of the other three |
| How fast the groups plant: one tree for each group every 6, 4, 2 or 1 s (Computer: "Bookings") | With "Ask Tara" a trip takes 4.8 s. So with 4, 2 and 1 s trees wait without a number, and more and more | plant slower, or choose another way |
| Tap Tara (the database): she goes to eat, tap again and she is back. Only with "Ask Tara" | Nobody gets a number | tap again, or choose another way |
| Only with "By luck": draw 1, 2 or 8 cards | 1: doubles very soon, the 11th tree must be one. 2: usually some doubles in the first minute when they plant every second | 8 |
| Only with "Time, group, count": the button "Set watch B back" (Computer: "Set clock B back", it goes back 3 minutes, one minute is 3 s), and the switch "Rule: wait" | Without the rule the same tag comes again when B planted in those minutes. With the rule B waits up to 9 s, and A and C do not | switch the rule on |

A double is counted against **all** numbers since the last choice, also from fields that are gone. Then only the new tag is red, and the message must say "this number was already used".
Live messages that are needed: all good without asking; all good with Tara, because few trees come; trees wait, too many trips; Tara is away; each counts alone, doubles; one card, doubles; two cards, a double came; long numbers, no double;
the watch went back and no double came yet; the same time came again, a double; the rule holds, Group B waits a moment. No message about bundles, steps or the book, because they are not in this scene.

## Sizes

Checked with a script: no two things overlap, nothing leaves the picture, and nothing lies under Pause and Restart (phone x 282 to 380, y 0 to 121). The widths were measured in Chrome in the site's font, weight 600, size 14.

| Thing | Phone 380 x 460 | Wide 860 x 480 |
|---|---|---|
| Tara | x 8 to 44, y 14 to 74. Name y 78 to 94 (x 2 to 60, "Database" is 57 wide) | x 40 to 84, y 8 to 80. Name y 84 to 102 |
| Board | x 62 to 278, y 6 to 100 | x 130 to 730, y 8 to 100 |
| Table | x 6 to 278, y 104 to 120 | x 24 to 730, y 106 to 118 |
| Row in front of the table | y 126 to 158, middle at 142 | y 122 to 160, middle at 141 |
| Velu waits | x 14 to 34, y 127 to 157 | x 48 to 72, y 124 to 158 |
| Middle of the lanes A, B, C, 26 wide. A runner (18 wide) stops in the row in the middle of the own lane | x 63, 190, 317 | x 145, 430, 715 |
| Six places in each group: two beside the lane, three rows, 75 apart | 45 wide (left ends 15 before the middle, right starts 15 after it), first row y 162 | 105 wide (20 beside the middle), first row y 166 |
| In a place | tree y +2 to +36, tag y +38 to +72 (one line, or two lines of 16) | the same |
| Group | y 392 to 436: child with the spade at the left (30 wide), home of the runner in the lane, slot at the right (45 wide) | y 396 to 440 |
| Own database (Computer view, the scenes named above), in the place of the runner. The runner is never there in these scenes, and Velu goes down only to y 350 | 26 wide in the middle of the lane, y 394 to 434 | 30 wide in the middle of the lane, y 398 to 438 |
| Name of the group ("Group A" 50, "Server A" 53) | y 440 to 456, in the middle | y 446 to 464 |

Words in a tag: "Kumar" 41, "Meenu" 42, "Asha" 30, "10:05" 33, "A 3" 20, four digits about 28. In a slot: "13–16" 31, "10:05" 33.
On the phone board: one page of the book is 52 wide, 3 between them, so four pages are 217, with a heading line of 16 and four lines of 17. For `timerandom` three pages of 70 ("10:05 64" is about 52). Eight cards of 24 with 2 between them are 206.
The three boxes of step 7 are 70 wide each, y 8 to 56, under them two lines side by side, 108 each: "Oldest: 10:01 A 1" is 99 and "Newest: 10:06 C 1" 106. The rules of `steps`: three lines, "Server A: 1, 4, 7 …" is 105. The 16 boxes of `blocks` bad: two rows of eight, 25 wide, every 27.

Paths, all straight. All were checked with a script in both sizes, every 2 units, with the real size of each thing (a bundle on its way is 24 x 18): nothing goes over a name, a tag or tree of another place, a person, a slot or the corner, and nothing is cut at an edge.
- A new plant appears small in the bottom row of its own side, and goes straight up to its place while it grows. A tag that is already there goes with it. The places below are still empty, so it crosses nothing. A plant of the bottom row only grows.
- Nothing slides or falls out of the picture. Fields, a lost bundle and old trees only fade where they are.
- A runner uses only the own lane. Each group has only one runner. At the height of the tree the tag goes sideways to it, and the runner goes on.
- A number or a bundle from Tara comes down over the table to the row, and along the row to the runner. On the phone it comes down at x 63 for A, 190 for B, and 262 for C, so that it stays out of the corner. In the wide picture it comes straight down to each runner. A bundle on the way is a small stack without a text. It is small (18 x 16) until it is on the tree. Tara serves one at a time, so two of them never meet.
- Velu uses the row and the lanes only when no runner is out.
- The ribbon of `timerandom` bad (16 wide) goes from the board down to the row at x 262, along the row to x 317, down that lane to the top row, and to the left onto the tree. In the wide picture it starts at x 715 and goes straight down. All runners are at home then (since about 8.1).

## Ideas for the code (the Builder decides)

- Backend ("Mainly used here"): a small Snowflake maker without packages (time, server number, count, and the refusal when the clock goes back), and `crypto.randomUUID()` in Node.js. In C# `Guid.CreateVersion7()` (needs .NET 9 or newer) and `Guid.NewGuid()`. In JavaScript the number needs `BigInt`, and it is sent as text.
- Frontend ("Small part"): make a UUID in the browser with `crypto.randomUUID()` before saving, so that a second try sends the same ID. It works only on HTTPS pages (and localhost). Snowflake IDs stay text.
- DevOps ("Important part"): PostgreSQL (`identity`, `create sequence ... increment by ... cache ...`, `uuidv7()` from version 18 on) and Kubernetes (a StatefulSet gives each pod its own number, which can be the server number), or MySQL (`auto_increment_increment` and `auto_increment_offset`). "Which type?" fits well.

## Facts

| Fact | Page |
|---|---|
| UUID version 4 has 122 random bits. Version 7 has 48 bits of time in milliseconds in front, then 74 bits that are random, or partly a counter. Version 7 should be used instead of 1 and 6. A UUID has 128 bits. | https://www.rfc-editor.org/rfc/rfc9562.html, 5.4, 5.7, 5.6 |
| New random values are not near each other in the index and need inserts at random places. With time in front they are near each other. | same page, 2.1 and 6.11 |
| One must not assume that a UUID is hard to guess, and it must not be used as a permission. | same page, 8 |
| With 122 random bits the chance of any double reaches one half only after about 2.7 x 10^18 of them. That is a thousand million each second for 86 years (calculated). | calculated from RFC 9562 |
| ULID: 48 bits of time, 80 random bits. In the same millisecond the order is not sure without its special mode. | https://github.com/ulid/spec |
| Snowflake: 41 bits of time in milliseconds, 10 bits for the machine, 12 bits for the count, together under 64 bits. Nearly in the order of time, not exactly. When the clock runs backwards, it refuses to make IDs until the time is after the last one. In the program the same millisecond goes on counting. | https://github.com/twitter-archive/snowflake/tree/snowflake-2010 (README and `IdWorker.scala`) |
| Discord uses Snowflake IDs, also for each message, and sends them as text, because some languages cannot hold them. | https://discord.com/developers/docs/reference and https://discord.com/developers/docs/resources/message (read in the repository discord/discord-api-docs) |
| A PostgreSQL sequence can give each session a block (`CACHE`). Numbers that are not used are lost, and the numbers are then not in the order of time. A sequence can have holes also without this. | https://www.postgresql.org/docs/current/sql-createsequence.html and https://www.postgresql.org/docs/current/functions-sequence.html |
| PostgreSQL has `uuidv4()` and `uuidv7()`. | https://www.postgresql.org/docs/current/functions-uuid.html |
| A page split makes room by moving a part of the lines of a full page to a new page. | https://www.postgresql.org/docs/current/btree.html |
| Random GUIDs cause random work and page splits, and IDs in order fill the pages well. | https://learn.microsoft.com/en-us/sql/t-sql/functions/newsequentialid-transact-sql |
| MySQL can jump: `auto_increment_increment` and `auto_increment_offset`. | https://dev.mysql.com/doc/refman/8.4/en/replication-options-source.html (blocked here, the same was read in the source, `sql/sys_vars.cc` of mysql/mysql-server) |
| Hi/Lo is a pattern with a sequence, also in Entity Framework Core. | https://learn.microsoft.com/en-us/dotnet/api/microsoft.entityframeworkcore.sqlserverpropertybuilderextensions.usehilo |
| ObjectId: 4 bytes of time in seconds, 5 random bytes for each process, 3 bytes that count. | https://www.mongodb.com/docs/manual/reference/bson-types/ |
| `crypto.randomUUID()` makes a version 4 UUID, only in secure contexts. `Guid.CreateVersion7` exists. | https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID and https://learn.microsoft.com/en-us/dotnet/api/system.guid.createversion7 |

Things that are simpler than in real life, on purpose:
- Real clocks count in thousandths of a second, here in minutes. Step 7 says it, and `timerandom` bad says it in Computer view.
- The random numbers have only eight digits. Step 6 says that a real UUID has 32 signs.
- A real page has room for many lines, and a page split does not stop everybody. `random` bad says "in our picture".
- In `timerandom` good all slips come in the order of time. In real life two servers can be a little out of order, and then a line goes into the page before. The words say "here" and "in our picture".
- Snowflake makers can also give an error instead of waiting. The words tell what "our" servers do.
- A real database would refuse the same main key twice **in one table**. So steps 4 and 6 and the bad days of `steps` and `snowflake` are about servers with an own database each, and steps 4 and 8 and the two bad days say it. The live messages about doubles should not say that one database took both.
- In step 9 each group stops for one second after six trees. The words say "with hardly a break", and no real second or minute, because the watches run faster than real time.

For the checks: in `viewWords`, do not use "order", "number" or "count", which both views need. Good ones are tree, maram, Tara, Velu, group, tag, card, bundle, watch and village, and on the other side server, database, booking, app, request, random, ID and UUID.

## Problems of the Story checker, round 1

1. `types.js` line 169, and lines 167, 168 and 170 (`timerandom` good, both views, en and ta). Rule: "The picture must match its words all the time". Sentence: "A new tree has a new time, so it always belongs on the last page" / "Pudhu marathuku pudhu neram". This is false for half of the trees in the picture. By the plan two trees share every minute ("10:01 72" and then "10:01 18"), and 18 is written above 72. The bad day of the same type depends on this same fact, that trees of one minute have the same time.

2. `types.js` line 218 (`snowflake`, What you gain, Computer, en and ta). Rules: "Everything taught must be correct", and the lesson about "all" and "always". Sentence: "new ones come after old ones" / "pazhasuku apram thaan pudhusu varum".
   - This is not true between servers in the same moment. The plan's own fact says "Nearly in the order of time, not exactly".
   - The good day of this type shows the opposite: "10:01 B 1" is made at 2.2 s, and "10:01 A 3" only at 2.9 s, but A 3 sorts before B 1.
   - "What it costs" does not mention it. Only "Choose it when" says "nearly".

3. `types.js` line 159 (`random`, In real life, Shop). Rules: "Does the comparison stay true?" and a real-life example for each type. Sentence: "A paper number in a lucky draw box. Nobody can say which one comes next." The papers in such a box were numbered 1, 2, 3 by one person before the draw. Luck only chooses one of them and does not make the number. No number comes twice there because somebody counted, which is the type `counter`. So the example teaches the wrong reason why this type works.

4. `types.js` line 194 (`timerandom`, In real life, Shop). Rule: "Real-life examples should be things people in India know". Sentence: "On the back of each photo is the date, and then a funny word that somebody made up." Nobody knows this habit. It is invented to fit the type.

5. `content.js` lines 46 and 47 (step 4, Computer). Rule: the lesson "If the plan says that something is simpler than in real life, the sentence itself must say…". Sentence: "So there are three bookings with ID 1, three with 2 and three with 3."
   - The plan says that this is only possible because "each server saves in its own database", since a real database refuses the same main key twice in one table. No word on the page says this.
   - Steps 2 and 3 had one database, and the live topic Index teaches "a unique index refuses the same value twice". So the learner takes the step as "a database accepts doubles".

6. `types.js` lines 100 and 101 (`blocks` bad, Shop). Rule: "Can every sentence be seen in the picture?" Sentence: "then the bundle falls into the lake" / "kattu eri la vizhundhuduchu". The plan has no lake. The bundle only "falls from the slot over the lower edge and is gone".

7. Plan, `blocks` bad: "the bundle of B falls from the slot over the lower edge". Rule: "a label on top of another label". The path goes over the name of the group, and it is missing in the list "Paths".
   - Phone: the slot is x 205 to 250. The name "Group B" (50 wide, middle 190) is x 165 to 215 at y 440 to 456, exactly below. They overlap by about 10 units.
   - Wide: the slot starts 20 right of the middle and the name ends 25 right of it. "Server B" ends at 26.5. They overlap by 5 to 7 units.

8. Plan, step 9 and "Try it yourself": "the group's field slides away to the left". Rules: "People drawn on top of each other, or a label on top of another label" and "cut at the edge of the phone picture". This path is also missing in "Paths".
   - Phone: the field of B (x 130 to 250) slides over the trees and tags of A (x 3 to 123). The field of C slides over B and A. The field of A is cut at the left edge.
   - With "Ask Tara" in "Try it yourself" it also goes over the runners in the lanes.
   - The plan does not say how far it slides, or whether it fades before it reaches the next field.

9. Plan, step 3: "Loop 34 s … Then they get 7 to 15". Rule: the lesson "Give the Builder the numbers … and calculate". By the plan's own times (they give exactly 14.5 and 16.2 in step 2), Tara gives the 15 to the runner at 33.0. It reaches the tree of Group C (bottom row, +1.5) only at 34.5, after the end of the loop. So the learner sees only 7 to 14 on the trees.

10. Tanglish, people get the respectful form (rule 3). The groups are children, but they get the form for machines. Other sentences have the right form: "group ellam … ezhudhuranga", "aarambikuranga".
    - `content.js` line 43: "nu group ellam solludhu"
    - `content.js` line 54: "group ellam vela seiyudhu"
    - `content.js` line 98: "Ovvoru group-um second-ku oru maram nadudhu" and "andha group adutha field-ku poidum"
    - `types.js` line 101: "Group B 5-a mattum thaan use pannuchu" (the next sentence says "Avanga")
    - `types.js` line 133: "Apram Group C-um varudhu" (the same text ends with "aarambikuranga")

11. `types.js` line 85 (`steps`, In real life, Computer, ta). Rule: Tanglish must sound natural. Sentence: "Rendu building la aaluku oru database vechiruka school app". "aaluku" means "for each person", but here it is each building.

12. `types.js` line 195 (`timerandom`, In real life, Computer, ta). Rule: Tanglish, wrong word form. Sentence: "Oru naalaiku latcha kanakula payment vechika payment app." "vechika" means "to keep". "That keeps" is "vechukura" or "vechiruka", as in line 50.

## Problems of the Story checker, round 2

The 12 problems of round 1 are fixed, in both views and both languages. These points are in the changed sentences or in what they touch:

1. `content.js` lines 97 and 98 (step 9, Village, en and ta). Rule: "The picture must match its words all the time".
   - Sentences: "Each group plants almost one tree every second" and "In less than a minute there are more than a hundred trees" / "Oru nimishathukullaye nooru marathuku mela aagiduchu".
   - The tags in the picture say something else. One minute on the watches is 3 s, so by the hundredth tree the tags have gone from 10:01 to about 10:13, and the count never goes over 3 in one minute.
   - By the words, one group would plant about 50 trees in one minute. A learner who reads the tags sees that the sentence is false. The words must not name a real second or minute here, or the tags must fit them.

2. Plan, step 4, `steps` bad and `snowflake` bad (Computer). Rule: "Can every sentence be seen in the picture?"
   - Sentences: "each server gets its own counter and its own database", "Each server has its own database, so none of them sees it", "Each one has its own database, so neither of them sees the double".
   - The database is never planned as a drawing. Step 4 only says "each server has its own small database". The rows of the two bad days do not name it.
   - "People and things" and "Sizes" have no place for it. The only free place, the slot, already holds the counter in step 4.

3. `types.js` line 171 (`timerandom` good, Computer, ta). Rule: Tanglish, spelling mistake. Sentence: "pudhu booking pazhaya page ku poradhu romba arudhu". The word for "rare" is "aridhu". "arudhu" is not this word.

4. `content.js` line 76 (step 7, Village, ta) and `types.js` line 182 (`timerandom`, What you gain, Shop, ta). Rule: "Does the Tanglish sound like a friend talking?" Sentences: "neram apram na adhu pudhu maram" and "Yaaraiyum kekka vendam, neram apram na adhu pudhu maram". "apram" means "then" or "afterwards" and cannot describe a time as "later". Read aloud, it is "if time then, it is a new tree", so the meaning of "a later time means a newer tree" is lost.

5. Plan, "Times, the same in every scene". Rule: the lesson "Give the Builder the numbers … and calculate". Sentence: "In the scenes with a watch every plant is at least 0.4 s away from a new minute." This is false for the new step 9. A plants at 0.2 and then every 1.0 s, with fields of 7.0 s, so it often plants only 0.2 s after a new minute. C, from 0.8 on, often plants only 0.2 s before one.

About "kuzhandhai … vaangum": this is right, no problem. "kuzhandhai" takes the neuter form in Tamil, also when friends talk. "group ellam … ezhudhuranga" and "pasanga … solluranga" speak of several children and take "-ranga". The two forms can stand side by side.
