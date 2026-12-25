# Review of api

Version: 029908d851

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | New pictures opened. Homes walk into the back room, boxes move and get red edges, and nearly every home goes home with "Got nothing" (97 of 98 in 180 seconds). Same in Computer view and on the phone. |
| step 2 | OK | New pictures opened. The line that is asked turns yellow, and every home gets a number, a place or a price. The shelf starts at 7 to 12, and a parcel that is asked for is never on the shelf (32 questions, 0 on the shelf). |
| step 3 | OK | New pictures opened. The parts of a line light up one after the other. No. 3 is asked, it is not on the shelf, and the answer is "Erode". On the phone the moving label stands beside the person. That the label is not cut while it moves I tested in the browser in the last round, and not again. |
| step 4 | OK | New pictures opened. No address gives "No address" (400), the cake gives "Not on the board" (404), the shelf stays in order, and Home 1 comes again and gets a number. The browser test is from the last round. |
| step 5 | OK | New pictures opened. Worker and machine change places, and so do the old and the new program. The board stays the same and nobody is refused in 180 seconds. The browser test is from the last round. |
| step 6 | OK | The fault is gone. Home 3 was refused in 0 of 2100 runs of 110 seconds, and Homes 1 and 2 were sent away in every run. In the browser I looked at every drawn frame at 360 and 1366 pixels in both views, also with several restarts: Home 3 (Phone 3) never had "No PIN code", and the others did. The PIN tag of the home and of its person always agree. With both lines on the board nobody was refused. No label was cut. |
| step 7 | OK | New pictures opened. Three people go to three shops and all three answers come home. Computer view has Map, Weather and Bus with fitting pictures. The browser test is from the last round. |
| open good | OK | New pictures opened. Four homes ask without a card, and all go home with an answer, after about 3.5 seconds each. |
| open bad | OK | New pictures opened. Home 3 sends one child after another, the line grows to 5 or 6, and the others wait behind it. One answer takes about 6.9 seconds. |
| partner good | OK | New pictures opened. The two shops have a card and their bills grow. The stranger has no card and gets "No card" (401) every time. |
| partner bad | OK | New pictures opened. The stranger has the card of the sweet shop, his parcels are accepted, and that bill grows twice as fast (26 and 13 after 70 seconds). |
| private good | OK | New pictures opened. Driver, packer and cashier get the PIN tag at the same moment, also the ones on the way. Nobody was sent away in 500 runs of 100 seconds. |
| private bad | OK | New pictures opened. The board says "Nothing is written here". Driver and packer get answers, the new worker gets "Wrong guess" (404) again and again. |
| composite good | OK | New pictures opened. One person waits at the wedding planner, three helpers go out at the same time, and one bag comes home with all three things. The places of the planner are empty when the bag leaves. |
| composite bad | OK | New pictures opened. The flower shop (Map API) has a red edge and "Slow today". The other two things are already with the planner, but the home still has nothing. It takes 11.9 seconds and not 6.6. |
| try it | OK | I ran all 24 settings again, and the message was true each time. I tested three settings with PIN tags again in the browser at 360 and 1366 pixels in both views: the tags are on the right homes and nothing is cut. The setting with both lines I saw in the browser in the last round. |
| story | OK | The text did not change since the last round. One courier shop from start to end, and each step follows from the one before. Step 6 and its picture agree now. |
| english | OK | The text did not change since the last round, when I read all of it. Short sentences and easy words. Shop words stay in Shop view and computer words in Computer view. |
| tanglish | OK | The text did not change since the last round, when I read all of it. It sounds like a friend talking. People get the respectful form and machines do not. |
| facts | OK | The text did not change since the last round. 201, 400, 401, 404 and 429 are used correctly, and so are the four types, OpenAPI, Postman and the gateways. |
| code | OK | I ran Node.js and C# again with 27 requests, C# in Production and in Development mode. Normal requests agree. Broken text gives 400 and "I cannot read this" in both modes, and /api/all without values gives 400 in both servers. The JavaScript sample worked with both. OpenAPI now has the 400 of /api/all. Angular, OpenAPI and NGINX I only read. |
