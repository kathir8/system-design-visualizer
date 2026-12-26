# Project instructions

Read this whole file before you change anything. It is written for any person or AI
that continues this project. The "Status" section says what is done and what to build next.

## Motto

**See it. Break it. Understand it.**

## Purpose

This website teaches system design from zero to advanced. Most system design lessons are
long text with hard words. Here, every concept is a **moving picture with a simple story**.
A person with no technical background should understand it.

The visualization is the core of the project. Text supports the picture, not the other way around.

Who it is for: beginners, students, working developers and people preparing for interviews,
especially Tamil speakers, who can read the explanations in friendly Tanglish.

## Status

This block is generated from `src/roadmap.js`. Do not edit it by hand. Run `npm run status`.

<!-- status:start -->
| Total topics | Completed | Pending |
|---|---|---|
| 70 | 22 | 48 |

**Next topic: CDN** (level 2, Handle more people)

### Level 1: Start from zero (7 of 7)

- [x] What is a website
- [x] Client and server
- [x] IP address and DNS
- [x] Request and response (HTTP)
- [x] What is an API
- [x] What is a database
- [x] Frontend and backend

### Level 2: Handle more people (5 of 8)

- [x] Latency and throughput
- [x] Bigger machine or more machines
- [x] Load balancer
- [x] Stateless servers and sessions
- [x] Cache
- [ ] CDN (next)
- [ ] Proxy and reverse proxy
- [ ] Auto scaling

### Level 3: Store data well (5 of 8)

- [x] SQL and NoSQL
- [x] Index
- [x] Transactions (ACID)
- [x] Replication
- [x] Sharding
- [ ] Consistent hashing
- [ ] File and object storage
- [ ] Connection pool

### Level 4: Make systems talk (5 of 10)

- [x] REST, GraphQL and gRPC
- [x] Polling and WebSockets
- [x] Webhooks
- [x] Message queue
- [x] Publish and subscribe
- [ ] Event streaming
- [ ] API gateway
- [ ] Idempotency
- [ ] Monolith and microservices
- [ ] Service discovery

### Level 5: Stay open when things break (0 of 8)

- [ ] Rate limiting
- [ ] Timeouts and retries
- [ ] Circuit breaker
- [ ] Heartbeat
- [ ] Failover
- [ ] Logs, metrics and tracing
- [ ] Safe releases
- [ ] Backup and disaster recovery

### Level 6: Keep it safe (0 of 5)

- [ ] Login and permission
- [ ] Sessions, tokens and OAuth
- [ ] HTTPS and encryption
- [ ] Storing passwords
- [ ] DDoS protection

### Level 7: Advanced ideas (0 of 13)

- [ ] Capacity estimation
- [ ] CAP theorem
- [ ] Strong and eventual consistency
- [ ] Quorum
- [ ] Leader election
- [ ] Consensus (Raft)
- [ ] Distributed locks
- [ ] Saga
- [ ] Event sourcing and CQRS
- [ ] Logical clocks
- [ ] Bloom filter
- [ ] Gossip protocol
- [ ] Many regions

### Level 8: Design real apps (0 of 11)

- [ ] URL shortener
- [ ] Chat app
- [ ] Photo feed
- [ ] Video streaming
- [ ] Cab booking
- [ ] Food delivery
- [ ] Ticket booking
- [ ] Payments
- [ ] Cloud file storage
- [ ] Search suggestions
- [ ] Notifications
<!-- status:end -->

Several chats build at the same time, each in its own level. Take the next open topic of **your** level, in the order
shown, one topic at a time. See "Working in levels".
Load balancer was built first, out of order, as the sample that sets the style.

## Run it

Needs Node.js 22.12 or newer.

```
npm install
npm run dev       start the site
npm test          run all checks
npm run build     make the production files in dist/
npm run check -- cache     decide if the topic "cache" is done (needs Chrome or Edge)
npm run check     the same for every open topic
npm run status    update the Status block in this file
```

Live site: https://kathir-learn-sda.vercel.app/. Vercel publishes every push to `main`, so push only
work that passes the checklist below. See "How to publish".

## Rules for every topic

These were decided by the project owner. Do not change them without asking.

### 1. Teaching

