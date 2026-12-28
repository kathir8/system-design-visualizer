State: problems
Round: 2

# Outbox and CDC

Folder: `src/topics/outbox-cdc/`. Words: `content.js` and `types.js`. The Builder adds every `sim:`, `labels` and `moods`. The first view stays **Shop**, with the heading "In the shop".

## The story

Kamala sells lunch boxes: she writes each customer in her book, and takes a note "One more" to Muthu, who cooks in the kitchen and never sees the book.
Then the water lorry calls her away between the name and the note, and at twelve there are five names but only four lunch boxes, so the last one in the line goes home with nothing.
So the note goes into the same book under the same stamp, Anand brings it, Muthu writes down its number, and at last it turns out that the blue copy of the book knew every change all the time.

Why it differs from the nearest topics: "Transactions" has two numbers in **one** book, and one stamp makes both right. Here the second place is **not** in the book, and no stamp reaches it. Step 4 builds on that topic.
"Message queue" begins when the slip is already in the tray. Here the question is how it gets there for sure. "Webhooks" shows a number on a note too (step 6 there), but there the "OK" got lost, here the tick was never made, and new is that the number is saved together with the work.
"Publish and subscribe" and "Event streaming" are about many readers. Here is one kitchen. The clip of step 8 is the same idea as the clip in "Event streaming". "Replication" sends the same book to other shops, here the kitchen gets only what it needs for its own number.
"Idempotency" comes later. Here is only the list of numbers (inbox), and the recap points there.

## People and things

| In the shop | In the computer (what the learner sees) | Place on the phone | Notes |
|---|---|---|---|
| Kamala behind the counter | a server box with the name "App" | left, beside the book | when the lorry is there, she is out on the road. In Computer view the box gets grey, with the tag "Stopped", and **no lorry** |
| The book, left page "Names" | "Database", table "Customers" | the big frame in the middle | one line for each name: "Sekar 1", the number is how many lunches. At the right of the heading the sum of these numbers with a small box sign |
| The book, right page "Notes" | in the same frame, table "Outbox" | right half of the frame | only from step 4 on. In steps 1 to 3 the right page is empty paper without a heading, and in Computer view the frame has only one table. Row: "4: +1", then the tick (Computer view: the mark "sent", also a tick) |
| The blue copy, "Copy" | "Log" | the same right half, blue | drawn in step 8 (from 8.5 s), step 9, `log`, `tail` and "Read the blue copy". Never together with the page "Notes", except in `tail`. In all other scenes it lies in the drawer and is not drawn, and the words do not speak of it. **It gets one new line for every change, in the moment of the stamp**: a new name "5 Nisha 1", a change "4 Rosy 1 to 2", a name that is rubbed out "6 Balu out" (Computer view "6 Balu deleted"). No old line is ever changed or taken away. The helper may read only some of the lines, but the lines are always there. Lines that he does not need stay grey |
| The stamp | commit: a small green star at the end of the row | end of the row on the left page | a line without a stamp is grey |
| A note | a message, an envelope with "+1" | in the hand, in the box | with its number from step 4 on |
| Anand, Deepa | "Relay" (one), "Relay 1", "Relay 2" (steps 6, 7, 9) | the way between kitchen and book | small boxes in Computer view |
| The box for notes at the kitchen, "Notes" | "Queue" | right of Muthu | a note stays in it until Muthu is ready with it |
| Muthu | a server box, name "Muthu" or "Kitchen" (then the sign of the panel is not drawn) | top left | |
| His board "Lunches" with a number, later "Seen" with numbers | the database of the kitchen: "Lunches" and "Seen" | right of the box | "Seen" only from step 7 on, and in all types |
| The bin | the same bin | below the board | only when "Seen" is there |
| The pot, always with steam | the same pot | below the board | |
| A customer | a user with a phone | below the counter | names below the people. In Computer view they are users of the lunch app, the names stay |
| A lunch box | the same lunch box | on the counter at twelve | in both views, because the app sells lunches |
| The clock sign "12:00" | the same | beside the sign "Kitchen" | only at twelve |

Kamala, Muthu, Anand, Deepa are only in Shop view. Balu, Rosy, Sekar, Nisha, Velan (and Uma, Jaya, Hari, Zoya, Kavi, Pari, Omar in `trigger` bad) are in both.

## Times, the same in every scene

Every moment was calculated with a small script. All scenes are fixed, without chance.
- Write a name 1.6 s. Name and note 2.4 s. Stamp 0.6 s. Then a pause of 0.4 s.
- Steps 1 to 3: write a note 0.6, walk up 1.2, put it into the box 0.2, walk back 1.2. So a note is in the box 2.0 s after the name, and on the board 2.8 s after it.
- Anand: sees a new note 0.4 s after the stamp, takes a copy 0.5, walk 1.2, into the box 0.2, back 1.2, tick 0.4. One note on each walk.
- Muthu needs 0.8 s for a note, 1.0 s when he also has the numbers. The note leaves the box and the number goes up at the same moment, at the end of this time.
- The lorry: at the time in the tables the horn sounds ("Beep!", Shop view only), and Kamala goes. The lorry rolls in over the left edge 0.4 s later and stands 0.6 s after that. She is back after 5 s (in step 9 and "Try it yourself" 4 s), and the lorry is gone at the same moment.
- A customer who is served is out over the left edge after 0.65 s, on both boxes. So this person is gone 0.15 s before the first bit of the lorry is seen, also where the horn sounds 0.4 s after the name or the stamp (steps 2 and 4, "Try it yourself").
- Waiting: a person in the line gets a red face after 5 s and gives up after 9.5 s, the same in every scene. Only the time before Kamala begins with this person counts. The longest wait outside `trigger` bad is 3.8 s (Velan in step 9) and 3.3 s in "Try it yourself", so nobody else gets a red face or leaves.
- **Twelve o'clock** at second N: the clock sign comes, and people come in from the right, 0.5 s one after another, the first one to the leftmost place. Muthu takes the boxes, as many as his board says, and is at the counter at N + 2.4. The boxes slide to their places until N + 4. At N + 4.6 each person takes one (Rosy two in step 8). At N + 9 they go, the leftmost one first, out to the left. The loop ends at N + 13. Muthu goes back after N + 4.
- The boxes go to the people in the order of the names. A box that is left stands behind the last person, with a red "?" on it, until the end. A person without a box has empty hands and a red face, until this person goes.

