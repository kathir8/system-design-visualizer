State: written
Round: 3

# Service discovery

Folder: `src/topics/service-discovery/`. Words: `content.js` and `types.js`. The Builder adds every `sim:`, `labels` and `moods`. The first view is called **Harbour**, and its heading is "At the harbour".

## The story

Stella sells fish at a harbour, and her helper Anto must run for ice again and again. The ice carts stand at five poles with numbers, and Stella has two of the numbers on a paper.
Then the carts go home and move, Anto runs to empty poles and comes back with nothing, while two full carts stand somewhere else.
So Das hangs up one board. Carts say hello and bye there, ring a bell so that Das notices who is gone, and Anto learns what to do when the board is old or covered.

Why it differs from the nearest topics: in "IP address and DNS" people find **one** shop by its name, and it moves once. Here there are always several who do the same work, any of them is right, and they come and go all day. In "Load balancer" the counters are known and the question is who is free. Here the question is who is there at all. The load balancer is used in step 8 and in `counter`, and does what that topic says.
In "Auto scaling" Rani calls the artists herself, and nobody has to look for them. In "Proxy" three rooms do different work and Selvi's list is changed by hand. "Monolith and microservices" says that nobody there needs an address yet, and this topic starts there. "API gateway" is for people from outside, here one service looks for another.
Only pointed to: Heartbeat (`bell`), Timeouts and retries ("the next try"), Containers and Kubernetes (only as an example), Leader election and Quorum (nothing is said about how several registries agree).
From `stories/IDEAS.md`: sidecar and service mesh are the type `mate`.

## People and things

| At the harbour | In the computer (what the learner sees) | Where | Notes |
|---|---|---|---|
| Stella at her stall, face, "Stella" and below it "& Anto" | the box "Orders" with the same face | first stall | the face is red from the moment Anto is back with nothing until he brings ice again |
| Meena, Zeenat, each with a helper without a name | the boxes "Booking", "Refunds" | second and third stall | only in step 9, `self` (Meena) and `mate` (both) |
| Anto, a helper | an envelope with the colour of its service | beside the stall, then on the ways | with ice in his hand on the way back. The envelope comes back with a tick |
| Five poles with a sign, "Pole 1" to "Pole 5" | five places for a machine, "10.0.0.1" to "10.0.0.5" | bottom row | always all five, also without a cart |
| An ice cart with blocks of ice, the name below | a box for a copy of the service Payments, with a small gear | at the pole | Raja is "Copy 1", Siva "Copy 2", Pandi "Copy 3". Each has its own colour |
| A cart that rolls | a copy that stops fades out, and a new one fades in at the new address | the road below the carts | the same moments. The new copy keeps the number of the old one, because it takes its place |
| The paper, "Stella's paper", "Pole 1, Pole 3" | "Settings", "10.0.0.1, 10.0.0.3" | in the place of the board | steps 1 and 2, and "Try it yourself". In step 3 it fades out in the first second |
| The board, heading "Ice today", with one fixed line for each pole. A line is empty when the pole is not written | the registry, heading "Registry: Payments", lines "10.0.0.1" and so on | top left | from step 3 on |
| Das | not drawn. The registry itself does his work | below the board, left | |
| The bell: small waves around the cart, and at the same moment the bar in its line is full. The bar then runs empty in 6 s | the heartbeat: the same waves around the copy, and the bar | cart and board | from step 6 on, where the table says "bells". Nothing flies through the picture |
| Bubble "Ice at 3!", "Bye!" | "Sign in", "Sign off" | below the cart | 1.2 s |
| "Nobody" in grey at an empty pole | "No answer" | in the place of the cart | for 1 s while somebody stands there and waits |
| Anto's slip | "Saved list", in `slip` "DNS answer" with a bar for the TTL | right of the first stall | step 7, `slip`, "Try it yourself" |
| Rekha and her ice counter | a box "Load balancer", and the envelope that goes on from there | place of the third stall | step 8 and `counter` |
| A helper with a yellow cap, and a tile with five small squares inside each stall, one for each pole, filled when the pole is on the list | the sidecar, a small yellow box. The same tile | beside each stall and small on each cart (12 x 12, upper left corner of the cart) | only `mate`. There the stall does not say "& Anto" |
| Nancy, with her name | "Registrar", a small box that goes along the addresses | the road | only `boss` |
| "Loud horn", a tag in the heading of the board | "Network down" | board, right | only `bell` bad. A ship may stand in the corner, as decoration only |

The corner under Pause and Restart may have some sea and a boat, but nothing that is needed.

## Times, the same in every scene

All scenes are fixed, without chance, and were calculated with a script in steps of 0.01 s.
- A walk that reads the board: to the board 0.6, read 0.8, to the pole 1.6, buy 0.8, back 1.4, hand over 0.4. Together 5.6 s. What he reads is the board at the **end** of the 0.8 s.
- A walk with a paper or a slip: straight to the pole 1.4, then the same. Together 4.0 s.
- Nobody there: 1.0 s, then 0.8 s to the next pole of the list in his hand. When all are tried, he goes back with nothing (1.4 s, nothing to hand over). One empty pole makes a walk 1.8 s longer.
- With an empty board he goes back at once, 0.6 s.
- A cart never rolls away while somebody buys there. The script stops at each such moment, and there is none.
- Which pole: the next number after the one where he last **got** ice, then round to the first. So an old number comes first each time when there are two numbers, and this is why "first, every time" is true.
- Rekha: Anto walks 1.0 to the counter, says it 0.4, she reads 0.8, walks 1.6, buys 0.8, walks back 1.4, hands over 0.4, Anto walks 1.0, hands over 0.4. Together 7.8 s.
- `mate`: the seller says "Ice!" 0.4, then straight to the pole. Together 4.4 s. A change of the board reaches all tiles 0.6 s later.
- A cart needs 4 s to come or to move, 3 s to leave. At the moment it stands, it calls, and its line is written. With "Bye!" the bubble comes first, and after 1.2 s the line is wiped and the cart rolls off in the same moment. Without a word nothing changes on the board.
- Bells: each cart every 2 s, counted from its coming. At the start of a scene they are 0.4 s apart. A line is wiped 6 s after its last ring, so 4 to 6 s after a cart is gone.
- Walks begin at "first, then each". If he is not back yet, he starts 0.4 s after he is back.

## Steps

Walks: "0.6, each 8, last 32.6". "R3" means Raja at Pole 3. The first ice comes from the lowest pole, if nothing else is said.

