# Review of transactions

Version: 5421bab274

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Six people with their coins in the book. A gift changes two lines, and the total is 60 (₹600) again each time. |
| step 2 | OK | The lights go out between the two changes. The total stays below 60 (56, 52), and the picture says how many coins are missing. |
| step 3 | OK | A gift is written on a slip first and gets a stamp at the end. After the lights go out, the slip without a stamp is undone and the total is 60. |
| step 4 | OK | Devi wants to give 14 coins and has less. The rule board refuses the whole gift, and the total stays 60. |
| step 5 | OK | Two helpers read the same number at the same time. The total grows to 63, 66 and 70, and the picture says there are too many. |
| step 6 | OK | Padlocks lie on the numbers in use, the other helper waits for a number, and the total stays 60. |
| step 7 | OK | The slips with a stamp lie in the iron box (the log). After the lights go out they are used again, and the total is 60. |
| step 8 | OK | Lights go out and two helpers work at once. With slips and locks the total is 60 the whole time. |
| dirty good | OK | Only a rough sum is asked. It is 57 or 60, close enough, and nobody waits. |
| dirty bad | OK | A number of an unfinished gift is read (24). The gift is undone, and the picture says that it is wrong and really 10. |
| committed good | OK | The reader gets only the finished number (10), and it is right. |
| committed bad | OK | A long sum reads some lines before and some after a gift. It gets 56 or 64, and the picture says it is 60. |
| photo good | OK | The sum is taken from the photo while the book changes, and it is 60 each time. |
| photo bad | OK | Ravi and Meena together must keep 10. Both look at their own photo and give 6, and the rule is broken. |
| serial good | OK | Arun waits for the other one, looks again, and his slip is torn. The rule is kept. |
| serial bad | OK | All six numbers are locked for one job, and a line of up to eight people stands there. |
| lock good | OK | Only the two numbers of a gift are locked. Whoever needs the same number waits, the others go on. |
| lock bad | OK | Two gifts wait for each other. One is stopped and starts again, as the words say. |
| version good | OK | The version is shown with each number. Few people need the same number, nobody waits, no slip is torn. |
| version bad | OK | Many people want the same number. The version is another one at the end, the slip is torn and the job starts again. |
| try it | OK | On the page I took the slips away, switched the lights off, tapped "Load the backup", changed slips, locks and the number of people. The messages stayed true, and in 810 fast runs where the number of people changes, each one stayed at least 3 seconds. The button has the name that the Tanglish text says. Fits at 320, 360 and 1366. |
| story | OK | One savings book from start to end. Rollback gets its name right after the undoing, then the app tries again. |
| english | OK | Short and simple sentences, also in the three corrected places. |
| tanglish | OK | Says the same as the English. "Load the backup" tap pannu fits the button. |
| facts | OK | Compared with the PostgreSQL documentation: read committed, repeatable read, serializable, row locks and deadlocks. The corrected note is right: one may wait, but never each for the other. |
| code | OK | The Node.js sample ran on a local copy: 30 from Ravi to Meena gives 70 and 130, 3000 is refused and nothing changes. C#, Angular and the frontend JavaScript were read. The DevOps samples were read and compared with the documentation, not run. |
