State: passed
Round: 3

# When the cache fails

Folder: `src/topics/cache-fails/`. Words: `content.js` and `types.js`. The Builder adds every `sim:`, `labels` and `moods`. The first view keeps the button **Shop**, or better **Bus stand** with the heading "At the bus stand".

## The story

At a small bus stand Kannan keeps a board with the time of every bus, so that nobody has to walk to Murugan, the timekeeper, who needs a phone call for every answer.
Then the row of Bus 5 is wiped, and everybody runs to Murugan with the same question. Later all rows go at once, people ask for buses that do not exist, and at last everybody stands in front of the same board.
Each time Kannan finds one rule that helps, and on the evening before Pongal he uses all of them.

Why it differs from the nearest topics: in "Cache" a helper walks for papers, and the questions are what is on the tray and how old it is. Its type "Cache-aside" shows a stampede with three helpers for one moment, and here that is where the story starts. In "CDN" the shops are near the homes, and the question is distance.
Here the copy itself is no question any more, only what happens to the one behind it when the copies do not help. Everything the learner needs from "Cache" (copy, hit, clock) is said again in step 1. No sentence contradicts it.
Rate limiting, circuit breaker, Bloom filter, and Load shedding and backpressure have their own topics. Here they are only touched in the types `few` and `list`.

## People and places

| At the bus stand | In the computer | Notes |
|---|---|---|
| A person with the number of a bus on the shirt | a request, a small card with the same number | the number is the bus that this person wants |
| The board with six rows: "Bus 5", a time such as 10:40, and a small clock that runs down | the cache with six copies | when the clock is through, the row is gone and only the empty place is left. From step 7 on there is a seventh, small row at the bottom, "No: 11, 12, 13, 14" |
| Kannan beside the board. He wipes, writes, raises his hand when people must wait, and **calls out** each new time and each "No such bus" once (two small arcs of sound beside his head, no words) | the app, a server icon with the word "App". Instead of the call, a small copy of the answer flies to each request that waits | he never walks away from the board, only in `warm`, before the gate opens |
| Murugan behind his window, with a phone. He answers one person at a time | the database | a small light: free or busy |
| The line at Murugan's window | requests that wait at the database | |
| People who wait in the lowest row, because one person is already on the way | requests that wait for the lock | they stand on a sand-coloured strip and **do not read, they listen** for Kannan's call. They never stand in the line at the window |
| The line in front of a board (step 8, `copies`, "Try it yourself") | requests that wait at one cache server | in their own half under this board, without the strip. They must read, because Kannan calls out only new times |
| A white slip in the hand of the one who comes back | the answer | he gives it to Kannan, and only then the row is written |
| Ezhil, in another colour, without a number. Only in `early` and `stale` | a program in the background | |
| Two guides with a slip. Only in `pocket` | two app servers with their own memory | |

## Times, the same in every scene

A person walks in: 1.2 s. Reads a row: 1.5 s. Sees that a row is missing: 0.5 s. Walks to the window: 2 s. Murugan answers: 2 s. Back to Kannan: 1.5 s. Tells him, and he writes: 0.75 s. Walks away: 1.2 s.
So one full walk takes 6.25 s when nobody stands before you. Murugan answers one person every 2 s.
Six people can read the single board at once. In front of each of two boards there are three places.
People who wait hear the call and leave together, they do not go back to the board. A person who finds the row there after the look of 0.5 s reads it.
A row that never ends in a scene is called "stays". All orders are fixed, no chance. The wants are read from left to right and then again from the start. The first person comes at 0.3 s. All numbers below were calculated with a script. The moments of the wipes were moved by 0.25 s in both directions, and the counts stayed the same. "Line" is without the one at the window.
When a loop ends, fade to the start.

## Steps

