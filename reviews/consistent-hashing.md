# Review of consistent-hashing

Version: 70286b56d0

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Three booths with 8 homes each, coloured 1, 2, 3, 1, 2, 3 around the road. Every home finds its card, the phone is free, no line is over 4, and nobody leaves in 240 seconds at 30, 60 and 144 frames. |
| step 2 | OK | Booth 4 opens and 18 of 24 homes get a yellow ring. Red phone lines, one call at a time and more wait. At least 8 wait for 92 percent of the time, and children leave with a red cross from second 30 on. The same happens when Booth 4 closes. |
| step 3 | OK | One board for each booth at the road. All children walk in the direction of the arrows, turn in at the first board, and always find their card. No calls and nobody lost. |
| step 4 | OK | Only homes 16 to 19 change to the board of Booth 4. All other cards stay. A few calls, no line over 6, and nobody leaves. |
| step 5 | OK | Booth 2 is closed and its board is covered. Homes 8 to 15 walk on to Booth 3, which now has 17 homes and a line of up to 16. Booth 1 keeps its 7 homes. |
| step 6 | OK | The three boards stand close together, at 14, 16 and 18, and the text now says that this time they do. Booth 1 has 20 homes and always 4 or more in its line. Booths 2 and 3 have 2 homes each and never more than 2 in line. The box with the numbers is only in the text. |
| step 7 | OK | Four boards for each booth, 8 homes each, from different parts of the road. No line is over 4 and there are no calls. |
| step 8 | OK | The four covered boards of Booth 2 are followed by boards of the other booths, never by its own. Its 6 homes go 2, 2 and 2, so the others have 8 each. The longest line is 6 and nobody leaves. |
| step 9 | OK | Booth 4 opens before the many children come and closes after them. All children get milk, in every run. The longest line is 7 at 60 frames, and 8 for a moment at 30 and 144 frames. |
| ring good | OK | Booth 4 puts up one board, homes 16 to 19 change, the other 20 stay, and nobody leaves. |
| ring bad | OK | Boards close together, 20 homes at Booth 1 with a long line all the time, and 2 homes at Booth 2 with almost no work. |
| many good | OK | Booth 3 closes, four boards are covered, and its 6 homes go to all three others, which then have 9, 7 and 8. Nobody leaves. |
| many bad | OK | The star is on home 5 and the text says why. Its children fill the line of Booth 3 up to 14, the other two have 3 or less. Children leave with a red cross from second 16 to 21 on. |
| limit good | OK | Same wedding, and the text explains the star here too. No line is over 4. Children of home 5 walk on to Booth 2, and nobody leaves. |
| limit bad | OK | Many children on the road and call after call. All booths have 2 or more in line for 98 percent of the time, and 3 or more for 85 percent. Children leave from second 30 to 39 on, at every frame rate. Nobody walks more than 1.7 rounds. |
| score good | OK | At the door a child shows the points of each open booth. The closed Booth 2 is never shown. The 6 homes of Booth 2 are shared 2, 2 and 2. |
| score bad | OK | Each child counts to 100 at the door, so many stand at their doors and the booths have 3 or less in line. |
| draw good | OK | 6 homes go to Booth 4, every booth has 6, and they go back when it closes. Nobody leaves. |
| draw bad | OK | Children of Booth 2 stand at the closed door and leave with a red cross, from second 7 on. |
| list good | OK | Pairs A to L on the road. Booth 4 opens with none, then gets C, G and K, one from each booth. All have 6 homes and nobody leaves. |
| list bad | OK | Booth 4 is open with none and nobody comes. The other three have lines of up to 10 to 15. |
| try it | OK | Both old mistakes are fixed. Rate 5, then close Booths 1 and 2: Booth 3 is never without work for more than 1 second and serves all the time. Wedding, then close Booths 1 and 2: the message is about home 5, and never about the phone. Random clicks in 52 runs: nothing gets stuck, and no open booth with a long line stands still for more than 2 seconds. A red message can stay a few seconds after a click. With too many children, two true red messages can take turns, each for 5 seconds or more. |
| story | OK | One story with Ponni, the park and the same booths. The problem comes first, each step has one new idea, and step 6 now says that the boards stand in other places this time. |
| english | OK | Short and simple sentences. The changed sentences are correct and match the picture. |
| tanglish | OK | Sounds like a friend, and people get the respectful form. The changed sentence about the children of 20 homes is right now. |
| facts | OK | Simple sum, ring, virtual nodes, bounded loads, rendezvous, jump hash and fixed slots are explained correctly. 16384 slots and the names of the tools are right. The lines about NGINX, HAProxy, Redis Cluster and Cassandra were checked in the official documentation by the builder, not by me. |
| code | OK | The samples did not change since the last review. There I ran only the part of the six Node.js samples that chooses the server, with 6000 keys, and it moves only a part of the keys. The notes match the lines. The C#, Angular and browser JavaScript samples and the DevOps files were only read. |
