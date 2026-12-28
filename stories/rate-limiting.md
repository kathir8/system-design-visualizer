State: written
Round: 4

# Rate limiting

Folder: `src/topics/rate-limiting/`. Words: `content.js` and `types.js`. The Builder adds every `sim:`, `labels` and `moods`.

## The story

Before Deepavali, families send tins of rice to Bhaskar's mill, and Usha and Joseph wait longer and longer, because Vicky, who sells snacks, sends one orange tin after another.
So Pushpa stands at the gate with a small board for each family: three tins, then come after the bell.
Then she learns what can go wrong with a limit: a "no" that does not help, one board for a whole house, twelve tins around the bell, two people who count alone, and at last a day on which nobody breaks the rule and the line grows all the same.

Why it differs from the nearest topics: in "Load balancer" somebody shares people between counters, in "Cache" the work is not done again, in "Proxy" a desk hides rooms, in "Message queue" work waits in a tray. In "API gateway" step 5 is a first look at a limit (3 for each card, 429).
Here the whole story is the limit: how to say no, for whom it counts, how to count, and where. Nothing contradicts it. "Load shedding" and "DDoS protection" are only named in step 8, "Timeouts and retries" is not named.
`stories/IDEAS.md` has no row for this topic. Its row for load shedding asks how that differs from rate limiting. Step 8 prepares the answer.

The view button and the headings say **Mill** and "In the mill".

## People and places, and what they are in Computer view

Every thing that the words name has a place. Same place and same colour in both views.

| In the mill | In the computer | Where on the phone (380 x 460) |
|---|---|---|
| Vicky (orange), Usha (blue), Joseph (purple), each a house with a face and the name | App 1, App 2, App 3, each a small app window with a face and the name | Three lanes, centres x 107, 197, 287. House 80 x 50, y 386 to 436, face on the left, name on the right, below it "waits" (V, while he keeps tins at home) |
| A child with a tin on the head, 22 x 34. The lid has the colour of the family | A request: a card in the colour of the app | Goes up at lane centre - 32, stops at y 296 |
| The child goes home, without the tin (it went in) or with the tin and a yellow slip | Nothing is drawn when the request went in. A "no" is a card with "429" and the seconds | Goes sideways below the board, then down at lane centre + 32. Slip 26 x 16 above the head, "5 s" |
| Pushpa at the gate (from step 2) | "Limiter", a box with a light. In the type `gate` the name is "Gateway" | x 24 to 60, y 240 to 296, name below |
| Kala (only step 7) | the second limiter. Names in two lines: "Limiter" and "1", "Limiter" and "2" | x 338 to 374, y 240 to 296 |
| A board with three dots for each family (in step 5 six dots, two rows of three) | the count of this app | One for each lane, 60 x 30, y 230 to 260, from centre - 18 to centre + 42. The tin passes on its left side |
| Line of tins on the floor, 20 x 22 each, a big tin 28 x 22 | requests that wait | One row, y 131 to 153, first place at x 40. Each next tin starts 3 units after the edge of the one before, so a small one takes 23 units and a big one 31. At most 15 |
| The mill with a big wheel, and Bhaskar | the server with a light, and a bar for the work. Bhaskar is not drawn | Machine x 72 to 156, y 26 to 100. Bhaskar x 26 to 62, y 30 to 86, his name below. "Mill" / "Server" above |
| The bell with a ring that fills in 9 s | the clock of the window, "Reset" | x 174 to 206, y 20 to 52, "Next bell" / "Reset" beside it |
| The coin that falls every 3 s (in step 6 every 1.5 s), in place of the bell | the new token | Same place: the ring fills in 3 s (step 6: 1.5 s), "Coin" / "Token". The coin drops into each cup |
| The ramp with the flour, a small white tin with the colour of the family | the answers, small green cards with the colour of the app | x 4 to 20 down the left side, then y 445 to 459 along the bottom, and up into the house |
| House 12 (only step 4): a frame around the three houses | "Office", "one IP": a frame around the three apps | Text in two lines at x 337 to 376, y 394 to 424 |
| A number for the step, two lines | the same | x 160 to 278, y 62 to 104 |

Wide layout, 860 x 430: the lanes on the left (centres 130, 270, 410, up at - 40, down at + 40, children stop at y 226, boards y 154 to 188 from centre - 24 to + 56, houses 110 x 58 at y 338 to 396), Pushpa x 20 to 56 and Kala x 486 to 522 at y 170 to 226, House 12 at x 484 to 534, y 350 to 384.
The line at y 92, first place x 700, each next tin 6 units after the edge of the one before, to the left, so a small one takes 26 units and a big one 34. Machine x 735 to 845, y 66 to 160, Bhaskar below it (y 184 to 240). Bell x 572 to 604, y 170 to 202. Number x 566 to 700, y 212 to 260. The ramp goes from (835, 172) down to y 414 and to the left.

**The way of a tin:** 0.7 s up the lane. Pushpa looks at one tin at a time, 0.36 s each, in the order in which they come. A child behind another keeps 36 units distance, and steps forward 0.16 s after the one before turned away.
Tin allowed: it slides over the floor to the end of the line in 0.35 s, first straight up to y 196, then sideways, then up to its place (never over other tins). So only one tin slides at a time. The child is home 0.7 s after the look.
The mill needs 0.9 s for a tin (so about 10 in 9 s), a big one 2.7 s, three times as long. Then the flour is on the ramp, and 2.2 s later it counts as "brought". Draw all flour tins with the same speed, the way to the farthest house takes the 2.2 s. So no two ever touch.
Red is only for harm to somebody: the face of Usha or Joseph is red and sad while a tin of theirs has waited more than 3.8 s, or since their last tin was sent home, until the next one goes in. Vicky's face is never red. A slip is **yellow**, not red, because a "no" to Vicky is no harm.

I checked with a script (every 0.05 s, all scenes and 200 random games of "Try it yourself"): nobody touches another child, tin, name, board, house or person, nothing leaves the picture, and the corner for Pause and Restart (from x 282, down to y 121) stays free, on phone and wide.
All words were measured in Chrome with the fonts of the site at 12 px, weight 600: Bhaskar 43, Pushpa 38, Limiter 39, Gateway 45, Joseph 35, Next bell 46, "Most orange tins" 86, "Most from App 1" 87, "in 6 seconds: 12" 80, "Times on paper: 23" 99, "Guess: 2.1" 51, "Real: 0" 38. "Gateway" beside the ramp has 1 unit of room, so centre it at x 44.

## Steps

The limit is 3 in 9 s everywhere, except in step 5 (6), step 6 (a cup of 3 and a coin every 1.5 s, so also 6 in 9 s) and `times` bad (8). Bells at 9, 18, 27. A coin falls every 3 s everywhere but in step 6. Everything has its own time list below.