"Lunches in the book" and "Lunches in the kitchen" are the two live numbers. They may differ for the few seconds in which a note is on its way. The words never call that a mistake. Mark it red only when no note is on the way any more, and at twelve.

## Steps

Balu and Rosy are in the book from the start (stamped, and from step 5 on with ticks for notes 1 and 2), and the board says 2. In step 4 their place on the right page is empty, because these two notes went by hand before.

| Step | The one new idea | What moves in the shop | In the computer | True all the time |
|---|---|---|---|---|
| 1 | One thing is written in two places | Loop 34 s. Sekar at 1, Nisha at 8, Velan at 15. Name written at 2.6, 9.6, 16.6, note in the box at 4.6, 11.6, 18.6, board 3, 4, 5 at 5.4, 12.4, 19.4. N = 21: five people, five boxes | the app saves the row, then an envelope goes up to the queue | Muthu never comes to the book. The board follows each name after 2.8 s. Nobody leaves without a box |
| 2 | Between two writes something can happen: dual write | Loop 36 s. Sekar as before. Nisha at 8, written at 9.6, "Done", she goes. Lorry from 10 to 15. Kamala comes back with empty hands. Velan at 17, name at 18.6, note at 20.6, board 4 at 21.4. N = 23: five people, four boxes. Velan gets nothing | "Stopped" from 10 to 15 | From 9.6 on there is never a note for Nisha. After 21.4: book 5, kitchen 4 |
| 3 | The other order does not help | Loop 34 s. Sekar at 1: note in the box at 3, board 3 at 3.8, back, name at 5.8. Nisha at 8: note in the box at 10, Kamala turns back, Nisha says "No, thanks" ("Cancel") at 10.4 and goes, board 4 at 10.8, Kamala is back at 11.2 and nobody is there. Velan at 14: note at 16, board 5 at 16.8, name at 18.8. N = 21: four people, five boxes | message first, then the row | No line for Nisha ever. From 18.8 on: book 4, kitchen 5. No lorry in this step. It is not Kamala's mistake, so no red mark on her |
| 4 | One stamp for both: outbox | Loop 31 s, no noon. Sekar at 1, stamp at 4. Nisha at 6, a grey line until 7.8, lorry from 7.8 to 12.8, then the grey line is wiped out. She waits there all the time and says her name again. Stamp at 16.4. Velan at 19, stamp at 22. Lorry again from 22.4 to 27.4 | transaction, rollback, commit | No note without its name and no name without its note. No line with a stamp ever goes away. The board says 2 all the time, no note is ever in the box, and nobody walks to the kitchen |
| 5 | Somebody else brings the notes: relay | Loop 40 s. Sekar at 1, Nisha at 6.5, Velan at 12, stamps at 4, 9.5, 15. Anand brings note 3 (box 6.3, board 7.1, tick 7.9), goes out to the right at 8 and is back at 17. Note 4: box 19.9, board 20.7, tick 21.5. Note 5: 23.4, 24.2, 25. N = 27 | the relay gets grey with "Stopped" from 8 to 17 (it stays at the outbox) | Kamala never waits for Anand. From 15 to 21.5 two notes have no tick. A tick comes only after the note is in the box |
| 6 | It can come twice: at least once | Loop 34 s. Sekar at 1, Nisha at 6.5. Note 3 as before. Note 4 in the box at 11.8, Anand turns to the right and runs out over the way, without a tick. Board 4 at 12.6. At 14.6 Deepa comes in from the right, sees no tick, note 4 in the box again at 17.7, board 5 at 18.5, tick at 19.3. N = 21: four people, five boxes | Relay 1 stops at the queue at 11.8 and fades, Relay 2 starts beside the outbox | Exactly one note comes twice, with the same number 4 on it. A small red "Two times" beside note 4 from 17.7 on |
| 7 | Save the number together with the work: inbox | Loop 40 s. As step 6, but the board has "Seen". Note 4 again in the box at 17.7. Muthu looks at the board, the 4 lights up, the note goes into the bin at 18.7. Velan at 18, stamp at 21, note 5 in the box at 23.3, board 5 at 24.3, tick 24.9. N = 27: five and five | ID and count change at the same moment | The number of the note and the new count always change in the same moment. No number stands two times in "Seen" |
| 8 | The book itself knows every change: CDC | Loop 40 s. Balu, Rosy, Sekar are in the book, notes 1 to 3 ticked, board 3, "Seen" 1 2 3. Rosy at 1 "2, please", her line becomes "Rosy 2" at 3.2. On the right page a red "No note". Book 4, kitchen 3. At 8.5 the drawer opens, the right page turns into the blue copy. The old part, with the first names, notes and ticks, is a thick roll at the top and cannot be read. Below it the first line that nobody has read yet: "4 Rosy 1 to 2". The clip is at the roll. Deepa brings line 4: box 11, board 4 at 12, clip at 12.6. Nisha at 13.5, stamp 15.7, box 18, board 5 at 19. Balu at 20 "No more", his line is rubbed out at 22.2, blue line "6 Balu out" ("6 Balu deleted"), box 24.5, board 4 at 25.5, clip 26.1. N = 27: Rosy (two boxes), Sekar, Nisha | the log | Between 3.2 and 11 nothing is brought to the kitchen. After 8.5 Kamala writes no note. Each change is one line of the copy, in the same moment as the stamp. No line of the copy ever goes away |
| 9 | Where you meet it | Loop 42 s. Empty book and empty copy, board 0. Balu, Rosy, Sekar, Nisha, Velan come at 1, 2.6, 4.8, 8, 14, at most two in the line. Stamps at 3.2, 5.8, 8.4, 17.4, 20. The lorry comes at 10.6, in the middle of Nisha's line, until 14.6. The grey line is wiped, she says her name again. Anand puts line 3 into the box at 12.5 and runs out to the right. Deepa brings it again at 18.4, it goes into the bin at 19.4. The board: 1 at 6.5, 2 at 10, 3 at 13.5, 4 at 22.9, 5 at 26.4. N = 29: five and five | the lunch app, the sale is only an example in the words | Nobody leaves and nobody has a red face, because nobody waits longer than 3.8 s. At twelve both numbers are 5. The grey line of 10.6 is never in the copy, only lines with a stamp are |

