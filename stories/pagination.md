State: written
Round: 3

# Pages of a long list

Folder: `src/topics/pagination/`. Words: `content.js` and `types.js`. The Builder adds every `sim:`, `labels` and `moods`. The first view is called **Home**, and its heading is "At home".

## The story

Rajam Teacher sits in her chair with bad knees, and her grandchildren read her the cards that old pupils send for Teachers' Day. The cards hang on one long string, the newest next to the door.
First Surya reads all twenty in one go and she falls asleep. Then they read four at a time and count from the door, and a new card makes her hear one twice, and a card that is taken away makes her miss one.
So she remembers the last card instead of the count, and on Teachers' Day she hears all sixteen, each one once.

Why it differs from the nearest topics: "Event streaming" also has a long paper and a place where each reader goes on, but there nothing moves and nothing is taken away, and the question is that everybody reads for himself. Here the list **moves** while it is read, and that is the problem.
"Index" shows how one row is found. Step 6 only uses it. "REST, GraphQL and gRPC" is about which parts of a thing come, here it is about how many things.
"Unique IDs": there is one counter here (each new card gets the next number), as in its type `counter`. "Stateless servers" said that a server forgets. Step 3 uses it.

## People and things: what stands for what, and where

Each thing has one place in both views, and both views have the same movement. See "Sizes" for the places.

| At home | In the computer | Notes |
|---|---|---|
| Rajam Teacher in her chair, name "Teacher". Awake, asleep (eyes closed, "Zzz") | a phone, name "Phone". Asleep: the screen is dark. The user is not drawn, the phone stands for the user | always in the same place |
| Two rows of four cards beside her: below what she hears now, above the four before. Copies, a little smaller. The cards themselves never leave the string | two rows of posts on the phone: the newest page below, the page before above | **No flight.** When a card is read, it lights up yellow on the string, and in the same moment its copy pops up in the row. When the next reader begins to read, the lower row moves up and the lower one starts empty |
| What Teacher says, in one line under the rows: "Skip eight, read four", "After 17, please" | the request: "Skip 8, send 4", "After 17, send 4" | comes 0.8 s before the reader starts, and stays until the reading ends |
| The string with cards, in a snake: row 1 from left to right, row 2 back, and so on. The newest is place 1, next to the door | the list in the database, the posts joined by the same thin line. A thin frame around it with the look of a table | up to 24 places |
| A card: a small coloured picture (star, sun, leaf, boat …) and its number. In step 7 and `token` good: a flower badge with a digit, and the number. In `day`: "Tue" and the number | a post: a small round face and its ID. Badge with a heart and the likes. "Tue" and the ID | |
| The reader: Surya, Diya, and Kavin only in `held` bad. Each has an own shirt colour. The name stands in the fixed place beside the door, never on the walking child | the place where the database reads: a small blue frame with an arrow. The same colours. The fixed name says which server asked: "Server 1", "Server 2". In the two `held` scenes: "Cursor 1", "Cursor 2", "Cursor 3" | they take turns: Surya, Diya, Surya … and Server 1, Server 2, Server 1 … |
| The door, left of row 1. Readers and new cards come through it | the server box. Requests and new posts come through it | |
| A small line beside the reader's name: "Counted: 8", "There is more", "That was all", "Nothing there" | "Rows skipped: 8", "There is more", "No more posts", "Empty page" | one short line, empty when there is nothing to say |
| A card that was heard twice: red in both rows and red on the string. The live number "Twice" | the same with a post | red until the next page is over |
| A card that is missed: a red dashed edge on the string, from the moment when the reader has gone past it. The live number "Missed" | the same with a post | it stays until the loop ends. This mark is for the learner. Nobody in the story sees it, because the words say that nobody notices |
| A slip, a bell, the tea tray, guests | page token, "Load more" button, help link, three more phones | only in the types, see there |

Nobody ever leaves with nothing, so `lost` is always 0. Cards that are missed or are read for nothing are own numbers.

## Times, the same in every scene

A reader comes in 0.3 s. Counting 0.4 s for each card: the child stops under it, the card gets a thin blue edge, and "Counted" goes up. Reading 0.7 s for each card. Going straight 1.2 s, whatever the distance: down the left side to the right row, then along the row, without a stop at any card, to the last card that was heard. Its edge lights up blue, then the reading begins with the next one.
Looking if one more hangs there 0.5 s (the child stands under the next place, the card is **not** yellow and no copy comes).
After the reading: the reader fades out in 0.3 s. Rest 2.5 s if nothing else is said. A new card comes, or one goes, 1.0 s after the reading ended, when no reader is there. It takes 0.6 s, and a second one starts 0.8 s after the first.
New card: it grows in the door and moves to place 1, and all others move one place along the snake at the same time. Card taken away: it turns pale and fades where it hangs, then the gap closes.
All orders are fixed, no chance. Every loop ends with a fade of 0.4 s. All times below are from a script.

"First 0.3–3.1" means: the reading begins at 0.3 and ends at 3.1.

