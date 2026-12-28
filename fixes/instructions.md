# SDA instructions for preventing repeat bugs

Use these checks when you write, change or test a lesson. Start with the part you changed. If you changed a shared button, layout or test, check the other lessons that use it too.

## 1. Write the outcome before the explanation

For each step, write down who acts, what they do, what can go wrong and what the learner will see. Include one case where it works and one where it fails.

| Question | Example from What is a website |
|---|---|
| Who does what? | One phone asks for the price list. |
| What arrives first? | The HTML arrives and the phone shows ₹20. |
| What changes next? | The server stops before the other three files arrive. |
| What can the learner still see? | The price stays visible. Part of the page is missing. |
| What should the counter show? | One partly loaded visit. Three missing files belong to that one visit. |

Check that the picture, explanation, live message, counters, recap and quiz all tell this same story. If the result depends on timing, specify the exact event that triggers the test. For example, turn the server off when the price first appears.

## 2. Make both languages say the same thing

- [ ] Write each view so it makes sense on its own. In the Shop view, explain what the people do. In the Computer view, name the phone, server or file that does the same job.
- [ ] Read the Tanglish aloud. Use everyday Roman Tamil and familiar words such as price, file, refresh and server. Keep the names of buttons exactly as they appear on screen.
- [ ] Check who sent the message, who received it, what changed and when. Replace a vague “adhu” with a name when two things could fit.
- [ ] Compare numbers and conditions in both languages. Pay special attention to “some”, “all”, “can”, “always”, “before” and “after”. Keep a rule specific to the example when other outcomes are possible.
- [ ] Keep quiz questions and options in English. Explain the answer in both languages using something the learner saw.

| Meaning to preserve | Example in natural Tanglish |
|---|---|
| A request can fail | “Phone-la loading mudinjadhum refresh pannu. Ippo enna varudhunu paaru.” |
| Only two of three servers stop | “Moonu servers-la rendu stop aagudhu. Onnu innum odudhu.” |
| Count completed requests | “10 seconds-la ethana requests mudiyudhu?” |
| The sender confirms a change | “Main kadaiyila customer-kitta ‘Done’ nu solraanga.” |
| A switch reverses a problem | “Stock thirumba start aaga ‘Stock is down’ switch-a off pannu.” |

Leave harmless spelling differences alone. Fix wording when it changes the meaning, hides a condition or sends someone to the wrong control.

## 3. Test one visit from start to finish

Use **What is a website → Try it yourself → Computer** as a quick repeatable check. Select one phone. Begin each row with the server and all four parts on. Change only what the row says. Wait for each visit to finish before reading the result.

| Try this | What to check |
|---|---|
| Refresh with all four parts on | One complete visit. The price, styling, photo and button appear. |
| Turn off the server before a fresh request | One unanswered visit. The message says the server did not answer. |
| Stop it just after the HTML arrives | The price stays. Count one partial visit. If individual file failures are shown, label them as files. |
| Remove HTML and refresh | The running server returns the lesson’s missing-page result. Learners can tell this apart from an offline server. |
| Remove CSS and refresh | The text remains readable without the usual styling. |
| Remove Photo and refresh | The photo is missing. The price and the rest of the page remain. |
| Remove JavaScript and refresh | Buy is inactive. Tapping it starts no visit. The refresh control still works. |
| Restore everything and refresh | One successful visit. The current message reflects recovery. The previous failure is counted only once. |

Use separate counters for visits and files. For a completed group of visits, the complete, partial and failed visit counts should add up to the number of visits started. Check the same total after two quick taps, a retry and a restart. Restart begins a fresh count.

## 4. Test the whole screen

- [ ] Begin at **320 × 640** and **360 × 740**. Also try landscape, tablet and desktop. Wait for fonts to load.
- [ ] On a phone story step, tap the visible explanation card to switch views. Confirm the picture changes. Test controls a learner can actually see and reach.
- [ ] Check both languages and both views. Make sure switching language keeps the same step and example. Pause, resume, restart and move back one step.
- [ ] Inspect the full page, including the controls around the picture. In Proxy step 4, check that **Restart** clears the address list and that **Payments** has a visible gap before its arrow. Check both before and after the addresses change.
- [ ] Tap the middle and edge of each control. A button drawn inside a phone must trigger only its own action. Try Tab, Enter and Space where applicable. Check that a paused scene stays still while the learner reads.
- [ ] In the code viewer, copy a sample and immediately change tabs. The new tab should say **Copy**. Repeat with a delayed or failed copy. An earlier timer must never erase a newer result.

## 5. Check the lesson against its examples

| Risk | Quick check |
|---|---|
| Wrong calculation | For the count rule with three running servers, work out keys 1 and 4 by hand. Subtract 1 before dividing. Both should pick the first running server. |
| Wrong boundary | For titles from F up to K, test E, F, J and K. Only F and J from that test set should appear. |
| Different replies at different stages | In the coupon example, follow the response from the store to the server, then to the app. The store returns 412. The app receives 409. |
| A quiz reverses the rule | Test both outcomes. An acknowledgement removes a message. Without one, the message can be tried again after the lock expires. |
| A result is uncertain | If a booking reply never arrives, the page knows only that it has no confirmation. Avoid claiming that the booking failed. |
| A limit changes by example | The durable subscription example has four places. The Stock exercise has five. Verify each number in its own scene. |

Read every marked code line with its note. When several examples share a note, check each one. Keep the exact field names, units, time limits and response codes.

## 6. Make the test catch the original mistake

1. Reproduce the issue in a temporary copy. Record the lesson, step, language, view, screen size and exact action.
2. Make the test fail for the original mistake. For example, hide one story heading in the test browser. The screen check should point to that step and view. Repeat for the second heading. Allow different place names such as “In the library”.
3. Check each story step while its two explanation cards are visible. The last **Try it yourself** screen has different content. Test its instructions and controls separately.
4. Repeat the original action after the fix. Verify the nearby case too. For example, test the server stopping before the page arrives and just after the first part arrives.
5. Generate pictures for a quick visual check, then run the full check for the changed lessons. Replace the lesson names below as needed.

| Purpose | Project command |
|---|---|
| Generate pictures and check their text | `npm run check -- website proxy --draw` |
| Run the full checks for these two lessons | `npm run check -- website proxy` |
| Check all published lessons after a shared change | `npm run check` |

Inspect a picture and the running page. A clean picture can still miss a button covering the drawing or a counter that changes twice. Record what you actually tested. Leave anything you could not verify open.
