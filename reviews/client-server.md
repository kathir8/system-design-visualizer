# Review of client-server

Version: 51ed11db56

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Three tables with their own stoves and no kitchen. Each dosa takes 6 seconds and has another shape and colour. The phones fill a bar for as long and then show 171, 192 and 163. |
| step 2 | OK | One kitchen with a price board. A waiter carries the slip there and the dosa back in about 2.5 seconds, and all dosas look alike. All phones show 184, the same number as on the server. |
| step 3 | OK | With no order on the way the cook has closed eyes and the word Resting, and the server says Waiting. The cook starts only after a slip arrives. In 20 runs of 120 seconds no answer came without a question. |
| step 4 | OK | A family of three, a student and a parcel box get the same dosa from one kitchen. A laptop, a phone and a TV show the same 184 on different screens. |
| step 5 | OK | Only Table 2 sends a red slip with ₹5, or a message with 500, and it is refused every time. The stove stays cold for that order. Tables 1 and 3 always get their dosa. |
| step 6 | OK | Every order goes on from the kitchen to the batter shop with an empty pot and comes back with a full one. The dosa is on the stove only after that. In the computer view our server asks the stadium server for each request. |
| step 7 | OK | Table 2 is empty for 8 seconds while Tables 1 and 3 still get dosas, then it is back. Later the kitchen is grey and closed, and in all 600 closings I ran every table got nothing. Only a dosa already on its way still arrived, at most 0.9 seconds later. |
| step 8 | OK | Five full tables with only plates, and one kitchen that serves all of them in about 2 seconds each. Five phones get their green tick from one server, and nobody gets nothing. |
| two good | OK | Two tables and no waiter. The chair is empty while the customer walks to the cook. Somebody else waits at the cook less than 1 percent of the time, so there is no line. |
| two bad | OK | All five tables walk to one cook, and 2 to 4 people stand in line nearly all the time. Each dosa takes about 7 seconds. In the computer view the letters wait at the database in the same way. |
| three good | OK | Counter and cook work at the same time, and an answer takes about 5 seconds instead of 7. After the first 3 seconds almost nobody stands in line. Small note: at the very start all five orders come together, so 3 or 4 wait for about one second. |
| three bad | OK | The counter is grey and empty with the word Away, and the cook behind it rests all the time. Every waiter comes back with a red cross and no table ever gets a dosa. The database also only waits. |
| thin good | OK | The tables have only plates, and the kitchen brings the same dosa to each of them in about 2.4 seconds. The phones show dots and then the same green tick. |
| thin bad | OK | Rain falls on the way, and the waiters need about 3 seconds in each direction. Each dosa takes 7 seconds, and the tables show Waiting most of the time. The phones wait for slow letters. |
| thick good | OK | I drew the first seconds again, wide and tall. The stove of the kitchen now stays cold, and the waiters carry a pot of batter to each table once. Then each table lights its own stove, the kitchen turns grey and closed, and the tables still make dosas. The phones work on in the same way. |
| thick bad | OK | The kitchen only gives batter at the start, with a cold stove, and then rests. Table 2 has a tiny stove and the red words Cooking slowly, and needs over 30 seconds for a dosa while the others need 6. Phone 2 has a slow red bar. |
| try it | OK | I drew the settings crowd, closed, alone, changed price, went home and empty in both views. Each picture matches its message, and with five tables a line really stays. Small note: after the kitchen opens again, a table can still show Got nothing for up to 2.4 seconds beside the green message. |
| story | OK | One dosa shop from start to end. First everyone cooks alone and slowly, then one kitchen helps, and each step adds one idea: who asks first, many kinds of clients, checking, asking another server, and who can stop everything. |
| english | OK | I read all steps, types, messages, recap, quiz and code notes. The sentences are short and the words are easy, and client, server, request, response and database are explained when they first come. |
| tanglish | OK | It says the same as the English and sounds like a friend talking. People get the respectful form, such as varuvanga and suduvanga, machines do not, and headings, labels and quiz questions stay in English. |
| facts | OK | Client and server as jobs, never trusting the client, two-tier and three-tier, thin and thick clients, and what stops when a server stops are all correct in simple words. |
| code | OK | I called the Node.js handler with right, wrong and broken orders and got 200, 400 and 404 as the notes say, and the C# sample builds without warnings. I only read the browser, Angular, NGINX and Docker samples. They use the same address and port, and the notes match the lines. |
