State: problems
Round: 1

# Daily work and big reports

Folder: `src/topics/oltp-olap/`. Words: `content.js` and `types.js`. The Builder adds every `sim:`, `labels` and `moods`. The first view stays **Shop**, with the heading "In the shop".

## The story

Sudha has a small shop that rents out cycles, and writes one line in her book for each ride, so every child is quickly served.
Then her brother Gopi asks which colour is out for the most hours, Sudha must read the whole book, and the children wait, and some give up and leave.
So Gopi makes a big book of his own at home above the shop, writes it in strips, not in lines, and learns how to bring the lines of two shops together, and where to put a photo that fits into no strip.

Why it differs from the nearest topics: "Replication" has copies of the same book, so that more people can ask and nothing is lost. Here the second book is made for another kind of question, and from step 4 on it even looks different. The recap says when a read replica is enough.
"Index" is about finding one row quickly. Here every row is needed, so finding does not help. "SQL and NoSQL" has "A strip for each bus" (wide-column): there one strip is one **row**. Here one strip is one **column**. No sentence calls the two the same.
"Transactions" says what a transaction is. Here step 1 only uses "small daily jobs". "Event streaming" and "Outbox and CDC" are only touched: the type `stream` says that each line goes up at once, not how it is caught.

## People and things

| In the shop | In the computer | Notes |
|---|---|---|
| Sudha, at the left below her book | the app, name "App" ("App 1" with two shops) | does one thing at a time, in the order in which it comes. Gopi's question comes next as soon as the running job is done |
| The shop book, title "Shop book" | "Database" | three pages with six lines each. Every line has five cells: day, name (first letter), colour (a dot), size (S or L), hours. Small pictures above the cells: sun, face, dot, cycle, clock. In step 1 to 6 and 8 |
| A child, walks in, and rides away on a cycle | a user with a phone, and the same cycle | the first letter is on the shirt or on the phone |
| A child who comes back on a cycle and walks away | the same | |
| Red face after 5 s, leaves after 8 s | "failed" | only children who want a new cycle leave. Who brings one back waits with a red face |
| Gopi at the top | the report, a page with a chart, name "Report" | above him nothing. At his right a bubble with the question |
| The board beside him: one bar for each colour, size or day, with the hours | the result of the report | the bars grow while he reads. In step 2 the answer comes back on the slip, so the bars come all at once |
| The slip with "?" from Gopi to Sudha and back | the query and its result | step 2 and "Try it yourself" with Sudha as the reader |
| The big book, title "Big book", above the shop book | "Data warehouse" | from step 3 on. In lines it looks like the shop book. In strips: five strips one below the other, with their name at the left: Day, Name, Colour, Size, Hours |
| A sheet that goes up at the left | the copy of the new rows | the lines appear in the big book only after the sheet is there |
| Yellow behind a cell | the cell that is read or written now | cells that were read stay light yellow until the answer is there. The learner can count them |
| The sign "Day 4" or "Evening" at the top left, dark blue in the evening | the same | |
| Vasu, from step 6 on, at the right below his book | "App 2" (in `mart` "Repairs") | |
| The small desk between the two shop books, title "Desk" | "ETL" | step 6 and `etl` |
| The big box in the place of the shop book, title "Big box", up to 12 things with "Day 1" below | "Data lake" (in `elt` "Raw data") | photo, drawing, letter, bill, sheet, each with a picture that is easy to know. In Computer view the same as files, with a folded corner |

Steps 1 and 2 have no big book. In its place is a sign "Cycles for rent" with three cycles, in both views.

## The rides

| Day | Name, colour, size, hours |
|---|---|
| 1 | A Blue S 2, K Pink S 1, R Blue L 3, T Green L 2, H Pink S 1 |
| 2 | N Green S 1, A Blue S 1 |
| 3 | P Blue L 3, K Pink S 3, D Green L 2, R Blue S 1, T Pink L 1 |
| 4 (today), calm | H Pink L 4, N Blue S 1, A Pink S 3, K Green S 2 |
| 4, busy (step 8, "Try it yourself") | H Pink S 2, N Pink L 3, A Green S 1, K Pink S 2, E Blue S 1 |

Sums that the simulation must really add up: days 1 to 3: Blue 10, Pink 6, Green 5. Small 10, Large 11. Days 9, 2, 10. With calm day 4: Blue 11, Pink 13, Green 7. Small 16, Large 15. Day 4 has 10. With busy day 4: Blue 11, Pink 13, Green 6. Day 4 has 9.
So today changes the winner from blue to pink. This is the idea of step 5.