| Step | The one new idea | What moves at the bus stand | In the computer | True all the time |
|---|---|---|---|---|
| 1 | The board saves the walk | Loop 24 s. A person every 0.8 s, wants 5 2 5 1 4 5 3 6. Row 3 is wiped at 6, one person walks, it is back at 13.1. Row 6 is wiped at 14, one person walks. All others stay | Same | Never more than one person on the way to the window. No line, nobody waits. More than nine of ten answers come from the board |
| 2 | Cache stampede | Loop 36 s. A person every 0.5 s, wants 5 2 5 5 1 5 5 4 5 5 3 5 5 6. Row 5 is wiped at 5. Everyone who wants Bus 5 walks: 9 people. The line is 6 long at about 15 s. The row is back at 12.3, from then on nobody new walks. The line is gone at about 27 | Same | All nine have the number 5 on the shirt. Murugan gives the same answer nine times. Nobody leaves without an answer. No rule of Kannan yet, his hand is down |
| 3 | One goes, the others wait (lock) | Loop 20 s. The same people, row 5 is wiped at 5. One walks. Up to 8 wait below the board. At 12.3 the row is back, Kannan calls the time, and all leave together | A small lock is drawn on the empty place of Bus 5, and it goes when the copy is there | Murugan answers exactly once. There is never a line at the window |
| 4 | Cache avalanche | Loop 30 s. It starts with six full clocks that all run at the same speed. A person every 0.5 s, wants 5 2 4 1 6 3. All six rows are wiped at 6. Six people walk, one for each row. The line is 4 long at 12 s. The rows come back at 12.8, 14.8, 16.8, 18.8, 20.8 and 22.8. Up to 9 people wait below the board | Same | One person for each number, never two. From 6 to 12.8 the board is completely empty |
| 5 | A different clock for each row (jitter) | Loop 39 s, so that the last person who walks is back. The same people. All six rows are written at 0, but the clocks have different sizes: wiped at 3, 8, 13, 18, 23 and 28. A new row stays until the end | Same | Never a line at the window. Never more than two rows are missing. At most 2 people wait |
| 6 | Cache penetration | Loop 30 s. A person every 0.5 s, half of them with an old number: 5 11 2 12 4 13 3 14 1 11 2 12 6 13 5 14. All rows stay, only row 2 is wiped at 5. 13 walks, 12 of them for an old number. The person for Bus 2 comes to the window at 9.0 and has two old numbers in front, one of them at the window. Everybody who comes back without a time makes a "no" sign, and Kannan writes nothing. Up to 2 in the line and one at the window, up to 4 wait. Row 2 is back only at 16.8, not after 6.25 s | The old link is a small card "Old link: 11 to 14" at the left edge, in both views the source of the old numbers ("Old bus list") | Murugan is busy about 80% of the time. For one number never two people walk at once (the rule of step 3 stays). An old number never gets a row. Those who waited for it leave when the "no" comes |
| 7 | Negative caching | Loop 30 s. The same people. The numbers come into the "No" row at 8.8, 10.8, 12.8 and 14.8. After that everyone with an old number reads it and goes. Row 2 is wiped at 20, and one person walks and finds no line | Same | Each old number has exactly one walk. After 15 s nobody walks for an old number. The small clock of the "No" row is seen, it does not end in this loop |
| 8 | Hot key | Loop 36 s. Two boards, 1 to 3 and 4 to 6. A person every 0.3 s, wants 5 5 2 5 5 5 1 5 5 5. All rows stay. Until 14 the line at the right board grows, to 9. At 14 Kannan writes Bus 5 on the left board. From then on the head of the line goes to the board with a free place. From about 22 on at most 2 wait, and from 26 on nobody. Nobody waits for a row here, so the strip is not drawn | Cache 1 and Cache 2 | Murugan has no visitor at all. Until 14 the left board has at least one free place all the time. The same number of people come before and after |
| 9 | Where you meet it | Loop 32 s. Two boards, Bus 5 on both. A person every 0.3 s, as many as in step 8, wants 5 2 4 5 1 6 5 3 11 2. "No: 11 12" is already on the left board and "No: 13 14" on the right one. Row 5 is wiped at 4 (on both), row 2 at 10.5, row 6 at 19. Back at 11.3, 17.8 and 27.8, Bus 5 on both boards | Rename nothing. Exam results and cricket are only in the words | One walk for each wiped row, 3 in all. There is no line at the window. At most 6 wait. Two rows are never wiped at the same moment |

The steps fit together: 2 is one row, 3 solves it and stays for all later steps. 4 shows what this rule cannot solve, 5 solves it. In 6 the clocks do not matter, the row was never there. In 8 all is there and it still jams. In steps 2 to 7 one wide board has six places, so its front never jams. In step 8 each board is half as wide, and the words say that three people fit.
Step 1 already has rows that end at different times. That is only chance there: the words of step 4 say that he now wrote all in one go.

## Types

Four groups, one for each problem. Left out on purpose: a second cache that takes over when the first stops (this comes in "Replication" and "Failover"), a circuit breaker (own topic), and copies without a time limit (the same as `early` with one more risk).

