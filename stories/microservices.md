State: written
Round: 3

# Monolith and microservices

Folder: `src/topics/microservices/`. Words: `content.js` and `types.js`. The Builder adds every `sim:`, `labels` and `moods`. The first view stays **Shop**, with the heading "In the shop".

## The story

Gopal (tea), Bhanu (dosa) and Rafi (juice) share one big cart on the street, with one plug, one fuse and one book, and for a small start that is just right.
Then a new juicer for Rafi stops the whole cart, one spark makes all of it dark, and a crowd that wants only dosa makes them rent a whole second cart.
So each gets a small cart, and later an own book, and they learn the price of it: a set of dosa and tea now needs somebody who walks over the road, and two books that can say different things.

Why it differs from the nearest topics: "Bigger machine or more machines" copies the **same** tank, here step 4 shows what a copy costs when only one **part** is busy. "Frontend and backend" cuts between what you see and what is behind, here the part behind is cut by its work. "REST, GraphQL and gRPC" is about how to ask, "Message queue" about work that waits. Here only one direct call is shown (step 7), and it is slow and can fail.
"API gateway" has rooms that are already apart. Its window is not needed here. Prakash with the sign in `fig` has only the job "knows the way", for the time of the move, and the words say proxy. "Outbox and CDC" and "Idempotency" say how a message gets out of the database and what a second try does. Here nothing is tried again.
Only pointed to: Timeouts and retries, Circuit breaker (step 7), Saga, Logs, metrics and tracing (step 8), Strong and eventual consistency (`own`). "Service discovery" is the next topic, and nobody here needs to find an address.

## People and things

| In the shop | In the computer (what the learner sees) | Where | Notes |
|---|---|---|---|
| Gopal, tea | the part "Tickets", a gear that turns while it works | always the first place from the left | the order is always tea, dosa, juice |
| Bhanu, dosa | the part "Seats" | second place. More dosa carts stand right of it | |
| Rafi, juice | the part "Reviews" | last place | |
| The big cart: one roof, one lamp, one panel below | one box "App": one light, one panel | row of carts | the roof has three words, one above each part |
| A small cart: own roof, lamp, panel | one box for each service | same row, with a gap of 6 between them | from step 5 on |
| Lamp on the roof, with the plug. Dark cart: lamp off, all grey | a green light. Stopped: light off, all grey | in the roof, left end of the cart | a big cart has only one. This is the picture of steps 3 and 5 |
| The panel under the counter, with a few words when something happens | the same | the lower part of the cart | the words are in the lists below |
| "One book", columns "Item" and "Price" | "One database", columns "What" and "Seat" | top, left | steps 1 to 6, `one`, `modular`, `shared`, and the old cart in `fig` and `once`. Four newest lines. Each one served writes one line: "Tea 10", "Dosa 40", "Juice 30" ("Ticket E5", "Seat B2", "Review C4") |
| Own book: the last two lines | own database: the last two rows | in the panel of each small cart | from the second part of step 6 on. With five carts only two short dark lines, no words |
| Prakash with a slip, later with a cup | an envelope, going there and back. In `fig` a box "Proxy" | the way behind the carts. In `fig` at the entrance | in steps 1 to 6 he is not there. Step 7 says who he is: a helper whom they need because the carts stand apart. In Computer view there is no name on the way |
| A customer | a phone | one line below each part, coming from the bottom | red face (red edge) after 5 s of waiting |
| A set: dosa and tea | a booking: seat and ticket | ordered at the dosa place | only in steps 7 and 8, `one` good, `modular` good, "Try it yourself" |
| Jothi, with her name | the same name beside her phone | front of the dosa line | step 8 only |

Names stand beside the three friends in all scenes with three or four places. With five or six places there are no names, and the words name nobody but Bhanu, who is on the first cart (step 4).
Two more carts bring their own people, without names.

**Words on the panel** (Shop / Computer): "New juicer" / "New version", "Checking tea", "Checking dosa", "Checking juice" / "Testing tickets", "Testing seats", "Testing reviews", on a small cart only "Checking" / "Testing", "Plug in" / "Starting", "No power" / "Stopped", "Juicer is out" / "Reviews off", "Tea stove leaks" / "Tickets failed", "New columns" (both), "Item?" / "Seat?", "New book" / "New database", "Book busy" (`shared` bad, both: "Busy" is enough in Computer view), "Not ready" (both), "Moved" (both, `fig`). When nothing happens: big cart "One plug, one fuse" / "One program", small carts their book.

## Times, the same in every scene

All scenes are fixed, without chance, and every moment was calculated with a script.
- Tea 1.2 s, dosa 1.6 s, juice 1.2 s. After that the next one steps up in 0.4 s. A customer who comes walks up from the bottom in the last 1.2 s before the time that is given here, and goes away in 1.3 s, right of the line and down.
- One who is served first moves to the right for 0.2 s. The others move up only after 0.16 s, so nobody walks over anybody.
- When the power goes, the work stops where it is, and goes on from there.
- A set on a big cart: 2.0 s (dosa 1.6, the tea is made in the same time, 0.4 to hand over). A set with small carts: 4.4 s (Prakash walks 1.4, tea 1.2, back 1.4, hand over 0.4). Gopal makes the tea for a set on his second flame, so it does not hold up his own line.
- If the tea cart has no power, Prakash waits there for 3 s, and then goes back without tea.
- A change on the big cart: closed for 7 s (2.0 new thing, 1.5 for each of the three checks, 0.5 plug). On a small cart 3.5 s (2.0 and 1.5 for the only check). Each check that is good gives a tick on the roof.
- Lists of customers are written as "from, each, last". T, D, J are the lines for tea, dosa and juice.
- When a loop begins again, everything is empty. In step 4 two people already stand in the line for dosa.

**Live numbers.** "Served" ("Answered") goes up by one at each moment when somebody gets it. "Waiting" are all in the lines but the first one of each line. The first one counts only while this part is dark, closed or stopped. Calculated for each 0.01 s. Red from 5 on. The third number changes with the scene:

