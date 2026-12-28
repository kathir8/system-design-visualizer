# Review of connection-pool

Version: 2d6e991536

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | One hook, a check in the list, a rope tied and pulled up again for each customer. The bar for the rope is always longer than the bar for the bangles, 8 s and 4 s after two customers. |
| step 2 | WRONG | The six hooks fill and people are sent away with "No hook is free!", as the words say. But on the phone (320 and 360 px) the "Who?" and tick boxes lie on Raju's face about 20% of the time, up to 2 s without a break. For example with ropes at hooks 1 and 2, the boxes at hooks 3 and 4 hide his whole face. In Computer view the same boxes hide the two cores, also at 1366 px. |
| step 3 | OK | Three ropes stay, "Ropes tied today: 3" never changes, and nobody waits or leaves. |
| step 4 | OK | The van comes, a line forms, and each rope that comes back goes to the next one. The line ends and nobody leaves. |
| step 5 | OK | Six ropes, one basket goes from about 2 s to 8 s, and the line grows from about 1 to 9. After going back to three ropes it is 2 s again and the line gets shorter. |
| step 6 | OK | Three ropes are lost one after another, then nobody is served and people leave. After the rule the ropes come back, and later bad slips lose no rope. |
| step 7 | OK | Loose ropes look the same from below, fall down, and three leave with nothing. With the rule nobody is lost. Small: on the phone the "Who?" box at the middle hook touches the side of Raju's face. The fix of step 2 should cover it. |
| step 8 | OK | The third shop gets no rope and its customer leaves. With two ropes for each shop, all three are served. |
| step 9 | OK | Raju and his brother, 2+2+2 ropes, all lines move and nobody leaves. A thin rope often hangs in front of a face, but both people can be recognised. |
| own good | OK | Three own ropes, nobody waits, nobody leaves. |
| own bad | OK | Shop 3 has a line of 5 to 7 and people leave, while the ropes of shops 1 and 2 hang free. |
| shared good | OK | The ropes go to the shop that needs them, at most two wait, nobody leaves. The cords cross no name. Small: a flying card passes behind the name "Shared pool", which stays readable. |
| shared bad | OK | Shanthi goes home, or the pool stops. The ropes hang free, but nobody gets one and people leave. |
| session good | WRONG | The words say that Shanthi calls "Take the note off!" when the customer leaves, and that the pool clears the setting when the app logs out (Tanglish: right after the logout). In the picture she calls while the customer still stands there with the rope, and the note is gone before the customer goes. The customer leaves 1.1 s after the call starts (10.4 and 11.5 s, 21.6 and 22.7 s). The same in Computer view. |
| session bad | OK | Customers think and keep the rope, a short line waits, and people leave. |
| transaction good | OK | Nine customers share three ropes, most of them think, and nobody leaves. |
| transaction bad | OK | The note 2.6 stays on the rope and others get the wrong size. In Computer view "Madurai" stays and "Wrong data" comes. 12 right and 12 wrong. |
| statement good | OK | Short slips, the line moves fast, and nobody leaves. |
| statement bad | OK | Who has two slips hears "One slip only!" and leaves with nothing. One slip works. |
| fixed good | OK | The bus finds three ropes ready, everybody is served, also with the second bus. |
| fixed bad | OK | One rope, the line grows to 8 or 9, and people leave while Raju has a free hand. |
| grow good | OK | One rope, then two and three while more people come, and one again in the evening. Nobody leaves. |
| grow bad | OK | The bus comes, new ropes are tied too late, "Beep!", and two leave with nothing. Small: these two walk off to the left, away from their bus. |
| try it | WRONG | 1. With 14 people in 10 seconds and the 3 ropes that are set at the start, after turning the pool on, the message changes without end between the red "The ropes are enough. Only the line from before must still be served" (2.4 s) and the green "All good" (0.4 s). I counted 29 changes in 40 s. "All good" cannot be read, and there is no line from before any more. After a lost rope at 12 people it does the same for a while. 2. Pool off, 24 people, then only 2: "New ropes take too long for this crowd" stays for 14 to 15 s. The last customer is sent away after 2 s, so it is false for about 12 s. 3. On the phone the "Who?" and tick boxes hide Raju's face, as in step 2. |
| story | OK | One story from start to end with the same people. The problem comes before the solution, and each step has one new idea. |
| english | OK | Short sentences and simple words. The technical words come after the idea. |
| tanglish | OK | Sounds like a friend, technical words stay in English, and people get the respectful form. |
| facts | OK | Compared with the documentation of PgBouncer, PostgreSQL (100 connections), Kubernetes, ADO.NET and rxjs. No wrong fact found. |
| code | OK | Node.js and JavaScript ran as copies on localhost: 200, 404, and 503 with Retry-After, also with 700 requests at once and without a leak. C#, Angular, PgBouncer and Kubernetes never ran and were only read against the documentation. The addresses and the notes agree. |
