State: passed
Round: 3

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
| Red face after 4 s, leaves after 6 s | "failed" | only children who want a new cycle leave. Who brings one back waits with a red face |
| Gopi at the top | the report, a page with a chart, name "Report" | above him nothing. At his right a bubble with the question |
| The board beside him: one bar for each colour, size or day, with the hours | the result of the report | the bars grow while he reads. In step 2 the answer comes back on the slip, so the bars come all at once |
| The slip with "?" from Gopi to Sudha and back | the query and its result | step 2 and "Try it yourself" with Sudha as the reader |
| The big book, title "Big book", above the shop book | "Data warehouse" | from step 3 on. In lines it looks like the shop book. In strips: five strips one below the other, with their name at the left: Day, Name, Colour, Size, Hours |
| A sheet that goes up at the left | the copy of the new rows | the lines appear in the big book only after the sheet is there |
| Yellow behind a cell | the cell that is read or written now | cells that were read stay light yellow until the answer is there. The learner can count them |
| The sign "Day 4" or "Evening" at the top left, dark blue in the evening | the same | |
| Vasu, from step 6 on, at the right below his book | "App 2" (in `mart` "Repairs") | |
| The small desk between the two shop books, title "Desk" | "ETL" | step 6 and `etl` |
| The big box in the place of the shop book, title "Big box", up to 12 things with "Day 1" below | "Data lake" (in `elt` "Raw data") | photo, drawing, letter, bill, sheet, each with a picture that is easy to know. In Computer view the same as files with a folded corner, and the kind stands on it: "Photo" 37, "Bill" 19, "Drawing" 51, "Letter" 37, "Rides" 33. So both views show the day and the kind |

Steps 1 and 2 have no big book. In its place is a sign "Cycles for rent" with three cycles, in both views.

## The rides

| Day | Name, colour, size, hours |
|---|---|
| 1 | A Blue S 2, K Pink S 2, R Blue L 3, T Green L 2 |
| 2 | N Green S 1, A Blue S 1 |
| 3 | P Blue L 3, K Pink S 3, D Green L 2, R Blue S 1, T Pink L 1 |
| 4, calm | H Pink L 5, N Green S 1, A Pink S 3 |
| 5, shop 1 | K Pink S 4 |
| 5, shop 2 (Vasu) | E Green L 60 minutes, U Green S 60 minutes |
| 4, busy, only in "Try it yourself" | H Pink S 2, N Pink L 3, A Green S 1, K Pink S 2, E Blue S 1 |

Which day it is: steps 1 and 2 play on day 3 (the shop book has the 6 lines of days 1 and 2). Step 3 begins on the evening of day 3 and goes on with day 4. Steps 4 and 5 are day 4, step 5 with its evening. Steps 6 and 7 are the evening of day 5.
Step 8 is some weeks later, as the words say: the strips show the newest part, "Day" 11, 12 and 13 with the same rides as days 1 to 3, and today is day 14 with the busy rides.

Sums that the simulation must really add up:

| Days | Rides | Colour | Size | Day |
|---|---|---|---|---|
| 1 to 2 | 6 | Blue 6, Pink 2, Green 3 | | |
| 1 to 3 | 11 | Blue 10, Pink 6, Green 5 | Small 10, Large 11 | 9, 2, 10 |
| 1 to 4 | 14 | Blue 10, Pink 14, Green 6 | Small 14, Large 16 | 9, 2, 10, 9 |
| 1 to 5 | 17 | Blue 10, Pink 18, Green 8 | | 9, 2, 10, 9, 6 |
| 1 to 5, minutes as hours | 17 | Blue 10, Pink 18, Green 126 | | |
| 1 to 3 and busy 4 (also 11 to 14) | 16 | Blue 11, Pink 13, Green 6 | | 9, 2, 10, 9 |

So day 4 changes the winner from blue to pink. This is the idea of step 5. The strips never have more than 17 rides.

## Times, the same in every scene