- Start with a real-life story. Then show the same thing as computers.
- The same animation must work in both views, **Shop** and **Computer**. Only the drawings and labels change.
- Use the same shop world when it fits. Use another everyday story only when the shop would confuse people.
- Go step by step, about 5 to 9 steps. Each step teaches one idea.
- Show the problem before the solution. The learner should feel why the concept is needed.
- Name the technical word only after the idea is clear, and say what the word means.
- End with "Try it yourself", where the learner changes things, breaks things and sees the result.
- The animation must be a real simulation, not a drawing that pretends. If the text says
  "the line grows", the simulation must really make the line grow.

**Test, fix, and test again. This rule is strict.** After building a topic, test every story step and every
type fully, on its good day and its bad day, in both views. If anything is wrong, fix it properly and test
everything again. Repeat this until everything works correctly. Only then is the topic done.

- The picture must match its words **all the time**, not only at some moments. If the text says "nobody
  answers", the picture must never show somebody answering.
- Watch each picture for longer than one full loop.
- `npm run check` decides if a topic is done, not the person or AI who built it. If it says NOT DONE, the
  topic is not done. Never weaken a check, a claim or a rule to make a topic pass. Fix the topic.

**Publish without asking.** Topics that are DONE go to `main` by the process in "Working in levels", and the owner looks at
them on the live site. If the owner asks for a change, make it, test everything again, and publish it.

### 2. What every topic must answer

A learner must leave with the full picture of the concept. Teach the answers **through the story
and the picture**. Do not write a dry list called "What, Why, Where, When, How".

| Question | Where the learner finds it |
|---|---|
| Why is it needed? | The first steps, where things go wrong without it |
| What is it? | The step where the solution arrives and gets its name |
| How does it work? | The next steps, "Try it yourself", and "See it in code" |
| Where is it used in real life? | A story step with a daily-life event, and a real example for each type |
| When to use it, and when not? | "What to remember", and "Choose it when" for each type |
| What is good and bad about it? | "What you gain" and "What it costs", for the concept and for each type |
| What types are there, and why so many? | The types section |

**Types.** If a concept has more than one type, the topic has a types section:

- Say in simple words why more than one type exists.
- Cover every type that is commonly used, not only the ones in the story steps.
- Give each type an everyday name first and its technical name second.
- Show each type with a **good day** (a case where it works well) and a **bad day** (a case where it
  has trouble). Both are real simulations, and both have tests.
- All words beside the picture follow the view. In Shop view they talk only about the shop, and in
  Computer view only about computers. This includes "In real life": a daily-life place in Shop view,
  and an app or website in Computer view.
- For each type write: what you gain, what it costs, choose it when, and a real-life example.
- Do not put code or settings in the types section. All code belongs in "See it in code".
- Every type offered in "Try it yourself" must be explained in the types section.

Real-life examples should be things people in India know, such as exam results day, ticket booking,
online sales and cricket finals. Do not claim how a named company works inside unless it is public and checked.
If a concept truly has only one type, leave the types section out.

### 3. Language

- Explanations exist in two versions: `en` (simple English) and `ta` (Tanglish).
- **Tanglish is only for explanation text.** Headings, buttons, labels, quiz questions, quiz
  answers, picture labels, code and the main page are always English.
- English: very basic words and short sentences. If a ten-year-old would not know the word, change it.
- Tanglish: Tamil in English letters, the way a friend talks. Keep technical words such as
  server, request and cache in English. Friendly and respectful. No Tamil script.
- Do not translate word by word. Write each version so that it sounds natural.
- When the owner corrects a sentence, the manager chat adds it here as "say this, not that". No corrections yet.
- In Tanglish, people get the respectful form (helper varuvanga, solluvanga). Machines do not (server anuppum).

| | Example |
|---|---|
| English | Now a helper stands at the door. "You go to 1. You go to 2." |
| Tanglish | Ippo vaasal la oru helper. "Nee 1 ku po. Nee 2 ku po." |

### 4. Sections and headings of a topic page

Every topic uses these sections and headings, in this order. The owner approved this list, so do not
add, remove, rename or reorder anything without asking.

Words in **bold** are the same in every topic. Words in *italics* change with the topic.