Each step uses the one before: from step 4 on nobody carries a note by hand but Anand and Deepa, from step 7 on Muthu always has his numbers, and from step 8.5 s on no notes are written, only the copy is read.
The blue copy is not seen before step 8. The words say why: it lay in the drawer. In Computer view the log is not drawn before.

## Types

Group 1, Kamala (the code of the app) must think of a note for each change: `poll`, `tail` (outbox). Group 2, nobody has to think of it: `log`, `trigger`, `query` (CDC). In `trigger` a note is written too, but the stamp does it by itself. One system uses one of the five for each change.
No noon in the types. Instead the two live numbers, and at the end of each bad day the lower or higher one of them is red. "Seen" is in all of them, and nothing comes twice here, so that each picture has only one idea.
Left out on purpose: two-phase commit (it is another way to keep two places together, and is planned for "Saga"), event sourcing (own topic), "ready change feeds" of cloud databases (the same idea as `log`, named in the recap), and what a message should contain (thin or full, shown in "Webhooks").

| Type and day | The one idea | What moves (in the computer: the same with rows and messages) | True all the time |
|---|---|---|---|
| `poll` good | Look every few seconds | Loop 28 s. Anand looks every 3 s from 0.5 on (a magnifying glass over the right page, 0.8 s), and directly after each tick. Sekar at 1, Nisha at 9, Velan at 17. Stamps 4, 12, 20, looks that find 6.5, 13.8, 21.1, board 3, 4, 5 at 10.2, 17.5, 24.8 | Each note gets there about 6 s after its stamp. No blue copy, no log |
| `poll` bad | Most looks are for nothing | Loop 32 s. Here Anand looks only at fixed times, every 4 s: 1, 5, 9, 13, 17, 21 and 29, seven looks, and **not** directly after a tick. At 25 he is still on his way (tick 25.3). Only Sekar at 15.4, stamp 18.4, found at 21, board 3 at 24.7. Counter "Looks" and "Found" on the right page, below the notes | "Found" is never more than 1. From 18.4 to 21 the note waits and nobody looks |
| `tail` good | The note stays the same when the book changes | Loop 24 s. Three columns: Names, Notes, Copy. The lines of Balu and Rosy are in the roll at the top of the copy. Each stamp brings **two** lines there: the name ("Sekar 1", grey, nobody reads it) and the note ("3: +1", white, lights up when Anand takes it). At the end six lines. Sekar at 1, Nisha at 8, Velan at 15. Stamps 4, 11, 18, board 3, 4, 5 at 7.3, 14.3, 21.3. The left column has "Sekar 1", but "Nisha V" and "Velan V" (in both views). The grey line in the copy has the V too. No ticks, only the clip in the copy, it jumps over the grey lines | Every note says "+1". Name and note are in the copy at the moment of the stamp. Only white lines ever light up. Muthu never has a question |
| `tail` bad | No note, no news | Loop 26 s. As before, all with "1". At 11 Nisha gets a stamp without a note, red "No note" in the middle column. In the copy her grey line "Nisha 1" comes, and no white line after it. Five lines at the end. Velan's note is number 4, board 4 at 21.3 | Nisha's grey line is in the copy from 11 on and never lights up. After 21.3: book 5, kitchen 4 |
| `log` good | Every change, without a note | Loop 26 s. Two halves: names and the copy, which has "1 Balu 1" and "2 Rosy 1" at the start. Sekar at 1 (stamp 3.2, board 3 at 6.5), Nisha at 8 (10.2, board 4 at 13.5), Balu at 14.5 "No more" (rubbed out 16.7, in the same moment the new line "5 Balu out", "5 Balu deleted", board 3 at 20) | There is no page for notes. One new line of the copy for each stamp, and no line goes away, also not "1 Balu 1" |
| `log` bad | The others see the inside of the book | Loop 26 s. Sekar "1" as before. Nisha at 8 and Velan at 14 are written with "V" (Computer view: "meals 1" in place of "count 1"), new lines in the copy "4 Nisha V" and "5 Velan V" (Computer view "4 Nisha meals 1", "5 Velan meals 1"; the message in the hand and beside the pot is shorter, "4 meals 1"). Muthu cannot read them at 13.5 and 19.5, a bubble "V?" ("meals?") for 3 s, and the note is put aside, between the pot and the bin | After 10.2 the board stays at 3. The notes that are put aside stay there until the end. After 19.5: book 5, kitchen 3 |
| `trigger` good | The note comes by itself | Loop 26 s. The page "Notes" is back. The stamp is wide, over both pages. Name 1.6, stamp 0.6, then the note is printed letter by letter in 1.6 s, and only then all of it counts. Sekar at 1 (ready 4.8, board 8.1), Nisha at 8 (11.8, board 4 at 15.1), Balu at 15 "No more" (18.8, note "5: –1", board 3 at 22.1). Anand carries and ticks | Kamala's hand is only on the left page. A note for each change, also for a line that is rubbed out |
| `trigger` bad | Everybody waits for it | Loop 27 s, empty book. Times: 0.5, 1.1, then one each 2.2 s: Balu, Rosy, Sekar, Nisha, Velan, Uma, Jaya, Hari, Zoya, Kavi, Pari, Omar (Kavi and later ones are only seen in the line). Each needs 3.8 s and a pause of 0.3. Red face after 5 s, a person gives up after 9.5 s: Uma leaves at 19.4 and Hari at 23.8. The book at the end: Balu, Rosy, Sekar, Nisha, Velan, Jaya. The line grows from 2 to 6 | Exactly two leave. With a normal stamp (2.2 s) nobody would leave and the line would never be longer than 3, also calculated. Moved by up to 0.15 s, 300 times: always the same two |
| `query` good | Ask for a newer time | Loop 24 s. A time stands in each line (9:00, 9:05 at the start), no right page. In its place a slip of Anand: "Last look 9:20" (Computer view the same words). Looks every 5 s from 0.5 on. Sekar at 1 (stamp 3.2, found 5.5, board 3 at 9.2), Nisha at 10.5 (12.7, 14.8, board 4 at 18.5) | Only lines with a newer time than on the slip light up. The slip changes after each look |
| `query` bad | What is gone has no time | Loop 28 s. Sekar as before. Balu at 10.5 "No more", his line is rubbed out at 12.7 and really gone, the lines below move up. Looks at 14.8, 19.8, 24.8 find nothing | After 12.7: book 2, kitchen 3. No note about Balu is ever carried |

