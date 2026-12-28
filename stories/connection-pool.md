State: review problems
Round: 1

# Connection pool

Folder: `src/topics/connection-pool/`. Words: `content.js` and `types.js`. The Builder adds every `sim:`, `labels` and `moods`.

## The story

Kavitha sells bangles on the ground floor, and her stock is on the third floor with Raju, who sends everything down in a basket on a rope.
First Raju ties a new rope for each customer and pulls it up again after one box of bangles, which takes longer than the bangles, and in the wedding season all six hooks are taken and people are sent away.
Then three ropes simply stay all day, and the helpers borrow them and give them back.

Why it differs from the nearest topics: in "Latency and throughput" the question is where the time goes, and in "Bigger machine or more machines" the answer is more tanks. Here more is **not** better.
In "Load balancer" somebody shares people between counters. Here somebody lends a few things and gets them back. "What is a database" is about what is written, this one is only about the way to it.
Polling and WebSockets also has "an open line takes a place", but there one phone keeps its line for itself. Here many use the same one, one after another.

## People and places

| In the shop | In the computer | Notes |
|---|---|---|
| Kavitha's shop on the ground floor | the app on a server | Below in the picture. From step 8 on three shops side by side (three servers) |
| Raju at the window on the third floor, with the stock | the database | Above in the picture. He has two hands (two cores). In Computer view two small lights that are on while they work |
| Six hooks above the window | the number of connections that the database allows | Always all six are drawn, empty or taken. In Computer view six small sockets |
| A rope with a basket, from a hook down to the shop | a connection | The **same line in both views**. Free: grey, its lower end hangs at the rail. Borrowed: yellow, a person stands at it. Each rope has its own number, so that one sees that it is the same rope again |
| The rail with free ropes in the shop, and Kavitha beside it | the pool | From step 3 on. Not in steps 1 and 2. In Computer view a frame with the word "Pool" |
| A customer with a helper | a request | Draw them as one pair, or only the customer with a slip in the hand. There are always enough helpers. What is missing is only a rope |
| A slip that goes up, bangles that come down | question and answer | Bangles in clear colours. In Computer view a small card with a value |
| Bell, "Who is it?", a tick in Raju's list, then the rope comes down | connect, name and password, check | Needs no hand of Raju in the simulation (simpler than real life, see below) |
| Shanthi at the rope stand between shops and window | a shared pool, such as PgBouncer | Only in the types `shared`, `session`, `transaction`, `statement`. In the last three draw one shop or one row of customers in front of her stand, not three shops |
| Raju's brother | two more cores | Only in step 9 |

Times that make all the words true together (the Builder may tune them, but the order must stay):
a new rope 4 s, pulling it up again 0.5 s. One basket trip 2 s: 0.5 s up, 1 s in which it needs a hand of Raju, 0.5 s down. **One hand works on one basket at a time**, and a third basket waits at the window until a hand is free.
(If both hands were spread evenly over all baskets, three ropes would serve only about 1.2 to 1.3.) With up to 3 baskets for two hands no time is lost. With more, each hand gets slower because of the running: 80% speed with 4, 60% with 5, 40% with 6. With four hands nothing is lost up to 6 baskets.
Calculated with a small script (40 runs with small chance in the arrivals), people served in a second while a line stands there: one rope 0.5, two ropes 1, three ropes 1.5, six ropes 0.75 to 0.8, six ropes with four hands 2.9.
Without a pool six hooks serve about 0.9, so with 1.2 a second about 24 to 31% go with nothing in step 2, and in step 3 the same 1.2 a second make a line of at most 1.

## Steps