## Times, the same in every scene

New line in the shop book: 1.2 s. Hours into a line: 1.2 s. Read one cell: 0.2 s, so a whole line 1.0 s and one ride in two strips 0.4 s. A sheet or a slip on its way: 1.0 s and 0.6 s. Write a line into the big book: 1.0 s, in lines and in strips.
One hour of riding is 3 s after the child **reached** the line (after a longer wait a child is back at least 0.5 s after it got the cycle). Children walk and ride 160 units in a second. A question reads the lines that are finished when it begins.
All numbers were calculated with a script. For steps 1, 2 and 8, `rows` good and `columns` bad, every child was moved by up to 0.3 s in both directions, 300 times. The same children left each time, and the largest line changed by one at most.

The moments below are when a child is at the line, "name hours".
- **Calm**: H 4 at 1, N 1 at 3.5, A 3 at 8, K 2 at 9.5. Back at 13, 6.5, 17, 15.5. Never more than two, the last one is done at 18.2.
- **Busy**: H 2 at 1, N 3 at 2.5, A 1 at 4, K 2 at 5.5, E 1 at 8.6. Never more than three, longest wait 2.3 s, done at 15.1.

## Steps

| Step | The one new idea | What moves in the shop | In the computer | True all the time |
|---|---|---|---|---|
| 1 | Daily work needs one line | Loop 22 s, calm. The book has 12 lines, today's four are added. No Gopi | One row for each request. OLTP | For each child only one line lights up. Nobody leaves |
| 2 | A big question needs all lines | Loop 34 s. H 4 at 1, N 1 at 2.7, A 1 at 6.5, K 1 at 8.3, E 1 at 10.1, U 1 at 15, D 1 at 24.3. Gopi's slip leaves at 4.3. Sudha reads 14 lines from 4.9 to 18.9, then N and H are served, then U. A leaves at 14.5, K at 16.3, E at 18.1. Up to five in the line. The answer: Blue 10 | Every row lights up. OLAP | From 4.9 to 18.9 no child is served. Every line lights up once, from first to last. Three give up, always in this time |
| 3 | A place of its own for big questions | Loop 32 s. It is the evening of day 3, and the big book has days 1 and 2. 0.5 the sheet goes up, 1.5 to 6.5 five lines are written. 8 "Day 4". Calm children from 8 on (all times + 8, so done at 26.2). 10 to 22 Gopi reads 12 whole lines | Data warehouse | While Gopi reads, never more than two are at Sudha's. His 12 s are as long as Sudha's reading in step 2 for the same lines (1 s each) |
| 4 | Column storage | Loop 32 s, calm children. 1 to 13 he reads 12 lines, 60 cells. 14 to 16.4 the lines turn into strips, one ride after the other. 18 to 22.8 the same question, 24 cells. 25 to 29.8 "Which size?", 24 cells | "Cells read": 60, then 24 | After 16.4 three of the five strips stay white in each question. Both times the same answer. The shop book keeps its lines |
| 5 | The copy is as old as last evening | Loop 41 s, calm. 19.5 to 24.3 the question: Blue 10. 25.5 "Evening", 26 to 27 the sheet, 27 to 31 four lines, each into five strips. 32 to 38.4 the same question over 16 rides: Pink 13 | Batch | Before 27 no line of day 4 is in the big book, and the shop book has all four from 18.2 on |
| 6 | Two sources, two ways to write | Loop 36 s, only evening. Shop 1 has three lines of day 4 (H, N, A), shop 2 has two: E Green L 60, U Green S 60. 0.5 to 2 both sheets go to the gap in the middle and up, Sudha first, Vasu 0.6 s later. 2.6 to 7.6 five lines as they are. 8.5 to 15.3 the question over 17 rides: Green 125, Pink 13, Blue 11. Green's bar goes to the end of its place, and gets a red mark. 17 the two lines are crossed out, 18 they are gone, and the desk appears. 18.5 Vasu's sheet goes to the desk, 20 to 22.4 each 60 becomes 1 (1.2 s each), 23 up, 23.6 to 25.6 two lines. 27 to 33.8 the question: Pink 13, Blue 11, Green 7 | Two databases, "ETL" | After 25.6 no number in the strip of hours is above 4. No children in this step |
| 7 | A place for things that fit into no strip | Loop 27 s, evening of day 4. The strips have 16 rides. The box has seven things: photo and bill of day 1, drawing, letter and photo of day 2, photo and bill of day 3. 0.5 a photo of day 4 goes up to the big book, 1.5 to 2.5 a red cross, "No strip" ("No column"), 3.5 it is down again and goes into the box. 4.8 a bill and 6 a drawing follow. 7.5 to 13.9 "Which day?": 9, 2, 10, 10. 15 "Why Day 2?", the big book gets a red cross for 1.5 s. 16.5 to 20.1 he opens drawing, letter, photo of day 2, 1.2 s each. The photo with the rain is big beside him until 26 | Data lake | Only things of day 2 are opened. Nothing in the box is changed |
| 8 | Where you meet it | Loop 33 s, busy. 1.5 to 6.3 "Which colour?", 7.5 to 12.3 "Which size?" over 12 rides. 16.5 "Evening", 17 the sheet, 18 to 23 five lines. 24 to 30.8 "Which day?" over 17 rides | Payment app, only in the words | Never more than three at Sudha's. Nobody leaves |