## Steps

| Step | The one new idea | What moves at home | In the computer | True all the time |
|---|---|---|---|---|
| 1 | All in one go is too much | Loop 17.3 s. Cards 20 to 1. Surya reads all twenty, 0.3–14.3. Here the two rows show 20 small boxes with numbers (2 x 10). The first six are coloured. At 4.5 Teacher falls asleep, and all later boxes are grey. Live number "For nothing" goes up to 14 | The server sends all. At 4.5 the screen gets dark, the later posts come in grey | After 4.5 she never hears a card. Surya never stops before the end. No second reader |
| 2 | A page | Loop 16.7 s. The same twenty cards. Surya reads four 0.3–3.1, 5.6–8.4, 10.9–13.7, and between them he **stands** under the last card that he read. "Next four, please" | "Next four posts" | Never more than four without a rest. Teacher is always awake. Surya never goes back to the door, no counting. Nothing for nothing |
| 3 | The offset: count first | Loop 32 s. Surya "Skip nothing" 0.3–3.1. Diya comes at 5.6, counts 4, reads 7.5–10.3. Surya 12.8, counts 8, reads 16.3–19.1. Diya 21.6, counts 12, reads 26.7–29.5. The string does not change | "Skip 4, send 4" … "Rows skipped: 12" | Each reader starts at the door. Each count is longer than the one before (0, 1.6, 3.2, 4.8 s). Nothing twice, nothing missed |
| 4 | A new card, and one comes twice | Loop 22.1 s. First 20 to 17. At 4.1 card 21 comes. Diya counts 21 20 19 18, reads 17 16 15 14 (7.5–10.3). At 11.3 card 22 comes. Surya counts eight, reads 14 13 12 11 (16.3–19.1) | the same with posts | The first card of each later round is the last one of the round before, and is red. Never anything missed among the old cards. From 7.5 on "Twice" is 1, from 16.3 on 2 |
| 5 | One goes, and another is missed | Loop 22.1 s. First 20 to 17. At 4.1 card 19 goes. Diya counts 20 18 17 16, reads 15 to 12. Card 16 gets the red dashed edge at 7.5. At 11.3 card 14 goes. Surya counts 20 18 17 16 15 13 12 11, reads 10 to 7. 11 gets its edge at 16.3 | the same | 16 and 11 are never yellow and never in a row beside Teacher. Nothing twice. From 7.5 on "Missed" is 1, from 16.3 on 2 |
| 6 | The cursor | Loop 19.7 s. First 20 to 17. 4.1 card 21 comes. "After 17, please". Diya goes straight, reads 16 to 13 (7.1–9.9). 10.9 card 14 goes. "After 13, please". Surya reads 12 to 9 (13.9–16.7) | "After 17, send 4" | No counting. Nothing twice, no old card missed. The way takes the same time in both rounds. Card 21 is never yellow and has no red edge. It hangs at place 1 with a small dot "new" |
| 7 | A second part, when two are the same | Loop 25.9 s. Twelve cards, flowers and number: 5/11 5/4 4/9 3/12, 3/8 3/2 2/10 2/6, 2/3 1/7 1/5 1/1. Part 1: Surya reads the first four, 0.3–3.1. "After 3 flowers". Diya goes past 8 and 2 (red dashed edge at 7.1), reads 10 6 3 7, 7.1–9.9. At 12.4 the rows and marks fade, Teacher starts again. Part 2 from 13.0: Surya reads the first four, 13.3–16.1. "After 3 flowers, card 12". Diya reads 8 2 10 6, 20.1–22.9 | "After 3 likes", then "After 3 likes, post 12" | Exactly three cards have 3 flowers. Among cards with the same number of flowers the higher number hangs in front. Part 1 always misses 8 and 2, part 2 misses nothing. The string does not change |
| 8 | Is there more? | Loop 31.2 s. Eight cards. Part 1: Surya 0.3–3.1, Diya 7.1–9.9, then "After 1, please", Surya comes at 12.4, goes to the end of the string, is there at 13.9. "Nothing there" until 16.7. Rows fade. Part 2 from 17.3: Surya reads 17.6–20.4, looks at place 5, "There is more" from 20.9 on. Diya reads 24.9–27.7, looks at the empty place 9, "That was all" from 28.2 to the end | "Empty page". Then "There is more", "No more posts" | Part 1: the third walk brings no card. Part 2: only two walks, and Teacher asks for nothing after "That was all". The card at place 5 is looked at, not read |
| 9 | Where you meet it | Loop 28.3 s. Twelve cards, 12 to 1, with coloured paper flowers around the door. Surya 0.3–3.1, looks. 4.6 and 5.4 cards 13 and 14 come. Diya 8.1–10.9, looks. 12.4 and 13.2 cards 15 and 16. Surya 15.9–18.7, "That was all" at 19.2. Teacher: "Now from the door again". Diya at 21.7, reads 16 15 14 13, 22.0–24.8, without a look, because Teacher knows card 12 already | The door has a small cricket ball. "From the top" | Nothing twice, and at the end all sixteen were heard ("Heard: 16"). New cards wait with the dot "new" until the last round, then they are read. No red anywhere |

