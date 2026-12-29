# Review of http

Version: aba89403a4

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Three children with three different bubbles. The shopkeeper says "What?", the book stays empty, all go home with nothing. Phones: "No answer". |
| step 2 | OK | All bring the same slip. The book fills line by line to 5, each home gets a tick, then a new day with an empty page. |
| step 3 | OK | The slip fills one line at a time (NEW, Order book, From Home 1, list), the yellow line is the one being written. The child leaves only with a full slip. |
| step 4 | OK | The reply fills in: Done or 201 Created, then the note, then the order with its number. |
| step 5 | OK | Home 1 gets a tick (200), Home 2 "Not in the book" (404), Home 3 "Shop trouble" (500). Only line 3 is stained. |
| step 6 | OK | NEW writes a line, SHOW changes nothing, CHANGE makes it 5 kg in yellow, CANCEL takes it out. |
| step 7 | OK | With the name the reply is Done (200). Without it "Who are you?" (401). |
| step 8 | OK | Five homes send slips at the same time, some only read and some change 1 kg to 3 kg. Every home gets a tick. |
| get good | OK | The book never changes and every home gets its tick. |
| get bad | OK | A line of 3 to 4 waits at the shop for the same unchanged order. |
| post good | OK | Each slip adds one numbered line up to 5, then a new day. |
| post bad | OK | The reply is lost ("Got nothing"), the same slip goes again, and Rice 2 kg stands in the book twice. |
| put good | OK | After sending again there is still one order, Rice 5 kg and Sugar 1 kg. |
| put bad | OK | The slip has only Rice 5 kg, so the sugar is gone from the order. |
| patch good | OK | Only the rice changes to 5 kg, the sugar stays. |
| patch bad | OK | "+1 kg" sent again after a lost reply: 2, 3, 4 kg. |
| delete good | OK | A red line goes through order 2 only. Orders 1 and 3 stay. |
| delete bad | OK | The thought says order 2, the slip says order 1, so order 1 is gone. The next SHOW gets 404. |
| single good | OK | One child, one trip after the other, all arrive. |
| single bad | OK | The second child waits at home until the first is back from the slow shop. |
| line good | OK | Six go behind one another on one road, nobody waits for a reply first. |
| line bad | OK | The first child on the way back falls, and all behind stop. |
| lanes good | OK | Each has its own lane. Rice comes late, the others pass. |
| lanes bad | OK | The gate is closed, "Blocked". They turn back and use the single road. |
| try it | OK | The message after sending ("You sent the slip. Now wait until your child brings the reply home." / "You sent the request. Now wait until the response arrives.") is true on the way there, at the shop and on the way back with "Done" or "201 Created". Watched at 320, 360 and 1366 px, in both views and both languages. It stands about 4 seconds, then the message of the answer comes and stays. |
| story | OK | One story, the grocery slip, from the mixed-up message to the day before Pongal. The problem comes first. |
| english | OK | Short, simple sentences. The new message for the wait and the clinic with one doctor in "In real life" are clear, and each type has a daily-life place outside the story. |
| tanglish | OK | Same meaning, numbers and conditions as the English, also in the new message for the wait and in the clinic example. |
| facts | OK | 204 has no body; PUT and DELETE are idempotent although the second DELETE may answer 404 (MDN). 401, 404, 409, 500 are used correctly. |
| code | OK | Node.js and JavaScript ran together: 201, 200, 204, then 404, 400, 405. C#, Angular and the DevOps samples did not run, I read each note beside its line. |