| Step | The one new idea | In the mill, what moves | In the computer | True all the time |
|---|---|---|---|---|
| 1 | One can take everything from the others | Until 9 s a tin now and then. Then orange tins without a break, the line grows to 13 | A loop in App 1 | No gate and no limit here: the children walk on to the line, and nobody is sent home. After 13 s more than half of the line is orange. The line at 24 s is longer than at 18 s, and that longer than at 12 s |
| 2 | A limit for each caller, counted before the line | Dots appear, the fourth orange tin turns back, the bell wipes the boards | The count, "3 of 3", an error. The number 429 comes only in step 3, so here the card says "No" | Never more than three dots. Exactly three orange tins go in for each bell. No tin of Usha or Joseph is ever sent home. The line never has more than 2 |
| 3 | A "no" that says when | Until 8.6 s "No" without a number, and the children come again at once. Then yellow slips with the seconds until the bell. Vicky's house says "waits" | "429" and the seconds of `Retry-After` | After 9 s Vicky never sends a tin between a slip and the bell. "Sent home" goes from 9 (at 12 s) to 13 (at 36 s) |
| 4 | For whom do you count? | Until 18 s one board only, in the middle lane, with the sign of a house, and a frame around the three houses. Then three boards | One count for the IP address, then one for each API key. A small key on each card in the second part | In the first part no blue or purple tin goes in. In the second part none is sent home. The boards are empty at 18 s, because it is a bell. Faces turn good only when the own tin goes in (21.4 and 23.6 s) |
| 5 | The weak edge of the fixed window | Boards with six dots. Six orange tins at 6.2 to 8.6 s, the bell, six more at 9.2 to 11.9 s. Number: "Most orange tins", "in 6 seconds: 12". It goes to 12 and stays | "Most from App 1", "in 6 seconds: 12" | Never more than six dots. Exactly six orange tins go in before the bell and six after it. The line has 7 at its longest and 5 or more for almost 4 s. The tins of Usha (11.5 s) and Joseph (12.2 s) stand behind orange ones, and their faces get red. Nobody is sent home |
| 6 | A token bucket | Three coins in each cup, a coin falls every 1.5 s. Vicky wants to send at the same times as in step 5. Three go in at 6.2 to 7.1 s, then one for each new coin (7.6, 9.2, 11.8, 13.3 ...). The number stays at 6 | Tokens in a bucket | Never more than three coins in a cup. No tin goes in without a coin. After the first three there is never more than one orange tin for each new coin. The line has at most 2. No red face. Three slips, then his other tins wait at home ("waits" at the house) |
| 7 | One shared count | Three dots again. Two boards in each lane, "1" for Pushpa and "2" for Kala, each tin has the number of the one who looks at it. At 18 s the two become one | Two limiters, then one shared count, with the word "Redis" on the boards of the second part | Until 18 s exactly six orange tins go in for each bell, after it exactly three. No other tin is sent home |
| 8 | What a limit cannot do | Three streets in place of the houses ("North", "Middle", "South"), no names, no faces. Each tin has its own colour. The board shows the family of the last tin: "1 of 3" | "Users A", "Users B", "Users C", many small phones | Nobody is sent home. The line grows: 3 at 6 s, 6 at 12 s, 11 at the end. The mill always works after 2 s |
| 9 | Where you meet it | Cups and coins, a calm evening | The same with tokens | Vicky never comes before the time on his slip. No red face. The line has at most 2. Flour climbs to 20 |

Live numbers in all scenes: "In the line", "Sent home" ("Got a 429"), "Flour brought" ("Answers"), "Usha waited" ("App 2 waited", the time of her last tin from door to door). In step 8 the last one is left out.

## Types

Group 1 is how to count, group 2 is where. In the story the counting types are `bell` (steps 2 to 5 and 7) and `coins` (6, 9), and the place is the gate.
Left out on purpose: a limit for "how many at the same time" (concurrency limiter in ASP.NET Core). It limits no rate, and "Connection pool" shows the idea.
"Leaky bucket" has two meanings: a small line that leaves at a steady beat, or only a number that goes down with time. We show the first one, as NGINX with `burst` does it. Say this in a code note.

| Type and day | The one idea | What moves | True all the time |
|---|---|---|---|
| `bell` good | One small number is enough | Three orange tins spread over each round | Nobody is sent home. The line has at most 1 |
| `bell` bad | Everybody comes right after the bell | All three get slips with the same time and run at the bell | In the 4 s after each of the bells at 9 and 18 nine tins go in, and the line has 5 or more. It is empty again before the bells at 18 and 27 |
| `times` good | Exact, no edge | In place of the board a strip of paper, 60 wide, that moves to the left: one mark for each tin, gone after 9 s. No bell in the picture | Never more than three orange tins in any 9 s. The slips say 6 or 7 s |
| `times` bad | A lot to remember | Up to eight marks on each strip. Number: "Times on paper: 22" ("Times stored: 22"), "With a bell: 3" ("Fixed window: 3") | Nobody is sent home, no line. From 9 s on always more than 20 marks in all |
| `guess` good | The old number counts less and less | Two digits on the board (round before, this round), below them the guess, for example "2.7". The bell is there, but the guess does not jump | Between 9 and 12 s no orange tin goes in, although the bell rang |
| `guess` bad | A guess can be wrong | At 11.76 s the number says "Guess: 2.1" and "Real: 0", and the tin gets a slip | In the last 9 s no orange tin went in. That tin comes back and goes in at 13.6 s. Usha and Joseph are never sent home |
| `coins` good | A few together are fine | Usha's three tins at 10.5 to 11.9 s all go in | Nobody is sent home, the line has at most 1, her cup is full again before the end |
| `coins` bad | Full cups are a crowd | Nine tins in 3 s | Nobody is sent home. The line has 6 at its longest. No tin goes in without a coin |
| `rack` good | A steady beat | In place of the board a rack with three small tins, one leaves each rack every 3 s | Never more than one tin in front of the mill. Vicky's next tin is sent home at 20.9 s, when his rack is full |
| `rack` bad | Waiting for nothing | Usha's three tins come at 4.3 to 5.7 s and leave the rack at 7, 10 and 13 s | The mill does nothing for more than 17 of 20 s, and Usha's face is red from 8.8 to 13.3 s |
| `gate` good | A "no" costs little | As step 2 | No tin over the limit is ever in the line |
| `gate` bad | A tin is a tin | Three big tins for each bell, one dot each | Nobody is sent home. The line grows to 9 and has 5 or more for 16 of the 36 s. Usha waits longer and longer (8.5, 11.2, 13.9 s). Big tins are easy to see: 28 wide, taller lid |
| `machine` good | Count the work | No Pushpa. The boards hang beside the machine (three of 36 x 26 at x 162, 202 and 242, y 66 to 92, under the bell, no number here). A lid opens for 0.3 s before the work. A big tin makes three dots, because it needs three times the work | Exactly one big tin is ground for each bell. No tin of Usha or Joseph is sent home. A tin that is sent home goes down the ramp with a yellow card |
| `machine` bad | A "no" costs time, too | Small orange tins without a break, all stand in the line first | The line grows to 15. No tin of Usha or Joseph is sent home, but they wait up to 7.7 s in the line. More than half of the line is orange |

## All times and live numbers, calculated

Numbers at a moment: in the line / sent home / flour brought / Usha waited. "Most" is the most orange tins that went in within 6 s. "Red" is the time with a red face. "Rest" is how long the mill has nothing to do in the loop.
The times are the moments when a child leaves the house. The look is about 1.06 s later. A tin that was sent home comes again after the slip, and tins that are due while Vicky waits come after it, 0.7 s apart (in step 6 one for each coin).