| Step | The one new idea | What moves at the harbour | In the computer | True all the time |
|---|---|---|---|---|
| 1 | Who needs somebody needs an address | Loop 24 s. Paper 1 and 3, R1, S3. Walks 0.6, each 6, last 18.6 | "Settings" | Every walk brings ice. No cart moves |
| 2 | A fixed list gets old | Loop 32 s. Paper 1 and 3, R1, S3. Walks 0.6, each 8, last 24.6. At 5.2 R leaves. At 5.4 S goes to 5 (there at 9.4). Pandi comes to 2 (8.4 to 12.4). Walk 1 brings ice. Walks 2, 3 and 4 try Pole 3 and Pole 1 and bring nothing | two copies fade out, two new ones come | The paper never changes. From 5.4 on nobody stands at 1 or 3. From 12.4 on two carts stand and nobody comes to them. The face is red from 14.2 on |
| 3 | One list for all, asked by name | Loop 34 s. P2 and S5 stand there. The board is empty, P calls at 1, S at 2.6. Walks 5, each 8, last 21, ice from 2, 5, 2 | the registry fills | From 2.6 on the board is the same as the poles. He never goes to a pole without the board first |
| 4 | Sign in, sign off | Loop 40 s. P2, S5. R comes to 3 (2 to 6). P says bye at 15.5, gone at 16.7. S says bye at 23, off at 24.2, calls at 1 at 28.2. Walks 0.6, each 8, last 32.6, ice from 2, 3, 5, 3, 1 | "Sign in", "Sign off" | The board is always the same as the poles. "Stops for nothing" is always 0 |
| 5 | Who crashes cannot sign off | Loop 36 s. S1, R3. Walks 0.6, each 8, last 24.6. Before the scene the last ice came from 3, so walk 1 goes to 1. At 7 the wheel breaks: R leaves, the cart leans, no bubble. Walks 2, 3 and 4 go to 3 first ("Nobody"), then to 1 | the copy turns grey with a crack, then fades | From 7 on Pole 3 is on the board and empty. Each walk after that is 7.4 s and not 5.6 s. He always gets ice at last, so the face stays normal |
| 6 | Heartbeat and time limit | Loop 42 s, bells. S1, R3, the same start as step 5. R breaks at 7, his last ring was at 6.8, Pole 3 is wiped at 12.8. Walk 2 still reads the old board and goes to 3 for nothing at 11.6. Walk 3 is right. R comes to 4 (21 to 25). Walks 0.6, each 8, last 32.6 | the waves stop, the bar runs empty | After 12.8 no walk is for nothing. Only the bar of a cart that is gone runs empty. All the others never go below 2 thirds |
| 7 | The registry is down or a little old: a saved list | Loop 50 s, bells. S1, R4. Walks 0.6, each 8, last 40.6. The slip is written at each reading. At 7 Das covers the board ("Closed, rain"). Walk 2 (8.6) with the slip: ice, 4.0 s. S goes from 1 to 5 (15 to 19), without a bubble, because nobody is at the board. Walks 3 and 4 go to 1 first, then to 4. At 30 the cover goes away, all carts call at the same moment, the board shows 4 and 5. Walks 5 and 6 are right. The slip gets the new numbers at 34 | grey cover, "Registry down". All sign in at 30 | From 7 to 30 nobody goes to the board. Each walk brings ice |
| 8 | Somebody else looks: server-side | Loop 46 s, bells. R4, S5. Anto 0.6, each 9, last 36.6. P comes to 2 (9 to 13). R says bye at 19.4, gone 20.6. Ice from 4, 5, 2, 5, 2 | the envelope goes to "Load balancer" and on from there | Anto walks only between the stall and the counter. Only Rekha goes to the poles. Each time takes 7.8 s, more than the 5.6 s before |
| 9 | Every day | Loop 48 s, bells. R3. P comes to 2 (2 to 6), S to 5 (9 to 13). S says bye at 31.5, gone 32.7. P says bye at 37, gone 38.2. Stella's walks 0.6, each 8, last 40.6 (ice from 3, 2, 3, 5, 2, 3). Meena's 3.8, each 8, last 27.8 (3, 5, 2, 3). Zeenat's 5.9, each 8, last 37.9 (2, 3, 5, 2, 3) | Orders, Booking, Refunds | No walk is for nothing. The number of carts goes 1, 2, 3, 2, 1 |

Each step uses the one before. The bells stay from step 6 on, except in `boss` and `visit`, where the words say who looks instead.
Step 8 is "another way" and not better or worse, so step 9 goes back to helpers who read the board themselves, and the words say so.
Step 7 does not say that a covered board does no harm. The slip gets old, and that is seen.

**Live numbers.** The same four in every scene: "Ice brought" ("Answers") counts when it is handed over. "Stops for nothing" ("Failed tries") counts each **stop at a pole** where nobody is or nobody can sell, so one walk can have two. "On the board" ("In the registry") counts the lines, in steps 1 and 2 "On the paper" ("In the settings"). "Carts here" ("Copies running") counts the carts that stand at a pole. None of them is ever red, because the red face and "Nobody" show the trouble.
In step 8, `counter` good, `slip` good and `mate` good, "Last walk took" ("Last answer took") stands in the place of "Carts here", "-" until the first one is back. In step 5 it stands in the place of "Ice brought".
In `counter` bad, `mate` bad and `bell` bad nobody stops at an empty pole, but somebody still ends with nothing. There "Got nothing" ("Failed requests") stands in the place of "Stops for nothing".
The table was printed by the script that plays the scenes.

