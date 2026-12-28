State: written
Round: 2

# Idempotency

Folder: `src/topics/idempotency/`. Words: `content.js` and `types.js`. The Builder adds every `sim:`, `labels` and `moods`. The first view stays **Shop**, with the heading "In the shop".

## The story

Ramya at Door 5 orders big cans of drinking water by phone from Murali, who writes each order in his book.
Then calls are cut before she hears his "OK", so she calls again to be sure, and two cans stand at her door.
So she writes a number on a slip for each order and says the same number again when she tries again. Murali finds it in his book and only gives the same answer again. This also has to work when two calls come at the same moment, and when an old number is gone.

Why it differs from the nearest topics: in "Request and response" the homes send slips, and the question is what stands on a slip. Its type PUT says "idempotent" once, and step 4 here builds on that. "Webhooks" (step 6) and "Outbox and CDC" (step 7) show the side that **gets** a message, sees its number and throws it away.
New here is the side that **asks**: it does not know what happened, it makes the number itself and keeps it for the second try, and it gets the **saved answer** back. New are also two calls at the same moment, a wrong use of the number, and how long a number is kept.
"Transactions" and "Outbox" say how things are saved together, here it is only one sentence (step 5). "Timeouts and retries" (when to try again) and "Payments" come later, and the recap points to the first one.

## People and things

| In the shop | In the computer (what the learner sees) | Where | Notes |
|---|---|---|---|
| Murali with a phone | a server box, "Server", or "Server 1" when there are two | top left | |
| Yamuna with the second phone | "Server 2" | right of Murali | from step 7 on in **every** scene: steps 7, 8, 9, all types and "Try it yourself". In steps 1 to 6 she is out with the cart, and there is one phone (one server) |
| Yamuna with her cart at five | the cart with the same person, without a name | comes in over the right edge, to the door | from step 7 on she first goes out through the back door. In Computer view Server 2 stays |
| The back door of the shop | not drawn | right end of the shop | from step 7 on, in every scene |
| The book, columns "No.", "Order", "Answer" | the database, columns "Key", "Order", "Answer" | big frame below the shop | steps 1 to 3: only "Order". Steps 5 to 9: all three. In `once` the first column is "Day", in `finger` it is "Time" |
| The board "Every morning" | the table "Every morning" | the same frame, in place of the book | step 4, `set`, `version`: one row "Door 5" with a big number. In `version` a letter stands beside the number, "A", "B", "C" ("tag A", "tag B", "tag C"). The words say what it is |
| The wire, one for each phone | the network, one way for each request | from the shop down to the home | words go up as a small paper, the answer comes down in green. In Computer view an envelope. The number is on it when there is one. The second wire is only drawn while somebody uses it |
| The cut: a red zigzag in the middle of the wire, the paper falls and fades there | the same: request lost, or answer lost | middle of the wire | stays 1.6 s |
| Ramya | her phone with the app. The name stays | bottom left | in both views she speaks or sends in a bubble right of the wires |
| "Beep, beep" | "No answer", and a circle that turns from the first sending on until an answer is there | the bubble of Ramya | from the cut on, for 1.6 s |
| Arul | in step 7, step 9 and "Try it yourself" nobody: there it is the second tap on Ramya's phone, and the second way starts at her phone. In `set` bad, `version` good, `finger` bad it is Arul's own phone | right of Ramya | his bubble is the second row, and both bubbles have the name in front |
| The pad of slips. Ramya writes the numbers herself, the top one is seen | the key that the app has now, "Key" | right of the people | only in steps 5 to 9, `key` and "Try it yourself" with numbers. Tearing off: the paper goes 12 to the right and fades, and the next number is on top |
| The line "12, 1 can, Door 8, OK, at 5" in the book, from the start of step 5 | the row "73, 1 can, Door 8". Keys are made by chance, so it is another number here | first line of the book | only in step 5, step 6 starts on a new page. The light goes over it and does not stop there, because the door is another one (the key is another one). It is not in the live numbers |
| The door with a 5 | the same | bottom middle | the app sells water cans, so door and cans are in both views |
| The cans | the same | right of the door | a can that nobody wanted has a red "?" on it |
| The sign with the day and the time | the same | above the door | |

Bubbles, Shop view: "1 can, Door 5", "12: 1 can, Door 5", "OK, at 5". Computer view: "POST Door 5", "POST 12: Door 5", "201: at 5". 201 means "made" (topic "Request and response"). The saved answer is the same, so the second time it is 201 again.
**Live numbers under the picture.** Everything counts cans, and only of Door 5.
- "Cans wanted": goes up when the call with the new wish begins.
- "In the book" ("In the database"): the cans of all full lines of **this day**. In step 4, `set` and `version` the label is "On the board" ("In the table"), and it is the big number there.
- "At the door": only in scenes with a five o'clock.
- "Calls" ("Requests"): only in `version` bad and `token` bad.
- When a new day begins in steps 2, 6 and 7, all of them go back to 0, the cans of the day before are gone, and the old lines in the book turn grey and do not count any more. Step 8 has one order for Sunday, so there nothing goes back to 0.
- Red only when it is really wrong: more in the book than wanted, a wish that was refused or overwritten, or at the door not the same as wanted when all cans of this day stand (when none comes: 1.8 s after F, the last missing one: 0.5 s later).

