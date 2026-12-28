State: written
Round: 3

# Text search

Folder: `src/topics/text-search/`. Words: `content.js` and `types.js`. The Builder adds every `sim:`, `labels` and `moods`. The first view is called **Radio**, and its heading is "At the radio".

## The story

Anjali looks after the eight songs of a small radio station, and listeners send her a message with what they remember.
A title is easy, because she has a list of titles in ABC order, but one listener knows only the word "kite", so she reads all eight sheets, and other listeners give up.
So she writes a book of all the words with the song numbers behind them, and then finds one good rule after the other: clean the words, put the best song first, forgive a wrong letter.

Why it differs from the nearest topics: in "Index" Nila's notebook has whole titles or writers, and the question is how to get to one row. This topic starts where that notebook stops helping: the word is **inside** the text.
Its type "List of words" shows the idea for one moment with ready words. Here the learner sees where the list comes from (cutting, cleaning), and two new questions: which song comes first, and what if the word is wrong. No sentence contradicts Index: also there one new book means many lines.
Web search, Search suggestions and Search by meaning are later topics. Nothing here speaks of a crawler, of suggestions, or of meaning (only of a list of pairs, `same`).

## People and things

| At the radio | In the computer | Notes |
|---|---|---|
| Anjali at her desk, always at the same place | the search program, an icon with the word "Search". In `inside` and `own` the database, "Database" | |
| A listener at home with a small radio, and the message in a bubble above | a user with a phone, and the search words in a small search box above | they **never walk**. A new one appears at a free place, and after the answer fades away |
| The bubble stays while the listener waits, with a clock beside the face. Red face, "gave up": the listener turns the radio off and fades | the request waits, then "failed" | only in step 1 and `inside` bad, and in "Try it yourself" |
| A small envelope flies to the desk and back | a request, and its result: a dot with an arrow | one at a time |
| Eight sheets on a shelf, only with the number, 1 to 8 | eight documents, with the number | a sheet that is read has a yellow edge, and its text is seen big on the desk. The found word is marked. On the shelf the sheet stays where it is |
| "Titles": the list of titles, only in step 1 | "Title index" | two columns of four |
| "Words": the book of words, from step 2 on, in ABC order. Each line: the word and small number places 1 to 8 (9), empty when the song does not have it | "Inverted index" | a line that is looked at turns yellow |
| The slip on the desk with the words of this message. When a word is cleaned or corrected, the new word appears under it: "Boats", below "boat" | the same, "Search" | |
| The board on the desk: the numbers of the found songs, one below the other, best on top. From step 5 on with "3×" behind it, from step 6 on with a bar | "Results", with the score as a bar | the heading of the board says the rule: "By number", "By count", "Rare words count more" (Computer: "By number", "By count", "BM25 score") |
| The answer under the listener: the same numbers in the same order. The listener tries one after the other: grey cross, or green tick and a happy face | the result list. The user opens one after the other | up to 4 in a row, two rows. No answer: a dash "–" and a sad face, in both views |
| `inside`, `own`: a small book "Ads" with tally marks, and shop owners at the free places with the bubble "Ad" | "Payments", and users with the bubble "Pay" | |
| `own`: Vimal, sits at Anjali's place. Anjali sits at the right part of the desk with the Ads book | "Search engine" and "Database" | |

## The songs: every text, nothing hidden

The learner can read each text on the desk. All numbers below come from these real texts. The simulation must search them really, not play a list.

| Song | Title (only step 1) | Text |
|---|---|---|
| 1 | Old Bridge | the rain, the river, the night, the river |
| 2 | Last Ticket | the night train, the rain, the school |
| 3 | Silver Water | the boat, the moon, the river |
| 4 | Open Window | mother, the rain, the moon |
| 5 | High Above | the kite, the child, mother |
| 6 | Wet Feet | rain, rain, rain, the dance |
| 7 | Far Away | Boats! the river night, the train |
| 8 | My Garden | the mango, the school, bird, bird |
| 9 (new) | | the drum, the child, the dance |

Before cleaning (steps 2, 3 and the start of 4) the list has 15 lines: `boat` and `Boats!` are two lines, one below the other. The commas are never part of a word. After cleaning 14 lines, with Song 9 there are 15 (`drum` is new).
Nothing in step 2 or 3 asks for a boat, so no wrong answer is seen there before step 4 explains it.

Score from step 6 on and in all types: BM25 as Lucene has it, k1 = 1.2, b = 0.75, rarity = ln(1 + (N - n + 0.5) / (n + 0.5)). In a fuzzy search a near word gets the points times (1 - steps / length of the shorter word), and all words of one fuzzy search count as equally rare: the number of songs of the most common one is taken for each. Lucene and Elasticsearch do the same ("blended"), so that a rare near word does not win. A pair of synonyms counts as one word. Prefix: no score, order of the numbers (Elasticsearch does the same).
"By count" in step 5 and at the start of step 6: only how often the words come, the same count goes by number. Cleaning: small letters, no marks, "s" away, "ing" to "e". Real tools make "danc" of "dance" and "dancing". Here "dance" stays, so that it can be read.

## Times, the same in every scene