1. **Topic heading**: *topic name*, with the step buttons beside it
2. **Story**
   - *Story step headings*, about 5 to 9 steps. Each step has the picture, the live numbers, and:
     - **In the shop**
     - **In the computer**
   - **Try it yourself**, always the last step
3. **Types**
   - *Types heading*, then a short text on why more than one type exists
   - *Question heading for each group of types*
   - **A good day** and **A bad day**
   - *Type name*: the everyday name in Shop view, the technical name in Computer view
     - **What you gain**
     - **What it costs**
     - **Choose it when**
     - **In real life**
4. **What to remember**: a one-line summary, then
   - **Use it when**
   - **You may not need it when**
   - **What you gain**
   - **What it costs**
   - **Tools people use**
5. **See it in code**
   - **Frontend**: JavaScript, Angular
   - **Backend**: Node.js, C#
   - **DevOps**: *two famous tools for the topic*
   - **Which type?**, only if the code is different for each type
6. **Check yourself**: *3 to 5 short questions*, with a reason for each answer

"Topic heading", "Story" and "Types" are names for the sections. They are not printed on the page.

- If a concept has only one type, leave section 3 out.
- If the story is not about a shop, change "In the shop" and the Shop button to match it, for
  example "In the library" and "Library".

### 5. Code samples

Every topic has code for all three areas, with a switch between two languages:

| Area | Languages |
|---|---|
| Frontend | JavaScript, Angular |
| Backend | Node.js, C# |
| DevOps | The two well-known tools that fit the topic best, such as NGINX, Kubernetes, Docker, Terraform or Redis settings |

- Say honestly how much each area uses the concept, with a short label such as "Mainly used here",
  "Important part" or "Small part". Open the main area first.
- If the code is different for each type, show a full sample for every type there, with buttons to
  switch between them. Load Balancer does this for NGINX.
- Keep samples small. Show the concept and nothing else.
- Each sample has 3 numbered notes in English and Tanglish. They explain the important lines.
- **Never download or install anything extra for the code samples. This rule is strict.** No package, no tool
  and no program, not even into a temporary folder. Do not ask the owner for it either. Use only what is
  already on this computer.
- **Never run a DevOps sample. This rule is strict.** Do not start Docker, NGINX, Kubernetes, Terraform, Redis or any
  other DevOps tool, even if it is already on this computer. Check every line in the official documentation.
- Samples are real files in `samples/`. Run or compile the Frontend and Backend samples before you add them,
  if that works with what is already on this computer. If it does not, check every line of the sample in the
  official documentation, and tell the project owner which of these samples never ran.
- When you test a Backend sample that opens a port, run a temporary copy that listens on `localhost` only, not on `*`,
  `0.0.0.0` or "any IP". Otherwise Windows Firewall shows the owner a popup. Do not change the real sample for this.
- Write a sample without extra packages when that is possible. Use a package only when the concept needs it,
  such as a gRPC library for gRPC. Then the first note says its name.
- Samples must agree with each other. For example, the backend answers the same address the frontend calls.
- Never put real passwords, keys or private addresses in a sample.

### 6. Design

- The header is always on top while scrolling, and has the same height (60px, `--bar`) on every page.
  It holds only the site name, which links to the topic list, and the language switch on topic pages.
- Do not add an "All topics" link inside topic pages or an "Open" word on the main page. The owner removed both.
- The site must work on every device: small phone (320px), phone, sideways phone, tablet, laptop and
  large screen. Nothing may run off the side.
- On phones the picture uses a tall layout, and the picture and explanation should start on the same screen.
- Use the colours and fonts in `src/styles.css`: blue header, yellow for the main action, green for good,
  red for a problem, Baloo Thambi 2 for headings and Mukta Malar for text.
- Everything must work with a keyboard and with "reduce motion" turned on.
- No login, no backend and no tracking. It is a static site.

### 7. Facts

- Everything taught must be correct. Simple words are fine. Wrong facts are not.
- Check tool behaviour in its official documentation when you are not sure.

## Working in levels: how the chats work together

The owner decided this process on 26 December 2026. Several chats build topics at the same time. A **level** is one of
the 8 groups in the Status block, and a **topic** is one page. One level belongs to exactly one chat, so no
work is done twice.

