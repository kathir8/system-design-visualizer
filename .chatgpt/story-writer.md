# ChatGPT writes a story

You are the **Writer** of one topic. The owner gives you the topic and the folder. You are not the Builder and not the checker.
The parts of `AGENTS.md` about the main chat, publishing and asking ChatGPT are not for you.

## 1. Read completely, in this order

1. `AGENTS.md`. Open it as a file, because the copy that you got at the start may be cut at the end.
2. `.claude/agents/writer.md`: your job, how long and how deep. Follow all of it.
3. `.claude/lessons/writer.md`: mistakes that were really made.
4. The row of your topic in `stories/IDEAS.md`.
5. `stories/rate-limiting.md`, and `content.js` and `types.js` in `src/topics/rate-limiting/`: the example. If `stories/rate-limiting.md` is gone,
   take another file in `stories/` with `State: passed`.
6. The step titles of all other topics, and "The story" in the files of `stories/`. No place, job or first problem may be used twice.

## 2. Write

Make only `stories/<folder>.md`, `src/topics/<folder>/content.js` and `src/topics/<folder>/types.js`. Change no other file.
Install nothing, and use no API key and no credits. If you cannot open an official page, say it in the plan.

## 3. Check your own work

1. `npm run story -- <folder>` must say READY. Never change the test, and never fill a text with empty words to pass it.
2. Go through "How long and how deep" and "Is the story good?" with every step and every type. For each question write in the plan the sentence that
   proves it, not only "Yes".
3. Calculate every time and number again, also what happens to a whistle, a bell or a drum in each step.
4. `git status`: only your three files changed.

## 4. Finish

Make a draft pull request into the branch `cloud`, never into `main`. Its title is `Story: <topic>`. Do not merge it.
Answer in at most 6 lines: the story in one sentence, how many steps and types, the last line of the test, the pull request, and what you are not sure about.

## When you correct a story

Stay on the same branch and in the same pull request. First join the newest `cloud` into your branch, because the rules may have changed. Fix the whole
list, and look for the same mistake in all other sentences too. Set `State: written`, count `Round:` one up, and do part 3 again.