In `query` the time in the picture goes one minute for each second, 9:10 at the start of the loop. The number that goes to "Seen" is the number of the note that Anand writes for himself, 3 and 4.
In `query` and `log` Anand's note for Muthu still says what to do ("+1", "–1", or the line of the copy).

## Try it yourself

One day has five customers: Balu, Rosy, Sekar, Nisha, Velan, at 1, 7.5, 14, 20.5, 27. The book is empty at the start. N comes 1.5 s after the last thing that happens, rounded up. The last thing is the last tick, or the last number on the board, or the stamp of Velan, whichever is later. So nobody is at the counter any more, and N is 33 with two writes, 32 or 33 with a forgotten note, 36 for the rest of "Note in the book", and 35 with the blue copy.
At the start: "First the name, then the kitchen", and **all four switches are off**, also "Muthu writes down the numbers". A switch that comes into view is off too. So each thing that the text asks the learner to do really breaks something. After noon a new day starts by itself. **Each change of a control starts a new day at once**, so no old mistake is left in the new picture.

| The learner can | What breaks | How to fix it |
|---|---|---|
| Three buttons: "First the name, then the kitchen" (two writes), "Note in the book" (outbox), "Read the blue copy" (CDC). Starts with the first | | |
| Switch: the lorry comes (stop the app). It comes to Sekar, the third one: with two writes 0.4 s after the name, in the other two before the stamp. 4 s | Two writes: kitchen 4, book 5 | Note in the book, or blue copy |
| Switch: the helper runs off before the tick (stop the relay before the mark). Always with note 1. Not shown with two writes | Without the numbers: one lunch too many | Muthu writes down the numbers |
| Switch: Muthu writes down the numbers (inbox). Not shown with two writes | | |
| Switch: Kamala forgets a note (the app forgets a message). Always with Velan, the fifth one. Only shown with "Note in the book" | One lunch too few | Read the blue copy. There is no note to forget, so the switch goes away |

All 26 combinations were calculated again after the changes of round 1. With two writes the last number on the board comes at 31.4. Lunches in the kitchen at noon (the book always has 5):

| Way | Result |
|---|---|
| Two writes | 5, with the lorry 4 |
| Outbox or CDC | 5, with or without the lorry. Runs off and no numbers: 6. Runs off and numbers: 5 |
| Outbox and a forgotten note | 4. With "runs off" and no numbers 5, but this is luck: one is missing and one is counted twice |

