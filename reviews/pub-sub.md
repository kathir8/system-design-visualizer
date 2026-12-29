# Review of pub-sub

Version: 45f32508d8

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Anbu goes from home to home and waits at Home 2 ("Opens late", or "Slow"), so Home 4 gets the news last. |
| step 2 | OK | Anbu gives one page, and four copies go to the four homes at the same time. |
| step 3 | OK | The copy for Home 2 waits at its door while the other homes already have theirs. |
| step 4 | OK | Home 3 is "Not on list", then joins and gets the next pages, but not page 1. Home 2 gets nothing while it is off the list. |
| step 5 | OK | Homes 2 and 3 have only the odd numbers, Home 4 only the even ones. No home gets news that it did not choose. |
| step 6 | OK | "Nobody home", the copy is crossed out, and the home "Missed 2". Pages 2 and 3 never come. |
| step 7 | OK | The box fills up to 2 while nobody is there, and after the return pages 2 to 5 are all there. |
| step 8 | OK | Home 4 is "Not on list" and gets nothing. All others get every page from one giving. |
| all good | OK | Everybody has the same pages, and each home wants all of them. |
| all bad | OK | Every home gets everything, and one home has 11 pages of 22 that it does not want, in red. |
| topic good | OK | Each home gets only its topic, and no page is unwanted. |
| topic bad | OK | Home 1 wants only Chennai news, but the topic is too wide: 12 of 17 pages are unwanted. |
| pattern good | OK | A new name with the same start arrives without a new choice, and homes 1 and 4 get both kinds. |
| pattern bad | OK | Adverts fit the pattern too, so the unwanted pages grow from 6 to 20, while homes 2 and 3 have none. |
| read good | OK | The helper reads each page with the magnifier, and each home gets only its city. |
| read bad | OK | Reading takes time, and the pages waiting for it grow from 2 to 10. |
| live good | OK | One home "Missed 1", and the next score comes soon, so the old one is not needed. |
| live bad | OK | Home 3 (or Bill) "Missed 6" and has nothing afterwards. For bills this is a real loss. |
| keep good | OK | The box holds the copy while nobody is there, and it is delivered after the return. |
| keep bad | OK | The box gets full, later pages do not fit ("Missed 9"), and old pages come first after the return. |
| try it | OK | I ran 3000 random plays of 90 seconds. All 8 messages came up and none was false for its picture; "full" came only with 5 copies in the box. The corrected messages name the switches as they are on the page. The box is full after about 36 seconds, and after the return the kept pages come. |
| story | OK | One newspaper street with Anbu, the helper and the same four homes in all 8 steps. Every step follows from the one before. The Shop example of the type "topic" is now the clubs in a school. It is not the place of the story any more, and no other type uses it. |
| english | OK | I read all of it. Simple and short. "All copies that are in your box" is now right for a full box too, and it agrees with the bad day. Round 2: the new sentence about the chess and dance clubs is simple, and works as a topic works: everybody in the club gets its news, and nobody else. Seen on the page at 320 and 1366 pixels, nothing is cut. |
| tanglish | OK | I read all of it. It sounds natural, people get the respectful form, and the corrected places say the same as the English. Round 2: the new sentence says the same as the English and sounds natural. Seen on the page at 320 and 1366 pixels. |
| facts | OK | Opened now: the Redis page, which says that a message is sent at most once and is lost for a reader who is not connected, and that a pattern works as shown; and the Amazon SQS page, which says that messages are kept from 1 minute to 14 days. The SNS filter time and the Redis buffer limit I judged from what I know. |
| code | OK | I ran temporary copies of the 6 Node.js samples on localhost: all, topic, pattern, read, live (the missed copy never comes) and keep (the missed copy comes after the return). The JavaScript, Angular, C# and DevOps samples were read line by line and not run. The notes fit their lines. |