| Scene | Loop | Who sends when | Numbers | Longest line | Most | Red | Rest |
|---|---|---|---|---|---|---|---|
| step 1 | 26 s | No limit, no gate, no Pushpa. V 0.3, 5.0, then every 0.7 from 9.0 to the end. U every 4.5 from 1.6, J every 4.5 from 3.9 (this is "U and J as always") | 6 s: 0 / 0 / 1; 12 s: 2 / 0 / 5 / 4.5; 18 s: 6 / 0 / 11 / 5.9; 24 s: 11 / 0 / 18 / 8.6; 26 s: 13 / 0 / 20 / 8.6 | 13 | 9 | U 20.0-20.6, 24.7-26.0; J 22.6-25.1 | 5.3 |
| step 2 | 27 s | V every 0.7 from 0, never stops. U and J as always | 6 s: 0 / 5 / 2; 12 s: 2 / 10 / 6 / 4.5; 18 s: 0 / 19 / 12 / 5.9; 24 s: 0 / 24 / 16 / 4.5; 27 s: 0 / 29 / 19 / 5.9 | 2 | 3 | never | 9.0 |
| step 3 | 36 s | V every 0.7 from 0. At 8.6 the slips begin: from now on he sends one tin, waits until the child is home, 0.2 s later the next. After a slip he waits until 0.1 s after the bell. The exact rule is below the table | 6 s: 0 / 5 / 2; 12 s: 2 / 9 / 6 / 4.5; 18 s: 0 / 11 / 12 / 5.9; 24 s: 1 / 11 / 15 / 4.5; 30 s: 1 / 12 / 20 / 4.5; 36 s: 0 / 13 / 25 / 4.5 | 2 | 3 | never | 11.7 |
| step 4 | 36 s | House: one board until 18, then three. V 0.2, 0.9, 1.6, 9.2, 9.9, 10.6, 18.2, 18.9, 19.6, 21, 27.8, 28.5, 29.9. U 3.2, 7.4, 12.4, 16.2, 20.4, 24.8, 30.4. J 5.3, 14.6, 22.6, 26.8, 32.2 | 6 s: 0 / 1 / 2; 12 s: 1 / 3 / 3; 18 s: 0 / 6 / 6; 24 s: 1 / 7 / 8; 30 s: 2 / 7 / 12 / 4.5; 36 s: 0 / 8 / 17 / 4.5 | 2 | 3 | U 4.3-21.4; J 6.4-23.6 | 19.8 |
| step 5 | 23 s | Limit 6. V 5.1, 5.58, 6.06, 6.54, 7.02, 7.5, 8.15, 8.63, 9.11, 9.59, 10.07, 10.55. U 1.6, 10.3, 17.6. J 3.2, 11, 19.3 | 6 s: 0 / 0 / 0; 12 s: 6 / 0 / 5 / 4.5; 18 s: 1 / 0 / 12 / 4.5; 23 s: 0 / 0 / 17 / 4.6 | 7 | 12 | U 15.3-16.4; J 16.1-18.2 | 6.8 |
| step 6 | 23 s | Token bucket, a cup of 3, a coin every 1.5 s. V, U and J want to send at the times of step 5. V reads the slips. After a slip he sends one tin for each coin, 0.2 s after it falls, but only when no other child of his is on the way (going up, at Pushpa, or bringing a slip home; a child that comes home without the tin does not count). If one is, he waits for the next moment that is free. So nothing leaves at 9.2. Tins of the list that are due meanwhile wait behind the older ones | 6 s: 0 / 0 / 0; 12 s: 1 / 3 / 5 / 4.5; 18 s: 1 / 3 / 11 / 4.5; 23 s: 0 / 3 / 15 / 4.5 | 2 | 6 | never | 6.8 |
| step 7 | 36 s | Two people. Until 18 own boards, then one. V 0.2, 0.9, 1.6, 2.3, 3, 3.7, 5, 9.8, 10.5, 11.2, 11.9, 12.6, 14, 18.8, 19.5, 20.9, 27.8, 28.5, 29.9. Tins of one family go to 1, 2, 1, 2. U and J as always | 6 s: 3 / 0 / 2; 12 s: 2 / 1 / 9 / 5.8; 18 s: 0 / 2 / 15 / 5.9; 24 s: 0 / 3 / 22 / 5.9; 30 s: 2 / 3 / 26 / 4.5; 36 s: 0 / 4 / 32 / 5.9 | 4 | 6 | never | 6.3 |
| step 8 | 20 s | Lane 1 every 1.8 from 0.3, lane 2 from 0.9, lane 3 from 1.5. Every tin is a new family with its own count | 6 s: 3 / 0 / 2; 12 s: 6 / 0 / 8; 18 s: 9 / 0 / 15; 20 s: 11 / 0 / 17 | 11 | 0 | never | 1.7 |
| step 9 | 27 s | Token bucket. V 0.4, 1.1, 2.05, 2.75, 3.6, 8.6, 11.6, 14.6, 15.3, 16.8, 20.6, 23.6, reads slips. U and J as always | 6 s: 1 / 1 / 2; 12 s: 1 / 1 / 8 / 5.4; 18 s: 0 / 3 / 13 / 4.5; 24 s: 0 / 5 / 17 / 4.9; 27 s: 0 / 6 / 20 / 4.5 | 2 | 5 | never | 7.5 |
| `bell` good | 27 s | V 0.6, 2.4, 4.8, 9.8, 12.4, 15, 19.2, 21.4, 24.2. U and J as always | 6 s: 1 / 0 / 1; 12 s: 1 / 0 / 6 / 4.5; 18 s: 0 / 0 / 11 / 4.6; 24 s: 0 / 0 / 15 / 5.3; 27 s: 0 / 0 / 18 / 5.0 | 1 | 3 | never | 9.3 |
| `bell` bad | 27 s | V 0.6, 1.3, 2, 3.5, 9.8, 10.5, 12, 18.8, 19.5, 21. U the same + 0.23, J the same + 0.46. After a slip V comes 0.1 s after the bell, U 0.33, J 0.56 | 6 s: 4 / 3 / 1; 12 s: 3 / 3 / 8 / 9.2; 18 s: 0 / 6 / 14 / 7.2; 24 s: 4 / 9 / 20 / 5.2; 27 s: 0 / 9 / 23 / 7.2 | 6 | 3 | U 5.4-10.5, 13.9-19.5, 22.9-27.0; J 5.7-10.9, 14.2-19.9, 23.2-27.0 | 3.3 |
| `times` good | 24 s | V 6.2, 6.9, 7.6, 8.6, 9.3, 10.0. U and J as always | 6 s: 0 / 0 / 0; 12 s: 1 / 3 / 4 / 4.5; 18 s: 1 / 3 / 9 / 4.5; 24 s: 0 / 3 / 14 / 4.5 | 2 | 3 | never | 9.8 |
| `times` bad | 27 s | Limit 8, mill 0.3 s. V every 1.2 from 0, U from 0.4, J from 0.8 | 6 s: 1 / 0 / 6 / 3.9; 12 s: 1 / 0 / 21 / 3.9; 18 s: 1 / 0 / 36 / 3.9; 24 s: 1 / 0 / 51 / 3.9; 27 s: 1 / 0 / 58 / 3.9 | 1 | 6 | never | 7.8 |
| `guess` good | 24 s | V 6.2, 6.9, 7.6, 8.6, 9.3, 10.0. U and J as always | 6 s: 0 / 0 / 0; 12 s: 1 / 3 / 4 / 4.5; 18 s: 0 / 6 / 10 / 4.5; 24 s: 0 / 6 / 14 / 5.4 | 2 | 4 | never | 9.8 |
| `guess` bad | 18 s | V 0.2, 0.9, 1.6, 10.7. U every 4.5 from 3.2, J every 4.5 from 5.4 | 6 s: 0 / 0 / 2; 12 s: 0 / 1 / 5 / 4.5; 18 s: 1 / 1 / 9 / 4.5 | 1 | 3 | never | 9.0 |
| `coins` good | 24 s | V 1, 7, 13, 19. U 9.4, 10.1, 10.8, 20.2. J as always | 6 s: 0 / 0 / 1; 12 s: 1 / 0 / 3; 18 s: 0 / 0 / 8 / 4.9; 24 s: 0 / 0 / 11 / 4.9 | 1 | 2 | never | 12.5 |
| `coins` bad | 20 s | V 5.3, 6, 6.7. U 5.55, 6.25, 6.95. J 5.8, 6.5, 7.2 | 6 s: 0 / 0 / 0; 12 s: 3 / 0 / 3 / 5.2; 18 s: 0 / 0 / 9 / 9.2; 20 s: 0 / 0 / 9 / 9.2 | 6 | 3 | U 12.8-13.0; J 13.1-13.9 | 11.9 |
| `rack` good | 27 s | V 0.4, 1.1, 1.8, 9.4, 10.1, 10.8, 11.5, 18.4, 19.1, 19.8. U 2.2, 2.9, 13.2, 20.6. J 4.5, 14.3, 21.5. Racks let one out at 3, 6, 9 ... (V), 4, 7, 10 ... (U), 5, 8, 11 ... (J) | 6 s: 1 / 0 / 0; 12 s: 1 / 0 / 5 / 7.5; 18 s: 1 / 0 / 7 / 7.5; 24 s: 1 / 1 / 11 / 6.3; 27 s: 0 / 1 / 14 / 4.8 | 1 | 0 | never | 13.5 |
| `rack` bad | 20 s | Only U 3.2, 3.9, 4.6 | 6 s: 0 / 0 / 0; 12 s: 0 / 0 / 1 / 7.2; 18 s: 0 / 0 / 3 / 11.8; 20 s: 0 / 0 / 3 / 11.8 | 1 | 0 | U 8.8-13.3 | 17.3 |
| `gate` good | 27 s | As step 2 | 6 s: 0 / 5 / 2; 12 s: 2 / 10 / 6 / 4.5; 18 s: 0 / 19 / 12 / 5.9; 24 s: 0 / 24 / 16 / 4.5; 27 s: 0 / 29 / 19 / 5.9 | 2 | 3 | never | 9.0 |
| `gate` bad | 36 s | V big tins 0.2, 1.2, 2.2, 9.2, 10.2, 11.2, 18.2, 19.2, 20.2, 27.2, 28.2, 29.2. U and J as always | 6 s: 3 / 0 / 0; 12 s: 4 / 0 / 3 / 8.5; 18 s: 4 / 0 / 7 / 8.5; 24 s: 6 / 0 / 10 / 11.2; 30 s: 8 / 0 / 15 / 11.2; 36 s: 6 / 0 / 17 / 13.9 | 9 | 3 | U 6.5-7.0, 11.0-11.5, 15.5-18.7, 20.0-23.2, 24.5-36.0; J 8.8-10.6, 17.8-24.1, 26.8-36.0 | 1.6 |
| `machine` good | 27 s | V big tins every 4.5 from 0.3. Check at the machine 0.3 s. U and J as always | 6 s: 1 / 0 / 0; 12 s: 1 / 1 / 4 / 4.8; 18 s: 0 / 2 / 7 / 6.8; 24 s: 2 / 2 / 10 / 5.0; 27 s: 0 / 3 / 12 / 6.8 | 2 | 2 | never | 3.9 |
| `machine` bad | 25 s | V small tins every 0.7 from 0. Check at the machine 0.3 s. U and J as always | 6 s: 6 / 0 / 1; 12 s: 8 / 5 / 5 / 6.8; 18 s: 9 / 11 / 10 / 7.4; 25 s: 14 / 14 / 15 / 9.2 | 15 | 10 | J 13.3-14.0, 17.8-20.3, 22.3-25.0; U 15.7-16.4, 20.0-23.3, 24.5-25.0 | 1.4 |