| Scene | Served at the end | Waiting, at most | Third number, and what it shows |
|---|---|---|---|
| 1 | 14 | 0 | "Carts to look after" ("Programs to run"): 1 |
| 2 | 15 | 9, from 11.8 to 12 | "Parts open": 3, red 0 from 5 to 12, 3 |
| 3 | 15 | 9, from 11.8 to 12 | "Parts open": 3, red 0 from 5 to 12, 2 until 16, 3 |
| 4 | 28 | 4, from 7.4 on again and again until 12.8 | "Parts you pay for": 3, from 11 on 6 |
| 5 | 43 | 3 | "Parts you pay for": 3, from 30 on 4. Second one here: "Parts open" 3, 2 from 5 to 8.5 and from 15 to 20, 3, and 4 from 30 on. "Waiting" stays too |
| 6 | 34 | 5, from 12.6 to 13 | "Parts open": 3, 2 from 5 to 7, red 1 from 7 to 13, 3, 2 from 22 to 24, 3 |
| 7 | 9 | 0 | "One set takes" ("One booking takes"): "-", 2.0 s from 3 on, "-" at 9, 4.4 s from 15.4 on, red "No tea" ("No ticket") from 29.7 on |
| 8 | 0, then 1 at 16.2 | not shown | "Books read" ("Databases read"): 0, 1 at 3.5, 2 at 6.4. "Books agree" ("Databases agree"): red "No", "Yes" from 14.4 on |
| 9 | 9, then from 0 again up to 48 | 2 | "Carts to look after": 1, then 5 |
| `one` good | 8 | 0 | "One set takes": 2.0 s from 3 on |
| `one` bad | 16 | 11, from 15 to 16 | "Parts open": 3, red 0 from 5 to 16, 3 |
| `modular` good | 11 | 2, from 9.3 to 10 | "One set takes": 2.0 s from 3 on |
| `modular` bad | 15 | 9, from 11.8 to 12 | as step 3 |
| `small` good | 29 | 2, for 0.1 s at 8.4, 17.4 and 26.4 | "Parts open": 3, and 2 while the juice cart is closed |
| `small` bad | 4 | 2 | "One plate takes": 7.6 s at 8.6, red 14.0 s at 23, 7.6 s at 31 |
| `shared` good | 14 | 0 | "Books to ask" ("Databases to ask"): 1 |
| `shared` bad | 17 | 9, from 12.6 to 13 | "Parts that can write": 3, red 1 from 6 to 13, 3 |
| `own` good | 18 | 1 | "Kinds of books" ("Kinds of databases"): 1, from 10.5 on 2 |
| `own` bad | 16, all of them before 16.8 | 0 | "Books to ask": 3 |
| `fig` good | 30 | 0 | "Parts moved": 0, 1 at 10, 2 at 24 |
| `fig` bad | 21 | 8 at the entrance, from 17.6 to 18 | "Parts moved": 1. Here "Waiting" also counts the people at the entrance who stand still |
| `once` good | 17 | 0 | "Parts moved": 0, 3 from 16 on |
| `once` bad | 18 | 9, from 26.4 to 28 | "Parts open": 3, 0 from 9 on (night, not red), red 0 from 17 to 28, 3 |

## Steps

| Step | The one new idea | What moves in the shop | In the computer | True all the time |
|---|---|---|---|---|
| 1 | All in one: monolith, a good start | Loop 20 s. T 0.6, 3.6, 15. D 1.6, 3.6, 16. J 2.8, 3.6, 13.6 | one box, one light, one database | Nobody ever waits behind another one. One lamp, one book |
| 2 | One change releases all of it | Loop 22 s. T 0.6, 2.8, 11.8. D 1.4, 2.8, 12.6. J 2.2, 2.8, 13.4. At 5 the lamp goes off. "New juicer" until 7, "Checking tea" 8.5, "Checking dosa" 10, "Checking juice" 11.5, "Plug in" 12, lamp on. The last one is served at 18.8 | the light goes off, the three tests, the light goes on, "App v2" for 3 s | From 5 to 12 nobody gets anything, at none of the three. Each of the three lines grows to 3 or 4. Nobody leaves |
| 3 | One fault stops all of it | Loop 25 s, the same customers. At 5 a spark at the juicer, everything dark, "No power". At 12 Bhanu puts in the fuse: tea and dosa are open, juice has "Juicer is out" until 16. Last one 22 | "Stopped", then the start without reviews | From 5 to 12 all three are dark. The spark and the small red "!" are only at the juice. No ticks and no checks here, so it does not look like step 2 |
| 4 | Only one part is busy, and the copy is all of it | Loop 31 s, six places. The right half is free at first. D two at 0, then 1.2, 1.25, 24.95. T at 3, 11, 19. J at 6, 14, 22. The line for dosa grows to five. The second cart rolls in from the right from 9.5 to 11. From 11 on, who wants dosa goes to the shorter line | the second copy of the app. A phone goes to the shorter line | The second tea and the second juice never have a customer. Both carts write in the one book |
| 5 | Each part alone: microservices | Loop 43 s, four places, the third is free until 30. T 0.6, 3.2, 35.8. J 2.2, 3.2, 37.4. D 1.4, 3.2, 17.4, then 20.6, 1.25, 35.6. Juice closed 5 to 8.5 ("New juicer", "Checking"), dark with a spark 15 to 20. The second dosa cart comes from above from 28.5 to 30, at x 193 to 278, so not through the free corner. Last one 38.6 | only the box of the reviews is grey, only the seats get a second box | Tea and dosa are never dark. The one book is still there, narrower than before |
| 6 | An own book for each: database per service | Loop 38 s, three small carts. T 0.6, 3, 33.6. D 1.6, 3, 31.6. J 2.2, 3, 32.2. Part 1: 5 to 7 Rafi draws, and the heads of the columns change from "Item, Price" to "Kind, Size, Price". From 7 to 13 "Item?" at tea and dosa, and Rafi sells. At 13 they know it. Part 2: from 16 to 17 the one book fades, and each panel gets its own book. 22 to 24 Rafi draws in his own | "What, Seat" becomes "What, Row, No.". The other two show "Seat?" | From 7 to 13 only juice is sold. From 17 on there is no book at the top, and tea and dosa never stop again |
| 7 | A call over the road is slower, and it can fail | Loop 33 s. "Before" (0 to 9): the big cart, sets at 1 and 5, ready at 3 and 7. From 9 to 10 the picture changes. "Now" (10 to 33): small carts, sets at 11 and 17, ready at 15.4 and 21.4. The tea cart is dark from 22.5 on. Set at 23.5: Prakash is there at 24.9, waits until 27.9, "No tea", is back at 29.3, and the customer goes at 29.7 with a dosa only. Juice at 3, 13, 19, 25. Nobody stands in the line for tea | "Before", "Now". A line inside the box, then an envelope behind the boxes. "No ticket" | In "Before" nobody walks behind the cart. In "Now" no set is ever ready before Prakash is back |
| 8 | Nobody sees all of it: books that do not agree | Loop 21 s, evening, only Jothi is there. Books here have names: Bhanu "Mani: dosa", "Jothi: set", Gopal only "Nila: tea". At 1 she asks "Where is my tea?". Prakash reads Bhanu's book from 2 to 3.5 (the line lights up, bubble "Jothi: set"), walks, reads Gopal's from 4.9 to 6.4, bubble "No Jothi here" until 8.4, is back at 9.8. Bubble "Tea for Jothi" until 11.8. He walks again, tea from 13.2 to 14.4, and at 14.4 the line "Jothi: tea" is there. Back at 15.8, she has it at 16.2 and goes | Seats: "Arul: B2", "Jothi: E5". Tickets: only "Arul: ticket", later also "Jothi: ticket". So everybody with a ticket has a seat, and from 14.4 on everybody with a seat has a ticket. Bubble "Where is my ticket?" | Before 14.4 there is no Jothi in the book of Gopal. The tea cart has power all the time here |
| 9 | When which one | Loop 45 s. "Quiet street" (0 to 15): the big cart, T 0.6, 4, 8.6. D 1.8, 4, 9.8. J 3, 4, 11. "Festival" (15 to 45): five small carts, tea, three times dosa, juice. From 15 on: D 0.4, 0.7, 21.4. T 0.8, 2.4, 20. J 1.6, 2.6, 19.8. The juice cart is dark from 23 to 28 | "Small app", "Big app" | In part 1 nobody waits. In part 2 tea and dosa never stop, and no line for them has more than one behind the one in front |

