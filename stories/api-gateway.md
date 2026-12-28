State: written
Round: 3

# API gateway

Folder: `src/topics/api-gateway/`. Words: `content.js` and `types.js`. The Builder adds every `sim:`, `labels` and `moods`.

## The story

Sumathi wants to know the marks, the fees and the bus time of her daughter Nila, so she walks to three rooms at school and shows her parent card three times.
Then a new teacher in one room does not look at the cards, and a stranger gets the marks of Nila.
So the school closes the doors to the road and opens one window at the gate, where Geetha checks the card once, counts the slips, sends helpers to the right rooms, and puts three answers on one sheet.

Why it differs from the nearest topics: in "Proxy and reverse proxy" Selvi's desk hides rooms that change places, and opens locks. That part is only step 3 here, in one sentence. In "Load balancer" all counters do the **same** work, and the question is which one is free.
In "What is an API" the question is how to ask one shop. Here the rooms do **different** work, and the new ideas are: check who comes once for all, count for each person, join several answers, and what does **not** belong at the window.
HTTPS locks and moving rooms are left out, because "Proxy" shows them. Rate limiting, tokens and microservices have own topics later, so here is only one step or one word for each.

The view button and the headings say **School** and "In the school".

## People and places

| In the school | In the computer | Notes |
|---|---|---|
| Three rooms: Marks (star), Fees (coin), Bus (bus), each with one teacher and a small tray | three services with these names | Same picture and colour for a kind in both views, on the room and on each slip |
| A parent with a card | a phone with a token (a small key sign) | Sumathi and the father of Varun have a name label where they are named. The others have none |
| The stranger, grey clothes, **no** card in the hand | a request without a token, in grey | Never drawn with a card, except the old white one in `team` bad |
| A slip | a request | 58 x 26 units with its sign. In step 4 the window writes a short name beside the sign (Ravi, Latha, Mohan, Divya, at most 6 letters, 12 units high). In all other scenes after step 4 this is only a short dark line, except in `check` bad |
| Geetha at the gate window, with a list on the wall | the API gateway, with its list of routes | From step 3 on. Before that no window and no gateway in the picture |
| Helpers who run in the yard | requests on the short way inside | Enough of them all the time. Nobody ever waits for a helper |
| The long road outside | the mobile network | |
| The answer: a small paper. The sheet: one paper with three fields | an answer, a joined answer | The three fields fill one by one |

Phone layout (drawing 380 wide, for a 320 px phone, so 12 units are about 10 px):
- **Three rooms** at the top, 116 units each: sign and name, below them the teacher (36 wide) and the tray (up to 10 small slips on a pile). With three teachers (step 9) they stand side by side, 34 units each, and the tray is not drawn.
- **Four rooms** (`route` bad, `check` good), 88 units each: sign and name on top, below them the teacher (36) and a small tray (34). There is always a teacher in every open room.
- Yard with the helpers below the rooms. No name label on a helper.
- **One window**, full width: Geetha (60), the board or list (at most 110 wide), a free place for the sheet or the clock (110). The line stands at the bottom, in two rows of seven.
- **Two windows** (step 9, `own`, `team`): each has one half, 186 units: a window of 90 with Geetha or Salma, a small board of 80 beside it. The line of each window stands under its own half, at most two rows of four people. Below the lines is a free lane, 44 units high, over the full width. Only the stranger in `team` bad walks there.

Wide layout: line on the left, window in the middle, the rooms one above the other on the right.

All numbers of lines and trays below were calculated with a small script.
Speeds, when a row says nothing else: Geetha needs 0.4 s for a slip, a helper runs 0.8 s each way, a room needs 1 s for a slip and does one at a time. A parent who gave the slip steps aside, so only slips that are not taken yet make the line long.

## Steps