| Step | The one new idea | In the shop, what moves | In the computer | True all the time |
|---|---|---|---|---|
| 1 | Getting the rope takes longer than the work | One customer at a time. Bell, "Who is it?", list, rope down (slow), slip up, bangles down (quick), rope up again. Two bars beside it grow with each customer: "Rope" (long) and "Bangles" (short) | Connect, check, question, answer, close. Bars "Connecting" and "Question" | The rope bar is always longer than the other as soon as one customer is done. No rope stays. Nobody leaves, never a line |
| 2 | The number of hooks is limited | A crowd (about 1.2 a second). Each one gets a new rope. When all six hooks are taken, Raju calls "No hook is free!", and that customer goes away at once with empty hands | Six connections, then "Too many connections" | Never more than six ropes. A customer is sent away only while all six hooks are taken. Nobody waits in a line. After the start hooks are full most of the time, and about one in four or five goes with nothing |
| 3 | Keep the ropes, borrow and give back | The three ropes come down at the very start of the scene, or hang there already. Same crowd as in step 2. Customer takes rope, slip up, bangles down, rope back to the rail, next customer. A number on the rail: "Ropes tied today: 3" | The same with connections, "Opened: 3" | Exactly three ropes, and the number "tied" stays 3. No bell after the start. Nobody leaves. Hardly any line, never more than about 3 |
| 4 | Full means wait, not go away | Few people, then a van with about 8 people at once. Three get ropes, the others stand in a line, and it gets empty in a few seconds. Then the next van | Many requests at once, a line inside the frame of the app | Never more than three ropes. Nobody leaves. While somebody waits, all three ropes are busy. The line is empty again before the next van |
| 5 | More ropes are not faster | One loop with three parts: 5 s with three ropes, 16 s with six (Raju runs from rope to rope, all six baskets move slowly, the line grows), then 20 s with three again. A crowd of 1.15 a second, very even, and **7 people are there at the start**, so that at least 3 still wait when the change to six comes. Without them all six never move together, and nothing gets slow. Calculated: line about 4 or 5 before the change, 1 or 2 just after it (three go to the new ropes), 6 to 8 at the end of the middle part, 2 to 4 at the end. The first seconds after going back the line may still grow, because Raju first empties the six baskets. A number "served in 10 seconds": 13, then 8, then 15. One trip: 2.2 s, then 6.7 s | The same with six connections and two cores | Never more than two hands work at the same moment. In the middle part all six ropes are in use from the first second on, each trip takes longer than in the first part, and fewer people are served. There is always somebody in the line. Nobody leaves |
| 6 | A borrowed rope must come back | Now and then a slip that Raju cannot read (red mark). First part: helper and customer run out of the picture, and the rope stays tied to a pole, red and still. After about 7 s all three are gone. Everybody waits, and after some seconds people leave. Then the rule appears on a board, Kavitha unties the three ropes, and unreadable slips go on to come, but the rope goes back to the rail **first**. Then the pair writes a new slip and stands at the head of the line | A question with a mistake (red). The code stops, the connection stays lost, "leak". Then timeouts. Then the rule | A rope is lost only in the first part. People leave only while no rope is left or shortly after. After the rule no rope is lost, and nobody leaves any more. The second part is at least a third of the loop |
| 7 | An old rope can be dead | Quiet time: the clock on the wall runs, Raju takes the ropes off the hooks and lays them over the window sill (seen above). Below they still look good. First part: slip in, pull, the whole rope falls down, and the customer goes with nothing. Each rope that fell is replaced by a new one. Then quiet again, and now each helper pulls once before the slip. The loose rope falls, Raju ties a new one, the customer waits a little and gets bangles | The database, or something on the way, closes the quiet connections. In the pool they stay grey as before. First an error, later a short test before the lending | A rope falls only when it was loose. In the first part each customer with a loose rope goes with nothing, in the second part nobody goes with nothing. In the second part no slip goes into a loose basket. Show with a small mark at the upper end only that it is loose, never at the lower end |
| 8 | Count for all shops together | Three shops side by side. First 3 + 3 + 0 ropes: customers of shop 3 wait a moment and go with nothing. Then 2 + 2 + 2, and all three shops work | Three servers, pools of 3, 3 and 0, then 2, 2 and 2 | The sum of all ropes is never more than six. In the first part everybody in shop 3 goes with nothing, and nobody in shops 1 and 2. In the second part nobody leaves. It is a calm day, and the words say so: about 0.3 people a second in each shop, 0.9 together. Calculated: hardly ever more than three baskets at once and never more than four, no line, so each shop alone has enough with two, and two hands are enough (step 5 stays true) |
| 9 | Where you meet it | Evening before Pongal, three shops with two ropes each, Raju and his brother (four hands). A constant stream. A big number of served people climbs, and beside it "Ropes tied: 6" never changes | Three servers, four cores, the number of answers climbs, "Connections opened: 6" stays | Exactly six ropes, no new one. Nobody leaves without bangles. Short lines. With four hands six baskets are no problem, only above that number time gets lost |

