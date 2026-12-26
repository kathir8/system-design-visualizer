# Review of pub-sub

Version: 32248ab992

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Anbu walks to homes 1 to 4 with one page and waits 3 s with a sad face at home 2. The label says "Waits" now, seen in Chrome too. Home 4 has the page after 11.5 s every time. The apps do the same and wait for each OK. |
| step 2 | OK | Anbu only writes and sends. The shop makes four copies of the same page that leave together, and the last home has it after 3.4 s in 150 s of watching. |
| step 3 | OK | The copy waits at home 2 for 4 s in red, the other three homes have their number already, and Anbu goes on with the next page. Nothing is lost. |
| step 4 | OK | Home 3 is pale and "Not on list", joins at 5 s and has pages from number 2 on. Home 2 goes pale from 16 to 27 s, seen in Chrome too. The number of homes on the list follows. |
| step 5 | OK | Two shelves with two colours, and small signs show what each home wants. In 150 s nobody gets another topic, and home 1 gets both. |
| step 6 | OK | Home 2 is grey from 7 to 19 s, its copies fall with a red cross, and later "Missed 2" stays. Home 2 gets only the new pages after that, also in Computer view. |
| step 7 | OK | The box of home 2 gets yellow with the number of copies, up to 3. When the people are back they come one after the other, the oldest first, and 0 are lost in 150 s. |
| step 8 | OK | Five of six homes or phones get the same news at the same time. Number 4 is pale, "Not on list", and gets nothing in 150 s. |
| all good | OK | One page of the water office goes to all four homes together, and to Website, App, Bill and Report. Nothing is unwanted or lost. |
| all bad | OK | Every home gets both colours, exactly half of the 196 copies in 150 s are unwanted, and the grey piles grow below the homes, also on the phone. |
| topic good | OK | The same four homes, now with two shelves. Each home gets only its own colour, there is no pile, and the unwanted number stays 0. |
| topic bad | OK | Home 1 has the sign "Only C" but gets M, K and C pages. 25 of its 37 copies are unwanted, so "most" is right, and the others have no pile. |
| pattern good | OK | The Kolkata shelf and Ravi are pale until 11 s, then homes 1 and 4 get purple pages too, and homes 2 and 3 only green ones. The same is right with orders.paid. |
| pattern bad | OK | The text names Kumar and the click app now, and both come at 6 s with the adverts shelf. Homes 1 and 4 get every advert and a pile, 47 each in 150 s, and homes 2 and 3 have none. |
| read good | OK | The glass stops at each home before the copies leave. Home 1 gets only C pages, home 2 only M pages, and never more than one page waits. |
| read bad | OK | The check of one page takes 4 s and a new page comes every 2.6 s. The shelf says "2 wait", later "10 wait", and the pages come later and later, up to 56 s. |
| live good | OK | Home 2 is away for 3 s and loses exactly one copy each time, as the text says, and has the next score right after it is back. Phone 2 says "No network" now, and not "Down" any more. |
| live bad | OK | Home 3 is grey each time the page comes and open again later. It never has a page, and "Missed" counts up. The same is right with Bill and the price, and there the label is still "Down". |
| keep good | OK | The same times as on the bad day before, but the copy lies in the yellow box and reaches home 3 after it is back. 0 lost in 150 s. |
| keep bad | OK | The box shows 4 and not more, 18 copies are thrown out in 150 s and the lost number is the same. After the trip the old pages come first, one close after the other. |
| try it | OK | All four mistakes are gone, seen in Chrome in both views. When the people come back from a full box, "are back" follows at once for 3 s. Boxes turned off: no boxes, 0 waiting, and the 4 copies count as lost. A full box keeps its red message at every speed, and the green one is true with an empty box too. In 400 random rounds each message stays 3 s or longer. Only for 1 or 2 seconds after very quick clicks is it a little late. |
| story | OK | One magazine shop with Anbu, homes and a list from start to end. The long walk comes first, each step follows from the one before, and a child can tell it again. It is not the story of the message queue. |
| english | OK | Short sentences and easy words, also in the new messages and in step 5. Broker, publisher, subscriber, topic and durable get their names after the idea. Shop words stay in Shop view and computer words in Computer view. |
| tanglish | OK | The code note says "peruku" now, because the list has names. The new messages about the box and the waiting line, and the text with Kumar, sound like a friend. People get the respectful form, and machines do not. |
| facts | OK | Checked in the official pages: SNS filters, 15 minutes, 60 s, 4 and 14 days, the queue policy, Redis channels, the answer of PUBLISH, 32 MB and 8 MB, EventSource that connects again, and DropOldest. |
| code | OK | Every note points to one right line, read for all 21 samples. Backend and frontend use the same address and the same reader. Terraform and Redis were only compared with the official pages and never run. |
