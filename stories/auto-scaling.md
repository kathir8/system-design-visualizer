State: review problems
Round: 2

# Auto scaling

Folder: `src/topics/auto-scaling/`. Words: `content.js` and `types.js`. The Builder adds every `sim:`, `labels` and `moods`.

## The story

Rani has a small henna (marudhani) shop in a street with a film theatre and a bus stop, and she pays artists for each hour that they sit there.
First she calls five artists and pays them for an empty afternoon, and the next day she calls only one and people leave in the evening.
So she makes one rule: count the line, phone one more artist when it is long, and send one home when it is gone.

Why it differs from the nearest topics: in "Bigger machine or more machines" the owner decides by hand and before the festival. In "Load balancer" the
number of counters is fixed, and the question is who goes where. Here the question is only **when** the number changes, and who pays for it.

## People and places

| In the shop | In the computer | Notes |
|---|---|---|
| Rani, with a phone and a small board "Rule: 2 for each artist" | the auto scaler, a program with the rule | She stands beside the line and looks at it. She draws nothing and sends nobody to a table. In steps 1 and 2 there is no board, and in Computer view no auto scaler, only "The team" |
| An artist with her small table and one chair | a server | "Table 1" to "Table 5", "Server 1" to "Server 5". One table serves one person at a time |
| A person with an empty hand, later with a red pattern | a request, later its answer | The pattern grows while the artist draws. In the line and when somebody gives up, the hand is empty |
| One line with a sign "Next, please" at its head | the requests that wait in front of the load balancer | The first one goes to any free table. The Computer view draws the load balancer at the head of the line |
| The scooter | the server starts and loads the app | A new artist rides in from the edge, sets her table up, and only then the first person sits down |
| A coin that goes to every artist at the same time, again and again | the bill for every running server | Also an artist with nothing to do gets it. Number under the picture: money for each hour, or "Paid for nothing" |
| The sand timer, from the second part of step 6 on | the cooldown | |
| Rani's grandmother, only in step 8 | one slow database | |
| The bell on the wall and Rani's phone, only in the type `zero` | a tiny watcher that always looks for new orders | Rani is at home. In Computer view the watcher is a small eye beside the empty place, and it never stops |

The rule in every scene that has one: people in line divided by artists (here **and** on the way) is more than 2, then call one more. If it is still more than 2,
call the next one. When nobody waits, one goes home: the one who came last. From the second part of step 6 on, and in all types, the sand timer must run through first,
and it is turned over again when somebody waits.
A person gives up only after a long wait. Only the scenes that say it have people who leave.

## Steps