New line in the shop book: 1.2 s. Hours into a line: 1.2 s. Read one cell: 0.2 s, so a whole line 1.0 s and one ride in two strips 0.4 s. A sheet on its way 1.0 s, a slip 0.6 s, one single line on its way 0.8 s.

Writing into the big book is **not** the same in lines and in strips:
- In lines: 1.0 s for each ride.
- In strips, one ride alone: 0.6 s for each of the five strips, so **3.0 s** (`stream`, and the same in `columns` bad, where Sudha uses strips).
- In strips, a whole sheet: strip after strip, 0.8 s each, so **4.0 s** for 1 to 5 rides together. All cells of the sheet in one strip light up at once. The words of step 5, `batch` and `stream` bad say this. So a sheet is quick, and single rides are slow, as in a real column store.

Which lines a question reads: **every line that is in that book when it begins**. In the shop book also the lines of cycles that are still out. Their hours are empty and count as 0. The big book gets only finished rides. A line that is written has priority over reading (only in `stream`), and a question that has begun does not read lines that came later.
One hour of riding is 3 s after the child **reached** the line (after a longer wait a child is back at least 0.5 s after it got the cycle). Children walk and ride 160 units in a second. A red face comes after 4 s, and a child who wants a cycle leaves after 6 s, the same in every scene.
All numbers were calculated with a script. In steps 1 and 2, with the calm and the busy children, in `rows` good and `columns` bad, every child was moved by up to 0.3 s in both directions, 300 times: the same children left each time, and the largest line changed by one at most.

The moments below are when a child is at the line, "name hours".
- **Calm** (day 4): H 5 at 1, N 1 at 3.5, A 3 at 8.6. Back at 16, 6.5, 17.6. One at a time, done at 18.8.
- **Busy**: H 2 at 1, N 3 at 2.5, A 1 at 4, K 2 at 5.5, E 1 at 8.6. Never more than three, longest wait 2.3 s, done at 15.1.

## Steps