| Scene | Loop | Ice brought ("Answers") | Stops for nothing ("Failed tries") | On the board ("In the registry") | Fourth number |
|---|---|---|---|---|---|
| 1 | 24 | 0, 1 at 4.6, 2 at 10.6, 3 at 16.6, 4 at 22.6 | 0 | On the paper: 2 | Carts here: 2 |
| 2 | 32 | 0, 1 at 4.6 | 0, 1 at 10, 2 at 11.8, 3 at 18, 4 at 19.8, 5 at 26, 6 at 27.8 | On the paper: 2 | Carts here: 2, 1 at 5.2, 0 at 5.4, 1 at 9.4, 2 at 12.4 |
| 3 | 34 | 0, 1 at 10.6, 2 at 18.6, 3 at 26.6 | 0 | 0, 1 at 1, 2 at 2.6 | Carts here: 2 |
| 4 | 40 | 0, 1 at 6.2, 2 at 14.2, 3 at 22.2, 4 at 30.2, 5 at 38.2 | 0 | 2, 3 at 6, 2 at 16.7, 1 at 24.2, 2 at 28.2 | Carts here: 2, 3 at 6, 2 at 16.7, 1 at 24.2, 2 at 28.2 |
| 5 | 36 | Last walk took: "-", 5.6 at 6.2, 7.4 at 16 | 0, 1 at 11.6, 2 at 19.6, 3 at 27.6 | 2 | Carts here: 2, 1 at 7 |
| 6 | 42 | 0, 1 at 6.2, 2 at 16, 3 at 22.2, 4 at 30.2, 5 at 38.2 | 0, 1 at 11.6 | 2, 1 at 12.8, 2 at 25 | Carts here: 2, 1 at 7, 2 at 25 |
| 7 | 50 | 0, 1 at 6.2, 2 at 12.6, 3 at 22.4, 4 at 30.4, 5 at 38.2, 6 at 46.2 | 0, 1 at 18, 2 at 26 | 2, "-" at 7, 2 at 30 | Carts here: 2, 1 at 15, 2 at 19 |
| 8 | 46 | 0, 1 at 8.4, 2 at 17.4, 3 at 26.4, 4 at 35.4, 5 at 44.4 | 0 | 2, 3 at 13, 2 at 20.6 | Last walk took: "-", 7.8 at 8.4 |
| 9 | 48 | 0, 1 at 6.2, 2 at 9.4, 3 at 11.5, 4 at 14.2, 5 at 17.4, 6 at 19.5, 7 at 22.2, 8 at 25.4, 9 at 27.5, 10 at 30.2, 11 at 33.4, 12 at 35.5, 13 at 38.2, 14 at 43.5, 15 at 46.2 | 0 | 1, 2 at 6, 3 at 13, 2 at 32.7, 1 at 38.2 | Carts here: 1, 2 at 6, 3 at 13, 2 at 32.7, 1 at 38.2 |
| `self` good | 34 | 0, 1 at 6.2, 2 at 10.2, 3 at 14.2, 4 at 18.2, 5 at 22.2, 6 at 26.2, 7 at 30.2 | 0 | 3, 2 at 14.7 | Carts here: 3, 2 at 14.7 |
| `self` bad | 34 | 0, 1 at 6.2, 2 at 9.4, 3 at 16.4, 4 at 23, 5 at 26.2, 6 at 31.4 | 0, 1 at 12, 2 at 15.2 | 3, 2 at 14.8 | Carts here: 3, 2 at 9.6 |
| `counter` good | 38 | 0, 1 at 8.4, 2 at 17.4, 3 at 26.4, 4 at 35.4 | 0 | 2, 3 at 12, 2 at 17.2 | Last walk took: "-", 7.8 at 8.4 |
| `counter` bad | 46 | 0, 1 at 8.4, 2 at 35.4, 3 at 44.4 | Got nothing: 0, 1 at 12.6, 2 at 21.6 | 3 | Carts here: 3 |
| `slip` good | 32 | 0, 1 at 6.2, 2 at 10.6, 3 at 15.4, 4 at 20.8, 5 at 27.8 | 0 | 2 | Last walk took: "-", 5.6 at 6.2, 4.0 at 10.6, 5.6 at 27.8 |
| `slip` bad | 40 | 0, 1 at 6.2, 2 at 10.6, 3 at 30.2, 4 at 34.6 | 0, 1 at 14, 2 at 15.8, 3 at 20, 4 at 21.8 | 2, 1 at 8.8, 0 at 9.4, 1 at 12.8, 2 at 13.4 | Carts here: 2, 1 at 8.8, 0 at 9.4, 1 at 12.8, 2 at 13.4 |
| `mate` good | 36 | 0, 1 at 5, 2 at 8.2, 3 at 10.3, 4 at 13, 5 at 16.2, 6 at 18.3, 7 at 21, 8 at 24.2, 9 at 26.3, 10 at 29, 11 at 32.2, 12 at 34.3 | 0 | 3, 2 at 17.2 | Last walk took: "-", 4.4 at 5 |
| `mate` bad | 36 | 0, 1 at 5, 2 at 8.2, 3 at 10.3, 4 at 13, 5 at 18.3, 6 at 21, 7 at 26.3, 8 at 29, 9 at 32.2, 10 at 34.3 | Got nothing: 0, 1 at 11.8, 2 at 19.8 | 3 | Carts here: 3 |
| `tell` good | 34 | 0, 1 at 6.2, 2 at 14.2, 3 at 22.2, 4 at 30.2 | 0 | 1, 2 at 7, 1 at 16.8 | Carts here: 1, 2 at 7, 1 at 16.8 |
| `tell` bad | 34 | 0, 1 at 6.2, 2 at 14.2, 3 at 22.2, 4 at 30.2 | 0 | 2 | Carts here: 2, 3 at 5 |
| `boss` good | 40 | 0, 1 at 6.2, 2 at 14.2, 3 at 22.2, 4 at 30.2, 5 at 38.2 | 0 | 2, 3 at 12.5, 2 at 23.8 | Carts here: 2, 3 at 10.4, 2 at 20.8 |
| `boss` bad | 50 | 0, 1 at 6.2, 2 at 16.4, 3 at 24.8, 4 at 33.2, 5 at 41.6, 6 at 48.2 | 0, 1 at 12, 2 at 20.4, 3 at 28.8, 4 at 37.2 | 2, 1 at 36.3, 2 at 37.5 | Carts here: 2, 1 at 7.5, 2 at 15 |
| `bell` good | 34 | 0, 1 at 6.2, 2 at 14.2, 3 at 22.2, 4 at 30.2 | 0 | 2, 1 at 12.4 | Carts here: 2, 1 at 7 |
| `bell` bad | 42 | 0, 1 at 6.2, 2 at 14.2, 3 at 38.2 | Got nothing: 0, 1 at 18.6, 2 at 26.6 | 3, 2 at 11.2, 1 at 12, 0 at 12.4, 1 at 32, 2 at 32.4, 3 at 33.2 | Carts here: 3 |
| `visit` good | 42 | 0, 1 at 6.2, 2 at 14.2, 3 at 22.2, 4 at 30.2, 5 at 38.2 | 0 | 3, 2 at 9, 3 at 27 | Carts here: 3 |
| `visit` bad | 34 | 0, 1 at 6.2, 2 at 16, 3 at 24, 4 at 32 | 0, 1 at 11.6, 2 at 19.6, 3 at 27.6 | 2 | Carts here: 2 |

## Types