The steps fit together: the big book stays in strips from step 5 on. The shop book has all four days in steps 1 to 5 and 8, and only today's page in step 6 and `warehouse` good.

## Types

In all scenes at home the big book has strips, except in `rows` bad. The words do not speak of children where the table says "calm". They are there, as on every day.
Left out on purpose: a star schema (a way to arrange tables inside a warehouse, not another place or another way to bring data), one database for both kinds of work (HTAP, not yet common), a read replica (its own topic, named in the recap), reverse ETL.

| Type and day | The one idea | What moves (both views) | True all the time |
|---|---|---|---|
| `rows` good | One line for one ride | Loop 24 s. No Gopi. H 5 at 1, N 4 at 2.8, A 4 at 4.6, K 3 at 6.4, E 3 at 8.2. At most four at the counter, longest wait 2.4 s, done at 20.8 | One line lights up for each child. Nobody leaves |
| `rows` bad | Whole lines for one thing | Loop 28 s, calm. The big book in lines. 1 to 13 "Which colour?", 14 to 26 "Which size?". "Cells read" 60, "Needed" 24 | Every line lights up fully. The cells that nobody needs turn grey |
| `columns` good | Two strips for one question | Loop 21 s, calm. 1 to 5.8 colour, 7 to 11.8 size, 13 to 17.8 day | Three strips stay white in each question |
| `columns` bad | One ride in many strips | Loop 32 s. No Gopi and no big book. The shop book in strips. The same children as in `rows` good. A new ride takes 3.0 s (strip after strip), a return 2.4 s (the name strip, then the hours strip). Up to five wait or are served, all are done at 28 | The line is never shorter than in `rows` good at the same moment. Nobody leaves (longest wait of a new child 4.8 s), but red faces are seen: a child who brings a cycle back waits up to 8.4 s |
| `summary` good | Add up one time | Loop 28 s. Evening, no children. 0.5 the sheet, 1.5 to 5.5 four lines, 6 to 12.4 he adds up 16 rides, and the board gets a nail and the title "Card" ("Saved result"). 14 "Day 5". 15, 18, 21, 24 "Which colour?", 0.6 s each | After 12.4 no strip lights up |
| `summary` bad | Another question | Loop 18 s. No children. The card is there, from days 1 to 4. 1 "Which colour?" 0.6 s. 4 "Only Day 1": the card gets a red cross, 5 to 14.6 he reads three strips (48 cells): Blue 5, Pink 2, Green 2 | The card has only three numbers |
| `warehouse` good | All days in one place | Loop 23 s, calm. The shop book has only one page, for day 4. The big book has days 1 to 3. 2 to 6.8 day, 9 to 13.8 colour, 16 to 20.8 size | No line of days 1 to 3 is in the shop book |
| `warehouse` bad | A new thing has no strip | Loop 20 s, evening, no children, no Vasu. The page of shop 1 has a sixth cell with a tick or a dash. 0.5 the sheet goes to the middle, 2 its part "Helmet" stays there with a red cross and "No strip" ("No column"), the rest goes up at 2.6. 3.2 to 7.2 four lines. 10 "Helmets?", all strips stay white, 11 "No answer" until 19 | The part "Helmet" never goes up |
| `mart` good | A small copy for one | Loop 24 s. No shop book. The small book has two strips, Size and Hours, and stands below the big one. 0.5 a copy goes down, 1.5 to 6.3 24 cells are written. Gopi asks colour, day, size at 7, 12.5, 18, 4.8 s each. Vasu asks "Which size?" at 9 and 15.5, also 4.8 s each | Vasu begins at once each time, also while Gopi reads |
| `mart` bad | Two copies that do not agree | Loop 16 s. 1.5 to 2.5 Gopi changes P's 3 into 1 in the big book. 4 to 8.8 both ask "Which size?". Gopi: Small 10, Large 9. Vasu: Small 10, Large 11. A red "?" between the boards | The small book has the 3 until the end |
| `lake` good | Everything goes in, a new question later | Loop 17 s, evening. The things of step 7 and in the same way three of day 4 at 0.5, 1.7, 2.9. 6 "What broke?": he looks at the outside of the things, the bills get a yellow edge, 7.2 to 10.8 he opens the three bills: Chain 2, Brake 1 | Only bills are opened |
| `lake` bad | Nothing is written on the things | Loop 18 s. Ten grey parcels without a day. 1 to 13 he opens all ten, 1.2 s each: three are bills, chain, chain and "?" . The board: Chain 2, ? 1 | No parcel has a name. All ten are opened |
| `lakehouse` good | One list for all | Loop 16 s. In the place of the big book the list, in the place of the shop book the box with ten things: the rides of days 1 to 4, a photo of each day, bills of days 1 and 3. 1 "Which colour?": four entries light up, 1.6 to 5.6 four sheets, 1 s each: Pink 13. 8 "Why Day 2?": one entry, 8.6 to 9.8 one photo | A thing is opened only after its entry is lit |
| `lakehouse` bad | Too many small sheets | Loop 26 s. Twelve small sheets, one for each ride of days 1 to 3, and twelve entries. 1 to 13 all twelve, 1 s each: Blue 10. 15 to 17 they come together, three sheets, three entries. 19 to 22 the same question, three sheets | Before 15 twelve things, after 17 three. The same answer |
| `etl` good | Clean before it goes in | Loop 22 s, evening. The two shops of step 6. 0.5 both sheets to the desk, 2 to 4.4 two times 60 to 1, 5 up, 5.6 to 10.6 five lines, 12 to 18.8 the question: Pink 13 | No number above 4 is ever in the big book |
| `etl` bad | What was left out is gone | Loop 18 s, evening, desk. The strip Name is empty for all 17 rides, the last five are written in this scene. At the desk the names of the sheet get a line through them at 2 to 3, the sheet goes up, 4 the sheets on the desk fade into a bin. 4.6 to 9.6 five lines. 11 "How many children?": only the strip Name lights up, 12 "No answer" | No letter is ever in the strip Name |
| `elt` good | The first sheets stay | Loop 24 s, evening. The box "First sheets" with three sheets, days 1 to 3. 0.5 two sheets of day 4 go in as they are. 2.5 to 7.5 five lines, without names. 9 "How many children?", the strip Name is empty, 10 to 13.4 he fills it from the sheets, each sheet lights up, 14 to 17.4 he reads it: 10 | The sheets never leave the box |
| `elt` bad | The cleaning takes time at home | Loop 24 s, evening. The two sheets are in the box. 1 to 8 he cleans and writes five lines (1.4 s each). 3 "Which colour?" comes, the bubble has a clock, 8 to 14.8 he reads. The board stays empty until 8 | Between 3 and 8 no strip is read |
| `stream` good | Today is there already | Loop 29 s, calm. After each return the line goes up alone, there after 0.8 s: written at 8.5, 15, 17.5, 19. 21 to 27.4 the question over 16 rides: Pink 13 | It is never evening. After 20 the big book has the same rides as the shop book |
| `stream` bad | Many small trips | Loop 20 s. H 1 at 1, N 2 at 3, A 1 at 5.5, K 1 at 7, E 1 at 10.2. The question at 6.5. Lines arrive at 6.2, 10.5, 11.7, 12.9 and 15.8, and each stops the reading for 1 s. The answer comes at 15.0, not after 4.8 s | He never reads and writes at the same time |

