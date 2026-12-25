# Review of transactions

Version: c9146e4d79

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | One gift needs two changes in the book. Ravi goes to 7 at 3.3 s, and the sign says 57 and "Not finished yet". Meena goes to 13 at 4.1 s, the sign is 60 again, and the person leaves in that same moment. Always so, over several loops. |
| step 2 | OK | Dark at 11.2 s, just after Latha became 6 while Mani still has 10. When the light is back the sign says 4 missing, later 8 and 12. The person goes home red and sad. At 36.8 s a new book starts, and the sign says so. The gifts before and after are finished as they should. |
| step 3 | OK | Dark at 13.8 s with one line on the slip. Then the slip is torn with "It had no stamp" (Computer: "No commit yet"), the book is untouched, a new slip is written, and Latha 6 and Mani 14 come together. The sign is 60 all the time. |
| step 4 | OK | Devi wants to give Kumar 14, and the slip shows Devi with 4 below zero. The magnifier is at the right end of the rule board and covers no word. At 9.5 s the slip is torn with "Breaks the rule", and Devi goes home sad. The book does not change. |
| step 5 | OK | Both helpers look at the same number at the same time, and the second stamp wipes out the first. The sign shows 3, 6, 9 and 10 too many. |
| step 6 | OK | A padlock is on the number, the card of Arun says "Waits for a number", and he goes on when the padlock is gone. Always 60. |
| step 7 | OK | Dark at about 14.4 s, after the stamp. The yellow slip is in the iron box, Selvi copies from it when the light is back, and the book shows 6 and 14. |
| step 8 | OK | Computer view: phone payments before Pongal, many payments between accounts, a server that stops, and always 600 rupees. Shop view: 3 to 8 people, dark three times, always 60 coins. |
| dirty good | OK | The magnifier of Arun goes to the slip of Selvi without a stamp (3.8 to 4.6 s) and he takes the 7 from there. His answer is 57 at 8.3 s, marked "Good enough". The second count reads both new numbers from the slip and gives 60. |
| dirty bad | OK | The line "Meena 10 to 24" is on the slip from 3.5 s, and the magnifier of Arun is on it. The one of Selvi is at the right end of the rule, away from the words. The answer 24 comes at 4.4 s and is marked wrong. At 4.5 s the slip is torn, and the book still has 10. |
| committed good | OK | The same moment as in the first type, but the magnifier of Arun is on Meena in the book. The answer is 10 and right, and then the slip without a stamp is torn. The rule can be read all the time. |
| committed bad | OK | A gift gets its stamp in the middle of the count. The answers are 56 and 64, both marked wrong, while the book has 60. |
| photo good | OK | The numbers of the photo are on the card. The book changes to 14 and 6 during the count, and the answer is still 60. Nobody waits. |
| photo bad | OK | Both cards show the photo 10 + 10. At 5.6 s both magnifiers are at the right end of the rule, one above the other, and "now 20" can be read. Both gifts get a stamp, Ravi and Meena have 4 and 4, and the rule turns red with "now 8" from 6.7 s. |
| serial good | OK | Arun waits from 1.8 to 5.6 s, then reads Ravi 4. The magnifier stays at the right end of the rule from 8.6 to 9.3 s, and "now 14" and "now 140 rupees" can be read. Then the slip is torn with "Breaks the rule", and Meena goes home sad. |
| serial bad | OK | All six numbers have a padlock, one helper always waits, and the line grows to 8 or 9 people. |
| lock good | OK | Short waits only, the first pair is ready at 5.0 s. No slip is torn and the total is always 60. |
| lock bad | OK | Each helper holds one number and wants the other. Both cards say "Waits" from 2.2 to 4.8 s, then the slip of Arun is torn with "Both were stuck", Selvi goes on, and Arun starts again. |
| version good | OK | Before the stamp the magnifier goes to Ravi and then to Meena (3.5 to 4.5 s), so the second look can be seen. In Computer view every row shows its version. Nobody waits and nothing is torn. |
| version bad | OK | The book changes to 12 at 5.1 s, Arun looks at Meena from 5.2 to 5.7 s, and then his slip is torn with "10 is now 12" (Computer: "Version 1 is now 2"). He starts again. |
| try it | OK | No gift is written twice any more. I compared every family with the finished gifts in 600 random runs of 2 minutes, and after a click at every second picture of the first 30 seconds: no green message while a number is wrong. If two mistakes hide each other in the total, the message says that some numbers are wrong, and the sign is not green. The learner can lose coins, make a clash, and repair both with slips, waiting and a new book. |
| story | OK | One festival gift book, the same people and the same helpers from start to end. Something goes wrong first in steps 2 and 5, and each step adds one idea. |
| english | OK | Short sentences and simple words, also in the three new messages. No shop word in Computer view and no computer word in Shop view. |
| tanglish | OK | Sounds like a friend talking, people get the respectful form, and technical words stay in English. The new messages say the same as the English ones. |
| facts | OK | All or nothing, rules, locks, the log, the four isolation levels, deadlock and version checks are explained correctly. "Almost never" for work done twice with locks is right. |
| code | OK | The samples did not change since my first review. Then the Node.js and C# servers ran and answered 200 and 409, 40 requests at once kept the sum at 600, and all SQL samples ran in PGlite, a small PostgreSQL with one connection. Addresses and notes agree. |