Message flies in: 0.6 s. One line of the book: 0.8 s for each word. Compare with near words: 1.0 s. Check the places of the words (`phrase`): 0.8 s. Numbers onto the board, in order: 0.8 s. Answer flies back: 0.6 s. Read a sheet: 1.3 s.
Take a new song into the book: 0.5 s to open it and 0.5 s for each different word. The word on the desk and its line in the book light up together, and the number appears in the line. **Nothing flies from the desk to the book.** Look at one piece (`pieces`): 0.5 s. Write down an ad: 0.6 s to come and 2.4 s.
The listener tries a number: 0.8 s. Happy or sad: 1.5 s, then gone. So one word takes 2.8 s, two words 3.6 s, and reading all sheets 12.4 s.
Anjali does one thing at a time, in the order in which it comes. "Until" below means: the answer is at the listener. The orders are fixed, no chance. Every loop ends with a fade to the start.
All numbers were calculated with a script. Every arrival was moved by up to 0.3 s in both directions, 200 times: no answer, no order and nobody who gives up changed.

## Steps

In the column "What moves" each entry is: time, message, answer (the song that this listener wants).

| Step | The one new idea | What moves at the radio | In the computer | True all the time |
|---|---|---|---|---|
| 1 | A title list does not help with a word inside | Loop 36 s. 0.5 "Wet Feet" from the title list, 6. 4.5 "kite": all eight sheets one after the other until 16.9, 5. 9 "My Garden", until 19.7. 13 "dance": all eight again until 32.1, 6. 17 "Far Away" gives up at 27, 20.5 "moon" gives up at 30.5 (after 10 s). For a word the title list turns grey, and she goes straight to the sheets | Titles are bright "Title index", grey when a word is searched | For a title never a sheet is opened. For a word always all eight, also after the right one is found. Never more than two wait. Two give up |
| 2 | The inverted index, made by cutting | Loop 32 s. The lines for Songs 1 to 4 are there. Songs 5, 6, 7, 8 at 0.3, 2.8, 4.8, 7.8, done at 10.3. Then 11 "kite" 5. 15 "mango" 8. 19 "moon" 3 4 (4). 23 "dance" 6 | Same. The marked word on the desk with a small cut line before and behind it | While she writes nobody asks. After 10.3 no sheet is opened. No number appears in a line before its word is lit on the desk |
| 3 | Two lines, only the numbers that are in both | Loop 28 s. 0.5 "rain" 1 2 4 6 (4, third try). 6.5 "rain moon": both lines yellow, only the 4 stays, 4. 12 "school bird" 8. 17.5 "river night" 1 7 (1) | Same | No sheet is opened. A number on the board always stands in every yellow line |
| 4 | The same cleaning for the text and for the message | Loop 30 s. 0.5 "Boats" nothing. 4.5 "Kite?" nothing. 9 to 11 the rule: the lines `boat` and `Boats!` slide into one, `boat 3 7`. 12 "Boats", under it "boat", 3 7 (7). 17 "Kite?", under it "kite", 5. 22 "MOON", "moon", 3 4 (4) | Same | Before 9 s both get nothing. After 11 s all get their song. No line has a big letter or a mark after 11 s |
| 5 | Ranking: how often | Loop 30 s. Board "By number": 0.5 "rain" 1 2 4 6 (6, fourth try). At 9.5 the board changes to "By count": 11 "rain" 6 1 2 4, with 3× 1× 1× 1×, first try. 16 "river" 1 3 7 (1, it has 2×). 21 "rain" again | "By count", "score 3" | Before 9.5 the numbers go up. After it a song with a bigger count is never below one with a smaller count. After it always the first try |
| 6 | Rare words count more | Loop 30 s. "By count": 0.5 "the rain" 1 2 6 4 with 5× 4× 4× 3× (6, third try). At 9.5 "Rare words count more": each word on the slip gets a weight, a big one for rain and a tiny one for the. 11 "the rain" 6 4 2 1. 17 "the river" 1 3 7 (1). 22.5 "the rain" again | "BM25 score" | The line `the` is full, all eight numbers. Before 9.5 Song 1 is first, after it Song 6 for "the rain" |
| 7 | A word that is nearly the same | Loop 30 s. 0.5 "trian" nothing. At 8 the rule. 9.5 "trian": "train" appears under it, the two letters that changed places are marked, 7 2 (7). 16 "scool", "school", the missing letter is marked, 8 2 (8). 21.5 "kite" 5 without comparing | "1 step" below the corrected word, on its own line of the slip | Before 8 nothing is found. A word that is in the book is never compared |
| 8 | A new text must first go into the list | Loop 30 s. 0.5 "kite" 5. At 3 Sheet 9 comes in from above, over the top edge, to its place on the shelf. It has a red dashed edge as long as it is not in the book. 4.5 "drum" nothing. 12 to 14.5 she takes it into the book: four lines light up, `drum` is a new one between `dance` and `kite`, and then the edge is normal. 15.5 "drum" 9. 20 "moon" 4 3 (4). 24.5 "bird" 8 | The same. The dashed edge has no label in both views, the words say what is missing | Between 3 and 14 Sheet 9 is on the shelf and in no line. She has time between 8 and 12 and does nothing: the words say "a little later". Nobody waits while the song is taken in, because a real search engine goes on answering |
| 9 | Where you meet it | Loop 36 s, nine songs, all rules are on. Every 4 s one: "kite" 5, "rain moon" 4, "Boats" 3 7 (3), "trian" 7 2 (7), "the rain" 6 4 2 1 (6), "drum" 9, "school night" 2, "bird" 8 | Rename nothing. Mail and shopping are only in the words | Always the first try. Nobody waits. No sheet is opened. More messages in the same time than in step 1 |

