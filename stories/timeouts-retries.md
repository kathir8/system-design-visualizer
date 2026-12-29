State: written
Round: 2

# Timeouts and retries

## The story

At a village kabaddi ground, Meena captains Red and stands with the captains of Blue and Green by the rope opposite Ravi, the match organiser.
A drum swallows Ravi’s answer about which court to use, and Meena is still listening when the others start warming up.
She learns to ask again, but when all three shout together even longer breaks fail until separate dice rolls spread their calls apart.

Use **Ground** and **At the ground**. Stay beside the rope. The travel app reads a platform number for an existing train ticket. Each scene replays the same few seconds with one change, with a fresh empty answer space. No court or booking changes. Unlike Idempotency, nothing is ordered twice. Unlike Polling, a good answer ends the job. Unlike Rate limiting, no gate counts requests. The lost warm-up and the repeated clashes are the problems here.

## Shared picture and arithmetic

Keep the same three columns even for a solo try. Meena / Phone 1 on the left in red, Blue / Phone 2 in the middle, Green / Phone 3 on the right. The names Red, Blue, Green identify the teams. Ravi’s list / server records map them / three distinct train numbers to 2, 1, 3 respectively. A caller can see only their own answer once received. Keep the source visible to the learner. Each phone has one ticket from the start. The reminder opens it unless a lookup still blocks the screen. In steps 1 to 4 the two idle lanes already have their numbers. For the missing field in step 4, show the empty train number in the lookup form separately from the existing ticket. The whistle starts stretches in place.

On a 380 by 460 picture reserve the upper right 100 by 125 for player controls. Put the list and Ravi / server at upper left, a single elapsed clock alongside, then three separate paths below y 130, centred at 65, 190 and 315. Use separate outgoing and returning tracks within each column. Below them keep one row for each caller’s remaining wait or gap and one for the result. Fit names within 110 units. On wide screens run three rows left to right with the receiver below the controls. Show a clash by breaking up three separate speech bubbles / requests at the receiver. Keep the last outcome and a history of try marks under each caller, at most five marks each. No sound needed. Check actual text widths when building.

All times below are seconds from the first send. Nobody waits at the start. Normally allow 2 per try, starting at send. Outbound takes 0.5, lookup 0.5, reply 0.5. Thus a solo answer takes 1.5. A drum / broken return path hides the reply during the last leg only. Show the answer leaving even when lost. An expired try cannot accept a late reply. Stopping a wait never erases work already done.

For the storm use a deliberately tiny receiver as stated in step 5. Three simultaneous arrivals overload it for 0.5, then it recovers with all three unanswered. Show that busy interval on every wave. There is no waiting line. One arrival every 2 seconds is comfortably below one lookup per 0.5 seconds. No other arrival spacing occurs in the group scenes. Three original calls plus six extra calls make nine, with zero useful answers. Waits and gaps belong to the caller. Count sends at departure, retries only after the first send in each column, and answers only on timely receipt. Stop on success, a missing field, the attempt cap or the total deadline, whichever applies first. Use ticks of 0.05 or finer. Hold every result for 3 seconds after the last event, including late replies, before resetting everything.

## Steps

| Step | New idea | At the ground | In the computer | Must stay true |
|---|---|---|---|---|
| 1 | An open wait blocks the next thing | Only Meena asks at 0. Drum covers “2”. Whistle at 5, two stretch | Lost reply, reminder at 5, two tickets open | No retry or end to the first wait. Still spinning at 8 when the replay ends |
| 2 | Bound one wait | Same drum. At 2 Meena lowers her hand. At 5 all stretch | Stop spinner at 2. Open all tickets at 5 | Source sent 2 at 1. No received number. Keep the question mark |
| 3 | A safe second try | Drum stops at 1.75. Ask at 0 and 2. Write 2 at 3.5 | Lost first reply, same read twice, one ticket | Two sends, one answer, source unchanged. Keep the 5 second cue |
| 4 | Fix missing input | Blue alone leaves the team name empty. Ravi asks which team. Blue checks the blank | Phone 2 omits train number. Error comes at 1.5 | One send, no retry. Keep the empty field visible through the whistle |
| 5 | Retries feed a storm | All three now have names. Shouts at 0, 2, 4 | Three full waves. Counts 3, 6, 9 | End waits at 6. No fourth try or filled space |
| 6 | Doubling gaps | All call at 0, 3, 7 | Wait 2 each time, gaps 1 and 2. Last timeout at 9 | Same nine sends and zero answers. The gaps begin only at 2 and 5 |
| 7 | Jitter separates tries | Clash at 0. After timeout and gap of 1 show rolls 1, 3, 6 at 3 | Same fixed example of independent random draws. Send again at 4, 6, 9 | Replies 5.5, 7.5, 10.5. Six sends. Keep a small pair of matching picks in Computer view only as a possible alternative, separate from actual history |
| 8 | One total deadline | Repeat 7 with whistle at 8. Green puts away the die | Deadline stops all remaining work on the phones | Five sends. Two replies by 7.5. Green would send at 9. No send at or after deadline |

## One clock for every cue