| Step | The one new idea | In the school, what moves | In the computer | True all the time |
|---|---|---|---|---|
| 1 | Each room does the same check again | Sumathi and two other parents go round the three rooms (1-2-3, 2-3-1, 3-1-2), so that nobody waits. In each room: card check 1.5 s (a magnifying glass over the card), answer 0.6 s, walk 1.2 s. Counters "Cards checked" and "Answers" | Three phones, each sends to three addresses, one after the other | Every answer has its own check before it. A check lasts longer than an answer. Per parent three checks in one round. Nobody leaves without an answer |
| 2 | One place that forgets is enough | The new teacher in Marks answers at once, without the glass. Every 8 s the stranger comes from the road to Marks and gets an answer with the label "Nila" (red mark on it). First time at 3 s. The parents go on as in step 1 | A small tag "new code" at Marks | Fees and Bus check every card. Marks checks none. The stranger always gets the answer, and only from Marks |
| 3 | One place to go to, and it knows the way | The doors to the road are shut, with a bar. A parent every 1.6 s at the window, kinds in turn. Geetha only reads the slip. The helper runs with slip **and card** to the room of this kind. All three teachers look through the glass (1.5 s) and answer (0.6 s). Card and answer come back the same way to the window. Nobody waits in a tray | Name: API gateway. The token travels with the request, each service checks it | Nobody outside ever gets nearer than the window. Each slip goes to the room of its kind. Every room checks every card, also Marks. No glass at the window. No stranger here |
| 4 | Check once, for all rooms | The glass moves to the window (0.4 s), and the name appears on the slip. The card stays in the hand of the parent. The rooms have no glass any more and answer in 0.6 s. A parent every 1.4 s, every sixth is the stranger | 401 at the gateway | No slip of the stranger is ever behind the window. Each slip in the yard has a name. The rooms never check. "Cards checked" goes up by one for each parent |
| 5 | Count for each person | All slips are for Marks. Part 1, 0 to 12 s, no rule: the father of Varun a slip every 0.8 s, others one every 2.5 s. 1.65 come and 1 is done each second, so the tray is at about 8. Part 2, 12 to 36 s: a board "3 for each card" with three dots for each card and a clock that needs 20 s for a round, starts at 12 s. His first three pass (tray at most about 10), then he is sent away, and tries again every 2.5 s. After that 0.4 to 0.55 come each second, so the tray has 0 to 2 at about 28 s. The dots are free again at 32 s. Loop 36 s | 429 at the gateway | His slips have an own colour edge, and are more than half of the tray after 5 s in part 1. In part 2 never more than three of his slips pass in one round of the clock. Nobody else is ever sent away |
| 6 | One question for everything, asked inside at the same moment | Only Sumathi, and nobody else. Road 1.6 s each way. Rooms need 1 s (marks), 1.6 s (fees) and 1.3 s (bus). Part 1, 0 to 20 s: she comes three times. She is home with an answer at 6.2, 13.0 and 19.5 s. Part 2 starts at 20 s: one slip with three signs, three helpers start at the same moment, the fields of the sheet fill one after the other. She is home at 26.8 s and reads the sheet until the loop ends at 32 s. Counter "Trips": 1, 2, 3 at the three times she is home, then 0 at 20 s and 1 at 26.8 s, with the 3 of before still beside it | "Requests over the mobile network": 3, then 1. The name: aggregation | The sheet leaves the window only when all three fields are full. In part 2 the three helpers always start together |
| 7 | Do not wait for ever | The door of Fees is shut all the time. A parent with one slip every 2.5 s. The helper at Fees stands at the door. A small clock at the window: after 3 s he is called back, "Ask later" is written in the field Fees, and the sheet goes out | Fees grey, "down". Timeout | No sheet ever has a fee on it, all have marks and bus time. Each parent gets a sheet, about 3.5 s after the slip. While one sheet waits Geetha takes the next slips |
| 8 | What does **not** belong there | A parent every 1.2 s, kinds: fees, bus, fees, marks. Start with 2 in the line. Part 1, 0 to 16 s: for each fees slip Geetha needs 3 s more (thick book, numbers). About 0.83 come and 0.53 leave each second. In the script the line is 4 at 8 s, 7 at 16 s and never more than 9. At 16 s Geetha still finishes the fees slip in her hand, so the line can grow to 8 or 9. Then, at about 18.7 s, part 2 begins and lasts until 32 s: the book is carried to the Fees room. That teacher knows the numbers and needs only 0.8 s for each slip, Marks and Bus 1 s as always. The line is gone at about 23 s, and no tray ever has more than one slip | A box "Fee sums" in the gateway, then in the Fees service | In part 1 the line grows (compare over 5 s) and there are always people in it who do not want fees. From 19 s until the loop ends the book is never at the window. After 24 s nothing waits, not at the window and not in a tray. Nobody leaves |
| 9 | Where you meet it, and why there are two | Two windows, two lines. A parent every 0.7 s with one slip for all three, and **three** teachers in each room. Geetha finishes the slip in her hand, goes for tea from 12 to 24 s, her line moves over to Salma. Loop 36 s | Two gateways, one stops. Three copies of each service. It is still the school app with Marks, Fees and Bus. The food app is only an example in the words | Each parent gets a full sheet. At least one window is always open. Nobody is turned away, and the lines never have more than 4 together after a few seconds |

