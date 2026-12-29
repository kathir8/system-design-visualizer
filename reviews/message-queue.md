# Review of message-queue

Version: e20e4c42ce

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | 4 or 5 people stand in line while the counter "Waits for the photo". Faces turn sad and some leave: their numbers are missing at Ready. |
| step 2 | OK | The learner sees "Come later" and "Booked", people go at once, and slips lie in the tray for a short time. |
| step 3 | OK | The rush fills the tray from 1 to 4 and it gets empty again later. Nobody stands in a long line. |
| step 4 | OK | The worker "Eats" (or is "Down"), slips wait in the tray, and afterwards all numbers up to 11 are ready with none missing. |
| step 5 | OK | With one worker 5 slips wait. With three workers the tray goes down from 4 to 0. |
| step 6 | OK | Worker 1 "Went home" (or "Stopped") with the slip in the hand, "Slip 1 is gone", and number 1 is never ready. |
| step 7 | OK | The clip (or lock) keeps slip 1 in the tray, another worker prints it, and number 1 is ready. The corrected words "a worker can try the message again" fit: the picture shows that it is tried again, and no text promises more. |
| step 8 | OK | The slip nobody can read is tried, then lies in the other box (1, later 2), and the good slips go on. |
| step 9 | OK | Three workers on the festival day, 27 are ready and there is no long line at the counter. |
| plain good | OK | Three workers take slips from one tray, 39 are ready and 0 wait. |
| plain bad | OK | The later slip is printed first, and the old number of photos wins: "1: 10 photos. Old number!". |
| strict good | OK | The two slips of the same customer are printed in order: first 10 photos, then 20. |
| strict bad | OK | Slip 1 takes long, 2 and 3 wait behind it, and Worker 2 has nothing to do. |
| first good | OK | The urgent number 5 is ready before 3 and 4, which came earlier. |
| first bad | OK | Urgent slips keep coming and pass, so the normal slips 4, 11, 18 and 25 stay in the tray. |
| later good | OK | Each slip has a clock from yellow to green, and only then the worker looks: "Is it paid?". |
| later bad | OK | All clocks get green together, there is one worker, and 6 slips wait although their time is over. |
| try it | OK | I ran 3000 random plays of 90 seconds. All 8 messages came up and none was false for its picture. Each stays at least 2.5 seconds unless a click or its own news changes it. Without the clip slips are lost, with it none is. |
| story | OK | One photo shop with the same counter, tray and workers in all 9 steps. Each step starts from the trouble that the last one left. |
| english | OK | I read all of it. Simple and short. Quiz answer 3 now says "another worker can try", and Angular note 3 says that we are not sure that it worked. Both are true. |
| tanglish | OK | I read all of it. It sounds natural, workers get the respectful form, and the corrected places say the same as the English. |
| facts | OK | Opened now: the Amazon SQS page about queue settings. A delay is at most 15 minutes, messages are kept at most 14 days, and a message goes to the other queue after maxReceiveCount is passed. FIFO repeats, KEDA and the .NET priority channel I judged from what I know. |
| code | OK | I ran temporary copies of the 4 Node.js samples on localhost: 202 and 400, tickets in order, urgent first, and the seat free only after the time. Both frontend samples have the new message, which is honest because the order may have arrived. The JavaScript, Angular, C# and DevOps samples were read line by line and not run. |