Each step uses the one before. The one book stays until step 6, and after that every small cart has its own, except in `shared`, where the words say "still".
Step 5 says that the others go on. Step 7 says when they cannot: when they need the one that is down.

## Types

Three questions, and the intro says so: how many pieces (`one`, `modular`, `small`), with many pieces who keeps the data (`shared`, `own`), how to get there (`fig`, `once`). With `one` and `modular` there is usually one database, so the choice ends there. Only with `small` one of each other group is used together with it. The list of the owner (modular monolith, database per service, strangler fig) is in it.
Left out on purpose: serverless functions (type `zero` of "Auto scaling"), service-oriented architecture (an older way with a common bus, and no beginner meets it), how services talk (own topics). The distributed monolith is no type that anybody chooses, so it is the bad day of `small`.

| Type and day | The one idea | What moves (in the computer the same with requests) | True all the time |
|---|---|---|---|
| `one` good | From hand to hand, one line in one book | Loop 20 s, big cart. Sets at 1, 4.6, 8.2, 11.8, 15.4, each ready after 2 s. Juice at 2.5, 7.5, 12.5. A cup slides from Gopal to Bhanu inside the cart | Nobody walks behind the cart. Each set is one line |
| `one` bad | Whoever is ready must wait for the others | Loop 28 s. T 0.6, 3.2, 16.6. D 1.4, 3.2, 14.2. J 2.2, 3.2, 15. Closed from 5 to 16: new juicer and new stove until 7, "Checking tea" until 8.5, a cross, "Tea stove leaks" until 11, "Checking tea" until 12.5, dosa 14, juice 15.5, plug 16. A tick stands at Rafi from 7 on ("Ready") | Nobody gets anything from 5 to 16. The cross is only at the tea |
| `modular` good | Order inside, still one cart | Loop 24 s. Two walls in the cart, with a small window between tea and dosa. The book has three pages side by side, one for each. Sets at 1, then each 3.6, last 19. J 2.5, 3.4, 16.1. From 6 to 10 "New columns" at Rafi, and only his page changes | The two other pages never change. Tea and dosa never stop. The cup goes through the window |
| `modular` bad | The walls do not stop a fault | As step 3, with the walls | All three are dark from 5 to 12 |
| `small` good | Released alone, as often as you like | Loop 33 s. T 0.6, 3, 27.6. D 1.6, 3, 28.6. J 2.4, 3, 26.4. Juice closed from 5, 14 and 23 on, 3.5 s each ("New juicer", "Cooler", "New lamp", or "New version" three times) | Tea and dosa never stop |
| `small` bad | Cut in the wrong place: distributed monolith | Loop 42 s, small carts. Only full plates, at the dosa line, at 1, 4, 8, 13. Prakash goes from dosa to tea (1.4), tea 1.2, to juice (2.0), juice 1.2, back (1.4), hand over 0.4: 7.6 s for one plate. Only in Shop view a thin rope joins the three carts, because only those words speak of it. In Computer view there is no rope, and one sees it by the envelope that goes to all three. Plate 1 is ready at 8.6. Juice is dark from 12 to 20. Plate 2: he is at the juice at 13.6, waits with a "?" (not only 3 s as in step 7, because nobody wants a plate without juice, and the words say so), goes on at 20, ready at 23. Plate 3 at 31, plate 4 at 39 | From 8.6 to 23 no plate is ready, and tea and dosa have power all the time |
| `shared` good | One look answers everything | Loop 24 s, small carts, one book. T 0.6, 3.6, 6.6, then 13.6, 16.6. D 1.4, 4.4, 7.4, then 14.4, 17.4. J 2.2, 5.2, 8.2, then 15.2. So it is quiet in the middle: nobody is served between 9.4 and 14.8. Prakash stands behind the dosa cart from the start. From 8.5 to 10 Bhanu has a bubble "How much so far?" ("How many so far?"), right of him. From 10 to 11.3 the one book lights up while he reads, and in the same place comes "240 in all" ("9 in all") until 14 | 240 is right (3 teas, 3 dosas, 3 juices) all the time while it stands there, and it is the same as the lines in the book and as "Served" |
| `shared` bad | One who needs long holds up the others | Loop 24 s. T 0.6, 3, 15.6. D 1.6, 3, 16.6. J 2.4, 3, 14.4. From 6 to 13 the whole book lights up in the colour of Rafi, with a lock, and he counts. "Book busy" at the other two, their lamps stay on | From 6 to 13 nobody is served, also not at the juice, because he counts |
| `own` good | Each takes the kind that fits | Loop 24 s, T 0.6, 3, 15.6. D 1.4, 3, 16.4. J 2.2, 3, 17.2. From 8 to 10.5 Gopal changes his book ("New book") for a board with marks. Then his panel has rows of small marks and no lines | Dosa and juice never stop, and their books stay as they are |
| `own` bad | A question about everything is a long way | Loop 23 s, T 0.6, 3, 15.6. D 1.4, 3, 13.4. J 2.2, 3, 14.2. The bubble of Bhanu as in `shared` good. Prakash at the dosa cart reads from 10 to 11 (3 dosas, 120), at the tea cart from 12.4 to 13.4 (4 teas, 40), at the juice cart from 15.4 to 16.4 (5 juices, 150), is back at 17.4 and says "310 in all" ("12 in all") until 20.5. A small red "410 by now" ("16 by now") stands in the tag place at the top from 17.4 to 20.5 | They sell while he walks: four things are sold after he read that book, and before he is back. The last one is served at 16.8, so the real sum is 410 and 16 (6 teas, 5 dosas, 5 juices) from then until the end, the same as "Served" |
| `fig` good | Part by part, and nobody notices | Loop 43 s, five places: big cart on the first three, two free. Everybody comes in from the right edge along the bottom to Prakash, passes him (0.5 s each), and goes along the upper way to the line. At the entrance at T 0.6, 3.4, 31.2. D 1.7, 3.4, 32.3. J 2.8, 3.4, 33.4. The way from him to the line is the same movement for everybody, so nobody catches up with another one: up in 0.4 s, then to the side, 0.5 s to the first column (tea to the left, all others to the dosa column on the right) and 0.5 s more for each column after it, then up to the line in 0.5 s. That is 1.4 s for tea and dosa on the big cart, 1.9 s for the old juice part, 2.4 s for the new juice cart (fourth place), 2.9 s for the new tea cart (fifth place). The juice cart comes from 6 to 8, the sign changes at 9 to "Juice: new cart", the old juice part has "Moved" from 10 on. The tea cart comes from 20 to 22, the sign changes at 23.5 to "Juice, tea: new carts", the old tea part has "Moved" from 24 on | "All: old app", "Reviews: new", "Reviews, tickets: new" | Everybody is served, nobody waits. After the sign changed, nobody goes to the old part. The part with "Moved" keeps its place, so one could go back |
| `fig` bad | The one who shows the way must not be missing | Loop 33 s, four places: big cart, its juice part has "Moved", and the juice cart. The same customers, the last ones at the entrance at 21, 22.1 and 23.2. Prakash is there until 9 and from 18 on. In between there is "Gone to eat" ("Proxy down") in the place of the sign. At 18 there are eight people at the entrance, then one passes each 0.5 s, and at 24 the entrance is empty again. The same movement as in `fig` good (juice 2.4 s, because the cart is on the fourth place). When one passes, the others at the entrance move up after 0.2 s, in 0.25 s | From 12 to 19.5 nobody is at any cart, and both carts have light. Nobody leaves |
| `once` good | One night, and it is done | Loop 34 s. T 0.6, 3.4. D 1.4, 4.2. J 2.2, 5. "Night" from 9 to 17, the picture gets darker, the words stay clear. From 10 to 12 the big cart goes out to the left, from 12 to 16 the three small ones come in from the right, tea first. Morning at 17. T 18.4, 2.8, 26.8. D 19.2, 2.8, 27.6. J 20, 2.8, 25.6 | the same boxes | No customer from 7.5 to 17. Never an old and a new cart together |
| `once` bad | All of it at once, also the trouble | Loop 38 s. As above, but all three small carts have "Not ready" and no light from 16 to 28. T 18.4, 3.2, 28. D 19.2, 3.2, 28.8. J 20, 3.2, 29.6. Last one 35.6 | "Not ready", because the database cannot be reached | From 17 to 28 nobody gets anything, and there is no old cart in the picture. Nobody leaves |