Steps 1 and 2 have no window. From step 3 on the doors to the road stay shut. From step 4 on the check is always at the window.
Both views say why there are three teachers (three copies) in step 9: everybody comes on this day.

## Types

Group 1 is what a gateway does (one can do all four), group 2 is how many there are. BFF from the list of the owner is the type `own`.
Rate limiting is inside `check`. Left out on purpose: service mesh and sidecars (they are about services that talk to each other, and are planned for "Service discovery"), and "cloud service or own machine", because no picture shows a difference.

| Type and day | The one idea | What moves (in the computer the same with requests) | True all the time |
|---|---|---|---|
| `route` good | It looks at the slip and knows where to go | Marks has two teachers, "Old form" and "New form". A parent every 1.6 s, two old forms, then a new one. All want marks | An old form is never at the new teacher, and the other way round. Everybody gets an answer |
| `route` bad | What is not on the list does not exist | Four rooms, each with a teacher. Food is open, its teacher sits at an empty table. A parent every 1.6 s, every third wants Food and gets a red "Not on my list" at the window | Food never gets a slip. All others get an answer. The list has three lines |
| `check` good | One rule guards all, also a new one | A parent every 1.4 s, every sixth is a stranger. Glass at the window, and one board "No card, no way in". No dots, no counting and no limit in this picture. The list has three signs, 26 units each, in one row. At 8 s Food opens as the fourth room and gets its sign in the list, after that slips go there too. The first stranger after 8 s asks for Food. Rooms 0.6 s. Loop 30 s | No slip without a card behind the window. No room ever checks. Nobody with a card is refused, and nobody waits in a tray |
| `check` bad | Who you are is checked, what is yours is not | Everybody asks for marks, a parent every 2 s, so only one slip goes in and one answer comes out at a time. A slip here is 134 x 34 units with two lines, 12 units high. The first is there from the start and says about which child: "Marks: Priya". The second is written at the window and says which **parent** asks, as in step 4: "From: Priya's mother". The other children are Priya, Kiran and Asha, and no parent has one of these names. Every fourth is the father of Varun (his name label stands on him). His slip reads "Marks: Nila" and "From: Varun's father". The room answers it like all others, and the answer "Nila" gets a red mark when it is in his hand | His card is checked and good. On all other slips the parent asks about the own child, so both lines have the same child in them. The room never compares the lines. Fees and Bus have nothing to do here |
| `join` good | One trip | A parent every 3 s, one slip for all, rooms need 1, 1.2 and 1.4 s | Three helpers for each slip start together. Each sheet is full. One trip for each |
| `join` bad | As slow as the slowest | A parent every 6 s, Bus needs 5 s. Marks and fees are on the sheet after about 3 s, bus after about 7 s. Every third parent has a bubble "Only marks" and still waits | The sheet with two full fields lies on the table for more than half of the time. A clock at the window like in step 7, set to 8 s here. The bus answer comes at about 7 s, so the clock is nearly at its end, but never quite |
| `translate` good | Two languages | A parent every 3 s, all want fees. A slip has the tag "Hindi", at the window it gets the tag "Tamil", the answer the other way round. Computer: "JSON" and "XML". The window needs 0.9 s for a slip (0.4 check and 0.5 writing) and 0.5 s for an answer, so it works 1.4 of every 3 s. In the script never more than one waits, and only for a moment | No "Hindi" ever in the yard or the room, no "Tamil" ever in the hand of a parent. No line |
| `translate` bad | A new part gets lost | The same, but the answer of the room has two lines ("₹900", "Last day: Friday"). At the window the second line stays behind and falls into a basket | Every answer in the yard has two lines, every answer outside has one. No red alarm at the window, because nobody notices |
| `one` good | One change for all | A parent every 1.6 s. All have a white card in the hand and the new blue one in the pocket. At 10 s Geetha turns her board from white to blue, and from then on they show blue. Loop 26 s | Before 10 s only white, after only blue. The board is changed once, the rooms not at all. Nobody is sent away |
| `one` bad | One crowd stops all | Rain. Window 1 s for a slip, rooms 0.6 s. Bus parents every 0.95 s, others every 2.4 s, all in one line. Start with 2, 1.47 come and 1 leaves each second, so 11 to 13 after 20 s (calculated with a small script). Loop 20 s | The line grows. After 3 s at least one with marks or fees stands in it. Marks and Fees are idle for more than half of the time |
| `own` good | Each kind gets what fits | Window 1: a scooter (60 wide) every 2 s, at most two of them there, a note of 56 x 34 units with two lines: "Marks 84", "Bus 16:10". Window 2: a grandparent every 5 s, who sits on a bench (one at a time). The sheet is shown beside the bench, 92 x 84 units with five lines of 16: "Maths 82", "Tamil 91", "English 79", "Fees ₹900", "Bus 16:10". The free lane is not needed here, so this is its place. Both send helpers to the same three rooms, which need 0.5 s here | No long sheet at window 1, no small note at window 2. Only the three rooms that everybody knows |
| `own` bad | Everything twice | The same, but Marks gives letters. The note at window 1 says "Marks A". On each long sheet "Maths", "Tamil" and "English" have an empty field with a red edge (three lines of 16 units below each other, so one sees it at once), fees and bus are there | Every long sheet has empty marks. Every note is right |
| `team` good | A crowd stays at its own window | Rain as in `one` bad, with the same numbers. Window for Marks and Fees (0.42 come each second, 1 can leave) and window for Bus (1.05 come, 1 can leave). The Bus room needs 0.6 s here. The Bus line starts with 4 and has 4 to 6, so two rows. Loop 20 s | The Bus line never has less than 2, the other never more than 1. Each window serves only its own rooms |
| `team` bad | Rules drift apart | Two windows. The first has a board "Blue only", the Bus window has "Blue or white". A parent every 1.8 s with a blue card. Marks and fees to the first window, bus to the other, so at most one parent stands at each. Every 9 s the stranger with a white card: he comes from the left to the first window, is sent away, walks along the free lane below the lines to the right, waits behind the parent there, and gets the bus time (red mark). He leaves at the right | He never gets anything at the first window, and always at the second |

