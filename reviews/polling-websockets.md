# Review of polling-websockets

Version: 38aa773045

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Three homes each call once, hear "Not yet", and three ready cycles stay in the shop with nobody told. |
| step 2 | OK | The homes call again and again. 71 answers are "Not yet" and 10 cycles are given. |
| step 3 | OK | The mechanic is on the phone 99% of the time, and no cycle is finished. |
| step 4 | OK | Few calls, the work goes on, but the news is 7.3 s late. |
| step 5 | OK | The homes stay on the line. News comes after about 1 s, and no answer is empty. |
| step 6 | OK | Three calls in all. 24 news and 68 wishes go over the same open lines. |
| step 7 | OK | Two lines and more homes: Home 4 calls 37 times and always finds it busy. The computer view shows the same. |
| step 8 | OK | Each place uses the way that the words name. |
| poll good | OK | Two homes call now and then. All lines are free in between, the bench keeps moving, and the news waits a little. |
| poll bad | OK | 136 of 139 answers are "Not yet". The mechanic is nearly always on the phone, and the bar hardly moves. |
| long good | OK | All three stay on green lines and get their cycle at once. Nobody hears "Not yet". |
| long bad | OK | After every answer a new call comes. The mechanic is on the phone 49% of the time. |
| sse good | OK | Three calls in all, and 75 news on them. Nobody calls again. |
| sse bad | OK | A second blue line opens for every bell. 79 calls, 77 of them for wishes. |
| ws good | OK | Two calls. Bell, OK and Ready! go over the one green line of each home. |
| ws bad | OK | The line turns red with a cross, and the news stops there (16 lost). Later the home notices it and calls again. The corrected Tanglish says exactly this. |
| try it | OK | Each combination fits its message, also after 2400 random clicks, and no message changes without a click. On the page at 320, 360 and 1366 pixels in both views and languages: nothing runs off the side, Pause and Restart work, no console errors. |
| story | OK | One cycle repair shop from start to end. Each step follows from the one before. |
| english | OK | Simple and short. The note about buffering now gives the reason clearly. |
| tanglish | OK | The corrected sentences of quiz 4 and of the open line say the same as English. The rest was compared line by line. |
| facts | OK | Checked: 101 and the accept key, the mask, reconnecting with Last-Event-ID, six connections with HTTP/1.1, NGINX buffering and its 60 s timeouts. |
| code | OK | The note now says "This list can be empty", in both languages and in the comment of frontend.poll.js. It is true: 1 of 10 answers was empty when I ran both samples. On the page at 320 and 1366 pixels it stands at the marked line news.filter (Node.js) and news.Where (C#). The four pairs in JavaScript and Node.js ran in Chrome. Not run: Angular, C#, DevOps. |