| Type and day | The one idea | What moves | True all the time |
|---|---|---|---|
| `lock` good | One for each row | Loop 20 s. A person every 0.45 s, wants 5 2 5 5 2 1 5 2 4 5 2 3. Rows 5 and 2 are wiped at 3.8. Two walk. Back at 11.0 and 13.0. Up to 9 wait | Exactly two walks, one for each number |
| `lock` bad | The one who goes does not come back | Loop 32 s. A person every 0.8 s, wants 5 2 5 1 5 5 4 5 3 5 6. Row 5 is wiped at 3. The first one sits down at the tea stall and stays there until the end. The others wait, up to 11. At 15.6 Kannan sends a second one, the row is back at 21.9. In Computer view a red card "Stuck" beside the way | From 5 to 17 nobody is at the window. Never more than one of them is on the way |
| `early` good | Renew before the end | Loop 36 s. A person every 0.7 s, wants 5 2 5 2 1 5 2 5 4 2 5 2 3 5 2 6. A row lives 18 s, Ezhil goes when 7 s are left. Row 5 would end at 9.5, row 2 at 18.5, then again. He goes at 2.5, 11.5, 19.8 and 28.8, and each time he is back about 0.75 s before the end | No row is ever missing. Only Ezhil walks. Nobody waits |
| `early` bad | Work for nothing | Loop 42 s, night. A person only every 9 s, 5 in the loop. The clocks of the rows 1 to 6 would end at 9, 15.5, 22, 28.5, 35 and 41.5. Ezhil goes at 2, 8.5, 15, 21.5, 28 and 34.5, once for each row, with only a moment between | Ezhil walks more often (6) than people read (5). Hardly anyone stands at the board. Murugan is free most of the time, no word says otherwise |
| `stale` good | The old one until the new one is there | Loop 20 s. The people of step 2. The clock of row 5 is through at 5. The row stays, grey, with the mark "old". Ezhil goes at 5 and is back at 11.3. The time is the same before and after, 10:50 | One walk. Nobody waits, nobody reads a wrong time |
| `stale` bad | Old can be wrong | The same loop. From 5 on the real time is 10:40 (a small bus sign beside Murugan shows it), the old row says 10:50. The 8 people who read it between 5 and 11.3 get a red mark on their slip | A red mark only for Bus 5 and only between 5 and 11.3. Nobody waits |
| `jitter` good | One after another | As step 5 (39 s), with the order 6 3 1 5 2 4 for the clocks, so that it is a new picture | As step 5 |
| `jitter` bad | Different times do not help when all is lost | Loop 30 s. The people and numbers of step 4. The clocks have different sizes and would end at 31 to 46. At 6 it rains for 1 s and the board is clean. In Computer view "Restart" stands on the cache for 1 s | Before 6 no row is missing. From 6 on as step 4: six walks, a line of 4, the last row back at 22.8 |
| `warm` good | Ask before the crowd comes | Loop 26 s. The gate is shut and the board is empty. Kannan goes at 1, is at the window at 3, and Murugan needs 2 s, because he asks for all six in **one** call. Back at 6.5, six rows until 8. At 9 the gate opens, the first person is seen at 9.3, one every 0.5 s, wants 5 2 4 1 6 3 | No person is inside before 9. After 9 nobody walks and nobody waits |
| `warm` bad | The wrong rows | Loop 30 s. The same start. Then all want 7, 8 or 9. Three walk, the line is 2, up to 10 wait. The new rows come at 17.3, 19.3 and 21.3 in place of the rows 1, 2 and 3 | Nobody wants a row that is on the board, until 17.3. There are never more than six rows |
| `few` good | Only three may go | Loop 30 s. The board is broken the whole time. A person every 0.72 s, any numbers from 1 to 6 (nobody waits for a call: Kannan keeps track on the board of who has gone for which bus, and without it he cannot. In the computer the locks are kept in the cache too, so they are gone with it. The words of the Shop view say why). A person looks for 0.5 s, then goes or is sent away with a red "Later". About 15 go and about 24 are sent away | Never more than 3 on the way, in the line and at the window together. The line is at most 2. After the first 4 s Murugan is busy without a stop |
| `few` bad | The rule does not look at who it is | The same loop. The 11th person (comes in at 7.5, is at the board at 8.7) is the driver of Bus 5 with a cap and the word "Driver" ("Pay" in Computer view). He is sent away at 9.2. Places became free at 8.0 and will again at 10.0, so nothing is close. Only one driver in the loop | At this moment three people are already on the way. The driver is never let through |
| `none` good | Write it once | Loop 26 s. A person every 0.5 s, wants 5 11 2 11 4 12 1 11 6 12 3 11. Two walks. "No: 11" at 8.8 and "12" at 10.8. Up to 5 wait before that | Exactly two walks. After 10.8 the window is quiet |
| `none` bad | Always a new number | Loop 30 s. A person every 0.7 s, every second one is a child with a new number: 21, 23, 25 and so on. The others want 5 2 5 1 4 5 3 6. The line grows to 7. The "No" row shows the last four numbers, the oldest goes. Row 2 is wiped at 13 and is back only at 27.0 | No invented number comes twice. After 6 s Murugan is never free. The line is longer at the end than in the middle |
| `list` good | Stop it at the board | The same people. The row at the bottom says "Real buses: 1 to 6" ("Real: 1 to 6" in Computer view), no "No" row. 20 children turn away at once. Row 2 is wiped at 13, one person walks | Exactly one walk, and no child ever comes to the window |
| `list` bad | Somebody forgot to add it | Loop 24 s. A person every 0.7 s, wants 5 8 2 8 4 1 8 6 3. A bus with an 8 stands there the whole time. In Computer view a card "New: 8" beside the database. 11 people are sent away | Nobody walks. Everybody who wants 8 leaves with a red mark |
| `copies` good | The hot row twice | Loop 24 s. The people of step 8. Bus 5 is on both boards from the start | At most one person is in line for a moment. Both boards have readers |
| `copies` bad | A row that nobody expected | Loop 11 s. A person every 0.3 s, wants 2 2 5 2 2 2 1 2 2 2. Bus 2 is only left. The line has 2 at 4 s, 6 at 8 s and 9 or 10 at the end. The learner can watch several rounds | The line at the left board only grows. The right board has a free place all the time |
| `pocket` good | The answer near the door | Loop 24 s. A person for Bus 5 every 0.8 s, in turn to guide 1 and guide 2, so one every 1.6 s for each guide. An answer takes 1 s, a look at the board with a new slip 0.5 s, and it is done only between two people. Another person every 2 s goes to the board (2 1 4 3 6). New slips: guide 1 at 8.9 and 20.1, guide 2 at 2.0 and 14.5 | No Bus 5 person goes to the board. A guide has time left (busy about 65%), nobody waits longer than 0.2 s |
| `pocket` bad | Two guides, two answers | Loop 20 s, the same people. At the start the row of Bus 5 is empty and both guides have a slip with 10:40. At 4.5 a person comes back from the window with 10:55, and Kannan writes it. Guide 1 writes a new slip at 7.3 (his old one ends at 6.8), guide 2 at 12.9 (12.5). 8 people hear the old time after 4.5 (red mark) | From 7.8 to 12.9 the guides say different things. After 13.4 both say the same. Nobody waits longer than 0.4 s. The wrong time comes only from a slip, never from the board |

