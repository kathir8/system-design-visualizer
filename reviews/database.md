# Review of database

Version: 814736b950

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Orders stand in the head of the tailor. A night comes, the red words say Everything is forgotten, and the people who ask then get nothing. The memory is empty after the restart in the same way. |
| step 2 | OK | Eight slips lie in a box, and the tailor looks at one after the other. Six or seven people stand in the line. The program opens file after file. |
| step 3 | OK | A register with number, name, dress, size and ready. Somebody asks for number 4 and only line 4 lights up at once. The computer view calls it Table: orders. |
| step 4 | OK | The question about ready dresses lights up six lines, and the one about Ravi two lines. I counted them in the table, and both are right. |
| step 5 | OK | The person with the size Big and the one without a name go back with a red cross, and come again with right words. All lines in the table are complete. |
| step 6 | OK | Two tailors, or two programs, and one table with the column Pieces. Two requests change order 1, one writes with the pencil while the other waits, and the number goes up by two. The new words name exactly this column and this row. |
| step 7 | OK | The light goes out while line 8 is half written. The line is red and then gone, the finished ones stay, and the order is written again from the start. |
| step 8 | OK | A long line, two tailors and one register. New orders and questions go to the same table, and the line moves all the time. |
| relational good | OK | Two pages, orders and people. The street of Meena changes in one line, and the next question gets the new street. |
| relational bad | OK | The pencil draws the column Lace and later Buttons while the line waits, and most boxes in them are empty. Then a new register starts, as the text says. |
| document good | OK | Folders with lace, mirrors, buttons or nothing extra. Each new order gets its own folder at once. |
| document bad | OK | Meena moves, folder 1 has the new street and folder 6 the old one with a red edge. The answer for order 6 is red with the words old street. |
| keyvalue good | OK | Token 11 leads straight to hook 11, no other bag is touched, and a new dress comes to the empty hook 9. The app gets and saves by key. |
| keyvalue bad | OK | People without a token name a colour and a dress. The tailor opens bag after bag, and the line gets long. |
| widecolumn good | OK | Four streets with four notebooks and four helpers write at the same time, and only one person waits at each. |
| widecolumn bad | OK | One question about all streets makes the helper read all four notebooks line by line while the next people wait. |
| graph good | OK | The tailor follows the strings from Meena to four more people, and says 5 people. The family of Selvam is never touched. |
| graph bad | OK | The question about a size makes the tailor look at each person on the wall, and the line grows. |
| try it | OK | I ran 600 rounds with changes of every setting at any moment. No message was false or switching. The message about the night stands for 2.6 seconds, together with the dark picture that it explains. |
| story | OK | One tailor from start to end. The orders go from the head to slips and then to a register, and each step adds one idea. |
| english | OK | I read all steps, types, messages, recap, quiz and code notes. The sentences are short, and row, table, query and database are explained when they come. |
| tanglish | OK | The same meaning and numbers as the English. The recap now says that data which breaks your rules cannot come in, in both languages. |
| facts | OK | Rows, keys, queries, one change of a row at a time, finished rows on the disk, and the five types with their tools are correct. The text says most databases where it is not true for all. |
| code | OK | I ran a copy of the Node.js sample for tables on this computer only and got 201, 200, 400 and 404. The wrong size and the missing dress were refused by the table itself. The other Node.js samples need a database that is not here, so I only read them, like C#, the browser, Angular, Compose and the PostgreSQL commands. |