Live messages. A red one stays until the new day. Among the green ones the newest is shown.

| Message | When | How long at least |
|---|---|---|
| All right, but only because nobody calls Kamala away in between | two writes, from the start | 20 s |
| Red: the lorry came after the name, and the note was never written. Try the note in the book | two writes with the lorry, from 20 s on | 26 s |
| Every change gets to the kitchen | the other two, from the start | 12 s |
| The note came twice, but the 1 was on the board already | from about 13 s on | 6.6 s |
| The lorry came before the stamp, so Sekar said the name again. Nothing is lost | from 19.8 s on, only when no red one is there | 10 s |
| Red: one note came twice. Let Muthu write down the numbers | from about 13 s on | 17 s |
| Red: Kamala forgot a note. Try the blue copy | from 30 s on | 15 s |
| Red: one note is missing, and one came twice. The number looks right, but only by luck | from 30 s on | 15 s |

The parts of this page are step 2, step 4, step 6, step 7 and step 8, with the types `poll` (seen as in step 5) and `log`. No message may ask for a switch that is hidden at that moment.

## Sizes

Phone box 380 x 460, wide box 860 x 480. The corner from x 282 to 380, y 0 to 121 stays empty on the phone (on the wide one from x 762). All words have size 14, weight 600. Their widths were measured in Chrome with the fonts of the site.
Checked with a script for both boxes and both views, with every label of this table: nothing overlaps, nothing is outside or in the corner, and no path goes over a person, a name or another thing.

| Thing | Phone (x, y) | Wide (x, y) |
|---|---|---|
| Kitchen panel | 8 to 274, 4 to 120 | 20 to 440, 8 to 142 |
| Sign "Kitchen" 47, clock "12:00" 33 | from x 14 and from x 72, y 8 to 24 | from x 30 and from x 100, y 14 to 30 |
| Muthu, name below (41) | 14 to 50, 30 to 98. Name middle x 32, 102 to 118 | 36 to 76, 34 to 112. Name middle x 56, 116 to 132 |
| Box, "Notes" 36 or "Queue" 40 above it | 62 to 110, 58 to 112. Word 38 to 54 | 110 to 170, 68 to 134. Word 48 to 64 |
| Board: "Lunches" 50 and the number, "Seen" 30 and up to six numbers (63) | 124 to 268, 8 to 80. Number x 190 to 220. "Seen" y 46, its numbers y 62 | 210 to 430, 16 to 90. Number x 300 to 340. "Seen" and numbers y 64 |
| Bubble of Muthu in `log` bad, "V?" 13, "meals?" 41. In the place of the clock, which is not there in the types | x 66 to 120, y 6 to 27 | x 82 to 146, y 10 to 42 |
| Pot, bin | 128 to 168 and 232 to 264, 84 to 116 | 220 to 268 and 380 to 420, 96 to 138 |
| Notes put aside (`log` bad, each at most 57 x 16) | x 170 to 230, y 84 to 116 | x 276 to 372, y 98 to 136 |
| The way: Anand or Deepa, name at the right side (39, "Relay 2" 44) | y 126 to 172, 36 wide. At the box x 86, at the book x 300. In and out over the right edge | y 148 to 204, 40 wide. x 140 and x 620 |
| Kamala, name above (45) | 66 to 106, 238 to 320. Name middle x 86, 220 to 236. She walks straight up to the box | 116 to 164, 256 to 352. Name middle x 140, 236 to 252 |
| "Beep!" 34, in the passage above the road | from x 10, y 196 to 212 | from x 34, y 230 to 246 |
| "Stopped" 51 over the app. For the relay the same word stands at its right side in place of its name | middle x 86, y 270 | middle x 140, y 296 |
| Passage from the kitchen to the road, free all the time | x 8 to 54 | x 24 to 90 |
| The book, headings, six rows of 20 | 118 to 376, 178 to 322. Left page 120 to 244, right page 248 to 374. First row y 200 | 186 to 840, 212 to 354. Left 190 to 510, right 516 to 836. First row y 234 |
| Row of the left page: "Nisha V" 47, "Velan 1" 43, "Velan meals 1" 83, the time "9:20" 27 behind it, the star 14 wide at the end | from x 124 | from x 194 |
| Row of the right page: "4: +1" 28, the tick, and only in step 6 "Two times" 63 in the row of note 4 | x 252, x 286, x 306 to 369 | x 520, x 554, x 574 to 637 |
| "No note" 50 (step 8, `tail` bad), in the row of that name | x 252, in `tail` x 214 | x 520, in `tail` x 410 |
| Row of the copy: at most "5 Velan meals 1" 94 or "6 Balu deleted" 88, the clip 14 wide at the end | from x 252, clip x 358 to 372 | from x 520, clip x 818 to 832 |
| The roll at the top of the copy (step 8, `tail`), in the place of its heading, which moves on the roll | y 178 to 198 | y 212 to 232 |
| "Looks 7" 46 and "Found 1" 47 (`poll` bad), in the sixth row | x 252 and x 314 | x 520 and x 600 |
| "Last look 9:20" 86 (`query`), in the first row of the right page | x 252 | x 520 |
| The red "?" on a box that is left | in the box, on the counter | the same |
| Three columns (`tail`) | 120 to 206, 210 to 284, 288 to 374 | 190 to 400, 406 to 610, 616 to 836 |
| Counter, the boxes stand on it, 24 wide | 62 to 376, 324 to 346 | 100 to 840, 358 to 382 |
| People, name below | 36 wide, y 352 to 428, name 430 to 446. Middle at x 86 + 56 for each next one. A box that is left stands at the next free place | 40 wide, y 388 to 454, name 456 to 472. Middle at x 140 + 80 for each next one |
| A line of six (`trigger` bad), also step 9 before noon | middle at x 86 + 47 for each next one | x 140 + 66 |
| Bubbles "No, thanks" 65, "2, please" 53, "No more" 53, "Cancel" 40 | right of the first person, from x 110, y 352 to 376. Only one customer is there at that time | from x 166, y 388 to 412 |
| Lorry with "Water" 37 on the tank, Kamala beside it | 4 to 62, 398 to 442. Kamala 12 to 52, 312 to 394 | 14 to 86, 410 to 456. Kamala 32 to 80, 308 to 404 |