| Step | The one new idea | What moves in the shop | In the computer | True all the time |
|---|---|---|---|---|
| 1 | Daily work needs one line | Loop 22 s, day 3. P 3 at 1, K 3 at 2.8, D 2 at 4.6, R 1 at 13.4, T 1 at 15.6. The book has 6 lines, five are added. Done at 19.8. No Gopi | One row for each request. OLTP | For each child only one line lights up. Never more than two, longest wait 0.6 s. Nobody leaves |
| 2 | A big question needs all lines | Loop 28 s, day 3. P 3 at 0.6, K 3 at 2.3, D 2 at 3.7, then E at 5.6, U at 6.6, S at 7.6, R 1 at 14.6, T 1 at 20.6. Gopi's slip leaves at 4.4. Sudha reads 9 lines from 5 to 14 (6 old ones, and three of cycles that are out). E leaves at 11.6, U at 12.6, S at 13.6. P, D and K come back in this time and wait. Up to six in the line. 14.6 the answer: Blue 6, Green 3, Pink 2. All are served at 24.8 | Every row lights up. OLAP | From 5 to 14 no child is served. Every line lights up once, from first to last. Exactly three give up, always in this time |
| 3 | A place of its own for big questions | Loop 29 s. The evening of day 3, the big book has days 1 and 2 in lines. 0.5 the sheet goes up, 1.5 to 6.5 five lines. 7 the sign "Day 4". Calm children, all times + 7 (H 8, N 10.5, A 15.6), done at 25.8. 10 to 21 Gopi reads 11 whole lines: Blue 10 | Data warehouse | While Gopi reads, never more than two are at Sudha's, and nobody leaves. He needs 1 s for each line, as Sudha in step 2 |
| 4 | Column storage | Loop 31 s, day 4, calm children. 1 to 12 he reads 11 lines, 55 cells. 13 to 17 the lines turn into strips, one strip after the other. 18.5 to 22.9 the same question, 22 cells. 24 to 28.4 "Which size?", 22 cells | "Cells read": 55, then 22 | After 17 three of the five strips stay white in each question. Both times the same answer. The shop book keeps its lines |
| 5 | The copy is as old as last evening | Loop 43 s, day 4, calm. 19.5 to 23.9 the question: Blue 10. 25 "Evening", 25.5 to 26.5 the sheet, 26.5 to 30.5 three rides, strip after strip. 32 to 37.6 the same question over 14 rides: Pink 14 | Batch | Before 26.5 no ride of day 4 is in the big book, and the shop book has all three from 18.8 on |
| 6 | Two sources, two ways to write | Loop 41 s, evening of day 5. The big book has 14 rides. Shop 1 has K, shop 2 has E and U with 60. 0.5 to 2 the sheets go to the gap in the middle and up, Sudha first, Vasu 0.6 s later. 2.6 to 6.6 three rides as they are. 8 to 14.8 the question over 17 rides: Green 126, Pink 18, Blue 10. Green's bar goes to the end of its place, and gets a red mark. 16.5 the two rides of Vasu are crossed out, 17.5 they are gone. 18 the desk appears. 18.5 Vasu's sheet goes to the desk, 20 to 22.4 each 60 becomes 1 (1.2 s each), 22.6 up, 23.6 to 27.6 two rides. 29 to 35.8 the question: Pink 18, Blue 10, Green 8 | Two databases, "ETL" | After 17.5 no number in the strip of hours is above 5. No children in this step |
| 7 | A place for things that fit into no strip | Loop 28 s, evening of day 5. The strips have the 17 rides of step 6, also Vasu's. The box has eight things: photo and bill of day 1, drawing, letter and photo of day 2, photo and bill of day 3, photo of day 4. 0.5 Sudha's photo of day 5 goes up to the big book, 1.5 to 2.5 a red cross, "No strip" ("No column"), 3.5 it is down again and goes into the box. 4.8 a bill from Sudha, 6 a drawing from Vasu. 7.5 to 14.3 "Which day?": 9, 2, 10, 9, 6. 15.5 "Why Day 2?", the big book gets a red cross for 1.5 s. 17 to 20.6 he opens drawing, letter, photo of day 2, 1.2 s each. The photo with the rain is big beside him until 27 | Data lake | Only things of day 2 are opened. Nothing in the box is changed |
| 8 | Where you meet it | Loop 33 s, some weeks later, busy children, only Sudha's shop. 1.5 to 5.9 "Which colour?", 7.5 to 11.9 "Which size?" over 11 rides. 16.5 "Evening", 17 to 18 the sheet, 18 to 22 five rides, strip after strip. 23.5 to 29.9 "Which day?" over 16 rides | Payment app, only in the words | Never more than three at Sudha's. Nobody leaves. Vasu and the desk are not there, and the words say why: his shop is closed, and Sudha's sheet has hours already |

The steps fit together: the big book stays in strips from step 5 on. The shop book has all days up to today in steps 1 to 5 and 8 (in step 8 from day 11), and only today's page in step 6 and `warehouse`.

## Types

In all scenes at home the big book has strips, except in `rows` bad. The words do not speak of children where the table says "calm". They are there, as on every day.
Left out on purpose: a star schema (a way to arrange tables inside a warehouse, not another place or another way to bring data), one database for both kinds of work (HTAP, not yet common), a read replica (its own topic, named in the recap), reverse ETL.
`etl` and `elt` say when the data is cleaned. `batch` and `stream` say when it comes. Both can be combined.

