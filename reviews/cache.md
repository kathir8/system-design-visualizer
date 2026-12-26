# Review of cache

Version: 66b053c855

After the last review only six Tanglish words changed, from "per" to "peru". Nothing that moves or is drawn changed. For this version I opened every picture again, read all text again, ran the tests and the proofs, and ran each picture for 150 seconds.

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | No tray. All three helpers walk to the office for every student, and three lines with sad faces fill the picture. In Computer view the requests get red edges. |
| step 2 | OK | Timetable, Maths and Physics come on the tray. After 5 walks in 150 seconds nobody walks any more, 143 papers come from the tray. The changed sentence "indha edathuku peru thaan cache" is right and natural. |
| step 3 | OK | Three places. Some papers fly from the tray, for others the sign says "Not there" and a helper walks. 77 found and 29 not found, so more than half is true. |
| step 4 | OK | The tray is full, only the third place changes (English, History, Physics), Timetable and Maths stay in every picture. "Indha rule-ku peru LRU" is right. |
| step 5 | OK | The office shows Timetable 2, 3 and 4, the tray keeps number 1 in red with "Old". Students leave fast with a sad face and a red paper, 61 in 150 seconds. "Pazhaya copy-ku peru stale" is right. |
| step 6 | OK | Every copy has a clock that runs down. Old copies are crossed out, a helper walks, and the number on the tray follows the office. 39 old papers, against 61 in step 5. "Indha limit-ku peru TTL" is right. |
| step 7 | OK | In every picture the tray has the same number as the office, and helpers walk after a change. No old paper in 150 seconds. "Idhuku peru invalidation" is right. |
| step 8 | OK | The sign says "Exam tomorrow" or "Results day". The crowd wants the Timetable, all 184 papers come from the tray, no walk, and the lines stay very short. |
| aside good | OK | The teacher stands at the counter, the helper walks, the office number goes up, and the old copy is crossed out in the same moment. No old paper in 150 seconds. |
| aside bad | OK | At 27.7 seconds the tray is empty and all three helpers are away for the same Timetable, while the lines grow to three and four people. The changed sentence "Idhuku peru cache stampede" is right. |
| read good | OK | Only the keeper with the green cap walks, the three helpers stay and wait. 14 walks for 42 papers that were missing. |
| read bad | OK | The sign says "Keeper went home" or "Cache stopped". Helpers stand and wait, the lines are full of sad faces, and only 4 people were served in 150 seconds. |
| around good | OK | Teachers bring English, History and others, the numbers in the office go up, and the two places stay with Timetable and Maths. |
| around bad | OK | The office has Timetable 3 while the tray still shows the red 2, and students leave with it until the clock is over. 30 old papers in 150 seconds. |
| through good | OK | Office and tray have the same Timetable number in every picture, and the students after that get it from the tray. No old paper. |
| through bad | OK | English, Geography, History and Chemistry take the places, Timetable and Maths are pushed out 66 times together with others. Helpers walk for teachers and for students. |
| behind good | OK | The tray shows Timetable 9 with "New" while the office has 7. The keeper carries two papers in one walk, and the teachers leave at once. Nothing is lost. |
| behind bad | OK | "Tea spilled!" or "Restarted!", the tray is empty and the crossed papers fall out. 10 spills lost 17 new papers in 150 seconds. |
| lru good | OK | First Timetable and Maths, at 45.5 seconds Physics and English, later the other way round again. |
| lru bad | OK | Timetable and Maths are there at the start and are gone at 13.3 seconds. Every student wants another paper, and nothing was found in 150 seconds. |
| lfu good | OK | The numbers of Timetable and Maths go up from 5 to 15, and only the third place changes, always with 1. |
| lfu bad | OK | Timetable 9 and Maths 8 stay and nobody wants them. Physics is wanted often, but the third place changes again and again. |
| try it | OK | The picture starts with "No tray" and a long line, and the red message says the same. The controls are there on phone and laptop. The many ways to use it were tested in the older review. Nothing changed there, and its tests passed again. |
| story | OK | One story in one copy shop, from the long line to the evening before the exam. The problem comes before each solution. |
| english | OK | I read all text again: steps, types, live messages, recap, quiz and notes. Short sentences, simple words, and no words of the wrong view. The English did not change. |
| tanglish | OK | I read all text again. All six changed places are right. The "per" that is left means people, or your own name in an app ("un per"). It sounds like a friend, people get the respectful form and machines do not. |
| facts | OK | Hit, miss, TTL, stampede, invalidation and all seven types are explained right. The notes about Redis and NGINX read right too. They did not change, and they were checked in the official pages in the older reviews, not again now. |
| code | OK | No sample changed. I read all notes again, and the test that compares them with the sample files passed. I did not run the samples again. The Node.js and C# samples ran in the older reviews. |