The steps fit together: from step 3 on, two words mean that both must be there. In step 6 this stays: `the` is in all songs, so only the order changes. Rules that came stay in the later steps.
In step 7 she compares only when the word is not in the book. The type `close` says that there she does it always.

## Types

Three groups. Left out on purpose: search with a pattern such as `ma*o` (rare, and it needs the same tricks as `start` and `pieces`), search by sound, facets and filters (not a way to find a text), search by meaning (own topic).
In all types the words are cleaned and the order is the BM25 score, except where the table says it. The board has no part 1 and part 2.

| Type and day | The one idea | What moves (both views) | True all the time |
|---|---|---|---|
| `all` good | Only numbers in every line | Loop 26 s. 0.5 "school night" 2. 6 "rain moon" 4. 11.5 "river night" 1 7 (1). 17 "school bird" 8 | Each number on the board stands in both yellow lines. Always the first try |
| `all` bad | One wrong word spoils it | Loop 24 s. "mango rain" at 0.5 and 11.5, "kite moon" at 6 and 17. Both lines light up, but no number is in both | Every listener gets nothing |
| `any` good | One word is enough | Loop 24 s. The same messages at the same times. "mango rain" 8 6 4 2 1 (8), "kite moon" 5 4 3 (5) | Always the first try. The song with the rare word is on top |
| `any` bad | Too many | Loop 24 s. 0.5 "the kite" 5 1 2 3 4 7 8 6 (5). 7 "the mango" 8 1 2 3 4 5 7 6 (8). 13.5 "the dance" 6 1 2 3 4 5 7 8 (6). On the board two columns of four, the first bar long, all others tiny | Always eight numbers. Only one of them has the rare word |
| `phrase` good | Side by side | Loop 22 s. 0.5 and 14.5 "night train" 2. 8 "river night" 7. The board first shows the numbers of `all` with the places: "2: 2, 3" green and "7: 4, 6" crossed out ("1: 4 and 8, 6" crossed out for "river night"). Heading of the board: "Place of each word" | Only a song that has the words side by side stays |
| `phrase` bad | Another order | Loop 24 s. 0.5 and 14.5 "train night" nothing. 7.5 "night river" nothing | Both words are in the book, and every listener gets nothing |
| `start` good | Lines that stand together | Loop 24 s. 0.5 "ri…" 1 3 7 (1). 6 "mo…" 3 4 5 (4). 11.5 "sch…" 2 8 (2). 17 "ki…" 5. In Computer view the box shows "ri" and a cursor | The yellow lines are always neighbours. Order by number |
| `start` bad | Too short | Loop 26 s. 0.5 and 17.5 "m…": three lines, 3 4 5 8 (8, fourth try). 8.5 "r…" two lines, 1 2 3 4 6 7 (7, sixth try) | Never the first try, always the last one |
| `close` good | One small step | Loop 24 s. 0.5 and 17 "scool" 8 2 (8). 6 "mnago" 8. 11.5 "kyte" 5. The right word appears under the wrong one, the letter is marked | Every listener gets a song at the first try |
| `close` bad | A right word is taken for another | Loop 24 s. "rain" at 0.5, 8 and 15.5: the lines rain **and** train are yellow, 2 6 4 1 7 (6, second try). Points: 1.14, 1.13, 0.74, 0.61, 0.52. So the bars of 2 and 6 are nearly equal, and the bar of 2 has two colours: rain 0.65 and train 0.49. The bar of 7 is only train. Without the near word the order would be 6 4 2 1 | Song 7 is in every answer, at the end, and has no rain. Song 2 is always first and Song 6 second |
| `stem` good | The ending goes | Loop 24 s. 0.5 and 16 "dancing", under it "dance", 6. 5.5 "kites" 5. 10.5 "rivers" 1 3 7 (1). The ending is cut off with a small line | Always the first try |
| `stem` bad | A word that follows no rule | Loop 22 s. 0.5 and 11.5 "children" stays "children", nothing (5). 6 "kites" 5, so that the learner sees that the rules do work | "children" never gets a song, and the line `child` never turns yellow |
| `pieces` good | Pieces, also from the middle | Loop 26 s. In place of the lines 34 small tiles with three letters, below them the numbers of the lit tiles: "ang 8", "ngo 8". 0.5 and 15.5 "…ango": two tiles, reads Sheet 8, 8. 7.5 "…hool": hoo and ool "2 8", reads 2 and 8, 2 8 (8) | She opens only sheets whose number stands behind all lit tiles |
| `pieces` bad | Too short for a piece | Loop 40 s. 0.5 "go": no tile, all eight sheets, 8, until 12.9. 5 "…ango" waits until 12.9, 8. 17.5 "ki" all eight, 5, until 29.9. 22 "…hool" waits until 29.9, 2 8 (8). Nobody gives up | For two letters no tile is lit and all eight sheets are read |
| `same` good | A card with pairs | Loop 24 s. The card "ship = boat", "kid = child". 0.5 "ship" 3 7 (7). 6.5 "kid" 5. 12 "ship" 3 7 (3). 17 "kid" 5. The pair on the card lights up, then the line in the book | Every listener gets a song. No line `ship` or `kid` |
| `same` bad | A pair that is wrong for this listener | Loop 24 s. The card "kite = bird". 0.5, 6.5 and 18 "kite" 8 5 (5, second try). 12.5 "bird" 8 5 (8) | For "kite" Song 8 is always above Song 5. Both lines are yellow |
| `inside` good | Song and words together | Loop 26 s. 0.5 "kite" 5. At 5 Sheet 9 lies open on the desk, four lines light up, and at 7.5 it goes from behind the upper edge of the desk straight up to its place on the shelf. 8 "drum" 9. 13 "moon" 4 3 (4). 18 "drum" 9. No Ads book | No sheet on the shelf is ever missing in the book. Nobody waits. While the song is taken in nobody asks, so no wrong idea comes up: in PostgreSQL a search during the save does not wait, it only does not see the new row yet |
| `inside` bad | One for all the work | Loop 38 s. A message every 3.1 s from 0.5 on, nine in all: kite, bird, dance, child, mango, and again. An ad at 2, 8, 14, 20, 26. From 6.7 to 32.1 s somebody always waits, mostly two or three, four only for a moment. The listener of 16.0 gives up at 22.4, the one of 22.2 at 28.6 (after 6.4 s). Shop owners do not give up | One thing at a time. Up to six are seen. After the first 3 s she never rests until 35 |
| `own` good | One for searching | Loop 36 s. Exactly the same messages and ads. Vimal needs 2.8 s for each, Anjali 3.0 s | Nobody waits, nobody gives up. The two work at the same time |
| `own` bad | Two that must agree | Loop 28 s. "boat" at 0.5: 3 7 (3), found. At 5 Sheet 3 leaves the shelf straight up over the top edge, an empty place stays. 6 "boat" 3 7 (3): the 3 is gone, a red cross "gone", 7 is not the right one, a sad face. 11.5 "boat" 3 7 (7): 3 gone, then 7. At 17 an envelope goes from Anjali to Vimal, and the 3 is deleted from `boat`, `moon`, `river` and `the`. 20 "boat" 7. No ads here | Between 5 and 17 the 3 stands in the book, but not on the shelf. After 18 never |