## Try it yourself

At the start: one big cart, no crowd, no sets, no second cart. T 0.6 and each 4 s. J 2.6 and each 4 s. D 1.4 and each 6 s, with a crowd each 1.4 s. It runs without an end.
Big cart: six places, the right half is free without a second cart. Small carts: four places, the third is free without a second dosa cart. Each small cart has its own book.
A line has at most six people. Who comes to a full line goes home. He is not drawn, only the number "Went home" ("Gave up") goes up. It is red as long as a red message stands there, and plain with a green one.

| The learner can | What breaks | How to fix it |
|---|---|---|
| Two buttons: "One big cart", "Three small carts" ("One program", "Three services") | | |
| Switch "Crowd for dosa" ("Crowd for seats") | one dosa part is too slow, the line gets full | one more cart |
| Switch "Sets" ("Seat and ticket together"): everybody at the dosa line wants a set | small carts and a crowd: too slow, also with two dosa carts | no sets, or big carts |
| Switch "One more cart" ("One more copy"): a whole second cart, or only a dosa cart | without a crowd it has nothing to do | |
| Button "New juicer" ("New reviews") | big: every big cart is closed for 7 s. Small: only the juice cart, 3.5 s. The button rests while it runs and while something is dark | wait |
| Tap a part: its fuse burns out. Tap again: repaired. Only one can be dark, so a tap on another one repairs the first. A tap rests while a new juicer is put in, so there is never more than one trouble with the power | big: this whole cart is dark. Small: only this one | tap again |

