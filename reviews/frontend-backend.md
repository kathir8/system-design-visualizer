# Review of frontend-backend

Version: 642b1ffcfd

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | One person runs between the seats and the shelves while the others sit, and some leave. In the Computer view all other screens stand still while the one program searches. |
| step 2 | OK | A wall, one salesperson for each seat, one worker, and a basket on each rope. The Computer view has phones, requests and a backend on a server. Nobody leaves with nothing. |
| step 3 | OK | The customer asks for red and the shoe turns red at once. No basket and no request moves, on wide and on phone pictures. |
| step 4 | OK | The slip with the size goes to the back, the box comes back in the ordered colour, and the colours can still be changed while waiting. |
| step 5 | OK | Seat 2 is asked for the size in the front, and only the complete slip goes out. Phone 2 shows the same with a request. |
| step 6 | OK | Seat 3 sends "Paid", the book says "3: not paid", and the red cross comes back. Seat 3 never gets a box. Phone 3 shows the same with data. |
| step 7 | OK | The back room is dark or stopped, the colours in the front go on changing, and each order comes back with nothing or "Try again later". |
| step 8 | OK | Shop, stalls and a van, or laptop, phones and a tablet, and one back for all of them. |
| together good | OK | One room without a wall. The sign in the front and the shelf in the back change at the same moment, and everybody gets a box. |
| together bad | OK | One room closes for a new colour, and everyone who comes gets nothing, also while the shelves are full. |
| separate good | OK | The front gets a new colour while the back goes on working, and everybody gets a box. |
| separate bad | OK | The back uses a new slip, the front still sends the old one, and each basket comes back with a red cross until the front has the new slip too. |
| helper good | OK | One helper for families and one for schools at the wall. Families get one pair and schools a big carton. |
| helper bad | OK | One helper hears the new price at once, the other keeps the old one, and only schools get the old price until somebody tells it. |
| rented good | OK | A rented store with workers and shelves that other shops use too. Everybody gets a box quickly. |
| rented bad | OK | One customer in three wants a name on the shoe, and these leave with nothing. The others get a box. |
| try it | OK | I tried all settings with my own script, 120 seconds each. With only the front check off, seat 2 sent 22 slips, 11 of them without a size, and got 11 boxes. So "two requests for one order" is true. Seat 3 was refused 16 times. Each message depends only on the settings and stays until the next change. At 320, 360 and 1366 pixels, in both views and languages, Pause and Restart work and nothing runs off the side. |
| story | OK | One shoe shop from start to end. It begins with one person who runs, and each step follows from the one before. |
| english | OK | Simple words. The new sentence about phone 2 names what is missing, who finds it, and that it costs two requests. The Shop sentence says the same with slips. |
| tanglish | OK | The new sentences have the same meaning and numbers as the English ones and sound natural. The note about a new page no longer sounds like "after a month". |
| facts | OK | no-cache keeps the page but asks before each use (MDN), so a new page is seen the next time it is opened. try_files takes the first file that is there, else the last name (NGINX documentation). The quiz answers are right. |
| code | OK | Each note was read beside its line in every sample that uses it. backend.separate.mjs and backend.helper.mjs ran on localhost with the right replies (201, 400, 502). Only read, not run: backend.together.mjs, backend.rented.mjs, all C#, Angular, the browser JavaScript, NGINX and Docker Compose. |