| Step | The one new idea | In the shop, what moves | In the computer | True all the time |
|---|---|---|---|---|
| 1 | Enough for the evening is too much for the afternoon | Five tables. Now and then one person comes, sits down at once, gets a pattern and goes. Coins go to all five artists. | Five servers, few requests, the bill grows for all five. | Five tables, at least three of them empty, no line, nobody leaves. Every artist gets the same coins. |
| 2 | One is too few for the evening | One table. The line grows to the edge, faces get red, some people walk away with an empty hand. | One server, many requests wait, some fail. | One table. After the start the table is never free and the line is long. People leave again and again. |
| 3 | A rule changes the number: auto scaling | It starts with one table and few people. More come little by little. Each time the line passes 2 for each artist, Rani lifts the phone, a scooter comes, a table opens. | The same with servers. The load balancer uses a new one as soon as it is ready. | A new artist comes only after a phone call, and a call only when the line is over the rule. The line is never longer than about 3 for each open table plus those who came during one ride. Nobody leaves, nobody goes home yet. It ends with 3 or 4 tables and a short line. |
| 4 | A new one needs time to start | One table. At once a big crowd comes out of the theatre. Rani phones several artists, scooters are seen on the road, some people leave, the artists arrive, and the line gets short. | Servers with a bar that fills, "starting", some requests fail, then they work. | While all scooters are on the road only one table is open. The first ones leave before the first new table opens. After all are here nobody leaves. |
| 5 | Going home: finish the work, take nothing new | It starts with four or five full tables, the crowd gets thin. The artist who came last still has a person. Her sign goes to "closed", she finishes the hand, then she goes by scooter. Then the next one. | "draining": the server ends its requests, gets no new one, and stops. | Nobody gets up with half a pattern. Nobody new sits down at a table that closes. The number of tables only goes down, to one. Few people still come and are served. |
| 6 | Wait before you send home: cooldown | One loop with two parts. Part 1, no sand timer: three tables, a bus, a break, two artists go home by scooter, the next bus comes, the line grows, Rani phones, two scooters come back. This is seen two times. Part 2: Rani puts a sand timer on her stand. Bus, break, she turns it, the next bus comes while there is still sand. Three buses. Then the loop starts again. | Part 1: waves, two servers stop and start again, "flapping". Part 2: a cooldown bar that is never through. | Part 1: no timer is seen, and in every break two artists leave and are called back. Part 2: always the same three tables, no scooter moves, the timer runs only while nobody waits. Nobody waits so long that they leave, in both parts. A mark such as "No timer" and "With timer" ("No cooldown", "With cooldown") shows which part it is. |
| 7 | A lowest and a highest number | "At least 1, at most 5" on the wall. Morning: nobody comes for some seconds, one artist sits there, then a first person who sits down at once. Evening: a very big crowd, artists come up to five, the line still grows, some leave. | Minimum 1, maximum 5. | Never 0 tables, never 6. Rani does not phone when five are here. People leave only while five tables are full and the line is long. |
| 8 | More servers do not help when most of them wait for one slow part | At each start of a hand the artist needs a cone from the grandmother, who makes one at a time. The scene starts with two tables, the rule calls more, up to five. The artists hold up an empty hand and wait for a cone. | Each server asks one database, which answers one at a time. | After the start the grandmother never rests. After all five are here, at least three artists wait for a cone. People served in 10 seconds is about the same with two and with five tables. The line stays long and some leave. |
| 9 | Where you meet it | A whole day with a sun, an evening and a moon: one table, then one after another up to four or five, then one after another away, then one. The crowd grows slowly enough that nobody leaves. | A food app from morning to night. | The tables follow the crowd up and down. Nobody leaves. In the morning and late at night one table. |

Steps 3 and 4 do not contradict each other: in step 3 the crowd grows slowly, in step 4 it comes at once. The words say both.
Steps 3 to 7 and 8 do not contradict each other: until step 7 each artist brings her own henna, and step 8 says that it is used up. So in the steps before 8 each
artist has her own cones on the table. In Computer view the database is drawn only in step 8.

## Types

Group 1, "When does it grow?". Group 2, "What grows?".
Left out on purpose: "simple scaling" (the older form of step scaling, AWS strongly recommends target tracking for the usual numbers) and "warm pool" (a stock of servers that
are nearly ready, which is an extra for all types and not a rule of its own).