Changing the two buttons, "Sets" or "One more cart" starts again with empty lines and all carts open, the crowd stays as it is. The crowd, the new juicer and a tap work at once. When the crowd is turned off, the next one for dosa comes after a full 6 s.
New customers go to the shortest line of an open part of their kind. If none is open, they wait at the dark one. Two dosa carts have each their own helper, the second one walks on a second way above the first.
Numbers: "Served", "Waiting", "Went home", "Parts you pay for" (3 or 6, 3 or 4), and with sets "One set takes" (2.0 s or 4.4 s).

All 56 combinations were calculated for 100 s: two ways, crowd, sets, second cart, and what is dark (big: nothing or one of the carts, small: nothing or one of the carts). People go home exactly in the ones with a red message, and at a dark part that is alone. Work for one dosa part, 1 is the limit:

| | big, one | big, two | small, one | small, two |
|---|---|---|---|---|
| no crowd | 0.33 | 0.17 | 0.33 | 0.17 |
| no crowd, sets | 0.40 | 0.20 | 0.80 | 0.40 |
| crowd | 1.43 | 0.71 | 1.43 | 0.71 |
| crowd, sets | 1.71 | 0.86 | 3.43 | 1.71 |

Live messages. Four general rules decide everything:
1. **Green only when all is well.** While anything is dark or closed, while one dosa part has more work than it can do, or while a line from before is left, the message is red. So a red face never stands beside a green message.
2. **A message ends at once when its own sentence is not true any more.** The message is chosen again at each moment from what is dark, what is closed and the table of the work above. The only ones that stay longer have a sentence that is true also after that (2, 3 and 16).
3. **No trouble hides another one.** Where a dark or closed cart and a dosa line that is too slow come together, there is an own message that says both. And the sentence of 16 stands **behind** a red message too, when an open line that this message does not speak of is left from before.
4. **After each trouble comes 16**, before anything green. A trouble ends for a kind (tea, dosa, juice) when its part is open again, when its line is not too slow any more, or when the crowd is turned off. Each open line in which somebody waits at the moment of a change counts as a line from before too. 16 ends when, for all these kinds, everybody who came before is gone, each line has at most one person who did not have to wait, and without a crowd nobody is at the second cart. It stays at least 4 s after the last change.

A face is red when somebody stands in the line for 5 s and nobody works for him at that moment.
Work means the table above, for the dosa parts that are open. "Too slow" is more than 1 with a crowd.

| Nr | When | Message |
|---|---|---|
| 1 | big, new juicer, the 7 s while all is closed | Red: only the juicer is new, but everything is closed until all parts are checked |
| 2 | small, new juicer, for 7 s, dosa not too slow | Red: for the new juicer, only the juice cart closes. Tea and dosa stay open |
| 3 | small, new juicer, for 7 s, dosa too slow | Red: for the new juicer, only the juice cart closes. But the line for dosa is too slow for this crowd |
| 4 | big, dark, one cart | Red: one fuse burnt out, and all three parts are dark. Tap it again, or try three small carts |
| 5 | big, dark, two carts, no crowd | Red: one big cart is dark. But the other one does the work of all three parts |
| 6 | big, dark, two carts, crowd | Red: one big cart is left, and that is too little for this crowd. Tap the dark one again |
| 7 | small, tea dark, sets, no crowd | Red: Prakash waits at the dark tea cart, and comes back without tea. So each set takes longer, and it is not complete. Tap the tea cart again |
| 8 | small, tea dark, sets, crowd | Red: Prakash comes back without tea, and with sets the dosa line is too slow for this crowd anyway. Tap the tea cart again, and turn off the sets |
| 9 | small, dosa dark, only one dosa cart | Red: nobody gets a dosa. But tea and juice stay open |
| 10 | small, one of two dosa carts dark, no crowd | Red: one dosa cart is dark. But the other one does the work alone |
| 11 | small, one of two dosa carts dark, crowd | Red: one dosa cart is dark, and the other one is too slow for this crowd. Tap the dark one again |
| 12 | small, juice dark, or tea dark without sets, dosa not too slow | Red: only this cart is dark. The others stay open |
| 13 | small, juice dark, or tea dark without sets, dosa too slow | Red: only this cart is dark. But the line for dosa is too slow for this crowd |
| 14 | small, crowd, sets | Red: each set needs a walk over the road, and that is too slow for this crowd. Turn off the sets, or take big carts |
| 15 | crowd, one cart (also big with sets) | Red: too many want dosa. Add one more cart |
| 16 | rule 4. Alone, or behind 2, 3 and 5 to 15 (rule 3) | Red: if a line is left from before at an open cart, it goes away bit by bit. Behind another red message it says "another line" instead of "a line" |
| 17 | big, crowd, two carts | Green: it works. But the second tea and the second juice have almost nothing to do |
| 18 | small, crowd, two dosa carts, no sets | Green: it works, with only one more dosa cart |
| 19 | small, no crowd, sets | Green: it works, but a set takes 4.4 s here, and 2.0 s on the big cart |
| 20 | no crowd, two carts | Green: the second one has nothing to do now |
| 21 | big, no crowd, sets | Green: the tea goes from hand to hand, so a set is quick |
| 22 | big, no crowd | Green: few people, one cart, one book. This is enough |
| 23 | small, no crowd | Green: it works. But there are three carts to look after, for only a few people |

The first one from 1 to 15 that fits is shown, then 16, then the first one from 17 to 23. 2 and 3 end at once when something is tapped. If the crowd turns 2 into 3 or back near the end, the new one stays at least 4 s.
Kinds that a red message speaks of itself: 1 and 4 all, 2 and 12 none but the closed cart, 3, 6, 8, 9, 11, 13, 14 and 15 dosa, 7 dosa and tea. For all others the sentence of 16 comes behind it when it is needed.