## Sizes

Phone box 380 x 460, wide box 860 x 480. The corner from x 282 to 380, y 0 to 121 stays empty on the phone, because Pause and Restart lie there. All words have size 14, weight 600. Their widths were measured in Chrome in the font of the site.
Checked with a script for both boxes and both views: nothing overlaps, nothing is outside or under the buttons, and no path goes over a person, a name or another thing.

| Thing | Phone | Wide |
|---|---|---|
| Sign "Day 4" 35, "Evening" 48 | x 2 to 50, y 4 to 20 | x 20 to 76, y 10 to 26 |
| Gopi, name below ("Gopi" 28, "Report" 42) | x 30 to 58, y 24 to 70. Name middle x 44, y 72 to 88 | x 234 to 270, y 16 to 76. Name middle x 252, y 78 to 94 |
| Bubble ("Which colour?" 85. "How many children?" is 123, so on the phone on two lines, "How many users?" in Computer view too) | x 68 to 170, y 8 to 60 | x 100 to 224, y 14 to 64 |
| The photo of step 7 and `lakehouse` good | x 68 to 170, y 64 to 118 | x 100 to 224, y 72 to 146 |
| Board: heading ("Hours by colour" 97), up to four bars of 20. Name 36, bar at most 40, number 21 | x 174 to 280, y 8 to 118 | x 20 to 262, y 154 to 280 |
| Big book: title ("Data warehouse" 99, "Table format" 79) | x 26 to 166, y 126 to 142 | x 300 to 460, y 8 to 24 |
| Big book in lines: pictures 14, then six lines of 15, three pages of 112, 6 apart, five cells of 22 | x 26 to 374, y 142 to 248 | x 300 to 840, y 26 to 190, pages of 174, 9 apart |
| Big book in strips: five strips of 19, name at the left ("Colour" 40), then 17 cells of 17 ("60" is 16) | names x 26 to 80, cells x 82 to 374 | names x 300 to 360, cells of 28 from x 364 |
| List of the box: two columns of six ("Day 1 rides" 66, "Day 1 photo" 73) | same place, lines of 17 | same place, lines of 26 |
| Shop book: title, then as above, also in strips | title y 250 to 266, book y 266 to 372 | title y 204 to 220, book y 222 to 386 |
| Two shops: page 1, middle with the desk, page 3. Titles "Shop 1", "Shop 2" ("Database 1" 66, "Database 2" 68) | pages x 26 to 138 and x 262 to 374, desk x 144 to 256, y 268 to 368. Titles x 26 to 96, x 160 to 240, x 262 to 332 | pages x 300 to 474 and x 666 to 840, desk x 490 to 650, y 222 to 386 |
| Box: 12 places in two rows, "Day 1" below each thing | 54 x 50, x 28, then every 58, y 268 and 321 | 84 x 79, x 302, then every 90, y 222 and 305 |
| `mart`: small book with two strips, then Vasu, bubble and board as for Gopi | title y 252 to 268, strips y 268 to 308, Vasu x 30 to 58, y 322 to 358, name to 376, bubble y 318 to 370, board y 318 to 428 | title y 212, strips y 230 to 290, Vasu x 312 to 348, y 306 to 366, bubble x 360 to 476, board x 500 to 742, y 304 to 430 |
| Sudha ("Sudha" 38, "App" 24, "App 1" 34) | x 6 to 34, y 378 to 414, name middle x 22, y 416 to 432 | x 232 to 264, y 392 to 436, name y 438 to 454. With two shops x 330 to 362 |
| Vasu ("Vasu" 29, "App 2" 36), with the desk, and with the box | x 300 to 328, with the box x 330 to 358, y as Sudha | x 738 to 770, with the box x 800 to 832 |
| Line of children, eight places | 36 wide, x 48, then every 40, y 378 to 414 | 44 wide, x 300, then every 64, y 392 to 434 |

