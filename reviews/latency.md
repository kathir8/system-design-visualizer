# Review of latency

Version: 33b9160cd2

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | One home, a long road, one person with an iron. The bar shows 7.6s, and 6.4s of it is blue road. The cycle is on the road most of the time, nothing lies in the pile, and the home is unhappy, as the words say. |
| step 2 | OK | The shop is near and the road is short. The yellow part is as long as before, and the bar shows 3.6s, about half. The home is happy. |
| step 3 | OK | Three homes send, one person irons. The pile grows to 21, the red part grows to 26s and more, 8 or 9 are done in 10 seconds, and all homes become unhappy. |
| step 4 | OK | Three people iron. 18 to 21 are done in 10 seconds, the pile is 0, and there is no red. Road and ironing are as long as in step 2. |
| step 5 | OK | The machine fills up to 8 and only then starts. As many are done (19.9 on average, 16 or 24 at one moment). The red waiting part is back, and the bar shows 5.2s to 6.1s. |
| step 6 | OK | Home 1 and Home 2 send shirts and are served quickly. Home 3 sends silk sarees and is unhappy every time. The average stays low, and only the slowest time shows the wait of Home 3. The saree has creases before the ironing and none after it. |
| step 7 | OK | Home 1 has its own table and is served quickly. The wedding hall uses the big machine: it waits longer (about 6.3s), but gets many shirts. The number under the hall fits its bar. The cycles now start to the right of the hall and do not drive over it. |
| road good | OK | Short road, two people, pile 0, 3.6s, happy homes. |
| road bad | OK | Long road, three people who are mostly free, pile 0, 7.6s, nearly all blue. The homes become unhappy. |
| count good | OK | One person counts at each door, one shirt in a bundle, and the counting part is very short. The machine starts with one shirt, as the text says. |
| count bad | OK | Six in each bundle. They are counted one by one, and the counting is the longest part. The machine then irons all six at once. |
| line good | OK | Two homes, two people, pile 0, no red. |
| line bad | OK | Four homes, the same two people, pile up to 22, and the red part is far longer than the yellow one. |
| work good | OK | Cotton shirts, a short yellow part, 3.6s, happy homes. |
| work bad | OK | Silk sarees, short road, pile 0, a long yellow part, unhappy homes. |
| bundles good | OK | One shirt in each bundle, and the two numbers are always the same. |
| bundles bad | OK | Only 2 to 4 bundles in 10 seconds, but five clothes in each, so 10 to 20 clothes. |
| clothes good | OK | Three people, big bundles. 4 to 6 bundles, but 20 to 30 clothes, mostly 25 or 30. |
| clothes bad | OK | All three people iron all the time, and the pile is 10 to 18. 15 to 18 small handkerchiefs are done, against 20 to 30 clothes on the good day. So it is always fewer, as the new words say. In the Computer view 1.7 MB against 25 MB is far less. |
| try it | OK | Shirts now keep coming while the slider moves, at every speed: for example 50.5 sent of 51 planned, and 29.4 of 29.9. I ran all 72 settings and 500 runs with random changes. Each message fits the picture, no green message stands beside a red face or a pile above 3, the time bar always fits, and the largest pile of 31 fits. |
| story | OK | One iron shop, one Monday, one problem after another. Each step teaches one idea and follows from the one before. |
| english | OK | Short sentences and easy words. Shop words are only in the Shop view, and computer words only in the Computer view. |
| tanglish | OK | It sounds like a friend talking. People get the respectful form, machines do not. I judged it by reading. |
| facts | OK | Latency, throughput, batch, p95, the four parts of the time and the two ways to count are correct. |
| code | OK | The samples agree with each other, and the notes fit the lines. The Angular sample now has a message also when no answer comes. |