Three questions: who finds (`self`, `counter`, `slip`, `mate`), who writes (`tell`, `boss`), how it notices (`bell`, `visit`). The intro names two real sets: Eureka is `self` + `tell` + `bell`, Kubernetes is `counter` + `boss` + `visit`. It also says that with `boss` a cart that is gone is already noticed, and the question of `visit` is then only who can really work.
`slip` and `mate` are kinds of client-side discovery, because the side that asks picks the copy, and the intro says so. They are own types, because their gain and cost are different.
Left out: a fixed list in the settings (steps 1 and 2 and the recap), and names in environment variables (an old way in Kubernetes that no beginner needs).

| Type and day | The one idea | What moves (in the computer the same with requests) | True all the time |
|---|---|---|---|
| `self` good | Read it yourself, straight there | Loop 34 s, bells, stalls of Stella and Meena. P1, R3, S5. Stella 0.6, each 8, last 24.6. Meena 4.6, each 8, last 20.6, and the last ice of Meena came from 1. R says bye at 13.5, gone 14.7. Stella gets it from 1, 3, 5, 1, Meena from 3, 5, 1 | Both read the board on every walk. After 14.7 nobody goes to 3 |
| `self` bad | Everybody must know what to do | Loop 34 s, bells, P1, R3, S5. Stella 0.6, each 8.4, last 25.8. Meena 3.8, each 8.4, last 20.6. R breaks at 9.6, wiped at 14.8. Anto finds nobody at 12, runs on, ice at 16.4. Meena's helper finds nobody at 15.2, goes back, home at 17.6 with nothing | Meena's helper never goes to a second pole. Her face is red from 17.6 to 26.2, Stella's never |
| `counter` good | One place that never changes | Loop 38 s, bells. P2, R4. Anto 0.6, each 9, last 27.6. S comes to 5 (8 to 12). P says bye at 16, gone 17.2. Ice from 2, 4, 5, 4 | Anto never leaves the way between stall and counter |
| `counter` bad | If the counter is empty, all of it stands | Loop 46 s, bells. P2, R4, S5. Anto 0.6, each 9, last 36.6. Rekha is away from 9.2 to 27, the counter says "Away" ("Down"). Anto comes at 10.6 and 19.6, waits 1 s, is home with nothing at 12.6 and 21.6 | All three carts stand there all the time, with ice. The face is red from 12.6 to 35.4 |
| `slip` good | Ask once, use it for a while | Loop 32 s, bells. P1, R3. Walks 0.6, each 5.4, but never less than 0.4 after he is back: 0.6, 6.6, 11.4, 16.8, 22.2, and none after that. The slip is good for 16 s, from 2.0 to 18, and from 23.6. Walks 1 and 5 go to the board, 2, 3 and 4 do not. The fourth one starts at 16.8, before the end. From 18 to 23.6 the bar is empty and the slip is grey | On each slip both numbers are right |
| `slip` bad | Old answers | Loop 40 s, bells. P1, R3, slip 20 s, from 2.0 to 22. P says bye at 7.6, off at 8.8, at 2 from 12.8. R says bye at 8.2, off at 9.4, at 5 from 13.4. Walks 0.6, each 6, last 30.6. Walk 2 still gets ice at 3 (8.0 to 8.8). Walks 3 and 4 find nobody at both poles. Walk 5 (24.6) reads the board: ice from 5, then 2 | From 13.4 on the board is right. Between 14 and 22 the slip is wrong. The face is red from 18.2 to 30.2 |
| `mate` good | The helper is given to you, and one word reaches all | Loop 36 s, bells, three stalls. P1, R3, S5. Stella 0.6 to 24.6, Meena 3.8 to 27.8, Zeenat 5.9 to 29.9, each 8. Each of them gets ice from 1, 3, 5, 1. R says bye at 16, gone 17.2. All three tiles lose the third square at 17.8 | Nobody walks to the board. The three tiles are always the same as each other |
| `mate` bad | One helper more for each, and it is your only way | The same carts and walks, but no cart leaves. Meena's helper sleeps from 9 to 25: he is grey, and the second line of her stall says "Asleep" ("Down") in the place of the tile. She calls at 11.8 and at 19.8. Nobody goes, so each call fails at once, she does not wait, and "Got nothing" goes up. Her call at 27.8 works again, ice at 32.2 | She gets nothing from 11.8 to 32.2, red face. The other two go on. All carts have ice |
| `tell` good | They say it themselves | Loop 34 s, bells. R4. P comes to 1 (3 to 7). R says bye at 15.6, gone 16.8. Walks 0.6, each 8, last 24.6, ice from 4, 1, 1, 1 | The board is always the same as the poles |
| `tell` bad | Who does not know the rule is not found | Loop 34 s, bells. P1, R4. S comes to 3 (1 to 5), no bubble, no waves. Walks 0.6, each 8, last 24.6, ice from 1, 4, 1, 4 | Pole 3 is never on the board, and nobody goes there |
| `boss` good | Somebody else keeps it right | Loop 40 s, **no bells, no bubbles, no bars**. Nancy walks from Pole 1 to Pole 5 in 5 s and back in 5 s, without a stop. When she passes a pole, its line is made right. P1, R4. S comes to 3 (6.4 to 10.4), written at 12.5. R leaves at 20.8, wiped at 23.8. Walks 0.6, each 8, last 32.6 | The board changes only in the moment when Nancy passes that pole |
| `boss` bad | She must be there | Loop 50 s. P1, R4, last ice from 4. At 5 she is at Pole 5 and goes out to the right. R leaves at 7.5. S comes to 3 (11 to 15). At 35 she comes back in from the right, wipes 4 at 36.3, writes 3 at 37.5. Walks 0.6, each 8.4, last 42.6: 1, then four times 4 first and then 1, at the end 3 | From 5 to 35 the board does not change. Nobody goes to 3 before 37.5 |
| `bell` good | Silence is a message | Loop 34 s, bells. P2, R4, last ice from 2. R breaks at 7, wiped at 12.4. Walks 0.6, each 8, last 24.6, ice from 4, 2, 2, 2 | Das never leaves his place. Every walk finds ice at the first pole |
| `bell` bad | Silence does not always mean gone | Loop 42 s, bells. P2, R4, S5. Horn from 7 to 31.5. The waves go on at the carts, the bars do not fill. Wiped at 11.2 (2), 12 (5), 12.4 (4). With the first ring after the horn each is back: 32, 32.4, 33.2. Walks 0.6, each 8, last 32.6. Walk 2 still finds ice, walks 3 and 4 see an empty board | All three carts stand there with ice. From 12.4 to 32 the board is empty. Red face from 18.6 to 38.2 |
| `visit` good | Ask what matters | Loop 42 s, **no bells, no bars**. P1, R3, S5, last ice from 3. From 0.3 on Das asks the next cart every 2 s, so each one every 6 s. Bubble below the cart for 1.4 s: "Ice? Yes" or "Ice? No" ("OK? Yes", "OK? No"). 0.7 s after a "No" the line is wiped, 0.7 s after a "Yes" it is written again. R has no ice from 7 to 21 ("No ice", "Error" on the cart), says no at 8.3 and 14.3 and 20.3, yes at 26.3. Walks 0.6, each 8, last 32.6: 5, 1, 5, 1, and at the end 3, so Raja (Copy 1) really gets a customer again | R stands at 3 all the time. Nobody comes to him while he has no ice |
| `visit` bad | A weak question | Loop 34 s. P1, R3, last ice from 3. "There? Yes" ("Up? Yes") all the time. From 6.5 on the cart has "Lid stuck" ("Error"). Walks 0.6, each 8, last 24.6: 1, then each time 3 first (1 s for nothing), then 1 | Pole 3 is always on the board. From 6.5 on nobody gets ice there |