## Sizes

One plan for phone and wide: the window at the top left with its line to the right, the board below, then the readers, then the lane, then two rows for people who wait. Checked with a script: nothing overlaps except the lane, where people cross the two ways up and down at different times.
A person is 24 x 36 with the number (size 14) on the body. In Computer view a card of 24 x 24 with the number, the word "Driver" or "Pay" is 50 x 22 and replaces it.

| Thing | Phone, box 380 x 460 | Wide, box 860 x 480 |
|---|---|---|
| Murugan's window with its sign "Timekeeper" ("Database"), size 14, about 75 wide | x 8 to 120, y 8 to 100 | x 40 to 180, y 10 to 100 |
| The one who is served | x 120 to 144, y 14 to 50 | x 188 to 212, y 14 to 50 |
| The line at the window, two rows of six (wide: of ten). The second row starts below the first. More than 12 (20): "+3" at the end of the second row | x 150 to 330, every 30, y 14 to 50 and y 56 to 92 | x 222 to 562, every 34, the same y |
| The way to the window: up at the right edge, then left along the own row | x 344 to 368, y 8 to 382 | x 800 to 824, y 8 to 392 |
| The way back: down from the window, right in its own lane, down to Kannan | y 98 to 134, then x 314 to 338 down | y 98 to 134, then x 740 to 764 down |
| One board: heading 20 high, six rows of 20, the "No" row of 20 | x 8 to 276, y 140 to 300 | x 40 to 640, y 140 to 304 |
| Two boards: heading 20, three rows of 32 (or four of 27 when Bus 5 is there twice), the "No" row | x 8 to 138 and x 146 to 276 | x 40 to 330 and x 350 to 640 |
| In a row: "Bus 5" at the left, "10:40", the clock (16 wide) at the right. On half a board only "5" | number at 10, time at 34, clock at 108 from the left edge | the same, wider |
| Kannan, and above him a sign (30 x 20) "3" in `few` | x 284 to 308, y 264 to 300. Sign x 280 to 310, y 144 to 164 | x 670 to 694, y 268 to 304. Sign x 660 to 704, y 144 to 166 |
| Reading places | six, middles at x 34, 74, 114, 172, 212, 252, y 306 to 342 | six, middles at x 85, 185, 285, 395, 495, 595, y 310 to 346 |
| The lane: in from the left, out to the right | y 346 to 382 | y 352 to 388 |
| Upper row: the **line at a board**, five (wide: eight) in the half under this board, and a free gap in the middle. The head stands at the gap, the end at the outer edge | y 386 to 422. Left x 8 to 152, right x 224 to 368, every 30. Gap x 158 to 218 | y 394 to 430. Left x 40 to 302, right x 378 to 640, every 34. Gap x 306 to 374 |
| Lower row: the **people who wait for Kannan's call**, on the sand-coloured strip, 12 (wide: 18). They fill it from both outer edges to the middle | y 424 to 460, x 8 to 362, every 30 | y 434 to 470, x 40 to 642, every 34 |
| Only in step 8 and `copies`, where nobody waits for a call: the lower row is the second part of the line, 6 to 10, also only in the half of its board. It starts at the outer edge, under number 5, and goes to the middle | the same places as the upper row, 38 lower | the same places as the upper row, 40 lower |
| Source of the old numbers in step 6 and 7: a paper "Old list" (wide: "Old bus list"; Computer: "Old link") | x 8 to 72, y 104 to 132, size 14 | x 40 to 140, y 106 to 132 |
| Tea stall in `lock` bad, the bus or the card "New: 8" in `list` bad, the real time in `stale` bad. The line is empty or has one person in these scenes | in the place of the second row of the line: x 170 to 330, y 54 to 94. The tea drinker sits at x 170 to 194, the stall is x 200 to 330 | x 240 to 540, y 54 to 94 |
| The two guides in `pocket`, each with a slip "5  10:40" (72 x 20) below. The rows for waiting people are empty here | guides at x 20 and x 200, y 386 to 422, slips at y 428 to 448, people beside them at x + 32 and x + 62 | guides at x 60 and x 400, y 394 to 430, slips at y 438 to 458 |
| The shut gate in `warm` | a bar at x 0 to 8, y 346 to 382 | x 0 to 14, y 352 to 388 |