## Try it yourself

Scene: three rooms, a parent every 1.4 s with one kind each, a stranger every 7 s, the father of Varun every 5 s. Marks has the new teacher who does not check. At first there is no window, so the parents walk from room to room.

| The learner can | What breaks | How to fix it |
|---|---|---|
| Switch: window at the gate (API gateway) | Without it each room checks, and the stranger gets the marks | Open the window **and** let it check |
| Switch: check the card at the window (check tokens). Only with the window | Off: then nobody checks, because the rooms trust the window, and the stranger gets in everywhere | On |
| Slider: how often the father asks (every 5 s down to every 0.6 s). Only with the window, without it he walks round like the others | Without a limit, every 0.6 s: the tray of Marks gets about 9 more in 10 s and never stops growing (draw at most 10 and then a number). Every 2 s or less often is no problem | A limit, or he asks less often |
| Choice: limit for each card: none, 3 or 10 in one round of the clock (20 s). Only with the window | 10 at every 0.6 s: the tray goes up to 5 or 6 at the start of each round and is empty again after about 14 s. The others wait for a short time in each round, but it never keeps growing. 3: never more than 2 in the tray | 3 |
| Switch: one slip for everything (join the answers). Only with the window | With one room closed all sheets have an empty field | Open the room |
| Tap a room: closed or open | Only slips for this room get no answer. With "one slip" the sheet says "Ask later" | Tap again |
| Tap the window: closed or open | Nobody gets anything, and all three rooms are idle | Tap again. No message may promise a second window, because there is none here |

Live messages that are needed: no window, and the stranger got in; window without check; all good with check; one asks too often and the tray grows; the limit works (3); the limit is high, so the others wait a little at the start of each round (10, and it must stay for the whole round and not change with the tray); a room is closed; a room is closed, but the sheet still brings the rest; the window is closed, nobody gets anything.
The parts of this page are the types `route`, `check`, `join` and `one`.

## Ideas for the code (the Builder decides)