Proved with a script that played 8,000 random games with every setting (buttons, switches, taps and new juicers at any moment, up to 12 in a game, often only parts of a second apart), and looked at the picture each 0.02 s: every message is true for its whole time, no green one stands beside a red face, a red "Waiting", something dark or closed, or somebody who goes home, and each red face has its reason in the words. When nothing new happens, 1 stays 7 s and all others at least 4 s. 16 always ends by itself, after at most about 125 s.

No message asks for something that is not possible at that moment: a dark cart can always be tapped, and the switches are always there.
The parts of this page are the types `one`, `small` and `own`.

## Sizes

Phone box 380 x 460, wide box 860 x 480. The corner from x 282 to 380, y 0 to 121 stays empty on the phone (on the wide one from x 762). All words have size 14, weight 600. Their widths were measured in Chrome with the fonts of the site.
Checked with a script for both boxes and both views, and for each person on each way at each 0.02 s (also the entrance and the ways of `fig`), in all scenes and in 72 scenes of "Try it yourself" (with repairs and with new juicers): nothing overlaps, nothing is outside or in the corner.

| Thing | Phone (x, y) | Wide (x, y) |
|---|---|---|
| Row of the places | x 8 to 372, divided by 3, 4, 5 or 6: 121, 91, 73 or 61 each | x 20 to 840: 273, 205, 164 or 137 |
| Cart, 6 less than its places | y 164 to 252 | y 172 to 270 |
| Roof with the words, at most "Reviews" 49, with a version "Reviews v2" 68 (three or four places) | y 164 to 184 | y 172 to 194 |
| Friend, 22 x 30 (28 x 32), at the left in the part, name right of him, at most "Bhanu" 39 | y 186 to 216 | y 197 to 229 |
| Panel, two rows of 16 | y 218 to 250. Room for words 113 with three carts, 83 with four, 65 with five. Longest: "New columns" 82 (three carts only), "New version" 76, "No power" 60 | y 232 to 266 |
| On a big cart the panel goes over all three parts, longest "One plug, one fuse" 115 | in the middle of the cart | the same |
| Lamp with plug, 10 wide | on the top edge of the roof, at the left end, y 158 to 168 | y 166 to 176 |
| Book: heading, columns, four rows of 17 | 8 to 276, 8 to 120. Heading y 14, columns y 32, rows from y 50. Columns x 16, 96, 176. In step 5 and in `fig` it ends at x 180, with two columns at x 16 and 96 | 20 to 440, 8 to 126. In step 5 it ends at x 320 |
| Tag at the right end of the heading: "Quiet street" 74, "Festival" 46, "Before" 40, "Now" 28. Without a book it stands at the left, x 12 | from x 196, y 14 to 30 | from x 350, y 14 to 30 |
| Way behind the carts, for Prakash 22 x 30 | y 126 to 156 | y 134 to 166 |
| He stands at tea, dosa, juice (three places) | x 62, 179, 297 | x 143, 416, 689 |
| His name (48), left of him | from x 9, 126, 244, y 133 | 5 left of him, y 141 |
| His bubble, right of him, at most "Ticket, please" 82 or "No Jothi here" 81, and 12. At the juice only a "?" | from x 90 and 207, y 129 to 153 | from x 177 and 450, y 137 to 161 |
| Second way in "Try it yourself" (no book, no name there) | y 92 to 122, x 40 to 250 | y 98 to 130 |
| First in the line | three places: x 42, 163, 284. Four: 27, 118, 209, 300. Five: 17, 90, 163, 236, 309. Six: 11, 72, 133, 193, 254, 315. y 258 to 288 | x 121, 394, 667. Four: 87, 292, 497, 702. Five: 66 and 164 more each. Six: 52 and 137 more each. y 276 to 308 |
| Line below, one under the other | each 33 further down, six end at y 453 | each 34, six end at y 478 |
| Way out | 29 right of the line, straight down | 38 right of the line |
| Jothi, name right of her (29), bubble below her, "Where is my ticket?" 119 and 12 | x 163, name x 191, bubble x 163 to 294, y 293 to 317 | x 394, name x 428, bubble x 394 to 525, y 312 to 336 |
| `fig`: Prakash, name below him ("Prakash" 48, "Proxy" 34) | 8 to 30, 386 to 416. Name y 418 to 434 | 24 to 52, 402 to 434. Name y 436 to 452 |
| `fig`: sign, at most "Reviews, tickets: new" 129 and 12 | 94 to 235, 389 to 415 | 170 to 311, 404 to 432 |
| `fig`: way in, from the right edge to x 64 (130), in 1.6 s. The line there has 26 (32) for each | y 424 to 454 | y 440 to 472 |
| `fig`: way on, up at x 64 (130), then left or right, then up in the column | y 352 to 382 | y 366 to 398 |
| `fig`: lines have at most two people, who go out fade before their feet are at y 346 (348) | | |

Paths:
- The second big cart in step 4 comes over the right edge at the height of the carts. The people are below it.
- The second dosa cart in step 5 and in "Try it yourself" comes straight down from the top, right of the book, left of the corner. In "Try it yourself" the second helper comes only when it stands.
- `fig`: the new juice cart goes over the fifth place while that is still free. Both stay above the ways of the people.
- `once`: at night there is nobody in the picture, and one cart moves at a time.
- In step 7 the change from "Before" to "Now" is a short fade. The book goes, and the ways and the carts come.
- A cup, a slip or an envelope is in the hand of Prakash and does not fly over anything.

## Ideas for the code (the Builder decides)

- Backend ("Mainly used here"): `POST /bookings` in a seats service that asks the tickets service with `fetch` and `AbortSignal.timeout`, and gives the seat free again or answers "pending" when no ticket comes. "Which type?": `one` (a function call in the same program), `modular` (the same with a module that shows only one function), `small` (two programs with `node:http`). C#: minimal API with `HttpClient`.
- Frontend ("Small part"): the page asks for a booking, shows it, and shows the page also when the reviews do not answer.
- DevOps ("Important part"): Docker Compose (one service, or three services and three databases) and Kubernetes (one Deployment for each service, `replicas: 3` only for the seats). `fig` fits to NGINX with two `location` blocks.