Paths, all straight:
- A child comes from the right edge along the line to its place. When it is done or gives up, it goes straight down and then to the right (phone middle y 438, wide y 456) until it is outside. All go in the same direction with the same speed, so nobody passes anybody.
- The slip of step 2: phone from Gopi to x 12, down to y 370, and back. Wide straight down at x 284. The sheet of one shop and a photo that is refused: the same lane, from above Sudha up to the big book. The copy in `mart`: the same lane, down. In `stream` small sheets use it one at a time.
- With two shops: from Sudha to the right and from Vasu to the left (phone y 396, wide y 412) to the middle, then up to the desk, and from the left part of the middle (phone x 150, wide x 500) up to the big book. Vasu's sheet starts 0.6 s later, so the two never meet.
- Into the box: from Sudha (or Vasu) along y 398 (wide 408) to the column, then up. The upper row is filled first. A thing for the lower row stops there. Things of day 4 in step 7 are in places 8, 9 and 10, in the lower row.
- Things that are opened stay in the box and get a yellow edge.
- The 24 cells that are written in `mart` good light up in the small book. Nothing flies from cell to cell.

Live numbers: waiting, gave up (failed), cells read. In `lake` and `lakehouse`: things opened.

## Try it yourself

Scene: always day 4 and then its evening, a loop of 46 s, then day 4 begins again. The numbers "gave up" and "cells read" go on. At the start: Sudha reads the big question, few children, the big book is in lines, new lines go up in the evening.
Gopi asks "Which colour?" at 5.4 and at 25. When he reads the big book, the evening is at 32, the sheet is there at 33, and he asks again at 39.