The steps fit together: step 3 says how it works, 4 what happens when it is full, 5 why not simply more, 6 and 7 the two things that go wrong with borrowed and old ropes, 8 many servers.
In steps 3 to 9 the time to wait for a rope has an end, but only in steps 6 and 8 it is long enough that somebody leaves. In step 8 shop 3 cannot get a rope at all.

## Types

Group 1 "Who keeps them?", group 2 "When must it come back to the shared stand?" (these three are the modes of a shared pool), group 3 "How many are ready?".
Left out on purpose: a pool for each user or for each thread (only special cases of the own pool), and pools for other things such as threads or HTTP connections (another topic).

| Type and day | The one idea | What moves (in the computer: the same with connections) | True all the time |
|---|---|---|---|
| `own` good | The shortest way | One shop, three ropes at its own rail, a steady stream | No Shanthi, no stop on the way. Nobody leaves |
| `own` bad | A quiet shop cannot help a full one | Three shops with two ropes each. Shops 1 and 2 have nearly nobody (one now and then), shop 3 has a crowd (1.2 a second for two ropes, which serve 1), and 5 people are there at the start. People wait 5 s before they leave. Calculated: the first one leaves after 6 to 14 s, and in 90 s about one in six of shop 3 | Free ropes hang in shops 1 and 2 nearly all the time while shop 3 has a line. After the start shop 3 always has a line, and some leave there. Nobody leaves in shops 1 and 2 |
| `shared` good | The ropes go where the people are | The **same** three shops and the same crowd (0.05, 0.05 and 1.2 a second, 1.3 together), but one stand with three ropes in the middle, and the same 5 people at the start. Slips go from each shop to the stand, then up. The stop at the stand is 0.3 s and comes **before** a rope is taken, so it makes each slip a little later but takes nothing from the 1.5 a second. Calculated: never more than 3 in the line after the first 15 s, nobody leaves, also with a patience of only 5 s | Only three ropes. Most slips are from shop 3. Nobody leaves |
| `shared` bad | One stand can stop all | After about 2 s Shanthi goes home, for the rest of the loop. Ropes hang still, Raju's hands are empty. People wait in all three shops and leave | While she is away no slip goes up and nobody gets bangles. Ropes are still tied (this is not a rope problem) |
| `session` good | A rope of your own while you are here, with a note | One customer after another at each of the three ropes, each with three or four slips without a break. Some have a note "2.6" at the upper end of the rope, and big bangles come down. At the end Shanthi calls up "Take the note off!" (in Computer view the pool tells the database "Clear this setting"), and Raju takes it off before the rope goes to the next one | A note is on a rope only while its own customer holds it. All bangles have the right size. Nobody leaves, little waiting |
| `session` bad | Thinking blocks the rope | Customers with a rope in the hand think most of the time (thought bubble), only now and then a slip. Behind them a line | After the start all three ropes are taken nearly all the time, but most of the time no basket moves. Some of those who wait leave, never one who holds a rope |
| `transaction` good | Hold it only for one order | The same slow thinkers, about nine or ten people who stay, each with a place on a bench. For an order they take a rope, two slips go up on the same rope, then the rope goes back, and they think without a rope | Nobody thinks with a rope in the hand. Two slips of one order always use the same rope. More customers are here than there are ropes. Nobody leaves |
| `transaction` bad | A note stays on the wrong rope | Some wish for "2.6". The note goes on the rope and stays there after the order. Big bangles for people who did not ask, small ones for the one who asked. A red mark "wrong size" | Shanthi never calls "Take the note off!", because in this mode nobody cleans. Each wrong size has its cause in a note on that rope or in a missing note. Wrong ones come again and again, right ones too. Nobody leaves. Count them as "Wrong", not as "Lost". Let old notes go now and then (a new loop), so that not all ropes have the same note |
| `statement` good | One slip, one answer | A long row, each with one small question about a price. Slip up, answer down, next | Each rope is given back after each single slip. No order with two slips is in the picture. Nobody leaves |
| `statement` bad | Two slips together are not allowed | About half of the people hold two slips that are pinned together. Shanthi shakes her head ("One slip only"), they go with nothing. The others are served | No pinned slips ever go up. Everybody with one slip gets an answer |
| `fixed` good | All are ready for a sudden crowd | About 6 s nobody, then 6 or 7 people at once. Three ropes work at once, the line is soon empty | Always exactly three ropes. No new rope is ever tied. Nobody leaves |
| `fixed` bad | The number does not follow the crowd | One rope, a crowd of about 1.1 a second. Five empty hooks and one empty hand are easy to see | Always exactly one rope. At least one hand of Raju is always free. After the start always a line, some leave |
| `grow` good | The number follows the crowd | One rope, the crowd grows slowly, a second rope, a third. Then it is quiet, and two go up again. Then the loop starts again | Never less than one, never more than three. A new rope comes only when somebody waits. Nobody leaves |
| `grow` bad | New ropes come too late for a sudden crowd | Quiet with one rope, then a bus with about 8 people. The second and third rope are tied (4 s). After about 6 s the bus blows its horn, and those who still wait leave. Quiet, ropes up, next bus | In front of each bus there is only one rope. Some of each bus get bangles and some leave. They leave only when the bus goes |

