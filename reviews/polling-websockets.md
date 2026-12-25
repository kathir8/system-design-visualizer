# Review of polling-websockets

Version: 2e667ba470

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Each home calls once and hears "Not yet". All three cycles stand on the ready shelf from about 13 s, nobody calls again and no news is heard in 120 s. Nothing resets any more, so "nobody at home knows" stays true. |
| step 2 | OK | The three homes call again and again. 71 of 83 calls end with "Not yet", and 10 cycles come home, first after about 11 s. This is the "sometimes yes, mostly not yet" of the words. |
| step 3 | OK | The homes call nearly without a rest. The mechanic is on the phone 99 percent of the time, the cycle on the table is grey and no cycle gets ready in 120 s. |
| step 4 | OK | The homes call rarely and the mechanic repairs 78 percent of the time. Ready cycles stand on the shelf, and news is late by about 7 s, shown in red. |
| step 5 | OK | The homes stay on a green line while the mechanic works. News goes out at once, late by about 1 s, no answer is empty, and after each answer the home calls again. |
| step 6 | OK | One call for each home, all lines stay green. "Ready!" and "+ Bell" go both ways on the same line. 24 news and 68 wishes with only 3 calls. Every cycle that came home after "Bell is coming" had its yellow bell, 23 of 24 in all; the first one came before its home had asked. |
| step 7 | OK | Three homes hold all three lines. All 37 calls of Home 4 hear the busy tone, and its ready cycles wait on the shelf without news. |
| step 8 | OK | Home 1 has no open line and calls now and then, 15 calls in 120 s. Home 2 has one open line with 1 call, and news and bells go both ways on it. All of its cycles had a bell. The train app and the chat can be seen side by side. |
| poll good | OK | Two homes call now and then. All lines are free 56 percent of the time and the mechanic repairs 76 percent of the time. News is late by about 3 s and never red, so "a little late, and that is fine" is true now. |
| poll bad | OK | The homes call almost without a rest and 136 of 139 answers are "Not yet". The mechanic is on the phone 92 percent of the time and only one cycle gets ready in 120 s. |
| long good | OK | Big repairs. All homes stay on a green line, 16 cycles come home about 1 s after they are ready, and there was no empty answer in 120 s. |
| long bad | OK | Small repairs. After every news the line goes away and the home calls again, 51 calls for 50 news. The mechanic is on the phone 49 percent of the time, which is the "about half" of the words. |
| sse good | OK | Three calls bring 75 news. The green lines never close and the "Ready!" words follow each other on them, and no home calls again. |
| sse bad | OK | Each home has a green line for listening and a blue second line for each wish. 79 calls in 120 s and the mechanic is on the phone 56 percent of the time. All 13 cycles that came home had their bell. |
| ws good | OK | Two calls carry 26 news and 77 wishes. "Ready!", "+ Bell" and "OK" pass each other on one green line. 25 of 26 cycles have a bell, and the one without came before its home had asked. |
| ws bad | OK | A line breaks with a red cross while the home still smiles. "Ready!" gets lost at the cross, then the home notices "So quiet..." and calls again. 16 of 57 news were lost. |
| try it | OK | I ran all 15 settings for 120 s, and each live message is true for its setting. "Only listen" with bells and two lines: 57 of 57 wishes hear the busy tone, as the message says. "Stay until news" with bells and two lines: 32 of 43 wishes are refused and 11 get through, which fits "often". Switching to another way leaves no hidden switch on. |
| story | OK | One cycle repair shop from start to end, with the same mechanic and homes. The silence comes first, then too many calls, late news, waiting on the line, the open line and its limit. Each step follows from the one before. |
| english | OK | I read the new messages, the changed notes and the changed type texts, after reading everything in the last round. The sentences are short, the words are simple and the hard words are explained. |
| tanglish | OK | I read the new messages and the changed texts again. "Adikkadi busy tone kekkudhu" and "busy tone mattum thaan" say the same as the English. People get the respectful form and machines do not. |
| facts | OK | The browser "usually" connects again by itself, HTTP/1.1 allows "about six" connections in both languages, a WebSocket does not come back by itself, and long polling can give an empty answer after a long quiet time. All correct. |
| code | OK | Only a comment in the Node.js WebSocket sample changed since the last round, and it is true. In that round all Node.js and C# backends ran, the four JavaScript pages ran in Chrome, and the Server-Sent Events page came back after 502 answers without a gap. NGINX, HAProxy and Angular samples were only read. |