## Sizes

Phone box 380 x 460. The corner from x 282.7 to 380, y 0 to 121 stays empty, because Pause and Restart lie there (measured in Chrome at 320 x 640). From top to bottom: shelf, desk, lane, listeners, and the book at the bottom. In the wide picture (860 x 480) the book is at the left of the desk and the listeners are at the bottom.
Checked with a script for both boxes and for all four desks: no two things overlap, nothing lies under the buttons, no envelope and no sheet touches another thing or a name on its way, and every word below fits. The widths were measured in the site's font, weight 600, size 14. All words have size 14, the numbers on the sheets 16.

| Thing | Phone | Wide |
|---|---|---|
| Shelf: nine places for sheets | 28 x 32, x 6, then every 31 (the last ends at 282), y 6 to 38 | 80 x 46, x 20, then every 91, y 8 to 54 |
| The one who searches: Anjali, in `own` Vimal | figure x 18 to 46, y 44 to 90 | figure x 456 to 496, y 70 to 150 |
| The name below: "Anjali" 35, "Vimal" 35, "Search" 41, "Database" 57. "Search engine" would be 86, so it stands on two lines, "Search" and "engine" | x 2 to 60, y 92 to 124 | x 446 to 506, y 154 to 186 |
| The slip: up to two words, and under each its cleaned or corrected form. Two-word titles on two lines | x 64 to 122, y 44 to 124 | x 512 to 602, y 70 to 190 |
| In Computer view of step 7, `close` and "Try it yourself": "1 step" (35), below the wrong word and the corrected word, only for messages of one word | middle at x 93, y 88 to 104. The wrong word y 48 to 64, the corrected one y 66 to 82 | middle at x 557, y 122 to 138. The words y 76 to 92 and y 98 to 114 |
| The desk board: a heading of 16 and four lines of 16 ("Rare words count more" is 142 wide). Or the open sheet: "Song 5" and the text on two lines (the longest is "the mango, the school," with 138) | x 126 to 282, y 44 to 124 | x 612 to 840, y 70 to 210 |
| Board with a short width, no heading, only numbers with a bar or the word "gone" (never more than two numbers): `inside` bad and `own` | x 126 to 186 | x 612 to 686 |
| `same`: board without a heading (two numbers), and the card with the heading "Pairs" ("Synonyms") and up to two lines ("ship = boat" is 68) | board x 126 to 200, card x 206 to 282 | board x 612 to 740, card x 750 to 840 |
| `inside` bad and `own`: the book with tally marks, heading "Ads". In Computer view "Paid" on the phone and "Payments" in the wide picture (59) | x 252 to 282, y 44 to 124 | x 760 to 840, y 70 to 210 |
| `own`: Anjali (or the database) at her own place | figure x 205 to 233, y 44 to 90. Name x 190 to 248, y 92 to 108 | figure x 702 to 742, y 70 to 150. Name x 692 to 752, y 154 to 170 |
| The lane of the envelopes (22 x 12), with nothing in it | middle at y 138 (132 to 144) | middle at y 268 (262 to 274) |
| Six places for listeners | 58 wide, x 7, then every 61 | 137 apart, from x 20 on. Bubble and answer 110 wide, x 30, then every 137 |
| In a place: the bubble | y 152 to 188, two words on two lines ("Far Away" 55, "children" 49) | y 290 to 318, one line |
| the person 24 wide in the middle, and the clock at the right | person y 190 to 226, clock 13 wide, from 44 on in the place, y 192 to 205 | person y 326 to 376, clock 16 wide, y 328 to 344 |
| the answer, two rows of four numbers, or "gave up" (48) | y 228 to 264 | y 384 to 420 |
| The list: heading, then two columns of eight lines | heading y 268 to 284. Lines 180 wide, x 6 and x 194, y 286, then every 20, to y 445 | heading x 20 to 430, y 62 to 80. Lines 200 wide, x 20 and x 230, y 82, then every 21, to y 249 |
| In a line: the word at the left ("mother" is 45), then the places 1 to 9 | 14 apart, from 54 on | 15 apart, from 62 on |
| `pieces`: 34 tiles of 34 x 20, ten in a row, every 36.5. Below them the numbers of the lit tiles, "ang 8" | tiles from x 8 on, y 288 to 374, every 22. Numbers y 384 to 444 | tiles from x 24 on, y 84 to 170. Numbers y 180 to 240 |