| Type and day | The one idea | What moves (in the computer: the same with requests and servers) | True all the time |
|---|---|---|---|
| `target` good | One number is held | The crowd goes slowly up and down, tables come and go one by one. | The line stays under about 3 for each table. Nobody leaves. |
| `target` bad | It sees only now | A full bus at the door, a long line at once, phone, scooters on the road, some leave. | No phone call before the bus. All who leave do it before the new artists sit. |
| `steps` good | How big decides how many | The list on the wall lights up at "more than 3: one", later at "more than 8: three". One scooter first, later three together. | One comes after the first line, three after the second. Nobody leaves. |
| `steps` bad | Old numbers do too much | A class of children, more than 8, each gets one tiny flower and is done fast. Three scooters arrive when the line is gone. | When the three sit down nobody waits. They never serve anybody, but get coins. Nobody leaves. |
| `clock` good | Ready before | A wall clock. 7:50: three scooters. 8:00: crowd. 9:00: three go home. | The three sit before the crowd is there. Nobody leaves. |
| `clock` bad | The clock does not see the street | 7:00: crowd, one table, some leave. 7:50: three arrive, the street is empty. | No scooter before 7:50. The three serve nobody, but get coins. |
| `predict` good | The past shows the time | An open book with small bars for each hour, three Fridays that look the same. A little before 7 the scooters come, at 7 the crowd. | The artists sit before the crowd is there. Nobody leaves. |
| `predict` bad | A guess can be wrong | The same book, rain from the first picture on. The scooters come before 7, nearly nobody comes. | It always rains. After the artists came, at least three tables are empty and get coins. |
| `zero` good | Nothing runs, nothing is paid | An empty shop for a longer time, then five friends press the bell, Rani's phone rings, she sends one scooter, five hands one after another, the artist goes home. | No table while nobody is there. Never more than one table. Nobody leaves. The friends wait without red faces. |
| `zero` bad | Each time a cold start | One person, bell, Rani's phone, scooter, hand, artist goes home, long break, again. | Every person waits for a whole ride. The break is longer than the sand timer. About every third person leaves before the artist is there. |
| `out` good | More of the same, side by side | Two tables work, two more are added. | Tables 1 and 2 never stop. Nobody leaves. |
| `out` bad | One job stays at one table: two tables (two servers) cannot share it. It is the same kind of job as in `up` good, where one bigger table (server) helps | A bride with a very big pattern at table 1. The rule looks at "busy": one of one is busy, so one more comes. Then one of two is busy, so nobody else is called. | Table 2 stays empty. The pattern of the bride grows at the same speed before and after table 2. No other person comes. |
| `up` good | One table gets stronger | Bride after bride. Between the first and the second bride the table is changed for a bigger one with three artists. All three draw on one bride. | One table all the time. After the change a bride is ready in less than half the time. Nobody leaves. |
| `up` bad | It is closed while it changes | One table, the crowd grows, a sign "closed", the bigger table is put up, some leave, then three artists at one table. | One table all the time. Nobody sits there while it changes. People leave only because of that wait. |
| `room` good | The place itself can be too small | A room with three tables, all open. A fourth artist stands at the door. Rani opens the next room, the fourth table goes there. Later the crowd is gone, the table goes, the room is dark and closed. | Never more than three tables in a room. The second room is open only while a table is needed there. Nobody leaves. |
| `room` bad | Two waits, one after the other | A fourth artist stands at the door, the room is cleaned, the line grows, some leave, then she starts. | The cleaning takes longer than a ride. While it goes on she draws nothing. |

`steps`: the numbers 3 and 8 mean all people in the line, not for each artist. `room` in Computer view: the small boxes are "copies" of the app, the big frame is a "machine".
In `predict` in Computer view the rain and a sign "School closed" are seen beside the phones.

## Try it yourself

Scene: Rani's street, up to five tables.

| The learner can | What breaks | How to fix it |
|---|---|---|
| Slider: people (requests) in 10 seconds | With the rule off the line grows and some leave | More artists by hand, or the rule on |
| Button: a full bus comes (a sudden crowd) | Also with the rule on some may leave, because the artists are still on the road | Keep a higher lowest number, so that more are ready |
| Switch: Rani's rule (auto scaling) on or off. It starts off | Off: the number stays as it is, too few in the crowd, too many after it | Turn it on |
| Rule off: slider, number of artists 1 to 5 | Too many: they have nothing to do and are paid | Fewer, or the rule on |
| Rule on: slider, lowest number 1 to 3, and highest number 1 to 5 | Highest too low: the line grows, and nobody more is called. Lowest high: paid for nothing | Change the number |
| Rule on: switch, sand timer (cooldown) on or off | Off, with buses: artists go home in each break and are called back again and again | Turn it on |

Live messages that are needed: all good; good, but at least half of the artists have nothing to do; too many people and the rule is off; artists are on the road; the highest number is
reached; the artists go and come (no sand timer); the line gets short again; nobody comes and one artist is ready.

## Ideas for the code (the Builder decides)

- DevOps is the main area ("Mainly used here"): a Kubernetes HorizontalPodAutoscaler (`autoscaling/v2`, `minReplicas`, `maxReplicas`, `behavior.scaleDown.stabilizationWindowSeconds`), and
  Terraform for an AWS Auto Scaling group with a target tracking policy. "Which type?" fits here: target, step, schedule, predictive, KEDA for zero, VPA for vertical.
- Backend ("Important part"): a server that finishes its work when it gets SIGTERM (`server.close()` in Node.js, the host shutdown in ASP.NET Core), and a `/ready` address. It is the draining of step 5.
- Frontend ("Small part"): try again after a short wait when the server answers 503, as in step 4.

## Facts

Read on the official page, unless the last column says something else.