## Try it yourself

At the start: one stall, the paper with 1 and 3, R1, S3. The next walk begins 1 s after the last one. It runs without an end. The parts of this page are the types `self`, `tell` and `bell`. "The board is covered" is step 7.

| The learner can | What breaks | How to fix it |
|---|---|---|
| Two buttons: "Paper", "Board" ("Settings", "Registry") | with the paper, a cart that moves is not found | "Board" |
| Tap a cart: it leaves without a word ("crashes"). It is gone in 3 s | the number is still on the paper, or on the board | the bells, or a new cart at this pole |
| Tap an empty pole: a cart comes in 4 s, stands and calls | | |
| Switch "Bells" ("Heartbeats"), only with "Board" and an open board | off: an old number stays for ever | on |
| Switch "Cover the board" ("Stop the registry"), only with "Board" | the slip gets old when carts change | open it again: all carts call at once, and the board is right |

- There are five carts: Raja, Siva, Pandi, Mano, Selva ("Copy 1" to "Copy 5"). The one that waits longest comes next.
- Only one cart moves at a time. While one rolls, all poles, buttons and switches rest (they look lighter). The text of "Try it yourself" says this all the time, and each message that asks for something says "When no cart rolls" first.
- If the learner taps a cart where Anto is just buying, it rolls away when he has his ice (after 0.8 s at most). From the tap on everything rests. If a bubble stands at a tapped cart, it goes away at once.
- "Paper" and "Board" start Anto again at home, with a normal face. The carts stay. With "Board" all carts that stand there are on the board at once, and the slip has the same numbers. The cover is off.
- When the bells are turned on, the bar of a number without a cart starts at two thirds, so it is wiped after 4 s. All other bars start full.
- When the board is covered while Anto reads, he goes on with his slip.
- **A cart arrives while Anto waits at that pole ("Nobody"):** the word goes away, and he buys from the moment the cart stands (0.8 s), and walks home with ice. He never leaves a standing cart with nothing. If a cart is already rolling to this pole when he comes, "Stops for nothing" goes up only if he leaves before it stands. In all other cases it goes up when he comes, as in the story.
- **The board is covered and the slip has no number:** Anto stays at home with a red face and does not walk. Each second he looks at the slip again. When the board is open again, he goes to it at his next look. If the board is covered while he reads and the slip is empty, he walks home with nothing (0.6 s) and then does the same. Message 1 or 6 is there all this time.
- The four numbers are the same as in the story. "On the board" is "On the paper" or, while the board is covered, "On the slip".

Live messages. The list in use is the paper, or the board, or the slip while the board is covered. A number is old when no cart stands there. The first line that fits is shown.

| Nr | When | Colour and message, word for word (Harbour. Computer view the same with address, copy, registry, saved list, heartbeats, Orders) |
|---|---|---|
| 1 | no cart stands at any pole | Red: "No ice cart stands at a pole, so no list can help. When no cart rolls, tap an empty pole. Then wait until a cart stands there." |
| 2 | board, old number, bells off | Red: "A number on the board is old. That cart left, and nobody told Das. When no cart rolls, turn on the bells." |
| 3 | board, old number, bells on | Red: "A cart left without a word. Das does not hear its bell, so he will wipe its number soon." |
| 4 | paper, both numbers old | Red: "Nobody stands at the two poles on the paper. The ice is somewhere else. When no cart rolls, choose Board." |
| 5 | paper, one number old | Red: "One pole on the paper is empty, but Anto still runs there, because the paper does not change. When no cart rolls, choose Board." |
| 6 | covered, all numbers of the slip old (or no number on it) | Red: "There is ice, but at no pole on the slip. When no cart rolls, open the board again." |
| 7 | covered, some numbers old | Red: "The slip is old. At least one of its poles is empty now. When no cart rolls, open the board again." |
| 8 | after any red one: the list is right, but no walk that began after that is finished | Red: "The list is right again. Now Anto needs one good walk." |
| 9 | paper right, another cart stands or comes | Green: "It works. But there is a cart that the paper does not know." |
| 10 | paper right | Green: "Both carts stand where the paper says, so it works." |
| 11 | covered, slip right, another cart stands or comes | Green: "The slip still works. But there is a cart that it does not know." |
| 12 | covered, slip right | Green: "The board is covered, but the slip still works." |
| 13 | board right, bells on | Green: "All good. If a cart leaves without a word, Das will notice." |
| 14 | board right, bells off | Green: "The board is right. But what if a cart leaves without a word? When no cart rolls, tap one." |

Each message has only this one wording, and it never changes while it stands. "When no cart rolls" is true at each moment, also when nothing rolls, so no message asks for something that is not possible then.
"Still runs there" in 5 does not say that he goes there first, because that depends on where he got his last ice.

All settings were calculated for 160 s each (32 sets of poles, paper or board, bells, cover before or after the change): ice is missing for ever only under 1, 4 and 6. Under 5 and 7 half of the poles that he reaches are empty, or a part of them. Under 9 to 14 there is never an empty walk.
A script played 10,000 random games of 110 s with up to 14 changes at any moment, and looked at each 0.02 s: no green message stands beside a red face, "Nobody", empty hands, or a walk to an empty pole. He never buys from a cart that rolls, never leaves a standing cart with nothing, and never walks with an empty slip. When the learner does nothing, each message, with its one wording, stays at least 4 s.

## Sizes