Rules of my script that these numbers need, for all scenes:
- A caller learns about a "no" only when the child is home, 0.7 s after the look. Until then he goes on with his list or his beat. With several slips the latest time counts. He then sends 0.1 s after the time on the slip (step 6: 0.2 s; `bell` bad: V 0.1, U 0.33, J 0.56).
- With a list, a tin that was sent home comes again, and also each tin that was due while he waited. They leave when the last child left at least 0.7 s ago. Tins of the list that are due after the waiting leave at their own time (not in step 6). With a beat ("every 0.7 s") a tin that was sent home is not counted as one more, he just goes on.
- Step 3 from 8.6 s on: when Vicky has sent a tin, the next one has no time yet. The **first** thing that then happens to any child of his, also one that left earlier, sets it: a tin goes in (next = the look + 0.9 s, so 0.2 s after that child is home), or a child is home with a slip (next = 0.2 s later). Other tins that go in before the next one is sent change nothing. But every slip that comes home moves the next one to 0.1 s after the bell, if it is earlier than that.
  So: 9.11 is sent. The child of 7.71 is home with a slip at 9.47, next 9.67. The look at 9.83 is ok, next 10.73. The look at 10.2 changes nothing. The look at 10.73 is ok, next 11.63. Slips come home at 12.73 and 13.39, next 18.1. Nothing leaves at 11.1.
- When two children start in the same moment, the order is V, U, J. In step 7 Pushpa and Kala also look one after the other, never at the same time.
- All coins fall at the same moment, at full multiples of 3 s (step 6: 1.5 s), and all cups are full at the start.
- The guess is: number of the round before x the part of this round that is still left + number of this round. A tin goes in when the guess with it is at most 3.
- "In the line" counts the sliding tin, but not the one in the mill. The mill takes a tin only after its slide. The 3.8 s for a red face begin at the look, also when the tin stands in a rack.
- At the machine every tin costs the check of 0.3 s, also an allowed one, and is counted at the end of the check. A refused one is "sent home" at that moment.
- Vicky's tins leave exactly at: step 3: 0, then every 0.7 until 9.1, then 9.67, 10.73, 11.63, 18.1, 20.06, 22.02, 24.23, 27.1, 29.06, 31.02, 33.23. Step 6: 5.1, 5.58, 6.06, 6.54, 7.02, 7.5, 8.15, 8.63, 10.7, 12.2, 13.7, 15.2, 16.7, 18.2, 19.7. Step 9: 0.4, 1.1, 2.05, 2.75, 3.6, 6.1, 8.6, 11.6, 14.6, 15.3, 16.8, 18.1, 18.8, 21.1, 21.8, 24.1, 24.8.

Moments of the look, for the scenes where the order matters ("ok" went in, "NO" with the time on the slip as a clock time, "ground" for the machine):