- Backend ("Mainly used here"): a small gateway without packages. `node:http` with a table of routes, a check of the header `Authorization`, a count for each user in a `Map`, and `GET /home` that asks three services with `Promise.allSettled` and `AbortSignal.timeout`. C#: minimal API with `HttpClient` and `Task.WhenAll`.
- Frontend ("Small part"): one `fetch('/api/home')` instead of three, and what to show when `fees` is `null`, and for 401 and 429.
- DevOps ("Important part"): NGINX (`location`, `auth_request`, `limit_req` with `limit_req_status 429`) and Kong (declarative file with services, routes, `key-auth`, `rate-limiting`). NGINX itself joins no answers.
- "Which type?" fits: `route`, `check`, `join`, `own`. The pages of Kong could not be opened here, see Facts.

## Facts

Read on the official page itself, except where it says otherwise.

| Fact | Page |
|---|---|
| An API gateway is one entry point, acts as a reverse proxy, sends requests to the right service, and can do authentication and rate limiting. Without it: many addresses in the app, more round trips, and each service must do these checks. Routing, aggregation and offloading are the three patterns. NGINX and HAProxy can be used as one. Routes must be updated when services change. | https://learn.microsoft.com/en-us/azure/architecture/microservices/design/gateway |
| Routing: the app needs only one address. Two versions of a service can run next to each other. It can become a bottleneck and a single point of failure. Not suitable for a simple app with only one or two services. | https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-routing |
| Aggregation: one request, the gateway asks several services and joins the answers. Good for slow mobile networks. When a service takes too long, a timeout and a partial answer can be fine. | https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-aggregation |
| Offloading: check of tokens, limits and logs in one place. "Never offload business logic to the gateway." Run more than one. Services must accept requests only through the gateway, or the checks can be bypassed. Each function adds some time. | https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-offloading |
| BFF: one backend for each kind of app, such as a phone app and a website. More to run, and code is often written twice. Not useful when all apps ask about the same. | https://learn.microsoft.com/en-us/azure/architecture/patterns/backends-for-frontends |
| Split gateways by app **and** by business area. One gateway for all can grow too big, and one team for it can become a bottleneck for the others. Tools: Azure API Management, Ocelot, Apigee, Kong. | https://learn.microsoft.com/en-us/dotnet/architecture/microservices/architect-microservice-container-applications/direct-client-to-microservice-communication-versus-the-api-gateway-pattern |
| The gateway can check a JWT token before the service gets the request, and passes on who the user is. Here the check is set for each route, so a new route can be left without it. So the words of `check` good say that the check is set for the whole gateway, and quiz 1 says that you must make sure of it. | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-jwt-authorizer.html |
| Amazon API Gateway answers 429 when there are too many requests. Limits can be set for each client. They are targets and not exact. | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html |
| 429 means too many requests in a given time. | https://www.rfc-editor.org/rfc/rfc6585 (section 4) |
| 401 means that there is no valid proof of who asks. 504 is the answer of a gateway when a server behind it is too slow. | https://www.rfc-editor.org/rfc/rfc9110 (sections 15.5.2 and 15.6.5) |
| Each service must check itself whether **this** user may see **this** thing. This is the first risk in the OWASP list for APIs. | https://github.com/OWASP/API-Security, `editions/2023/en/0xa1-broken-object-level-authorization.md` |
| A gateway can turn JSON into XML and back, and change an answer with a template. | https://learn.microsoft.com/en-us/azure/api-management/json-to-xml-policy and https://docs.aws.amazon.com/apigateway/latest/developerguide/rest-api-data-transformations.html |
| NGINX: `auth_request` lets a request pass on 2xx and stops it on 401 or 403. The module is not built by default. `limit_req` needs a zone. | https://nginx.org/en/docs/http/ngx_http_auth_request_module.html and https://nginx.org/en/docs/http/ngx_http_limit_req_module.html |
| Kong does routing, authentication and more with plugins. KrakenD joins answers. Envoy Gateway manages Envoy as a gateway for Kubernetes or alone. | Only the official repositories were read (README of Kong/kong, krakend/krakend-ce, envoyproxy/gateway), because the websites are blocked here |

Simpler than in real life, on purpose:
- Often a token can be checked quickly. In step 1 the check is slow so that one can see it. Each service has the work and the code again, that is the real point.
- Sometimes services check the token once more, because they trust nobody. The story shows it only in `check` bad.
- In step 6 the app sends its three requests one after the other. A real app can send them together, but each still uses the slow network.
- `translate` bad: a gateway that passes everything on unchanged would keep the new field. So the words say "this gateway passes on only the fields in its list".
- The clock starts for all cards at the same moment (a fixed window). Other ways to count come in "Rate limiting".