| The learner can | What breaks | How to fix it |
|---|---|---|
| Who answers the big question: Sudha in the shop, Gopi at home (the database of the app, the data warehouse) | Sudha: she reads from 6 to about 20. Calm: A leaves at 16 and K at 17.5. Busy: up to five in the line, one leaves at 16.6, and others wait very long. The later question at 25 has today in it | Gopi at home: nobody leaves |
| Children: few (calm) or many (busy) | see above | |
| The big book: lines or strips (row storage, column storage). Only when Gopi answers | Lines: 12 s and 60 cells for each answer | Strips: 4.8 s and 24 cells |
| New lines go up: in the evening, or each at once (batch, streaming). Only when Gopi answers | Evening: the answer at 25 is still Blue, but the shop book already says Pink | At once: the answer at 25 is Pink 13. With many children each new line stops him for 1 s, and he has more trips |

The answer to the question in the words: Gopi at home, strips, each line at once.
A changed control starts the loop again at its beginning.

Live messages that are needed: all good, quick and with today (green); Sudha reads the whole book, and children wait or leave (red, let Gopi answer); nobody waits, but the answer takes long, because he reads whole lines (red, strips); the answer is quick, but today is not in it yet (red until the evening sheet is there, "each at once", or wait for the evening); the evening sheet is there, and the answer has today in it (green); a new line stops Gopi for a moment (green). Each stays for at least 3 s.
No message may speak of Vasu, minutes, the desk, the box or a card.
Everything that can be chosen is explained in the types `rows`, `columns`, `warehouse`, `etl` (evening) and `stream`.

## Ideas for the code (the Builder decides)

- Backend ("Mainly used here"): rides in memory. `POST /rides` saves one row, `GET /report?by=colour` answers from a second store that keeps one array for each column. A small job copies the finished rides. No package is needed.
- Frontend ("Small part"): the page starts a ride with `POST /rides`, and shows the report from `GET /report?by=colour` with "Data until ...".
- DevOps ("Important part"): PostgreSQL (`CREATE MATERIALIZED VIEW`, `REFRESH MATERIALIZED VIEW`) and ClickHouse (`ENGINE = MergeTree`, `ORDER BY`), or Amazon Redshift (`COPY`). "Which type?" does not have to be there. If it is, `rows`, `columns` and `summary` fit best.

## Facts

Read on the page itself. The sites of AWS (aws.amazon.com), Google Cloud, Databricks, ClickHouse, Snowflake, Oracle and IBM are blocked here. Where the page of a tool is on GitHub, it was read there.

| Fact | Page |
|---|---|
| OLTP systems process and store many single transactions. Adding up over millions of rows needs very much power there, is slow, and can slow down or block others. The usual way: keep a window of time in the OLTP system and move old data to a data mart or data warehouse. | https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/online-transaction-processing |
| OLAP: sums over large amounts of data, made for reading. Data is copied there from OLTP systems. Sums made before give a big boost. | https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/online-analytical-processing |
| Transactional queries read and write just a few rows. In a row database, other columns are loaded too, although the query does not need them. In a column database only the needed columns are read, but single rows are harder to put together again. | https://clickhouse.com/docs/intro, read in `ClickHouse/clickhouse-docs`, `docs/intro.md` |
| A columnstore keeps data column by column, and packs it by 10 times in typical cases. It is the preferred format for a data warehouse. | https://learn.microsoft.com/en-us/sql/relational-databases/indexes/columnstore-indexes-overview |
| Loading many rows at once is the best way into a columnstore. Small inserts first go to another place and are moved later. | https://learn.microsoft.com/en-us/sql/relational-databases/indexes/columnstore-indexes-data-loading-guidance |
| Packing is poor when rows are added one at a time. | https://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-multi-row-inserts.html |
| A materialized view saves its result. It is much quicker, but not always current, and must be refreshed. | https://www.postgresql.org/docs/current/rules-materializedviews.html |
| Amazon Redshift has them too, with a result that is calculated before. | https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-overview.html |
| ETL: take data from many places, change it by rules with an engine of its own, load it. ELT: the change happens in the target, with its power, so the target must be strong enough. | https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl |
| A data lake keeps data in its first form: tables, JSON, images, sound, video. Form when it is read, not when it is written. Lower storage cost. Without a catalog it becomes a data swamp. Many small files make extra work. | https://learn.microsoft.com/en-us/azure/architecture/data-guide/scenarios/data-lake |
| A lakehouse has ACID transactions, checks of the form and a catalog on top of files in open formats, for reports and for AI. | https://learn.microsoft.com/en-us/azure/databricks/lakehouse/ |
| Small files are joined (compaction). | https://learn.microsoft.com/en-us/azure/databricks/delta/optimize and `apache/iceberg`, `docs/docs/maintenance.md` |
| In the first layer everything is stored exactly as it arrives. | https://learn.microsoft.com/en-us/fabric/onelake/onelake-medallion-lakehouse-architecture |
| Streaming: data is processed within a short time after it is made (near real-time). | https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion.html |
| An index that has every needed column makes reading the table unnecessary. (`rows`, What it costs) | https://www.postgresql.org/docs/current/indexes-index-only-scans.html |

