# Review of sql-nosql

Version: 13612d8757

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | One line turns green (6:00), two Ooty lines stay red (7:00), and Bala and Dinesh go home sad with the old time. On the real phone page the yellow sign now stands left of "Restart", and nothing covers it at 320, 345, 360 and 412 pixels, in both views. |
| step 2 | OK | One line in Buses is corrected, a red line joins the trip to its bus, and all four get the right time. On the real phone page the sign with 6:00 is free, and "Buses" stands beside it, not under it. |
| step 3 | OK | The Ooty bus leaves at 6:00, as after step 2. Kavi runs down the Bus column and also visits the seats or the names on the lines that fit. The answers 8, 9, and Chitra and Hari are right. |
| step 4 | OK | Esha waits about 5 seconds while the Boat column is drawn, Farook waits behind, the other boxes stay empty with a dotted edge, and Gita starts it again with Pass. The table starts lower on phones and all seven lines still fit. |
| step 5 | OK | Three empty envelopes are filled with different things, no column is drawn, and each question opens one envelope. |
| step 6 | OK | Two envelopes go from 6:00 to 5:00 and turn green, the one of Dinesh stays red, and only Dinesh gets the old time. On the real phone page the sign with 5:00 is free, also when an envelope opens under it. |
| step 7 | OK | The line grows to 6, three desks come, and the lines get short. The envelopes say Ooty 5:00, as after step 6, and every family has the same bus as before. On phones of 320 and 345 pixels "Restart" touches the upper edge of the shelf, but every word can be read. |
| step 8 | OK | The cashier gets 4100 from the list, Bala and Chitra each get one envelope. The magnifier in the Pays column is whole now, wide and phone, and "Birthday cake" fits in its envelope. |
| relational good | OK | Three free seats, then 1, then 0, and the lines in Trips always add up to 3. Esha takes the last seat now, and Esha has the Ooty bus in the whole topic. Bala has "Only 1 left", which agrees with the table. |
| relational bad | OK | Every answer needs a trip and a bus, the line stays long, and red faces leave. All nine lines still fit above Kavi on phones. Same in Computer view. |
| document good | OK | Four different envelopes, and one is opened for each question. The buses are the same as in the story. |
| document bad | OK | All nine are opened one after the other, the answer is 23, and Asha and Bala wait behind. |
| keyvalue good | OK | The token number and the opened locker are always the same, and there is no line. |
| keyvalue bad | OK | The one with the red "?" makes Kavi open ten lockers until the red shirt, and the others wait. With the bigger crowd somebody waits behind the search about 40 percent of the time, and the line still gets empty again. |
| wide good | OK | All four strips grow at the same time and one strip is read. In 37 of 37 answers the three towns are the last three of the strip when the answer is given, at twelve different speeds from 20 to 240 pictures a second. |
| wide bad | OK | All 20 boxes are read, and the answer Bus 2 and Bus 3 is right. The strips stay still, and Asha has no suitcase now, which fits the lost bag. |
| graph good | OK | Only the threads from Salem (Asha) turn red, 5 of 9 are looked at, and the two answers are right. |
| graph bad | OK | All nine are looked at, five have a hotel (photo), and no thread turns red. |
| try it | OK | On the real page, with all three new things, the lists and the envelopes fit in both views at 320, 345, 360 and 412 pixels, and nothing covers them. The simulation did not change since the last version, where I ran all 90 settings and a new thing in 36 of them. |
| story | OK | One travel shop, each problem comes before its solution, and it is easy to tell again. The Ooty bus goes 7, 6, 6, 5, 5, and every family keeps its bus in all steps and types. |
| english | OK | I read all of it, also the changed sentences. Short sentences and easy words, and the views do not mix. |
| tanglish | OK | I read all of it, also the changed sentences. It sounds like a friend, people get the respectful form and machines do not. |
| facts | OK | Database, SQL, NoSQL, schema, sharding, the five types and the tools are described correctly for a beginner. |
| code | OK | The text now says that some details in the answer change with the type, and that is true. The notes fit their lines. I read all samples and checked that the five Node.js files are valid; I did not run them against real databases. |