Phone box 380 x 460, wide box 860 x 480. The corner from x 282 to 380, y 0 to 121 stays empty on the phone (on the wide one from x 762). All words have size 14, weight 600, and their widths were measured in Chrome with the fonts of the site.
Checked with a script, both boxes and both views, each 0.02 s of all 25 scenes and in the random games: nothing overlaps, nothing is outside or in the corner.

| Thing | Phone (x, y) | Wide (x, y) |
|---|---|---|
| Board or paper | 8 to 270, 8 to 114. Heading y 12 to 28 at x 16, longest "Registry: Payments" 117. Five lines of 16 from y 31, words at x 16 (at most 45), bar x 150 to 262. Tag in the heading, right end x 262, longest "Network down" 91. On the cover: "Closed, rain" 71, "Registry down" 89 | 20 to 440, 8 to 114, bar x 250 to 430 |
| Das 22 x 30, name right of him (23) | 14 to 36, y 122. Name from x 40, y 129 to 145 | 24 to 50, y 122 |
| Stalls, face 20 wide at the left, words from x + 28 (at most 50) | x 8 to 92, 130 to 214, 252 to 336, y 156 to 204 | x 20 to 150, 300 to 430, 580 to 710, y 160 to 214 |
| Tile of `mate` in the second line of the stall | five squares of 8, 11 apart | the same |
| Counter, longest "Load balancer" 85, second line "Rekha" 37, "Away" | x 244 to 338, y 156 to 204 | x 580 to 710 |
| Slip, heading at most "DNS answer" 74, one line at most "10.0.0.1, .2, .3, .4, .5" 115 | x 130 to 372, y 156 to 204. Bar x 262 to 364 | x 300 to 700, y 160 to 214 |
| Home of the helpers, right of the stall, 22 x 30 (26 x 34) | middle x 107, 229, 351, y 160 | 170, 450, 730, y 168 |
| Before the board | x 107, 229, and the third one at 255, y 122 | 170, 450, 484, y 122 |
| Ways along: first, second, third helper | y 208, 239, 270 | y 216, 251, 286 |
| Before a pole | y 270. The first helper 23 left of the middle, the second in the middle, the third 23 right | y 286, 32 left and right |
| Poles, middle of sign, cart, name and bubble | x 45, 118, 190, 263, 336 | x 92, 256, 420, 584, 748 |
| Sign, at most 45 | y 303 to 319 | y 322 to 340 |
| Cart | 66 wide, y 321 to 355. Word on it at most "Lid stuck" 55 | 100 wide, y 342 to 380 |
| "Nobody" 48, "No answer" 65 | in the place of the cart. Not drawn while a cart rolls in or out at this pole | the same |
| Name of the cart, at most 42 | y 357 to 373 | y 382 to 398 |
| Bubble, words at most "There? Yes" 63, and 12 | y 376 to 398, at most 75 wide. Several can stand at the same time, at different poles, so draw a list of them: two in step 7 (30 to 31.2) and in `slip` bad (8.2 to 8.8 and 13.4 to 14.0), and up to five in "Try it yourself" when the cover goes away. Each is narrower than its pole place (75 against 73 only for "There? Yes", and there only one stands at a time) | y 401 to 423 |
| Road, top of a rolling cart. Its name rolls below it | y 404 | y 424 |
| Nancy 22 x 28 and her name, at most "Registrar" 56, on the side with more room | y 374 to 399 | y 398 to 423 |
| Anto at the counter | x 229, y 160 | x 555, y 168 |

Ways:
- To the board: straight up beside the stall. The third helper goes up to y 122, then left, so he stays below the corner.
- To a pole: down beside the stall to his own way (208, 239 or 270), along it, and down in front of the pole. Back the same way. From pole to pole: up to his own way, along, down.
- Rekha starts right of the counter (x 351, 730), goes down to the lowest way and along it. Anto uses only the first way.
- Carts for Pole 1 and 2 come and go over the left edge, all others over the right edge. The name of a rolling cart is drawn only while the whole cart is inside, so it is never cut.

## Ideas for the code (the Builder decides)

- Backend ("Mainly used here"): a small registry with `POST /services/payments` (address, sign in and heartbeat are the same call), `DELETE` (sign off), `GET` (the list, without the ones that were silent too long). A service that calls it on a timer and signs off on `SIGTERM`. A caller that asks for the list, keeps it, and tries the next address. C#: minimal API with `ConcurrentDictionary` and a `BackgroundService`. All of it without packages.
- Frontend ("Small part"): a page in the browser does not look for copies. It calls one address, and shows a message when that fails. Say this honestly.
- DevOps ("Important part"): Kubernetes (a Deployment with a `readinessProbe` and a Service with a name) and Consul (a service definition with a check) or Docker Compose (services reach each other by name). "Which type?" fits: `counter` a normal Service, `slip` a headless Service with `clusterIP: None`, `bell` a TTL check in Consul, `visit` an HTTP check.

## Facts

Read on the official page itself. istio.io and docs.spring.io are blocked here, so the same pages were read in the official repositories of Istio and Spring on GitHub.

