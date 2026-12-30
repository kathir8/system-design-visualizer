State: written
Round: 1

# Circuit breaker

## The story

At a Tiruppur workshop, Jaya sends cloth bags to a press that prints peacocks, and Imran looks after the press.
One morning the peacocks come back without tails, yet every fresh bag goes in and gets spoiled.
Jaya learns to stop after two bad prints, risk just one new bag after a rest and keep the other work moving.

Use **Workshop** and **In the workshop**. The first problem is fresh cloth being spoiled, not a crowd. In Timeouts and retries the same question is asked again. Here each bag is new. In Rate limiting the caller’s pace matters. Here the same pace passes when the answers are good. In Load shedding the line or load matters. Here even a lone new call can be stopped by what happened earlier.

## Step outline

| Step | One idea | Workshop | Computer | Always true |
|---|---|---|---|---|
| 1 | A fault hurts each new job | Jaya sends five plain bags. Five peacocks come back without tails | The page server makes five calls to the photo service for different products. Each returns an error | No guard. Five distinct jobs, no retries |
| 2 | Remember a run of bad results | Jaya marks each spoiled print. At two in a row she sets the next three bags aside | The circuit breaker starts closed. At the second failure it opens and refuses the next three calls locally | Count on return. No crossing while open. Untouched and spoiled are different piles |
| 3 | A pause can outlast the fault | Imran fixes the press while Jaya’s six seconds run. She still sets two more bags aside | Service recovers at 5. The caller has no new result yet | No success mark from repair. No restart at 5. Stop this scene on the empty path at 9 |
| 4 | One real job tests recovery | Jaya sends the next bag alone. Another arrives during the test. The tail is back and ordinary printing resumes | Half-open permits one probe, refuses another, then closes on success | No invented test at 9. The bag at 10 is the test. The one at 10.5 stays clean |
| 5 | A failed test starts another full pause | Imran needs longer. The test spoils one more bag. Jaya turns the timer over again | A failed probe reopens immediately. The next probe succeeds | No second failure needed in half-open. No later admission until the next pause expires |
| 6 | A run can hide scattered failures | The tail comes and goes. Compare two crosses in a row with two among four | Same first four outcomes on both tracks. The rate rule sees a problem the streak misses | Only finished calls count. No decision by percentage before four. Show the fifth job twice in separate replays |
| 7 | An acceptable substitute | An order allows plain bags. Jaya packs the untouched ones | The page server supplies a built-in picture symbol on local refusals | A substitute never heals the press or closes the breaker. Already spoiled bags stay spoiled |
| 8 | Reserve capacity before any failures | Two boards can both get tied up with peacocks. Reserve one for lotuses | Separate worker slots for photo and price calls | One slow job alone cannot occupy the reserved slot. No failure history is needed |

## Same picture, two views

The lesson replays one morning. Each step starts at local time zero with fresh work and empty history unless it explicitly starts with the previous pause. A new bag always stands for a different lookup. Each product tile belongs to a different item, including the extra tile in step 4. A replay can show more than the five in the opening shot. There is no line. Work refused here never travels later. The user of a page may see an error on one tile and a real photo on another.

| Workshop | Computer | What the learner can see |
|---|---|---|
| Jaya at the near end of a printing table | Page server, which owns the breaker for photos | Decision on a new arrival at the near end. The person / server stays here |
| Imran and the peacock press at the far end | Photo service | Tilted frame / service fault changes to level / ready at the stated repair time. No message travels back just because of the repair |
| New plain bag with its own number | New product tile asking for a photo | One outbound trip if admitted. Put its number on the return too |
| Complete fan of feathers or peacock body without the fan | Product photo or explicit service error | Return along the second track. Count only on receipt. The missing fan must be large enough to notice at phone size |
| Two chalk crosses and an hourglass | Failure count, switch and timer | Show the wire ends touching when closed, apart when open. Half-open admits only the selected tests. Never use the colour of the service to decide the switch |
| Clean bag diverted to the shelf | Call refused at the page server | Short sideways move on the near side only. Leave the tile empty with a local error unless the fallback is in use |
| Approved plain bag packed | Grey picture symbol from the page server | Move the untouched item to its final place. A grey icon is never a real photo |
| Board carries a bag to a press and back | Worker occupied until its call finishes | Only in the capacity comparison. A separate lotus press / price service has its own path and no peacock / photo failure count |

