# Review of cdn

Version: 69fc1037e5

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | One shop in the city and three far towns. Somebody rides the whole road for every paper, and the city has hardly any line. |
| step 2 | OK | Four homes in each town. Two or three riders stand in line on each road, and some of them become unhappy. |
| step 3 | OK | Each town has a shop with the News. After the first trip the long road is empty and the bar of the city stays empty. |
| step 4 | OK | Each shop has at most three pages. For a page that is missing the homes wait at the shop while its rider is on the long road, and the next ones get it at once. The corrected Tanglish now says "the three pages that were asked for last", like the English. |
| step 5 | OK | The shops keep only the News, never the letter (the account page). For each letter a rider goes to the city. |
| step 6 | OK | The city has News 2 and 3 while the shops give 1 and 2 in red. When the clock is over the page is gone, and the rider goes when the next home asks. This is what the new words say. |
| step 7 | OK | The homes ask for "N2" while the shop has a red 1. They wait for the rider, and no home ever has a red paper. |
| step 8 | OK | Shop 2 is closed, the sign of Town 2 points to Shop 1, and the homes come back with a paper from there. |
| step 9 | OK | "We won the final!" or "Final today!". Four homes in each town, all pages in the shops, and nobody on the long road. |
| pull good | OK | At first one rider for each page and town. From 13.3 s all shops have both pages and the road stays empty. |
| pull bad | OK | Six pages with a very short time. The shops are half empty, riders are always on the road, and homes wait at every shop. |
| push good | OK | The first rider leaves the city before anybody asks. The shops have News 2, 3 and 5 like the city. |
| push bad | OK | The Cinema page is only in the city. Homes that want it get a red cross, and no rider goes to ask. |
| mid good | OK | All three riders come to the bigger shop, only one goes on to the city, and the others wait there. |
| mid bad | OK | Each town wants other pages. The riders stop at the bigger shop and still go on to the city. |
| book good | OK | The homes of Town 2 change to Shop 1 one after the other while Shop 2 is still open. Nobody comes back with nothing. |
| book bad | OK | Shop 2 is closed, but the homes still show Shop 2, go there and come back unhappy with nothing. Later they show Shop 1. |
| signs good | OK | One sign for the town changes to Shop 1 as soon as Shop 2 closes, and the next riders go there. |
| signs bad | OK | Two of three homes in Town 1 are led to Shop 2, although Shop 1 is open. They are still on the way when their neighbour has the paper. |
| try it | OK | All controls work at 320, 360 and 1366 pixels in both views and languages. In 10000 normal runs 2 live messages were too short and none was false. Fast random clicks make a short one in about 1 of 55 long runs, and none was false. |
| story | OK | One newspaper, one city and three towns from start to end. Each step brings one new idea, and the problem comes first. |
| english | OK | I read all text. Short sentences and easy words, and each view has its own words. |
| tanglish | OK | I read all text. The corrected sentences in step 4, step 6, the live messages and the notes say the same as the English ones. |
| facts | OK | Hit, miss, time to live, pull, push, origin shield, DNS routing and anycast are right. The note about the health check is right now: three failed checks in a row, and the check does not say why. |
| code | OK | The notes fit their lines. The Node.js sample ran on localhost: /api/news has s-maxage=10, /files/news.2.txt one year and immutable, /api/account no-store, and an unknown file gives 404. C#, Angular, browser JavaScript, Terraform and NGINX were not run, only read. |