| Type and day | The one idea | What moves (both views) | True all the time |
|---|---|---|---|
| `rows` good | One line for one ride | Loop 24 s. No Gopi. H 5 at 1, N 4 at 2.8, A 4 at 4.6, K 3 at 6.4, E 3 at 8.2. Three or four at the counter at most, longest wait 2.4 s, done at 20.8 | One line lights up for each child. Nobody leaves |
| `rows` bad | Whole lines for one thing | Loop 27 s, calm. The big book in lines. 1 to 12 "Which colour?", 13 to 24 "Which size?". "Cells read" 55, "Needed" 22 | Every line lights up fully. The cells that nobody needs turn grey |
| `columns` good | Two strips for one question | Loop 21 s, calm. 1 to 5.4 colour, 7 to 11.4 size, 13 to 17.4 day | Three strips stay white in each question |
| `columns` bad | One ride in many strips | Loop 32 s. No Gopi and no big book. The shop book in strips. The same children as in `rows` good. A new ride takes 3.0 s (strip after strip, the place for the hours stays empty), a return 2.4 s (the name strip, then the hours strip). Up to five wait or are served, all are done at 28 | Nobody leaves (longest wait of a new child 4.8 s), but red faces are seen: a child who brings a cycle back waits up to 8.4 s |
| `summary` good | Add up one time | Loop 26 s. Evening of day 4, no children. 0.5 the sheet, 1.5 to 5.5 three rides, 6 to 11.6 he adds up 14 rides, and the board gets a nail and the title "Card" ("Saved result"). 13 "Day 5". 14, 17, 20, 23 "Which colour?", 0.6 s each | After 11.6 no strip lights up |
| `summary` bad | Another question | Loop 18 s. No children. The card is there, from days 1 to 4. 1 "Which colour?" 0.6 s. 4 "Only Day 1": the card gets a red cross, 5 to 13.4 he reads three strips (42 cells): Blue 5, Pink 2, Green 2 | The card has only three numbers |
| `warehouse` good | All days in one place | Loop 23 s, calm. The shop book has only one page, for day 4. The big book has days 1 to 3. 2 to 6.4 day, 9 to 13.4 colour, 16 to 20.4 size | No line of days 1 to 3 is in the shop book |
| `warehouse` bad | A new thing has no strip | Loop 20 s, evening, no children, no Vasu. The page of shop 1 (day 4, three lines) has a sixth cell with a tick or a dash. 0.5 the sheet goes to the middle, 2 its part "Helmet" stays there with a red cross and "No strip" ("No column"), the rest goes up at 2.6. 3.6 to 7.6 three rides. 10 "Helmets?", all strips stay white, 11 "No answer" until 19 | The part "Helmet" never goes up |
| `mart` good | A small copy for one | Loop 24 s. No shop book. The small book has two strips, Size and Hours, and stands below the big one. 0.5 a copy goes down, 1.5 to 3.1 two strips are filled. Gopi asks colour, day, size at 5, 10.5, 16, 4.4 s each. Vasu asks "Which size?" at 7 and 13.5, also 4.4 s each | Vasu begins at once each time, also while Gopi reads |
| `mart` bad | Two copies that do not agree | Loop 16 s. 1.5 to 2.5 Gopi changes P's 3 into 1 in the big book. 4 to 8.4 both ask "Which size?". Gopi: Small 10, Large 9. Vasu: Small 10, Large 11. A red "?" between the boards | The small book has the 3 until the end |
| `lake` good | Everything goes in, a new question later | Loop 17 s, evening. The things of step 7, in the same way three of day 5 at 0.5, 1.7, 2.9. 6 "What broke?": he looks at the outside of the things, the bills get a yellow edge, 7.2 to 10.8 he opens the three bills (days 1, 3 and 5): Chain 2, Brake 1 | Only bills are opened |
| `lake` bad | Nothing is written on the things | Loop 18 s. Ten grey parcels without a day and without a kind. 1 to 13 he opens all ten, 1.2 s each: three are bills, chain, chain and "?". The board: Chain 2, ? 1 | No parcel has a name. All ten are opened |
| `lakehouse` good | One list for all | Loop 16 s. In the place of the big book the list, in the place of the shop book the box with ten things: the rides of days 1 to 4, a photo of each day, bills of days 1 and 3. In the list the four entries of the rides stand together in a frame (Computer view: "Table: rides", the others under "Files"). 1 "Which colour?": the frame lights up, 1.6 to 5.6 four sheets, 1 s each: Pink 14. 8 "Why Day 2?": one entry, 8.6 to 9.8 one photo | A thing is opened only after its entry is lit. No photo is in the frame |
| `lakehouse` bad | Too many small sheets | Loop 25 s. Eleven small sheets, one for each ride of days 1 to 3, and eleven entries. 1 to 12 all eleven, 1 s each: Blue 10. 14 to 16 they come together, three sheets, three entries. 18 to 21 the same question, three sheets | Before 14 eleven things, after 16 three. The same answer |
| `etl` good | Clean before it goes in | Loop 22 s, evening. The two shops of step 6. 0.5 both sheets to the desk, 2 to 4.4 two times 60 to 1, 4.6 up, 5.6 to 9.6 three rides, 11 to 17.8 the question: Pink 18 | No number above 5 is ever in the big book |
| `etl` bad | What was left out is gone | Loop 17 s, evening of day 5, desk, both sheets with hours already. The strip Name is empty for all 14 rides. At the desk the names of the new sheets get a line through them at 2 to 3, 3.2 up, 3.6 the sheets on the desk fade into a bin. 4.2 to 8.2 three rides. 10 "How many children?": only the strip Name lights up, 11 "No answer" | No letter is ever in the strip Name |
| `elt` good | The first sheets stay | Loop 25 s, evening of day 5. The box "First sheets" with four sheets, days 1 to 4. 0.5 two sheets of day 5 go in as they are. 2.5 to 4.9 he makes 1 of each 60, on a page in the place of the photo of step 7, 4.9 to 8.9 three rides, without names. 10 "How many children?", the strip Name is empty, 11 to 14.4 he fills it from the sheets, each sheet lights up, 15 to 18.4 he reads it: 10 | The sheets never leave the box, and the 60 stays on them |
| `elt` bad | The cleaning takes time at home | Loop 22 s, evening. The six sheets are in the box. 1 to 3.4 he cleans, 3.4 to 7.4 he writes three rides. 2 "Which colour?" comes, the bubble has a clock, 7.4 to 14.2 he reads: Pink 18. The board stays empty until 7.4 | Between 2 and 7.4 no strip is read |
| `batch` good | All together, strip after strip | Loop 28 s, day 4, calm. 2 to 6.4 "Which colour?", 8.5 to 12.9 "Which day?". 20 "Evening", 20.5 to 21.5 one sheet, 21.5 to 25.5 the three rides: all days, all names, all colours, all sizes, all hours, 0.8 s each | Before 21.5 nothing is written. Each strip lights up one time while he writes |
| `batch` bad | The answer for today comes too late | Loop 45 s, day 4, calm. 19.5 "Only today?" ("Day 4" below it), 19.5 to 21.7 the strip Day, there is no 4: "No answer". 25.5 "Evening", 26 to 27 the sheet, 27 to 31 three rides. 32 to 40.4 three strips, 42 cells: Pink 8, Green 1 | Before 27 no 4 is in the strip Day, but three lines of day 4 are in the shop book from 18.8 on |
| `stream` good | Today is there already | Loop 36 s, calm. After each return the line goes up alone, there after 0.8 s: 8.5, 18 and 19.6. Written in 3.0 s each, strip after strip, the last one until 24. 25 to 30.6 the question over 14 rides: Pink 14 | It is never evening. After 24 the big book has the same rides as the shop book |
| `stream` bad | Many small trips | Loop 28 s, day 4. H 1 at 1, N 2 at 3, A 1 at 5.5, K 1 at 7, E 1 at 10.2. The question at 4 over 11 rides. Lines arrive at 6.2, 10.5, 11.7, 12.9 and 15.8. He reads 4 to 6.2, writes to 9.2, reads to 10.5, writes four rides to 22.5, reads to 23.4. So 19.4 s, not 4.4 s | He never reads and writes at the same time. Lines that wait lie one on top of the other at the end of the lane |