## Facts

Read on the official page itself, except where it says otherwise.

| Fact | Page |
|---|---|
| Microservices are small, independent, and made by one small team each. Each has its own code, is released alone, and keeps its own data. Good: only this service is released again, one that is down does not stop the whole app "as long as" the others are made for that, each is scaled alone, a change of tables touches one service only. Hard: more moving parts, more talk over the network and more waiting, data that agrees only after some time, logs from many services, versions, skills of the team. Things that change together belong together. | https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices |
| A monolith is one unit, runs in its own process, and to scale it the whole app is copied. "Changes to a single component require complete retesting of the entire application, and a complete redeployment." Many have good enough results with it. Sometimes the cost of services is higher than the use, early in an app it is often not clear where to cut, and copying the whole app is often simple and good enough. Inside, a monolith can be made of clear parts. | https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures |
| Two services should not share a data store. If the tables change, all services that use them must change with it. They may share one database **server**, the problem is the same tables. If two services talk all the time, join them. | https://learn.microsoft.com/en-us/azure/architecture/microservices/design/data-considerations |
| One database for all: SQL over all tables and transactions over all data are easy. With services both are hard. | https://learn.microsoft.com/en-us/dotnet/architecture/microservices/architect-microservice-container-applications/data-sovereignty-per-microservice |
| Database per service: the data store that fits, no change for the others, and no single database that stops all. Hard: transactions and questions over many services, many databases to look after. | https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-data-persistence/database-per-service.html |
| Shared database: one to run, transactions, less to change. But changes must be agreed, and a long transaction can lock a table and stop the others. | https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-data-persistence/shared-database.html |
| Strangler fig: a proxy in front sends each request to the old or to the new part, more and more to the new. Users notice nothing. The proxy must not become a single point of failure. Not needed for a small system that is easy to replace. | https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig |
| The name comes from a fig that grows around a tree until it stands alone. Transform, coexist, eliminate. A plan to go back is needed for each part. | https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-decomposing-monoliths/strangler-fig.html |
| Spring Modulith (Java) helps to build and check modules inside one app. Packwerk (Ruby) keeps the borders between packages. | https://github.com/spring-projects/spring-modulith and https://github.com/Shopify/packwerk (README) |
| Compose starts several services from one file. A Deployment keeps the wanted number of copies running. | https://docs.docker.com/compose/ and https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ |

Blocked here, so not read: martinfowler.com, microservices.io, shopify.engineering. No sentence for the learner depends only on them. The words "distributed monolith", "modular monolith" and "big bang" are common names, and what they mean is supported by the pages above.

Simpler than in real life, on purpose:
- A real release often needs no break, because more copies are changed one after the other. Step 2 says "in our picture there is only one copy". The topic "Safe releases" comes later. With two big carts in "Try it yourself", both close for the new juicer.
- A mistake in the code is in each copy, so it can stop both copies. In "Try it yourself" only the tapped cart gets dark.
- A call in a program needs almost no time, and a call over a network often some thousandths of a second. In the picture it is 2.0 and 4.4 s.
- The columns of a real app are in more than one table. Here all three write into one, so that one sees the trouble.
- A real database lets others go on in most cases. In `shared` bad the words say "in our picture" and "lock the table".
- The seat of Jothi has no ticket for some seconds only. Real apps repair this by themselves, or give the seat free again (Saga).
- Parts can need different power, so "Parts you pay for" is only a rough number.

For the checks: in `viewWords` use whole words. Only Shop: cart, Gopal, Bhanu, Rafi, Prakash, juicer, juice, dosa, tea, fuse, plug, slip, street, friends, and in Tanglish vandi. Only Computer: app, program, database, request, service, network, proxy, release, module, monolith, memory, table, row, tickets, seats, reviews. In both: Jothi, column, copy, part, line, set, order, and "book", because one books a seat.
In step 7 one customer does not get the tea, and the words say it in both views. In all other scenes everybody gets what they want.

## Problems of the Story checker, round 1

Teaches or shows something wrong**

1. Step 8, Computer view, picture (plan: seats "Mani: B2", "Jothi: E5"; tickets "Arul: ticket", "Nila: ticket", later "Jothi: ticket"; "Databases agree: Yes from 14.4 on"). Rule: "The picture must match its words all the time" and "two steps that contradict each other". Step 7 says "To book, you need a seat and a ticket." But Mani has a seat and no ticket, and Arul and Nila have tickets and no seat. So the databases still do not agree after 14.4, and the green "Yes" is false. In Shop view it is fine, because one dosa or one tea is a whole order there.

2. `own` bad, both views. Rule: picture = words all the time. "but by now it is 410" / "by now it is 16", with the tag "410 by now" / "16 by now" from 17.4 to 20.5. Calculated: 410 and 16 are right only until 18.0. Then a dosa makes it 450 and 17, and at 18.4 a juice makes it 480 and 18. For about 2.5 s the tag is wrong, and in Computer view the live number "Answered: 18" stands beside "16 by now".

3. `shared` good, both views. Same rule. "has the right answer at once" / "the answer is right at once". The bubble "250 in all" / "10 in all" stays until 13.5. The plan itself says it is right only until 11.9. From 12.0 on it is 290 and 11, from 12.4 on 320 and 12, and the book and "Served" show that beside it. So the good day ends with the same old answer that `own` bad is blamed for.

4. `typesIntro` (and plan "One from each group is used together"). Rule: lesson "say which ones are used together". "You choose one answer for each question. The third question is only for those who really want to split." The second question does not fit every answer to the first one either. One program (`one`, `modular`) normally has one database, and "Database per service" ("A book for each cart") needs separate services. Nothing says that `shared` and `own` are a choice for the many small pieces only, so a learner can choose "Monolith + Database per service". The Tanglish has the same mistake ("Ovvoru kelvikum oru badhil select pannanum").