On a 380 by 460 phone canvas, reserve the top right 100 by 125 for Pause and Restart. Keep the far end within x 10–270, y 10–115. Use two vertical lanes for the journey below y 130. Within each lane use separate up and down tracks. Keep the decision, test count and clock at the near end below y 260. Put the shelf / local stop beside it. Give the 12 historical outcomes two rows of six below y 360, at least 50 units per item, using numbers and shapes instead of moving names. A blocked job is distinct from both an actual miss and an empty slot. On wide screens put Jaya / page server to the left, work to the right and history below. Keep text off moving items except for their numbers. Check widths in the final font when building.

## Times and live counts

All times are seconds in this teaching example. New work comes every 2 seconds unless the table says otherwise. Start with no one waiting. Normal round trip is 0.25 out, 0.5 at the far end, 0.25 back. A slow trip still spends 0.25 each way. Only the middle grows. For a blocked arrival count the local decision immediately and allow 0.25 for the sideways move. Allow another 0.25 for packing / adding a symbol when enabled. The extra arrival during a probe takes the side path and never occupies the test path.

Use intervals including their start and excluding their end. At a shared instant finish work using its original outcome, then apply any repair, expire marks and timers, then admit new jobs. A fault at the working face determines a bad print / error. At time 5 in the exercise, the job sent at 4 already left that face at 4.75. Completion at 5 still counts as a failure. A pause starts on the result that trips the breaker. Keep the cause visible. Rejected calls, fallback and idle time add no service result. A successful single test closes and clears the old count. A failed test starts the full pause anew. Exhausting a pause makes the next arrival eligible, never creates traffic. Show eligibility at zero, then half-open on the next admission. The open timer and the occupied test slot are different reasons for refusal.

Use a clock fine enough to land exactly on quarter seconds, for example 0.05 ticks. Hold each final picture for 3 seconds of viewing time with the story clock frozen. Freeze before comparing the two runs in 6 and 8, then clear all counts. Every row below gives the full set of timed events. Imran finds the fault but has no fix yet through the first two replays. He repairs it at different points when the words change the case. There is no automatic repair at the end of a pause.

Read the trip totals as **good returns / failed returns / locally stopped**. A fallback is a subset of locally stopped, never a fourth arrival. Show how many have reached the far end, how many came back spoiled / failed, how many stayed clean / were blocked, and the current count or test result. Until the final return, keep travelling jobs separate. At the end the three totals must add up to all arrivals.

| Step | New arrivals | Fault or repair | Pause, test and other events | Totals | Freeze at |
|---|---|---|---|---|---|
| 1 | 0, 2, 4, 6, 8 | Fault throughout | No rule yet. Bad results at 1, 3, 5, 7, 9 | 0 / 5 / 0 | 9 |
| 2 | Same five | Fault throughout | Crosses at 1, 3. Pause 3–9. Stop at 4, 6, 8 | 0 / 2 / 3 | 9 |
| 3 | Same five | Fixed at 5 | Same pause. One stop before repair, two after. At 9 there is no new result | 0 / 2 / 3 | 9 |
| 4 | Same five, then 10, 10.5, 12, 14 | Fixed at 5 | Pause 3–9. Empty path 9–10. Test 10–11, block 10.5. Normal successes at 13, 15 | 3 / 2 / 4 | 15 |
| 5 | As 4, then 16, 18, 20 | Fixed later at 13 | Pause 3–9. Test 10–11 fails, block 10.5 as before. Pause 11–17 stops 12, 14, 16. Test 18–19 succeeds. Last return 21 | 2 / 3 / 7 | 21 |
| 6 first | Same five as 1 | Alternating fault, bad on odd jobs | No fixed repair. Crosses at 1, 5, 9, erased at 3, 7. Never two together, no pause | 2 / 3 / 0 | 9 |
| 6 second | Same five | Same alternating fault | Fourth result at 7 gives 2/4. Pause 7–13, block 8. No more work to test | 2 / 2 / 1 | 13 |
| 7 | Same five | Loose frame, still faulty as in 2 | Back to streak. Pause 3–9. Stop at 4, 6, 8. Order tick present from start. Plain / grey results at 4.5, 6.5, 8.5 | 0 / 2 / 3, all 3 substitutes | 9 |
| 8 shared | Two peacocks / photos at 0, 0.5 then lotus / price at 1 | Fixed before start. Slow only | New exact order. No fallback, no failures to start a timer. Both boards / workers busy at 1, refuse third. Return at 4, 6 | 2 / 0 / 1 | 6 |
| 8 reserved | Same three | Same slow work | One board / worker per path. Stop second at 0.5, lotus / price 1–2, first peacock / photo 0–4 | 2 / 0 / 1 | 4 |