## Sizes

Phone box 380 x 460, wide box 860 x 480. The corner from x 282 to 380, y 0 to 121 stays empty on the phone, because Pause and Restart lie there. All words have size 14, weight 600. Their widths were measured in Chrome in the font of the site.
Checked with a script for both boxes and both views: nothing overlaps, nothing is outside or under the buttons, and no path goes over a person, a name or another thing.

| Thing | Phone | Wide |
|---|---|---|
| Sign "Day 4" 35, "Evening" 48 | x 2 to 50, y 4 to 20 | x 20 to 76, y 10 to 26 |
| Gopi, name below ("Gopi" 28, "Report" 42) | x 30 to 58, y 24 to 70. Name middle x 44, y 72 to 88 | x 234 to 270, y 16 to 76. Name middle x 252, y 78 to 94 |
| Bubble ("Which colour?" 85. "How many children?" is 123, so on the phone on two lines, "How many users?" in Computer view too. "Only today?" 72) | x 68 to 170, y 8 to 60 | x 100 to 224, y 14 to 64 |
| The photo of step 7 and `lakehouse` good | x 68 to 170, y 64 to 118 | x 100 to 224, y 72 to 146 |
| Board: heading ("Hours by colour" 97), up to four bars of 20, or five of 18. Name 36, bar at most 40, number 21 | x 174 to 280, y 8 to 118 | x 20 to 262, y 154 to 280 |
| Big book: title ("Data warehouse" 99). In `lakehouse` the title is "List of the box" 89, in Computer view "Catalog" 47 | x 26 to 166, y 126 to 142 | x 300 to 460, y 8 to 24 |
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
- Into the box: from Sudha (or Vasu) along y 398 (wide 408) to the column, then up. The upper row is filled first. A thing for the lower row stops there. Things of day 5 in step 7 and `lake` good are in places 9, 10 and 11, in the lower row. In `elt` good the sheets of days 1 to 4 are in places 1 to 4, Vasu's new one goes to place 5 and Sudha's to place 7, the first of the lower row.
- Things that are opened stay in the box and get a yellow edge.
- The 22 cells that are written in `mart` good light up in the small book. Nothing flies from cell to cell.