Paths, all of them straight:
- An envelope starts in the lane above its bubble, goes along the lane and ends in the lane below the slip (phone x 93, wide x 557), or for ads in `own` below Anjali (phone x 219, wide x 722). It never leaves the lane. When it is there, the words appear on the slip. The answer goes the same way back and then appears under the person.
- In `own` ads always use places 5 and 6, and listeners take the first free place from the left (never more than three at once). So their envelopes stay in two parts of the lane that do not touch. The envelope from Anjali to Vimal goes along the same lane, when no other one flies.
- Sheet 9 (step 8) comes from above the top edge straight down to its place, Sheet 3 (`own` bad) goes from its place straight up. In `inside` good Sheet 9 comes from behind the upper edge of the board straight up to its place, which is right above it, and is drawn behind the board.
- Nothing flies between the desk and the book. A sheet that is read stays on the shelf, only its text is seen on the desk.

The most listeners at once: 4 in step 1, 6 in `inside` bad, 3 in `own` good, 2 or fewer in all others. Listeners who still try their numbers are counted. A shop owner is counted too.
Live numbers: sheets opened (documents read), lines looked at, tries until the right song, waiting. In step 1 and `inside` bad: gave up (failed).

## Try it yourself

Scene: eight songs, listeners send the chosen message again and again, one every 6 s. At the start there is no book, every rule is off, the order is by number, every word must be there, and the message is "kite". Somebody gives up after 10 s.

| The learner can | What breaks | How to fix it |
|---|---|---|
| Choose the message: kite, rain moon, Boats, the rain, trian, mango rain, drum. They want 5, 4, 3, 6, 7, 8, 9 | see below | |
| Speed: calm, one every 6 s, or busy, one every 4 s | Without the book each takes 12.4 s, so in both cases listeners give up. With the book at most 3.8 s, so nobody has to wait long | Write the book |
| Switch: the book of words (inverted index). Writing it takes 5 s here, and messages wait. The live message in Computer view says "In our picture the searches wait while the index is built" | Off: reads every sheet, and finds what a person finds: every word in any form, but no wrong spelling. "mango rain" and "trian" get nothing, the order is by number | On |
| Switch: clean the words | Off: "Boats" gets nothing, or with "Forgive one letter" only Song 7, the wrong one | On: 3 7 |
| Switch: forgive one letter (fuzzy), only when the word is missing | Off: "trian" gets nothing | On: 2 7, and with "Rare words count more" 7 2 |
| Order: by number, by count, rare words count more | "the rain": by number 1 2 4 6, fourth try. By count 1 2 6 4, third try | Rare words count more: 6 4 2 1 |
| Words: every word must be there, or one is enough | "mango rain" with "every word": nothing. "One is enough" with "by number" 1 2 4 6 8, the last try. "the rain" with "one is enough" brings all eight | "One is enough" and "Rare words count more": 8 6 4 2 1 |
| Button: a new song comes. Only once, then it says "Song 9 is here" | "drum" before it: nothing. In the first 4 s after it: still nothing | She takes it into the book after 4 s, as soon as she is free: 2.5 s, and messages wait. The live message in Computer view says "In our picture the searches wait while Song 9 goes into the index. A real search engine goes on answering" |