Not read on an official page, because the sites are blocked: that a data mart is a small part of a warehouse for one team, and that marts can disagree. AWS (https://aws.amazon.com/what-is/data-mart/) and Oracle (Data Warehousing Guide) say so in the search results that were seen. Also not read: that Snowflake has materialized views, that BigQuery keeps data in columns, and what dbt does. All three are well known.

Things that are simpler than in real life, on purpose:
- Sudha and Gopi do one thing at a time. The words of step 2, `elt` bad and `stream` bad say "in our picture" and say what a real one does.
- 12 to 17 rides stand for millions. With so few rows a real report would be ready at once.
- Reading a line of five cells takes exactly five times as long as one cell. Real databases read blocks, and columns are packed, so the difference is often much bigger.
- A new ride in strips takes 3 s. In a real column database the new row first waits in a small extra place, but the work is still there.

For the checks: in `viewWords`, "line" is used in both views ("Line by line" is a name), and "cycle" too. Good words for the shop are Sudha, Gopi, Vasu, book, strip, sheet, desk, box, and for the computer database, row, column, warehouse, report, file, request. In `summary` In real life, Shop has "medal table", and `elt` In real life has "shopping app", so do not use "table" or "shop" without a word limit.

## Problems of the Story checker, round 1

1. `content.js` recap, "Tools people use" (en, ta). Rule 7 Facts. "For a data lake: **file storage such as Amazon S3**". S3 is object storage. The topic `object-storage` teaches this difference: its step 3 names shared drives "file storage", step 5 names "object storage", and its recap says "Amazon S3 ... are object storage". The learner gets the opposite here.

2. `content.js` recap, "You may not need it when" (en, ta). Rule 7 Facts. "If **reports are only a little too slow**, a read replica from the Replication topic can be enough." A replica has the same rows in the same row storage, so one report still reads every row and takes about as long. What it helps with is the app, because the report no longer disturbs it. The sentence promises the wrong thing.

3. `types.js` `lakehouse`, computer: good day, gain, real life (en, ta). Rule 7 Facts. "This lake has a list that names every file in it ... the same list leads to the photo", "The list also makes sure that a change is there completely or not at all", "keeps the videos and the scores ... **Delta Lake and Apache Iceberg are popular for such lists**".
   - Delta Lake and Iceberg list only the data files of one table, not loose photos or videos (Iceberg `format/spec.md`, Delta `PROTOCOL.md`).
   - A catalog finds the loose files. In Databricks, tables govern tabular data and "volumes" govern the other files (learn.microsoft.com/azure/databricks/volumes).
   - "Completely or not at all" is true for the tables, not for the photos. Two different things are taught as one list.

4. `types.js` `elt`, computer, gain against real life. Rule 7 Facts, and two sentences that contradict each other. Gain: "**No extra program is needed for the cleaning**" ("Clean panna innoru program vendam"). Real life of the same type: "Many people do this step with a **tool called dbt**". What is true is that no separate engine is needed, because the cleaning runs inside the warehouse.

5. `types.js`, group "How does the new data get there?", and "Try it yourself". Rule 1: "Every type offered in 'Try it yourself' must be explained in the types section."
   - Try it offers "in the evening, or each at once (**batch**, streaming)". The word "batch" is nowhere in `types.js`.
   - The plan says that `etl` explains it, but `etl` explains the cleaning. `elt` and even `stream` can be combined with either. The choice "batch" has no type that names it, and no gain, cost or "choose it when".

6. Plan, "Try it yourself", with lines and evening. Rule 1: the picture must match its words all the time. The last answer never comes.
   - The question at 25 over 12 whole lines ends at 37. Only then are the 4 lines written, until 41. The question of 39 then needs 16 s, until 57. The loop ends at 46.
   - With "lines, each at once" the question at 25 also takes 16 s, until 41, so the one at 39 is cut too.
   - With many children it is 17 lines, which is longer still.

7. Plan, "Try it yourself", with strips and evening. Lesson: "A live message that is gone before it can be read", and the plan's own "Each stays for at least 3 s". The answer to the question at 39 comes at 45.4 (16 rides x 0.4 s), or at 45.8 with many children. The loop ends at 46. The answer Pink and the green message "the answer has today in it" are seen for 0.6 s or 0.2 s.

8. Plan, "Times": "Write a line into the big book: 1.0 s, **in lines and in strips**". Rule 1 (picture and words), and the lesson "if people can do something in one step but not in another, the words must say why".
   - `columns` bad shows and says that writing one ride into strips takes much longer: 3.0 s, against 1.2 s in a line.
   - `columns` cost says "Saving or changing one row at a time is slow".
   - In steps 3, 5 and 8 and in `stream` good, one ride goes into five strips in 1.0 s, as quickly as into one line, and in `stream` even one single line at a time. The picture shows no cost of strips there, and no words say why.

9. Plan, "Times" against step 2 and "Try it yourself". The numbers contradict each other. "A question reads the lines that are **finished** when it begins", but in step 2 Sudha reads **14** lines from 4.9 to 18.9. Two of them, H and N, are not finished: they get their hours only at 20.1 and 21.3. "Sudha: she reads from 6 to about 20" also counts two open lines. By the plan's own rule both would take 12 s. The Builder cannot follow both.

10. Plan, `stream` bad: "The answer comes at **15.0**, not after 4.8 s". H's line arrives at 6.2 and is written until 7.2, so the reading begins at 7.2 with 13 finished rides. That is 5.2 s of reading and 3 stops (10.5, 11.7, 12.9), so 15.4. 15.0 is right only if 12 rides are read. Then the line that he has just written is left out, against the rule in "Times".

11. Steps 2 and 3, the order of the days. "Is the story good?": does each step follow from the one before? Step 2 plays on **Day 4**, with H and N already in the book. Step 3 says "In the evening ... **The next day** he asks his own book", but it begins on the evening of **day 3**, without today's lines, and then the sign says **Day 4** again. The learner sees Day 4, then an evening, then "the next day", which is Day 4 again.

12. Steps 7 and 8, the second shop and the desk. Lesson: "What was introduced in one step ... stays in the later steps, or the words say why not."
   - Step 6 brings a second shop with Vasu (a second app) and the desk (ETL). In step 7 the big book has 16 rides, not the 17 of step 6: Vasu's two rides are gone and K's ride is back.
   - In step 8 only Sudha's shop is there, and her sheet goes straight up, without the desk. The words do not say why.
   - Step 8, computer, says "**as in our picture**: small requests go to **one** database", but step 6 has two.

13. Step 7 against `lake` good. Two sentences about the same box contradict each other. Step 7, computer: "**Only the day** is written on them." `lake` good, computer, with "the things of step 7": "Each file has its day **and its kind** on it, so only the bills are opened." The plan puts only "Day 1" below each thing, so the learner cannot see "its kind on it" either.

14. `types.js`, Tanglish. Rule 3: natural Tanglish, and spelling.
   - `stream` gain, shop: "big book **la-um** iruku". All other topics, and this file too ("shop layum"), write "layum".
   - `warehouse` bad, shop and computer: "yaar helmet eduthanga **nu-um** Sudha ezhudhuranga / app save pannudhu". A friend says "nu kooda". "nu-um" is glued on from the English "also".

**What I checked, and where I saw it**

- **Data mart** (a part of a warehouse for one team; marts can disagree): I opened Wikipedia, "Data mart", which says both. IBM, Oracle and Databricks say the same, but I saw those only in search results.
- **Snowflake materialized views**: I opened Snowflake's own Terraform provider documentation on GitHub (`snowflake_materialized_view`, `CREATE OR REPLACE MATERIALIZED VIEW`). I saw docs.snowflake.com only in search results.
- **BigQuery stores by column**: I opened Google's `spark-bigquery-connector` README on GitHub ("backed by a columnar datastore"). I saw the storage overview page only in search results.
- **dbt** (transforms raw data inside the warehouse): I opened the dbt introduction page and README on GitHub.
- All four facts are right as they are written, except the contradiction in problem 4.
- **Types**: all 10 are commonly used and really different. Leaving out the star schema and HTAP is right. Only batch is missing (problem 5).
- **Numbers**: I calculated the sums and the lines of children with my own script. The sums, who leaves, the longest waits and the end times are right, except for problems 6, 7, 9 and 10.
- **Paths and sizes**: I checked these by hand from the plan's numbers, wide and phone. I found nothing over a name or a person, and nothing under the buttons. I did not measure the word widths in a browser again.
