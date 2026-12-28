# Review of connection-pool

Version: db1e29ada4

Round 2. Every step and every day was captured on the live page at 320, 360 and 1366 px in both views, one picture every 1.5 seconds, with no browser errors.

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Bell, "Who is it?", the list, the rope, then the slip and the bangles. The Rope bar grows about twice as fast as the Bangles bar, as the words say. Nothing covers Raju's face |
| step 2 | OK | Six hooks fill, "No hook is free!" comes and some leave red. The "Who?", "Login" and tick boxes now hang below the window. Raju's face and the cores stay free, and the boxes hide no number, bell or sign |
| step 3 | OK | Three ropes stay all day, "Ropes tied today" stays 3, the same ropes are used again, nobody leaves |
| step 4 | OK | The van comes, three ropes are busy, a line waits and is soon gone. Nobody leaves |
| step 5 | OK | With six ropes one basket goes from about 2 to about 9 seconds and the line grows. Back with three ropes it is 2 seconds and the line gets shorter |
| step 6 | OK | One rope after the other becomes "Lost" on a pole, then nobody is served and people leave red. With the rule every rope comes back |
| step 7 | OK | The clock runs, the ropes come off the hooks, a pulled rope falls and people leave red. With the rule a new rope is tied and nobody more leaves. The box is free of the clock and of Raju's face |
| step 8 | OK | Two shops hold all six ropes and shop 3 loses its customers. Then 2+2+2, and shop 3 is served too |
| step 9 | OK | Four hands, three full shops, the same six rope numbers all the time, nobody leaves. Both brothers now stand in front of the ropes, and their faces are free |
| own good | OK | Three ropes beside the helpers, each slip goes up at once, nobody waits or leaves |
| own bad | OK | The ropes of shops 1 and 2 hang nearly still. The line in shop 3 grows and people leave red |
| shared good | OK | All slips go through Shanthi's stand, most are from shop 3, three ropes serve all three shops, nobody leaves |
| shared bad | OK | "Gone home" or "Stopped": the ropes hang still, Raju has nothing to do, and people leave in all three shops |
| session good | OK | Measured in every round: the customer leaves, at that moment Shanthi calls, 1.1 seconds later the note is gone and only then the rope is free. This is the order of the words in English and Tanglish |
| session bad | OK | Three thinking customers hold three ropes, Raju is nearly idle, others wait and leave red |
| transaction good | OK | The rope goes from customer to customer while the others think. Two slips go up on the same rope. Nobody leaves |
| transaction bad | OK | The note stays on the rope, and "Wrong size" or "Wrong data" comes for others and for the first customer. The wrong ones are counted |
| statement good | OK | One slip, one answer, next person. The long row gets its answers with three ropes, nobody leaves |
| statement bad | OK | People with two slips hear "One slip only!" and leave red. The small questions get through |
| fixed good | OK | Three ropes are ready in the quiet time. When the bus comes nobody waits for a new rope |
| fixed bad | OK | One rope, five free hooks and a free hand. The line grows to nine and people leave red |
| grow good | OK | One rope, then two, then three, never more. In the evening one again. The box hides nothing |
| grow bad | OK | The bus comes, two more ropes are tied too late, "Beep!", and the two who give up now go back to their bus. Later one rope, and the next bus brings the same |
| try it | OK | Live with five plans, and 300 random runs with changes at any moment. No message changed again in under 3 seconds except after a click or a lost rope, "All good" never stood beside trouble for a second, and 14 people with 3 ropes no longer flicker. After a smaller crowd the red message ends at most about 3 seconds after the last one was sent away, which does not mislead |
| story | OK | One story with the same people from start to end, the problem comes before the solution, and each step has one new idea |
| english | OK | Short and simple. The two new messages are clear, and true when they are shown |
| tanglish | OK | Sounds like a friend, with the respectful form for people. The two new messages say the same as the English ones |
| facts | OK | Connection limit, leak, timeout, dead connections, pool size and the three pooling modes agree with the documentation of PostgreSQL and PgBouncer |
| code | OK | Samples and notes did not change since round 1. Node.js and JavaScript ran then as local copies and worked. C#, Angular, PgBouncer and Kubernetes were read line by line against the documentation and never ran |