With the book, clean words, forgive one letter, one is enough, rare words count more, and Song 9, every message has the right song first. This is the answer to the question in the words. A changed switch starts no new round.

Live messages that are needed: she reads every sheet and listeners give up (red, write the book); the book is being written (green); the right song is first (green); the right song is there, but only at the nth try (red, change the order); nothing, because this form of the word is not in the book (red, clean the words); nothing, because of a wrong letter (red, forgive one letter);
nothing, because no song has both words (red, one is enough); nothing, because no song has a drum (red, send the new song); Song 9 is here, but not in the book yet (red, wait a moment); Song 9 is being taken into the book (green, in Computer view with "In our picture", as above); all eight songs come, but the right one is first (green). Each stays for at least 3 s. No message may speak of Vimal, ads, pieces or a card.
All that can be chosen here is explained in the types `all`, `any`, `close` and `stem`, and in steps 5, 6 and 8.

## Ideas for the code (the Builder decides)

- Backend ("Mainly used here"): a small inverted index without packages. Node.js: a `Map` from word to a `Map` of number and count, `text.toLowerCase().match(/[a-z]+/g)`, and the score. C#: `Dictionary<string, Dictionary<int, int>>` and `Regex.Matches`. Both answer `GET /search?q=the+rain`.
- Frontend ("Small part"): a search box that waits a moment after the last key, asks `/search?q=`, stops the old request (`AbortController`, `switchMap`), and shows the results in the order in which they come.
- DevOps ("Important part"): PostgreSQL (`tsvector` generated column, `GIN` index, `websearch_to_tsquery`, `ts_rank`, `pg_trgm`) and Elasticsearch (mapping with an analyzer, `match`, `fuzziness: AUTO`). "Which type?" fits: `all`, `any`, `phrase`, `start`, `close`, `stem`, `pieces`, `same`.
- PostgreSQL's `ts_rank` does **not** look at how rare a word is. So no note may call it BM25.

## Facts

Read on the page itself. The site of Elastic is blocked here, so its pages were read in the official source of the documentation on GitHub (`elastic/elasticsearch`, `elastic/docs-content`).

| Fact | Page |
|---|---|
| An inverted index is a sorted list of all words, each with the documents that have it. The text and the search go through the same analysis. | https://learn.microsoft.com/en-us/azure/search/search-lucene-query-architecture |
| A GIN index is an inverted index, with one entry for each word and its places. For more words it removes the rows where one is missing. | https://www.postgresql.org/docs/current/textsearch-indexes.html |
| One new row can mean many inserts into such an index. | https://www.postgresql.org/docs/current/gin.html, "GIN Fast Update Technique" |
| Cutting into words, small letters, endings such as "s" or "es" away. | https://www.postgresql.org/docs/current/textsearch-intro.html |
| Words that come too often to be useful can be left out (stop words). | https://www.postgresql.org/docs/current/textsearch-dictionaries.html |
| Text search also works without an index, but most apps find that too slow. A generated column keeps the word list up to date. | https://www.postgresql.org/docs/current/textsearch-tables.html |
| The score goes up when a word comes often in a document, and more when it is rare in all documents. | https://learn.microsoft.com/en-us/azure/search/index-similarity-and-scoring |
| BM25 is the normal score in Elasticsearch and Lucene. The formula of the rarity, k1 and b. | `docs/reference/elasticsearch/mapping-reference/similarity.md`, and `BM25Similarity.java` in `apache/lucene` |
| Edit distance: change, remove or add a letter, or let two neighbours change places. `AUTO`: 0 steps up to 2 letters, 1 step for 3 to 5, 2 steps for more. | `query-dsl-fuzzy-query.md` and `common-options.md` in `docs/reference` |
| `match` joins the words with OR when nothing is chosen. | `query-dsl-match-query.md` |
| In a fuzzy search the near words share one rarity (`top_terms_blended_freqs`), so a rare near word does not win. | `query-dsl-match-query.md`, and `FuzzyQuery.java` in `apache/lucene` |
| Reading never waits for writing, and writing never waits for reading. A search during a save sees the old state. | https://www.postgresql.org/docs/current/mvcc-intro.html |
| A phrase search needs the place of each word. Words in the other order need a slop of 2, and 0 is the default. | `query-dsl-match-query-phrase.md` and `index-options.md` |
| Rules for endings do not work well with special words such as mouse and mice. A dictionary can help. | `manage-data/data-store/text-analysis/stemming.md` in `docs-content` |
| Synonyms: a search for one word also finds documents with the other one. | `solutions/search/full-text/search-with-synonyms.md`, and https://learn.microsoft.com/en-us/azure/search/search-synonyms |
| New documents can be found within one second (near real-time). | `manage-data/data-store/near-real-time-search.md` |
| Trigrams: three letters that follow each other. They help with the middle of a word and with wrong spelling. A pattern without a trigram must look through the whole index. | https://www.postgresql.org/docs/current/pgtrgm.html |
| SQL Server also calls its full-text index an inverted index, and leaves out words such as "and". | https://learn.microsoft.com/en-us/sql/relational-databases/search/full-text-search |
| Not looked up, general knowledge: OpenSearch is built on Lucene. The Story checker found Solr in its README, and quotes for a phrase in `websearch_to_tsquery` of PostgreSQL. | |