In step 8 the bags arrive close together to show two boards occupied before any result exists. In the shared run the first reaches the press at 0.25, leaves at 3.75 and is back at 4. The second reaches the far end at 0.75, stays on its board until the press is free at 3.75, leaves at 5.75 and returns at 6. Both workers are likewise occupied while waiting. There is room for one waiting board there. No waiting at the near end. In the reserved run leave the second board visibly unused until 1. Keep the price / lotus return separate from the photo / peacock results. Neither replay counts a capacity refusal as a failure of the distant service.

## Types and days

These answer different questions. Choose a trip rule. A percentage also needs a window and a minimum number of results. Choose how many probes to allow. Fallback and bulkhead are companions, not breaker states. The three states are stages of one breaker, never three different breaker types. A repair or a manual administrative override is not another way to measure failures.

Each day is a separate example. Start closed with zero marks except where a row begins at the start of an existing six-second pause. For those rows show two earlier misses as the cause, outside today's counts. Unless otherwise stated the press stays as described throughout the row. Use a six-second pause on every trip. Freeze the example after its listed events, even if time remains on a new pause. Trips after the last arrival need no extra work. Show live **good / failed / stopped** totals as above. Tests use real arrivals and count once. A count of four means a full window of four finished jobs. A ten-second window counts every finish in the last ten seconds, with four required before deciding. In both cases open at half or more. Keep the full history below the smaller active count.

| Type and day | One idea | Workshop movement | Computer movement | Timing, invariant and totals |
|---|---|---|---|---|
| streak good | Two consecutive failures | Jaya marks two missing tails, shelves third | Two errors open the path at the switch, third denied at source | Arrive 0, 2, 4. Trip at 3, stop at 4. Freeze 4.25. 0 / 2 / 1 |
| streak bad | A good result breaks the run | Missing, full, repeated three times | Each photo clears the last error mark | 0 through 10 every 2. Count at 1, 3, 5, 7, 9, 11 is 1, 0, 1, 0, 1, 0. 3 / 3 / 0 |
| rate good | Half of four | Two misses separated by good tails still matter | Two errors among four meet 50% exactly | Step 6 second run, stop at 8. 2 / 2 / 1 |
| rate bad | Too few results | Three spoiled bags, fourth space stays empty | Three errors alone cannot trip this rule | Arrive 0, 2, 4. Freeze at 5. Show 3 of 3 failed and minimum 4 separately. 0 / 3 / 0 |
| slow good | A correct result can be late | Rush order. Mark prints taking over 2 seconds | Live page. Flag completed calls above 2 seconds | Arrive 0, 2, 6, 8, 12. Durations 1, 3, 1, 3. Finish 1, 5, 7, 11. Trip at 11. Stop at 12. Freeze 12.25. 4 / 0 / 1 |
| slow bad | Same limit on a quiet job | No rush on order, last bag still diverted | Nightly check still misses a photo | Same schedule and totals. Two slow marks, no service errors. Do not turn either slow call into a timeout |
| count good | Oldest mark displaced | Four marks fill. Fifth moves first good print out of the count | Results good, good, error, good, error | Arrive 0 to 8 every 2. At 7 only 1/4 bad. At 9 now 2/4, trip. 3 / 2 / 0 |
| count bad | No expiry by age | Two missing tails. Imran fixes the press. Two full tails | Idle time preserves old errors | Arrive 0, 2, 16, 18. Repair 14. Trip at 19 with both old failures still counted. 2 / 2 / 0 |
| time good | Marks age out | Jaya wipes the crosses while Imran fixes the frame | Each error rolls out after 10 seconds | Arrive 0, 2, 16, 18, 20, 22. Erase at 11, 13. Repair 14. At 23 last four good at 17, 19, 21, 23. 4 / 2 / 0 |
| time bad | Too little traffic | Four spoiled prints, never two marks together | Each error expires before the next | Arrive 0, 12, 24, 36. Finish 1, 13, 25, 37. Remove at 11, 23, 35, 47. Show clock advancing through gaps. 0 / 4 / 0 |
| one good | One test restores normal work | Imran fixes at 3. First tail complete | First success closes the breaker | Pause 0–6. Send 7, 9, 11. Test succeeds at 8. Normal at 10, 12. 3 / 0 / 0 |
| one bad | One lucky return | Frame slips again after one full tail | One success masks the next two errors | Same schedule. Close at 8. Count 1 at 10, 2 at 12, reopen. 1 / 2 / 0 |
| several good | Require two good tests | Second tail missing, next bag stays clean | One good reply leaves the test unfinished. Second fails | Pause 0–6. Send 7, 9. Stay half-open at 8. Open again at 10. Stop 11. Freeze 11.25. 1 / 1 / 1 |
| several bad | Quiet wait between tests | Repaired by 3. No second bag for a while | Half-open shows one of two successes through the gap | Pause 0–6. Send 7 and 18. From 8 to 18 no pending call, no artificial test. Close only at 19. 2 / 0 / 0 |
| fallback good | A permitted substitute | Pack clean bags under the tick, leave spoiled ones out | Fill three later spaces with local symbols | Step 7. No fresh distant result during pause. 0 / 2 / 3, three substitutes |
| fallback bad | Missing detail matters | Jaya holds up the plain bag against the required bird and puts it back | Compare grey symbol with the question “Blue or green?” No colour answer | Start in pause 0–6. One stop at 1. Show substitute at 1.5, mark requirement unmet at 3. Leave shelf / grey symbol visible until 6. 0 / 0 / 1, zero needs met |
| bulkhead good | Isolation | One peacock in flight. Other board free for lotus | Price worker returns first | Separate boards from start. Peacock / photo 0–4, lotus / price 1–2. 2 / 0 / 0 |
| bulkhead bad | Idle reserved capacity | Two peacocks at once, only first can go | First photo takes its worker, second gets a local error | Both at 0, lowest item number first. Separate entry positions. Idle second lane, first back at 4. 1 / 0 / 1 |