| Level | Chat | Branch |
|---|---|---|
| 1 | finished | |
| 2 | branch 2 | `branch-two` |
| 3 | branch 3 | `branch-three` |
| 4 | branch 4 | `branch-one` |
| 5, 6, 7, 8 | free | |

Only the **manager chat** changes this table, on `main`. Build only topics of your own level. Never take a level yourself.

### A chat that builds topics

1. Build the next topic of your level with "How to add a topic", until `npm run check -- <topic>` says **DONE**. Commit it.
2. Before the next topic, look for problems in your earlier topics: problems that the manager sent, and problems you
   saw yourself. Fix them first, with the same full process. When a fix for a topic that is already on `main` is DONE,
   publish it at once.
3. If there is no problem, start the next topic. Do not ask the owner, and do not wait for another chat.
4. After every **three** new topics, publish them. If your level ends with one or two topics left, publish those too.
5. After you publish, tell the manager in one message which topics you published. Start the next topic at once, and do
   not wait for the check on GitHub.
6. When your level is finished and published, ask the manager for the next level.

If a problem arrives while you build a topic, finish that topic first. Then fix the problem. Then go on.

### How to publish

The owner gave permission for this. No other yes is needed. Publish only commits whose topics are DONE.

1. `git fetch origin`, then `git merge origin/main`. Keep the lines of both sides in `src/App.jsx`, `src/roadmap.js` and this file.
2. `npm run status`, then `npm run build`. A full check is not needed here, because GitHub does it after the push.
3. If the build has no error, commit, then `git push origin HEAD:main`. If the build has an error, fix it first.
4. If GitHub refuses the push because `main` moved, start again at 1. Never use a force push.

Everything on your branch that is DONE is published together, and the count of three starts again.

### The check on GitHub

After every push to `main`, GitHub Actions runs `npm run check` for all open topics on GitHub's computers. See
`.github/workflows/check.yml`. It does not stop the website from being published.

### The manager chat

1. After a push, read the result of the check on GitHub. Do not run the full check on the owner's laptop.
2. For each problem, find the chat that built the topic, and send it the topic and the exact problem. If a shared part
   caused it, send it to the chat that changed that part. Do not wait for the fix. Go on with the other topics.
3. Read the story, the English and the Tanglish of the new topics. Does the Tanglish sound like a friend talking? Can
   a ten-year-old tell the story again? Is the story too similar to a topic of another chat? Send problems in the same way.
4. When a chat finishes its level, give it the next free level and change the table above.
5. When all topics are done, do one last check of everything and tell the owner the result.

### What a chat shows the owner

The owner wants to see only the checklist, with one line above it. Write that line again after each finished step:
"<Topic>: about N% done, about M minutes left".

Print nothing else, except a question that only the owner can answer, a permission you need, or a serious problem. When a
topic ends, write one or two lines: its name, DONE or NOT DONE, and anything that was not tested. Keep the output of commands
small too. Never skip or weaken a test, a check or a review for this. The manager chat may write more.

## When you build several topics

You have a level, or the owner says only "do the next 5 topics". Everything below is your job. Do not ask the owner to check each
topic, and do not skip a step because there are many topics. The fifth topic gets the same care as the first.

Finish one topic fully before the next one starts. If different agents build topics at the same time, each
works in its own copy of the project on its own branch, and builds only one topic at a time.

For **each** topic:

1. **Start fresh.** Read this whole file again. Do not work from memory. If you can start a new agent for each
   topic, do it, and let it read this file first.
2. **Write the story first, with no code.** For each step write the heading, what happens in the shop, what it
   means in the computer, and what the picture shows. Then list every type with its good day and bad day.
3. **Check the story** with the questions below. If one answer is no, write that part again. Only then write code.
4. **Build it** with "How to add a topic".
5. **Run `npm run check -- <topic>`** and fix everything it finds.
6. **Let a separate checker review it.** This is a new agent that did not build the topic. Give it only
   this file, the topic's folder and `check-pictures/<topic>/`. It looks for mistakes and does not fix them.
   After a fix, the same checker may look again. Give each checker its own folder for its test scripts.
   See "The separate checker".
7. **Fix every mistake it found.** Then go back to 5. Any change to the topic makes the old review invalid.
8. When `npm run check -- <topic>` says **DONE**, commit it. Then go on as "Working in levels" says.

