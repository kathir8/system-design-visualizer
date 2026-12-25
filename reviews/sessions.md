# Review of sessions

Version: 5cda114a1e

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | One counter, all counts in one head, Anu 1 and Ravi 2 at the start like the text. In 150 seconds 22 free teas and none lost. Computer view shows memory, carts and "Bought!". |
| step 2 | OK | Each time Ravi has two teas a new tea master with another shirt and an empty head comes. Ravi gets a red card, never a free tea. 6 free, 14 lost in 150 seconds. |
| step 3 | OK | Two heads, each with only a part of the counts. Nobody gets a free tea: 0 free, 43 lost in 150 seconds. |
| step 4 | OK | Watched for 240 seconds: Counter 2 closed 7 times (9, 42, 75, 108, 141, 174, 207 s). Each time 3 counts were in that head, and exactly 3 counts were lost at Counter 1. Then Counter 2 opens again with a new shirt and an empty head, as the new last sentence says. |
| step 5 | OK | Heads show "Nothing", all counts are in the book, and any counter finds them. 40 free, none lost. |
| step 6 | OK | Counter 2 closes and opens again with a new shirt, its people go to the other counters. 36 free, none lost. |
| step 7 | OK | The card moves with each person, there is no book, and any counter reads the card. 40 free, none lost. |
| step 8 | OK | Few people first, then more people and more counters, then fewer again. The book keeps all counts: 24 free, none lost. |
| head good | OK | One counter, four people, every count in one head. 29 free, none lost. |
| head bad | OK | Three heads, each with only its own teas. "Who are you?" and red cards: 0 free, 43 lost. |
| same good | OK | Each counter always has the same two people. 43 free, none lost, nobody waits. |
| same bad | OK | The counters change one after the other, with new shirts and empty heads. People stay with their own counter and lose counts at every change: 5 free, 33 lost. |
| copy good | OK | A small arrow runs to the other counter after each tea. Counter 2 closes, and Counter 1 already has all counts: 29 free, none lost. No error in the browser console at 1366 and 360 wide. |
| copy bad | OK | Four counters, "Telling..." or "Copying..." again and again, arrows in both directions, the same counts in all heads. None lost. No error in the browser console any more. |
| book good | OK | Counters change shift one after the other, the book stays. 34 free, none lost, longest wait 5.6 seconds, and the text now says that you wait a moment. |
| book bad | OK | After the book is gone, all six people stand at the three counters and nobody gets a tea. The counters are open and red lines go to the empty place. |
| card good | OK | Counter 2 closes, people show the same card at another counter. 35 free, none lost. |
| card bad | OK | Mani has a full card with a red edge every time and gets a free tea every time. In Computer view it is a signed note for a gift, and the server says "A gift!". |
| try it | OK | 1500 random learners: no message contradicts the picture. With copies and only one open counter it now says that there is not much to see and asks for more counters. A message changes faster than 2.5 seconds only when the learner clicks again. No console error. |
| story | OK | One tea shop, the same people, one new idea in each step, and the problem comes before the solution. Step 4 now stays true for the whole time. |
| english | OK | I read all text again, the changed sentences too. Short sentences and simple words. |
| tanglish | OK | I read all text again. It sounds like a friend, people get the respectful form and machines do not. The changed words in steps 4, 7 and 8, book good and quiz 4 are fine. |
| facts | OK | Sticky sessions, replication, shared store and signed tokens are explained correctly, also that a signed token can be read and can be used again. |
| code | OK | I ran all 5 Node.js and all 5 C# backend samples on two ports, with curl as in the "Try it" line, and copy with OTHERS=http://localhost:... too. Head and same give two separate carts. Copy, book and card give one cart on both servers. The first copy was right in 12 of 12 Node.js runs and 6 of 6 C# runs. Angular, NGINX and Kubernetes I only read. |