| Fact | Page |
|---|---|
| Horizontal scaling changes the number of copies, vertical scaling changes the size of each copy. Both can be automatic. | https://kubernetes.io/docs/concepts/workloads/autoscaling/ |
| The HPA looks at the numbers again and again (every 15 seconds by default) and computes the needed copies: copies now x number now / wanted number, rounded up. It has a lowest and a highest number. | https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/ |
| When it goes down, the HPA looks back at the last 5 minutes by default and takes the highest number, so that the count does not flap. | the same page, "Stabilization window" |
| Scale to zero is possible with the HPA for object and external metrics, and with KEDA. | the same page, and https://keda.sh/docs/2.21/concepts/ (KEDA only seen in the search tool, the site is blocked here) |
| Flapping: scale in and scale out go back and forth. A margin between the limits and a cooldown help. | https://learn.microsoft.com/en-us/azure/azure-monitor/autoscale/autoscale-flapping and https://learn.microsoft.com/en-us/azure/architecture/best-practices/auto-scaling |
| Measure the time to provide and start a server. Send work only to servers that are ready. On the way down, send nothing new and drain. | https://learn.microsoft.com/en-us/azure/architecture/best-practices/auto-scaling |
| A database or another shared part can limit everything, even when more servers are there. Find the bottleneck first. Design services without state where possible. | the same page |
| Use a schedule for a crowd that you know, and a measured rule for one that you do not know, and use both together. | the same page |
| Target tracking: you choose a metric and a target value, and it adds and removes servers, like a thermostat. | https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html |
| Step scaling: different steps for different sizes of the alarm. Simple scaling has one step with a cooldown after it. | https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html |
| Scheduled scaling is for load changes that you can know before. | https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html |
| Predictive scaling needs at least 24 hours of data, is better with two full weeks, fits patterns of the day or of the week, and in AWS it does not scale in, so another rule must do that. | https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-policy-overview.html |
| Scale to zero costs no usage charge in Azure Container Apps while nothing runs. | https://learn.microsoft.com/en-us/azure/container-apps/scale-app |
| The VPA changes CPU and memory of a pod. It evicts the pod and makes a new one, or changes it in place when the cluster can do that. | https://kubernetes.io/docs/concepts/workloads/autoscaling/vertical-pod-autoscale/ |
| Node autoscaling adds a machine when a pod finds no place, and removes machines that are not needed. It works together with a rule for the pods. | https://kubernetes.io/docs/concepts/cluster-administration/node-autoscaling/ |
| A pod gets SIGTERM and a grace period before it is stopped. | https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/ |
| There are databases that change their computing power by themselves. | https://learn.microsoft.com/en-us/azure/azure-sql/database/serverless-tier-overview |
| Cold start is the usual word for the wait when nothing runs. Some tools can keep one or more servers ready. | https://learn.microsoft.com/en-us/azure/azure-functions/functions-scale |
| General knowledge, not looked up: a server starts in some seconds or some minutes. | |

One thing is simpler than in real life: many load balancers do not keep one line, the requests wait inside the servers. The rule and its result are the same.

## For the Builder

The Story checker said PASS in round 2 (8 problems in round 1, all fixed).
- Type `zero` bad, "True all the time": "Every person waits for a whole ride" and "About every third person leaves" cannot both be proved. Prove this: everyone who is served waited for a whole ride, and the others left before the artist came.
- Not confirmed on an official page: KEDA (keda.sh is blocked here, only seen in search results), and "a server starts in some seconds or some minutes".
- How far the Builder is (28 December 2026, paused by the owner): nothing is built yet. Only the words are there (`content.js` and `types.js`). Missing: everything that the Builder makes.

## Problems of the Final checker, round 1