Live numbers: waiting, gave up (failed), cells read. In `lake` and `lakehouse`: things opened.

## Try it yourself

Scene: always day 4 and then its evening, then day 4 begins again. The big book has days 1 to 3. The numbers "gave up" and "cells read" go on. At the start: Sudha reads the big question, few children, the big book is in lines, new lines go up in the evening.
Gopi asks "Which colour?" at 3.2 and at 25. The loop has **no fixed length**. With "in the evening", the sign changes 4 s after the second answer, the sheet needs 1 s, he writes, 1 s later he asks a third time. The loop ends **6 s after the last answer**, so each answer stays for at least 6 s.

All ten combinations, calculated:

| Who, how, when | Children | First answer | Second answer | Evening, sheet there, written | Third question and answer | Loop |
|---|---|---|---|---|---|---|
| Sudha | few | 4.7 to 17.7, 13 lines. A leaves at 14.6 | 25.6 to 38.6 (slip 0.6 s back), today is in it: Pink 11, Blue 10 | none | none | 45.2 |
| Sudha | many | 3.8 to 16.8, 13 lines. A leaves at 10, K at 11.5, E at 14.6 | 25.6 to 38.6: Pink 11, Blue 10 | none | none | 45.2 |
| Gopi, lines, evening | few | 14.2 Blue | 36 Blue | 40, 41, 44 | 45 to 59 Pink 14 | 65 |
| Gopi, lines, evening | many | 14.2 Blue | 36 Blue | 40, 41, 46 | 47 to 63 Pink 13 | 69 |
| Gopi, lines, at once | few | 15.2 Blue | 39 Pink 14 | none | none | 45 |
| Gopi, lines, at once | many | 19.2 Blue | 41 Pink 13 | none | none | 47 |
| Gopi, strips, evening | few | 7.6 Blue | 29.4 Blue | 33.4, 34.4, 38.4 | 39.4 to 45 Pink 14 | 51 |
| Gopi, strips, evening | many | 7.6 Blue | 29.4 Blue | 33.4, 34.4, 38.4 | 39.4 to 45.8 Pink 13 | 51.8 |
| Gopi, strips, at once | few | 7.6 Blue | 30.6 Pink 14 | none | none | 36.6 |
| Gopi, strips, at once | many | 7.6 Blue | 31.4 Pink 13 | none | none | 37.4 |