For `fixed` good and `grow` bad the crowd should look alike, so that the learner can compare. In `fixed` good all seven are served in less time than the bus of `grow` bad waits.

## Try it yourself

Scene: one shop as in step 2, new ropes for everybody, a small crowd.

| The learner can | What breaks | How to fix it |
|---|---|---|
| Switch: new rope each time / the ropes stay (no pool / pool) | New rope each time and a crowd: hooks are full, people are sent away | Let the ropes stay |
| Slider, only when the ropes stay: number of ropes 1 to 6 (pool size) | 1: one hand free, the line grows, some leave. 6 with a crowd: Raju runs, the line grows | 3 (2 for a small crowd) |
| Slider: the crowd (requests) | More than three ropes can serve | A smaller crowd. No message may ask for more ropes when there are already 3 or more |
| Button, only when the ropes stay: "Let a helper forget a rope" (leak a connection) | One rope stays at the pole. When all are lost, nobody gets bangles and people leave | Tap the rope at the pole, it comes back |

Live messages that are needed: all good; all ropes are new, and it takes long; hooks are full, people are sent away; one rope is not enough; too many ropes for two hands; the crowd is too big also for three ropes;
one rope is forgotten; all ropes are forgotten. No message about "test before use" or about the shared stand, because they are not in this scene. The pool here is the types `own` and `fixed`.

## Ideas for the code (the Builder decides)

