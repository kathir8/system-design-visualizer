# Review of load-balancer

Version: af9bea8a88

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | One counter, a few customers, no line. |
| step 2 | OK | A line of 7 at the only counter, and people in red leave. |
| step 3 | OK | Three counters, but all go to Counter 1. The other two stay empty. |
| step 4 | OK | The helper sends 1, 2, 3 in turn. No line grows. |
| step 5 | OK | Counter 2 is slow. Only its line grows, some leave. |
| step 6 | OK | Counter 2 is still slow but gets fewer people. No long line. |
| step 7 | OK | Counter 2 closes, a few lose their turn, the rings of the check find it, the road becomes dotted. Later it gets people again. |
| step 8 | OK | The helper is Away, a few are turned back, the second helper starts. Then the first comes back. |
| step 9 | OK | Five counters share the big crowd, nobody is sent away. |
| turn good | OK | 1, 2, 3 in turn, all equally busy. |
| turn bad | OK | Counter 2 is slow and has the only long line. |
| shortest good | OK | The slow counter gets fewer people, all lines are short. |
| shortest bad | OK | The broken counter rejects at once, so its line is always short and it attracts more people. |
| weighted good | OK | Counter 1 is Strong and gets twice as many. |
| weighted bad | OK | Counter 1 becomes Slow but still gets the most, its line grows. |
| same good | OK | Each colour goes to its own counter every time. |
| same bad | OK | All have the same colour (one address) and all stand at Counter 1. |
| l4 good | OK | The helper only points, all pass fast. |
| l4 bad | OK | The special customer comes to a counter that cannot help. |
| l7 good | OK | The special customer always goes to Counter 3. |
| l7 bad | OK | The helper asks everybody, and the line stands before the helper. |
| try it | OK | Crowd 6, five counters, a slow and a closed counter, no helper, helper back, all rules, in both views at 320, 360 and 1366 px, and 150 random runs of the simulation. No message asks for something that is switched off, none flickers. The changed "managing" sentence is shown only when a counter is closed and the line is short or getting short. |
| story | OK | The same shop from one quiet counter to the ticket rush. The problem comes before the helper. |
| english | OK | Simple words, one idea in each step. The new ip_hash note is clear. |
| tanglish | OK | "Oru counter-aavadhu close" now says the same as the English, at least one is closed. The ip_hash note has the same condition as the English. |
| facts | OK | The documentation of NGINX says: the same client goes to the same server except when it is unavailable. The note says this now. The free NGINX notices a dead server only when a request fails, as the text says. |
| code | OK | Node.js and JavaScript ran: "Hello from ...", /health 200, others 404. C#, Angular, NGINX and Kubernetes did not run, I read each note beside its line in every type. |
