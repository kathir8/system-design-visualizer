# Lessons for the Builder and the Final checker

Mistakes that were really made. The main chat adds one short line when a mistake could happen again. At most 25 lines.
Read also "Mistakes that were made before" in `AGENTS.md`.

- Two numbers or labels can lie on each other when people pass, only for a moment. Test all the time, not a few moments.
- A test that depends on luck fails on GitHub later. Run each new test 30 times, or give it a fixed order of events.
- The picture must not step backwards in its first moment.
- An old message must go away soon after its line is gone.
- If you change a topic after its review, even one word in the notes, the review is no longer valid.
- If WebFetch cannot open a page of the official documentation, try it with `curl -sSL` before you say that it is blocked.