The biggest pictures: 6 in the line at the window (step 2), 7 (`none` bad), 9 who wait (step 4), 10 (`warm` bad), 11 (`lock` bad), 9 in the line at a board (step 8), 10 (`copies` bad). All fit. The way to the window passes the right end of the second row only in the free column, so nobody walks over a person or a name. With 7 in the line the seventh stands at the right end of the second row, and the line fills this row from right to left; the first of it goes up to the right end of the first row.

How people get to the two rows below the lane, so that nobody walks over anybody (places checked with a script):
- **Who waits for the call** goes from the board to the lane and straight down to the place, when the upper row is empty (steps 3 to 7, 9 and all types). When there is a line at a board too (only "Try it yourself"), the way down is through the gap in the middle, and then outward along the lower row. The outer places are filled first, so the way is free.
- **After the call** they leave downward over the lower edge of the picture, never through the upper row. The one whom Kannan sends as the second (`lock` bad) goes straight up, because the upper row is empty there.
- **Line at a board:** the first five come from the lane, straight down. From the sixth on (only step 8 and `copies`) people come in over the lower edge, straight up to their place. When the head goes up to the board, all move one place, and number 6 goes straight up to place 5.
- At 14 s in step 8 the head of the line goes up to the lane and left to the left board. The others move up behind it.
- Step 9 has both boards but hardly any line (at most 1), so the upper row is empty when people go down.
People who go out along the lane give way: let one pass before the next one steps down.
Live numbers: walks to Murugan (questions to the database), in line at the window, waiting for a row, answers from the board in percent. In step 8 and `copies`: in line at a board.

## Try it yourself

Scene: two boards as in step 8, a person every 0.7 s with 5 2 5 1 4 5 3 6. A row lives about 20 s. At the start only the rule "One goes" is on. The switch "Bus 5 on both boards" is off, "Write down the no" is off, "Different clocks" is off.

| The learner can | What breaks | How to fix it |
|---|---|---|
| Crowd: normal / Pongal (a person every 0.3 s, eight of ten want Bus 5) | With one row of Bus 5 the line at the right board grows without an end (about 15 after 20 s, 24 after 30 s without a wipe) | Bus 5 on both boards, or the normal crowd |
| Button: wipe the row of Bus 5 (delete the copy) | Without "One goes" and with the Pongal crowd about 16 to 18 people walk, and the line is 13 to 15 long. In the normal crowd only about 4 walk | "One goes, the others wait" |
| Switch: people come with the old bus list (old link): every second person, a person every 0.5 s | "One goes" on: Murugan is busy 95% of the time, line up to 4, up to 8 wait. "One goes" off: the line grows without an end (24 after 30 s) | "Write down the no": Murugan is busy about 65%, the line is at most 2 |
| Switch: one goes, the others wait (lock) | Off: line up to 7 in the normal crowd, more than 20 in the Pongal crowd | On |
| Switch: a different clock for each row (jitter). Off: every 20 s all rows are wiped at once | Off: a line of 3 and up to 7 who wait, in each round. "One goes" off as well: a line of 11, and it does not get empty | On: the line is at most 1 |
| Switch: write down the no (negative caching) | see above | |
| Switch: Bus 5 on both boards (hot key copies) | see above | |

More than 12 in the line at the window, 5 in the line at one board, or 12 who wait: draw a number "+5" at the end of this row (in place of the last person) and no more people. The line and the waiting people are told apart by their row: the line stands under its own board, the others on the strip. The people that are not drawn must still count. When the learner switches something, start no new round.

Live messages that are needed: nearly everybody gets the answer from the board (green); a row is missing, one person is on the way (green); many walk with the same question (red, switch on "One goes"); all rows are gone at once, one for each (red, "Different clocks"); old numbers again and again (red, "Write down the no"); the old numbers are on the board now (green);
too many people for the right board (red, "Bus 5 on both boards"); both boards share the crowd (green); the cause is fixed, but the line from before is still there (green). A message must stay for at least 3 s. No message may speak of Ezhil, guides, a broken board or a list of real buses, because they are not here.
All rules of this page are explained in the types `lock`, `jitter`, `none` and `copies`.

## Ideas for the code (the Builder decides)