- step 2: 1.07 V ok | 1.77 V ok | 2.47 V ok | 2.84 U ok | 3.21 V NO 9 | 3.87 V NO 9 | 4.57 V NO 9 | 4.96 J ok | 5.33 V NO 9 | 5.97 V NO 9 | 6.67 V NO 9 | 7.16 U ok | 7.53 V NO 9 | 8.07 V NO 9 | 8.77 V NO 9 | 9.46 J ok | 9.83 V ok | 10.2 V ok | 10.87 V ok | 11.57 V NO 18 | 11.94 U ok | 12.31 V NO 18 | 12.97 V NO 18 | 13.67 V NO 18 | 14.04 J ok | 14.41 V NO 18 | 15.07 V NO 18 | 15.77 V NO 18 | 16.16 U ok | 16.53 V NO 18 | 17.17 V NO 18 | 17.87 V NO 18 | 18.46 J ok | 18.83 V ok | 19.27 V ok | 19.97 V ok | 20.66 U ok | 21.03 V NO 27 | 21.4 V NO 27 | 22.07 V NO 27 | 22.77 V NO 27 | 23.14 J ok | 23.51 V NO 27 | 24.17 V NO 27 | 24.87 V NO 27 | 25.24 U ok | 25.61 V NO 27 | 26.27 V NO 27 | 26.97 V NO 27
- step 3: 1.07 V ok | 1.77 V ok | 2.47 V ok | 2.84 U ok | 3.21 V NO 9 | 3.87 V NO 9 | 4.57 V NO 9 | 4.96 J ok | 5.33 V NO 9 | 5.97 V NO 9 | 6.67 V NO 9 | 7.16 U ok | 7.53 V NO 9 | 8.07 V NO 9 | 8.77 V NO 9 | 9.46 J ok | 9.83 V ok | 10.2 V ok | 10.73 V ok | 11.66 U ok | 12.03 V NO 18 | 12.69 V NO 18 | 13.96 J ok | 16.16 U ok | 18.46 J ok | 19.16 V ok | 20.66 U ok | 21.12 V ok | 22.96 J ok | 23.33 V ok | 25.16 U ok | 25.53 V NO 27 | 27.46 J ok | 28.16 V ok | 29.66 U ok | 30.12 V ok | 31.96 J ok | 32.33 V ok | 34.16 U ok | 34.53 V NO 36
- step 4: 1.26 V ok | 1.96 V ok | 2.66 V ok | 4.26 U NO 9 | 6.36 J NO 9 | 8.46 U NO 9 | 10.26 V ok | 10.96 V ok | 11.66 V ok | 13.46 U NO 18 | 15.66 J NO 18 | 17.26 U NO 18 | 19.26 V ok | 19.96 V ok | 20.66 V ok | 21.46 U ok | 22.06 V NO 27 | 23.66 J ok | 25.86 U ok | 27.86 J ok | 28.23 V ok | 28.86 V ok | 29.56 V ok | 30.96 V NO 36 | 31.46 U ok | 33.26 J ok
- step 5: 2.66 U ok | 4.26 J ok | 6.16 V ok | 6.64 V ok | 7.12 V ok | 7.6 V ok | 8.08 V ok | 8.56 V ok | 9.21 V ok | 9.69 V ok | 10.17 V ok | 10.65 V ok | 11.13 V ok | 11.5 U ok | 11.87 V ok | 12.24 J ok | 18.66 U ok | 20.36 J ok
- step 6: 2.66 U ok | 4.26 J ok | 6.16 V ok | 6.64 V ok | 7.12 V ok | 7.6 V ok | 8.08 V NO 9 | 8.56 V NO 9 | 9.21 V ok | 9.69 V NO 10.5 | 11.36 U ok | 11.76 V ok | 12.13 J ok | 13.26 V ok | 14.76 V ok | 16.26 V ok | 17.76 V ok | 18.66 U ok | 19.26 V ok | 20.36 J ok | 20.76 V ok
- step 7: 1.26 V ok | 1.96 V ok | 2.66 V ok | 3.03 U ok | 3.4 V ok | 4.06 V ok | 4.76 V ok | 5.13 J ok | 6.06 V NO 9 | 7.16 U ok | 9.46 J ok | 10.16 V ok | 10.86 V ok | 11.56 V ok | 11.93 U ok | 12.3 V ok | 12.96 V ok | 13.66 V ok | 14.03 J ok | 15.06 V NO 18 | 16.16 U ok | 18.46 J ok | 19.16 V ok | 19.86 V ok | 20.56 V ok | 20.93 U ok | 21.96 V NO 27 | 22.96 J ok | 25.16 U ok | 27.46 J ok | 28.16 V ok | 28.86 V ok | 29.56 V ok | 29.93 U ok | 30.96 V NO 36 | 31.96 J ok | 34.16 U ok
- step 9: 1.46 V ok | 2.16 V ok | 2.66 U ok | 3.11 V ok | 3.81 V ok | 4.66 V NO 6 | 5.03 J ok | 7.16 V ok | 7.53 U ok | 9.46 J ok | 9.83 V ok | 11.66 U ok | 12.66 V ok | 13.96 J ok | 15.66 V ok | 16.16 U ok | 16.53 V NO 18 | 17.86 V NO 18 | 18.46 J ok | 19.16 V ok | 19.86 V NO 21 | 20.66 U ok | 22.16 V ok | 22.86 V NO 24 | 23.23 J ok | 25.16 V ok | 25.53 U ok | 25.9 V NO 27
- `bell` bad: 1.66 V ok | 2.03 U ok | 2.4 J ok | 2.77 V ok | 3.14 U ok | 3.51 J ok | 3.88 V ok | 4.25 U ok | 4.62 J ok | 4.99 V NO 9 | 5.36 U NO 9 | 5.73 J NO 9 | 10.16 V ok | 10.53 U ok | 10.9 J ok | 11.27 V ok | 11.64 U ok | 12.01 J ok | 12.38 V ok | 12.75 U ok | 13.12 J ok | 13.49 V NO 18 | 13.86 U NO 18 | 14.23 J NO 18 | 19.16 V ok | 19.53 U ok | 19.9 J ok | 20.27 V ok | 20.64 U ok | 21.01 J ok | 21.38 V ok | 21.75 U ok | 22.12 J ok | 22.49 V NO 27 | 22.86 U NO 27 | 23.23 J NO 27
- `times` good: 2.66 U ok | 4.96 J ok | 7.16 U ok | 7.53 V ok | 7.96 V ok | 8.66 V ok | 9.46 J ok | 9.83 V NO 16.53 | 10.36 V NO 16.53 | 11.06 V NO 16.53 | 11.66 U ok | 13.96 J ok | 16.16 U ok | 17.7 V ok | 18.4 V ok | 18.77 J ok | 19.14 V ok | 20.66 U ok | 22.96 J ok
- `guess` good: 2.66 U ok | 4.96 J ok | 7.16 U ok | 7.53 V ok | 7.96 V ok | 8.66 V ok | 9.46 J ok | 9.83 V NO 12 | 10.36 V NO 12 | 11.06 V NO 12 | 11.66 U ok | 13.16 V ok | 13.86 V NO 15 | 14.23 J ok | 14.6 V NO 15 | 16.16 V ok | 16.53 U ok | 16.9 V NO 18 | 18.46 J ok | 19.17 V ok | 20.66 U ok | 22.96 J ok
- `guess` bad: 1.26 V ok | 1.96 V ok | 2.66 V ok | 4.26 U ok | 6.46 J ok | 8.76 U ok | 10.96 J ok | 11.76 V NO 12 | 13.26 U ok | 13.63 V ok | 15.46 J ok | 17.76 U ok
- `rack` good: 1.46 V in bucket | 2.16 V in bucket | 2.86 V in bucket | 3.26 U in bucket | 3.96 U in bucket | 5.56 J in bucket | 10.46 V in bucket | 11.16 V in bucket | 11.86 V in bucket | 12.56 V in bucket | 14.26 U in bucket | 15.36 J in bucket | 19.46 V in bucket | 20.16 V in bucket | 20.86 V NO 21 | 21.66 U in bucket | 22.56 J in bucket | 22.93 V in bucket
- `machine` good: 1.36 V ok | 2.01 V ground | 2.66 U ok | 4.96 J ok | 5.01 U ground | 5.86 V ok | 6.21 J ground | 7.16 U ok | 7.81 U ground | 9.46 J ok | 10.11 J ground | 10.36 V ok | 11.31 V ground | 11.66 U ok | 13.96 J ok | 14.31 U ground | 14.86 V ok | 15.51 J ground | 16.16 U ok | 17.01 U ground | 18.46 J ok | 19.11 J ground | 19.36 V ok | 20.31 V ground | 20.66 U ok | 22.96 J ok | 23.31 U ground | 23.86 V ok | 24.51 J ground | 25.16 U ok | 26.01 U ground

No look is nearer than 0.1 s to a bell or a coin when the result would change, except one tin of Vicky at 26.97 s in step 2 and `gate` good, 0.03 s before the loop ends. Do not draw it.

## Try it yourself

Scene: as step 1, but Vicky sends every 0.7 s from the start, Usha and Joseph every 4.5 s (1.6 and 3.9 s first). The floor has room for 14 tins. If it is full, a tin is sent home with a slip "Full" in **red**, no matter whose it is.
Pushpa / "Limiter", the boards or cups, and the bell or coin are there only while a limit is set. They come and go at once when the learner changes the limit.
Without a limit nobody stands there, and it goes like this: the child stops at the same place as always (y 296) for the same 0.36 s. If the floor has room, the tin slides on. If not, a red slip "Full" appears above the child, and it turns and goes home with the tin on the same way as after a "no". In Computer view the card turns back the same way with a red "Full". Nobody has to be drawn for this, the full line is the reason. A child that still carries an old yellow slip when the limit goes away keeps it until it is home.