The steps fit together: 1 why, 2 what, 3 how the place is found, 4 and 5 two ways in which that goes wrong, 6 the better way, 7 and 8 what it needs to work well, 9 all together.
Step 2 does not contradict step 3: in step 2 Surya stays the whole time, and step 3 says why that cannot go on. The type `held` comes back to it.
In step 3 "Skip nothing" can be left out on the picture. Then the line shows "Read four".

## Types

Two groups. "How do you find the place?" are the ways of the server, "What brings the next part?" are the ways of the screen (what the user does), and each of them still needs a way from the first group behind it. The intro and both types say so. In the pictures of `more` and `endless` the readers use the last card, as in step 6.
"Cursor" has two meanings, and the words say it: `keyset` is "the cursor of step 6" (also the one in "Try it yourself"), `token` is the same in a closed form, and `held` (database cursor) has only the same name. Page numbers under a list belong to the type `offset`, so they are no own type.
Left out on purpose: joining several lists into one feed (belongs to "Photo feed"), and the total number of pages ("page 3 of 515"), because it is a separate count.

| Type and day | The one idea | What moves (both views) | True all the time |
|---|---|---|---|
| `offset` good | Jump in a quiet, short list | Loop 22.1 s. Twelve cards. "Round 3, please" (Computer: "Page 3"): Surya counts 8, reads 4 3 2 1, 3.5–6.3. "Round 1": Diya 9.1–11.9. "Round 2": Surya counts 4, reads 16.3–19.1 | The string never changes. Each of the twelve is heard exactly once. No red |
| `offset` bad | Far back, counting is longer than reading | Loop 26.1 s. 24 cards. "Round 6": Surya counts 20 (0.3–8.3), reads 4 3 2 1 (8.3–11.1). "Round 5": Diya comes at 13.6, counts 16, reads 8 7 6 5 (20.3–23.1) | Each count is more than twice as long as the reading after it. No red |
| `keyset` good | The last card itself is gone, and the place is still right | Loop 21.1 s. First 20 to 17. 4.1 card 17 goes, 4.9 card 21 comes. "After 17": Diya goes to 18 and reads 16 to 13, 7.8–10.6. 11.6 card 13 goes, 12.4 card 22 comes. "After 13": Surya reads 12 to 9, 15.3–18.1 | Nothing twice, no old card missed. No counting |
| `keyset` bad | No jump, because in this scene nobody counts | Loop 22.0 s. 24 cards. Teacher says "Round 4, please" (Computer: "Page 4") all the time. Surya, Diya, Surya read rounds 1 to 3: 0.3–3.1, 5.6–8.4, 10.9–13.7, rest only 1.0 s. All these copies are grey, and no "Counted" is shown. Diya reads round 4: 12 11 10 9, 16.2–19.0, coloured | Before 16.2 there is no coloured copy. Nothing twice, nothing missed |
| `token` good | A closed slip knows the place | Loop 20.7 s. The twelve cards of step 7. Surya reads the first four 0.3–3.1. The reader writes until 3.6, and in this moment the closed slip pops up in Teacher's hand, as the copies do in the rows. At 5.5 it goes to the door in 0.6 s, and Diya takes it there as she comes in. She reads 7.6–10.4, new slip at 10.9. It goes at 12.8. Surya reads 14.9–17.7. No slip, "That was all" | The slip is always closed, no words on it. Teacher says only "Next four, please". Never two slips. Nothing twice, nothing missed |
| `token` bad | The slip gets too old | Loop 16.5 s. Cards 20 to 1. Surya reads 20 to 17, 0.3–3.1, slip at 3.6. Teacher sleeps 4.6–7.6, line "One hour later" from 6.0 on. The slip goes at 8.1, is at the door at 8.7 and turns grey: "Too old" until 10.2. Diya reads 20 to 17 again, 10.2–13.0, new slip at 13.5 | From 10.2 on the cards in both rows are the same and red. The slip is never used after it is grey |
| `held` good | One reader keeps the place | Loop 16.7 s. Surya 0.3–3.1. 4.1 card 21 comes, and he moves with card 17 from place 4 to place 5. "Go on": 16 to 13, 5.6–8.4. 9.4 card 22, he moves with card 13 from place 9 to 10. 12 to 9, 10.9–13.7 | Surya is always there, always under the last card that he read. No way from the door after the start. No counting, no red |
| `held` bad | Every place that is kept costs one reader | Loop 20 s. Twenty cards. Instead of the two rows there are three guests ("Guest 1" to "Guest 3", Computer "Phone 1" to "Phone 3", their screens only from y 30 to 76 in the phone picture, and Teacher is "Phone 4"). Under each guest the name of the reader in the colour of the shirt. The three stand on the string from the start, under places 9, 5 and 1. Kavin is new here, the words call him another grandson. Surya reads places 9–12, 0.5–3.3. Diya 5–8, 2.0–4.8. Kavin 1–4, 3.5–6.3. Each copy pops up in the hands of the guest, under the face, and the next one takes its place (Computer: on the screen). When the guest leaves, it is gone. The guests leave the chair at 3.8, 5.3 and 6.8 (empty chair with a tea cup, Computer: dark screen). At 8.0 Teacher asks "And me?", and the line says "Nobody is free" | After 6.8 all three stand still under places 12, 8 and 4. Teacher never hears a card. The guests never come back |
| `day` good | Go straight to a day | Loop 19.5 s. Thu 12 11 10, Wed 9 8 7 6, Tue 5 4 3, Mon 2 1. "Tuesday": Surya reads 1.5–3.6. "Thursday": Diya comes at 6.1, reads 7.6–9.7. "Wednesday": Surya 12.2, reads 13.7–16.5 | No counting. Each round has exactly the cards of the day that was asked for. No red |
| `day` bad | Days are not the same size | Loop 16.2 s. Tue 20 19, Mon 18 to 8, no Sunday, Sat 7 6 5. "Sunday": Diya goes between 8 and 7, there at 1.5, "Nothing there" until 3.6. "Monday" at 3.2: Surya comes at 4.0, reads eleven 5.5–13.2. The rows show 11 small boxes as in step 1. Teacher falls asleep at 9.7, the last five are grey | Sunday never has a card. Exactly six are heard, five are for nothing |
| `more` good | It comes only when you ask | Loop 18 s. Cards 20 to 1. A bell in the line under the rows (Computer: the button "Load more"). Surya 0.3–3.1. The bell rings at 4.8 and moves a little, Diya 7.1–9.9. Then nobody comes until the end. The bell stays | Exactly eight cards are heard, none for nothing. No reader without a ring, except the first |
| `more` bad | Many rings for a long way | Loop 23.8 s. The first four come without a ring. Beside the bell "Card 5?" (Computer: "Post 5?"). Four rounds, 0.3–3.1, 6.2–9.0, 12.1–14.9, 18.0–20.8, rest 1.6 s. A ring before the rounds 2, 3 and 4. At 20.1 card 5 is read, it gets a yellow star, and Teacher smiles | Card 5 is the last of the sixteen. Between two rounds nobody reads for more than 3 s |
| `endless` good | The next one is there before the end | Loop 21.8 s. Here reading takes 0.9 s. Twenty cards without a break, 0.3–18.3. When the third card of a four begins, the next reader fades in under the first card of the next four and waits there. When the four are over, the old one fades out and the new one reads on. "That was all" until the end | Between 0.3 and 18.3 there is always a yellow card. Teacher says nothing. No red |
| `endless` bad | The end never comes | Loop 18.8 s. 24 cards, the same reading, 24 to 5. A tea cup on a tray in the line under the rows: when the third card of a four begins, it comes from the right end of the line towards Teacher. When the next four begins, it goes back and fades. Computer: a link "Help" comes up into this line from below by 8 units, and is pushed down and fades | The cup never reaches her (it stops 30 units before). The four oldest cards still hang there unread when the loop ends. There is always a yellow card |

