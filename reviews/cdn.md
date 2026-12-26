# Review of cdn

Version: 072c49f01d

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | No town has a shop. Every rider goes to the city and back on a long road, and every order takes more than 4 seconds. The bar in the city fills quickly for each one, so the road is the slow part, as the words say. |
| step 2 | OK | The heading and the text now both speak of the morning after the final. Two or three riders stand on every road from second 6 on, and the time to get a paper stays above 6 seconds with red faces. |
| step 3 | OK | One rider from each shop goes to the city once. After that the three roads are empty for the whole 300 seconds, and all homes get their paper from the shop of their own town. |
| step 4 | OK | Fixed. A town now asks for one page 8 times before it wants the next one. The first ones wait below the shop, a rider brings the page, and the ones after them get it at once. I followed every page that a rider brought, at eight speeds and in 60 runs with uneven steps, about 4,900 pages: the next home that asked got it at once every time. Never more than three pages on a shelf, and the page asked for longest ago is the one that goes. |
| step 5 | OK | Shop view shows a letter with an envelope, Computer view shows Account, A? and a lock. The shelf never keeps it, and each one makes its own trip on the road. |
| step 6 | OK | The number in the city goes up and at least 17 old papers follow every change, at every speed I tried. The clock on the shelf runs out, the page goes away and the next one has the new number. |
| step 7 | OK | People and riders now show the number they ask for, N2 and N2?. The old page lies red on the shelf, nobody takes it, and the rider brings the new one. No old paper in 300 seconds at any speed. |
| step 8 | OK | Every closing now sends 2 or 3 riders home with nothing, then the yellow sign points to Shop 1 and all others get a paper there. Checked for every closing in 300 seconds at four speeds. |
| step 9 | OK | The sign says "We won the final!" in Shop view and "Final today!" in Computer view, and both fit their text. All shelves are full from the first picture, and nobody uses the long road. |
| pull good | OK | Six trips in all, two from each town, then the roads stay empty. Each trip starts only when a home has asked. |
| pull bad | OK | The six pages disappear after 5 seconds, so 241 of 243 orders had to wait for a rider. Never more than 2 of the last 12 orders were found in the shop, also with uneven steps. |
| push good | OK | All pages are on the shelves before the first home asks. The city sends N to the three towns, then S, so no riders stand on each other. A change now waits until two homes are about to leave: 2 to 6 homes got the old News after every one of about 2600 changes, at four speeds with a rare dropped picture. "A few homes" is true. |
| push bad | OK | News and Sport are on every shelf before anybody asks, sent in the new order, one town after the other. Only people who want the Cinema page go home with a red cross, from the first one to the last one. |
| mid good | OK | When the clocks run out, three riders come to the bigger shop, exactly one rides on to the city, and two wait below the bigger shop and get the same page. The same in every round of 180 seconds. |
| mid bad | OK | Each town wants its own two pages. In 82 stops the bigger shop never had the page the rider needed, although other pages lay there, and every rider went on to the city. |
| book good | OK | The small signs of Town 2 change to Shop 1 before Shop 2 closes. In nine closings nobody came to the closed door. |
| book bad | OK | At every closing the homes of Town 2 ride to the closed door again and again, 8 to 13 times together, while their signs still say Shop 2. Then the signs turn yellow and they go to Shop 1. |
| signs good | OK | Each closing sends 2 or 3 riders home with nothing, and the sign changes in less than a second. The next ones go to Shop 1. The sentence about the same name is gone. |
| signs bad | OK | Every home has its own sign now. Two homes of Town 1 have a yellow sign to Shop 2 and need 3.2 seconds, their neighbour needs 1.4 seconds, and Shop 1 is open the whole time. |
| try it | OK | 500 runs with random clicks in the version before, and nothing here changed except the smaller riders on the phone. Every message stayed about 3 seconds or longer, and was at most 3 seconds late. Green was beside a sad face for at most 0.4 seconds. New: on a 320 px phone with a big crowd and News 12 and 13, the boxes of four waiting homes stand side by side and can be read in both views. In Shop view the next rider covers the question mark, but not the number. |
| story | OK | One newspaper, one city and three towns from start to end. The problem comes first, each step adds one idea, and the days in steps 2 and 9 fit together now. |
| english | OK | Short sentences and easy words. Shop words and computer words stay in their own view, also in the messages, the buttons and the picture. |
| tanglish | OK | Sounds like a friend talking. The spellings pogudhu and vendam are the same everywhere, and vera kadaiku is now written without a dash. People get the respectful form and machines do not. |
| facts | OK | Time to live, new names for new files, push and pull, origin shield, DNS answers that are remembered, anycast and the private page are all correct in simple words. An edge server that drops the file asked for longest ago is also how real caches work. |
| code | OK | Node.js and C# ran on localhost and gave the same answers for GET and HEAD, and the JavaScript page worked with the Node.js one. Terraform and NGINX were compared with the official documentation, also the empty locations list and the accelerator. Angular was only read. |
