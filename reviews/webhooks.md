# Review of webhooks

Version: 60c30f7518

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | People walk with "Came?" and go home with "Not yet" or "1 box", while the boxes wait in the office. Much walking for little news, as the text says. |
| step 2 | OK | Each shop has its address in the book. The helper walks with a numbered note, comes back with OK, and no shop walks any more. |
| step 3 | OK | The shop "Works first", the helper goes back with "No OK", the same note comes again, and the board shows "2 too many" in red. |
| step 4 | OK | The OK is given while the note still hangs on the nail, or stands in the queue in Computer view. No board has a box too many. |
| step 5 | OK | The shop is "Closed" (or "Down") and the helper brings "No answer" back. After the opening its board goes 1, 2, 3. The new computer text says that here the app is back in time, and that many services give up after hours or days. That fits the picture and is true. |
| step 6 | OK | After the "Honk!" the OK is lost and the same number comes again. Shop 1 counts it twice (1 to 4 too many), Shop 2 says "Had it already" and stays right. |
| step 7 | OK | Shop 1 believes the cheat and gets up to 9 boxes too many. Shop 2 says "No mark, go!". The real notes have the green mark. |
| step 8 | OK | Sugar cane, flowers and pots each get only their own news, and nobody from a shop walks. Computer view shows the same with apps. |
| full good | OK | The note says everything, nobody has to ask again, and the board reaches 16 boxes with no red number. |
| full bad | OK | The notes come twice and every one is counted, so the board has 12 too many after 70 seconds. |
| thin good | OK | The note says only "News! No. 10", somebody walks with "What came?", and the cheat only makes the shop ask: "1 bad box is out". |
| thin bad | OK | Each note needs its own walk to the office, and the notes on the nail grow from 1 to 3 and 4. |
| batch good | OK | One walk carries "6 notes", the board jumps by 5 and by 9, and 92 boxes are there at the end. |
| batch bad | OK | There is little news. 2 notes lie and wait for the helper, although the shop wants to know now. |
| ask good | OK | "The lorry waits", the helper asks, and Yes or No decides if the box stays. |
| ask bad | OK | The shop "Thinks...", the helper gets "No answer", and only 3 boxes came after 70 seconds. |
| try it | OK | I ran 3000 random plays of 90 seconds. Every message came up and none was false for its picture. Closing for 10 to 600 seconds and then opening: with retries nothing was lost, and without retries news was lost, as the messages say. The two new "once" messages name the buttons as they are on the page. "All of it arrives" is true here, and step 5 speaks of a time of hours or days, so they do not contradict. |
| story | OK | One market street with the same shops, office and helper in all 8 steps. The problem comes first and each step follows from the one before. |
| english | OK | I read all of it. Short and simple. The two corrected places say what really happens, and Shop view and Computer view keep their own words. |
| tanglish | OK | I read all of it. It sounds like a friend, the helper gets the respectful form and servers do not. The corrected places say the same as the English. |
| facts | OK | Opened now: the Standard Webhooks specification. The signed text is id.timestamp.body with HMAC-SHA256, "v1," and "whsec_" are right, 2xx means success, and its retries last about 3 days and then stop. This also fits the corrected step 5. The other facts I judged from what I know. |
| code | OK | I ran temporary copies of the 4 Node.js samples on localhost: a repeat was not counted, a wrong signature and an old time got 401, a failed ask was tried again, and yes and no were right. The C#, JavaScript, Angular and DevOps samples were read line by line and not run. The notes fit their lines. |