| Scene | Cans wanted | In the book, or on the board | At the door |
|---|---|---|---|
| 1 | 1 at 1 | 1 at 3.8 | 1 at 9.8 |
| 2 Monday | 1 at 1 | 0 | 0, red from 8.8 to 12 |
| 2 Tuesday, all 0 at 12 | 1 at 13 | 1 at 15.8 | 1 at 22.3 |
| 3 | 1 at 1 | 1 at 3.8, red 2 at 10.4 | 1 at 16.3, red 2 at 16.8 |
| 4 | 1 at 0, 2 at 13, 3 at 25, 0 at 37 | 1 at 0, 2 at 15.8, 3 at 27.8, red 4 from 33.4 to 39.8, then 0 | not shown |
| 5 | 1 at 1 | 1 at 4.6 | 1 at 16.8 |
| 6 Monday | 1 at 1 | 1 at 4.6, red 2 at 12 | 1 at 17.8, red 2 at 18.3 |
| 6 Tuesday, all 0 at 25 | 1 at 26.5 | 1 at 30.1 | 1 at 42.3 |
| 7 Monday | 1 at 1 | 1 at 4.6, red 2 at 5.3 | 1 at 11.3, red 2 at 11.8 |
| 7 Tuesday, all 0 at 18.5 | 1 at 20 | 1 at 23.6 | 1 at 29.8 |
| 8, one order over all days | 1 at 1 | 1 at 4.6, red 2 at 20.6 | 1 at 27.8, red 2 at 28.3 |
| 9 | 1 at 1, 2 at 13, 3 at 27 | 1 at 9, 2 at 16.6, 3 at 30.6 | 1, 2, 3 at 36.8, 37.3, 37.8 |
| `set` good | 1 at 0, 2 at 1 | 1 at 0, 2 at 3.8 | not shown |
| `set` bad | 1 at 0, 2 at 1, 3 at 6 | 1 at 0, 2 at 3.8, 3 at 8.8, red 2 at 14.8 | not shown |
| `version` good | 1 at 0, 2 at 1, 3 at 12.5 | 1 at 0, 2 at 3.8, 3 at 15.3 | not shown |
| `version` bad | 1 at 0, 2 at 1 | 1 at 0, 2 at 3.8. Calls 1, 2, 3 at 1, 7.6, 14 | not shown |
| `once` good, `finger` good | 1 at 1 | 1 at 4.6 | 1 at 16.8 |
| `once` bad | 1 at 1, 2 at 9 | 1 at 4.6, red from 11.6 | 1 at 17.8, red from 18.3 |
| `finger` bad | 1 at 1, 2 at 9 | 1 at 4.6, never red, because nobody notices it | 1 at 17.8, red from 18.3 |
| `key` good | 1 at 1, 2 at 15.5 | 1 at 4.6, 2 at 19.1 | 1 at 24.8, 2 at 25.3 |
| `key` bad | 1 at 1, 3 at 9 | 1 at 4.6, red from 11.6, 3 at 19.6 (not red any more) | not shown |
| `token` good | 1 at 1 | 1 at 11.1. An empty line is 0 | 1 at 23.3 |
| `token` bad | 1 at 1 | 1 at 17.8. Calls 1, 2, 3 at 1, 7.6, 14.2 | 1 at 23.8 |
| "Try it yourself" | 2 all day | as the lines come, red from the moment of the red message | red when it is not 2 |

## Times, the same in every scene

Every moment was calculated with a script. All scenes are fixed, without chance. T is the moment when somebody begins to speak or taps.
- The words leave at T + 0.6 and are at the shop at T + 1.8.
- Without numbers (steps 1 to 4, `set`, `version`, the first call of `token`): written at T + 2.8, the answer is heard at T + 4.0.
- With numbers: he looks for 0.8 s (a light goes over the lines), so found or not found at T + 2.6. New: written at T + 3.6, heard at T + 4.8. Found: the old line lights up, nothing is written, heard at T + 3.8.
- Number first (step 7 from Tuesday on, steps 8 and 9, `key`, the switch): the number alone stands in the line at T + 2.2, with "on it" in the answer column. The rest of the line is there at T + 3.6 as before. A second phone knows at T + 2.4 of its own call if the number is taken. It needs no other look.
- Cut "before": at T + 1.2, and nobody at the shop hears anything. Cut "after": 0.6 s after the line is written, when the answer is half way down.
- An answer that is heard stays in the bubble of the one who called for 1.4 s. The bubble at the shop is there from the moment of the answer until it is heard or cut. No bubble ever holds two things. Ramya tears the slip off 0.6 s after she hears it.
- Five o'clock at F: the sign changes, the cart comes in, the first can stands at F + 1.8, each next one 0.5 s later. The cart leaves 0.6 s after the last one. Yamuna leaves the phone 0.4 s after her last words were heard, needs 1 s to the back door, and is out before F in every scene.

