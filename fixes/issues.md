# SDA issues to fix

**5 behaviour and layout bugs · 1 gap in the screen test · 62 lesson corrections**

Start with **B1–B4** for the counters, taps and phone layout. For teaching errors, see **L59** for the reversed queue rule and **L50** for the missing calculation.

Covers the 27 published lessons in [version f9fabbd](https://github.com/kathir8/system-design-visualizer/tree/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99). Each lesson entry links to the relevant lines. Suggested sentences replace only the affected part. Numbers in brackets count the corrections per lesson.

| Lessons 1–9 | Lessons 10–18 | Lessons 19–27 |
|---|---|---|
| [What is a website](#01-what-is-a-website) (6) | [Load balancer](#10-load-balancer) (2) | [Replication](#19-replication) (2) |
| [Client and server](#02-client-and-server) (2) | [Stateless servers and sessions](#11-stateless-servers-and-sessions) (3) | [Sharding](#20-sharding) (3) |
| [IP address and DNS](#03-ip-address-and-dns) (3) | [Cache](#12-cache) (3) | [Consistent hashing](#21-consistent-hashing) (1) |
| [Request and response (HTTP)](#04-request-and-response-http) (2) | [CDN](#13-cdn) (2) | [File and object storage](#22-file-and-object-storage) (2) |
| [What is an API](#05-what-is-an-api) (2) | [Proxy and reverse proxy](#14-proxy-and-reverse-proxy) (2) | [REST, GraphQL and gRPC](#23-rest-graphql-and-grpc) (2) |
| [What is a database](#06-what-is-a-database) (2) | [Auto scaling](#15-auto-scaling) (2) | [Polling and WebSockets](#24-polling-and-websockets) (2) |
| [Frontend and backend](#07-frontend-and-backend) (2) | [SQL and NoSQL](#16-sql-and-nosql) (3) | [Webhooks](#25-webhooks) (2) |
| [Latency and throughput](#08-latency-and-throughput) (1) | [Index](#17-index) (2) | [Message queue](#26-message-queue) (2) |
| [Bigger machine or more machines](#09-bigger-machine-or-more-machines) (2) | [Transactions (ACID)](#18-transactions-acid) (3) | [Publish and subscribe](#27-publish-and-subscribe) (2) |

## Behaviour, layout and tests

### B1 · One visit can count as three failures (done)

**What is a website → Try it yourself → Computer**

Use one phone with all four parts on. Switch off **Server is on** just after the price appears, while the other three files are still on the way. For a repeatable test, stop the server the instant the first HTML arrives.

**What happens**  In the simulation, the phone still showed ₹20. After one visit, **Opened** was 0 and **Got nothing** was 3. The counter goes up for each refused file. A visit with some content is also being called empty.

**Fix**  Count the result once when all parts of that visit have finished. Distinguish a partly loaded page from a phone that received nothing. If missing files need a count, give them a separate label.

**Check**  One interrupted visit gives one partial result. A fresh visit with the server off gives one empty result. Turn the server back on and check that a complete visit adds one to **Opened**.

[sim.js L107](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/website/sim.js#L107-L141) · [Website.jsx L14](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/website/Website.jsx#L14-L19) · [content.js L120](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/website/content.js#L120-L130)

### B2 · The disabled Buy button reloads the phone (done)

**What is a website → Try it yourself → Computer**

Set **Phones** to 1. Switch off **JavaScript** under **Parts of the page**. Refresh and wait until the phone is idle. Tap the yellow **Buy ?** area.

**What happens**  The explanation says tapping the button does nothing. In the browser, the phone immediately changed from “Refresh Phone 1” to “Refresh Phone 1, Opening again”. The same reload happened with JavaScript on. In the lesson’s code sample, an enabled tap changes Buy to “Thank you!”.

**Fix**  Give refresh its own clear target. Keep a tap on the disabled Buy area from starting a visit. With JavaScript on, use the sample’s “Thank you!” response.

**Check**  With JavaScript off, a Buy tap starts zero visits. Refresh still starts exactly one visit by touch or keyboard. Re-enable JavaScript and check that Buy changes the text without refreshing.

[content.js L160](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/website/content.js#L160-L162) · [Stage.jsx L152](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/website/Stage.jsx#L152-L153) · [Stage.jsx L185](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/website/Stage.jsx#L185-L196) · [Stage.jsx L270](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/website/Stage.jsx#L270) · [index.html L16](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/website/samples/index.html#L16-L23)

### B3 · Restart covers information on small phones (done)

**Story player → Computer view**

At 360 × 740, open **Proxy and reverse proxy**, step 4. Select **In the computer** below the picture. Repeat at 320 × 640 on step 3, then look at **What is an API**, step 7 at 360 × 740.

**What happens**  In Proxy, **Restart** sits on top of the address list in step 4 and the rule box in step 3. In the API scene it lands inside the Bus API drawing. The phone layout puts both playback controls over the drawing.

**Fix**  Reserve space for the controls outside the picture or give them an empty strip inside it. Fix the shared player so every lesson gets the same protection.

**Check**  After the fonts load, inspect the full page at both widths. Pause, resume and restart. Neither control may cover a label, a diagram or a tap target in either view.

[styles.css L226](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/styles.css#L226-L236) · [StepPlayer.jsx L53](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/StepPlayer.jsx#L53-L66) · [screens.js L67](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/scripts/screens.js#L67-L92)

### B4 · The Payments label runs into its arrow (done)

**Proxy and reverse proxy → Step 4 → Computer**

Look at the second row of **Apps know** on a phone. The picture check `npm run check -- proxy --draw` flagged the same pair at 6.4, 13.3 and 27.7 seconds.

**What happens**  Even with the controls out of the way, “Payments” and “→ 2” have too little space. Their text boxes overlapped by about 3.6 pixels at 320 pixels wide and 0.9 at 360 in Chromium 158. Font and browser differences can change the result.

**Fix**  Give the name and the arrow separate columns with a visible gap. Widen the phone list or move it to a wider part of the drawing. Keep all three mappings readable.

**Check**  At both widths, inspect the complete list before and after the address change. Each name, arrow and number must have room. Repeat the picture check with the fonts loaded.

[places.js L74](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/proxy/places.js#L74) · [Stage.jsx L285](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/proxy/Stage.jsx#L285-L300)

### B5 · A new code tab reports a copy failure (done)

**What is a website → See it in code → Frontend**

Select **JavaScript**, press **Copy** and switch to **Angular** while the first tab still says **Copied**.

**What happens**  Angular says **Not copied** even though nobody tried to copy that sample. The browser test used a simulated successful clipboard write. The feedback belongs to the previous tab.

**Fix**  Keep copy feedback with the exact sample and attempt. Clear it on a tab change. Show **Not copied** only when that sample’s own write fails. Ignore older results and timers.

**Check**  Switch tabs after success, during a slow copy and after failure. A fresh tab starts at **Copy**. Two quick attempts must leave the latest result visible for its full time.

[CodeSamples.jsx L14](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/CodeSamples.jsx#L14-L28) · [CodeSamples.jsx L51](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/CodeSamples.jsx#L51-L58)

### B6 · The screen check misses hidden story headings (done)

**Shared screen test → Story steps**

In a temporary browser session, hide only the headings inside `.story .say b`. Run the website lesson’s screen check with those headings hidden.

**What happens**  Both **In the shop** and **In the computer** were invisible. The checker reported zero errors across 528 screen checks. It collects headings after leaving the story and skips the two view headings. This was a controlled test of the checker.

**Fix**  Check both cards on each story step while it is visible. Require a visible, nonempty heading and explanation for each. Allow the first place name to vary by topic. Check the Try it screen separately.

**Check**  Hide one heading, then the other. Each test must fail and name the step and view. Restore both and verify that the normal story passes, including a lesson using a different place name.

[screens.js L84](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/scripts/screens.js#L84-L93) · [screens.js L111](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/scripts/screens.js#L111-L127) · [StepPlayer.jsx L68](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/StepPlayer.jsx#L68-L80)

## 01 What is a website

- [x] **L01 · Include websites with just one page**  
  Step 3 · Computer + Recap · English and Tanglish  
  Step 3 allows one page. The recap only mentions a set of pages and makes constant uptime sound essential. The server-off experiment still refers to the same site.  
  **English** · A website can have one page or many. Your browser asks a server for a page. If the server is down, you may have to try again later.  
  **Tanglish** · Oru website-la ore oru page irukkalaam, illa neraya pages irukkalaam. Browser server-kitta page-a kekkum. Server down-na konjam neram kazhichu thirumba try pannalaam.  
  [content.js L40–41](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/website/content.js#L40-L41) · [content.js L170–171](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/website/content.js#L170-L171)

- [x] **L02 · Explain what happens when you type a name**  
  Step 4 · Computer · English and Tanglish  
  “The name you type is the website address” suggests typing any shop name takes you straight to its page.  
  **English** · Type the website address in your browser. If you only type the shop’s name, you may see search results first.  
  **Tanglish** · Chrome-la website address-a type pannu. Kadai peru mattum type panninaa search results varalaam. Website-a open pannumbodhu browser server-kitta page-a kekkum.  
  [content.js L52–53](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/website/content.js#L52-L53)

- [x] **L03 · Explain why the button survives when styling is missing**  
  Step 5 · Computer + Quiz 3 · English and Tanglish  
  “HTML is the words” leaves out the heading and button. Quiz 3 repeats the shortcut instead of explaining why the words are still visible.  
  **English** · HTML gives this page its heading, price and button. CSS adds the colours and layout. JavaScript handles Buy here.  
  **Quiz 3** · The HTML arrived but the CSS did not, so the words are still there without their colours.  
  **Tanglish** · Indha page-la heading, rate, button ellaam HTML-la irukku. Colour-um layout-um CSS-la set panrom. Buy-a tap panninaa enna nadakkanumnu JavaScript-la ezhudhurom.  
  **Quiz 3** · Text theriyudhu, aana colour illa. HTML vandhuduchu, CSS dhaan load aagala.  
  [content.js L64–65](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/website/content.js#L64-L65) · [content.js L229](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/website/content.js#L229)

- [x] **L04 · Explain the role of h1**  
  See it in code · JavaScript · One paper for everyone · Note 2 · English and Tanglish  
  “The biggest heading” describes how the example looks. A change in text size would make the definition fail.  
  **English** · `<h1>` marks the main heading here. CSS controls how big it looks.  
  **Tanglish** · HTML-la page-oda main heading-a `<h1>` tag-kulla ezhudhurom. Adhu evlo perusaa theriyanumnu CSS-la set pannalaam.  
  [notes.js L21](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/website/notes.js#L21)

- [x] **L05 · Make the refresh instruction work when the server is off**  
  Try it · Computer · English and Tanglish  
  “Page marubadiyum open aagum” promises success immediately after asking the learner to turn the server off. A busy phone also ignores another tap.  
  **English** · Change the price, remove a part or turn off the server. When the phone is free, try a refresh. What comes back?  
  **Tanglish** · Price-a maathu, illa Photo-va off pannu. Server-a off panniyum paaru. Phone-la loading mudinjadhum refresh pannu. Ippo enna varudhu?  
  [content.js L114–115](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/website/content.js#L114-L115) · [sim.js L69](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/website/sim.js#L69-L75) · [content.js L127](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/website/content.js#L127-L137)

- [x] **L06 · Separate an update from a failed page load**  
  Types · Single-page app · Real example · Computer · English and Tanglish  
  “Open aagadhu” can sound like the page failed. In the example, the reader successfully opens another email.  
  **English** · Choose a different email. The message changes while the rest of the page stays in place.  
  **Tanglish** · Inbox-la vera mail select pannumbodhu content mattum maarudhu paaru. Full page reload aagaadhu. Online maps-layum chat apps-layum idhe maadhiri paakkalaam.  
  [types.js L136](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/website/types.js#L136)

## 02 Client and server

- [ ] **L07 · Give the two roles to the right participants**  
  Step 2 · Computer · Tanglish only  
  “Kekkuradhuku peru client” names the act of asking. The learner needs to identify the phone and the computer in the picture.  
  **Tanglish** · Inga score kekkura phone dhaan client. Score anuppura computer dhaan server. Ella phone-layum ore score theriyudhu.  
  [content.js L26–27](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/client-server/content.js#L26-L27)

- [ ] **L08 · Identify the one rejected request**  
  Step 5 · Computer · English and Tanglish  
  “Checks every request and says no” makes it sound as if legitimate score requests also fail.  
  **English** · The server checks every request. It rejects Phone 2’s false score of 500 and still sends the real score to the other phones.  
  **Tanglish** · Server ovvoru request-aiyum check pannum. Phone 2 anuppuna 500 thappu. Adhaan andha request-a mattum reject pannudhu. Matha phones-ku correct score varudhu.  
  [content.js L62–63](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/client-server/content.js#L62-L63)

## 03 IP address and DNS

- [ ] **L09 · Ask for the shop by name**  
  Step 8 · Shop · Tanglish only  
  “Avanga per-a” can mean the visitors give their own names. That would send the desk looking for the wrong thing.  
  **Tanglish** · Cake vaanganumna cake kadai peru sollu. Enquiry desk-la andha kadaiyoda door number solraanga. Adha vechu correct-aana kadaikku poidalaam.  
  [content.js L98–99](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/ip-dns/content.js#L98-L99)

- [ ] **L10 · Show how to use the saved address**  
  Try it · Computer · Tanglish only  
  “Adha phone-a use panna sollu” reverses who uses what and leaves the control unnamed.  
  **Tanglish** · Website-a innoru server-ku maathu. DNS-a off pannu. Ippo “A saved number” select pannu. Phones 203.0.113.24-a use pannum. Website-a thirumba maathinaa enna aagudhunu paaru.  
  [content.js L116–117](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/ip-dns/content.js#L116-L117)

- [ ] **L11 · Say which address the devices share**  
  Types · IPv4 · Cost · Computer · English and Tanglish  
  “Share one” leaves out the difference between the addresses inside a home and the address seen outside.  
  **English** · In this example, the phone and laptop have separate private IP addresses. The router uses one public IPv4 address for both when they reach the internet.  
  **Tanglish** · Veetla phone-kum laptop-kum thani thaniyaa private IP irukku. Internet-kku pogumbodhu router rendukkum ore public IP-a use pannudhu. Idhu NAT-oda oru example.  
  [types.js L225](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/ip-dns/types.js#L225)

## 04 Request and response (HTTP)

- [ ] **L12 · Show what actually comes back with 204**  
  Live cancel · Computer · English and Tanglish  
  “Nothing to send back” can be mistaken for a lost reply, even though the phone received a status.  
  **English** · The server replies with 204 No Content. The order is gone and the reply has no body. Try the same request again.  
  **Tanglish** · 204 No Content. Order delete aayiduchu. Response vandhirukku, aana body illa. Adhe request-a thirumba anuppinaa enna varudhunu paaru.  
  [content.js L166](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/http/content.js#L166)

- [ ] **L13 · Explain what stays the same after a repeat**  
  Types · PUT and DELETE · What you gain · Computer · English and Tanglish  
  “The result is the same” can be read as a promise of the same reply. “Pazhasu ellam poidum” also suggests that DELETE removes every old order.  
  **English** · Repeating this PUT leaves the same order details. DELETE targets one order. Repeating DELETE can return 404 because that order is already gone. Other orders stay unchanged.  
  **Tanglish** · Adhe PUT-a thirumba anuppinaalum order details adhe maadhiri irukkum. DELETE panninaa nee select panna order mattum pogum. Thirumba anuppinaa 404 varalaam. Vera order edhuvum delete aagaadhu.  
  [types.js L128](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/http/types.js#L128) · [types.js L210](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/http/types.js#L210)

## 05 What is an API

- [ ] **L14 · Point to an actual endpoint**  
  Step 3 · Computer · English and Tanglish  
  “Each line of an API” makes the definition depend on how the text is formatted. The picture already gives a concrete example.  
  **English** · To track a parcel, the app asks `GET /parcels/{no}`. It sends the parcel number and receives the location. This is one endpoint in the parcel API. API stands for Application Programming Interface.  
  **Tanglish** · Parcel enga irukkunu theriyanumaa? Inga app `GET /parcels/{no}` endpoint-ku parcel number-a anuppum. Parcel irukkura idam thirumba varum. API-oda full form Application Programming Interface.  
  [content.js L42–43](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/api/content.js#L42-L43) · [Stage.jsx L28](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/api/Stage.jsx#L28)

- [ ] **L15 · Show why the requests fail**  
  Try it · PIN code required · Computer · English and Tanglish  
  “No app knows that” hides what is missing from the request and what a learner must change.  
  **English** · The API now requires a PIN code. These apps still send requests without it, so each one gets a 400 response.  
  **Tanglish** · Ippo PIN code compulsory. Endha app-um request-la PIN code anuppala. Adhaan ellaa apps-kum 400 varudhu.  
  [content.js L139](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/api/content.js#L139)

## 06 What is a database

- [ ] **L16 · Identify the value that increases**  
  Step 6 · Computer · English and Tanglish  
  “One more in the same row” leaves the learner guessing whether the programs add records or change a field.  
  **English** · Both requests add one to Pieces in the same row. Here the second waits, reads the updated count and adds one more. The total rises by two.  
  **Tanglish** · Ore row-la Pieces count-a rendu programs-um ovvonnu adhigamaakkudhu. First update mudinjadhum second program pudhu count-a padichu innum onnu serkkudhu. Motham rendu adhigamaagudhu.  
  [content.js L78–79](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/database/content.js#L78-L79)

- [ ] **L17 · Limit the promise about invalid data**  
  Recap · What you gain · English and Tanglish  
  “Wrong data is refused” gives the database credit for rules nobody has defined.  
  **English** · The database checks the rules we set. In this example, Size must be a number, so it rejects “Big”.  
  **Tanglish** · Size-ku number venumnu rule vechirukkom. Adhanaala “Big” anuppinaa database reject pannudhu. Namma set panna rules-a dhaan adhu check pannum.  
  [content.js L190–191](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/database/content.js#L190-L191)

## 07 Frontend and backend

- [ ] **L18 · Describe both attempts in the order example**  
  Try it · Two requests · Computer · English and Tanglish  
  “Nothing goes wrong” contradicts the missing size and hides why Phone 2 makes two requests.  
  **English** · Phone 2 leaves out the size. The backend rejects the first request. Phone 2 adds the size and tries again. Two requests, one order.  
  **Tanglish** · Phone 2 size anuppalainu backend-la dhaan theriyudhu. Size serthu thirumba anuppinaa order aagudhu. Oru order-ku rendu requests!  
  [content.js L142](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/frontend-backend/content.js#L142)

- [ ] **L19 · Avoid suggesting a one-month delay**  
  See it in code · NGINX · Rented · Note 2 · English and Tanglish  
  “Oru maatham” sounds like one month. This setting asks for a check the next time the page opens.  
  **English** · With `no-cache`, the browser checks whether `index.html` has changed before reusing it. If it changed, the browser gets the new page.  
  **Tanglish** · Inga `no-cache` kuduthirukkom. Adutha thadava page-a open pannumbodhu `index.html` maariyirukkaanu browser check pannum. Maariyirundhaa pudhu page theriyum.  
  [notes.js L134](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/frontend-backend/notes.js#L134)

## 08 Latency and throughput

- [ ] **L20 · Separate the displayed maximum from p95**  
  Step 6 · Computer · English and Tanglish  
  The explanation moves from Phone 3 to p95 without naming the on-screen value. The display says **Slowest**.  
  **English** · Slowest shows the longest wait in the group. Teams also look at p95. Think of a time that at least 95 out of 100 requests finish within. The slowest request may take longer.  
  **Tanglish** · Slowest-la irukkuradhu indha group-la romba neram edutha request-oda time. Teams p95-um paappaanga. 100 requests-la 95 mudiyura time-nu vechukko. Slowest request adhukkum mela time edukkalaam.  
  [content.js L78–79](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/latency/content.js#L78-L79)

## 09 Bigger machine or more machines

- [ ] **L21 · Follow the error all the way back to the app**  
  See it in code · Node.js · Note 3 · English and Tanglish  
  The note ends at 412. The sample changes the status before sending it to the caller.  
  **English** · The shared store returns 412 to the second server. That server sends 409 to the app, so the app sees a conflict.  
  **Tanglish** · Adhe user-oda coupon-ku rendu servers ore time-la request anuppalaam. Shared store first request-ku mattum “used” nu save pannum. Adutha request-ku store 412 anuppum. Inga namma server adha 409-aa maathi app-ku anuppudhu.  
  [notes.js L47](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/scaling/notes.js#L47) · [backend.mjs L20](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/scaling/samples/backend.mjs#L20-L21)

- [ ] **L22 · Make the server count clear**  
  See it in code · Terraform out · Note 1 · Tanglish only  
  “Server oda number” can mean a machine ID. A learner could also add six more servers by mistake.  
  **Tanglish** · Ippo 4 servers irukku. Count-a 6-nu maathinaa motham 6 venumnu artham. Adhanaala innum 2 servers dhaan add aagum.  
  [notes.js L128](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/scaling/notes.js#L128)

## 10 Load balancer

- [ ] **L23 · Distinguish a partial outage from a total outage**  
  Try it · Some servers stopped · Computer · Tanglish only  
  “Ella server-um odala” can sound as if every server is down. The picture still shows requests being handled.  
  **Tanglish** · Sila servers down. Aana ippo varra requests-a meedhi irukkura servers handle pannudhu.  
  [content.js L161](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/load-balancer/content.js#L161)

- [ ] **L24 · Qualify the promise about the same server**  
  See it in code · NGINX · Same person, same counter · Note 1 · English and Tanglish  
  “Always picks the same server” conflicts with the next note, which moves users when their server stops.  
  **English** · In this setup, requests from the same IP normally go to the same server. If it stops, another server takes over.  
  **Tanglish** · Inga adhe IP-la irundhu varra requests usually adhe server-kku pogum. Andha server ninnuduchunaa vera server-kku pogum.  
  [notes.js L98](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/load-balancer/notes.js#L98) · [notes.js L99](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/load-balancer/notes.js#L99)

## 11 Stateless servers and sessions

- [ ] **L25 · Name the data that survives a server restart**  
  Step 6 · Computer · Tanglish only  
  “Andha server la edhuvume illa” says the server contains nothing. The key fact is where the cart is stored.  
  **Tanglish** · Cart details shared store-la irukku. Server 2 ninnuduchunaalum vera server adhe store-la irundhu cart-a eduthukkum. Adhaan cart miss aagala.  
  [content.js L74–75](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/sessions/content.js#L74-L75)

- [ ] **L26 · Distinguish a split cart from a deleted cart**  
  Try it · Split cart · Computer · English and Tanglish  
  “Carts get lost” suggests deletion. Each server in the scene still has some items.  
  **English** · Each server has only part of your cart. That is why the whole cart never appears together. Choose “Shared session store”.  
  **Tanglish** · Ovvoru server-layum cart-oda oru part dhaan irukku. Adhaan full cart-a paakka mudiyala. “Shared session store” select panni paaru.  
  [content.js L144](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/sessions/content.js#L144)

- [ ] **L27 · Keep the one-hour limit in the explanation**  
  See it in code · Kubernetes · Always the same counter · Note 2 · English and Tanglish  
  “Always” contradicts the next note and the sample’s `timeoutSeconds` value of 3600.  
  **English** · This setting tries to send the same IP to the same app copy. After an hour without a request, another copy may be chosen.  
  **Tanglish** · Adhe IP-la irundhu varra requests-a mudinja varaikkum adhe app copy-ku anuppum. Oru mani neram request varalainaa vera copy-ku pogalaam.  
  [notes.js L157](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/sessions/notes.js#L157) · [notes.js L158](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/sessions/notes.js#L158)

## 12 Cache

- [ ] **L28 · Separate expiry from the next read**  
  Step 6 · Computer · English and Tanglish  
  The sentence makes it sound as if the clock itself fetches the replacement. In the simulation the clock only removes the expired copy.  
  **English** · When the time limit ends, the cached copy expires. The next request for that item makes the server ask the database again.  
  **Tanglish** · TTL mudinjadhum inga cache-la irukkura copy-a remove pannidum. Adhe data-ku adutha request varumbodhu dhaan server database-kitta thirumba kekkum.  
  [content.js L65–66](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/cache/content.js#L65-L66) · [sim.js L146](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/cache/sim.js#L146-L148)

- [ ] **L29 · Explain which item leaves a full LRU cache**  
  Quiz 4 · English and Tanglish  
  “Wanted again and again” suggests counting uses. The correct option depends on when each copy was last used.  
  **English** · The copy that has gone longest without being used leaves first. Even a once-popular copy can go if nobody used it recently.  
  **Tanglish** · Kadaisiyaa use panni romba neram aana copy-a dhaan eduppaanga. Munnadi neraya thadava use pannirundhaalum, recent-aa use pannalainaa adhu pogalaam.  
  [content.js L208](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/cache/content.js#L208)

- [ ] **L30 · Identify what the first request shares**  
  See it in code · Node.js · Read-through · Note 1 · English and Tanglish  
  “The cache keeps the answer before it has come” describes a result that does not exist yet.  
  **English** · The cache tracks the read while it is running. Ten simultaneous requests for the same item can wait for one database read.  
  **Tanglish** · First request-ku database read aarambichadhum cache adha track pannum. Adhe data-ku innum 9 requests vandhaa, andha ore read mudiyura varaikkum wait pannum.  
  [notes.js L14](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/cache/notes.js#L14)

## 13 CDN

- [ ] **L31 · Explain how many copies can stay in the shop**  
  Step 4 · Shop and Computer · Tanglish only  
  “Kadaisiya ketta page thaan” sounds like only the last page survives. The shop has space for three and the computer view also stores multiple files.  
  **Tanglish**  
  **Shop** · Kadaiyila moonu pages-ku dhaan idam. Kadaisiyaa ketta moonu different pages-a vechirukkaanga.  
  **Computer** · Edge server recent-aa ketta files-a vechirukkum. Ketta file irundhaa hit. Illainaa miss.  
  [content.js L42–43](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/cdn/content.js#L42-L43) · [content.js L45–46](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/cdn/content.js#L45-L46)

- [ ] **L32 · Treat three failed checks as a signal**  
  See it in code · Terraform · Health checks · Note 1 · Tanglish only  
  “Server ninnuduchu nu artham” states that the server stopped. The check only says the service did not respond as expected.  
  **Tanglish** · Inga 3 health checks thodarndhu fail aanaa andha endpoint-a unhealthy-nu mark pannum. Server yen respond pannalainu idha mattum vechu solla mudiyaadhu.  
  [notes.js L86](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/cdn/notes.js#L86)

## 14 Proxy and reverse proxy

- [x] **L33 · Bring the proxy back before asking for a tap**  
  Try it · Computer · English and Tanglish  
  A learner who tries every action in order can end up with both proxies switched off and no proxy in the picture to tap.  
  **English** · Turn off Forward proxy and watch Phone addresses seen. Turn off Reverse proxy and press “Two servers swap addresses”. Turn the proxies back on before tapping one in the picture to stop it.  
  **Tanglish** · “Forward proxy” off panni “Phone addresses seen” count-a paaru. “Reverse proxy” off panni “Two servers swap addresses” press pannu. Enna fail aagudhu? Rendu proxy-aiyum thirumba on pannu. Ippo padathula oru proxy-a tap panni niruththi paaru.  
  [content.js L130–131](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/proxy/content.js#L130-L131) · [Proxy.jsx L55](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/proxy/Proxy.jsx#L55-L65)

- [x] **L34 · Separate restarting from bypassing**  
  Try it · Stopped forward proxy · Computer · English and Tanglish  
  “Tap it again, or turn it off” sends the learner to two different controls without saying which one restores the proxy.  
  **English** · Tap the stopped proxy in the picture to restart it. To send requests directly instead, switch off Forward proxy.  
  **Tanglish** · Website work aagudhu. Aana forward proxy ninnadhaala phone requests ellaam fail aagudhu. Proxy-a thirumba start panna padathula adhaiye tap pannu. Direct-aa anuppa Forward proxy switch-a off pannu.  
  [content.js L177](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/proxy/content.js#L177)

## 15 Auto scaling

- [ ] **L35 · Show how a server shuts down safely**  
  Step 5 · Computer · English and Tanglish  
  The description of draining puts finishing first and leaves the point when new work stops unclear.  
  **English** · Stop sending new requests to this server. Let it finish the work it already has. Then stop it. This is draining.  
  **Tanglish** · Mudhalla andha server-kku pudhu requests anuppuradha niruththurom. Adhu erkanave edutha velaiya mudichuttu dhaan stop aagum. Idhukku peru draining.  
  [content.js L62–63](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/auto-scaling/content.js#L62-L63)

- [ ] **L36 · Keep one server running during the gap**  
  Step 6 · Computer · Tanglish only  
  “Server ellam nikkudhu” says all servers stop. The first wave drops from three to one.  
  **Tanglish** · Gap-la moonu servers-la rendu stop aagudhu. Onnu innum odudhu. Adutha rush-ku andha rendu servers-aiyum thirumba start pannanum. Cooldown vechaa, indha chinna gap-la moonum odittirukkum.  
  [content.js L74–75](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/auto-scaling/content.js#L74-L75)

## 16 SQL and NoSQL

- [ ] **L37 · Keep each trip together**  
  Step 7 · Computer · Tanglish only  
  “Adha neraya server-ku pirichu” can sound like one trip document is cut into pieces. The example distributes whole documents.  
  **Tanglish** · Oru trip-oda details ellaam ore document-la irukku. Sila trips-oda documents oru server-la irukkum. Meedhi trips-oda documents vera server-la irukkum. Ippadi pirichu vekkuradhukku peru sharding.  
  [content.js L127–128](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/sql-nosql/content.js#L127-L128)

- [ ] **L38 · Clarify that one database can be enough**  
  Recap · You may not need it when · Tanglish only  
  “Rendum thevai illa” can mean neither database is needed. The recap actually recommends starting with one.  
  **Tanglish** · Chinna app-na SQL-um NoSQL-um serthu use pannanumnu avasiyam illa. Ore oru SQL database-la aarambikkalaam.  
  [content.js L248–249](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/sql-nosql/content.js#L248-L249)

- [ ] **L39 · Call the document ID by its name**  
  See it in code · C# document · Note 3 · English and Tanglish  
  “Its own number” implies a numeric value. The example removes the `_id` field from the result sent to the app.  
  **English** · Each document has an identifier called `_id`. This app only needs the trip details, so the sample leaves that field out of the reply.  
  **Tanglish** · Ovvoru document-kum `_id` irukkum. Indha app-ku adhu thevai illa. Adhanaala reply anuppuradhukku munnadi `_id`-a result-la irundhu remove panrom.  
  [notes.js L87](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/sql-nosql/notes.js#L87)

## 17 Index

- [ ] **L40 · Keep both ends of the title range**  
  See it in code · JavaScript clustered · Note 3 · English and Tanglish  
  “Everything before K” also includes A to E. The sample starts at F.  
  **English** · Include titles starting with F, G, H, I or J. Stop before K. Titles starting with E or K stay out.  
  **Tanglish** · F-la aarambichu K-kku munnadiye niruthurom. Appo F, G, H, I, J-la start aagura titles dhaan kidaikkum.  
  [notes.js L15](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/index/notes.js#L15) · [frontend.clustered.js L17](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/index/samples/frontend.clustered.js#L17)

- [ ] **L41 · Separate a slow query from its possible cause**  
  See it in code · Docker Compose · Note 1 · English and Tanglish  
  The log records how long a query took. Its presence alone cannot tell the learner an index is missing.  
  **English** · This log lists queries that took more than half a second. Use it to choose a slow query to investigate, then check whether an index would help.  
  **Tanglish** · Arai second-ku mela time edukkura queries log-la save aagum. Endha query slow-nu paathuttu, adhukku index thevaiyaanu check pannalaam.  
  [notes.js L109](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/index/notes.js#L109)

## 18 Transactions (ACID)

- [ ] **L42 · Separate undoing a transfer from trying it again**  
  Step 3 · Computer · English and Tanglish  
  “This is a rollback” follows the retry, which gives the name to the wrong action.  
  **English** · If the transfer stops before commit, the unfinished changes are undone. That is the rollback. The app can then try a new transaction.  
  **Tanglish** · Commit aaguradhukku munnadi transfer ninnuduchunaa, paadhiyila nadandha changes-a undo pannidum. Adhu dhaan rollback. Adhukku apram app thirumba try pannalaam.  
  [content.js L59–60](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/transactions/content.js#L59-L60)

- [ ] **L43 · Tell the learner to restore the saved data**  
  Try it · Previous transfer still wrong · Both recovery messages · Tanglish only  
  “Backup podu” commonly means making a new backup. The control loads the earlier copy to undo the old mistake.  
  **Tanglish**  
  **Locks off** · Munnadi miss aana amount innum thirumba varala. “Lock rows” on pannittu “Load the backup” tap pannu.  
  **Locks on** · Ippo pudhu payments sariyaa nadakkudhu. Pazhaya thappa sari panna “Load the backup” tap pannu.  
  [content.js L196](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/transactions/content.js#L196) · [content.js L199](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/transactions/content.js#L199)

- [ ] **L44 · Allow for waiting when two payments need the same rows**  
  See it in code · PostgreSQL lock · Note 2 · English and Tanglish  
  “Do not block each other” contradicts the lock and timeout in this same sample. Consistent lock order avoids the two payments waiting on each other in a circle.  
  **English** · Both payments lock rows in name order. One can wait for the other to finish. This order avoids a deadlock between these two payments.  
  **Tanglish** · Inga rendu payments-kum name order-la dhaan rows-a lock panrom. Onnukkaaga innonnu wait pannalaam. Aana rendum onnukkonnu wait panra deadlock-a ippadi thavirkalaam.  
  [notes.js L28](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/transactions/notes.js#L28)

## 19 Replication

- [ ] **L45 · Keep a delayed replica as a possibility**  
  Step 6 · Computer · Tanglish only  
  “Innum vandhirukadhu” makes the delay sound certain. Replica 3 might already have the change.  
  **Tanglish** · Ippo dhaan oru change save pannirukkaanga. Andha update innum Replica 3-kku poi serama irukkalaam. Adhanaala indha oru read request-a mattum app primary-kku anuppudhu.  
  [content.js L73–74](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/replication/content.js#L73-L74)

- [ ] **L46 · Make the shop the one that says Done**  
  Types · Asynchronous example and Try it · Shop · Tanglish only  
  “Done nu ketta” can sound like the customer is asking a question. The experiment depends on closing the shop just after it confirms the change.  
  **Tanglish**  
  **Story** · Main kadaiyila customer-kitta “Done” nu solraanga. Aana helpers kelamburadhukku munnaadiye kadai moodiduchu.  
  **Try it** · Customer-kitta “Done” nu sonna udane main kadaiya moodu. Adutha kadai book-la andha change irukkaanu paaru.  
  [types.js L30–31](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/replication/types.js#L30-L31) · [content.js L119–120](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/replication/content.js#L119-L120)

## 20 Sharding

- [ ] **L47 · Separate the key from the placement rule**  
  Step 4 · Computer · English and Tanglish  
  The wording calls the placement decision the shard key. Learners need to identify which value is read and which rule uses it.  
  **English** · The order number is the shard key. The rule sends 1–20 to Database 1, 21–40 to Database 2 and 41–60 to Database 3.  
  **Tanglish** · Order number dhaan inga shard key. 1–20 Database 1-kku, 21–40 Database 2-kku, 41–60 Database 3-kku pogum. Idhu dhaan inga use panra rule.  
  [content.js L49–50](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/sharding/content.js#L49-L50) · [sim.js L54](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/sharding/sim.js#L54-L57)

- [ ] **L48 · Limit the even split to the example**  
  Step 6 · Computer · English and Tanglish  
  “The next number always gets another database” turns one pattern into a promise about every hash.  
  **English** · With this rule and these consecutive order numbers, the three databases take turns. Other inputs can produce a different split.  
  **Tanglish** · Indha example-la aduthadutha order numbers moonu databases-kum maari maari pogudhu. Vera numbers vandhaa velai ippadi samamaa piriyanumnu avasiyam illa.  
  [content.js L73–74](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/sharding/content.js#L73-L74)

- [ ] **L49 · Separate first try from Counter 1**  
  Step 9 · Shop · English and Tanglish  
  “First counter” sounds like all bags are at Counter 1 even though all four counters are serving people.  
  **English** · Everyone finds their bag on their first try because their token sends them to the right one.  
  **Tanglish** · Token number-a paathu avanga avanga correct counter-kku poraanga. Pona counter-laye bag kidaikkudhu. Vera counter-la poi theda vendiyadhilla.  
  [content.js L105–106](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/sharding/content.js#L105-L106)

## 21 Consistent hashing

- [ ] **L50 · Include the missing subtraction**  
  Try it · Server count hint · Computer · English and Tanglish  
  The hint divides the key directly. The simulation first subtracts one. With three running servers, keys 1 and 4 both go to the first server in the list.  
  **English** · Subtract 1 from the key number. Divide by the number of running servers. Remainder 0 picks the first running server, 1 picks the second, and so on.  
  **Tanglish** · Key number-la irundhu 1-a kazhichu, ippo ethana servers odudho andha number-la divide panrom. Meedhi 0-na list-la first server, 1-na second server.  
  [content.js L133](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/consistent-hashing/content.js#L133) · [sim.js L104](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/consistent-hashing/sim.js#L104-L111)

## 22 File and object storage

- [ ] **L51 · Correct the direction of data transfer**  
  Recap · What it costs · Tanglish only  
  “Phone-ku veliya pora data” sounds like data leaving the phone. The example is about downloading a photo.  
  **Tanglish** · Photo-va download pannumbodhu object storage-la irundhu phone-kku data varudhu. Appadi storage-la irundhu veliya pora data-kku charge irukkalaam.  
  [content.js L209–210](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/object-storage/content.js#L209-L210)

- [ ] **L52 · Say what the age rule measures**  
  Types · Archive rule · Failure example · Computer · English and Tanglish  
  The scene is about grandparents. “Vayasa mattum” leaves the learner guessing whether the rule uses a person’s age or the age of the stored photo.  
  **English** · The rule looks at how long each photo has been stored. It moved the two-year-old photos to the archive even though families want to open them today.  
  **Tanglish** · Photo upload panni evlo naal aachunu mattum dhaan rule paakkudhu. Rendu varushathukku munnadi upload panna photos archive-kku poiduchu. Innaikku families-ku venum, aana udane open panna mudiyala.  
  [types.js L261–262](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/object-storage/types.js#L261-L262)

## 23 REST, GraphQL and gRPC

- [ ] **L53 · Check the GraphQL result even after HTTP 200**  
  See it in code · JavaScript and Angular · GraphQL · Note 3 · English and Tanglish  
  “Ellam nallaruku” can be read as proof that the query succeeded. Both samples also check the error list.  
  **English** · HTTP 200 can arrive with GraphQL errors. Check `errors` in the response before treating the query as successful.  
  **Tanglish** · Status 200 vandhuduchaa? Response-kulla `errors` irukkaanu paaru. GraphQL-la query run aagumbodhu error vandhaalum HTTP status 200 varalaam.  
  [notes.js L14](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/api-styles/notes.js#L14)

- [ ] **L54 · Place the translator between the right two systems**  
  Types · gRPC · Failure example · Computer · Tanglish only  
  “Page-ku naduvula” can place the translator inside the page. The diagram puts it between the browser and the gRPC server.  
  **Tanglish** · Browser-la irundhu indha gRPC server-a direct-aa call panna mudiyala. Browser-ukkum gRPC server-ukkum naduvula oru translator venum.  
  [types.js L89](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/api-styles/types.js#L89)

## 24 Polling and WebSockets

- [ ] **L55 · Show which side missed the message**  
  Quiz 4 · Tanglish only  
  “Message poiduchu” can mean it went through. The point of quiz 4 is that it never reached the browser.  
  **Tanglish** · Connection cut aana nerathula server anuppuna message browser-ku vandhu serala. Browser thaanaa WebSocket-a thirumba open pannaadhu. App code-la dhaan reconnect pannanum.  
  [content.js L248](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/polling-websockets/content.js#L248)

- [ ] **L56 · Explain why buffering is switched off**  
  See it in code · NGINX · Server-sent events · Note 1 · English and Tanglish  
  “News-a niruthi vechidum” suggests updates stop entirely. The setting addresses delay.  
  **English** · Collecting several updates before sending them would delay the news. This sample sets `proxy_buffering off` to forward updates as they arrive.  
  **Tanglish** · NGINX usually response-a konjam serthu vechuttu anuppum. Appadi pannaa live update late-aa varum. Adhaan inga `proxy_buffering off` nu set panrom.  
  [notes.js L102](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/polling-websockets/notes.js#L102)

## 25 Webhooks

- [ ] **L57 · Explain the purpose of stopping the app**  
  Try it · Retries off · Computer · English and Tanglish  
  “Your app must never be down. Stop it” gives two conflicting instructions and leaves out the active setting.  
  **English** · Retries are off. Press Stop the app and watch what happens to messages sent while it is down.  
  **Tanglish** · Ippo retry off-la irukku. “Stop the app” tap pannu. App down-aa irukkumbodhu anuppura messages enna aagudhunu paaru.  
  [content.js L159](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/webhooks/content.js#L159)

- [ ] **L58 · Keep the retry deadline in the promise**  
  Step 5 · Computer · English and Tanglish  
  “All its news still comes” conflicts with the last sentence saying that retries eventually stop.  
  **English** · Here App 2 comes back while the sender is still retrying, so the updates arrive. If retries have already stopped, an update may never reach it.  
  **Tanglish** · Inga payment server innum retry pannumbodhe App 2 thirumba start aagudhu. Adhaan updates vandhu serudhu. Retry niruththina apram app start aanaa, sila updates miss aagalaam.  
  [content.js L62–63](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/webhooks/content.js#L62-L63)

## 26 Message queue

- [ ] **L59 · Correct the acknowledgement rule**  
  Quiz 3 + Step 7 · Computer · English and Tanglish  
  Quiz 3 says “With the ack, somebody else can do it.” In step 7, an acknowledgement removes the message. The step also promises success after a lock expires. Only another attempt becomes possible.  
  **English** · An acknowledgement means the work finished, so the queue removes the message. If no acknowledgement arrives, the lock expires and another worker can try.  
  **Tanglish** · Velai mudinjadhum worker ack anuppum. Ack vandhaa queue-la irundhu message-a remove pannidum. Ack varalainaa lock mudinja apram innoru worker adha eduthu try pannalaam.  
  [content.js L240](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/message-queue/content.js#L240) · [content.js L86–87](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/message-queue/content.js#L86-L87)

- [ ] **L60 · Avoid a false claim that a booking was lost**  
  See it in code · Angular · Note 3 · English and Tanglish  
  The Angular error handler changes the message on the page. It cannot tell whether a booking entered the queue before the reply was lost. Telling someone to submit again can create a duplicate. Update the example’s “Please try again” message as well as the note.  
  **English** · The page did not receive confirmation. The booking may already be in the queue. Check its status before submitting again.  
  **Tanglish** · Confirmation varala. Aana booking erkanave queue-la serndhirukkalaam. Thirumba submit panradhukku munnadi booking status-a check pannanum.  
  [notes.js L37](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/message-queue/notes.js#L37) · [frontend.angular.ts L17](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/message-queue/samples/frontend.angular.ts#L17-L19)

## 27 Publish and subscribe

- [ ] **L61 · Limit the catch-up promise to retained messages**  
  Types · Durable subscription · What you gain · Computer · English and Tanglish  
  “Still gets everything” contradicts the four-place queue in this type’s failure example. When it fills, old copies can be lost.  
  **English** · After a restart, the service can receive the messages the broker still holds. Anything already dropped is missing.  
  **Tanglish** · Service thirumba start aanadhum broker-kitta innum irukkura messages kidaikkum. Queue full aagi erkanave remove aana messages thirumba kidaikkaadhu.  
  [types.js L177](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/pub-sub/types.js#L177) · [types.js L170](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/pub-sub/types.js#L170-L173)

- [ ] **L62 · Give the exact recovery action for Stock**  
  Try it · Full queue · Computer · English and Tanglish  
  “Stock-a marubadi up pannu” does not tell the learner that the switch is worded in reverse. This try-it queue holds five.  
  **English** · The five places are full. Each new copy pushes out the oldest one. Switch off “Stock is down” to restart Stock.  
  **Tanglish** · Stock-oda queue-la 5 copies irukku. Pudhusu onnu vandhaa mudhalla vandha copy poidum. Stock thirumba start aaga “Stock is down” switch-a off pannu.  
  [content.js L155](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/pub-sub/content.js#L155) · [content.js L109](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/pub-sub/content.js#L109) · [sim.js L154](https://github.com/kathir8/system-design-visualizer/blob/f9fabbdccf5d4d0e2d76ba1479d4cb1993db1e99/src/topics/pub-sub/sim.js#L154-L156)
