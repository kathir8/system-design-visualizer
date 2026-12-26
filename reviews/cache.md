# Review of cache

Version: bf5278e2fe

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | No tray. Every helper walks to the office for every student, and the three lines fill up to nine waiting people with red faces. The words say the same. |
| step 2 | OK | Timetable, Maths and Physics come on the tray one by one. After the first walks all three helpers stay in the shop, and every copy flies from the tray. |
| step 3 | OK | Three places. Hits fly from the tray, misses make a helper walk. In 180 seconds about 75 of 100 papers are found, so more than half is true. |
| step 4 | OK | The tray is full after 12 seconds and the first copy goes at 17.5 seconds. Only the third place changes, Timetable and Maths stay all the time. |
| step 5 | OK | The office shows Timetable 2, 3 and 4, the tray keeps the red number 1. Students leave fast, with a sad face and a red paper. |
| step 6 | OK | Every copy has a clock. After each of the changes in 180 seconds, 3 to 5 students get an old Timetable, and then the copy goes and a helper walks. |
| step 7 | OK | At a change the copy is crossed out at once and a helper walks. In 180 seconds nobody left with a lower number than the office had. |
| step 8 | OK | The tray starts full, a crowd wants the Timetable, every copy comes from the tray, and never more than one person waits behind another. |
| aside good | OK | The same helper looks, walks and fills the tray. The old copy is crossed out in the moment when the office gets the new Timetable. Nobody got an old one in 180 seconds. |
| aside bad | OK | When the clock of the only copy is over, all three helpers walk for the Timetable, and the line grows from 3 to 6, then from 5 to 8 and 9. |
| read good | OK | Only the keeper with the green cap walks, once for all who wait. In Shop view the sheet now comes from the keeper. The helpers never leave. |
| read bad | OK | The sign says that the keeper went home, all helpers wait, nobody is served any more, and the time to get it grows to 24, 54 and 84 seconds. |
| around good | OK | The teachers bring English, History and others. They go only to the office, and the two places stay with Timetable and Maths. |
| around bad | OK | The new Timetable goes only to the office while the copy still has time. After every change 4 or 5 students get an old one, until the clock is over. |
| through good | OK | Office and tray show the new number in the same moment, the teacher leaves after that, and the next student gets the new one from the tray. |
| through bad | OK | English, History and others push Timetable and Maths out again and again (36 copies in 90 seconds). Helpers walk for teachers and for students. |
| behind good | OK | Teachers leave at once, the tray shows the word New, and later the keeper carries the newest ones to the office, many changes in one walk. |
| behind bad | OK | Every one of the 7 spills in 110 seconds loses one or two new papers, and the lost number goes up each time. The new proof fails when the office gets the papers at once, so it is real, and a test in types.test.js checks every single spill. |
| lru good | OK | After three walks Physics and English are there and the others are gone, and later the same happens the other way round. The new proof looks at the papers themselves: it passes here and fails for 18 seconds when the old copies never leave the tray. |
| lru bad | OK | Timetable and Maths are there at the start and are pushed out by English, History and others. When somebody wants the Timetable again it is gone. Found stays at 0. |
| lfu good | OK | Timetable and Maths start with 5 and their numbers go up. They stay all the time, only the third place changes. The English text now says that the helpers count, and that fits the numbers on the tray. |
| lfu bad | OK | Timetable 9 and Maths 8 keep two places, nobody asks for them. Physics is pushed out 14 times in 120 seconds. |
| try it | OK | The learner can fill the tray, change the Timetable, switch the call on and spill tea, and each message fits the picture. The new message "But a walk still takes time, and everybody in that line waits" was checked in 300 random runs: most papers really came from the tray whenever it was shown, and it is no longer green beside a sad face. |
| story | OK | One story in one copy shop, from the long line to the evening before the exam. The problem comes before each solution, and the shop stays true to the computer. |
| english | OK | Short and simple sentences in all steps, types, live messages, recap, quiz and notes. No computer word in Shop view and no shop word in Computer view, also in the new words of the message after the repair. |
| tanglish | OK | Sounds like a friend. Helpers, teachers and the office get the respectful form, machines do not. The new words of the message after the repair are natural and say the same as the English ones, in both views. |
| facts | OK | No facts changed since the last review. NGINX, Redis, AWS and Angular were checked in the official pages in the first two reviews. All cache types, TTL and stampede are explained right. |
| code | OK | The seven Node.js samples now use null for a missing paper. All seven were read with their notes and ran again on localhost: hit, miss, 404 two times, PUT then GET, a new paper, an empty text, and the "Try it" lines of LRU and LFU, all right. The C#, JavaScript, Angular, Redis and NGINX samples did not change; C# ran in the first two reviews, and the others were read line by line. |