## Steps

| Step | The one new idea | What moves in the shop | In the computer | True all the time |
|---|---|---|---|---|
| 1 | One request, one answer, one result | Loop 17 s. T = 1, written 3.8, heard 5. F = 8, one can at 9.8 | request, new row, answer | The book is empty before 3.8. One line, one can |
| 2 | No answer does not say what happened | Loop 30 s. "Monday": T = 1, cut before at 2.2. F = 7, no cart comes, the place at the door is empty until 12. "Tuesday": T = 13, written 15.8, cut after at 16.4. F = 20.5, one can at 22.3 | request lost, then answer lost | Ramya never hears an answer, and both times her bubble is the same. No line for Monday ever |
| 3 | Asking again does the work again: retry | Loop 25 s. T = 1, written 3.8, cut after at 4.4. T = 7.6, written 10.4, heard 11.6. F = 14.5, cans at 16.3 and 16.8, the second with "?" | the same request two times, two rows | After 10.4 there are two lines with the same words |
| 4 | Some requests are safe to repeat: idempotent | Loop 49 s, the board starts with 1. Four pairs at T = 1, 13, 25, 37. The first of each pair is cut after (T + 3.4), the beep ends at T + 5. The second begins at T + 5.6, is done at T + 8.4 and heard at T + 9.6. "How many cans?" 1 and 1. "Make it 2" 2 at 15.8 and 21.4. "One more" 3 at 27.8 and 4 at 33.4. "Stop my cans" at 39.8 the row is gone, at 45.4 "Not here" | GET, PUT 2, POST one more, DELETE, then 404 | Only in the pair "One more" does the second time change the board. There "Two times" stands in red beside the 4 from 33.4 to 39.8. A small light on the board for each time that he looks or writes |
| 5 | The number of the wish and the saved answer: idempotency key | Loop 24 s. Pad 12. T = 1, written 4.6, cut after at 5.2. T = 8.4 with 12, found at 11, heard 12.2, torn off 12.8, then 13 is on top. F = 15, one can at 16.8 | key 12, order and answer in one row | One line of Door 5 with 12 from 4.6 to the end, below the 12 of Door 8, which is there from the start. The slip stays on the pad until the answer is heard |
| 6 | The number belongs to the wish, not to the try | Loop 49 s. "Monday": pad 13. T = 1, torn off at 1.3, written 4.6, cut after at 5.2. T = 8.4 with 14 (torn off 8.7), written 12, heard 13.2. F = 16, two cans 17.8 and 18.3. "Tuesday" from 25 on, the door is empty again: pad 15. T = 26.5, written 30.1, cut after at 30.7. T = 33.9 with 15, found 36.5, heard 37.7, torn off 38.3. F = 40.5, one can at 42.3 | a new key for each sending, then the same key | Monday two lines, 13 and 14. Tuesday one line, 15. The lines of Monday stay in the book, but grey from 25 on, and they do not count |
| 7 | Two at the same moment: look first is not enough, one number only once | Loop 37 s. "Monday": pad 16. Ramya T = 1, Arul T = 1.7. Murali finds nothing at 3.6, Yamuna finds nothing at 4.3, written at 4.6 and 5.3, heard 5.8 and 6.5. F = 9.5, two cans. "Tuesday" from 18.5 on: pad 17. T = 20 and 20.7. The number 17 stands there at 22.2 with "on it", Yamuna sees it at 23.1 and says "Somebody is on it", the line is full at 23.6. Heard 24.8 and 24.3. F = 28, one can at 29.8 | two taps, two servers, the unique rule, 409 | On Monday nobody writes before both have begun to look (4.3 is before 4.6). On Tuesday there is never a second line with 17. The two lines with 16 are grey from 18.5 on |
| 8 | How long a number is kept | Loop 35 s, empty book, pad 18. "Monday": T = 1 "18: 1 can for Sunday", written 4.6, cut after at 5.2. At 7 Ramya goes out over the left edge with a bag. "Tuesday night" from 11 to 14.5, the picture gets darker. At 13 Murali rubs out the number and the answer, the order stays in the line. "Wednesday": Ramya is back at 15.5. T = 17 with 18: there is no 18 any more, so the number stands in a new line at 19.2, and the line is full at 20.6, heard 21.8, torn off 22.4. "Sunday" F = 26, two cans 27.8 and 28.3 | the phone gets grey, "No network", from 7 to 15.5. The key is deleted, the order stays | The order line of Monday never goes away. From 13 on its number is gone. Yamuna sits at her phone all the time and nobody calls her. She goes out at 22.2 |
| 9 | Where you meet it | Loop 46 s, empty book, one day. Pad 19: T = 1, cut before at 2.2, T = 5.4, written 9, heard 10.2. Pad 20: T = 13, written 16.6, cut after at 17.2, T = 20.4, found 23, heard 24.2. Pad 21: T = 27 and 27.7, number at 29.2, "Somebody is on it" at 30.1, written 30.6, heard 31.8 and 31.3. F = 35, three cans 36.8, 37.3, 37.8 | the payment is only an example in the words, the picture stays the water app | Three wishes, three lines, three cans, and no "?" |

