# Review of database

Version: c5b21f1d1c

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Three orders go into the head, the picture turns dark, "Everything is forgotten" stays, and on the next day all three leave with nothing. In the Computer view the memory is empty after "Restart". The same on phone, over two full loops. |
| step 2 | OK | The tailor turns over slip after slip (about 5 for one person) and the line stays at 4 to 5 people, about 30 seconds each. Files instead of slips in the Computer view. Nothing is lost in 120 seconds. |
| step 3 | OK | A number is asked, exactly one line lights up, and the answer agrees with the Ready column (6 says no). Every line has its own number. Nobody waits. |
| step 4 | OK | The tailor goes down all 8 lines and only the fitting ones stay green: 6 ready, 2 of Ravi, 2 shirts. The number in the answer is the same as the number of green lines. |
| step 5 | OK | Ravi with "Big" and Anu without a name leave with a red cross and no line is written. Both come again and get a number. Every written line is complete. |
| step 6 | OK | Meena and Ravi come together for the same order. One pen is on the line, the other one waits, and then adds to the new number. After 120 seconds every line has exactly as many pieces as people who asked. |
| step 7 | OK | The light goes out while a line is half written, and that line turns red and is gone afterwards. The finished lines stay. In the Shop view the person speaks again, in the Computer view a new envelope comes in, and then the line is written from the start. |
| step 8 | OK | On the phone the line now has a row of its own with room for seven people, and it looks longer than the line in step 2. On the laptop all seven people of the longest line are whole. Two tailors work at once and each person needs about 6 seconds from coming in to the answer. Orders, "Is number 18 ready?" and "What is the newest order?" all go to the same register. The newest order was right all 51 times. The Computer view shows the same with envelopes. |
| relational good | OK | Two pages. Order and person light up together with a line between them. The street of Meena changes in one line, and both her orders then give the new street. Nobody waits, also after 300 seconds. |
| relational bad | OK | For lace, buttons and mirrors the tailor first draws a column while the line stands. Most boxes stay empty. After the third column a new register starts, as the text says. |
| document good | OK | New folders come in one after the other, with lace, buttons, mirrors or nothing extra. No other folder changes, and nobody waits. |
| document bad | OK | Meena moves, folder 1 changes and folder 6 keeps the old street with a red edge. The question about order 6 gets the old street in red. Then both folders are corrected and it starts again. |
| keyvalue good | OK | One token, one hook. The bag leaves with the person, the hook is empty, and then a helper brings the bag that hangs there next. In the Computer view the old value stays until the new one is saved. |
| keyvalue bad | OK | Everybody lost the token, the tailor opens bag after bag (about 6 for one person), and the line stays at 4 to 5. The bag that is found is the bag that was asked for. |
| widecolumn good | OK | Four helpers write at the same time, in four notebooks. The next four already come while the first are served. Every person is always in the notebook of the same street, and the count above grows. |
| widecolumn bad | OK | For one question all 12 lines in the four notebooks are read one by one, the fitting ones turn green, and the line behind grows to 5. |
| graph good | OK | The search starts at Meena or Selvam and follows the strings, and the other family is never touched. The answers, 5 people and 4 people, are the same as the green ones. |
| graph bad | OK | All 9 people are visited for "How many wear size 40?", the strings do not help, and the line behind grows to 5. The sizes stand beside the names. |
| try it | OK | I changed each of the three settings during the dark, for Head, Slips and Register, and pressed the night button twice. The message always fits what is left. Head and a new number of people: everything stays forgotten and the message is red. Another store or number of orders: a new start with all orders there. All 18 settings with and without a night also agree with picture, colour and numbers, and no message flickers. |
| story | OK | One shop and the same people from start to end. Each step follows from the one before: forgotten, slow to find, one register, questions, rules, two at once, no light, and a busy week. A child can tell it again. |
| english | OK | No word changed since the last version, where I compared everything. Short sentences and simple words. The Shop view uses only shop words and the Computer view only computer words. |
| tanglish | OK | No word changed since the last version. It sounds like a friend talking and means the same as the English. People get the respectful form, machines do not. Headings, labels and quiz questions stay English. |
| facts | OK | No fact changed since the last version. The newest order is the last number, so one look is enough. The note for Redis says only that with these simple commands an order is found by its key, which is true. |
| code | OK | No sample and no note changed since the last version, where I read all changed ones. All ten backend samples refuse an incomplete order and give an empty list for an empty name, as the text says. I only read the samples and tried the SQLite table rule. I did not run the servers. |