1. **Step 1, title** (rule 1, the picture must match its words all the time). The title says "Five artists, and nobody comes". The text says "only a few people come", and the learner sees a person served every few seconds, in both views.
2. **Try it, "A full bus comes"** (rule 1; known mistake "a live message that promises something that does not happen"). With the first settings (rule off, 2 artists, 6 people), a green message says "There is still a line, but the open tables can serve it. It gets shorter." The line stays at 9 or 10, and 4 people of it give up. With 1 artist and 3 people in 10 seconds, 7 give up. The "shorter" message must check whether those who wait now will be served in time.
3. **Try it, the first seconds** (rule 1, known mistake "All good" beside something red). From second 2.5 to 7.5 the green "All good … most artists have work" stands above a red "Paid for nothing ₹10", before the learner has touched anything.
4. **Type `up`, good day and bad day, both views** (rules 1 and 7). After the change three artists work, but "Pay each hour" stays ₹100 and only one coin comes. Three cores also cost the same as one core. The learner sees two extra artists for free, although step 1 says that every artist is paid. "What it costs" does not say that a bigger table or server costs more either.
5. **Type `predict`, good day and bad day** (rule 1, picture and words). At the end of the loop the picture says "The next day", and then the board says "Friday 6:30" again. So the day after Friday is Friday. "The next Friday" or no text would fit.
6. **Step 6, end of the loop** (rule 1). After "With timer" comes "The next day", and then "No timer" with artists going home again. It looks as if Rani lost the timer that solved the problem.
7. **Step 7, phone, Shop view** (known mistake "people drawn on top of each other"). In the evening new people walk straight through the others to the second row at the top left. Two people lie on each other in about 44% of the moments I measured, and faces are covered again and again.
8. **Code, Terraform, "Open only when somebody comes", note 1, English and Tanglish** (rule 7; notes must be true, samples must agree). It says "AWS groups are for servers that stay". The other samples start and stop servers in such a group, and it may even have 0 servers. The true reason is that the group does not start a server by itself when a request comes.

**What you asked me to check:**
- The SQS metric `ApproximateNumberOfMessagesVisible` and its dimension `QueueName` are right on the AWS page.
- `e2-medium` is right in the Terraform provider documentation. Google's own pages are blocked here, and I saw them only in search results.
- C#: all calls agree with Microsoft's documentation and the ASP.NET Core source.
- Angular: I checked `retry` with `count` and `delay` in the RxJS 7.8.1 source. I only read the rest of the sample.

**Last line of `npm run check -- auto-scaling`:** "NOT DONE. Fix everything above and run this again." Only the review is NOT OK (version 4082c957fc). Tests, build, rules, screens and picture words are OK, and the `text-search` folder caused no failure.

**Code samples not run:** C#, Angular, all Terraform files and the Kubernetes file. Node.js ran on localhost, and JavaScript ran with a fake `fetch`. Both work as their notes say.

`reviews/auto-scaling.md` is written with every row. My test script first saved eight screenshots in the project's main folder by mistake. I moved them to my own folder, and the review is the only file I leave in the project.

## Problems of the Final checker, round 2

(round 2, version 1b83ae722f): 1 problem. The 8 problems of round 1 are fixed, in both views and both languages.

1. **Step 7, Shop view, English and Tanglish** (rule 1: "If the text says 'the line grows', the simulation must really make the line grow").
   - **What is wrong:** The text says "All five tables are full, and the line still grows" ("Anju table-um full, line innum valarudhu"). The line grows only while artists are still on the way (4 to 12 people, seconds 12 to 20). From the moment all five tables are open (second 21) until the end (second 48), it stays at 11 to 13 people.
   - **What the learner sees:** A long line that does not get longer. On the phone the number goes +1, +3, +1, +2.
   - **The proof is too weak:** In `claims.js` it only checks that 7 or more people wait, not that the line grows.
   - **How to fix it:** Either the line really grows after the fifth table opens, or the words change, for example to "the line stays long". Then the proof must match.
   - The simulation of this step has not changed since round 1, so I missed this then.

**What you asked me to look at:**
- **"+N":** easy to see, and it grows clearly in "Try it yourself" (+2, +6, up to +16). Only step 7 does not grow.
- **People crossing:** not visible as a fault. Two people cover each other for at most 0.7 seconds, mostly when a crowd comes out of one door.
- **`up`:** three coins and ₹300 after the change, on both days and in both views. "What it costs" now says it too.
- **"From the start":** stands between two rounds, and nothing says "The next day" there any more.
- **"Try it yourself":** I tested it on the live page at 320, 360 and 1366 px, and in 400 random games in the simulation. Nobody gave up under a green message, and no red number stood beside one. There were no browser errors, and nothing ran off the side.

**Last line of `npm run check -- auto-scaling`:** "NOT DONE. Fix everything above and run this again." Only the review row of step 7 is not OK. Tests, build, rules, screens and picture words are OK.

**Code samples not run:** C#, Angular, all Terraform files and the Kubernetes file. Node.js and JavaScript ran in round 1 and have not changed since.

`/home/user/system-design-visualizer/reviews/auto-scaling.md` has every row and the new version. It is the only project file I changed.