- Backend ("Mainly used here"): a small cache in memory without packages. Node.js: a `Map` with the running promise for each key (one goes, the others wait), a random part on the time limit, and a saved "no" with a short limit. C#: `ConcurrentDictionary` with `Lazy<Task>` or a `SemaphoreSlim` for each key. HybridCache needs a package, so do not use it.
- Frontend ("Small part"): keep one running `fetch` for each key, and do not ask again at once when the answer is 503.
- DevOps ("Important part"): NGINX (`proxy_cache_lock`, `proxy_cache_lock_age`, `proxy_cache_use_stale updating`, `proxy_cache_background_update`, `proxy_cache_valid 404 1m`, `limit_conn`) and Redis (`SET key value NX EX 10` for the lock, `SET ... EX`, `BF.ADD` and `BF.EXISTS`).
- "Which type?" fits: `lock`, `stale`, `jitter`, `none`, `list`.

## Facts

Read on the page itself, except where it says otherwise.

| Fact | Page |
|---|---|
| When a popular key ends under many requests, many processes ask the database for the same thing. This is a cache stampede. Help: a lock, or an early refresh. | https://redis.io/docs/latest/develop/use-cases/cache-aside/ |
| Misses on hot items "slam your database". Help: a lock, or keep the object longer than its soft limit, return the old one, and renew it in the background. | https://github.com/memcached/memcached/wiki/ProgrammingTricks ("Avoiding stampeding herd") |
| `SET name value NX EX seconds` is a simple lock. It ends by itself after its time. | https://redis.io/docs/latest/commands/set/ |
| NGINX: with `proxy_cache_lock` only one request fills a new copy, the others wait. After `proxy_cache_lock_age` (5 s) one more may go. `updating` allows the old copy while it is renewed, and `proxy_cache_background_update` renews it in the background. | https://nginx.org/en/docs/http/ngx_http_proxy_module.html |
| HybridCache for .NET has stampede protection. | https://learn.microsoft.com/en-us/aspnet/core/performance/caching/hybrid |
| Caffeine renews a copy after a set time, and the old one is returned while this runs. | https://github.com/ben-manes/caffeine/wiki/Refresh |
| `stale-while-revalidate` lets a cache use an old answer up to a number of seconds while it asks again. The example there is 30 seconds. | https://www.rfc-editor.org/rfc/rfc5861.html, 3 |
| A random extra time for each entry helps against stampedes (FusionCache, `JitterMaxDuration`). | https://github.com/ZiggyCreatures/FusionCache/blob/main/docs/Options.md |
| A cache can be filled before use (seeding). This itself can put a sudden load on the database, and you must choose what to load. | https://learn.microsoft.com/en-us/azure/architecture/best-practices/caching |
| When the cache is down and all go to the database, the database can get too much. | the same page |
| Refusing what is over a limit protects a system. Good systems refuse the less important requests first. | https://learn.microsoft.com/en-us/azure/architecture/patterns/throttling |
| "It does not exist" can be cached. DNS does it, with its own time limit. | https://www.rfc-editor.org/rfc/rfc2308.html |
| A Bloom filter is sure when it says no. A yes can be wrong now and then. It needs little space. It can check if a user name is taken. | https://redis.io/docs/latest/develop/data-types/probabilistic/bloom-filter/ |
| Very popular items can overload one cache machine. Copies on several machines prevent this. The first miss loads for all. | https://github.com/golang/groupcache (README) |
| Reads can go to any of several cache servers with the same data, writes must go to all. | https://github.com/facebook/mcrouter/wiki/Replicated-pools-setup |
| Redis can look for hot keys (`redis-cli --hotkeys`, and the newer `HOTKEYS` command). | https://redis.io/docs/latest/develop/tools/cli/ and https://redis.io/docs/latest/commands/hotkeys/ |
| A copy in the memory of the app is much faster than one over the network, but it can be old, and different servers can have different versions. | https://redis.io/docs/latest/develop/reference/client-side-caching/ and the Azure page above |

The names "cache avalanche" and "cache penetration": two public Redis pages use them, found by the Story checker. https://redis.io/blog/how-to-tame-the-thundering-herd-problem/ (penetration is "when clients request lots of items that don't exist in the database", and "an avalanche of cache misses" when many keys expire at about the same time) and https://redis.io/blog/cache-layer-architecture-guide/ (section "Cache avalanche", the loss of the whole cache, as in `jitter` bad).

Simpler than in real life, on purpose:
- A real database answers many questions at once. Murugan answers one, so that the line is seen. No sentence says that a database can do only one.
- One question for all six buses is not always as fast as a question for one, but it is far faster than six questions. In `warm` it takes the same 2 s, and the words say that it is one call.
- In real life the differences between the time limits are small. Step 5 says so.
- With a lock, a real app often lets the others ask the cache again after a moment. Here Kannan calls out the time.
- `early`: some tools renew only copies that were read a short time ago. The words say "the program still renews every copy", so the bad day is about this way only.
- `few`: in real life more than three may go. The words say "three" because Kannan does.

For the checks: in `viewWords` use whole words. Shop only: Kannan, Murugan, Ezhil, board, row, walk, slip, guide. Computer only: cache, server, request, database, app, copy, user, memory, key, program. "Line", "bus", "gate" (only Shop), "list" and "time" are normal words. "Mark" is in both views.

## Problems of the Story checker, round 1

Teaches something wrong, or contradicts itself**