Each step uses the one before. From step 5 on there are always numbers, and from step 7 (Tuesday) on the number is written first, also in step 9. In step 8 too: 18 at 3.2 and 19.2, the rest of the line at 4.6 and 20.6. Yamuna and her phone stay from step 7 on.

## Types

They answer two questions, and the intro says so. Group 1: the words are safe, nothing is remembered (`set`, `version`). Group 2: how the shop sees that it is the same wish (`once`, `finger`, `key`, `token`). `set` and `version` use the board, the others the book.
Left out on purpose: the inbox of a program that reads from a queue (the same idea as `key`, shown in "Webhooks" and "Outbox and CDC"), locks that go over more than one server (own topic "Distributed locks").

| Type and day | The one idea | What moves (in the computer: the same with requests and rows) | True all the time |
|---|---|---|---|
| `set` good | The whole number, not one more | Loop 18 s, board 1. T = 1 "Make it 2", 2 at 3.8, cut after at 4.4. T = 7.6, again 2 at 10.4, heard 11.6. Wanted 2 | From 3.8 on the board says 2 |
| `set` bad | A late second try wipes out a change in between | Loop 23 s, Arul is there and calls Yamuna. T = 1 "Make it 2", 2 at 3.8, cut after at 4.4. Arul T = 6 "Make it 3", 3 at 8.8, heard 10. Ramya T = 12 "Make it 2", 2 at 14.8, heard 16. Wanted 3 from 6 on. The 2 is red from 14.8 on | The 3 stands there only from 8.8 to 14.8 |
| `version` good | Change it only if nothing changed | Loop 29 s, the board starts with 1 and "A". Arul is there and calls Yamuna. T = 1 "If A, make it 2", 2 and "B" at 3.8, cut after at 4.4. Arul T = 6 "How many cans?", heard 10 "2, letter B" ("200: 2, tag B"). Arul T = 12.5 "If B, make it 3", 3 and "C" at 15.3, heard 16.5. Ramya T = 18.5 "If A, make it 2", at 21.3 "No, it is C now" ("412: tag is C"), heard 22.5 | From 15.3 on the board says 3 and C. Each change has a new letter, and no letter comes twice |
| `version` bad | The "no" can come from your own first try | Loop 24 s. T = 1 "If A, make it 2", 2 and "B" at 3.8, cut after at 4.4. T = 7.6 the same again, at 10.4 "No, it is B now", heard 11.6, a "?" beside Ramya from 13 until 14. T = 14 "How many cans?", heard 18 "2, letter B" | From 3.8 on the board says 2 and B. Nothing is wrong there, only the third call is extra |
| `once` good | The order itself shows that it is the same | Loop 24 s, column "Day", no pad. T = 1, "Mon, 1 can, Door 5" written 4.6, cut after at 5.2. T = 8.4, found 11, "Door 5 has one", heard 12.2, so she knows that her order is there. F = 15, one can | One line. The answer to a second call is the same words as on the bad day |
| `once` bad | A real second wish is refused | Loop 25 s. T = 1, written 4.6, heard 5.8. T = 9, found 11.6, "Door 5 has one", heard 12.8. F = 16, one can at 17.8. Wanted 2 from 9 on | One line, and Ramya knows it |
| `finger` good | The same words in a short time | Loop 24 s, column "Time", the sign says 9:00, from 7.5 on 9:01. As `once` good, the answer is "OK, at 5" | One line, "9:00" |
| `finger` bad | Two real wishes look the same | Loop 25 s, Arul is there and calls Yamuna. Ramya T = 1, written 4.6, heard 5.8. The sign says 9:02 from 8 on. Arul T = 9, found 11.6, "OK, at 5", heard 12.8. F = 16, one can. Wanted 2 from 9 on | One line. No red before 18.3, because nobody notices it. Then "At the door" is red |
| `key` good | Same number: again. New number: new wish | Loop 32 s, pad 12. T = 1, written 4.6, cut after at 5.2. T = 8.4 with 12, found 11, heard 12.2, torn off 12.8. T = 15.5 with 13, written 19.1, heard 20.3. F = 23, two cans 24.8 and 25.3. Wanted 2 from 15.5 on | Two lines with the same words and two numbers |
| `key` bad | One number for two different wishes | Loop 26 s, no five o'clock, pad 14. T = 1 "14: 1 can, Door 5", written 4.6, heard 5.8, **not** torn off. T = 9 "14: 2 cans, Door 5", found 11.6, "14 was for 1 can", heard 12.8. Torn off at 14. T = 16 "15: 2 cans, Door 5", written 19.6, heard 20.8 | Never a line "14, 2 cans" |
| `token` good | First a number from the shop, then the order | Loop 30 s, no pad. T = 1 "A number, please", line "31, empty" at 3.8, heard 5. T = 7.5 "31: 1 can, Door 5", the line is full at 11.1, cut after at 11.7. T = 14.9 the same, found 17.5, heard 18.7. F = 21.5, one can | One line with 31 |
| `token` bad | One more trip, and numbers that nobody uses | Loop 31 s. T = 1, line "31, empty" at 3.8, cut after at 4.4. T = 7.6 again, "32, empty" at 10.4, heard 11.6. T = 14.2 "32: 1 can, Door 5", full at 17.8, heard 19. F = 22, one can. "Calls" 3 ("Requests" 3) | Line 31 stays empty until the end |