| The learner can | What breaks | How to fix it |
|---|---|---|
| Vicky sends: now and then (4.5 s), or tin after tin (0.7 s). At first tin after tin | Without a limit the line has 6 after 8 s and is full after 20 s. Tins of all three are sent home | A limit of 3, or he sends less |
| Limit: none, 1, 3, 8 in each round. At first none | 1: also one of two tins of Usha and Joseph is sent home. 8: too much for the mill (8 + 2 + 2 = 12, and it grinds 10), so the line grows more slowly | 3 |
| Count with: the bell, or coins (a coin every 9, 3 or 1.1 s). Only with a limit | Nothing. With coins the tins go in more evenly | |
| Count for: each family, or the whole house. Only with a limit | The whole house: the board is full, and Usha or Joseph is sent home | Each family. With 8 and a calm Vicky one board is enough |
| Vicky reads the slip: yes or no. Only with a limit. At first no | No: his children walk again and again for nothing. The others do not notice it | Yes |

A new rule starts with empty boards or full cups, and the sad faces from an old "no" are gone. The parts of this page are the types `bell`, `coins` and `gate`. I calculated all 50 combinations.

### Live messages

Take the first line that is true. A message stays at least 3 s, except when it stops being true or a red one replaces a green one. "Line bad" starts at 6 tins, or when a tin of Usha or Joseph waits more than 4 s, and ends at 3 tins, but not before the message was there for 4 s.
"Full" and "sent home" stay true for 5 s and 9.5 s, because they speak about the past. A green one may start only when at most 1 tin is in the line and none of Usha or Joseph waited more than 3 s; until then the message `watch` is shown.
`goodCalm` and `houseRoom` have one more condition: for the last 9.6 s Vicky was on "now and then" and nobody was sent home. `goodNone` waits until no child is on the way home with a slip. So nothing from before can still go wrong under a green message.
No message names the gate, Pushpa or the limiter. The messages that speak of a board, a count, a slip, a 429 or `Retry-After` (`houseSent`, `oneSent`, `houseShare`, `houseRoom`, `worksReads`, `worksDeaf`) come only while a limit is set.
No message says what will happen next, because a new rule starts with empty boards and the line can grow again.
"Calm" means: not "full" in the last 5 s, not "line bad", and no red face or red slip. The two `works` messages also need calm. Every message that is not green replaces a green one at once.
A new rule (limit, bell or coins, for whom) also clears "sent home in the last 9.5 s" for Usha and Joseph, and Vicky stops waiting and sends within 0.1 s. A child that still brings an old slip home makes him wait for the time on it. A slip "Full" never makes him wait. The floor is looked at first, so a tin that finds it full uses no dot and no coin.
4,500 random games of 100 s with changes at any moment: no message was false while it was shown, no green one stood beside a red face, a red slip or a long line, no tin at all was sent home under `goodCalm`, `houseRoom` or `goodNone`, no tin of Usha or Joseph under any green one, and none was gone in less than 3 s without a change by the learner.

| | When | In the mill | In the computer |
|---|---|---|---|
| `full` red | full in the last 5 s. Last sentence only when Vicky sends tin after tin: with no limit "Set a limit.", with 8 for each family "Try three." | The floor was full, so a tin was sent home, no matter whose it was. / Tharai full, so oru tin thirumbi pochu, yaar odadhu nu paakave illa. (Oru limit vei. / Moonu try pannu.) | The line was full, so a request failed, no matter whose it was. / Line full, so oru request fail aachu, yaar odadhu nu paakave illa. |
| `houseSent` red | whole house, and Usha or Joseph sent home in the last 9.5 s | One board for the whole house was full, so a tin of Usha or Joseph was sent home. Count for each family. / Muzhu veetuku irukura ore board full, so Usha illana Joseph oda tin thirumbi pochu. Ovvoru family-kum thaniya ennu. | The one count for the IP address was used up, so App 2 or App 3 got a 429. Count for each API key. / IP address-ku irukura ore count mudinju pochu, so App 2 illana App 3-ku 429. Ovvoru API key-kum ennu. |
| `oneSent` red | limit 1, each family, one of them sent home in the last 9.5 s | One tin is too little. A tin of Usha or Joseph was sent home, and they send only a few. Try three. / Onnu podhaadhu. Usha illana Joseph oda tin thirumbi pochu, avanga konjam thaan anuppuranga. Moonu try pannu. | One request is too little. App 2 or App 3 got a 429, and they ask only a little. Try three. / Onnu podhaadhu. App 2 illana App 3-ku 429, adhu konjama thaan kekudhu. Moonu try pannu. |
| `lineNone` red | line bad, tin after tin, no limit | The line got long, and nobody counts. Vicky sends tin after tin. Set a limit. / Line perusa aayiduchu, yaarum ennala. Vicky tin mela tin anuppuranga. Oru limit vei. | The line got long, and nobody counts. App 1 asks again and again. Set a limit. / Line perusa aayiduchu, yaarum ennala. App 1 thirumba thirumba kekudhu. Oru limit vei. |
| `lineEight` red | line bad, tin after tin, 8, each family | Eight tins from Vicky are too much for this mill. The line got long. Try three. / Vicky oda ettu tin indha mill-ku romba adhigam. Line perusa aayiduchu. Moonu try pannu. | Eight requests from App 1 are too much for this server. The line got long. Try three. / App 1 oda ettu request indha server-ku romba adhigam. Line perusa aayiduchu. Moonu try pannu. |
| `catchUp` neutral | line bad in every other case | The line got long. The mill grinds only one tin at a time, so that takes its time. / Line perusa aayiduchu. Mill oru nerathula oru tin thaan araikum, so adhuku konjam neram aagum. | The line got long. The server works on only one request at a time, so that takes its time. / Line perusa aayiduchu. Server oru nerathula oru request thaan mudikum, so adhuku konjam neram aagum. |
| `moreNone` neutral | tin after tin, no limit | Vicky sends more tins than the mill can grind, and nobody counts. / Mill-aala araika mudinjadha vida adhigama Vicky anuppuranga, yaarum ennala. | App 1 asks more than the server can answer, and nobody counts. / Server-aala mudikka mudinjadha vida adhigama App 1 kekudhu, yaarum ennala. |
| `moreEight` neutral | tin after tin, 8, each family | Eight tins from Vicky and the tins of the others: together that is more than the mill can grind. / Vicky oda ettu tin, kooda mathavanga tin. Serthu paatha mill-aala araika mudinjadha vida adhigam. | Eight requests from App 1 and those of the others: together that is more than the server can answer. / App 1 oda ettu request, kooda matha app oda request. Serthu paatha server-aala mudikka mudinjadha vida adhigam. |
| `oneLittle` neutral | limit 1, each family | Only one tin for each family. Usha and Joseph send two in each round. / Ovvoru family-kum onnu thaan. Usha, Joseph oru round la rendu anuppuranga. | Only one request for each app. App 2 and App 3 ask twice in each round. / Ovvoru app-kum onnu thaan. App 2, App 3 oru round la rendu thadava kekudhu. |
| `houseShare` neutral | whole house, except 8 with a calm Vicky | All three families share one board. When it is full, everybody is sent home. / Moonu family-kum ore board. Adhu full aana, ellar tin-um thirumbi pogum. | All three apps share one count. When it is used up, every app gets a 429. / Moonu app-kum ore count. Adhu mudinja, ella app-kum 429 thaan. |
| `houseRoom` green | whole house, 8, calm, and 9.6 s as above | One board for all three, and today it has enough room, because Vicky sends only a few. / Moonu perukum ore board, inaiku adhula podhumaana idam iruku, yenna Vicky konjam thaan anuppuranga. | One count for all three, and today it is enough, because App 1 asks only a little. / Moonukum ore count, inaiku adhu podhum, yenna App 1 konjama thaan kekudhu. |
| `goodNone` green | no limit, calm, no slip on the way | All good. Everybody sends only a few tins, so today nobody needs a limit. / Ellam super. Ellarum konjam tin thaan anuppuranga, so inaiku limit thevai illa. | All good. Every app asks only a little, so today nobody needs a limit. / Ellam super. Ella app-um konjama thaan kekudhu, so inaiku limit thevai illa. |
| `goodCalm` green | 3 or 8, each family, calm, and 9.6 s as above | All good. Everybody stays under the limit. / Ellam super. Ellarum limit-kulla thaan irukanga. | All good. Every app stays under the limit. / Ellam super. Ella app-um limit-kulla thaan iruku. |
| `worksReads` green | 3, each family, tin after tin, reads | The limit works. Vicky reads the slip and waits, and the others are served quickly. / Limit velai seiyudhu. Vicky slip-a padichu wait pannuranga, mathavangaluku seekiram mudiyudhu. | The limit works. App 1 reads Retry-After and waits, and the others get quick answers. / Limit velai seiyudhu. App 1 Retry-After-a padichu wait pannudhu, mathadhuku seekiram badhil varudhu. |
| `worksDeaf` green | the same, does not read | The limit works, and the others are served quickly. But Vicky's children walk for nothing. Let him read the slip. / Limit velai seiyudhu, mathavangaluku seekiram mudiyudhu. Aana Vicky kadai pasanga summa nadakuranga. Avanga slip-a padikattum. | The limit works, and the others get quick answers. But App 1 asks for nothing again and again. Let it read Retry-After. / Limit velai seiyudhu, mathadhuku seekiram badhil varudhu. Aana App 1 thirumba thirumba summa kekudhu. Adhu Retry-After-a padikattum. |
| `watch` neutral | nothing above is true, or a green one may not start yet | Watch the line for a moment. / Konja neram line-a paaru. | Watch the line for a moment. / Konja neram line-a paaru. |

