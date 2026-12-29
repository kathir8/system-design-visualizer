# Fixes of the 27 published topics

The owner gave `issues.md` and `instructions.md` on 29 December 2026 and said: "Start the plan". Delete this folder when all is done.
They are a list of findings about version f9fabbd, not proven facts. Compare each point with the code before you change something.

New topics wait until part 3 is live. The Writer works only on the words of these fixes. Codex stays paused.

| Part | What | State |
|---|---|---|
| 0 | Connection pool goes live as normal | done |
| 1 | B1 to B6. B6 first, so that the screen test is right for the others | done, with L01 to L06, L33 and L34 |
| 2 | Lines that teach something wrong: L12, L13, L21, L24, L27, L40, L42, L44, L47, L48, L50, L58, L59, L60, L61 | words done, not checked yet |
| 3a | All other corrections of topics 01 to 09 | words done, not checked yet |
| 3b | All other corrections of topics 10 to 18 | words done, not checked yet |
| 3c | All other corrections of topics 19 to 27 | words done, not checked yet |

The corrected words of parts 2 to 3c wait in `fixes/words-on-the-way.patch` (use `git apply`) until part 1 is live. Topics of part 2 have all their
points done together, so that each topic needs only one new review.

Checks of part 2 (in the copy): transactions and consistent-hashing PASS. Still to fix in "Try it yourself": `index` (the green message
"There is a line now, but the work is quick enough" flashes or is false after a smaller crowd) and `sharding` (the green message flashes after a crowd).

## How each point is done

1. Prove it. For a bug, first write a test that fails because of it. For words, read the code, the picture and the sample beside the sentence.
   If a point is wrong or already fixed, change nothing and write the reason in "Not changed" below.
2. Fix it. The Builder fixes the bugs and the samples, the Writer the words, in English and in Tanglish. The sentences in `issues.md` are only a
   suggestion: check the facts, keep our simple English, and keep the Tanglish spelling of the page (such as "thaan", not "dhaan").
   Look for the same mistake in the other places of the topic too: step, live message, types, recap, quiz and code notes.
3. Check it. Each changed topic needs a new review for its new version, from a new Claude checker that did not make the change.
   To review a topic only once, parts 2 and 3 of the same topic may be done together, if part 2 goes live first or at the same time.
   After a change of a shared part, `npm run check` runs for all topics. Nothing is skipped or weakened.
4. Publish it, as "How to publish" says, when every changed topic is DONE. Tick the point in `issues.md`.

## New rules, to add in part 1

Do not copy `instructions.md` into `AGENTS.md`. Most of it is there already. Add only what is new, in short lines:

- `scripts/screens.js`: each story step shows both explanation cards with a visible heading and text (any place name), and no playback
  button covers a label or something that can be tapped, at 320 and 360 pixels, in both views.
- `.claude/lessons/builder.md`: one visit is counted once, also when it stops halfway. A tap on something inside the picture does only its own
  action. Feedback such as "Copied" belongs to one sample and goes away with it.
- `.claude/lessons/writer.md`: be careful with "all", "always", "never" and "can". Say who does what, and name the exact switch. Both languages have
  the same numbers and conditions.
- `.chatgpt/story-checker.md` and `.chatgpt/final-checker.md`: work out each calculation, limit, range and reply code by hand, and read each code
  note beside its line in every sample that uses it.

## Not changed