If a topic cannot reach DONE, say so. Never call it done.

### Is the story good?

- Can a ten-year-old tell the story again after reading it once?
- Is it one story from start to end, with the same people and the same place?
- Does it come from daily life in India, and does it feel natural for this concept?
- Does something go wrong first, so the learner wants the solution?
- Does each step teach one new idea, and does each step follow from the one before?
- Can every sentence be seen in the picture?
- Does the comparison stay true? If the shop works differently from the computer at some point, change the story.
- Is the story different from the other topics, and not the same story with new names?
- Does the Tanglish sound like a friend talking, and not like translated English?

### Mistakes that were made before

A checker found these in topics that looked finished. Look for them before the review.

- A picture that shows the idea only a little. If the text says "more people", the learner must see it at once.
- A label or a message that uses a shop word in Computer view, or a computer word in Shop view. This includes
  the messages and buttons of "Try it yourself".
- A thing in the picture that the story never explains, or that belongs to another story, such as a school that
  looks like a sweet shop.
- People drawn on top of each other, or a label on top of another label. `npm run check` refuses labels that overlap.
- A label that moves with a person and is cut at the edge of the phone picture for a moment. Test both edges, left
  and right. `npm run check` now looks at the edges four times in every second.
- A message that asks the learner to do something the page does not allow at that moment.
- People who give up and leave in the picture, but not in the text. `npm run check` now refuses this.
- A live message that promises something that does not happen, such as "the line is getting shorter".
- A live message that changes so often that nobody can read it. Count the changes in a test.
- A live message that is gone before it can be read, such as "A counter just closed". Test how long it stays.
- A live message that says "All good" while the picture still shows red faces from before.
- Something in the picture that happens before its cause, such as a dosa on the stove before the batter comes.
- Two steps that contradict each other. If people can enter without a helper in step 3, step 8 must say why they cannot.
- A note that says a tool does something the shown setting does not do.
- A type whose backend sample has no matching frontend sample.
- A proof that passes only most of the time, because its share is right at the limit. Make the picture clearer, not the proof weaker.
- A proof in `claims.js` that only reads a setting. Prove what happens, not what was typed in.

### The separate checker

The checker runs `npm run check -- <topic> --draw`, opens **every** picture in `check-pictures/<topic>/`, and
reads the words above it. It also reads all the text of the topic. It must try to find mistakes.
It writes `reviews/<topic>.md`:

```
# Review of <topic>

Version: <the version that npm run check prints>

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | <what the picture shows, and why it matches the words> |
| step 2 | WRONG | <what is wrong> |
```

There is one row for each step (`step 1`), each day of each type (`ready good`, `ready bad`), and for `try it`,
`story`, `english`, `tanglish`, `facts` and `code`. `npm run check` accepts the review only if every row is
there, every row is OK, and the topic did not change after the review.

## How the project is organised

