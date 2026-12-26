# Review of message-queue

Version: a7ecf8e05b

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | The number on the slip is now always the number of the customer at the counter, in every frame of 150 s. After 20 s never fewer than 3 people stand in line, 21 people get a photo and 11 give up. Selvi waits in red for each photo. The old mistake is gone. |
| step 2 | OK | Selvi puts each slip into the tray, says "Come later" and takes the next customer. The mean time at the counter is 1.5 s and nobody gives up in 150 s. The worker always has only one slip. The same is right with messages. |
| step 3 | OK | Up to 5 slips wait while never more than 2 people stand in line. The worker has the same speed all the time, and the tray is empty again after each rush. |
| step 4 | OK | The worker eats from 6 to 20 s and never prints in that time. Selvi goes on, up to 4 slips wait, and all are printed after the meal. Nothing is lost in 150 s. |
| step 5 | OK | The tray grows to 6 with one worker, then two more start at 16 s and it gets empty. On the phone a slip now goes above the slips of the other workers and covers none of them. |
| step 6 | OK | The slip is out of the tray while the worker prints. When the worker goes home the label says "Slip 1 is gone", and slips 1, 5, 8, 12, 15 and 18 are never ready in 90 s. "Slips lost" counts the same number. |
| step 7 | OK | The slip stays pale in the tray with a clip or a lock, also when the worker has gone. The clip comes off after about 2 s, another worker takes the slip, and nothing is lost in 150 s. |
| step 8 | OK | While the label says "Cannot read it", the printer stays empty and there is no green bar, also in the real browser. After exactly three tries the slip goes into the other box, 5 of them in 150 s, and the good slips go on. |
| step 9 | OK | Many parents come together, at most 3 stand in line, the slips wait a short time and three workers print them. Nothing is lost, and the photos come later. |
| try it | OK | The green message now says "Change something, and see what the tray does", and this is possible in every setting. In all 224 settings, 150 s each, it shows only when the workers are quick enough, and then never more than 1 slip waits. In 500 random rounds it was right too, and only for 1 s in 21 minutes did 4 slips wait below it. The messages about lost and safe slips, no worker and bad slips are right, and a bad slip has its own number. |
| plain good | OK | Three workers print at the same time, each slip has another number, and never more than 1 slip waits. All workers get work, in both views. |
| plain bad | OK | Worker 1 always gets the 10 and worker 2 is ready with the 20 first. All 12 customers in 150 s end with the old number, and the red words "Old number!" say so. On the phone the 20 does not cover the 10 any more. |
| strict good | OK | Only one slip is in work at a time, the 20 is always ready after the 10, and "Old number used" stays 0 in 150 s. |
| strict bad | OK | The big slip takes 16 s, up to 4 small ones wait behind it, and the other worker says "Waits" all this time. The slips are ready in the order in which they came. |
| first good | OK | The slip with the red corner is number 5 of 6, passes the ones that wait, and is ready before slips 3 and 4. Its wait is short every time. |
| first bad | OK | In 600 s the worker never takes a slip without a red corner, also not at the start. Slips 4, 11, 18 and 25 stay in the tray, and 6 of 7 slips are urgent, so "almost everybody" is right. The old mistake is gone. |
| later good | OK | No slip starts before its clock is empty and green, and each one starts less than 0.6 s after that. The frame grows around the photo, and in Computer view the worker asks "Is it paid?". |
| later bad | OK | All clocks of a group get empty in the same moment, one worker takes them one after the other, and the last ones start more than 10 s late, shown in red. A new slip does not touch the words "Web server" any more. |
| story | OK | One photo shop with Selvi, a tray and the print room from start to end. The long line comes first, and each step follows from the one before. A child can tell it again, and the comparison stays true. |
| english | OK | Short sentences and easy words, also in the new messages. Queue, producer, consumer, ack, dead letter queue, FIFO and starvation get their names after the idea, and each is explained. No shop words in Computer texts. |
| tanglish | OK | The two wrong places are right now: the slip and the message with “10” on it, and "ella pasangalukum". The new messages sound like a friend. People get the respectful form, and machines do not. |
| facts | OK | The note on 14 days now says that the time counts from the day the message was first sent, as in the AWS page. Ack, lock, FIFO, 30 s, 900 s, five minutes, KEDA and .NET 9 agree with the official pages too. |
| code | OK | Each Node.js sample has its own database file now. All 4 ran one after the other in the same folder on 127.0.0.1, answered 202 and did the work. The C# samples ran in the first round and did not change. Frontend and DevOps samples were only read. |
