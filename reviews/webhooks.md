# Review of webhooks

Version: 304fa32df7

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Somebody from the shop walks 84 times in 150 s and hears "Not yet" 51 times. News is late by 2.6 to 4.7 s. "News heard" always equals the boxes on the boards, and goes up when the person is back in the shop. |
| step 2 | OK | 50 walks of the helper for 50 lorries, no walk of a shop, and the news is late by about 2.3 s, less than in step 1. "News heard" goes up together with the first "late by" value. The address stands in the book in both views. |
| step 3 | OK | The shop works first and says OK too late. Every finished note came exactly 3 times and was written 3 times, first box too many after 16 s. "News heard" counts each note once, also when it comes again. |
| step 4 | OK | OK comes at once, a note hangs on the nail about 54 percent of the time, nothing is written twice. "News heard" goes up at the OK: 6 heard and 2 written after 15 s. In every frame it equals the notes on the nail, in work and on the board. |
| step 5 | OK | Shop 2 is closed from 3 to 18 s. The office comes again after a rest of 2.5 s and then of 5 s, the note gets its OK at 21.2 s. "News heard" does not go up at a closed door, and "News lost" stays 0 in 150 s. |
| step 6 | OK | The OK gets lost in the noise and the same number comes again. Shop 1 writes it twice, 9 boxes too many in 150 s, first at 11.9 s. Shop 2 says "Had it already" 9 times. A note that comes again does not raise "News heard". |
| step 7 | OK | Shop 1 believes all 19 fake notes, first at 7.4 s. Shop 2 looks for the mark and refuses all 19. Fake notes are never counted in "News heard". Real notes have the green mark in both views and on the phone. |
| step 8 | OK | One office, several addresses: 74 walks for 74 lorries, nobody from a shop walks, every board is right. On the phone in Computer view the addresses stand close together but do not touch. |
| full good | OK | 37 walks for 37 lorries, no walk of the shop and a right board in 150 s. The red line "1 bad box is out" is gone from the phone page and the laptop page. It came from a first frame before the start: without the new line in step() I get it too, with the line never. The old mistake is gone. |
| full bad | OK | Each note says 2 boxes while one is thrown away. After 27 notes there are 27 boxes too many, first at 5.8 s, and the seller is sad. The computer view shows the same with money. |
| thin good | OK | The paper says only "News!" with a number. Somebody walks and asks, 20 notes and 20 questions, and the answer is 1 box. The board is right all the time on the same changing day. |
| thin bad | OK | The notes on the nail grow all the time: 2 after 20 s, 5 after 80 s and 9 after 150 s. The shop never gets a break, as the words say. |
| batch good | OK | 17 walks bring 202 news in 150 s. "News heard" jumps by the whole bundle at the OK, 6 for "6 notes". The boxes pile up in the office with a "+5" beside them. |
| batch bad | OK | Only a few lorries, and the helper goes at fixed times, 9 walks for 20 news. Boxes stand alone in the office and the news is late by 9.8 s, shown in red. "News heard" and "late by" start together. |
| ask good | OK | The loaded lorry waits, the shop says yes 17 times and no 8 times, always at once. The lorry then leaves with "The box stays here" or "The lorry goes on". Nothing is lost. |
| ask bad | OK | 9 of 18 questions get no answer in time. The helper goes back with "No answer", the lorry drives away, and the place is empty before the next one comes. Then the shop says "Too late". |
| try it | OK | All 32 settings for 120 to 150 s, and 6,400 runs with closing and opening twice. In every frame "News heard" is what the shop has, and heard, lost and waiting news together are all lorries. A first frame of zero or negative time changes nothing in any setting, also when it comes later in the day. |
| story | OK | One market street with the same shop, office and helper from start to end. The walks for nothing come first, then the address, then what goes wrong with it, one new idea in each step. The words did not change. |
| english | OK | The text files are the same as in round 2, where I read all of them. I read the words above every new picture again. The sentences are short, and shop words and computer words are not mixed. |
| tanglish | OK | The text files are the same as in round 2, where I read all of them. I read the Tanglish above every new picture and on the whole phone page again. It sounds like a friend, and headings and labels are English. |
| facts | OK | No fact changed. Retries, duplicates, signatures, thin and batched events, NGINX 413 and 429 and the Alertmanager settings agree with what I read in the official pages in the first round. |
| code | OK | The samples and notes did not change. All 8 backend samples ran again on 127.0.0.1: wrong, old, missing and short signatures get 401, a repeat is not counted twice. Frontend samples were only read, DevOps samples never run. |
