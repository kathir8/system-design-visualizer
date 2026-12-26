# Review of sharding

Version: bf96ada623

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | One counter, the line grows to 14 and the first person gives up at 12.2 s. 48 give up in 120 s, and the text says that people leave. |
| step 2 | OK | Same number of people as step 1, and each one takes exactly half the time, so the line is 5 or less in 120 s. The shelf with 18 places is full, and 45 people are sent away with their bag in 120 s, as the text says. |
| step 3 | OK | Bags lie on any shelf, and people ask 2.01 counters on average. The line stays at 7 or less, and nobody is lost in 10 minutes. |
| step 4 | OK | The number decides the counter, and everybody asks only one. The line stays at 6 or less, and nobody leaves with nothing. |
| step 5 | OK | The tokens go 41, 42, 43, and all of them belong to Counter 3. Its line reaches 13, its shelf is full from 13.5 s and people give up from 19.5 s. Counter 1 and Counter 2 have at most 1 person in the line. |
| step 6 | OK | The new bags are shared 45, 45 and 45 in 120 s, with lines of 4 or less. |
| step 7 | OK | Three helpers go to all three counters, and each shelf is searched until the red bag is found. The lines stay at 4 or less, and nobody leaves with nothing. |
| step 8 | OK | More people come: about 4 wait at the start of a round, and 8 before Counter 4 opens (11 in the first round). Then 20 of 29 bags must move, helpers carry them, and the lines wait. When Counter 4 closes, the bags move again. Nobody leaves with nothing in 30 minutes, at 60 and at 144 pictures a second. |
| step 9 | OK | Four counters get 59, 59, 59 and 58 new bags in 120 s. Everybody asks only one counter, and nobody is sent away in 10 minutes. |
| range good | OK | The guide with the flag gives and gets all four bags at one counter. The lines stay at 4 or less. |
| range bad | OK | Every new number belongs to Counter 3: line 13, shelf full from 13.5 s, people give up from 19.5 s. The other two are nearly empty. |
| hash good | OK | The new bags are shared 45, 45 and 45 in 120 s. The lines stay at 4 or less, and every shelf has free places. |
| hash bad | OK | The guide with the flag stands in three lines, one after another, to give the bags and again to get them. The lines stay at 5 or less, and nobody leaves with nothing in 30 minutes. |
| list good | OK | The list at the door shows which number is at which counter. Counter 3 opens, no bag moves, and new bags go there. People who come back hear the right counter and ask only that one. Nobody leaves with nothing. |
| list bad | OK | The long line stands at the list, up to 15 people, and people give up there from 7.3 s. The three counters have lines of 2 or less. |
| gate good | OK | People come in at three gates and go to the counter beside their gate. The new bags are shared 41, 39 and 42 in 120 s, and nobody leaves with nothing. |
| gate bad | OK | Nearly everybody comes in at Gate 3: line 15, shelf full from 12.9 s, people give up from 16.8 s. The other two counters have little to do. |
| kind good | OK | Bags, helmets and umbrellas each have their own counter (users, orders and photos in Computer view). The shelves show only their own kind, and nobody leaves with nothing. |
| kind bad | OK | Nearly everybody has an umbrella: the line at Counter 3 reaches 15, its shelf is full from 12.9 s, people give up from 16.8 s. |
| try it | OK | The line under the lost-token button is true now: the button was off only when the owner of the red bag had come, or when the search for it was already on. After closing one counter, the message fits the picture with both rules and with 3 or 4 counters. No stop for ever after going from 4 to 3 counters. |
| story | OK | One cloth shop with its bag counters, from start to end. The problem comes first, and each step teaches one new idea. |
| english | OK | Short sentences and simple words, also in the changed texts. |
| tanglish | OK | It sounds like a friend talking. People get the respectful form and machines do not. |
| facts | OK | Shard key, range, hash, list, hot shard, moving data and asking all shards are explained correctly. |
| code | OK | The samples did not change since I last read them. The Node.js and C# samples ran on localhost in an earlier round. Angular, PostgreSQL and MongoDB were only read, never run. |