- Backend ("Mainly used here"): a small pool without packages (a list of open connections, a line of waiting requests, a time limit, `try/finally` or `using` to give back), with a small pretend database on `localhost`.
  The first note should say that real apps take the pool of their library (`pg` for Node.js, ADO.NET providers for C#) and do not write one. Answer 503 with `Retry-After` when no connection comes in time.
- Frontend ("Small part"): a browser never talks to the database itself. It asks the backend, and when the answer is 503 it waits a moment and tries again.
- DevOps ("Important part"): PgBouncer (`pool_mode`, `default_pool_size`, `max_client_conn`) and Kubernetes (`replicas` times `DB_POOL_SIZE` must fit under the limit of the database), or PostgreSQL (`max_connections`).
  "Which type?" fits for PgBouncer: `session`, `transaction`, `statement`.

## Facts

Read on the official page. For four projects whose website is blocked here, the same text was read in the official source repository of the project on GitHub.

| Fact | Page |
|---|---|
| Connecting has several slow steps: a channel, a handshake, the check of who you are. A pool keeps connections open and lends them. Calling Close gives it back. When all are in use, the next request waits, by default up to 15 seconds, then an error. Pools are kept per process. | https://learn.microsoft.com/en-us/dotnet/framework/data/adonet/sql-server-connection-pooling |
| The pooler may not notice that a connection is dead. The first use then gives an error. ADO.NET does not test before use, because of the extra trip. (So the text says "this app" and "now the pool tests", not that all pools do.) | same page |
| Connecting to PostgreSQL needs a handshake of about 20 to 30 milliseconds. You must always give a client back, also after an error, or the pool is empty for ever. `max` is 10 by default. | https://node-postgres.com/features/pooling and https://node-postgres.com/apis/pool (read in the repository brianc/node-postgres, folder `docs`) |
| A connection can be tested before it is lent ("pre ping"). A dead one is replaced by a new one. | https://docs.sqlalchemy.org/en/20/core/pooling.html (read in the repository sqlalchemy/sqlalchemy, `doc/build/core/pooling.rst`) |
| A small pool with a line in front is better than a big one. More connections than the cores can serve make it slower, because they switch. Starting point: cores times 2, plus disks. That a few more than the cores is good is seen in the picture too: three ropes for two hands, because a basket is also on the way sometimes. | https://github.com/brettwooldridge/HikariCP/wiki/About-Pool-Sizing |
| Fixed size is recommended for sudden crowds. `minimumIdle` and `maximumPoolSize` give a dynamic pool. Leak detection and keepalive exist. Databases and networks close quiet connections. | https://github.com/brettwooldridge/HikariCP |
| `max_connections` is usually 100, needs memory, and can be changed only at the start of the server. | https://www.postgresql.org/docs/current/runtime-config-connection.html |
| PostgreSQL can close sessions that are quiet for too long (`idle_session_timeout`, off by default). | https://www.postgresql.org/docs/current/runtime-config-client.html |
| MySQL says "Too many connections" when the limit is reached, and closes quiet ones after 8 hours by default (`wait_timeout`). | https://dev.mysql.com/doc/refman/8.4/en/too-many-connections.html and https://dev.mysql.com/doc/refman/8.4/en/server-system-variables.html |
| The three modes. Session: back when the client leaves, all features work, and the connection is cleaned (`server_reset_query`). Transaction: back after each transaction, `SET` and other session features do not work, and nothing is cleaned. Statement: back after each query, transactions with several statements are not allowed. | https://www.pgbouncer.org/features.html and https://www.pgbouncer.org/config.html (read in the repositories pgbouncer/pgbouncer.github.io and pgbouncer/pgbouncer) |
| PgBouncer keeps track of a few settings, such as the time zone, so the example uses another kind of setting (only one branch). | same pages |
| Transaction pooling is recommended for most users. A single PgBouncer is a single point of failure, so run several. A separate one adds some delay on the network. | https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/concepts-connection-pooling-best-practices and https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/concepts-pgbouncer |
| A pool in each of very many small app copies can open too many connections together. | same page, part about sidecars |
| Amazon RDS Proxy is a shared pool. After each transaction the connection can serve somebody else, except when special settings bind it ("pinning"). | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.howitworks.html |

Things that are simpler than in real life, on purpose:
- The slowdown in step 5 is **made much stronger than in real life**, so that it can be seen in some seconds. Here six connections on two cores serve only about half as many as three. In reality a good starting point for two cores
  and one disk is about 5 connections (cores times 2, plus disks), so six would be nearly as good as three or better, and the loss comes slowly and with far more connections. The words only say "longer than before" and "the line grows". Never write a number such as "half", in the words, the labels or the messages.
- Opening a connection is also work for the database. In the picture it needs no hand of Raju.
- A real pool often opens its connections only when they are first needed. This app opens them at the start.
- "Connecting takes much longer than this small question" is true for small questions. A heavy question can take longer than connecting.
- Bangles go away from the stock, an answer does not take the data away. Nothing in the words depends on that.

For the checks: in `viewWords` use whole words for the Tanglish "kadai", because "kadaisi" (the end) is a normal word and is used in Computer view.

## For the Builder, from the Story checker

PASS in round 2 (10 problems in round 1, all fixed). Its own simulation says:
- Step 5: the line was empty for a moment just after the change to six. With 7 people at the start, "There is always somebody in the line" is not safe. Start with a few more, or do not prove that sentence there.
- `shared` good and step 8: people must come nearly evenly. With random arrivals, people left in `shared` good in 2 of 8 runs, and in step 8 more than three baskets moved at once 8 to 40% of the time.
- "Try it yourself": six ropes get slow only if a line already stands there. If the learner goes directly to six with 1.4 a second or less, nothing got slow. Let a few people wait when the number changes to six, or set the crowd so that it always shows.
- Step 8 has the longest text (up to 518 characters). Check on a small phone that the picture and the words start on the same screen.
- PgBouncer, node-postgres, SQLAlchemy and HikariCP facts were not confirmed on their official websites, which are blocked here.

## Problems of the Final checker, round 1

(topic `connection-pool`, round 1, version 2d6e991536)

1. **Step 2, phone (320 and 360 px), Shop view:** the "Who?" and tick boxes lie on Raju's face about 20% of the time, up to 2 s without a break. With ropes at hooks 1 and 2, the boxes at hooks 3 and 4 hide his whole face. In Computer view the "Login" and tick boxes hide the two cores, also at 1366 px. Cause: `Opening` in `/home/user/system-design-visualizer/src/topics/connection-pool/Stage.jsx`.
2. **Try it yourself, phone:** the same boxes hide Raju's face while the pool is off.
3. **Try it yourself, message flickers (both views, 320, 360 and 1366 px):** set 14 people in 10 seconds, wait 20 s, then turn the pool on with its 3 ropes.
   - The message then switches without end between the red "The ropes are enough... Only the line from before must still be served" (2.4 s) and the green "All good" (0.4 s). I counted 29 changes in 40 s.
   - "All good" cannot be read, and the red text is false, because no line from before is left.
   - After a lost rope at 12 people it does the same for a while.
   - Cause: `look()` and `think()` in `/home/user/system-design-visualizer/src/topics/connection-pool/sim.js`. `good` has no shortest time, and one wait of 3.5 s is enough for `clearing`.
4. **Try it yourself, message false for too long:** pool off, 24 people, then only 2. "New ropes take too long for this crowd... the next customer is sent away" stays 14 to 15 s. The last customer is sent away after 2 s, so it is false for about 12 s. Cause: the `lostAt < 12` rule in `look()`, which ignores the smaller crowd.
5. **Session, good day, both views:** the words say Shanthi calls "Take the note off!" when the customer leaves, and the pool clears the setting when the app logs out (Tanglish: right after the logout). In the picture she calls while the customer still holds the rope, and the note is gone before the customer goes. The customer leaves 1.1 s after the call starts. Cause: `back()` in `sim.js`. Change the order or the words.

Small, not counted as WRONG:
- **Step 7, phone:** the "Who?" box touches the side of Raju's face. The fix for problem 1 should cover it.
- **Grow, bad day:** the two who give up walk to the left, away from their bus.
- **Shared, good day, Computer view:** a flying card passes behind the name "Shared pool", which stays readable.
- **Step 9:** thin ropes hang in front of the faces, but both people can be recognised.

I looked at every step and type day live at 320, 360 and 1366 px in both views. All other rows are OK, and there were no browser errors.

Last line of `npm run check -- connection-pool`: "NOT DONE. Fix everything above and run this again." Only the review row is NOT OK.

Samples not run: C#, Angular, all PgBouncer files and Kubernetes. I read them against the documentation and found no mistake. Node.js and JavaScript ran as copies on localhost and worked.

The review is in `/home/user/system-design-visualizer/reviews/connection-pool.md`. No other project file was changed, and my server and browser are stopped.
