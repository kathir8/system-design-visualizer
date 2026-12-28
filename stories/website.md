State: review problems
Round: 1

Fixes of the owner's list (part 1). Final checker, round 1:

## Problems of the Final checker, round 1

(2). I wrote the review with every row to `/home/user/system-design-visualizer/reviews/website.md`, version 022476db12.

1. **Shared player, 320x640, story steps 1, 2, 4, 5, 6 and 7, both languages.** This breaks `AGENTS.md` section 6: "the picture and explanation should start on the same screen", and nothing hidden.
   - The space kept free for Pause and Restart makes the heading 3 lines long, at 495-588 px. The Next bar starts at 568 px, so the last line is hidden. For example, "same question", "answers" and "closed?" cannot be seen, and no word of the explanation is on that screen.
   - Before the change (f9fabbd) every heading was whole there, with 1 or 2 lines.
   - At 360x740 the headings are whole. In steps 1 and 6 only the empty top edge of the card is left; before, its title "In the shop" was visible.
   - The code is `.story .talk h2::before` and `.controls` in `/home/user/system-design-visualizer/src/styles.css`. It is shared, so other topics with long headings probably have the same problem. I did not test them.
   - `npm run check` does not notice this.

2. **Try it yourself, both views and languages: "Some phones still show the old price. They get the new one after a refresh."** This breaks "A live message that is gone before it can be read" and the Builder lesson "Test how long every message stays, also the one that comes with the click".
   - I simulated 3,000 price changes for each number of phones:

   | Phones | Under 2 s | Under 4 s | Shortest |
   |---|---|---|---|
   | 1 | 12% | 31% | 0.9 s |
   | 2 | almost never | 10% | 1.6 s |
   | 3 (the start setting) | never | 0.2% | 3.1 s |
   | 4 | never | never | 4.7 s |

   - The learner does lose something. This is the only message in "Try it yourself" that explains why the old price is still there and that a refresh brings the new one.
   - If the message is held longer, its words must stay true after the last phone has the new price.
   - The Builder's test misses this, because it always changes the price at nearly the same moment.

**The listed points**
- **B1, B2, B5 and L01 to L06:** fixed, in English and Tanglish.
- **B3:** the buttons no longer cover the picture, but the fix caused problem 1.
- **Visit counts:** I did the whole table from section 3 in the running page. I also made 70 random actions each with 1, 2, 3 and 4 homes, including double taps and switching the desk off and on. My own count matched the page every time.
- **Buy:** it works by touch (middle and edges), Enter and Space. It never starts a visit, with JavaScript on or off.
- **Other live messages:** all true while they stand, and the one after a repair stays at least 4 s.
- **Copy buttons:** correct after a tab change, a slow copy, a failure and two quick presses.
- **768 and 1366 px:** fine.
- **740x360:** the picture alone fills the screen, so the explanation is never on it. This change did not touch the layout for that width, so I did not count it as a problem.

**Last line of `npm run check -- website`:** "NOT DONE. Fix everything above and run this again." Tests, build, rules, screens and words inside the pictures are OK. Only the review is not OK.

**Samples not run:** all 3 Angular and all 3 C# samples (their tools are not on this computer), plus NGINX and Docker (never run, by the rule). I only read these beside their notes, and did not look anything up in the official documentation. The 3 HTML pages and 3 Node.js samples ran correctly together on localhost.

The only project file I wrote is the review. `reviews/proxy.md` also shows as changed; that is not from me.