In the good and bad days of `set`, `version` and `key` bad there is no cart.

## Try it yourself

One day, Ramya wants two cans, one after the other. The first call begins at 1, the second wish 3 s after the first one was answered. The book is empty at the start, pad 22. F is 3.2 s after the last answer was heard. The day ends 7 s after the last can stands, then a new day starts by itself. **Each change of a control starts a new day at once.** At the start: "No number", and all switches are off. A switch that comes into view is off too.

| The learner can | What breaks | How to fix it |
|---|---|---|
| Three buttons: "No number", "With her numbers" ("With a key"), "One for each door and day" | the third: she wants two and gets one | the numbers |
| Switch "Cut a call" ("Lose an answer"): the first call, after it is written. She calls again 3.2 s later | no number: one can too many | the numbers |
| Switch "Arul calls too" ("Tap twice"): with the second wish, 0.7 s after Ramya, on Yamuna's phone | without numbers, and also with them: one can too many | the numbers **and** "Write the number first" |
| Switch "Write the number first" ("Save the key first"), only with numbers | | |
| Switch "Tear it off too early" ("New key each time"), only with numbers. She tears it off 0.3 s after she begins, so Arul finds the next one on top | with a cut call or with Arul: one can too many each, and "Write the number first" does not help, because the numbers are different | turn it off |

All 24 combinations were calculated. Wanted is always 2. Cans at five:

| Way | Cans |
|---|---|
| No number | 2, plus 1 with a cut call, plus 1 with Arul (at most 4) |
| With her numbers | 2, plus 1 with a cut call **and** too early, plus 1 with Arul **and** (too early **or** not "number first") |
| One for each door and day | always 1. The book has only one line for each door and day, so Yamuna and Murali both say no to the second wish |

Live messages. A red one stays until the new day, or until the next red one comes. Among the green ones the newest is shown. The shortest is 6.8 s.

| Message | When | At least |
|---|---|---|
| Two wishes, two cans. But only because no call is cut | no number, no switch, all day | 24 s |
| There is no number on the order. Watch what happens now (green) | no number, with a switch, from the start | 10 s |
| Red: Ramya called again, and Murali wrote a second line. Let her use her own numbers | no number and cut, from the second line on | 7.7 s |
| Red: Ramya and Arul both called for the same can, and both calls are in the book. Let them use numbers | no number and Arul, from his line on | 14 s |
| Each wish has its own number | numbers, not too early, or too early without any trouble, from the start | 11 s |
| She tears the slip off too early. Watch the numbers (green) | numbers, too early, with a cut or Arul, from the start | 12 s |
| Murali found the number, and only gave the same answer again | numbers and cut, when he finds it | 7.3 s |
| Yamuna saw that somebody is on it. So there is only one line | numbers, Arul, number first, when she sees it | 7.2 s |
| Red: the same wish got a new number. Tear it off only after the "OK" | numbers, too early, when the line too many is written | 14 s |
| Red: both looked before one of them wrote. Write the number first | numbers, Arul, no "number first", from his line on | 14 s |
| Only one line for each door and day. A second call does no harm | third way, from the start, or when the second try is found | 6.8 s |
| Red: she really wants a second can, and does not get it. Try the numbers | third way, when the second wish is refused | 13 s |
| Two wishes, two cans | numbers, no red one, from the moment when the second can stands | 7 s |

No message asks for a switch that is hidden at that moment, except "numbers", and that is a button that is always there.
The parts of this page are step 3, 5, 6 and 7, with the types `key` and `once`. How long a number is kept is only in step 8, because it needs more than one day.

## Sizes

Phone box 380 x 460, wide box 860 x 480. The corner from x 282 to 380, y 0 to 121 stays empty on the phone (on the wide one from x 762). All words have size 14, weight 600. Their widths were measured in Chrome with the fonts of the site.
Checked with a script for both boxes, both views together (the wider word counts): nothing overlaps, nothing is outside or in the corner, and no path goes over a person, a name or another thing.

