# Review of auto-scaling

Version: 20606b4af9

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | The title now says that few people come. One of five tables works at a time, and all five get a coin |
| step 2 | OK | One busy table, the line grows to 9 in one row, faces turn red, and people leave with an empty hand again and again |
| step 3 | OK | Rani phones when more than 2 wait for each artist, a scooter comes, a table opens, up to 4 tables. Nobody leaves |
| step 4 | OK | The crowd comes out of the cinema at once, scooters are on the road while one table is open, some leave, then the line is short. The crowd is close together only for half a second at the door |
| step 5 | OK | The last table says "Closed" or "Draining", the hand is finished first, then the scooter leaves, one after another down to one table |
| step 6 | OK | First "No timer", with artists going home and coming back, then "With timer", with three tables staying open. "From the start" stands between two rounds, so nobody loses the timer |
| step 7 | OK | One artist in the morning, and she takes the first person at once. In the evening four more come. From the fifth table (second 20) to the end (second 47) the line really grows, from 8 to about 25, and "+N" grows with it, on the phone to +15. Six people give up between second 34 and 45, with a red face first, and "Gave up" goes up. Nobody in the line is covered. In Computer view a failed request is seen only for 0.2 to 0.6 seconds, but the number "Failed" turns red and stays |
| step 8 | OK | Five tables, at least three without a cone, the grandmother never rests, the line stays long and people leave. In Computer view the lines to the database show who waits |
| step 9 | OK | Morning with one table, evening with four, night with one again. Nobody turns red |
| target good | OK | Tables come one by one up to four and go one by one. The line stays short |
| target bad | OK | The bus comes first, then the phone calls. Four people leave before the first new table opens |
| steps good | OK | The first row of the list lights up and one scooter comes, later the second row and three together. Nobody leaves |
| steps bad | OK | Children with one small flower are done quickly. The three new tables stay empty and get coins |
| clock good | OK | 7:50 three scooters, 8:00 the crowd and four tables are ready, 9:00 three go home |
| clock bad | OK | The crowd at 7:00 finds one table and people leave. At 7:50 three come, and the street is empty |
| predict good | OK | The artists are ready at 7:00, and all is served. "From the start" stands between two rounds, so no day comes after Friday |
| predict bad | OK | Rain all the time and empty tables with coins. "From the start" stands between two rounds |
| zero good | OK | An empty place, five friends, the bell rings, one scooter, five hands one after another, then the place is empty again |
| zero bad | OK | One person at a time, each one waits for a whole ride, the second one leaves before the artist is there |
| out good | OK | Tables 1 and 2 go on all the time, tables 3 and 4 are added |
| out bad | OK | The second table stays empty, and the pattern of the bride grows as slowly as before |
| up good | OK | After the change three artists or three cores work, three coins come and the hour costs ₹300. "What it costs" says it too. Each bride is ready sooner |
| up bad | OK | The table is closed, the line grows from 2 to 5 and people leave. Afterwards three coins and ₹300 |
| room good | OK | The fourth artist stands at the door, room 2 opens, table 4 works there, later the room is locked again |
| room bad | OK | The cleaning takes longer than the ride. The artist waits at the door, the line gets red, and people leave |
| try it | OK | Tried on the live page at 320, 360 and 1366 pixels, and in 400 random games of 90 seconds: nobody gives up under a green message, and no red number stands beside one. After the bus with the first settings the message says that there are too many people. "+N" grows clearly, up to +16 |
| story | OK | One story with Rani, her artists and one street. The problem comes first, and each step adds one idea |
| english | OK | Short sentences and simple words. New words such as draining, cooldown and bottleneck are explained |
| tanglish | OK | It sounds like a friend. People get the respectful form, machines do not |
| facts | OK | The rules, predictive scaling, step bounds, cooldown, node scaling and databases that change their size agree with the official pages |
| code | OK | The note about AWS groups and Cloud Run is now right, in both languages. Node.js and JavaScript ran in round 1 and did not change. C#, Angular, Terraform and Kubernetes were only checked in the documentation, and never ran |
