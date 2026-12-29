# Review of cache

Version: 139cb0cba0

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | There is no tray. For each student a helper walks to the far office and back, and the line gets long. The words and both views say the same. |
| step 2 | OK | The first walks fill the tray. After that the papers come from the tray and nobody walks. |
| step 3 | OK | The tray has three places. Some papers are on it, and for the others a helper walks and that student waits longer. |
| step 4 | OK | The tray is full. The third place changes, and the Timetable and Maths stay. |
| step 5 | OK | The number in the office goes up, the tray keeps the old copy in red, and students go home with it. |
| step 6 | OK | Each copy has a clock and is thrown away when its time is over. A helper walks only for the next student who wants it, as the corrected words now say in both languages. |
| step 7 | OK | After a change the copy goes away at once, the next student waits for a walk, and nobody gets an old paper. |
| step 8 | OK | The sign says "Exam tomorrow" or "Results day". The copies come from the tray and the line stays short. |
| aside good | OK | The helper looks, walks and puts the copy on the tray. After a change the old copy is thrown away, and nobody gets an old paper. |
| aside bad | OK | The tray is empty, and several helpers walk for the same Timetable at the same time. |
| read good | OK | Only the keeper walks. The helpers wait for one trip. |
| read bad | OK | The keeper is gone (the cache has stopped), and everybody waits. |
| around good | OK | The numbers of English, History and others go up only in the office. The two places keep the Timetable and Maths. |
| around bad | OK | The office has Timetable 3 and 4 while the tray shows 2 and 3 in red. Students leave with the red one until its clock is over. |
| through good | OK | Office and tray have the same Timetable number in every picture (2, 3, 5, 7), and students get it without a walk. |
| through bad | OK | English, Geography, History and Chemistry take the places, the Timetable or Maths falls out, and the lines grow. |
| behind good | OK | The tray is ahead of the office (9 and 7, 15 and 13) and shows "New". The keeper takes two papers in one walk, and the helpers stay free. |
| behind bad | OK | "Tea spilled!" or "Restarted!" with crossed papers falling out, and an empty tray. The numbers in the office never had them. |
| lru good | OK | First the Timetable and Maths, at 45.5 s Physics and English. The change needs only a few walks. |
| lru bad | OK | At 13.3 s the Timetable and Maths are gone. Everybody wants another paper, and nearly every sign says "Not there". |
| lfu good | OK | The Timetable and Maths count up from 5 to 15 and stay. Only the third place changes. |
| lfu bad | OK | The Timetable 9 and Maths 8 stay and nobody wants them. Physics is wanted often and is pushed out again and again. |
| try it | OK | All controls work at 320, 360 and 1366 pixels in both views and languages. In 3125 normal runs no live message was false or too short. Only very fast random clicks make a short one, about 1 in 75 long runs, and it was never false. |
| story | OK | One copy shop near one college, from the long line to the evening before the exam. The problem always comes first. |
| english | OK | I read all text. Short sentences and easy words, and each view has its own words. |
| tanglish | OK | I read all text. The corrected sentences say the same as the English ones, and people get the respectful form. |
| facts | OK | Quiz 4 is right now: in LRU only the last use counts, so a copy that was used often can go too. Hit, miss, time limit and all seven types are right. |
| code | OK | The notes fit their lines. I ran all 7 Node.js samples on localhost. Ten requests at once make one database read in read-through and ten in cache-aside, as the notes say. C#, Angular, browser JavaScript, Redis and NGINX were not run, only read. |