For the checks: in `viewWords` use whole words, because "gateway" has "gate" in it. "Marks", "fees", "bus", "Nila", "the father of Varun", "token" (only Computer), "card" (only School) and "list" are used on purpose as written here. "list", "rule", "line" and "school app" may be in both views.

## Problems of the Story checker, round 1

Plan: numbers and pictures (`stories/api-gateway.md`)**

1. Step 6, "give the Builder numbers that work". Sentence: "Part 1, 0 to 16 s: Sumathi comes three times (marks, fees, bus), about 5 s each". One trip with the plan's own speeds is 1.6 road + 0.4 window + 0.8 helper + 1 to 1.6 room + 0.8 helper + 1.6 road = 6.2 to 6.8 s. Three trips need about 19.5 s, so the third answer is not home at 16 s and "Trips: 3" is not true yet.

2. Step 8, "the picture must match its words all the time". Sentences: "Soon nothing waits." / "Konja nerathula edhuvum wait pannala." (Computer). I simulated the plan's numbers. After the sums move back, the waiting moves to the tray of Fees (1.5 s for each sum). From about 22 s to the end at 32 s, 1 to 3 fee requests wait there nearly all the time. Only the line at the gateway is gone.

3. Steps 3 and 4, "two steps that contradict each other". Step 4 says "Until now, every room had to look at the card itself" / "Until now, every service had to check the token itself". But the plan for step 3 says "Show **no** check in this step", so the rooms answer there without looking. The learner sees the check disappear before Geetha takes it over.

4. Step 9 Computer, "a thing that the story never explains". The words say "your name, your last orders and today's offers". The plan keeps "same picture and colour for a kind in both views, on the room and on each slip" and changes only the labels for step 9. So a star stands at Name, a coin at Orders and a bus at Offers.

5. Step 9, same rule. Plan: "**three** teachers in each room". Every step before had one teacher, and no word in Shop or Computer says why there are three now.

6. Type `route` bad, plan contradicts itself and the words. Words: "the new teacher sits there alone". Row: "Food is open, the teacher sits there". But the phone layout says that with a fourth room the rooms are "88 units each, only sign and name", so there is no teacher to see.

7. Type `check` bad, "a thing that the story never explains". Plan: "two child signs, say a kite for Nila and a ball for Varun". No sentence in Shop or Computer mentions a kite or a ball. The learner cannot see that the slip is about Nila and comes from the father of Varun, and that is the one idea of this day.

8. Type `check`, 320 px. The four rooms (4 x 88 = 352 of 380) fit. The rest has no size or place:
   - Good day: Geetha, the glass, a list of four lines and "Dots for each card" must share the window row. The number of cards is not given. About 12 slips from parents come in a 20 s round, so with the limit of 3 there must be at least 4 cards, or a parent is refused, which the words do not say.
   - Bad day: each slip must carry the kind sign, the name (from step 4 on), "from", "about" and a red mark. No slip size is given.

9. Type `own`, 320 px. Each window gets about 190 units for its line, Geetha or Salma, a scooter or a bench, and in window 2 a "sheet with six lines" whose three marks fields must be seen empty with a red edge. No size is given for the sheet or the note, and the only phone line layout is "two rows of seven" for one window. The bad day depends on reading this sheet.

10. Type `own` good, "a thing that the story never explains". Plan: "Lunch comes from a small Food room". The words say only "like to read everything" / "shows everything". Neither lunch nor Food is named in this type.

11. Type `team` bad, 320 px and "people drawn on top of each other". Plan: "first window, sent away, walks to the Bus window". No phone layout is given for two lines side by side at the bottom, nor a free way for the stranger past them.

12. Type `translate`, numbers. "A parent every 2 s" and "The window needs 1 s for each way". One slip takes 1 s in and 1 s out, so the window is busy 2.0 of every 2.0 s. With the 0.4 s that Geetha needs for a slip and the check, which is "always at the window" from step 4 on, it is over the limit. Then a line grows that no word mentions.

13. Try it yourself, table. "10 is too many when the parents come often" is not true with these numbers. At limit 10 the father gets 10 slips and the others about 5 into Marks in a 20 s round. That is 15 s of work for a room that needs 1 s each. The tray goes up to about 5 and is empty again in every round, so it never keeps growing.

**Words: contradictions and facts**