```
src/
  main.jsx, App.jsx      start, header, and the list of topic pages
  Roadmap.jsx            the main page
  roadmap.js             all levels and topics; the source for the Status block
  i18n.jsx               language switch and the words every page shares
  StepPlayer.jsx         shared: step buttons, picture, explanation and "Try it yourself"
  Types.jsx              shared: the types section, with a good day and a bad day
  Live.jsx               shared: runs a simulation and shows the picture with its numbers
  Recap.jsx              shared: "What to remember"
  CodeSamples.jsx        shared: "See it in code"
  Quiz.jsx               shared: "Check yourself"
  loadCode.js            joins a topic's code notes with its sample files
  paint.js               code colouring
  styles.css             all styles
  topics/website/        What is a website
  topics/client-server/  Client and server
  topics/ip-dns/         IP address and DNS
  topics/http/           Request and response (HTTP)
  topics/api/            What is an API
  topics/database/       What is a database
  topics/frontend-backend/  Frontend and backend
  topics/api-styles/     REST, GraphQL and gRPC
  topics/polling-websockets/  Polling and WebSockets
  topics/webhooks/        Webhooks
  topics/message-queue/  Message queue
  topics/pub-sub/        Publish and subscribe
  topics/latency/        Latency and throughput
  topics/scaling/        Bigger machine or more machines
  topics/sessions/       Stateless servers and sessions
  topics/cache/          Cache
  topics/sql-nosql/      SQL and NoSQL
  topics/index/          Index
  topics/transactions/   Transactions (ACID)
  topics/replication/    Replication
  topics/sharding/       Sharding
  topics/load-balancer/  the reference topic: copy its structure
    content.js           steps, story text, labels, live messages, recap and quiz
    sim.js               the simulation, with no drawing code
    claims.js            for each step and type: a sentence from the text, and the proof that the picture shows it
    sim.test.js          more tests of the simulation and of "Try it yourself"
    types.js             every type: good day, bad day, gain, cost, when, real example
    types.test.js        more tests of each good day and each bad day
    Stage.jsx            draws the simulation, wide and tall
    LoadBalancer.jsx     joins the shared parts, and has the "Try it yourself" controls
    notes.js             areas, languages and numbered code notes
    notes.test.js        checks the notes against the sample files
    code.js              loads the sample files
    samples/             the code samples as real files
scripts/status.js        writes the Status block
scripts/checkNotes.js    the checks every topic's code samples must pass
scripts/topicRules.js    the rules of this file that a computer can check, for every topic
scripts/screens.js       opens a topic in a real browser on every size, and draws the pictures for the checker
scripts/check.js         `npm run check`: decides if a topic is done
scripts/ci-check.js      runs `npm run check` on GitHub and shows the problems there
.github/workflows/       starts that check after every push to `main`
reviews/                 what the separate checker saw in each topic
check-pictures/          pictures for the checker; made by the check, not saved in git
```

How words work: an explanation is `{ en: '...', ta: '...' }` and is shown with `t(...)`.
A plain string is always English.

## How to add a topic

1. Look at "Next topic" in the Status block. Open the Load Balancer page and use it, so you know the standard.
2. Write down the story, the steps and the one idea of each step before you write code.
3. Make `src/topics/<topic-name>/` with the same files as `load-balancer`.
4. Write the simulation first, then `claims.js` with a proof for every step and every type. Then draw it.
5. Write the English and the Tanglish text.
6. Write the samples and add the notes. Run the Frontend and Backend samples that this computer can run without any
   download or install. Never run the DevOps samples.
7. Add one line to `pages` in `App.jsx`. The page title and language switch then work by themselves.
8. In `src/roadmap.js`, change the topic from `'Cache'` to `{ name: 'Cache', path: 'cache' }`.
   This opens it on the main page and counts it as done.
9. Run `npm run status`, then `npm run check -- <topic>`. It runs the tests, the build and every other check.
10. Test every step and every type fully, with a separate checker. Fix what is wrong and test everything
    again, until `npm run check` says DONE.
11. Go through the checklist below, then commit on the topic's own branch.
12. Publish it with your other new topics, as "Working in levels" says.

The shared parts are used by every topic. Do not copy them into a topic. The comment at the top of
`StepPlayer.jsx` and `Types.jsx` says what a topic must give them. If you change a shared part, check every finished topic again.

## Checklist: a topic is done when

- [ ] Every step and every type was tested fully, fixed, and tested again until nothing was wrong
- [ ] Every step teaches one idea, and the picture shows it all the time, not only sometimes
- [ ] Sections and headings match the list in "Sections and headings of a topic page"
- [ ] What, why, how, where, when, gain and cost are all answered through the story
- [ ] Every common type has a good day, a bad day, gain, cost, when and a real example
- [ ] Shop and Computer views both work
- [ ] "Try it yourself" lets the learner break something and fix it
- [ ] English is simple, and Tanglish appears only in explanations
- [ ] Frontend, Backend and DevOps each have two languages. The Frontend and Backend samples were run or
      compiled, or checked in the official documentation. The DevOps samples were only checked in the official
      documentation and never run. Nothing extra was downloaded or installed
- [ ] Recap and 3 to 5 quiz questions are there
- [ ] Checked at 320, 360, 768, 1366 and 1920 pixels wide, and on a sideways phone (740 x 360)
- [ ] No errors in the browser console
- [ ] `src/roadmap.js` has the `path`, and `npm run status` was run
- [ ] A separate checker reviewed every scene, and `npm run check -- <topic>` says DONE
- [ ] It is committed, and published as "Working in levels" says