## Try it yourself

Reset the whole run after a control change. Start without a breaker and a repair at 13. Choose no pause, or a run of 1 or 2 failures. Only with a rule, offer a 2 or 6 second rest, initially 6. Choose repair at 5 or 13. Fixed: incoming work at 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20. Exact peacock / photo required. One real test after each pause. No substitution, no capacity conflict, no extra arrival at 10.5. The last arrival returns at 21 in all ten runs. Hold the results through 24. Keep controls available during the hold.

F is an actual bad return, G a good return, X an immediate local stop. Lowercase f or g is the one permitted test. Read one character per arrival, left to right. Each sent trip ends exactly 1 second after its arrival. In the last column count only X after the repair, when sending would have worked.

| Fixed at | Stop after | Rest | Eleven decisions | Good / failed / stopped | Stopped after fix |
|---|---|---|---|---|---|
| 5 | Off | — | F F F G G G G G G G G | 8 / 3 / 0 | 0 |
| 5 | 1 | 2 | F X f X g G G G G G G | 7 / 2 / 2 | 1 |
| 5 | 1 | 6 | F X X X g G G G G G G | 7 / 1 / 3 | 1 |
| 5 | 2 | 2 | F F X g G G G G G G G | 8 / 2 / 1 | 0 |
| 5 | 2 | 6 | F F X X X g G G G G G | 6 / 2 / 3 | 2 |
| 13 | Off | — | F F F F F F F G G G G | 4 / 7 / 0 | 0 |
| 13 | 1 | 2 | F X f X f X f X g G G | 3 / 4 / 4 | 1 |
| 13 | 1 | 6 | F X X X f X X X g G G | 3 / 2 / 6 | 1 |
| 13 | 2 | 2 | F F X f X f X g G G G | 4 / 4 / 3 | 0 |
| 13 | 2 | 6 | F F X X X f X X X g G | 2 / 3 / 6 | 2 |

For the longer fault, compare no pause with stopping at two and resting six. Seven wasted trips fall to three, but two useful trips are also blocked at 14 and 16. Shorten that rest to two to recover all four useful trips at the cost of a fourth failure. For the shorter fault, stop after two and rest two to keep all eight useful trips. Avoid a single “best” indicator. Let the learner compare the two costs.

## Facts checked

The following are official project documentation and source pages checked for this lesson. The tiny times, all-or-nothing two-test rule, thresholds, and order permissions are choices for these examples. They are not vendor defaults. The apps and workshop are illustrations. No named shopping site or manufacturer is claimed to use this setup.