| Thing | Phone (x, y) | Wide (x, y) |
|---|---|---|
| Shop (a frame around the next five) | 6 to 276, 4 to 124 | 20 to 520, 8 to 136 |
| Murali, name below (39, "Server 1" 49) | 14 to 50, 36 to 100. Name middle x 32, 104 to 120 | 36 to 76, 40 to 112. Name middle x 56, 116 to 132 |
| Yamuna, name below (49, "Server 2" 51) | 80 to 116, 36 to 100. Name middle x 98 | 130 to 170, 40 to 112. Name middle x 150 |
| Bubble of Murali, at most 125 and 12 for the edge | from x 14, y 8 to 30 | from x 36, y 12 to 34 |
| Bubble of Yamuna, at most 111 and 12 | from x 152, y 8 to 30, in the same row as the bubble of Murali, which ends at x 151 at the latest | from x 210, y 12 to 34 |
| Back door | 236 to 274, 34 to 100. Her feet and the foot of the door are both at y 100, and she is 64 high | 464 to 510, 36 to 112. Feet and door at y 112, she is 72 high |
| Wire 1, the paper on it is 22 wide | middle x 58, y 126 to 316 | middle x 96, y 138 to 340 |
| Wire 2 | middle x 128 | middle x 190 |
| Second wire from Ramya's phone (Computer view) | along y 322, from x 50 to 128 | along y 346, from x 76 to 190 |
| The cut, 28 x 28 | middle y 218 | middle y 239 |
| Book or board | 146 to 374, 134 to 254. Heading y 138, five rows of 19 from y 158 | 230 to 840, 146 to 290. Heading y 152, five rows of 22 from y 174 |
| Its columns: at most "9:00" 28 or the heading "Time" 30, "2 cans, Door 5" 87, "201: Sunday" 73 | x 152, 186, 282 | x 244, 330, 560 |
| Bubble of Ramya, at most 146 ("Ramya: 16: 1 can, Door 5") and 12 | from x 146, y 260 to 282 | from x 230, y 298 to 320 |
| Bubble of Arul, at most 133 and 12 | from x 146, y 286 to 308 | from x 230, y 324 to 346 |
| Ramya, name below (41) | 14 to 50, 336 to 404. Name middle x 32, 408 to 424 | 36 to 76, 352 to 424. Name middle x 56, 428 to 444 |
| Arul, name below (26) | 80 to 116, the same y. Name middle x 98 | 130 to 170. Name middle x 150 |
| Pad, "Slips" 29 or "Key" 23 below | 146 to 182, 336 to 378. Word middle x 164, 382 to 398 | 230 to 270, 352 to 398. Word middle x 250, 402 to 418 |
| Sign, at most "Tuesday night" 86 | from x 196, y 318 to 334 | from x 320, y 352 to 368 |
| Door | 196 to 230, 344 to 440 | 320 to 364, 374 to 466 |
| Cans, at most four, each next one 23 (wide 34) further | from x 236, 22 wide, y 400 to 440 | from x 372, 30 wide, y 418 to 466 |
| Cart with Yamuna, her name above (49) | 330 to 378, 360 to 440. Name middle x 351, 340 to 356 | 520 to 600, 380 to 466. Name middle x 560, 360 to 376 |

Paths:
- The letter of `version` stands right of the big number on the board: number from x 210, letter from x 250 (wide 440 and 500), below the heading.
- The papers go only up and down on the wires, between the shop and the home, left of the book.
- Yamuna goes to the back door in a straight line to the right. Her bubble is gone before that, and her name is hidden while she walks.
- The cart comes in and goes out over the right edge, along the ground. The cans go from the cart to the left, to their places, before the cart leaves.
- Ramya goes out and comes in over the left edge in step 8, and nobody else stands there. Her name is hidden while she is away.
- A slip that is torn off goes 12 to the right and fades, at the same height as the pad. It stays below the bubble of Arul and left of the sign and the door, on both boxes.

## Ideas for the code (the Builder decides)

- Backend ("Mainly used here"): `POST /orders` with the header `Idempotency-Key`. No key: 400. New key: save key, order and answer. Same key: the saved answer. Same key with other content: 422. Still busy: 409. Node.js can do it with `node:http` and a `Map`, and the note says that a real server saves it in a database. C# the same with a `ConcurrentDictionary` and `TryAdd`.
- Frontend ("Important part"): the key is made once for each order with `crypto.randomUUID()` (it needs HTTPS or localhost), it is kept until the answer comes, and the same key goes with each try.
- DevOps ("Small part"): PostgreSQL (`PRIMARY KEY` or `UNIQUE`, `INSERT ... ON CONFLICT DO NOTHING`, delete old keys) and Redis (`SET key value NX EX 86400`). "Which type?" can show `set`, `version`, `once`, `finger`, `key`, `token` in the backend.

## Facts

Read on the official page itself, except where it says otherwise.

