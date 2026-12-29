# Lessons for the Builder and the Final checker

Mistakes that were really made. The main chat adds one short line when a mistake could happen again. At most 25 lines.
Read also "Mistakes that were made before" in `AGENTS.md`.

- Two numbers or labels can lie on each other when people pass, only for a moment. Test all the time, not a few moments.
- A test that depends on luck fails on GitHub later. Run each new test 30 times, or give it a fixed order of events.
- The picture must not step backwards in its first moment.
- An old message must go away soon after its line is gone.
- If you change a topic after its review, even one word in the notes, the review is no longer valid.
- If WebFetch cannot open a page of the official documentation, try it with `curl -sSL` before you say that it is blocked.
- If the words say "tap X", test real taps on X itself in both views. Something drawn on top must not catch the tap.
- Test how long every message of "Try it yourself" stays, also the one that comes with the click, and also when two things are broken together.
- A house, a label or a wall in the phone layout is easy to get wrong. Look at each phone picture in both views, not only at the wide one.
- A message that promises something ("it gets shorter") must be calculated from those who wait now, and tested until they are served.
- If the words say "grows", the proof must show that it grows from the start to the end of that part, not only that it is long.
- A list in the picture must always show the line that somebody looks for, and say how many more there are. Test each live message against the picture for its whole time, also after changes in the middle.
- Test every box against faces and drawings, not only against words, and test that a live message never comes back without a click.
- One visit is counted once, also when it stops halfway. Say which number counts visits and which counts files.
- A tap on something inside the picture does only its own action. Feedback such as "Copied" belongs to one sample and goes away with it.
- Pause and Restart never lie on the picture. Look at 320x640 too, if they are hidden behind Next.
- After a repair the live message stays true until everybody is served, and it stays at least 4 seconds.
- On a phone the whole step heading stands above the bar with "Next". `scripts/screens.js` checks it at 320x640 and 360x740.
- Live messages of "Try it yourself": test them with `scripts/checkMessages.js`, with changes of every setting at any moment and fixed random numbers. If they flash, use `src/liveMessage.js`.
