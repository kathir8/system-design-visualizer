# Review of api-styles

Version: 38210beb56

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Each home walks to two counters and brings back full sets: 2 trips each, 42 orders back in 150 s. The words say the same. |
| step 2 | OK | Every counter has its own address and gives its ready set in one trip. |
| step 3 | OK | Each home needs one thing and gets a set of four. The number of things not needed keeps growing (216 for 72 orders, 3 each). |
| step 4 | OK | One thing of each kind needs three trips, and 9 extra things come home each time. |
| step 5 | OK | One list goes to one counter. 1 trip each, and nothing extra. |
| step 6 | OK | Home 3 sends a very long list, and the others wait behind it, in both views and on the phone. |
| step 7 | OK | Two lanes with the same work: the code lane finishes 45 while the words lane finishes 25. The bytes 08 02 10 14 are right for kind 2, count 20. |
| step 8 | OK | All ways work beside each other, each where the words put it. |
| rest good | OK | The ready set is given at once. The new example, a hotel with "oru meals" as a full plate, fits, is not the place of the story, and says the same in both languages. |
| rest bad | OK | Three trips each, with things that nobody needs. |
| graphql good | OK | One trip each, exactly what was asked, nothing extra. |
| graphql bad | OK | The worker picks the same four books for every list. The line is empty only for the first 3.4 s, then somebody waits. "Almost always waits" and "kitta thatta eppovum" both fit, in both views. |
| grpc good | OK | Short codes, both sides have the code book, and the work is fast. |
| grpc bad | OK | The browser or home without the code book is not understood: 46 lost, 23 done. The words say so. |
| soap good | OK | Forms that are not right are sent back (19), the good ones are done (39). |
| soap bad | OK | Every line of the long form is checked. The line is empty only for the first 4.4 s, then somebody waits. "Almost always waits" and "kitta thatta eppovum" both fit, in both views. |
| try it | OK | All 21 combinations ran for 120 s, and each message fits its numbers. A message changes only after a click. On the page at 320, 360 and 1366 pixels in both views and languages: nothing runs off the side, Pause and Restart work, no console errors. |
| story | OK | One school shop from start to end. The problem comes before each solution, and one idea comes in each step. |
| english | OK | Simple words. The corrected sentence about errors with the status 200 is clear and true. |
| tanglish | OK | The four corrected sentences now say "kitta thatta eppovum", the same as "almost always". Read on the page at 320 and 1366 pixels, in both views: whole and natural. The other sentences say the same as English. |
| facts | OK | The GraphQL over HTTP specification and graphql.org confirm it: an answer with data and errors has a 2xx status, usually 200. A gRPC server needs a translator (gRPC-Web proxy) for a browser. |
| code | OK | All notes were read beside their lines. The REST and SOAP samples in JavaScript and Node.js ran together in Chrome: right books for 5 and 6, "No such class" for 9. Not run: GraphQL and gRPC (packages missing), Angular, C#, DevOps. |