## Try it yourself

Scene: the string, Teacher, and the readers who take turns. It runs by itself. One **run** goes from the door to the end, in rounds of four cards, and then the next run starts.

The rules, in this order:
1. A round: the reader comes in (0.3 s), finds the place (counting 0.4 s for each card, or 1.2 s straight; in the first round nothing), and reads up to four cards (0.7 s each).
2. Then the reader looks if one more hangs behind the last card that was read (0.5 s). If yes: "There is more", and a rest of 2.5 s. If no: "That was all", and the run is over.
3. In a rest: the changes of the learner happen, then the next round comes. Nothing looks again. So with counting it can be that a reader finds nothing at the counted place: rule 5.
4. The run is over: "That was all" stands for 3 s. **Nothing on the string changes in this time.** Then the rows and all red marks get empty, then the changes happen that the learner asked for during the last round or this pause, and then the new run starts from the door with this string. So a press after the last round never makes one more round. A new card is simply heard first in the new run.
5. Nothing at the counted place: "There is more" was right, but then so many cards were taken away that the string is now too short. The reader counts to the end, stands under the first empty place for 0.8 s, and the line says "Nothing there". In this moment the cards that were skipped get the red dashed edge, and "Missed" goes up. No copy comes, no look, and the run is over: "Nothing there" instead of "That was all", for 3 s, then as in rule 4. This never happens after the last card.

| The learner can | What breaks | How to fix it |
|---|---|---|
| Choose the way: "Count from the door" / "After the last card" (Computer: "Offset" / "Cursor"). It starts with counting. A new choice starts again from the door with a fresh string | Counting goes wrong as soon as the string changes | "After the last card" |
| Button "Hang a new card" (Computer: "Write a new post") | Counting: one card comes twice in the next round for each new one | choose the other way |
| Button "Take a card away" (Computer: "Delete a post"). It takes the newest card that Teacher has already heard in this run. If she has heard none, the second one from the door | Counting: one is missed in the next round for each one taken away (if two are taken away and only one was left to read, only this one is missed) | choose the other way |
| Choose how long the string is: 12 or 20 cards | 20, with counting: the way to the last round gets long (6.4 s of counting) | choose the other way, or 12 |