| What the story relies on | Official page and point to check |
|---|---|
| Caller can reject without executing, choose which failures to count, and use a ratio with a minimum sample. A retry is a different decision. Probe success closes and failure opens again. A call after the wait can trigger the half-open transition | [Polly circuit breaker guide](https://github.com/App-vNext/Polly/blob/main/docs/strategies/circuit-breaker.md), state diagram, sampling options, failure handling and half-open behaviour |
| Count failures in a row. A success resets the consecutive failure count. The threshold is selectable | [Sony gobreaker settings and counts](https://github.com/sony/gobreaker/blob/master/README.md) and [counter implementation](https://github.com/sony/gobreaker/blob/master/v2/counter.go) |
| Open refusal, limited test calls, rejection when the test allowance is full, another full open interval after one failed probe, closing after the required successes | [Sony gobreaker state transitions](https://github.com/sony/gobreaker/blob/master/v2/gobreaker.go), admission and result handling. This explains the specific one-test and two-test policies here |
| Rate at or above threshold, a slow call strictly over the time limit, minimum completed calls, last N calls versus last N seconds and waiting for sufficient test results | [Resilience4j CircuitBreakerConfig API documentation](https://github.com/resilience4j/resilience4j/blob/master/resilience4j-circuitbreaker/src/main/java/io/github/resilience4j/circuitbreaker/CircuitBreakerConfig.java), threshold, half-open and sliding window sections. Our time strip uses whole-second completions |
| A substitute can be supplied after selected failures. It is separate from the breaker | [Polly fallback guide](https://github.com/App-vNext/Polly/blob/main/docs/strategies/fallback.md), substitute value example. Here the fallback wraps the breaker and handles only local breaker refusals |
| Reject new work when a compartment is full. Separate pools isolate work | [Resilience4j bulkhead API](https://github.com/resilience4j/resilience4j/blob/master/resilience4j-bulkhead/src/main/java/io/github/resilience4j/bulkhead/Bulkhead.java) and [Hystrix thread pool documentation in source](https://github.com/Netflix/Hystrix/blob/master/hystrix-core/src/main/java/com/netflix/hystrix/HystrixThreadPool.java). The picture uses two one-worker pools with no admission queue in the reserved run |
| One timeout limits a wait, and a retry repeats the same action | [Polly timeout guide](https://github.com/App-vNext/Polly/blob/main/docs/strategies/timeout.md) and [retry guide](https://github.com/App-vNext/Polly/blob/main/docs/strategies/retry.md). Ending a wait does not prove the distant work stopped |

## Writer check

### How long and how deep

- Every step has 52–69 English words per view. The first step gives the people jobs and a target. “Jaya checks the prints. Imran keeps the printing press running. Each bag should get a peacock with a big, wide tail.”
- The 18 days have 37–46 English words per view. Each row in the day table ties the trigger to the outcome. For example, “The breaker stays half-open because it needs two real calls to succeed. Only the next good reply lets it close.”
- Gain, cost and choice take 12–16 words each. For example, “A short window can lose results too quickly to reach the minimum number of calls.” The time bad day shows why with 12 seconds between calls.
- The nine everyday examples leave the workshop for a dosa stall, fruit market, school running track, cricket practice, village rain gauge, cycle stand, sweet stall, wedding lunch and bank. “At a bank, one counter handles pensions while another handles deposits, so a long deposit queue cannot take both.”
- The two languages were checked for the same counts and outcomes. The exercise table was recalculated for all ten choices, including the first eligible arrival after each expiry.

### Is the story good?

1. **Retellable.** “Where is the tail?” gives the learner one feature to look for all the way to “Then out comes a peacock with its whole tail!”
2. **Same people and place.** “Watch both ends of the table.” Jaya decides at one end and Imran fixes the frame at the other. Later orders change the work at that table.
3. **Familiar setting.** “At a cloth bag workshop in Tiruppur, Jaya checks the prints.” Putting aside clean cloth before risking another print is the decision being taught.
4. **Problem first.** “Five bags go in. All five come back spoiled.” The two crosses appear only in the replay.
5. **One idea leads to the next.** “Two more bags still go on the shelf” after the fix raises the question of testing. “The tail is missing again” explains the second rest. The step table follows this through the alternating fault, substitute and reserved capacity.
6. **Visible evidence.** “Another bag arrives while she waits. Onto the shelf it goes.” At 10.5 the test is still on its round trip. Every step and type row names a movement, a result and its timing for the Builder.
7. **Same mechanism.** “A call that comes while the test is running gets an error here.” Just like the bag at 10.5, that call never crosses the table. A grey symbol and a clean plain bag both leave the two failures unchanged.
8. **Distinct problem.** “Jaya sends a fresh bag every 2 seconds while Imran looks for the fault.” The same presses and pace can handle all the work after repair. The loss comes from sending different jobs into a known fault.
9. **Spoken Tanglish.** “Mudhal paiya paaru. Thogaiya kaanom!” gives the learner the same surprise as the English. Jaya and Imran get respectful verbs. The breaker “open aagudhu”.