| Fact | Page |
|---|---|
| Service discovery keeps a catalog of all services and their copies, asked by name and not by address. New copies register with address and port, unhealthy ones are removed. Two patterns: client-side (the caller asks the catalog, picks a copy and calls it itself) and server-side (something in between does this). | https://developer.hashicorp.com/consul/docs/use-case/service-discovery |
| TTL check: if no update comes in the set time, the check is critical. Other checks ask over HTTP, TCP, gRPC or a script, at an interval. | https://developer.hashicorp.com/consul/docs/register/health-check/vm |
| `deregister_critical_service_after` removes a service that is critical for that long. | https://developer.hashicorp.com/consul/docs/reference/service/health-check |
| Consul gives DNS answers with a TTL of 0 at first. A longer one means fewer questions and older answers. | https://developer.hashicorp.com/consul/docs/discover/dns/scale |
| Several Consul servers in one datacenter, for example 5 over 3 zones, so that some may fail. | https://developer.hashicorp.com/consul/docs/manage/scale |
| Eureka: a copy registers, renews every 30 s, and is removed after 90 s without a renewal. It cancels when it is shut down normally. The client keeps the list and goes on when all Eureka servers are down. A round-robin choice is built into the client. "Retry on failures and keep the timeouts low", because the list can have copies that are gone. | https://github.com/Netflix/eureka/wiki/Understanding-eureka-client-server-communication and https://github.com/Netflix/eureka/wiki/Eureka-at-a-glance |
| Self-preservation: if more than 15% go silent together, Eureka stops removing. It is on by default. | https://github.com/Netflix/eureka/wiki/Server-Self-Preservation-Mode |
| The Eureka server keeps the registry in memory, and the copies fill it again with their heartbeats. | https://docs.spring.io/spring-cloud-netflix/reference/spring-cloud-netflix.html (source: spring-cloud/spring-cloud-netflix) |
| etcd: a lease ends when no keepAlive comes in its TTL, and its keys are deleted. | https://etcd.io/docs/v3.5/learning/api/ |
| Kubernetes creates and removes Pods all the time. A Service gives them one name and one address. | https://kubernetes.io/docs/concepts/services-networking/service/ |
| A Pod is never moved to another node. A new one takes its place. This is why the words say "replaced". | https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/ |
| The control plane keeps the EndpointSlices, the list of the addresses. A Pod does not sign in by itself. | https://kubernetes.io/docs/concepts/services-networking/endpoint-slices/ |
| If a readiness probe fails, the address is taken out of the EndpointSlices of all Services of this Pod. It runs for the whole life of the container. | https://kubernetes.io/docs/concepts/workloads/pods/probes/ |
| DNS of a normal Service gives the one cluster IP. A headless Service gives the IPs of all its Pods. | https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/ |
| Many DNS programs did not respect the TTL and kept answers too long. Some apps ask only once and keep it for ever. | https://kubernetes.io/docs/reference/networking/virtual-ips/ |
| AWS Cloud Map: names for services, `RegisterInstance`, asked by API or DNS, only healthy ones are given. | https://docs.aws.amazon.com/cloud-map/latest/dg/what-is-cloud-map.html |
| Sidecar: a second process beside each copy of the app, so it works with any language. Not good for a small app, because of the cost for each copy. A mesh uses it for routing, retries, mutual TLS and telemetry. | https://learn.microsoft.com/en-us/azure/architecture/patterns/sidecar |
| Istio: data plane (Envoy proxies as sidecars, all traffic goes through them) and control plane (tells the proxies what to do). Discovery and load balancing are in the proxy. | https://istio.io/latest/docs/ops/deployment/architecture/ (source: istio/istio.io) |
| Sidecar mode has two proxies on the way, at the one who asks and at the one who answers. Ambient mode works without sidecars and is ready for production since Istio 1.22. | https://istio.io/latest/docs/overview/dataplane-modes/ (source: istio/istio.io) |

Simpler than in real life, on purpose:
- One heartbeat every 2 s and a limit of 6 s. The words of step 6 say "in our picture" and give the real 90 s of Eureka.
- In step 7 all carts call in the same moment. In real life each copy comes back with its next heartbeat.
- In Kubernetes the "load balancer" of a Service is a rule on each machine (kube-proxy) and not one box in the middle. The words only say that the Service has one address and passes requests on.
- Real callers often keep a short memory of an address that failed. Anto believes the board each time, and the words say so.
- In `visit` one "No" is enough. Real checks often wait for more than one.
- A request in a real system needs some thousandths of a second. Here one sees it walk.

For the checks: in `viewWords` use whole words. Only Harbour: Stella, Anto, Das, Raja, Siva, Pandi, Rekha, Nancy, Meena, ice, cart, vandi, pole, board, slip, bell, mani, harbour, paper, fish, meen. Only computer: server, service, registry, address, request, copy, Orders, Payments, Booking, Refunds, DNS, TTL, sidecar, proxy, heartbeat, network, code, program. The words in `content.js` and `types.js` were checked with this list, both ways and in both languages.
Who gets nothing in the picture, and the words say it: step 2, and the bad days of `self`, `counter`, `slip`, `mate` and `bell`.

## Problems of the Story checker, round 1

1. **Plan, step 9 (rule: the picture must match its words all the time).** "Every helper comes back with ice" / "No walk is for nothing". Stella's fifth walk (32.6) reads the board at 34.0 and sees 2 and 3. Her last ice was from 5, so Anto goes to Pole 2. He arrives at 35.6 and buys until 36.4, but Pandi says "Bye!" at 34.5 and rolls away at 35.7. So the cart leaves 0.1 s after Anto starts to buy.

2. **Plan, step 9 (rule: the live numbers must be right).** "15" for "Ice brought". The walks are Stella 6 (0.6 to 40.6), Meena 5 and Zeenat 5. That is 16.

3. **Plan, `mate` good (rule: the picture must match its words).** "Walks for nothing 0" and "Raja says bye at 14.6, gone 15.8". The plan says "The first ice comes from the lowest pole, if nothing else is said", so Zeenat gets 1 first and then 3. Her second walk (13.9) reaches Pole 3 at 15.7 and buys until 16.5, but Raja rolls away at 15.8. The last ice of Zeenat, or the times, must change.

4. **Plan, `mate` bad (rules: the live numbers must be right; give the Builder the numbers).**
   - The Computer text says "All requests of Booking must go through it, so they fail", but "Failed tries" stays at 0 for the whole scene. `counter` bad and `bell` bad change to "Failed requests" for this reason, this scene does not.
   - "The same carts and times" does not fit "She gets nothing from 11.8 to 29.7" and "10". With the same times her walk at 27.8 comes back at 32.2. For 29.7 she must start at 25.3. The plan never says this, nor what happens to her calls at 11.8 and 19.8 (wait or fail).

5. **Plan, live numbers in Shop view (rule: the picture must match its words).** "Walks for nothing counts each arrival where nobody is". In step 2 the number says 6, but Anto made only 3 walks for nothing. In `slip` bad it says 4, while the text beside it says "So twice he runs to two empty poles". In step 5 it goes to 3, although every walk brings ice. The number counts empty poles, not walks. "Failed tries" in Computer view is right.

6. **Plan, `slip` good (rule: give the Builder the right numbers).** "Walks 0.6, each 5.4, last 27.6 (no walk after 22.2)" contradicts itself. With a walk at 27.6 there are 6 ices, but the table says 5. The last walk must be 22.2, and 27.6 is not a walk.

7. **`types.js`, `visit` good, Computer (rule: the picture must match its words).** "When its database is back, it answers yes and gets requests again." In the scene the ice comes from 1, 5, 1, 5, 1. The "Yes" comes at 26.3 and the line is back at 27.0, but the last walk (32.6) goes to 1. Copy 1 never gets one request in the whole loop. The Tanglish says the same ("marubadi request vaangudhu").