A press never changes the string while a reader is there. It waits, and happens in the next rest, 1.0 s after the reader has left, a second one 0.8 s after the first. In a rest where fewer than two changes happened, a press happens at once, and the next reader waits until it is done. A rest (or the pause at the end of a run) takes at most two changes. When two are waiting, both buttons are off. The string has at most 24 cards and at least 8, with the waiting ones counted, and at these limits the button is off.
A script played these rules with 60,000 random games of three runs (779,684 rounds, 2 ways, 2 lengths, none to two changes in every rest and every pause) and checked every message below against what really happened. With "After the last card" nothing ever came twice, was missed, or was not found. No round has both, twice and missed. A new and an away in the same rest cancel each other out. At most two come twice or are missed in one round. A run has at most 6 rounds. Rule 5 happened 6,475 times, always with at least one missed.

Live messages that are needed. The message is chosen at the moment when the reader is at the place and begins to read, or finds nothing there (rule 5). It stays until the next such moment (at least 4.1 s after "Nothing there" without the fade of 0.4 s at the end of a run, 4.5 s with it). The first that is true wins:
1. in this round something comes twice (red: something new came, so all moved back, and she hears again what she already knows). The words say no number, because it can be one or two;
2. in this round something is missed (red: something went away, so all moved up, and the count goes past what she never heard). Also no number, and it must be true for "Nothing there" too, so not "she reads on";
3. counting, and something came twice or was missed earlier in this run (red: this round is right, but in this run it already went wrong, try the other way);
4. counting, the string changed in this run, and nothing went wrong (green: as many came as went away, so the count is still right, by luck). This is the only way in which a change does no harm;
5. after the last card, and the string has changed in this run (green: the last card still shows the place);
6. counting, eight or more to count, and the string has **not** changed in this run (green: nothing has changed, but there is more to count each time);
7. counting, less than eight, not changed (green); 8. after the last card, not changed in this run (green).
Changes in the pause between two runs belong to no run: the new run starts with the string as it is then, so they do not count as "changed".
No message may ask for a button that is off. Do not promise that a new card will be heard in this run. A press shows at once that it was seen (the new card waits small in the door, for "away" the button looks pressed until it happens, because the card is chosen only then), not with a message.
A new choice of the way or of the length starts with a fresh string of 12 or 20 cards.

## Sizes

Checked with a script: no two things overlap, nothing leaves the picture, and nothing lies under Pause and Restart (phone x 282 to 380, y 0 to 121). The widths of the words were measured in Chrome in the site's fonts, weight 600.

| Thing | Phone 380 x 460 | Wide 860 x 480 |
|---|---|---|
| Teacher (phone) | x 8 to 54, y 8 to 76 | x 30 to 90, y 30 to 120 |
| Her name | x 5 to 57, y 78 to 94 | x 24 to 96, y 124 to 142 |
| Upper row, lower row: four copies, 50 x 30, every 53 | x 70 to 279, y 8 to 38 and 44 to 74 | x 16 to 248, every 58, y 170 to 204 and 212 to 246 |
| The line for what she says, also bell, tea and "Load more" | x 70 to 279, y 78 to 98 | x 16 to 248, y 256 to 280 |
| Slip in her hand, drawn on top of her (Computer: on the lower part of the phone) | x 36 to 54, y 50 to 64 | x 68 to 90, y 78 to 94 |
| Name of the reader | x 70 to 122, y 102 to 120 | x 16 to 100, y 290 to 310 |
| The small line beside it | x 126 to 278, y 102 to 120 | x 104 to 264, y 290 to 310 |
| Door (server) | x 2 to 26, y 128 to 200 | x 268 to 302, y 14 to 112 |
| Top of string row k (0 to 3) | y 128 + 80k | y 14 + 116k |
| Six places in each row, middles. Row 1 and 3 from left to right, 2 and 4 back | x 56, 109, 162, 215, 268, 321 | x 342, 430, 518, 606, 694, 782 |
| A card | 48 x 34, 4 under the top of the row | 70 x 44 |
| The lane of the reader under each row, middle | y 58 under the top. Reader 20 x 36 | y 82 under the top. Reader 28 x 50 |
| Side ways of the reader | x 14 and x 363 | x 286 and x 838 |
| The last lane ends at | y 444 | y 469 |

