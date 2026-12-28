State: review problems
Round: 1

Fixes of the owner's list (part 1). Final checker, round 1:

## Problems of the Final checker, round 1

(2, both in the live messages of "Try it yourself", `src/topics/proxy/content.js`)

1. **`deskEmpty`, both views, both languages: the second piece of advice does not help when the rooms are swapped.**
   - Rule: a live message must not promise something that does not happen.
   - The intro text leads straight into this. The learner turns the desk off, presses the swap button, turns both on again and taps the reverse proxy.
   - The message then offers: "Or turn off “Reverse proxy”, and the requests go directly to the servers" (Shop: "…people go to the rooms themselves").
   - The learner does that, and the red `wrongDoors` message comes. In my run of 60 seconds after it, 6 requests failed and 2 were answered.
   - The sentence is true word for word, but it reads as a repair. With swapped rooms, the message should offer only the tap.
2. **`wrongDoors`: the switches are not named exactly.**
   - Rule: name the exact switch (`.claude/lessons/writer.md`, and section 2 of `fixes/instructions.md`).
   - Shop says "Bring the desk back, or change the rooms back" (ta: "Desk-a thirumba kondu vaa…"). The controls are called "Front desk (Selvi)" and "Two rooms change places".
   - Computer says "swap the servers back", but the button is "Two servers swap addresses".
   - `awayAndWrong` already uses the exact names.

**The points you asked about**
- **B4 is fixed.** "Payments" now ends before its arrow with this much room:

| Width | Step 4 | Step 5, before and after the change |
|---|---|---|
| 320 px | 11.8 px | 16 px or more |
| 360 px | 14.2 px | 19 px or more |
| 1366 px | 13.7 px (before "Address 2") | 26 px or more |

- **L33 and L34 are fixed** in English and Tanglish.
- **B3 is not judged**, as you asked. It must be looked at again when the change is finished.
  - In the version I tested, Pause and Restart were off the picture.
  - The bar with "Next" cut the step heading in all 9 steps at 320x640, and in steps 1, 4 and 5 at 360x740. At 360 this was new: in the version before the fixes, every heading fitted.
  - Likely cause: `.story .talk h2::before` is 38px high and one heading line is about 31px, so the second line is made narrow too. With 30px, every heading had two lines and fitted at 360. At 320 it was still cut (it ends at 586, the bar starts at 568).

**What I tested**
- I opened all 28 pictures and read all texts, notes and the quiz.
- "Try it yourself": 2,500 simulated runs of four actions. No message flickered, went away too fast or was false while it stood.
- 288 of 288 real clicks on the proxies worked, and the keyboard works too. The four long messages are not cut at 320 and 360 px.

**Review:** `reviews/proxy.md` has every row, for version d21bce07df. `try it`, `english` and `tanglish` are WRONG. B3 is noted there as open, so the step rows cover only the picture and the words.

**Last line of `npm run check -- proxy`:** `NOT DONE. Fix everything above and run this again.`
- It ran while `src/styles.css`, `src/StepPlayer.jsx` and `scripts/screens.js` were being changed. Many of its errors are about Pause and Restart lying on the explanation card at 320x640.
- It also read my first review, which still had the step headings as WRONG. Run it again when the shared files are finished.

**Samples not run:** C# and Angular (only read), NGINX and Squid (only checked in the official documentation). Node.js and JavaScript ran on localhost and gave 200, 404, 405 and 502, as the notes say.