With Sudha the sums are smaller, because the children who left had no ride. Rides that go up at once arrive at 8.5, 18, 19.6 (few) or 9, 10.2, 13.5, 14.7, 15.9 (many). In strips the last one is written until 24 in both cases, before the second question. The first answer never has today in it, because no cycle is back yet when he begins.

| The learner can | What breaks | How to fix it |
|---|---|---|
| Who answers the big question: Sudha in the shop, Gopi at home (the database of the app, the data warehouse) | Sudha: children wait, one leaves, with many children three leave | Gopi at home: nobody leaves |
| Children: few (calm) or many (busy) | see above | |
| The big book: lines or strips (row storage, column storage). Only when Gopi answers | Lines: 11 to 16 s for each answer | Strips: 4.4 to 6.4 s |
| New lines go up: in the evening, or each at once (batch, streaming). Only when Gopi answers | Evening: the second answer is still Blue, but the shop book already says Pink | At once: the second answer is Pink. In strips each new line takes him 3 s, so he works much more |

The answer to the question in the words: Gopi at home, strips, each line at once.
A changed control starts the loop again at its beginning.

Live messages that are needed: all good, quick and with today (green, from the second answer until the end, at least 6 s); Sudha reads the whole book, and children wait or leave (red, let Gopi answer; from the first question until the last child who waited is served, at 20.1 or 19.2);
no child is here now, but somebody gave up while Sudha read the whole book (red, let Gopi answer; from then until she begins to read again at 25.6); Sudha reads the whole book again, nobody is here now, but a child who came would have to wait (red, let Gopi answer; from 25.6 to 38.6); the answer is there and has today in it, but it took long, and somebody gave up before (red, let Gopi answer; from 38.6 until the end at 45.2). In Computer view the same with requests that failed. With few children it is one child, so these messages must not give a number or must use the real one; nobody waits, but the answer takes long, because he reads whole lines (red, strips); the answer is quick, but today is not in it yet (red from the second answer until the third question, "each at once", or wait for the evening); the evening sheet is there, and the answer has today in it (green, from the third answer until the end, 6 s); Gopi writes a new line into strip after strip (green, at once 3 s). Each stays for at least 3 s.
No message may speak of Vasu, minutes, the desk, the box or a card.
Everything that can be chosen is explained in the types `rows`, `columns`, `warehouse`, `batch` and `stream`.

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
| Loading many rows at once is the best way into a columnstore. Small inserts first go to another place and are moved later. | https://learn.microsoft.com/en-us/sql/relational-databases/indexes/columnstore-indexes-data-loading-guidance (also for `batch`) |
| Packing is poor when rows are added one at a time. | https://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-multi-row-inserts.html |
| A materialized view saves its result. It is much quicker, but not always current, and must be refreshed. | https://www.postgresql.org/docs/current/rules-materializedviews.html |
| Amazon Redshift has them too, with a result that is calculated before. | https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-overview.html |
| ETL: take data from many places, change it by rules with an engine of its own, load it. ELT: the change happens in the target, with its power, so the target must be strong enough. | https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl |
| A data lake keeps data in its first form: tables, JSON, images, sound, video. Form when it is read, not when it is written. Lower storage cost. Without a catalog it becomes a data swamp. Many small files make extra work. | https://learn.microsoft.com/en-us/azure/architecture/data-guide/scenarios/data-lake |
| A lakehouse has ACID transactions, checks of the form and a catalog on top of files in open formats, for reports and for AI. | https://learn.microsoft.com/en-us/azure/databricks/lakehouse/ |
| Iceberg and Delta Lake keep a list of the data files of one **table**. Loose photos and videos are not in it. The catalog knows both: tables, and "volumes" for all other files. | `apache/iceberg`, `format/spec.md`, and https://learn.microsoft.com/en-us/azure/databricks/volumes/ |
| Amazon S3 is object storage. | https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html |
| A data mart is a part of a warehouse for one team, and marts can disagree. | https://en.wikipedia.org/wiki/Data_mart (no official page can be opened here) |
| Snowflake has materialized views. | `snowflakedb/terraform-provider-snowflake`, `docs/resources/materialized_view.md` |
| BigQuery keeps its data in columns. | `GoogleCloudDataproc/spark-bigquery-connector`, README |
| With dbt you write the steps as `select` statements, and they become tables and views in the warehouse. | `dbt-labs/dbt-core`, README |
| Small files are joined (compaction). | https://learn.microsoft.com/en-us/azure/databricks/delta/optimize and `apache/iceberg`, `docs/docs/maintenance.md` |
| In the first layer everything is stored exactly as it arrives. | https://learn.microsoft.com/en-us/fabric/onelake/onelake-medallion-lakehouse-architecture |
| Streaming: data is processed within a short time after it is made (near real-time). | https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion.html |
| An index that has every needed column makes reading the table unnecessary. (`rows`, What it costs) | https://www.postgresql.org/docs/current/indexes-index-only-scans.html |