Small boxes of step 1 and `day` bad: 20 wide, every 21, two rows of ten, x 70 to 279 (wide: 21 wide, every 23).
Guests of `held` bad: middles x 96, 160, 224, 44 wide, y 8 to 76, names y 78 to 94, the reader below each one y 102 to 120. "And me?" (48) stands under Teacher, x 5 to 57, y 102 to 120. "Nobody is free" (Computer: "No server is free" is wrong here, write "No place is free") stands over the empty chairs, x 100 to 220, y 6 to 24, because all guests are gone then. The chairs begin at y 30. In the wide picture the guests stand in the left column in the place of the two rows: middles x 48, 132, 216, y 170 to 240, names y 244 to 262, readers y 266 to 284, "And me?" y 146 to 164, "Nobody is free" y 172 to 190, the chairs begin at y 196.
A copy in the hands of a guest: phone 40 x 22, middle of the guest, y 48 to 70. The face is above y 44, and in Computer view it lies on the screen (y 30 to 76). Wide 54 x 26, y 206 to 232, the face above y 202, the screen y 196 to 240. So it is always inside the place of the guest and over no name.

Widths, size 14: "Teacher" 47, "Phone 4" 50, "Guest 1" 44, "Server 2" 51, "20" 15, "Wed" 27. On a phone card the day and the number stand side by side in size 13 (about 40 of 48). A badge is 15 wide, and with a number of two digits it needs 32.
Size 13: "After 3 flowers, card 12" 130, "After 3 likes, post 12" 115, "Skip 12, read four" 98, "Rows skipped: 20" 98, "No card that day" 95, "Next four, please" 96, "One hour later" 83, "Now from the door again" fits into 209, "Load more" 60. All fit in their places.

Paths, checked every 2 units with the real size, in both pictures: nothing goes over a name, a card of another place, a person or the corner, and nothing is cut at an edge.
- The reader only uses the lanes and the two side ways, never a card. Between two rows a card has its lane, and the side ways are free of cards. The door stands behind the reader at the start.
- Cards that move go sideways in their row, and at the end of a row straight down (or up) to the next row. They cross only the lane, and no reader is there then. In `held` good Surya is under place 4 or 9 then, never at the end of a row.
- The slip gets small (10 x 10) when it leaves her hand. On the phone it goes to the right to x 63, between her name and the rows down to y 100, to the left to x 14, and down to the door. In the wide picture it goes from her hand straight to the right to the door at y 86. No name and no row is on this way.
- A new card starts small in the door and grows on its way to place 1.

## Ideas for the code (the Builder decides)

- Backend ("Mainly used here"): `GET /posts?after=17&limit=4` with a sorted array instead of a database. Read one more than the limit, answer `{ posts, next }`, and `next` is `null` at the end. Check the limit (for example 1 to 50), so that nobody asks for everything. In C# a minimal API with LINQ `Where(p => p.Id < after).Take(limit + 1)`.
- Frontend ("Important part"): a "Load more" button that sends back `next`, adds the posts, and hides itself at the end. `IntersectionObserver` for the endless way as a note.
- DevOps ("Small part" or "Important part"): PostgreSQL (`create index on posts (likes desc, id desc)`, `where (likes, id) < (3, 12) order by likes desc, id desc limit 5`, and `declare … cursor`) and Elasticsearch (`search_after`) or MySQL. "Which type?" fits well: offset, keyset, token, held, day.
- For `claims.js`: in `viewWords` the words "page" and "token" must not count as computer words, because a school book has pages and a temple gives a token. "tap" is not a shop word here, and "tea" and "guest" are.

## Facts

| Fact | Page |
|---|---|
| Rows that an OFFSET skips must still be computed in the server, so a large OFFSET can be slow. Without a fixed, unique order the parts do not fit together. | https://www.postgresql.org/docs/current/queries-limit.html |
| Offset pagination: the work grows with the skipped rows, and when something is added or removed meanwhile, entries are skipped or shown twice. Its example is step 5. | https://learn.microsoft.com/en-us/ef/core/querying/pagination |
| Keyset (or seek) pagination remembers the values of the last entry. With an index it is very efficient. It can go on and back, but not jump to any page. | same page |
| The order must be fully unique. Sorting only by date can lose entries, date and ID together do not. | same page |
| `(a, b) < (x, y)` is compared from left to right. | https://www.postgresql.org/docs/current/functions-comparisons.html |
| MongoDB: `skip()` goes through from the beginning and gets slower, range queries can use the index. | https://www.mongodb.com/docs/manual/reference/method/cursor.skip/ |
| Page tokens must be opaque, an empty token is the only sign of the end, and a service may let them expire after a reasonable time. The other arguments must stay the same. | https://google.aip.dev/158 (blocked here, read in the repository aip-dev/google.aip.dev, `aip/general/0158.md`) |
| GraphQL: cursors that nobody reads allow to change the way later. `hasNextPage` and `endCursor`. | https://graphql.org/learn/pagination/ |
| Relay: `after` gets an opaque text, and `hasNextPage` says if there is more. | https://relay.dev/graphql/connections.htm (blocked here, read in the repository facebook/relay, `website/spec/Connections.md`) |
| DynamoDB sends a `LastEvaluatedKey`, and without it there is nothing more. | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.Pagination.html |
| Elasticsearch: `from` and `size` only up to 10,000 hits, `search_after` with a tie breaker for more. `scroll` is meant for large jobs, not for user requests, and is no longer recommended for deep pagination. | https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results (blocked here, read in the repository elastic/elasticsearch) |
| A database cursor gives a few rows at a time from one query. Without `WITH HOLD` it works only inside its transaction. In PostgreSQL later changes are not visible in it. | https://www.postgresql.org/docs/current/sql-declare.html |
| GitHub's API uses `page=` numbers for some lists, with `next` and `last` links. | https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api (read in the repository github/docs) |
| Infinite scroll: more content is loaded while the user scrolls. The browser offers `IntersectionObserver` for it. | https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API |
| Not from an official page: to read one row more than is sent, in order to know if there is more (step 8). It is a common way, the result is what `hasNextPage` and the empty token say. | general knowledge |
| Not from an official page: that a link under an endless list is hard to reach. It follows from how it works, and many people know it from daily use. | general knowledge |