Paths:
- Muthu with the boxes: straight down the passage, then the boxes slide to the right along the counter. Nobody else is in the passage at noon.
- Kamala to the lorry: to the left into the passage and down. The lorry comes in and goes out over the left edge. A customer who is still waiting to be served stands at x 86 (68 to 104), and the lorry ends at 62.
- Customers come from the right and go out to the left. Checked for each 0.01 s: after the name at 9.6 Nisha is out at 10.25, the horn sounds at 10, the lorry is seen from 10.4 on and stands at 11, and Kamala is beside it then. The same distance in time in steps 4 and 9 and in "Try it yourself". In step 3 Nisha goes the same way, without a lorry.
- A person who gives up in `trigger` bad turns down and goes out over the lower edge, so nobody walks over another one. Then the others move up.
- A note does not fly over the rows: the row lights up, and a copy is in the hand of Anand. Names of people and helpers are hidden while they go over an edge. Kamala's name is hidden while she walks.

## Ideas for the code (the Builder decides)

- Backend ("Mainly used here"): `POST /customers` saves the customer and the outbox row in one transaction, a relay function takes rows with `sent = 0`, sends them and marks them, and the kitchen side saves ID and count in one transaction. `node:sqlite` is inside new versions of Node.js. C# needs a package for a database, so check what is on this computer, or show the same idea with `System.Transactions` or plain `DbConnection` code that is only compiled.
- Frontend ("Small part"): send the order, show "Saved" after the answer, and show "The kitchen knows it" only when a second question says so. The page never sends the message for the kitchen itself.
- DevOps ("Important part"): Debezium (connector for PostgreSQL, and the outbox event router) and PostgreSQL settings (`wal_level = logical`, `CREATE PUBLICATION`, a replication slot, `max_slot_wal_keep_size`). "Which type?" fits: poll, tail, log, trigger, query.

## Facts

Read on the official page itself, except where it says otherwise.

| Fact | Page |
|---|---|
| Dual write: an application writes to two systems, for example a database and a message. If the database changes but the message fails, the other service does not know it. If the change is undone but the message was sent, the other service acts on something that never happened. An outbox table or CDC solves this. The outbox row is saved in the same transaction. A second program sends it. | https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html |
| Messages can come twice, so the receiver should remember the messages that it has done. Keep the order. Send nothing when the transaction is rolled back. | same page |
| The change and its event in one batch, a background program sends it. "At least once": after a restart an event can be sent again. Cosmos DB has a change feed. Service Bus can throw away a message with an ID that it has already seen, inside a time window. | https://learn.microsoft.com/en-us/azure/architecture/databases/guide/transactional-out-box-cosmos |
| Debezium can read only the outbox table and send its rows. Each message has a unique ID to remove duplicates. | https://github.com/debezium/debezium, `documentation/modules/ROOT/pages/transformations/outbox-event-router.adoc` (the website is blocked here) |
| CDC from the log: all changes, also deletes, with a very low delay, without the work of asking all the time, and without a new column such as "last updated". | same repository, `documentation/modules/ROOT/pages/features.adoc` |
| The event of a changed row has the columns of the table. By default PostgreSQL gives only the key of the old row for a change or a delete. With `REPLICA IDENTITY FULL` it gives the old values too. So "Rosy 1 to 2" needs this setting there. | same repository, `connectors/postgresql.adoc` |
| Logical decoding takes all changes out of the log of PostgreSQL. A slot remembers the place of the reader. After a crash some changes can be sent again, and the reader must notice it. A slot keeps the log until it is read, also when nobody reads it, and this can fill the disk. | https://www.postgresql.org/docs/current/logicaldecoding-explanation.html and https://www.postgresql.org/docs/current/warm-standby.html (Replication Slots) |
| A trigger runs in the same transaction as the change. If the trigger has an error, both are undone. | https://www.postgresql.org/docs/current/trigger-definition.html |
| SQL Server has change data capture. It reads the transaction log and puts the changes into change tables, a little later. | https://learn.microsoft.com/en-us/sql/relational-databases/track-changes/about-change-data-capture-sql-server |
| Own solutions with triggers, time columns and more tables are common before CDC, need changes of the tables, and often cost much speed. | https://learn.microsoft.com/en-us/sql/relational-databases/track-changes/track-data-changes-sql-server |
| Asking with a time column (watermark): all rows between the last time and now. | https://learn.microsoft.com/en-us/azure/data-factory/tutorial-incremental-copy-overview |
| The JDBC source connector says for its mode "incrementing" that it does not see changed or deleted rows, and for "timestamp" that it sees new and changed rows. | https://github.com/confluentinc/kafka-connect-jdbc, `JdbcSourceConnectorConfig.java` (the website is blocked here) |
| MySQL writes changes into the binary log, and AWS DMS reads the logs of Oracle, SQL Server, MySQL and PostgreSQL for ongoing changes. | https://dev.mysql.com/doc/refman/8.4/en/binary-log.html and https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html |