8. **"Try it yourself", messages 1, 2, 4, 5, 6, 7 and 14 (listed mistake: a message that asks the learner to do something the page does not allow at that moment).** "Tap an empty pole, and a cart comes", "Turn on the bells", "Let him read the board", "Open the board again", "Tap one".
   - After each tap of a cart all poles, buttons and switches rest for 3 s, and after each tap of an empty pole for 4 s. The red message with its order appears exactly at the start of these 3 s.
   - Message 1 still says "Tap an empty pole" for the 4 s in which the tapped cart already rolls in. Message 14 says "Tap one" while a cart rolls in and nothing can be tapped.
   - All of this happens in the random games. The note "say what can be done after that, and never 'now'" does not solve it, because the sentences are orders.
   - No word on the page tells the learner why a tap does nothing. The only sign is that things "look lighter".

9. **"Try it yourself", message 5 (listed mistake: a message that is gone before it can be read).** "Before that write only 'still runs there'". The words change at the moment Anto has his ice from the other pole. If a cart is tapped just before that, the first wording stands for as little as 0.02 s, and often under 2 s. So "each message stays at least 4 s" is not true for the wording. The rule "as soon as he got ice once at the other pole" is also unclear: it is only true if his **last** ice came from the other pole. If he once had ice there but the last ice came from the pole that is now empty, he tries the good pole first, and "tries it first" is false.

10. **`types.js`, `typesIntro` (rule: say which types are used together and what the difference is).** "Three questions, and one answer from each" / "You choose one answer from each group, and they work together."
    - `boss` contradicts it: Nancy also notices the empty pole herself ("She passes the empty pole, and it is wiped"), with no bell and no question from Das. So with `boss` the third question is already answered.
    - `slip` and `mate` stand beside `self` as if they were something else, but in both the caller's side picks the copy, so they are kinds of client-side discovery. Only the plan says this for `mate`, and no word on the page says it.
    - No real set is named, although the examples have the parts: Eureka is `self` + `tell` + `bell`, and Kubernetes is `counter` + `boss` + `visit`. The learner only sees Kubernetes as the example of four different types.

11. **`types.js`, `slip` good, Computer (rule: facts).** "Orders asks for a name and gets the addresses". This is the wrong way round. Orders knows the name and asks for the addresses, as step 3, the recap ("You ask with a name") and the IP address and DNS topic ("Your phone sends the name") say. The Tanglish has the same mistake: "Orders oru per kekudhu".

12. **`types.js`, `mate`, "In real life", Shop (rule: real-life examples should be things people in India know).** "A big wedding hall that gives every family its own guide." Wedding halls do not do this, so it is an invented example and nobody can recognise it.

13. **`types.js`, `bell`, "In real life", Computer (rule: very basic words, say what the word means).** "In etcd an address can have a lease that ends if nobody renews it." "Lease" and "renews" are never explained, and a ten-year-old does not know them. The Tanglish also uses "lease" and "renew" without an explanation.

14. **Tanglish (rule: sound like a friend, and the lesson "who cannot do something takes -aala").**
    - `mate` bad, Shop: "Meena vera yaaraiyum anuppa mudiyadhu" needs "Meena-aala", or "anuppa koodadhu", because the English says "may not".
    - `counter`, "Choose it when", Shop: "ellarukum board padika solli tharadhu mudiyadhu na" is wrong. It is "solli thara mudiyadhu", as `boss` has it.
    - Quiz question 2: "mani satham nindhuchu" is a spelling mistake for "ninnuduchu" (stopped).

15. **Plan, Sizes and People table (rule: give the Builder the right facts).** "Only one stands at a time, except in step 7 at 30". In `slip` bad two bubbles stand together twice: "Bye!" of Pandi (7.6 to 8.8) with "Bye!" of Raja (8.2 to 9.4), and "Ice at 2!" (from 12.8) with "Ice at 5!" (from 13.4). When the learner opens the cover in "Try it yourself", up to five stand together. They do not overlap, but a Builder who draws only one bubble will lose some.

**Not fully checked:** microservices.io is blocked here, so its pattern pages were not read. I opened the Istio page on GitHub (1.22 is right), the Spring page on GitHub, and parts of the Kubernetes DNS and Consul DNS pages. The Eureka wiki pages gave me no text. The other facts I checked only from my own knowledge, and found nothing wrong in them.

I calculated the moving helpers of step 9, `self` and `mate` in 0.01 s steps, on phone and wide, and they never overlap. For the rest of the sizes I only compared the numbers in the table. I did not measure text widths or calculate the rolling carts.

## Problems of the Story checker, round 2

1. **`types.js`, `typesIntro`, English and Tanglish (rule under "Types": "Say in simple words why more than one type exists").** The new text names the two sets, but the sentence that gave the reason is gone: "Which one is right depends on how many ask, how often things change, and how much you want to look after yourself." The intro now says that there are different answers and which ones go together, but not why there is more than one answer. Every other topic whose intro I read gives the reason, for example Load balancer: "No single way is best every day."

2. **Plan, "Try it yourself" (rule: the picture must match its words all the time).** "Nobody there: 1.0 s" / "'Nobody' … in the place of the cart. Not drawn while a cart rolls in or out at this pole". The plan does not say what happens when the cart arrives while Anto is waiting there.
   - Example: the learner taps an empty pole that is on the list, and Anto reaches it less than 1 s before the cart stands.
   - By the rules of the plan, "Nobody" is then drawn on a cart that stands there, and he runs on, or goes home with nothing, from a cart full of ice.
   - In my 8,000 random games this happened in roughly one game out of six. The plan must say what he does then, for example that he buys at once.
   - The plan also does not say what Anto does when the board is covered and his slip has no number on it (message 6 names this case). It only says what he does with an empty board.

**Everything else on the list of 15 is fixed**, in both languages and both views.

**What I calculated for this round:**
- **Live numbers:** all 25 scenes with my own script. All "Ice brought", "Stops for nothing", "Got nothing", "On the board" and "Carts here" numbers and all loops are right. Each "Last walk took" fits the walks. Nobody buys from a cart that rolls away.
- **Live messages:** 8,000 random games of 110 s in steps of 0.02 s. No green message stands beside a red face, "Nobody", empty hands or a walk to an empty pole. When the learner does nothing, each message stays at least 4 s.
- **Words:** measured in Chrome at size 14, weight 600, with the fonts of the site. All fit the widths in the plan. "10.0.0.4" is 45.5 where the plan says 45, which does no harm.
- **Carts and people:** in the 15 scenes where a cart rolls, no rolling cart or its name touches a standing cart, a name, a bubble or Nancy, and nothing leaves the bottom of the box, on phone and wide. The helpers of step 9, `self` and `mate` with the new times never overlap.

**Not checked:** microservices.io is still blocked, as in round 1.