5. `fig` bad, picture, phone and wide. Rule: "People drawn on top of each other". From 18 on, one person passes each 0.5 s, and all use the same way. With the given way, places and times (1.4 / 1.8 / 2.2 s, steady speed), the juice person catches up with the dosa person who passed 0.5 s before.
   - Phone: overlap of up to 36% at 19.74 to 20.26, and again at 21.24, 22.74 and 24.24.
   - Wide: up to 100% at 20.0 to 20.36, 21.5, 23.0 and 24.5. There a dosa person also touches a tea person (16%) at 19.3, 20.8, 22.3 and 23.8.
   - `fig` good has no overlap.
   - The Writer's `geo.mjs` leaves out these walkers (for `fig` it returns nothing until the person stands in the line). So "Checked with a script ... for the people at each 0.05 s in all scenes ... nothing overlaps" is not true for this way.

**Numbers in the plan that are wrong**

6. Table "Live numbers", column "Waiting, at most". Rule: lesson "Give the Builder the numbers and calculate". The Writer's script looked only once in each full second. Calculated in steps of 0.01 s with the plan's own definition:
   - Steps 2, 3 and `modular` bad: 9 from 11.8 to 12, not "8, at 11".
   - Step 4: 5 for a moment at 9.95, while the next one steps up, not "4, at 9".
   - Step 6: 5 from 12.6 to 13, not "4, at 11".
   - `modular` good: 2 from 9.3 to 10 (the person of 5.9 is stopped at 6, and one more comes at 9.3), not 1.
   - `small` good: 2 at 8.4 to 8.5 and 26.4 to 26.5, not 1.
   - `shared` bad: 9 from 12.6 to 13, not "8, at 12".
   - `once` bad: 9 is right, but from 26.4 on, not from 27.

7. "Try it yourself", messages 1 and 2. Rule: a live message must not say what the picture does not show.
   - Message 1, "big, new juicer, for 9 s": "the whole cart is closed, and all of it is checked". The cart is closed for only 7 s, so for 2 s the message says closed while the cart sells.
   - Message 2, "small, new juicer, for 7 s": "only the juice cart closes". That cart is closed for only 3.5 s.
   - Both would still stay longer than the 4 s minimum if they ended with the closing or were worded in the past.

**Story and words**

8. Step 7, Shop, English and Tanglish. Rule: "A thing in the picture that the story never explains". "Now Prakash must walk to the tea cart with a slip" / "Ippo Prakash oru slip-oda tea vandi-ku nadandhu poi". Until here there are only three friends. Prakash was never named, and nobody says who he is or why he is there now.

9. `small` bad, Computer view, picture: "A thin rope joins the three carts." Same rule, and shop thing in Computer view. Only the Shop text speaks of a rope ("they hang together like on one rope"). In Computer view a rope joins three services, and no word explains it.

10. `small` bad against step 7. Rule: lesson "If people at the same place in the picture can do something in one step but not in another, the words must say why". In step 7 Prakash waits 3 s at the dark cart, goes back, and the customer gets the dosa alone. Here he waits 8 s until the juice is back: "nobody gets a plate until it is back" / "no booking is finished until it is back". No sentence says why nobody gets the plate without juice here.

**Tanglish does not say the same as the English**

11. Step 7, Computer. English: "How long to wait, and when to stop asking, comes later". Tanglish: "Evlo neram wait pannanum nu “Timeouts and retries”, “Circuit breaker” topic la paapom." "When to stop asking" is missing, and that is exactly the part that explains the Circuit breaker.

12. `modular`, "What you gain", Shop. English: "Each friend can keep order on their own side." Tanglish: "Ovvoruthar-um avanga pakkatha avanga ishtam pola vechukalam", which means "as they like", not "in order". The idea of this type is order inside.

## Problems of the Story checker, round 2

All 12 problems of round 1 are fixed, in both languages and both views. My own script in steps of 0.01 s agrees with these:
- every "Waiting, at most" and "Served" number that changed
- 240 / 9 in `shared` good, and 410 / 16 in `own` bad, for their whole time
- the seats and tickets of step 8
- the new ways, sign and entrance of `fig`, phone and wide: nobody stands or walks on another person

Two problems are left. Both are in the live messages of "Try it yourself", which changed in this round.

1. **Message 14.** Rule: 'A live message that says "All good" while the picture still shows red faces from before.'
   - The plan says: "one of the red ones ends, and a line has five or more. Until every line has two or less". This leaves out three cases where a green "it works" message comes while people still have red faces:
   - **a) After message 11.** That message is green, so 14 never comes. Three small carts, no crowd, juice or tea dark for 30 s or more: after the repair the line has 6 people, 5 of them with red faces. At once message 21 says "Green: it works. But there are three carts to look after, for only a few people". Red faces stay for 8 to 9.6 s more. With two dosa carts it is the same with 16, 17 or 18.
   - **b) After a shorter dark time, when the lines have only 3 or 4.** One big cart, no crowd, dark for 12 to 15 s: lines 3/3/3 or 4/3/4, "Waiting" 6 or 8 (red), 3 or 4 red faces. At once message 20 says "Green: few people, one cart, one book. This is enough". Red faces stay for 3.2 to 4.8 s more. In round 1 the limit was three people, now it is five.
   - **c) At the end of 14, small carts with sets, no crowd, one dosa cart.** After a dark dosa cart of 30 s, message 14 ends after 71 s, when the line has two people. Then message 17 says "Green: it works", but red faces still come until 95 s, because each set needs 4.4 s.

2. **Message 2.** Rules: a live message must be true, and the picture must match its words all the time.
   - The message is "Green: a new juicer closes only the juice cart, and only for a moment. The others go on", for 7 s. The plan adds "None is held longer than it is true".
   - The plan also says a tap works at once, and message 2 stands above 6 to 11. If the learner presses "New juicer" and then taps the dosa cart or the tea cart, that cart is dark, but the green "The others go on" stays for up to 7 s and hides the red message 7 or 6.
   - No rule in the plan ends message 2 when something gets dark.