Things that are simpler than in real life, on purpose:
- Sudha and Gopi do one thing at a time. The words of step 2, `elt` bad and `stream` bad say "in our picture" and say what a real one does.
- 11 to 17 rides stand for millions. With so few rows a real report would be ready at once.
- Reading a line of five cells takes exactly five times as long as one cell. Real databases read blocks, and columns are packed, so the difference is often much bigger.
- A new ride in strips takes 3 s. In a real column database a new row first waits in a small extra place, but the work is still there. A sheet is quicker for each ride, because each strip is needed only once.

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

## Problems of the Story checker, round 2

All 14 problems of round 1 are fixed in the words, in both languages and both views. One place in the plan still carries the old mistake of problem 3 (see 1 below). These 4 are left:

1. Plan, "Sizes", row "Big book: title (... **"Table format" 79**)". Rule 7 Facts, and what is left of round 1, problem 3. This is the title of the list in `lakehouse`, Computer view.
   - The words now rightly call this list a **catalog**, and it also holds the photos and bills, under "Files".
   - A table format (Iceberg, Delta Lake) lists only the data files of a table. With "Table format" above a list that has photos in it, the picture teaches again what the words no longer say. It also shows a name that the text never explains.

2. `types.js` `batch`, computer, cost (en, ta). Rule 7 Facts, and the lesson "'All', 'always' and 'everyone' must be true". "Reports are **always** some hours old" / "Report **eppovum** sila mani neram pazhasa thaan irukum."
   - Right after the batch the report is up to date. Step 5 shows this (Pink 14 at 37.6), and so does the bad day of `batch` itself.
   - Step 5 says it correctly: "So a report **can be** some hours old."

3. Plan, "Try it yourself", live messages with Sudha as the reader. Rule 1: the picture must match its words all the time. The only message planned for her is "Sudha reads the whole book, and **children wait or leave** (red)".
   - Her second question runs from 25.6 to 38.6, and by then no child is there. The last one is served at 20.1 (few children) or 19.2 (many).
   - So for these 13 s, and until the loop ends at 45.2, the message would say something that the learner does not see. A message is missing for this part, for example that nobody is there now, but the answer still takes long.

4. Plan, "Try it yourself": "In strips the last one is written at **22.6** or 24". With few children the line of 18 is written until 21, and only then the one of 19.6, until 24. So it is 24 in both cases, as the plan itself says for `stream` good ("the last one until 24"). The Builder would test against a wrong number.

**What I calculated with my own script**
- The sums of all days, steps 1 to 8 and all 11 types are right: who leaves, the longest waits and the end times.
- All 10 combinations of "Try it yourself" match your table, both the answers and the loops.
- The days, the reason why Vasu's shop is closed, the 4.0 s and 3.0 s for writing into strips, and leaving after 6 s fit together in every scene.
- I checked the changed places in the box and the new board with five bars by hand, for phone and wide. I found nothing over a name or a person. I did not measure the word widths in a browser.

## For the Builder: hint of the Story checker (PASS in round 3)

- "Try it yourself", Sudha as the reader: the slip needs 0.6 s to go back up, so Gopi has the answer at 39.2, not at 38.6. Start the last message when the slip arrives.
