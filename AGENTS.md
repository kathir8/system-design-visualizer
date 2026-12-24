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
| 70 | 2 | 68 |

**Next topic: Client and server** (level 1, Start from zero)

### Level 1: Start from zero (1 of 7)

- [x] What is a website
- [ ] Client and server (next)
- [ ] IP address and DNS
- [ ] Request and response (HTTP)
- [ ] What is an API
- [ ] What is a database
- [ ] Frontend and backend

### Level 2: Handle more people (1 of 8)

- [ ] Latency and throughput
- [ ] Bigger machine or more machines
- [x] Load balancer
- [ ] Stateless servers and sessions
- [ ] Cache
- [ ] CDN
- [ ] Proxy and reverse proxy
- [ ] Auto scaling

### Level 3: Store data well (0 of 8)

- [ ] SQL and NoSQL
- [ ] Index
- [ ] Transactions (ACID)
- [ ] Replication
- [ ] Sharding
- [ ] Consistent hashing
- [ ] File and object storage
- [ ] Connection pool

### Level 4: Make systems talk (0 of 10)

- [ ] REST, GraphQL and gRPC
- [ ] Polling and WebSockets
- [ ] Webhooks
- [ ] Message queue
- [ ] Publish and subscribe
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

Build topics in the order shown, one topic at a time, unless the project owner asks for another.
Load balancer was built first, out of order, as the sample that sets the style.

## Run it

Needs Node.js 22.12 or newer.

```
npm install
npm run dev       start the site
npm test          run all checks
npm run build     make the production files in dist/
npm run status    update the Status block in this file
```

Live site: https://kathir-learn-sda.vercel.app/. Vercel publishes every push to `main`, so push only
work that passes the checklist below and that the project owner has approved.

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

**Show it before you publish it.** Show the finished topic to the project owner, and publish only after they
say yes. Until then, keep the work on its own branch and do not push to `main`. If they ask for changes,
make them, test everything again, and show it again.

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
- Samples are real files in `samples/`. Run or compile them before you add them. If you could not
  run one, say so to the project owner.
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
  topics/load-balancer/  the reference topic: copy its structure
    content.js           steps, story text, labels, live messages, recap and quiz
    sim.js               the simulation, with no drawing code
    sim.test.js          proves that each step shows what its text says
    types.js             every type: good day, bad day, gain, cost, when, real example
    types.test.js        proves each good day and each bad day
    Stage.jsx            draws the simulation, wide and tall
    LoadBalancer.jsx     joins the shared parts, and has the "Try it yourself" controls
    notes.js             areas, languages and numbered code notes
    notes.test.js        checks the notes against the sample files
    code.js              loads the sample files
    samples/             the code samples as real files
scripts/status.js        writes the Status block
scripts/checkNotes.js    the checks every topic's code samples must pass
```

How words work: an explanation is `{ en: '...', ta: '...' }` and is shown with `t(...)`.
A plain string is always English.

## How to add a topic

1. Look at "Next topic" in the Status block. Open the Load Balancer page and use it, so you know the standard.
2. Write down the story, the steps and the one idea of each step before you write code.
3. Make `src/topics/<topic-name>/` with the same files as `load-balancer`.
4. Write the simulation first, then tests that prove what each step claims. Then draw it.
5. Write the English and the Tanglish text.
6. Write the samples, run them, and add the notes.
7. Add one line to `pages` in `App.jsx`. The page title and language switch then work by themselves.
8. In `src/roadmap.js`, change the topic from `'Cache'` to `{ name: 'Cache', path: 'cache' }`.
   This opens it on the main page and counts it as done.
9. Run `npm run status`, `npm test` and `npm run build`.
10. Test every step and every type fully. Fix what is wrong and test everything again, until all of it works.
11. Go through the checklist below, then commit on the topic's own branch.
12. Show the topic to the project owner. Merge to `main` and push only after they say yes.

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
- [ ] Frontend, Backend and DevOps each have two languages, and the samples were run or compiled
- [ ] Recap and 3 to 5 quiz questions are there
- [ ] Checked at 320, 360, 768, 1366 and 1920 pixels wide, and on a sideways phone (740 x 360)
- [ ] No errors in the browser console
- [ ] `src/roadmap.js` has the `path`, and `npm run status` was run
- [ ] `npm test` and `npm run build` pass
- [ ] The project owner has seen it and said yes, before it is published
