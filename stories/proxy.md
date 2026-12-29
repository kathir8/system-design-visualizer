State: review problems
Round: 2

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

## Problems of the Final checker, round 2

(`proxy`, round 2, version 52a12897b5). One problem is left, in "Try it yourself" on phones.

1. **"Try it yourself" on phones: a tap leaves a black frame over the words of the list.**
   - **What the learner sees:** After a tap on Selvi, or on the reverse proxy, a black frame stays until the learner taps something else. Its left line cuts through "Selvi's list" in Shop view, and through "Pages", "Payments" and "Photos" under "Settings" in Computer view. I measured it with real finger taps at 360x740, and it also shows in the 320x640 pictures. At 1366 the frame appears too, but crosses no words.
   - **Broken rules:** a line lies on words, and the picture shows something the story never explains.
   - **Cause:** It is the browser's own focus frame around `g.tap`. That group also holds the name, so the frame is wide. `src/styles.css` only styles `:focus-visible`, which is false after a tap.
   - **When fixing:** the keyboard still needs its visible frame, and on phones that frame should not cross the list either.
   - **Not new:** it was there before these fixes, and I missed it in round 1.
   - **Other topics:** the same browser frame appears after a tap in `load-balancer`, `client-server`, `replication`, `sharding`, `website` and `consistent-hashing`. I did not check if it crosses words there.

**What is good now**
- **Pause and Restart (B3):**
  - 320x640 and 360x740: in all 9 steps and both languages, the picture and the whole heading are above the bar. Both buttons are at least 50 x 52 px, work, and cover nothing.
  - 740x360: they stand above the picture and cover nothing.
- **`wrongDoors` and `deskEmpty`:** both are right and not cut at 320, 360 and 1366, in both views and languages. The new test follows every advice and passes.
- **B4, L33 and L34:** still fixed.

**Last line of `npm run check -- proxy`:** `NOT DONE. Fix everything above and run this again.` Only the review row "try it" is not OK. Tests, build, rules, screens and words in the pictures are all OK. The newer commit 40585b2 does not change `src/` or `scripts/`, and the version is the same.

**Samples not run:** C# and Angular were only read, because neither tool is on this computer. NGINX and Squid were only checked in their official documentation. The Node.js and JavaScript samples ran in round 1 and have not changed since.

All rows are in `/home/user/system-design-visualizer/reviews/proxy.md`, the only project file I changed. None of my programs is still running. The browsers that are open now belong to other agents.