## Ideas for the code (the Builder decides)

- Backend ("Mainly used here"): a token bucket without packages. Node.js: `node:http`, a `Map` from API key to tokens and time, 429 with `Retry-After`. C#: `AddRateLimiter` from ASP.NET Core with `PartitionedRateLimiter`, `RejectionStatusCode = 429` and `OnRejected` (the default status is 503). No package needed. "Which type?" fits here: fixed window, sliding window, token bucket.
  A note must say that old keys must be removed from the `Map`, and that with more servers the count belongs in a shared store.
- Frontend ("Important part"): the good caller. `fetch`, on 429 read `Retry-After`, wait, ask again, and give up after some tries. Across two origins the browser shows this header only when the server sends `Access-Control-Expose-Headers`.
- DevOps ("Important part"): NGINX (`limit_req_zone`, `limit_req ... burst`, `limit_req_status 429`, because the default is 503) and Redis (`INCR` and `EXPIRE` in one step) or Kubernetes or AWS settings. NGINX sends no `Retry-After` by itself.

## Facts

Read on the official page itself, except where it says otherwise.

| Fact | Page |
|---|---|
| 429 Too Many Requests means too many requests in a given time ("rate limiting"). It may have `Retry-After`. The RFC does not say how to know the user or how to count, and names one server or a set of servers | https://www.rfc-editor.org/rfc/rfc6585 (section 4) |
| `Retry-After` is a number of seconds after the response, or a date | https://www.rfc-editor.org/rfc/rfc9110 (10.2.3) |
| Limits are often for the IP address, and can be for users or apps | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429 |
| Fixed window: at the end of the window the count starts again. Token bucket: a fixed number of tokens comes each period, never more than the limit. Limits for a user ID, IP address or API key. The cost of an endpoint matters. A rate limit is no full answer to DDoS. The concurrency limiter limits no rate | https://learn.microsoft.com/en-us/aspnet/core/performance/rate-limit |
| NGINX `limit_req` uses the "leaky bucket": too many are delayed up to `burst`, then ended with an error. The count is in shared memory of its worker processes | https://nginx.org/en/docs/http/ngx_http_limit_req_module.html |
| Amazon API Gateway uses a token bucket with rate and burst, and answers 429 | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html |
| A counter that goes back to zero lets spikes through. Saving the time of each request is more accurate, but needs much memory and work. The counter with two windows guesses that the old requests came evenly. In 400 million requests 0.003% were wrongly allowed or limited | https://blog.cloudflare.com/counting-things-a-lot-of-different-things/ |
| Many users can share one address (NAT), and there is a special way to count for that | https://developers.cloudflare.com/waf/rate-limiting-rules/parameters/ |
| A counter with `INCR` in Redis is a rate limiter, and counting and the end time must be set in one step | https://redis.io/docs/latest/commands/incr/ |
| With several machines a limit is never fully exact | https://learn.microsoft.com/en-us/azure/api-management/rate-limit-by-key-policy |
| GitHub: 60 requests an hour without login (for the IP address), 5,000 with login. Headers with what is left and when the window starts again. Who goes on while limited may be banned | https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api (this site is blocked here, read in the official source github/docs on GitHub) |
| GitHub's GraphQL API counts points for each query | https://docs.github.com/en/graphql/overview/rate-limits-and-query-limits-for-the-graphql-api (same source) |

Simpler than in real life, on purpose:
- 3 in 9 s is a tiny limit. Step 2 gives a real number. The mill needs 0.9 s for a tin, a real server some thousandths of a second.
- A limiter does not look at one request after another with a wait. Pushpa does, so that no two tins slide at once.
- "Twice the limit" holds for a short time around the change. The token bucket also lets more than its steady number in during some 9 s (a full cup and the new coins). So the number counts only 6 s: 12 in step 5, 6 in step 6.
- The size of the bucket and the speed of the tokens are two separate numbers. Step 6 keeps the speed of step 5 (6 in 9 s) and makes the bucket smaller than that (3).
- "A no costs little" at the gate: it still costs a little, therefore "never comes near the mill" and not "is free".
- In `times` a real limiter often saves refused requests too. Here only the allowed ones.
- Shared counts cost one trip over the network for each request. The words of the recap only say "a little time".

For the checks: in `viewWords` use whole words. Only Mill: Vicky, Usha, Joseph, Pushpa, Bhaskar, Kala, tin, mill, bell, coin, cup, rack, flour, maavu, pulli, slip. Only computer: server, request, app, API, IP, limiter, gateway, token, window, 429, Retry-After, Redis. "bucket" is only in Computer view. The files were checked with this list, both ways and in both languages.
Who is sent home in the picture, and the words say it: steps 2, 3, 4, 6, 7, 9, and `bell` bad, `times` good, `guess` both, `rack` good, `gate` good, `machine` both.

## Problems of the Story checker, round 1

My own script gives the plan's numbers for all scenes, apart from small differences. The facts, including GitHub's from its source repository, are right. All 7 types are common and really different, and leaving out the concurrency limiter is fine. The geometry I read in the Writer's `geo.mjs` and re-ran. The 50 combinations and random games ran on the Writer's `try.mjs` with my own extra tests.

**Teaching and picture**

1. `content.js` step 6, shop and computer, en and ta. Rule: the picture matches its words all the time. "Three coins are gone at once. The other tins must come back later, one for each new coin." / "The others get a 429 and must come back later". In the picture the first three go in at 7.53, 7.96 and 8.66 s, and the 4th goes in on its first try at 9.83 s, with the coin of 9 s. Only two tins are sent home, so "the other tins" and "the others" are false. Change the times or the words.

2. `content.js` steps 5 and 6. Rule: "A picture that shows the idea only a little".
   - Step 5: "The line gets long". There are 4 tins for only about 0.4 s in 20 s, and 3 or more for about 3 s. Step 2 calls a line of 2 "short", and step 1 has 13.
   - Step 6: "The line stays shorter than before". That is 3 against 4, one tin for a moment.
   - A learner sees neither. Bring more tins, make the mill slower for these two steps, or let the words speak about the number "in 5 seconds".