Things that are simpler than in real life, on purpose:
- Real pages have 20 to 100 things, not four, and real lists are much longer.
- An index needs a few looks to find 17, not one straight way (see "Index"). The time hardly grows with the distance, so the picture uses always 1.2 s.
- In step 1 the posts come one after another. In real life they often come as one big answer, and the user waits for it. That is also bad, and both show that most of it is for nothing.
- In `held` good a new card is seen on the string. A PostgreSQL cursor would also still give out a post that is deleted later. The scene shows no deletion, so that it stays true.
- With keyset pagination one can also turn the order around and read the last page first. `keyset` bad asks for a page in the middle, where this does not help.

## Problems of the Story checker, round 1

Words (`content.js`, `types.js`)**

1. `types.js`, `offset` gain. Rule 7 Facts. Home: "the cards can hang in any order." Computer: "it works with any way of sorting." / "eppadi sort pannaalum idhu vela seiyum." This is false. Offset also needs a fixed order with no two things the same. The EF Core page that the plan cites says: "Regardless of the pagination method used, always make sure that your ordering is fully unique." The PostgreSQL LIMIT page says the same. `content.js`, recap cost, makes the mistake stronger, because it names this need only for the cursor: "A cursor cannot jump to page 40, and it needs a fixed order with no two things the same."

2. `types.js`, `typesIntro`, the group "What brings the next part?" and both of its types. Rule 2 (why more than one type exists). "So there are different ways to find the place, and different ways to bring the next part." No sentence says that the second group is only about the screen, or that "Load more" and infinite scroll still need a way from the first group (offset, cursor or token) behind them. The learner sees seven alternatives. Quiz question 4 makes it worse: it offers "A cursor", "An offset with page numbers" and "Infinite scroll" as if they were the same kind of choice.

3. `content.js` step 6 and `tryIt`, against `types.js` `held`. Rules 1 and 2 (say what the word means; every type offered in "Try it yourself" is explained in the types). Step 6 says "This mark is called a cursor", and "Try it yourself" offers "Cursor". In the types section, the only type whose technical name is simply a cursor is "Database cursor". That is another thing: an open place in the database, which "does not fit thousands of phones". The way from step 6 is called "Keyset pagination, also called seek" there. Nothing says that the word has two meanings, or that `keyset` (and `token`) is the cursor of step 6 and of "Try it yourself".

4. `types.js`, `keyset` bad, Home. "Does the comparison stay true?" and the lesson "if people can do something in one step but not in another, the words must say why". "But nobody knows which card comes before round 4. So the children read round 1, round 2 and round 3 first." One type earlier the same children counted eight cards to get to round 3. Here they could count twelve, but they read all twelve aloud, and no word says why they do not count.

5. `types.js`, `more` bad, Home, English and Tanglish. Rule 1 (the picture matches its words). "She rings, hears four cards, and it is not there. She rings again, and again." / "Bell adikuranga, naalu card kekkuranga, adhu illa." In the plan the first four cards come without a ring ("A ring before the rounds 2, 3 and 4"). The words begin with a ring and never mention the first four. The Computer text has the right order.

6. `types.js`, `held` bad, Home. Rule "a thing in the picture that the story never explains". "Surya, Diya and Kavin each read four cards to one guest". Nobody says who Kavin is. Surya (grandson) and Diya (cousin) were both introduced.

7. `content.js` step 3, Tanglish. The lesson "who cannot do something takes -aala". Home: "Surya naal mulukka angaye nikka mudiyadhu." Computer: "Ovvoru phone-kum server wait panna mudiyadhu." It must be "Surya-aala" and "server-aala". The topic already does this right with "database-aala" and "Cursor-aala".

8. `content.js` step 1, Tanglish, Home. Rule 3 (sounds natural). "Oru neela kayithula irubadhu card thonguthu" reads as "on a blue string". The word for long is "neelamana", which the Computer text of the same step uses.

