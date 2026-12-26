# Review of ip-dns

Version: b3b20e9edc

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | All doors say "Door ?", and people knock at one after another. 74 cakes in 200 seconds, 6.1 seconds each. When two people pass each other, only the front "?" is drawn, for half a second at most. Nobody stands in a door |
| step 2 | OK | Every door has a number, and everybody goes straight to Door 24. 115 cakes, 2.6 seconds each, so the text "back soon" is true. The signs with 24 can be read |
| step 3 | OK | Home 2 shows a red 42, stands at Flowers and comes back with a red cross every time: 38 times nothing, never a cake. Homes 1 and 3 always get theirs |
| step 4 | OK | The bubble with "?" goes to the desk, "24" comes back, then the person walks to Door 24 and carries the cake home. 70 of 70 get a cake, 4.8 seconds each |
| step 5 | OK | The call goes to the market office, the street office and Anbu's list, one after another, and the desk writes each answer. 7.9 seconds each, longer than step 4 as the text says |
| step 6 | OK | The first call goes to the offices, the next ones get "24" at once from the notebook. 84 of 84 get a cake. Nobody runs through anybody now. On the phone a number behind another one is gone for 0.5 seconds at most, and people at the door keep theirs |
| step 7 | OK | Red Door 24 in the notebook, people stand at the empty shop and get nothing. Then the note runs out, the desk asks again and everybody finds Door 37. On the phone a paper without a number is seen behind another one for 0.3 seconds, 0.7 at most |
| step 8 | OK | Four homes want cakes, books and flowers, and each one reaches the right shop: 109 of 109. The calls at the desk are in the order in which they came, and the front number can always be read |
| public good | OK | Every home gets its cake at Door 24, 120 of 120. People with a cake and people with a sign pass each other in the street, and the sign in front can be read |
| public bad | OK | Three pranksters with dark caps come again and again. The line at Door 24 is straight and grows to three or four, and homes wait 5.5 seconds, not 2.6. Homes that stand in the line keep their number 24, it is gone only for 0.1 seconds while the line moves up |
| private good | OK | The two workers inside the building get flour every time (84), and the stranger stays outside the wall and gets nothing every time (45). Nobody walks through the wall |
| private bad | OK | The worker gets flour, and both friends stop on the street between other buildings that also have a Room 5, and get nothing: 90 of 90 |
| static good | OK | The day counter goes from 1 to 15, Anbu Cakes stays at Door 24, and an old number still works: 120 of 120 |
| static bad | OK | Two doors have the number 24. Some people come to Books and go home with a red cross: 52 times nothing, 77 cakes. This matches "some people" |
| dynamic good | OK | The room number under each guest changes every day, and still every guest gets a cake (119 of 119). Nobody comes to look for them, as the text says |
| dynamic bad | OK | The shop is at another door each day, and people stand at the grey door of yesterday. 136 times nothing, no cake at all |
| v4 good | OK | Short numbers 11, 24 and 42 on the doors and on the signs. Each home reaches its own shop and carries the right thing home, 120 of 120 |
| v4 bad | OK | The toy shop says "No number" in red. Homes 2 and 3 stop on the street with "?" and go home with a cross each time, and Home 1 gets its cake |
| v6 good | OK | All four doors have long numbers, the toy shop too. 130 of 130 reach their shop. The long numbers fit into the doors on the phone |
| v6 bad | OK | Only Home 2 stops on the street and gets nothing (47 times). Homes 1 and 3 always succeed (86), as the text says |
| a good | OK | The list has one line with a number for each name, and each home goes to the shop of its line: 87 of 87. The list can be read at all times |
| a bad | OK | One green line and two red lines with Door 24. Homes 2 and 3 stand at the empty shop and get nothing 58 of 58 times, and Home 1 gets its cake at Door 37. Nobody runs through anybody at Door 24 now |
| cname good | OK | After the move only the line of Anbu Cakes changes to Door 37, and all three names still lead to the shop: 83 of 83 |
| cname bad | OK | Anbu Cakes says "removed", every answer is a red cross, nobody walks, and 132 of 132 get nothing while the shop is open. The calls stay on their own lines now and do not slide through each other sideways |
| mx good | OK | The home goes to Door 24 for a cake, and both senders bring their letters to the post room at Door 52 and get a green tick: 87 of 87 |
| mx bad | OK | The letters line is red and shows the old post room. Both senders stand at the closed door and come back with "Not delivered", 58 of 58, and the home still gets its cake |
| try it | OK | Buttons, all 7 messages and numbers are right in two simulated hours of random clicks: no message was too short, and no green message stood beside a failed home. With 4 homes on the phone a number is gone for 0.6 seconds at most. In 40 turns of the phone nobody stood on "On the way" any more. Only a call touched the words "Enquiry desk" for two frames |
| story | OK | One story with Anbu Cakes and the same homes from the first knock to Diwali. The problem comes first in steps 1, 3, 5 and 7, and each step follows from the one before. A child can tell it again |
| english | OK | I read all steps, types, messages, recap, quiz and notes. Short sentences and easy words. The hard words IP address, DNS, cache and TTL are explained when they come. The changed note about step 7 is clear |
| tanglish | OK | It sounds like a friend: people get the respectful form (solluvanga, poranga), machines do not (anuppum, kekkum). It says the same as the English, also in the note about step 7, and headings and labels stay English |
| facts | OK | Root server, .com server and name server, cache and TTL, private addresses, IPv4 with about four billion, AAAA, CNAME and MX are right. The example names and the numbers 203.0.113.x, 192.168.1.5 and 2001:db8:: are reserved or private ones |
| code | OK | The Node.js sample ran as a copy on 127.0.0.1 in the first review and gave 200 and 404 correctly, and it did not change. I only read the C#, Angular, JavaScript, Terraform and Kubernetes samples, and found no mistake. The notes match the marked lines, and their tests pass |
