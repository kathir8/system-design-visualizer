# Review of auto-scaling

Version: 4082c957fc

| What | Result | What I saw |
|---|---|---|
| step 1 | WRONG | The title says "nobody comes", but the text says "only a few people come", and a person walks in every few seconds and is served |
| step 2 | OK | One table that is always busy, the line grows to 9, faces turn red, and people leave with an empty hand again and again |
| step 3 | OK | Rani phones when more than 2 wait for each artist, a scooter comes, a table opens, up to 4 tables. Nobody leaves |
| step 4 | OK | The crowd comes out of the cinema at once, four scooters are on the road while one table is open, four people leave, then the line is short |
| step 5 | OK | The last table says "Closed" or "Draining", the hand is finished first, then the scooter leaves, one after another down to one table |
| step 6 | WRONG | The two parts are right, but the loop goes from "With timer" over "The next day" to "No timer", as if Rani had lost the timer that solved the problem |
| step 7 | WRONG | One artist in the morning, five full tables in the evening, some leave. But on the phone new people walk through the others to the second row, and cover their faces again and again |
| step 8 | OK | Five tables, at least three without a cone, the grandmother never rests, the line stays long and people leave. In Computer view the lines to the database show who waits |
| step 9 | OK | Morning with one table, evening with four, night with one again. Nobody turns red |
| target good | OK | Tables come one by one up to four and go one by one. The line stays short |
| target bad | OK | The bus comes first, then the phone calls. Four people leave before the first new table opens |
| steps good | OK | The first row of the list lights up and one scooter comes, later the second row and three together. Nobody leaves |
| steps bad | OK | Children with one small flower are done quickly. The three new tables stay empty and get coins |
| clock good | OK | 7:50 three scooters, 8:00 the crowd and four tables are ready, 9:00 three go home |
| clock bad | OK | The crowd at 7:00 finds one table and people leave. At 7:50 three come, and the street is empty |
| predict good | WRONG | The artists are ready at 7:00. But after "The next day" the board says "Friday" again, so the day after Friday is Friday |
| predict bad | WRONG | Rain all the time and three empty tables with coins. But after "The next day" the board says "Friday" again |
| zero good | OK | An empty place, five friends, the bell rings, one scooter, five hands one after another, then the place is empty again |
| zero bad | OK | One person at a time, each one waits for a whole ride, the second one leaves before the artist is there |
| out good | OK | Tables 1 and 2 go on all the time, tables 3 and 4 are added |
| out bad | OK | The second table stays empty, and the pattern of the bride grows as slowly as before |
| up good | WRONG | Three artists sit at the bigger table, but "Pay each hour" stays ₹100 and only one coin comes. Three cores also cost the same as one core |
| up bad | WRONG | The table is closed, the line grows and people leave. But afterwards three artists cost ₹100 again, the same as one |
| room good | OK | The fourth artist stands at the door, room 2 opens, table 4 works there, later the room is locked again |
| room bad | OK | The cleaning takes longer than the ride. The artist waits at the door, the line gets red, and people leave |
| try it | WRONG | After "A full bus comes" with the first settings the green message says that the tables can serve the line, but four people of this line give up. In the first seconds "All good" stands above a red "Paid for nothing" |
| story | OK | One story with Rani, her artists and one street. The problem comes first, and each step adds one idea |
| english | OK | Short sentences and simple words. New words such as draining, cooldown and bottleneck are explained |
| tanglish | OK | It sounds like a friend. People get the respectful form, machines do not |
| facts | OK | The rules, predictive scaling, step bounds, cooldown, node scaling and databases that change their size agree with the official pages |
| code | WRONG | The note of the "Open only when somebody comes" sample says "AWS groups are for servers that stay". The other samples start and stop servers in such a group, and it can even go down to zero |