| Fact | Page |
|---|---|
| A method is idempotent if many same requests have the same intended effect on the server as one. PUT, DELETE and the safe methods (GET, HEAD, OPTIONS, TRACE) are. The answer may be different. A client may repeat them by itself when no answer came. It should not do that with others, unless it knows that it is safe. | https://www.rfc-editor.org/rfc/rfc9110.html, 9.2.2 |
| `If-Match`: the server must not do the request when the tag is another one, and may answer 412. If the change was already made, it may also answer with success, because the first answer was perhaps lost. This protects from the "lost update". | the same page, 13.1.1 |
| The header `Idempotency-Key`: a value that the client makes, a UUID or something like it is recommended. It must not be used again with other content. Same key and the work is finished: the result of the first one. Still busy: 409. Other content: 422. Key missing where it is needed: 400. The server says how long a key is kept. Stripe and Adyen are named as users. It is a draft, not a finished standard. | https://datatracker.ietf.org/doc/html/draft-ietf-httpapi-idempotency-key-header-09 |
| POST and PATCH are not idempotent, and this header can make them so. 400, 409 and 422 as above. | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Idempotency-Key |
| The library of Stripe for Node.js tries again by itself and adds such keys. (The website of Stripe is blocked here, so nothing is said about how long Stripe keeps a key.) | https://github.com/stripe/stripe-node, `README.md` |
| Amazon EC2: a client token makes a request idempotent. The same token with the same content succeeds without doing more. With other content there is an error. | https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html |
| SQS FIFO queues: the same message inside 5 minutes is taken only once. With content-based deduplication, the queue makes the ID from the content of the message. | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html |
| Powertools for AWS Lambda saves the state "in progress", the result and an end time for each key. The normal time is one hour, and it can be changed. A second one at the same moment is refused. If the first one stops in the middle, the state "in progress" runs out. | https://docs.aws.amazon.com/powertools/python/latest/utilities/idempotency/ |
| `ON CONFLICT DO NOTHING` does not insert a row that breaks a unique rule. | https://www.postgresql.org/docs/current/sql-insert.html |
| When two insert the same value at the same time, the second one waits until the first one is saved, and then the rule stops it. | https://www.postgresql.org/docs/current/index-unique-checks.html |
| Redis `SET` with `NX` sets a key only if it is not there, and `EX` lets it run out. | https://redis.io/docs/latest/commands/set/ |
| A service can give out the numbers first: Google Drive makes file IDs that are then used in the create request. | https://www.googleapis.com/discovery/v1/apis/drive/v3/rest, `files.generateIds` |

Simpler than in real life, on purpose:
- A real key is long and random. The words say so.  Real servers often look for the key together with the user.
- An app decides after a waiting time that no answer comes (a timeout). Here the learner sees at once that something was lost.
- In step 7 the number stands there first and the rest comes a moment later. The other common way is to save all of it in one transaction. Then the second server waits a moment and gets the saved answer, and not 409.
- After a 409 an app normally tries again a little later. Here it does not need to, because the first request of the same phone gets the answer.
- Real servers often keep keys for hours or days. In the picture a day is some seconds.
- If the server stops between the two writes, the number would stay "on it" for ever. Only the recap says it.

For the checks: in `viewWords` use whole words. Only Shop: Murali, Yamuna, slip, book, call, beep, board, pad. Only Computer: app, database, request, row, server, key, table, retry, network, tap. In both: phone, order, number, answer, can, door, line.
In step 2, `once` bad and `finger` bad somebody does not get a can that was wanted. The words say it.

## Problems of the Story checker, round 1

Must fix: words that teach something wrong or contradict each other**

1. **`content.js` step 5 Shop, with types `key` and `token`** (rules: "Does the comparison stay true?"; types must really differ).
   - Sentence: "So Murali gives her a pad of coupons. Each has its own number".
   - In Shop view the shop makes the numbers already in step 5. But `key` is called "The number of the caller", and `token` is called "The shop gives the number" with the gain "Only the shop makes the numbers". So in Shop view `key` and `token` are the same thing.
   - The Computer view says the opposite of step 5 Shop: "the app makes a number for each order". The plan also says that the asking side "makes the number itself".
   - The numbers must come from Ramya. If they do, say why the numbers of two doors do not get mixed up.

2. **`types.js` `key`, "What you gain", Shop and Computer, en and ta** (Facts; two parts contradict each other).
   - Sentence: "A second try and a new wish can never be mixed up, also with the same words." / "A retry and a new order can never be mixed up".
   - "Never" is false. Step 6 mixes them up, because a new number on a retry makes two cans.
   - With a coupon that was not torn off (`key` bad) and the same words, a real new wish gets only the old "OK" and no can. It is true only if the numbers are used in the right way.

3. **`types.js` `version`, "What you gain", Shop and Computer, en and ta** (Facts).
   - Sentence: "A second try can never wipe out what somebody else changed." / "A retry can never wipe out…".
   - The words compare only the number ("If it still says 1", "If the row is still at 1"). If somebody makes it 2 and then 1 again, the old retry goes through and wipes that out.
   - "Never" is true only for a tag that is new after each change, and the words do not mention one.

4. **`types.js` `version`, Computer view, both days, and the plan row "tag A", "tag B", "tag C"** (mistakes list: "A thing in the picture that the story never explains").
   - Sentence: "If the row is still at 1, set it to 2."
   - The picture shows a tag, and the technical name is "If-Match", but no sentence says what a tag is or that the request carries it. If-Match compares the tag, not the value 1.

5. **`types.js` `token`, "What you gain", Shop** (Facts; the Tanglish must say the same as the English).
   - Sentence: "so nobody can invent one or use one twice by mistake."
   - The caller can very well use 31 twice by mistake for a new wish, just as in `key` bad.
   - The Tanglish says something else: "oru number rendu per-ku varadhu" (two people never get the same number). The Computer text says that too, and it is the right one.