Simpler than in real life, on purpose:
- Real gaps between the two writes are very short. Here one can see them. The mistake is rare in real life, but nobody notices it, and that makes it bad.
- The relay takes one message at a time. Real ones take many together. A real relay also deletes or cleans old rows, and only the recap says it.
- The line numbers of the copy go on from the last note that Muthu has, so that 4 follows 3. A real log has its own positions, and lines for each row that is written, also for notes and ticks. In step 8 those old lines are in the roll.
- A real log is cut off at the end some time, when nobody needs the old part any more.
- The first time, a CDC tool also reads the rows that are there already (a snapshot). Here the copy has all lines from the start, because the book is young.
- A real message through a log has more in it: the old and the new row, the time, the place in the log.
- In step 3 the user cancels. The same happens when the save fails for any other reason.

For the checks: in `viewWords` use whole words. Only Shop: Kamala, Muthu, Anand, Deepa, book, note, lorry, stamp, tick, clip, blue. "copy" and "kitchen" are in both views (the relay puts a copy into the queue). "line" is in both views too (a line of the log). Only Computer: app, database, message, row, relay, queue, log, transaction, outbox, inbox, user, service, trigger.
In step 2 and `trigger` bad some people get nothing, and the words say it. In step 3 Nisha changes her mind and does not count as lost.

## Problems of the Story checker, round 1

1. `types.js`, title of group 2 against type `trigger`. Rule: the picture must match its words all the time; no contradictions. The group is called "No note is written. Who sees the change?", but in `trigger` a note is written: "Each time she stamps a line, it prints the note beside it", "the rule writes a message beside it", type name "The stamp writes the note". The picture has the page "Notes" / "Outbox" again. The intro has the same split ("or must a helper see each change without one?" / "note illamaye"). `trigger` fits neither half.

2. `types.js`, typesIntro, en and ta. Rules: Facts; no contradictions. "Each way is good for something, and each one misses something." ("ovvonnum edhaiyavadhu vittudum"). This is false for `log` ("Nothing is missed, also not a deleted row") and for `trigger` ("No message is forgotten, whichever program changes the row"). These two have a cost, but they miss no change. A learner would take away that log-based CDC loses changes.

3. `types.js`, `tail` good and bad, Shop words, and the plan rows for both views. Rules: Facts; "Does the comparison stay true?".
   - Good day: "but the blue copy shows only these notes" ("blue copy la note mattum thaan varudhu"). Bad day: "So nothing about Nisha comes out in the blue copy of the notes."
   - Step 8 says "this book makes a blue copy of all that Kamala writes" and "the database writes every change into its own log". So Nisha's own line is in the copy or log. The helper only reads the note lines. The Computer text says this correctly ("reads only the changes of this table from the log").
   - The plan says "The copy has only the notes" and "Nothing about Nisha is ever in the copy", and it draws the "Log" that way in Computer view too. That contradicts step 8 and teaches something wrong about the log.

4. `content.js` step 8 Shop, and `types.js` `log` good Shop. Rules: "Does the comparison stay true?"; "Can every sentence be seen in the picture?".
   - "this book makes a blue copy of all that Kamala writes … a name that is rubbed out: the kitchen hears all of it". Rubbing out is not writing, and a carbon copy keeps a name that was rubbed out on top.
   - The picture shows something else: every change becomes a new line in the copy ("6 Balu out", "4 Rosy 1 to 2"), and no old line goes away. No sentence says this in either view, so the learner sees lines that Kamala never wrote and gets no reason.

5. `content.js` step 3 Shop, en and ta, against the plan. Rule: the picture must match its words. "But while she walks to the kitchen, Nisha changes her mind and leaves." ("Aana avanga kitchen-ku nadakkum bodhe"). In the plan the note is in the box at 10, and Nisha says "No, thanks" at 10.4. Kamala is then already on the way back. If Nisha really said no on the way there, Kamala could still keep the note, and the point of the step would be lost.

6. `content.js` step 3 Computer, English. Rule: Language. "So a new order does not help." In an app where people order lunch, and with "your order is saved" in step 9, a beginner reads "a new customer order". The sequence of the two writes is meant. Tanglish has the same double meaning: "So order-a maathi use illa".

7. Plan, step 9 against `trigger` bad. Lesson: "If people at the same place in the picture can do something in one step but not in another, the words must say why".
   - `trigger` bad: a person turns red after 5 s and gives up after 9.5 s.
   - Step 9: Velan comes at 5 and gets to the counter only at 17.8, so he waits 12.8 s, but "Nobody leaves". Neither the words nor the plan give a reason.