9. `types.js`, `day` gain, Tanglish, Home. "Venum-na naalukku nera pogalam." "Venum-na" means "if you want". "The day that you want" is "venungura naaluku". The spelling "naalukku" also differs from "naaluku" in the rest of the topic.

10. `types.js`, `held` cost, Tanglish, Home. Spelling: "Ovvoru kekuravangalukum" should be "kekkuravangalukum", like "kekkuranga" everywhere else.

**Plan (`stories/pagination.md`)**

11. "Try it yourself". Rule 1 (real simulation) and "say where it goes next". Two sentences contradict each other. First: "After the last card: 'That was all', 3 s, the rows and marks get empty, and it starts from the door again, with the string as it is now." Second: "A new card after the last round makes one more round with one card, which comes twice." So what does a press after the last round do? If it makes one more round, "That was all" was false. Also, "A run has at most 6 rounds" is then wrong, because every new press adds another round. My script reached 8 rounds with 12 cards.

12. "Try it yourself", counting, a round with nothing to read. The lesson "calculate every combination". The plan says "All were calculated", but this case is missing. Example with 12 cards: rounds 1 and 2 are quiet, one new card comes after round 2, and round 3 reads 5 4 3 2. The look finds card 1 and says "There is more". Then one card is taken away. The reader counts 12 on a string of 12 and finds nothing, and card 1 is missed. The message is "chosen at the moment when the reading of a round begins", but no reading begins, so message 2 ("one was missed") never comes. The plan does not say what the picture and the line show then. It also happens with two taken away.

13. "Try it yourself", message 6: "counting, eight or more to count (green: nothing has changed, but there is more to count each time)". Rule "a live message that is not true". After one new and one away in the same rest (message 4), the next quiet round falls through to message 6 and says "nothing has changed", although the string did change. Example with 12 cards: quiet, new + away, quiet.

14. "Try it yourself", messages 1 and 2: "in this round one came twice", "in this round one was missed". Two changes can happen in one rest, and then two come twice or two are missed. The word "one" is wrong then.

15. Sizes, "Slip in her hand", wide: x 222 to 250, y 120 to 140. The words say "gives it to Teacher" and "with it in her hand", and `token` good says "a small closed slip is in Teacher's hand". Teacher stands at x 30 to 90, so the slip floats about 130 units away from her. On the phone it lies at y 100 to 120, under her name (y 78 to 94), so it is not in her hand there either (she ends at y 76).

16. `held` bad, "Each copy pops up for a moment above the guest". The lesson "calculate that place too". There is no place for it.
   - Phone, Home: the guests begin at y 8 and a copy is 30 high, so it is cut at the top or lies over the guest's face.
   - Wide: the guests begin at y 170 and a copy is 34 high, so it needs y 136 to 170. Above guest 1 (middle x 48) that lies over the name "Teacher" (x 24 to 96, y 124 to 142).
   - "Sizes" gives no place for these copies, although it says that nothing overlaps.

**Checked, not problems**
- **Scene times:** the times of `day`, `token`, `held` and `endless`, the guest places in `held` bad (12, 8, 4), and the other scene times and card numbers are right. In "Try it yourself", never one twice or missed after the last card, and never both in one round, are also right.
- **"Read one row more":** the Relay specification supports it. `HasNextPage` is true if there are more than `first` edges after the cursor.
- **Link under an endless list:** WordPress' accessibility handbook has a page on infinite scroll, and a W3C WCAG discussion (w3c/wcag 3837) covers the same trouble. I saw both only as search results and did not open them.
- **`viewWords`:** "page" and "token" in Home texts are only a school book, a bedtime story and a temple token. No Home text uses a computer word for a computer thing.

## Problems of the Story checker, round 2

(1)

1. `types.js`, `keyset` bad, Home, English and Tanglish. Rule 1 ("The picture must match its words all the time") and "Can every sentence be seen in the picture?". The new sentence is: "But cards come and go so often that nobody here counts any more." / "Aana card adikadi varudhu pogudhu, so inga yaarum ippo ennuradhu illa." In the plan, no card comes and none goes in this scene: 24 cards (already the limit of 24 places) hang still for the whole loop of 22 s. The words tell of something that happens often, and the learner never sees it. The Computer text does not have this problem, because it only says "this server does not count, it only goes on after a post". The Home text needs a reason that does not promise movement.

The other 15 problems are fixed, in both languages and both views where they apply. Problem 4 is fixed in Computer view, and in Home only the sentence above is wrong. I found nothing else wrong in the changed sentences, the two groups, the words around "cursor", or the new places.

**"Try it yourself", with my own script** (80,000 random games of three runs, about a million rounds):
- All 8 messages were true every time.
- Never one twice or missed with the cursor, and never both in one round. At most two in one round, and at most 6 rounds in a run.
- Rule 5 always came with something missed.

**One note for the Builder, not a problem:** "at least 4.5 s" for a message is only true if the 0.4 s fade at the end of a run is counted. After "Nothing there" the times in the rules alone give 0.8 + 3 + 0.3 = 4.1 s. A test should use the time with the fade, or 4.1 s.