3. `types.js` `guess` bad, shop and computer, en and ta. Rule: facts. "so she guesses that two of them still count. The tin is sent home" / "it guesses that two of them still count. The request gets a 429". With a limit of 3 and two that count, one more is allowed, so the reason teaches a wrong sum. The real reason is that the guess is 2.1, a little more than two, and 2.1 + 1 is more than 3. The words must say this.

4. `types.js` `gate` bad and `machine` good, shop and computer, en and ta. Rule: facts, and two scenes that contradict each other. "Each needs four times as long" (big tin 3.6 s against 0.9 s), then "A small tin is one dot, a big one is three", with "he can count what a tin really costs". By this work a big tin is four dots, not three. Make the big one three times the work and calculate again, or change the limit.

5. `types.js` `times` good, shop. Rule: each sentence can be seen. "and crosses it out when it is 9 seconds old" / "adha adichuduranga". In the plan the strip moves to the left and the mark is gone after 9 s. Nothing is crossed out.

**Plan**

6. `stories/rate-limiting.md`, people and places table and wide layout. Rule: things drawn on top of each other. "20 x 22 each, a big tin 28 x 22 ... first place at x 40, then every 23" (wide "every 26"). Two big tins side by side overlap by 5 units on the phone and 2 on wide, and `gate` bad has such pairs. The Writer's script gives a big tin 8 units more room, but the plan does not say so. Write it into the plan.

7. `stories/rate-limiting.md`, `machine` bad. Rule: right numbers for the Builder. "The line grows to 14 ... they wait up to 7 s in the line". The longest line is 15 (the plan's own second table says 15), and the longest wait in the line is 7.7 s.

8. Live message `catchUp`, both views, en and ta. Rule: a message must be true as long as it is shown. "But now fewer tins go in than it can grind". This is false after a new rule, because the boards are empty or the cups are full. Two examples:
   - Start, 8 at 10 s, whole house at 11 s, coins at 12 s: the message is there from 11 s, and the line grows from 7 to 14 by 18.5 s.
   - Start, 3 at 10 s with the bell: the line grows from 7 to 9 under the message.
   - It also happens with 8, whole house and the bell (7 to 11). So the plan's sentence "no message was false while it was shown" is not right.

9. Live message `goodCalm`, both views, en and ta. Same rule. "All good. Everybody stays under the limit." With limit 3 for each family, switch Vicky from tin after tin to now and then. At 21.5 s, for example, the message appears at once, and Vicky's tins are sent home at 21.66, 22.36 and 23.33 s. In 4,000 random games one of his tins was sent home under `goodCalm`, `houseRoom` or `goodNone` 470 times, so check `houseRoom` ("today it has enough room") too. It happens with 8, whole house, bell, Vicky reads the slip.

**English**

10. `content.js` quiz 2, option 2. Rule: simple and correct English. "Each student has an own limit" is not English. Write "Each student has their own limit".

**Tanglish** (rule 3: natural, no spelling mistakes)

11. `content.js` step 7 computer: "ovvonnum moonu request-a viduthu" should be "vidudhu", as in the other topics.

12. `content.js` step 8 computer "Ellarum sera adhigama vandha", and recap "You may not need it when" "Ellarum sera adhigama vandhaalum". "sera" alone is not "together". Write "Ellarum onna serndhu adhigama vandha".

13. `content.js` quiz 4: "aana serndhu paatha romba adhigam" should be "serthu paatha", as step 7 writes it.

14. `content.js` tryIt computer: "Edhu avangaluku 429 kudukudhu?" App 2 and App 3 are machines, but "avangaluku" is the form for people. Write "Edhu adhungaluku 429 kudukudhu?" or name the apps.

15. `types.js` `guess` good computer: "App 1 maarura-ku munnadi moonu" is broken. Write "window maaruradhuku munnadi moonu".

16. `types.js` `coins` good computer: "Moonukum ulla poi, seekiram badhil varudhu" mixes two forms ("to all three, went in"). Write "Moonum ulla poi, adhuku seekiram badhil varudhu".

17. `types.js` `coins` cost shop: "coin evlo neram-ku oru thadava vizhum" should be "evlo nerathuku oru thadava".

18. `types.js` `machine` good shop: "Moodiya thoraandhu" is a spelling mistake. Write "thorandhu", as in the other topics.

19. `types.js` `machine` when computer: "user evlo kattirukanga nu poruthu limit maarum na" should be "evlo kattirukanga ngura-dha poruthu" or "user kattura kaasa poruthu".

20. `types.js` `bell` when shop: "bell apram konja neram kootam vandhaalum" should be "bell-ku apram" or "bell adicha apram", as the same file writes it elsewhere.

## Problems of the Story checker, round 2

Only two are left. All 20 old problems are fixed in both views and both languages. The step 5 and 6 pictures now show a clear difference: a line of 7 against at most 2, and 12 tins against 6. My own script gives the plan's numbers for the changed scenes, apart from point 2.

1. Live message `watch`, both views, en and ta. Rule: a message must be true as long as it is shown. "Something has changed. Watch the line and the gate for a moment." / "Edho maarirukku. ..." also comes when nothing was changed for a long time.
   - **Example:** Start, then set Vicky to "now and then" at 25 s. The messages are `full`, then `catchUp` at 30.9 s, and at 48.5 s "Something has changed", 23 s after the last change. A learner who only waits looks for a change that is not there.
   - **How often:** in 1,500 random games this happened 318 times more than 10 s after the last change, and 381 more times within 10 s of it. It comes after `catchUp`, and sometimes after `houseSent`.
   - **Fix:** leave out the first sentence. "Watch the line and the gate for a moment." / "Konja neram line-aiyum gate-aiyum paaru." is always true. Do the same with "limiter" in Computer view.

2. `stories/rate-limiting.md`, step 6 in the table of all times. Rule: right numbers for the Builder. "V reads the slips. After a slip he sends one tin for each coin, 0.2 s after it falls." This rule does not give the plan's own numbers.
   - **By this rule:** a tin also leaves at 9.2 s, after the coin of 9 s. It is sent home at 10.39 s, because the tin at 9.21 s already took that coin. That makes 4 slips, not the 3 of the table and the list of moments.
   - **Cause:** the Writer's script has one more condition, which the plan does not say: after a slip Vicky sends a tin only when no other child of his is on the way.
   - **Fix:** add this condition to the row.

## Problems of the Story checker, round 3

Only one is left, the Writer's open question.

1. **Live message `watch` with no limit set**, both views, en and ta. Rules: the picture must match its words all the time, and "a thing in the picture that the story never explains". The sentences are "Watch the line and the gate for a moment." / "Konja neram line-aiyum gate-aiyum paaru." and "Watch the line and the limiter for a moment." / "Konja neram line-aiyum limiter-aiyum paaru."
   - **By the plan:** "Try it yourself" says "Scene: as step 1", and step 1 has "No limit, no gate, no Pushpa". So without a limit there is no gate and no limiter to look at.
   - **When:** the simplest way brings it. Start, then set Vicky to "now and then" at 25 s. `watch` comes at 48.5 s, still without a limit. In 600 random games it was shown for 11 s in all without a limit.
   - **Fix for the words:** without a limit, or always, say only "Watch the line for a moment." / "Konja neram line-a paaru." This is true in both views.
   - **Fix for the plan:** add one sentence to "Try it yourself" about who stands at the gate. Pushpa / "Limiter" and the boards are there only while a limit is set. Also say how a tin with the red slip "Full" turns back when no limit is set and nobody stands there.

Both problems of round 2 are fixed: "Something has changed" is gone, and the new condition of step 6 gives the 3 slips and the live numbers of the plan. The new rules and exact times agree with my script for steps 6 and 9, and for `bell` bad, `times` good and `guess` good. In step 3 my script sends one tin more, at 11.1 s, because it reads the slip rule a little differently. The Writer's list fits his own rule and his live numbers.