1. Step 8, Shop. Lessons "Step 8 must not contradict step 3". "But only three people fit in front of a board, so a line grows at the right one."
   - In step 3 the people below the board read from there: "everybody who waited reads it at the same moment". In step 4 up to 9 people do this, and in step 9 up to 7, in front of two boards.
   - The plan puts the line of step 8 in the same two rows (y 386 to 460). So the learner sees people at the same place who can read in steps 3, 4 and 9, but not in step 8. No sentence says why.

2. Type `pocket`, bad day, Shop. Lessons "If somebody suddenly knows something new, say who told them". "The time of Bus 5 changes, and Kannan corrects the board at once."
   - Nobody told him. Until now he learns a time only when somebody walks to Murugan. The bad day of `stale` works only because he does not hear about a change.

3. Type `early`, bad day, both views. "The picture must match its words all the time". "He walks again and again, and Murugan gets no rest." / "The database gets no rest."
   - Ezhil goes 6 times in 39 s, 2 s each at the window. Murugan is busy 31% of the time and free 69%.
   - `jitter` good has nearly the same rhythm (a walk every 5 s) and says "one question, then a rest".
   - The Tanglish has the same mistake: "Murugan-ku rest-e illa", "Database-ku rest-e illa".

4. Step 6, both views. "The picture must match its words all the time". "and the person who asks for a real bus must wait too"
   - It is true only for Bus 2, and only from 12 s to about 24 s. Everybody who wants 1, 3, 4, 5 or 6 reads the row at once, and before 12 s nobody waits for a real bus.
   - The words never say that the row of Bus 2 was wiped.
   - The Computer text has no sentence about a real bus that waits, although the picture shows it.

5. Step 9, Computer. Correct facts, and it contradicts `none` bad. "On results day many people type a wrong roll number. The answer “no such number” must be ready too."
   - People who type wrongly type many different numbers. `none` bad teaches that a saved "no" does not help then. Only a list of real numbers would help, and that is not said.

6. Step 9, Shop. The picture must match its words. "So Murugan stays calm on the busiest evening of the year."
   - Here a person comes every 0.4 s, but on the normal day of step 8 every 0.3 s. In "Try it yourself" the Pongal crowd is also every 0.3 s. So the busiest evening shows fewer people than step 8.

7. Type `warm`, both days, plan. The plan's own rule "Times, the same in every scene" ("Murugan answers: 2 s"), and step 1: "He makes a phone call for every question, so each answer takes a while."
   - Kannan gets six answers in 4 s (2.5 to 6.5). By the table this takes 12 s, so he is back at 16 and not at 8. Either the numbers or the words must say why one question for all six is faster.

**A word that is not clear or not explained**

8. Step 4 "gave each the same time", step 5 "But now he gives each row a different time", the step 5 title, the type name `jitter`, and `jitter` good and bad ("each one gets a different time"). Simple English for a ten-year-old.
   - On this board "time" is the time of the bus (10:40), and step 1 calls it "the time of every bus". So the child reads that all six buses come at the same time. The rows already have different times on them in every step.
   - What is meant is how long the row may stay. The Tanglish says "neram" and "bus time" and is clear. The English is not.

9. Step 8, Computer: "Bus 5 is a hot key." "Name the technical word only after the idea is clear, and say what the word means."
   - "Key" is never explained in this topic or in Cache. It is then used in `none`, `list`, `copies`, `pocket`, the recap and quiz 4 ("One key is so popular…").

10. Type `list`, Computer, and recap: "A Bloom filter does it with very little memory", "Redis has a Bloom filter". Same rule.
    - The tech name is "Allow list or Bloom filter", but no sentence says what a Bloom filter is.

11. Type `few`, tech: "Limit on database requests". Rule "everyday name first and its technical name second".
    - This is a description, not a technical name. The learner cannot find it anywhere. The usual names are concurrency limit, throttling or load shedding.

12. Type `stale`, both days, Shop: "and Ezhil walks to Murugan". A thing in the picture that the story never explains.
    - Ezhil is introduced only in `early`. A learner who opens `stale` first does not know who he is.

**Numbers (calculated with my own script)**

13. `pocket`, both days.
    - Each guide gets a person every 1.0 s and needs 1.0 s for each answer. So he is busy 100% of the time, and has no time to look at the board and write a slip.
    - If a slip takes 0.5 s, a person waits up to 1.5 s at the end. If it takes 1.5 s (the time to read a row), up to 4.5 s. The line only grows, so "At most one waits beside a guide" is true only when a slip takes 0 s.
    - The old time is heard by 9 people with these times, not 8.

14. `few` bad, second driver. "At these two moments three people are already on the way" is right at the limit.
    - He is sent away at 16.0, and exactly at 16.0 Murugan finishes one person, so one of the three places becomes free. In my run he is let in. Rule "A proof that passes only most of the time, because its share is right at the limit".

15. Step 2.
    - With the times of the plan the first one is back at 12.0, not 12.2. Then 8 people walk, not 9, and the line is 5, not 6. The ninth looks exactly at that moment.
    - Step 3 changes in the same way: up to 7 wait, not 8.
    - Move the wipe or the first person away from the limit.