6. **`content.js` recap, "You may not need it when", en and ta** (contradicts the type `set`).
   - Sentence: "The request only reads, sets a value, or deletes. Then it is already safe to repeat."
   - `set` bad shows that a late "set it to 2" wipes out Arul's 3. The sentence needs the condition that nobody else changes it in between.

**Must fix: the plan in `stories/idempotency.md`**

7. **"People and things" (beep) and step 4** (the picture must match all the time).
   - Sentence: "from the cut on, for 1.6 s", with the pairs "cut after (T + 3.4), the second at T + 4.6".
   - The beep fills Ramya's bubble until T + 5.0, but her second call begins at T + 4.6. For 0.4 s the same bubble must show both, in all four pairs. All other scenes leave 3.2 s after the cut.

8. **"Sizes", wide box** (nothing on top of another thing; the plan says "nothing overlaps").
   - Sentence: "A coupon that is torn off goes up by 12 and fades, and stays right of Arul."
   - On the wide box the pad is at x 230 to 270, y 352 to 398, so the paper goes up to y 340. Arul's bubble is at x from 230, y 324 to 346.
   - His bubble is there at that time: in step 7 Tuesday Ramya tears at 25.4 and his answer stays until 26.3; in step 9 she tears at 32.4 and it stays until 33.3. So the coupon goes over his words. The phone box is fine.

9. **"Sizes", back door** (the picture must be believable).
   - Sentence: "Back door 240 to 270, 72 to 122", and Yamuna "goes to the back door in a straight line".
   - On the phone the door is 50 high and she is 64 high. Her feet are at y 100, but the door ends at y 122. On the wide box the door is 58 high and she is 72 high, with her feet at 112 and the door ending at 134.
   - She cannot go through it: her head is above the door and her feet hang in the air.

10. **Live numbers** (the numbers must match the words).
    - Sentence: "Mark a number red only when it is really wrong: more lines than wishes".
    - The plan does not say how "Cans wanted" and "In the book" count on the second day. In step 6 "The lines of Monday stay in the book". So on the good Tuesday there are 3 lines for 1 wish (2 with Monday), and the rule makes the good day red. If Monday's lines stay in step 7 too, the same happens there (16, 16, 17).
    - Say for steps 2, 6 and 7 what both numbers show on Tuesday.

11. **Live numbers in step 4, `set` and `version`** (the label must match the picture).
    - Sentence: "Cans wanted", "In the book" ("In the database").
    - These scenes show the board "Every morning" and no book, so "In the book" names something that is not there. Step 4 also gives no value for "Cans wanted" in any of its four pairs.

12. **Steps 8 and 9, Yamuna at the phone / "Server 2"** (writer's lesson: "What was introduced in one step … stays in the later steps, or the words say why not").
    - Sentence: "only in step 7, the last double call of step 9 … In all other scenes nobody is there".
    - Step 7 says "Now there are two servers". In step 8 the second server is gone without a word, and in step 9 it appears in the middle of the loop. In Shop view nothing says how Yamuna gets to the phone in step 9.
    - Let them stay, or say in the words why they are away.

**Tanglish** (rule: "sound like a friend talking", spelling)

13. **`types.js` `token`, "What it costs", Shop and Computer**: "Sila number kudukka padum, aana use aagave aagadhu." The form "kudukka padum" is written Tamil, not how a friend talks (for example "Sila number kuduthuduvanga" in Shop, "Sila number kuduthudum" in Computer).

14. **`content.js` recap, "Use it when"**: "so idhu ellame marubadi anuppa padalam". This has the same problem and is hard to understand (for example "idhu ellame marubadi vara vaaipu iruku").

15. **`types.js` `version`, good and bad, and the stairs and shared page examples**: "Innum 1 nu iruntha", "off-a iruntha", "save panniruntha". The spelling is wrong. `content.js` of this topic and nearly all other topics write "irundha".

**What I checked and found right**

- **Times:** I worked out all step and type times again from the plan's rules, by hand, including `version`, `token` and `set` bad. They are right, apart from point 7.
- **"Try it yourself":** A script calculated all 24 combinations. The numbers of cans and the shortest message times are right (6.8 s is the shortest).
- **Sizes:** I measured the words in Chrome with the fonts of the site. The headlines and rows fit in the columns of the book. The places do not overlap, apart from points 8 and 9.
- **Stripe and Adyen:** Their own pages are blocked here too. Web search results from their official documentation, and the IETF draft, confirm that both take an `Idempotency-Key` header.
- **IETF draft:** It is still a draft, and nothing calls it a finished standard. The newest version is -09, not -07. It still says 400, 409 and 422, so only the link in the plan is old.
- **Google:** Its guide (google.aip.dev) is blocked here and I could not check it. No text for the learner depends on it. I also did not check the Google Drive line under "Facts".
- **Length of steps 4, 5 and 7:** They have 90, 87 and 86 words in Computer view. Each is one idea, and other passed stories have up to 93, so this is not a problem.