14. Type `join` bad against step 7, "what was introduced in one step stays, or the words say why not". Step 7: "So she waits only a short time" and then gives the sheet without Fees. `join` bad: "So the sheet lies on the table, and each parent waits for the slowest room" / "So the answer is not sent yet, and each phone waits for the slowest service". The words never say why the timeout does not help here. The reason ("its time is 10 s") is only in the plan.

15. Quiz 1, "do not say that a tool protects more than it does". Sentence: "At the gate nobody can forget it." / "Gate laye check panna, yaarum marakka mudiyadhu." This contradicts `team` bad ("The Bus gateway was forgotten"). It is also not true for real gateways: in Amazon API Gateway the JWT authorizer is set for each route, so a new route can be left without it (https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-jwt-authorizer.html). For the same reason `check` good, "The team adds one route, and the same checks work for it at once", needs the condition that the rule is set for the whole gateway.

16. Type `route`, "In real life" in Shop, "does the comparison stay true?". Sentence: "The first desk in a bank. It looks at your form and tells you which counter does it." This desk sends the person away to the counter. A gateway does the opposite: it carries the request there itself, and the person never learns the counter ("No parent has to know where a room is").

**Tanglish**

17. Step 7 Shop: "Inaiku Fees room kadhavu mooditte iruku". This means that the door is closing again and again. The English says "stays shut", which is "moodiye iruku", as in `src/topics/index/types.js`.

18. Step 8 Shop, respectful form for people: "Geetha fees kanakkaiyum thaane poda aarambikuranga". "thaane" is the form for machines and things. For Geetha it is "avangale", as `own` and `team` already do ("avangale paathupanga").

19. Step 5 Computer: "So gateway enna aarambikudhu". "enna" is read as "what", as everywhere else in this text ("enna venum nu"), so the sentence sounds like "so what does the gateway start". It must clearly say "starts to count", for example "ennika aarambikudhu".

20. Step 5 Shop, does not say the same as the English: "Marks room tray nerambi vazhiyudhu" means that the tray overflows. The English says only "fills up", and in the plan nothing ever falls out of the tray.

21. Type `check`, "Choose it when" in Shop: "adhe kanakku" for "the same counting". In step 8 "kanakku" is the word for the fee sums that must **not** be at the window, so this tells the learner the opposite of step 8.

**Not opened:** the websites of Kong, KrakenD, Envoy Gateway and Apigee are blocked here too. The official READMEs of the first three confirm the sentences about them. The Writer's Microsoft page names Apigee as a tool; I did not open that page. The two Microsoft pages (gateway, offloading), the NGINX `auth_request` page and the AWS JWT page that I opened agree with the plan, except for problem 15.

## Problems of the Story checker, round 2

All 21 old problems are fixed, in both languages and both views. Three new ones come from the changes:

1. Step 9 Computer, English and Tanglish. Rule: "Can a ten-year-old tell the story again after reading it once?" Sentence: "On the last day everybody opens the school app." / "Kadaisi naal la ellarum school app-a open pannuranga." The words never say the last day of what. Only the School view says "of the school year" ("School varushathoda kadaisi naal"). A learner in Computer view does not see that text, and nothing before it in Computer view speaks about a last day.

2. Plan, type `check` bad, against step 4. Rule: "two steps that contradict each other". Plan: "A card has the name of the child", with the slips "Marks: Divya / Card: Divya" and "Marks: Nila / Card: Varun".
   - Step 4 says that Geetha "writes the name of the parent on the slip" / "slip la parent oda pera ezhudhuranga".
   - The step 4 plan uses Divya as the name of a **parent** (Ravi, Latha, Mohan, Divya). In `check` bad the same name is a child.
   - So the window writes two different things on the slip in the two pictures, and no word says why. This is the one idea of that day, so the learner must be able to read it correctly.

3. Plan, step 8. Rule: "give the Builder numbers that work". Sentence: "In part 2 the book is never at the window". This does not fit the other numbers in the same row.
   - I simulated the row, starting with one fees and one bus slip in the line. "The line is gone at about 23 s" is true only if Geetha finishes the fees slip that she has at 16 s with the book. Then the book stays at the window until about 18.7 s, and the line still grows to 8.
   - If the book really leaves at 16 s, the line is gone at about 19 s.
   - The row must say which one it is, because the proof "never at the window" fails in the first case.
   - The rest of step 8 is right: the line grows in part 1, and after 24 s nothing waits at the window or in a tray.