The whistle / reminder stays at the same point in the match / trip. Reset elapsed time to zero at each replay’s first question. Starting 6 seconds earlier in step 5 changes the time available from 5 to 11. Starting 3 seconds later in step 8 leaves 8. Show the remaining time from the start. The cue only ends an unfinished wait once the captains / phones adopt it as a hard stop in step 8. The clock in step 1 keeps running through the cue.

| Step | Drum / return path | Whistle / reminder | Other times and replay end |
|---|---|---|---|
| 1 | Loud / broken from 1 until 1.75, cancelling receipt at 1.5 | 5, only the two idle lanes switch | First lane still waiting at 8 |
| 2 | Same 1 to 1.75 | 5, all switch | First lane stops at 2. End 8 |
| 3 | Same 1 to 1.75, quiet for second call | 5, all switch | 2 + 1.5 = 3.5. End 8 |
| 4 | Already quiet / restored as in the end of 3 | 5, all switch | Missing field reported at 1.5. End 8 |
| 5 | Quiet / working, names clash at receiver | 11, earlier start, all switch | Last wait ends at 4 + 2 = 6. End 14 |
| 6 | Quiet / working, same collisions | 11, keep earlier start | Last wait ends at 7 + 2 = 9. End 14 |
| 7 | Quiet / working, only first calls clash | 11, keep earlier start | Last reply at 2 + 1 + 6 + 1.5 = 10.5. End 14 |
| 8 | Quiet / working, only first calls clash | 8, later start, all switch | Second reply at 7.5. Last caller still has 1 second of gap left at 8. End 11 |

## Types

These are separate close-ups. Only total and hint need the whistle / reminder, at the times in their rows. Others isolate a wait or a gap before warm-up, without a scheduled cue. Keep the drum silent unless a row names it. On the solo loss days it covers replies from 1 until the listed end. For pool the occupied connection carries a photo. For write the two pieces carry the question itself. In hint bad show the ticket at the reminder, not the moment of the 503. For the first four, isolate the named part of the trip starting at time 0. The clock for a piece starts afresh for each piece. Then compare the two wider clocks. Finally vary the gap. Jitter can modify a gap, and a suggested wait only applies when supplied. All examples below stop at the final listed try even when the trouble continues.

| Type and day | Idea | Ground | Computer | Always true |
|---|---|---|---|---|
| pool good | Borrow | Blue releases the megaphone at 1, Meena takes it | One shared connection released and acquired | One owner at most, wait under 2 |
| pool bad | Busy | Blue holds it until 3 | Give up at 2 | No question sent even after release |
| connect good | Establish contact | Wave answered at 1 | Connection opens at 1 | Question starts only after contact |
| connect bad | Late contact | Stop at 2, Ravi waves at 3 | Stop opening at 2, late signal at 3 ignored | No question sent |
| write good | Time each send | “Red” then “Court?” | Two pieces sent at 1.5 and 3 | Each takes 1.5, under 2 |
| write bad | Stalled send | Cough after “Red” | First piece at 1.5, second stuck | Stop at 3.5 with only first sent |
| read good | Time each receive | “Court” then “2” | Pieces arrive at 1.5 and 3 | Total exceeds 2 but neither gap does |
| read bad | Stalled reply | List falls at 1.5, “2” at 4 | Second piece late | Stop at 3.5, never complete |
| attempt good | Fresh wait | Drum as step 3 | Retry at 2 | One answer at 3.5 |
| attempt bad | Too short | Listen for 1 at 0 and 2, pause 1 between tries | Both reads take 1.5 | Late at 1.5 and 3.5, neither counted |
| total good | Enough time | Step 7, whistle at 11 | Ticket view at 11 | Three answers before 11 |
| total bad | Gap cut short | Step 8 | Same deadline of 8 | Two answers, Green never retries |
| now good | Brief loss | Step 3 | Send at 0, 2 | No added gap, one answer |
| now bad | Longer loss | Drum through 4 | Return path down through 4 | Same two sends, zero answers |
| fixed good | Steady gaps | Drum ends at 7 | Return path restored at 7 | Sends 0, 4, 8. Answer at 9.5 |
| fixed bad | Same rhythm | Three shouts at 0, 4, 8 | Three waves | Nine sends, stop at 10, zero answers |
| linear good | Add 1 | Drum ends at 11 | Return path restored at 11 | Starts 0, 3, 7, 12. Answer at 13.5 |
| linear bad | Just too soon | Drum ends at 14.5 | Return path restored at 14.5 | Same four starts. Last wait ends at 14. No fifth try |
| double good | Cap the gap | Drum ends at 18 | Return path restored at 18 | Starts 0, 3, 7, 13, 19. Answer at 20.5 |
| double bad | Still in step | Three voices each time | Five waves on that same schedule | Fifteen sends, zero answers, stop at 21 |
| dice good | Spread | Step 7 | Step 7 | All three answers by 10.5 |
| dice bad | Ties possible | All roll 3 | All pick 3 | Two waves at 0 and 6. Stop at 8, zero answers |
| hint good | Follow advice | Ravi shows three fingers at 1.5 and opens list by 4.5 | 503 received at 1.5, wait 3, send at 4.5 | Answer at 6, total allowance 8 |
| hint bad | Respect end time | Whistle at 3.5 | Same advice at 1.5, only 2 left | Skip retry, never shorten advised wait |