Simpler than in real life, on purpose:
- The songs are very short, so that the whole list fits on a phone. `the` stays in the book. Many tools leave such words out.
- PostgreSQL puts spaces around a word before it cuts trigrams, so there "mango" gives more pieces. The words say three pieces, as an n-gram of three without spaces does.
- `pieces` bad: PostgreSQL would look through the whole index and not always the table. The learner sees the same thing: the list does not help.
- `inside` bad: a real database does many things at once. The Computer text says "In our picture".
- `inside` good: not every database adds the words in the same moment. PostgreSQL does, and the Computer text names it.
- `pieces` bad: the next request waits. The Computer text says "In our picture". In step 8 and `inside` good nobody waits, because there a real system goes on answering.

For the checks: in `viewWords` use whole words. Radio only: Anjali, Vimal, radio, listener, message, sheet, book, shelf, desk, ad. Computer only: program, document, index, user, request, database, app, result, engine. "Song", "line", "word", "list", "rule" and "number" are normal words in both views.
Words for people who get nothing are in steps 1, 4, 7 and 8 and in the bad days of `all`, `phrase`, `stem`, `inside` and `own`. In all other scenes everybody gets the song.

## Problems of the Story checker, round 1

Teaches something wrong
1. `types.js`, `close` bad, Shop and Computer, en and ta. Rule 7 Facts, and the lesson "the sentence itself must say 'in our picture'". Sentence: "Song 7 has a train and no rain at all, and still it stands before the right document. The user has to try four." A real engine does the opposite here. Lucene's `FuzzyQuery` uses `TopTermsBlendedFreqScoringRewrite` by default, and OpenSearch's documentation gives `top_terms_blended_freqs` as the default too. It exists so that a rarer near word does not win. My script with these eight songs: plan's score 2 6 7 4 1, Lucene's blended score 2 6 4 1 7. So Song 7 is **last**, and the right song is third. The story file admits this ("Elasticsearch blends the rarity"), but the words do not. A true bad day is still possible: Song 7 comes although it has no rain, and Song 2 is first partly because of "train".
2. `types.js`, `inside` good, Computer, en and ta. Rule 7 Facts. Sentences: "The next search is “drum”. It waits for a moment, and then it finds Song 9 at once. … PostgreSQL works like this." PostgreSQL does not work like this. Its documentation (mvcc-intro) says "reading never blocks writing and writing never blocks reading". A search during the save does not wait, it just does not see the new row yet. Only "saved in one go" is true for PostgreSQL.
3. `content.js`, step 8, Computer, en and ta. Same rule and lesson. Sentence: "The next request has to wait for this." In a real search engine, searches go on while a new document is taken in. The sentence does not say "in our picture", and it stands next to the real fact about near real-time search.
4. `types.js`, `start`, gain, Computer. Rule 7 Facts. Sentence: "It works with the normal index" / "Normal index-e podhum". In this topic's recap and quiz, "a normal index" means the ordinary index on an exact value, such as an order number. That index finds only the beginning of the whole value, not of a word inside the text. Meant is the inverted index.

Words and picture do not agree
5. `types.js`, `inside` bad, Shop and Computer, en and ta. Rule "The picture must match its words all the time". Sentences: "Soon four of them wait at the same time", "Soon four requests wait at the same time", and in the plan "At 16 to 20 s four are waiting". With the plan's own times, four wait only at 20.0 to 20.5 s, 22.2 to 22.4 s and 26.0 to 26.3 s: 1 second of a 38 s loop. From 16 to 20 s, two or three wait. Four is reached only if the one being answered is counted. The first time is after half of the loop, so "soon" is wrong too.
6. `types.js`, `same` bad, Shop and Computer. Rule "Everything taught must be correct". Sentence: "Song 8 has only birds in it" / "Song 8 la bird mattum thaan iruku". Song 8 is "the mango, the school, bird, bird". The Tanglish of `close` bad has the same mistake: "Song 7 la train mattum thaan iruku", but Song 7 also has boats, river and night.
7. `content.js`, step 1, Shop, ta: "sila per kaduppu aagi kelambidranga". Also `types.js`, `inside` bad, Shop, ta: "sila per kaduppu aagi kelambidranga", and `own` good, Shop, ta: "yaarum kelambala". Rule: Tanglish says the same as the English, and the picture matches the words. "kelambidranga" means they get up and leave. The English says "give up", and the plan says that listeners are at home, "never walk", and turn the radio off.
8. `content.js`, step 1, Shop and Computer. Rule: nothing in the picture that the story never explains. Sentence: "So Anjali reads all eight sheets, from the first to the last." The learner sees her find "kite" in Sheet 5 and still open 6, 7 and 8, for 4 seconds more. The words never say why (another song could have the word too). The Index topic does explain this.

