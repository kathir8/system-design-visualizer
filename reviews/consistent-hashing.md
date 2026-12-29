# Review of consistent-hashing

Version: 0bd5cedbd3

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | The homes count 1, 2, 3. Each of the three booths has 8 homes and their cards, the phone is free and the lines are short. |
| step 2 | OK | Booth 4 opens and 18 of 24 homes get another booth. The cards are missing, the office takes one call at a time, others wait and the lines grow. It happens again when Booth 4 closes. |
| step 3 | OK | Boards stand at the road and everybody walks in the direction of the arrows to the next board. All cards are there, and the phone is free. |
| step 4 | OK | Booth 4 puts up its board. Only homes 16 to 19 change, 4 of 24, and the office gets a few calls. |
| step 5 | OK | Booth 2 is closed and its board covered. Its 8 homes go on to Booth 3, which has 17 homes and a long line. Booth 1 keeps its 7. |
| step 6 | OK | The three boards stand close together. Booth 1 has 20 homes and a long line, the other two have 2 each and nearly nothing to do. |
| step 7 | OK | Four boards for each booth, 8 homes for each, and short lines everywhere. |
| step 8 | OK | Booth 2 closes, its four boards are covered, and its 6 homes go to the other three, 2 each: all three show 8. |
| step 9 | OK | More children come. Booth 4 opens before and closes after the rush, 6 of 24 homes change each time, and nobody leaves with nothing. |
| ring good | OK | Booth 4 needs one board, 4 homes come to it, 20 keep their booth. |
| ring bad | OK | 20 homes at Booth 1 with a long line, only 2 at Booth 2. |
| many good | OK | Booth 3 closes, its 6 homes are shared by the others (9, 7 and 8), and nobody leaves without milk. |
| many bad | OK | Home 5 with the star sends one child after another. All go to Booth 3, its line grows and one leaves with a red cross. |
| limit good | OK | Home 5 is busy again, the line of Booth 1 stops at 4, and the next children go on to Booth 2. Nobody leaves with nothing. |
| limit bad | OK | Many children walk on around the road, the office has call after call, all lines get long and some leave with a red cross. |
| score good | OK | No boards, the points count at the door. Booth 2 closes, only its 6 homes change, and the others have 8 each. |
| score bad | OK | The count up to 100 runs at many doors at once, while the booths have nearly nobody. |
| draw good | OK | Booth 4 opens and gets 6 homes, two from each of the others. When it closes they go back. |
| draw bad | OK | Booth 2 is closed, its 8 homes still go there, stand at the closed door and leave with a red cross. |
| list good | OK | The pairs C, G and K go to Booth 4, one from each booth. All have three pairs then. |
| list bad | OK | Booth 4 is open with "none" and nobody comes, while the other three have long lines. |
| try it | OK | On the page I chose the simple sum, stopped and started servers, started Server 4, chose virtual nodes, made Key 5 popular and changed the number of requests. I compared each message with the lines, copies and database questions in the simulation: always true. In random runs and after a crowd, no message was gone in less than 3 seconds. The corrected hint for the simple sum fits at 320, 360 and 1366 and gives the right server for all 24 keys with 2, 3 and 4 servers. |
| story | OK | One park with milk booths from start to end. The counting goes wrong first, then come the boards, then the bad luck and the four boards. |
| english | OK | Simple words. The corrected hint says clearly: minus 1, divide by the running servers, and the rest says which one. |
| tanglish | OK | Natural, and it says the same as the English. |
| facts | OK | Hash ring, virtual nodes, bounded loads, rendezvous hashing, jump hash and fixed slots are right. |
| code | OK | All six Node.js samples ran on a local copy: the same photo goes to the same cache, first a miss and then a hit, and another address gets 404. The frontend JavaScript, Angular and C# were read. The DevOps samples were read, not run. |
