# Review of scaling

Version: 1c1e41a310

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | One tank with one tap, one person at the tap. The line grows to 24 to 28 people with sad faces, only 3 or 4 pots are done in 10 seconds. The number "Waiting" is red from 9 seconds on. |
| step 2 | OK | One wide tank with four taps in the same place, 3 or 4 taps in use, nobody waits, 12 to 14 done. |
| step 3 | OK | The widest tank, all six taps in use all the time, and still 17 to 29 people wait with sad faces. "Waiting" is red from 8 seconds on. No overlap in one minute, wide and phone, and the new stepping aside does not make people shake more than before. |
| step 4 | OK | The tank is closed with a crack, all taps are grey, nobody fills. The line grows and gets shorter again when the tank opens, "Waiting" turns red. The taps start one after the other. Small remark from my last review: for up to about 0.35 seconds water can run while the person is still a step beside the tap. |
| step 5 | OK | Three tanks with five taps, the helper sends people to all three, nobody waits, 33 to 35 done. No overlap between people, wide and phone, and nobody is drawn on a tank. Remark, not hidden: on the wide picture somebody who goes to the middle tank sometimes walks right over the helper and covers him. 17 times in 5 runs of one minute, in 3 of the 5 runs, about 0.1 seconds each time, too short to change what the picture says. It is not new, my last measurement had about the same. |
| step 6 | OK | Tank 2 closes at 6 seconds with 2 or 3 people there, and they walk over one behind the other. In 40 runs wide and 40 runs phone no two people stood on each other. In 12 runs each nobody was drawn on a tank. At most 3 wait, "Waiting" is never red, 33 to 35 done. |
| step 7 | OK | Two tanks, each with its own book. Home 2 and Home 5 come back with one full pot, go to the other tank, get a tick there and a red 2. Two second pots every day. |
| step 8 | OK | One book between the tanks, joined with lines. The second try gets a red ring in the book and a red cross, and there is never a second pot. |
| step 9 | OK | One tank on normal days, three more come at 6 seconds, the crowd and the festival sign at 9 seconds, all go back after it. Nobody waits. On the phone no overlaps any more. |
| up good | OK | One tank with four taps and one book. Home 2 and Home 5 get a red ring and a cross. The new sentence "Nobody has to ask another tank" is simple and true. |
| up bad | OK | The only tank is closed with a crack, all taps grey, nobody fills, the line grows to 29 sad people. "Waiting" is red from 6 seconds on. |
| out good | OK | The crowd starts at 4 seconds, two tanks come into the free places. At most 5 people wait, nobody longer than 1.3 seconds, and "Waiting" is never red. No overlap in one minute. |
| out bad | OK | One drum stands under one tap for 15 seconds, at least 5 of 8 taps are free. In 600 drums none came in together with another person. |
| both good | OK | Tank 2 closes at 6 seconds with 2 or 3 people there. They walk over to Tank 1 without an overlap (40 runs wide, 40 runs phone) and on the phone not over a tank (12 runs). At most 3 wait, "Waiting" is never red. |
| both bad | OK | The sign says Rain or Night, like the text. Three big tanks, 0 to 2 of 18 taps in use, 3 to 5 done. |
| job good | OK | Pots and tubs have their own tank. Tubs fill slowly, nobody with a pot stands behind a tub, no line. |
| job bad | OK | The sign says Washing day or End of the month, like the text. 11 to 21 tubs wait, the pot tank has free taps. "Waiting" is red from 10 seconds on. |
| street good | OK | Each street has its own tank and a small book. Home 2 and Home 5 come back to the same tank and get a red ring and a cross. |
| street bad | OK | The sign says Wedding: Street 1 or Famous user: Group 1, like the text. 9 to 15 people wait at Street 1, the others have free taps, and "Waiting" is red from 10 seconds on. No overlap in one minute, wide and phone. |
| try it | OK | Both mistakes of my last review are gone. 1. New size: the people in the line stay and the other tank gives water, like the message says. On the real page with 2 tanks and 30 people, Shop and Computer, wide and phone, no two people stood nearly on one spot for more than 0.3 seconds. The same in 5 runs each of 11 set-ups (size once and twice, closing, closing and opening, more and fewer tanks, up to 42 people) in the test drawing. 2. "The people from before are still in line" goes away at most about 5 seconds after the line is empty (before: 43), in 600 random learners never more than 6. In 365 settings no message was shorter than 2.5 seconds, and no green message stood beside a red number. Nobody stays at a broken tank while another one is open. Remarks: with breaking and repairing again and again, every 3 to 7 seconds, people from a broken tank still cross for a moment, longest 0.83 seconds wide and 1.13 seconds on the phone (before up to 6.1). With 12 to 20 seconds between the clicks the longest was 0.53 seconds, on the phone. These are people who walk through each other and go on, not a heap, so I accept it. |
| story | OK | One water shop from start to end. Problem first, then the bigger tank, its limit, more tanks, the book problem and one book, and the festival. Every step follows from the one before. |
| english | OK | Short and simple sentences in all steps, types, messages, recap, notes and quiz. The texts did not change since my last review. |
| tanglish | OK | Sounds natural and respectful, for example "vaanginanga" and "serthanga". No Tamil script, no Tanglish in headings, buttons or quiz questions. The texts did not change since my last review. |
| facts | OK | Cores, vertical and horizontal scaling, single point of failure, shared store with If-None-Match, sharding and a stop for a new instance type are right. |
| code | OK | The samples did not change since my second review, so I did not run them again. There I ran the frontend JavaScript, Node.js and C# with a small test store: coupon 201, then 409, only 1 of 20 requests at once gets it, store down gives 503. Angular, Kubernetes and Terraform were only read, not run. |