English and Tanglish
9. `content.js`, step 9, Shop, en. Rule 3 Language, very basic words. Sentence: "On Sunday evening the radio plays wishes". Nobody says this in English. A child would not understand that songs are meant which listeners asked for. The Tanglish says it correctly.
10. `types.js`, `pieces` good, Shop, ta. Spelling: "Idhukku Anjali kitta innoru book iruku". Everywhere else in the project it is "Idhuku".

Picture sizes in `stories/text-search.md`
11. "Sizes", shelf and list on the phone. Rule 6 Design, "Nothing on top of another". Pause and Restart lie on the top right corner of the phone picture (`styles.css`, `.story .picture-top`: two buttons of 44 px, one below the other). The finished topics keep this corner empty. The plan never names it, and puts the shelf at y 6 to 42 up to x 368. At 320 px wide the buttons take about 90 x 125 of the picture's units. So they cover Sheets 8 and 9, a part of 7, and the first lines of the right column of the list. In step 8 the new Sheet 9, the point of the step, would come in under the buttons.
12. "Sizes", the names of the main people and machines have no place, although the plan says "no two things overlap". Measured in the site's font at size 14, "Search" is 41 wide, "Database" 57 and "Search engine" 86. On the phone the figure stands at x 6 to 34. So "Database", centred there, runs from x -8 to 48, cut at the edge and into the slip (from x 40). "Search engine" runs from -23 to 63. In `own`, "Database" at x 256 to 284 runs from 242 to 298, over the board (up to 250) and the "Payments" box (from 290). In the wide picture of `own`, Anjali has only 22 (x 724 to 746) between the board and the box, but "Anjali" is 34 wide and "Database" 57.
13. "Sizes", the board of x 130 to 250 in `same`, `inside` bad and `own`. The plan's heading "Rare words count more" is 142 wide, and the board only 120. In the wide picture the board is 110 (x 610 to 720), so it does not fit there either.
14. `own` bad: "Sheet 3 leaves the shelf over the left edge". No paper may go over a name. Sheet 3 stands at x 89, so it slides over Sheets 1 and 2 and their numbers.
15. `inside` good: "At 5 Sheet 9 lies on the desk … at 7.5 it is on the shelf". No path is given. On the phone the desk is at y 234 to 314 and the shelf at y 6 to 42, so the straight way goes over the whole right column of the book of words. The script checked only the envelopes.

Your questions, no change needed:
- All other numbers and orders of answers that I calculated are right: scores, first tries, 15 and 14 lines, 34 pieces, who gives up in `inside` bad.
- Solr is built on Lucene (its README). Quotes mean a phrase search (PostgreSQL `websearch_to_tsquery`, OpenSearch `query_string`). For OpenSearch itself I saw only that its query syntax and rewrite come from Lucene, not a sentence "built on Lucene".
- The 10 types are commonly used and really different. Nothing contradicts the Index topic.
- Nothing is drawn yet, so sizes and paths were checked from the numbers in the plan, not in a browser.

## Problems of the Story checker, round 2

1. `content.js`, step 1, Shop, ta: "Sila peruku innum wait panna mudiyala, radio-va off pannidranga." The same sentence is in `types.js`, `inside` bad, Shop, ta. Rule 3 Language, Tanglish like a friend talking. With "mudiyala", the person who cannot do it takes "-aala", not "-ku". "Sila peruku … mudiyala" sounds like "some people are unwell". Correct is "Sila peraala innum wait panna mudiyala".
2. `stories/text-search.md`, step 7, Computer: "“1 step” beside the word". Rule 6 Design, and the lesson "give every name its real width". The slip on the phone is now only 58 wide (x 64 to 122). Measured in the site's font at size 14, "1 step" is 34.5, "train" 28.9 and "school" 39.1. So "train" and "1 step" need about 67, and "school" and "1 step" about 78. It does not fit beside the word, and "Sizes" gives it no place. Below the word there is room (80 high).
3. `stories/text-search.md`, "Try it yourself", the button for a new song: "She takes it into the book after 4 s, as soon as she is free: 2.5 s". Rule 7 Facts, and the lesson "If something waits for that in the picture, say 'in our picture' or let nobody wait". Messages go on every 4 or 6 s, so some searches wait during these 2.5 s. In Computer view that shows again the wrong idea that was removed from step 8. The plan has an "In our picture" message for building the index, but not for this.

Checked, no change needed:
- The other old problems are fixed, in both languages and both views. Problem 7 brought in the new mistake of point 1.
- `close` bad: I get 2 6 4 1 7 with 1.14, 1.13, 0.74, 0.61 and 0.52. It is clear enough. The words speak only of the order and of "points for both words", and the two colours in the bar of Song 2 show that. No sentence says that its bar is much longer.
- For the Builder: I measured Pause and Restart in Chrome on a finished topic. At 320 x 640 they begin at x 282.7 of a 380 x 460 picture, not at 290, and end at y 121. Their words begin at about x 293. The shelf (up to 282) is free. The board and the book "Ads" (up to 286) go about 3 units under the empty edge of the buttons, so no word is covered.
- Sizes and paths were checked from the numbers in the plan, because nothing is drawn yet.