The other numbers agree within about 0.5 s or one person: steps 1, 4, 5, 6, 7, 8 and 9, `lock` good, `jitter` bad, `warm` (first 9 s apart from problem 7), `none` good and bad, `copies`, and the 15 and 25 of `few`. I checked `early`, `lock` bad and `warm` bad only by hand. I did not calculate `list` or most numbers of "Try it yourself".

**Picture on the phone**

16. `copies` bad (16 in line) and "Try it yourself" (up to 24 below the boards). No person or path over a name.
    - The first row has 12 people from x 8 to 362 in a box of 380. Only 18 px stay free at the right and 8 at the left, and a person is 24 wide. So everybody who goes into the second row (y 424 to 460), or comes out of it, walks over the people and numbers of the first row.
    - The plan explains how the second row moves up only for the line at the window.

17. Step 8 and `copies` bad, plan. "so a line grows at the right one" / "so the line there grows and grows".
    - The line uses one shared row across the whole width, under both boards. Nothing says on which side it starts, so the learner cannot see at which board it stands. In "Try it yourself" the people who wait for a row and the line for a board also share these two rows, with no difference between them.

**Tanglish**

18. `lock`, cost, Computer: "Lock vechiruka request thirumbi varala na-kaaga, lock-kum oru time limit venum." "varala na-kaaga" is not a Tamil form. The Shop sentence does it right ("varala na enna pannanum nu").

19. `few`, cost, Shop: "mukkiyamana aalum dhaan". Everywhere else it is spelled "thaan".

20. "orey nerathula" (step 5 Computer, `jitter` good twice, `few` good twice) and "ore nerathula" (everywhere else) are the same word in two spellings.

**Answers to your questions (not problems)**

- **The names:** both are used correctly, and I read public Redis pages for them. The Writer's line "Not confirmed on an official page" can be replaced.
  - https://redis.io/blog/how-to-tame-the-thundering-herd-problem/: penetration is "when clients request lots of items that don't exist in the database". It also speaks of "an avalanche of cache misses" when many keys expire at roughly the same time.
  - https://redis.io/blog/cache-layer-architecture-guide/ has a section "Cache avalanche", about the loss of the whole cache. That is the case of `jitter` bad.
  - Alibaba Cloud is blocked here too.
- **The 10 types:** all are commonly used, and none is the same idea twice. `few` (refuse some, and important ones first) comes close to the planned topic "Load shedding and backpressure" in `IDEAS.md`. The plan's list of topics that are only touched does not name it.
- **`IDEAS.md`:** stampede, avalanche, penetration and hot key are all taught.
- **Cache:** I found no contradiction with the live topic.

## Problems of the Story checker, round 2

19 of the 20 old problems are fixed in both languages and both views. The change for old problem 8 left one wrong Tanglish sentence (number 2 here). The other two come from the changes.

1. Type `few`, good day, Shop. Lessons "What was introduced in one step … stays in the later steps, or the words say why not". "The board is broken today, so everybody would have to walk." ("Innaiku board udanji pochu, so ellarume nadakanum.")
   - This no longer follows. In step 3 the waiting people now listen, and Kannan calls out the new time. So also without a board one person for each bus could walk, the others could wait, and Kannan could call. No words say why he does not do this today.
   - The plan's reason, "no waiting below the board, because an answer cannot be written down", is no longer true either, because nobody who waits reads.
   - The Computer text has no such problem.

2. Type `jitter`, gain, Shop, Tanglish. "Does it say the same as the English?" "Kannan-ku idhu extra velaiye illa, vera neram ezhudhanum avlo thaan."
   - It says that he only has to **write** a different time. What he writes on the board is the time of the bus, so this teaches that he writes a wrong bus time.
   - The English was changed to "he only sets the clock differently", but the Tanglish was not. The other Tanglish sentences say "neram kudukuranga" and are fine.

3. Step 6, Computer, Tanglish. "People get the respectful form … Machines do not". "Nijamana Bus 2 copy delete aana, adhoda request ivanga pinnadi wait pannanum."
   - "ivanga" means people, but here it means the requests with old numbers. No people are named before it in this text.

I calculated these again with the new times, and they agree with the plan within about 0.5 s or one person:
- **Steps:** 1 to 9. In steps 2, 3, 4 and 6 I also moved the wipe by 0.25 s in both directions, and the counts stayed the same.
- **Types:** `lock` good, `warm` bad, `none` good and bad, `list` good, `copies` bad, `pocket` good and bad.
- **By hand:** `early`, `warm` good, the driver in `few`, and the new phone rows.
- **Not calculated:** the numbers of "Try it yourself", `list` bad and `lock` bad.

## For the Builder: hints of the Writer (PASS in round 3)

- "Try it yourself": measure the times again. With the Pongal crowd up to 21 people wait, so the picture shows 12 and "+n".
- The walking paths on the phone were only thought through, not calculated. Watch that nobody walks over a person or a name.