## Try it yourself

Replay from zero on any change. Three simultaneous starts, at most two attempts each. Keep all controls available. Choose 1 or 2 seconds per try, equal gaps of 1 or the same gap plus the example dice rolls 1, 3, 6, and a total of 8 or 11. Default 2, equal, 8. Reuse the same draws to compare like with like. The bad dice day separately shows that luck can fail.

| Per try | Gap | Total | Second sends | On-time answers |
|---|---|---|---|---|
| 1 | Equal | 8 or 11 | 2, 2, 2 | 0, clash |
| 2 | Equal | 8 or 11 | 3, 3, 3 | 0, clash |
| 1 | Dice | 8 | 3, 5 | 0, both late. At 8 the deadline wins the tie with Green |
| 1 | Dice | 11 | 3, 5, 8 | 0, replies at 4.5, 6.5, 9.5 are late |
| 2 | Dice | 8 | 4, 6 | 2, Green still waiting for 9 |
| 2 | Dice | 11 | 4, 6, 9 | 3, last reply at 10.5 |

At the end show attempts, retries, timely answers and elapsed time. Hold the outcome at least 3 seconds after the whistle or reminder. Use the counts and visible missed replies to distinguish the fixes. Spread simultaneous tries, raise the short wait to 2, then allow 11 for all three. No promises while the clock runs.

## Facts checked

The times, train numbers, overload threshold and dice outcomes are teaching examples. No claim about a railway’s implementation. The one-piece response in the story has no earlier headers. Real libraries differ in which parts their timers cover.

| Checked fact | Official page |
|---|---|
| Waiting holds resources. Short timeouts cause extra attempts. Short failures can clear. Retries add load and may repeat effects. Cap exponential pauses, bound tries and add randomness to reduce simultaneous arrivals | [AWS Builders’ Library, Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) |
| Retry a rare temporary fault immediately or delay. Stop on lasting errors. Work may succeed even when the reply is lost | [Microsoft Azure, Retry pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry) |
| Waiting to borrow, connect, send a chunk and receive a chunk are separate limits | [HTTPX, Fine tuning the configuration](https://www.python-httpx.org/advanced/timeouts/) |
| Per-try timeout before a response starts and a wider route timeout. Envoy’s route timer starts once the downstream request is received. Our outer clock is at the phone | [Envoy, route timeouts](https://www.envoyproxy.io/docs/envoy/latest/faq/configuration/timeouts) |
| Constant, linear and exponential delays, maximum delay, jitter, checking a prior result before retrying | [Polly, Retry delay calculation and options](https://www.pollydocs.org/strategies/retry.html) |
| A 503 can suggest a wait. Retry-After can be a date or seconds from receipt | [RFC 9110 section 10.2.3](https://www.rfc-editor.org/rfc/rfc9110.html#section-10.2.3) |

## Writer check, round 2

### How long and how deep

- Both views of the eight steps run from 45 to 65 English words. Step 1 introduces everyone before the first call. “Meena is the captain of Red. The other two captains lead the Blue and Green teams.” Ravi runs the matches and holds the list.
- Each day in both views takes 36 to 47 words. For example, “The photo takes 3 seconds to finish. The next task waits only 2 seconds for the shared connection. It stops before it can send anything.” The type table gives the cause and observable end for every pair.
- Gain, cost and choice have 12 to 16 words each. For example, “The cap limits each gap, so you still need a separate limit on tries.” A longer rest and a shared instant of failure can coexist.
- Each everyday example leaves the ground. In order they visit school, a tea stall, a post office, a music lesson, an apartment door, a railway station, a vegetable market, a clinic, a bedroom at home, a bus stop, a picnic and a bakery. “At a clinic, a nurse pauses for the same few seconds between calls for a missing patient.”

### Is the story good?

1. A child can retell the central surprise in step 6. “But look at their mouths. They still open together!”
2. The four people stay by the rope. Even when time runs out, “All three start warming up.” Keep the quiet captains in place on solo days.
3. A village kabaddi meet gives the caller a real reason to hurry. “At 5 seconds the warm-up whistle blows.”
4. The loss comes first. “Blue and Green start stretching. Meena is still listening.”
5. A bounded wait leads to another try, a missing name rules one out, and three voices expose the danger. “Ravi gets longer breaks” leads directly to the dice and then the last clock.
6. Each outcome has a visible cause in the step and day tables. “Green is still counting when the whistle blows.” Keep the last second visible beside the blank.
7. Both views use the same three departure times after the clash. “The server finishes each request before the next one arrives.” Each 1.5 second trip fits even the shortest 2 second spacing.
8. The first loss costs warm-up time. The later problem is “Nine calls and three blank spaces when the whistle blows!” Reading one number again changes no order and creates no duplicate purchase.
9. The spoken question “Adhe kelviya thirumba kettaa Ravi-ku team peru eppadi theriyum?” leaves the missing name for the learner to spot. The dice use “number” in everyday speech.