8. Plan, Paths, lorry. Rule: people and things must not be drawn on top of each other. "Nisha in step 2 is out of the picture 1.2 s after 9.6, so let the lorry roll in at 10 and stand at 11".
   - I calculated the phone sizes. Nisha walks from x 86 to the left edge between 9.6 and 10.8. The lorry comes in over the same edge from 10 to 11. From about 10.3 to 10.8 they lie on each other (person y 352 to 428, lorry y 398 to 442). Kamala also goes down in the same passage.
   - The same 0.4 s gap is in step 4 (Velan's stamp at 22, lorry at 22.4) and in "Try it yourself" with two writes (Sekar's name at 15.6, lorry at 16).

9. Plan, Sizes. Rule: no label on top of another thing. Some labels have no place in the table, and beside them there is no free room on the phone.
   - "Two times" beside note 4 (step 6): the box ends at x 110 and the board starts at x 124.
   - The bubble "V?" / "meals?" (`log` bad): Muthu has the sign above him (y 8 to 24), the box word at his right from x 62 and his name below.
   - So "nothing overlaps … checked with a script" is not shown for these labels.

10. Plan, "Try it yourself". Lesson: calculate every combination.
    - "N comes 1.5 s after the last tick, rounded up, so it is between 32 and 36". With "Note in the book", a forgotten note and no lorry, the last tick is Nisha's at 27.4. The rule then gives N = 29 (4 of the 26 combinations). Velan is served only until 29.2 to 30, so twelve o'clock comes while he is still at the counter, and before the red message ("from 30 s on"). The rule must also wait for the last customer.
    - The lunch numbers of all 26 combinations are right.
    - The plan does not say how the four switches stand at the start. If "Muthu writes down the numbers" starts on, the text "let Anand run off before the tick" breaks nothing.

11. Plan, times of steps 1 and 2. Lesson: give the Builder numbers that are calculated.
    - With the plan's own times (note 0.6, walk 1.2, into the box 0.2), a note is in the box 2.0 s after the name. Step 3 and all walks of Anand count it like this.
    - Steps 1 and 2 leave out the 0.2. In step 1 the box must be 4.6, 11.6, 18.6 and the board 5.4, 12.4, 19.4, not 4.4 / 5.2 and so on. In step 2 Velan's note must be at 20.6 and the board at 21.4. "The board follows each name after 2.6 s" must be 2.8 s.

12. Plan, `poll` bad. Same lesson. "A look every 4 s from 1 on, eight looks". Anand finds the note at 21 and is busy until his tick at 25.3 (look 0.8, copy 0.5, walk 1.2, box 0.2, back 1.2, tick 0.4). So he cannot look at 25. The rule "directly after each tick" from the good day is also missing here, or must be switched off in words.

13. `types.js`, `tail`, "In real life", Shop. Rule: English and Tanglish must say the same. English: "You tear off only the small part that you need". Tanglish: "unaku thevaiyana chinna part-a mattum kizhichu tharuvanga", which means that the bank tears it off and gives it to you. The two say different people.

14. `content.js`, Tanglish of recap "What it costs" and of quiz 3. Rule: Tanglish sounds like a friend. "vaanguradhu adha kandupidikanum" and "So vaanguradhu ID ellam oru list la vechukanum". "vaanguradhu" is read as "the buying / the receiving", not as "the system that receives", so the sentence is not clear when read aloud.

Not reachable: microservices.io and debezium.io are blocked by the network here (403). I checked their facts in other official sources: the AWS outbox page, the Debezium documentation sources, PostgreSQL, SQL Server, AWS DMS and the source of the JDBC connector. I found no wrong fact except points 2 and 3.

Points you asked about that are no problem:
- The five types are common and really different, apart from the grouping in point 1.
- The inbox is explained clearly in step 7.
- Leaving out two-phase commit (it is listed under Saga in `stories/IDEAS.md`) and event sourcing is right.
- "A message can come twice", and what a trigger or a query costs or misses, are said honestly.
- Step 8 is one idea. With 77 and 83 words it is not longer than steps of other topics (up to 93).
- I found no contradiction with the live topics, `event-streaming` or `oltp-olap`.
- The queue of `trigger` bad is right: exactly Uma and Hari leave, the line has at most 6, and with a normal stamp at most 3.

## Problems of the Story checker, round 2

1. `content.js` step 9 Shop, en and ta. Rule: the picture must match its words all the time. "so Deepa brings one line twice" ("Deepa oru line-a rendu thadava kondu poranga"). In the plan for step 9, Anand brings line 3 at 12.5 and Deepa brings it only once, at 18.4. The line comes twice, but Deepa does not carry it twice. She "brings the same line once more". Steps 6 and 7 and the Computer view of step 9 say it correctly. This sentence is old: I missed it in round 1. I report it now because it says something false about who does what in the scene that was changed.

That is the only problem. All 14 problems of round 1 are fixed, in both languages and both views.

What I checked again:
- **Groups, intro and blue copy (log):** no contradiction left, in step 8, `tail`, `log` or the two group titles.
- **Step 9:** I get the same stamps, and the longest wait is 3.8 s.
- **Other changed times:** steps 1 and 2 and `poll` bad are right.
- **"Try it yourself":** all switches start off, which fits the text. The lunch numbers of the 26 combinations are right, N is right for each case, and the longest wait is 3.3 s.
- **Lorry path:** the served customer is out 0.15 s before the lorry is seen, on phone and wide.
- **Labels:** by the plan's own sizes, no label in the table overlaps another one.
- **Step 8:** still one idea and easy to read. It has 89 words in Shop view and 87 in Computer view, and the longest steps of other topics have 93.
