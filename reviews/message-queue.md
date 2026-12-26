# Review of message-queue

Version: 88f7ba57a6

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | New pictures: no tray, 4 or 5 people in line, Selvi waits in red for the photo, and the slip at the printer has the number of the first customer. Numbers 4, 5, 8, 11 and 14 are missing in the ready box, so people gave up. "Kuduthu" is right now. |
| step 2 | OK | Slips 2 and 3 lie in the tray while the worker prints 1. Customer 3 leaves with "Come later", and the counter is open again. In Computer view the phone leaves with "Booked". The worker has one slip at a time. |
| step 3 | OK | In the rush 4 slips wait, but only 2 people stand at the counter. At 27.7 s and 70.6 s the tray is empty again. The worker works alone all the time, as the text says. |
| step 4 | OK | The worker is away with the red word "Eats" or "Down", the ready box stays at 1, and Selvi goes on with customer 4. Later slips 2 to 11 are all ready, so nothing is lost. |
| step 5 | OK | At 13.3 s one worker prints and 5 slips wait. Later three workers have three different slips, and the tray goes to 4, then 1, then 0. On the phone no slip covers the slip of another worker. |
| step 6 | OK | Worker 1 is gone, the tray is empty, and the label says "Slip 1 is gone" or "No. 1 is gone". The ready box starts with No. 2, and numbers 1, 5, 8 and 12 never come. |
| step 7 | OK | The pale slip 1 with its clip or lock stays in the tray after the worker went home. At 13.3 s a worker prints slip 1 again, and later No. 1 is in the ready box. Slip 15 goes to the other worker in the same way. |
| step 8 | OK | The bad slip goes back into the tray while slip 3 is printed. While the label says "Cannot read it", the bar and the printer are empty. The other box counts 1 and then 2, and the good slips go on. |
| step 9 | OK | Three workers print at the same time, at most 2 people stand at the counter, and customers leave at once. The ready box gets to 27 with an empty tray, so nobody stands in a long line. |
| try it | OK | The start picture and the page show one worker, two free places, the other box, the slider, both switches and both buttons. The green message fits an empty tray. Its code and words did not change since the last full test of all settings, which I did not repeat. |
| plain good | OK | Three workers have three different slips, the tray says 0 waiting in every picture, and the numbers go up to 39 in both views. |
| plain bad | OK | Worker 1 has "1: 10" with a short bar while worker 2 is almost ready with "1: 20". Then the box says "1: 10 photos. Old number!" in red, also for customers 2 and 6. Seats in Computer view. |
| strict good | OK | "1: 20" waits in the tray while "1: 10" is printed and worker 2 is free. It starts only after "1: 10 photos" is in the box. No red words in any picture. |
| strict bad | OK | Slip 1 is still in work at 13.3 s, slips 2 and 3 wait, and worker 2 says "Waits". With the big slip 7, three small ones wait. The numbers get ready in order. |
| first good | OK | The box says No. 5, No. 2, No. 1 while slips 3 and 4 are still not ready, so slip 5 passed them. The same happens with the next groups. The pictures were not taken at a moment when a red corner is in the tray, but the order shows it. |
| first bad | OK | Slips 4, 11, 18 and 25 without a red corner stay in the tray from start to end, and the worker has only slips with a red corner. Most slips are red, as the text says. |
| later good | OK | Slips with a yellow clock stay in the tray, and the worker waits. Only slips with a green clock are at the worker. The frame is around the photo, and in Computer view the worker asks "Is it paid?". |
| later bad | OK | At 27.7 s slips 3, 4 and 5 are green in the same moment, and one worker takes them one after the other. At 45.5 s slips 8 to 11 are green and still wait, so the last ones start late. |
| story | OK | One photo shop with Selvi, a tray and the print room from start to end. The long line comes first, and each step follows from the one before. The four new words did not change the story. |
| english | OK | The English did not change. The sentences are short, and each technical word comes after its idea. Shop words stay in Shop view, and computer words in Computer view. |
| tanglish | OK | "Kuduthu" and "maximum" are right in all four places and sound like a friend. I read all other Tanglish again. People get the respectful form, machines do not. One small thing: "iruntha" in the third quiz answer is "irundha" everywhere else. |
| facts | OK | The changed sentences still say the right limits: Amazon SQS keeps a message for 14 days at most, and a delay is 15 minutes at most. The other facts did not change since the last review. |
| code | OK | No sample file changed, only two Tanglish notes for Terraform, and they still fit their lines and the English. I did not run the samples again. The last review says which of them ran. |
