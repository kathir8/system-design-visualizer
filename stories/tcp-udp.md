State: passed
Round: 3

# TCP and UDP

Folder: `src/topics/tcp-udp/`. Words: `content.js` and `types.js`. The Builder adds every `sim:`, `labels` and `moods`. The first view is called **Balcony**, and its heading is "On the balcony".

## The story

Dev hurt his leg and stays at home, and his friend Kayal lives on the other side of the street, so she sends him a story by paper planes, one page on each.
The wind takes a plane, another one is overtaken, and the story is in the wrong order with a page missing. So they make careful rules: numbers, answers, copies, and a hello first (TCP).
But when Kayal tells him where the big temple car is now, the careful rules make everything late, so for that she just throws (UDP).

Why it differs from the nearest topics: "Request and response" is about what is written on the slip, here it is only about how it gets there. "Latency" asks where the time goes and "Polling and WebSockets" who may speak first, here the question is
"must every piece arrive?". "IP address and DNS" ends at the door of the house, here step 8 goes on to the window. No shop, no line of people. "Event streaming" calls out a match, so this topic does not use a match for the live news.

## People and places

| On the balcony | In the computer | Notes |
|---|---|---|
| Kayal on her balcony | the phone | always throws. Next to her a row with the copies of the pages, only in steps 4, 5 and 9 (right side), in `quic`, in `quic` bad after "Yes!", and in the careful way of "Try it yourself" with the story. Not in steps 1, 2, 3, 7 and 8, not in `udp`. For step 6 and `tcp` good see "Sizes". A copy gets a green tick as soon as an answer says that Dev has that page |
| Dev on his balcony, one leg in a bandage | the server | opens and hangs up what comes |
| The street between the houses, with wind | the network | a lost plane falls on the street, turns red, lies there for 1 s and fades. Wind lines are drawn only in scenes with a loss |
| A paper plane with one page | a packet | the **same path in both views**. In Computer view a small card. A number is on it only from step 3 on |
| A small white plane back | an answer (ACK) | always in a second lane, never in the lane of the pages. On it the number of the page that is needed next, and "All" when nothing is missing |
| A rope with clips and places 1 to 6 | the film in the server | **folded** = arrived, but still waiting. **Open** = the picture on the page is seen. An empty place has a dashed red edge |
| The six pages: a seed, a sprout, a small plant, a young tree, a tree with flowers, a tree with mangoes | six parts of the film, the same six pictures | the size alone shows the order. Each page has its own light colour too |
| Temple car on the main road with 24 lamp posts, and Dev's map with a toy car | the race car in the game, and the same car as the server knows it | only in steps 6, 7, 9 and in "Try it yourself". Two strips with the same 24 marks, so that the learner can compare the two places |

Times: a plane or an answer needs 1.5 s for the way. A plane that goes "a long way round" needs 2.9 s, in its own curve beside the lane. Everything below has a **fixed order of events**, no chance, and the numbers were calculated with a script.
Rules of the careful way in the simulation: an answer for each plane that lands; Kayal throws a copy when **three more** answers ask for the same page (the first one that asks does not count), or when 4 s pass without news. The hello takes 3.7 s: hello at 0.5, "Hello!" back at 2.2, "Yes!" at 3.8, the first page at 4.2.
From step 5 on every careful scene starts with this hello, also steps 6 and 9 and the types.

## Steps

| Step | The one new idea | What moves on the balcony | In the computer | True all the time |
|---|---|---|---|---|
| 1 | Cut it into small pieces | Loop 13 s. At 0.5 the thick plane drops at Kayal's feet and stays there until 2. She takes it apart. Then six planes at 3, 3.9 ... 7.5, the last one lands at 9. No wind | The big card does not go out, then six packets | The thick one never leaves the balcony. All six arrive in the right order. Nothing is lost. No answers, no numbers yet |
| 2 | The way is not sure | Loop 12 s, two rounds in turn. Planes at 1, 1.9 ... 5.5. Round A: page 3 is lost, page 4 goes round, so they land as 1, 2, 5, 4, 6. Round B: page 5 is lost, page 2 goes round: 1, 3, 2, 4, 6. Dev hangs them **side by side as they come**, without empty places. A live number "Arrived 5 of 6" | Same | Every round exactly one is lost and one is overtaken. At the end of each round five pages hang there in a wrong order (seen from 7 s to 12 s, in both rounds). No numbers on the planes |
| 3 | The number gives the order | The same two rounds and times. Numbers on the planes. The rope has six fixed places. Round A: 1 opens at 2.5, 2 at 3.4, then 5, 4 and 6 hang folded, place 3 is empty. Round B: 1 opens at 2.5, 3 waits folded at 4.3, 2 comes at 4.8 and opens 2 and 3, 4 opens at 5.2, 6 stays folded, place 5 is empty | Same | An open page never stands after an empty place. Each plane is at the place with its number. The lost place stays empty until the loop ends, and Kayal looks happy, because nobody told her |
| 4 | Answers and copies | Loop 15 s, two rounds. Planes as in step 3, no detour. Round A, 3 lost: answers "2" (at Kayal at 4.0), "3" (4.9), "3" (6.7), "3" (7.6), "3" (8.5). At 8.5 she throws the copy, it lands at 10, and 3, 4, 5, 6 open together. "All" at 11.5. Round B, 2 lost: copy at 7.6, lands at 9.1, "All" at 10.6 | Same. On the answer only the number, and the word "ACK" stands once beside the lane of the answers | Every landed plane gets exactly one answer. The copy goes out only after the answers asked for it. At the end of each round all six are open. Folded at most 4 |
| 5 | A hello first | Loop 20 s. Dev's chair is empty until 5.5. Hello at 1, it lands at 2.5 on the empty balcony and fades. Second hello at 5, Dev is back, hears it at 6.5, "Hello!" at 7, at Kayal 8.5, "Yes!" at 8.5, pages from 8.9 to 13.4 (every 0.9), the last one lands at 14.9, "All" at 16.4. Words on the three planes, or in speech bubbles, never both | "Hello" twice, then the server lamp turns on | No page flies before "Yes!". While the chair is empty, nothing is thrown except the hello. No page is lost |
| 6 | The careful way makes live news late | Loop 32 s. The real car passes one lamp post each second, from post 1 at 4.2 to post 24 at 27.2, and Kayal throws a plane with that number at the same moment. Planes 5 and 15 are lost. The copies fly at 14.7 and 24.7 (0.5 s after planes 11 and 21, so that they never lie on each other) and land at 16.2 and 26.2. The toy car stands at 4 from 8.7 to 16.2 and at 14 from 18.7 to 26.2. Six planes wait folded, then all open at once and the toy car jumps from 4 to 11, and from 14 to 21 | Same | The toy car stands at the newest **opened** number. It never passes the real one. Folded planes are there only while one is missing. It is up to 8 posts behind, and 4 or more from 11.2 to 16.2 and from 21.2 to 26.2. An answer goes back for every plane that lands |
| 7 | Just throw | Loop 27 s. The same road, planes at 1, 2 ... 24. Lost: 5, 10, 15, 20. Every plane that lands is opened at once, and the toy car moves | Same | No hello, no answers, no copies, nothing folded. The toy car is never more than 3 posts behind |
| 8 | The port | Loop 23 s, three windows one below the other, each with its number and, from 9 on, the name, and a sign "House 12". See "Sizes" for the places and the paths. Dev, Priya and the grandmother are behind closed curtains, and Kayal cannot see them. Part 1: six planes from 1 on, every 1.2 s, with "House 12" on them. Kayal throws all to the front door, where they lie in a heap, the last one at 8.5. At 9 Dev puts his head out of window 1 and calls the three numbers (a speech bubble until 10.8), and the heap is taken away. Part 2: the curtain of a window opens when its plane comes. Eight planes from 11 on, every 1.2 s, to windows 1, 2, 3, 1, 3, 2, 1, 3, with the window number. The last one lands at 20.9 | Three programs in the places of the windows: 443 Website, 25 Mail, 53 DNS. **Their names and numbers can be read from the start**, because usual ports are known before. No curtain and no speech bubble. Each program has a small light, grey while it waits. Part 1: the packets have only the line "IP", all lights stay grey, and the packets lie in a heap with one red "?" on each. From 9 to 10.8 the heap fades, and beside the **phone** one packet stands still and gets its second line, "Port 443": the phone writes the number, no program calls it out. Part 2: packets with "IP" and "Port 443", "Port 25" or "Port 53", and the light of a program turns green for 1 s when its packet comes | Part 1: nobody gets a plane, and all curtains stay closed until Dev calls (in Computer view all lights stay grey). No plane ever covers a name, a number or the sign. Part 2: each plane lands at the window with its number. Count the heap as "Nobody took it", not as "Lost", because no word says lost here |
| 9 | Where you meet it | Loop 27 s. Two windows, now with open curtains, 1 Dev (left) and 2 Priya (right), as in step 8. Right lane, to Priya: hello, then the pages at 4.2, 6.2 ... 14.2, page 3 is lost, the copy flies at 17.2, all open at 18.7, "All" at 20.2. Left lane, to Dev: planes at 1, 3 ... 23 with posts 1, 3 ... 23. Posts 9 and 17 are lost | Left "Game", right "Photo". The six pages are six parts of one photo here: draw one mango tree, cut into six | Answers only on the side of Priya. Both lanes work at the same time. Priya always gets all six. The toy car is never more than 5 posts behind and never stands for more than 4.1 s |

The steps fit together: 2 shows two problems, 3 solves the order, 4 the loss, 5 the start, and gives the whole its name. 6 shows where it hurts, 7 the other way. 8 is true for both. 9 uses both.

## Types

One group with three types. Left out on purpose: SCTP (used inside phone networks, and hidden inside other tools such as WebRTC), and sending to many at once with UDP (a special use, not a third way). RTP for calls is used on top of UDP and is not a choice next to it.

`tcp` bad and `udp` good show the **same** question, and `tcp` good and `udp` bad the **same** twelve pages and the same small table, so that the learner can compare.

| Type and day | The one idea | What moves | True all the time |
|---|---|---|---|
| `tcp` good | Nobody throws faster than the other one reads | Loop 25 s. Hello, pages 1 to 3 at 4.2, 4.6, 5.0. Dev needs 1.2 s for a page. After each page he throws "+1", and only then Kayal throws one more: 8.4, 9.6, 10.9, 12.7 ... 19.3. The last page is read at 22. A sign at the table: "Free places". In this scene the answer says only "+1" | Never more than 3 planes in the air and on the table together with the one in his hand. The table never has more than 2. Nothing falls. 12 of 12 are read, and nothing is missing at the end. No wind |
| `tcp` bad | The hello costs more than the question | Loop 28 s, three small houses with Mani, Sara and Gokul (three servers), one after another. For Mani: hello 1.0, back 2.8, "Yes!" 4.4, question 4.8, answer 6.8, "Got it" 8.5. The next friend starts at 9.4, the third at 17.8 | Exactly six planes for each friend. The question never flies before "Yes!". Each question starts 3.8 s after its first hello. The two important ones (question and answer) have a colour, the other four are white. Nothing is lost |
| `udp` good | Two planes are enough | Loop 19 s. Mani: question at 1, answer back at 4.5. Sara: question at 5 is lost, asked again at 9, answer back at 12.5. Gokul: question at 13, answer back at 16.5 | No hello, no "Got it". Each of the three has an answer at the end. Only one question is lost, and it is asked again |
| `udp` bad | Nobody says "slower" | Loop 15 s. No hello. Twelve planes from 1 on, every 0.4 s, no number on them. Dev reads one in 1.2 s, three lie on the table, the next one slides off the table to the street. Calculated: 7 are read, 5 are lost, the last page is read at 11. Kayal shows a happy face and "Thrown 12", Dev's side shows "Read 7" | A plane falls only when all three places are taken. No answer flies. The read pages stand side by side without empty places, and the plant in them grows in jumps |
| `quic` good | One lost plane stops only its own story | Loop 18 s. Hello, then Y1 B1 Y2 B2 Y3 B3 Y4 B4, every 0.9 s from 4.2 on. B2 is lost. Yellow opens at 5.7, 7.5, 9.3, 11.1. Blue 1 opens at 6.6, B3 and B4 wait folded. The copy of B2 flies at 12.6 and lands at 14.1, and then all blue ones open. Two ropes with four places each. She throws the copy when three planes that were thrown after B2 have been answered (Y3, B3, Y4) | Yellow is never folded. Blue is folded only while B2 is missing. The answers have the colour of their story. At the end both stories are complete. All planes have stripes |
| `quic` bad | Not everyone lets it through | Loop 21 s. Striped hello at 1, caught by the net at 2. Again at 4, caught at 5. At 7 a plain hello, it lands at 8.5, "Hello!" at 8.8, "Yes!" at 10.4, six plain pages from 10.8 on, every 0.9 s, the last one lands at 16.8, "All" at 18.3 | Every striped plane is caught, every plain one goes through. Before 10.8 no page flies. The six pages all arrive. In Computer view the watchman is a gate with "No UDP" |

## Sizes for the phone picture

Box 380 x 460 (a 320 px phone shows it at about 0.8). Kayal's balcony at the top (y 0 to 125), the street (y 125 to 290), Dev's balcony below (y 290 to 460). On the wide picture (860 x 480) Kayal is left, Dev right, the lanes lie under each other.

| Thing | Size and place |
|---|---|
| Plane or packet | 40 wide, 26 high, with a number of size 16, or nothing. The answers: 40 x 22, a number, "All" or "+1" (at most 26 wide). With a short word ("Hello?", "Hello!", "Yes!", "Play?", "Time?", "No", "10:42", "Got it") they are 60 x 26, size 14, the longest word is about 45. In step 8 they are 72 x 38 with two lines of size 14: "House 12" and under it "Window 1", in Computer view "IP" and "Port 443" (at most 62 wide). In part 1 only the first line. The whole IP address, 203.0.113.12, stands on the sign of the server, never on a packet. In 1.5 s it goes about 165 down, so planes with a gap of 0.9 s are 99 apart, and with 0.4 s still 44. Never more than 3 in one lane in one direction, and 4 in `udp` bad |
| Lanes | pages at x 130, answers at x 250, the long way round out to x 60. In step 9: temple car 80, pages 230, answers 320 |
| Rope with six places | six of 46 x 34, gap 6: 306 wide, from x 37 on. In `quic` two ropes of four places: 202 wide, one above the other, 40 apart. In step 9 the rope of Priya has two rows of three (150 wide), right. Dev's map is left, 160 wide, with only every second post drawn |
| Folded planes in step 6 | at most 6 wait, the seventh comes and all open. Seven places of 40, gap 6: 316 wide, in their own row above the map |
| Road and map | 24 posts, 13 apart: 312 wide. The road is in the top part of the picture, the map in the lowest part. A number only on posts 1, 6, 12, 18 and 24, and on the car itself |
| Copies beside Kayal | six of 28 x 20, gap 5: 193 wide. In step 6 only one copy is drawn, the one that is missing. In `tcp` good no row, but one pile of 40 x 28 with "12 to go" under it, which counts down with each plane. In `quic` two rows of four, 127 wide |
| Twelve pages (`tcp` good, `udp` bad) | two rows of six, each 46 x 24. The table with three places: 3 x 46 |
| Three houses (types) | side by side, each 110 wide and 64 high, gap 12: 354 wide. Names in size 14 |
| Step 8 on the phone | **Windows right**, one below the other: x 250 to 370, 48 high, at y 296, 352 and 408. In each the person (or the light) at the left, and at the right two lines of size 14: the number, and the name ("Grandma" and "Website" are the longest, about 55). **Sign** "House 12" (or 203.0.113.12, about 90 wide) at x 262 to 358, y 268 to 288, above the windows. **Door left**, 40 wide, x 63 to 103, y 330 to 456, with no words on it, and the heap in front of it. **Dev's bubble** at x 150 to 372, y 200 to 256, over the street, two lines: "I am at 1, Priya at 2," and "Grandma at 3!". No plane flies while it is there (the last lands at 8.5, the next starts at 11) |
| Step 8, paths on the phone | Part 1: across the street to the left and straight down at x 44 or x 122, never further right than x 158. Part 2: straight down in the lane x 200 (x 164 to 236), then to the right at the height of its window (middle at y 320, 376, 432). It stops with its tip at x 248 and is gone when the window has it. So it never lies over another window |
| Step 8 on the wide picture | Windows at x 700 to 840, 90 high, at y 70, 175 and 280. Sign at x 715 to 825, y 30 to 52. Door and heap at x 520 to 670, y 330 to 456. Bubble at x 450 to 690, y 60 to 116. Part 1: over the street and down at x 556 or 634. Part 2: level flight at the height of the window, stops at x 698. The heap is gone by then |
| Heap at the door in step 8 | six planes of 72 x 38 in three rows of two, gap 6: 150 wide, 126 high. On the phone x 8 to 158, y 330 to 456. The lowest row is filled first, so no plane flies over one that lies there |

## Try it yourself

Scene: Kayal and Dev as in step 4. The start is: story, just throw, a light wind. So the first round already has a hole. Each story and each run of the car starts a new round after a short rest.

| The learner can | What breaks | How to fix it |
|---|---|---|
| What: the story / the place of the temple car (film / place in the game) | | |
| How: careful / just throw (TCP / UDP) | Story + just throw: with a light wind page 3 is missing in each round, with a strong wind pages 2 and 5. Car + careful + wind: the toy car stands still again and again | Story: careful. Car: just throw. Or no wind |
| Wind: none / light / strong (packet loss). Light: the planes 3, 9, 15 and so on of Kayal are lost, so in each story page 3, never the last one. Strong: 2, 5, 8 and so on, and every third answer. Count from the start of a round, and count the copies too | Strong + careful + story: complete, but late (about 29 s, without wind 12 s, with a light wind 15 s). Strong + careful + car: nearly always far behind, a round lasts more than 100 s | A lighter wind |
| Button "Knock one plane down" ("Lose one packet"). Only on when a page or a car plane is in the air | The next loss at once, also without wind | |

Calculated: car + careful + light wind is 4 or more posts behind most of the time (about 77%), car + just throw is never more than 3 behind, in any wind. **The Builder must measure all times of the careful way again**, because they depend on small things such as which answers are lost. With a strong wind 10 planes or more can wait folded: draw 7 and then "+3". In "just throw" a hole is seen because the pages hang side by side and only five (or four) are there, and the plant grows in a jump. In the strong wind the answers get lost too, and that does no harm, because the next answer says the same.

Live messages that are needed: all pages are here (careful) and why; all pages are here with "just throw", but only because no plane was lost; something is missing and Dev cannot tell Kayal (red, with words that fit one page and also two, such as "Something is missing"); a page is missing, and the copy is on its way; the toy car stands still, because Dev waits for an old plane (red);
the toy car follows closely, and lost planes do not matter; the careful way with a strong wind gets the story complete, but it takes long. In "just throw" Dev hangs pages side by side as in step 2. A message about a small table, windows or stripes does not belong here.

## Ideas for the code (the Builder decides)

- Backend ("Mainly used here"): a small TCP server and a small UDP server without packages. Node.js: `node:net` and `node:dgram`. C#: `TcpListener` and `UdpClient`. In UDP the asking side needs its own time limit and second try.
- Frontend ("Small part"): a web page cannot open a plain TCP or UDP connection. `fetch` takes TCP or QUIC by itself. An `RTCDataChannel` with `ordered: false` and `maxRetransmits: 0` behaves like "just throw".
- DevOps ("Important part"): NGINX (`stream` with `listen ... udp`, and `listen 443 quic`) and Kubernetes (a Service with `protocol: TCP` and `protocol: UDP`). "Which type?" fits for NGINX: tcp, udp, quic.

## Facts

| Fact | Page |
|---|---|
| TCP is reliable and in order. It finds losses with sequence numbers and sends again. Both sides use ports. The handshake has three messages. The receiver says in its answers how much it can take (window). | https://www.rfc-editor.org/rfc/rfc9293.html, 2.2, 3.4, 3.5, 3.8 |
| The answer names the next number that is needed. Three more answers that ask for the same one count as a loss, and the sender sends at once. | https://www.rfc-editor.org/rfc/rfc5681.html, 3.2 |
| Without an answer the sender tries again after some time (at first 1 second, then longer each time). | https://www.rfc-editor.org/rfc/rfc6298.html |
| UDP does not promise that a message arrives, or arrives only once. It has ports. Who needs order and safety should take TCP. The name is User Datagram Protocol. | https://www.rfc-editor.org/rfc/rfc768.html |
| UDP has no brake of its own. The app must do that. A full buffer at the receiver loses messages. | https://www.rfc-editor.org/rfc/rfc8085.html, 3.1 and 5.1 |
| DNS mostly asks with UDP on port 53, asks again when a question is lost, and must be able to use TCP too. | https://www.rfc-editor.org/rfc/rfc1035.html, 4.2, and https://www.rfc-editor.org/rfc/rfc7766.html |
| Asking for the time over the network (NTP) uses UDP. | https://www.rfc-editor.org/rfc/rfc5905.html |
| Port 443 is for https, port 25 for mail between servers. | https://www.rfc-editor.org/rfc/rfc9110.html, 4.2.2, and https://www.rfc-editor.org/rfc/rfc5321.html, 4.5.4.2 |
| QUIC is built on UDP, and a loss stops only the streams that were in that packet. It is encrypted. | https://www.rfc-editor.org/rfc/rfc9000.html, 1 and 13 |
| QUIC counts a packet as lost when a packet that was sent three later has been answered. | https://www.rfc-editor.org/rfc/rfc9002.html, 6.1.1 |
| 3 to 5% of networks block all UDP, so an app on QUIC must be able to go back to TCP. | https://www.rfc-editor.org/rfc/rfc9308.html, 2 |
| QUIC locks what is sent. Addresses, ports and a part of its header stay readable. | https://www.rfc-editor.org/rfc/rfc9001.html, 5.4 |
| QUIC is widely used: about 23% to 30% of the requests that Cloudflare measured in 2022 used HTTP/3, which runs on QUIC. | https://blog.cloudflare.com/http3-usage-one-year-on (opened by the Story checker). A study and the Chromium blog were known only from search results, so nothing here rests on them |
| Good apps start QUIC and TCP nearly at the same time and take the one that works. | https://datatracker.ietf.org/doc/draft-ietf-happy-happyeyeballs-v3/ (still a draft) |
| The newest HTTP (HTTP/3) runs on QUIC. | https://www.rfc-editor.org/rfc/rfc9114.html |
| Calls in the browser are sent with RTP, mostly over UDP. | https://www.rfc-editor.org/rfc/rfc8834.html and https://www.rfc-editor.org/rfc/rfc8835.html |
| SCTP is inside WebRTC data channels. | https://www.rfc-editor.org/rfc/rfc8831.html |
| A network link takes only small pieces (every IPv6 link at least 1280 bytes, many not much more). | https://www.rfc-editor.org/rfc/rfc8200.html, 5 |
| NGINX passes on TCP and UDP, and knows QUIC. | https://nginx.org/en/docs/stream/ngx_stream_core_module.html and https://nginx.org/en/docs/quic.html |

Simpler than in real life, on purpose:
- TCP numbers the bytes, not the packets. The words only say that each packet has a number.
- TCP also slows down when the network itself is full, and a real receiver often answers two packets together (RFC 5681, 4.2). So step 4 says "in our picture" for one answer per packet. In `tcp` good the answer comes only after reading. That stands for "there is room again".
- A real TCP connection also ends with a goodbye. So `tcp` bad says "in our picture" for the six packets.
- The answers carry only the next number. TCP can also say which later packets are already there.
- A browser often tries QUIC and TCP nearly at the same time, so a real user hardly notices a blocked QUIC. In `quic` bad this app does it one after the other, so that it can be seen. The words of that day and of "What it costs" say so.
- Real losses are mostly far fewer than one of six.

For the checks: in `viewWords` use whole words. The Tanglish "ther" (temple car) and "theriyum" (knows) begin the same way. "Send" and "anuppu" are normal words in both views in "Try it yourself".

## Problems of the Story checker, round 1

1. **content.js, step 8, shop** (Is the story good: "does each step follow from the one before"; lesson "If something was possible before, say why it is not possible now"). "Kayal writes only the house number on them. They all land at the front door, and nobody knows who they are for."
   - In steps 1 to 7 her planes reached Dev on his balcony with nothing about the house or the person on them. Now a plane with more written on it only gets to the front door.
   - She can see the house and aims by hand, so a child will ask why she does not throw at Priya's window. The words must say why it is different now, for example that somebody else carries the planes, or that she cannot see the windows.

2. **content.js, step 4, computer, en and ta** (Rule 7, Facts). "For each packet that arrives, the server sends back a small answer."
   - Real TCP often answers two packets with one ACK (RFC 5681, 4.2, delayed ACK).
   - The plan says about exactly this: "No sentence speaks about it". This sentence does. "For each" must go, or be limited to this picture. The ta line "Oru packet vandhu serndha, server oru chinna badhil anuppum" has the same problem.

3. **types.js, `tcp` bad, computer, en and ta** (Rule 7, Facts). "Six packets travel for each server, and only two of them are the question and its answer."
   - It is said as a general fact, but a real connection also has the goodbye packets.
   - The plan claims "The words say only that six planes fly in this picture". The words do not say "in this picture".

4. **types.js, `quic` bad, computer, en and ta** (Rule 7; lesson about what a bad day must not teach). "No answer comes. In the end the app goes back to TCP ... The film arrives, but it starts late."
   - Falling back is correct (RFC 9308, 2), and an app that tries one after the other does start late.
   - The plan itself says that browsers often try both nearly at once, so that a user hardly notices. The learner is never told this, and will think that every QUIC website starts late in such an office. One short sentence is missing, here or in "What it costs".

5. **types.js, `quic` gain, computer, en and ta** (Rule 7; lesson "Do not say that a tool protects more than it does"). "Everything is locked on the way too, so others cannot read it."
   - Not everything is locked. The addresses, the ports and a part of the QUIC header stay readable (RFC 9001, 5.4). Only the content is locked. The ta "ellam lock panni pogum" is the same.

6. **types.js, `quic` good, ta, shop and computer** (Rule 3, Tanglish). "Aana yellow kadhai wait pannadhu." / "Aana yellow film wait pannadhu."
   - It should mean "does not wait", but "pannadhu" also reads as "did", and it is one letter away from "wait pannudhu" (waits), used in step 3. This is the main sentence of the scene. The file writes "sollaadhu", "vidaadhu" and "kandukaadhu" with "aa", so here it must be "pannaadhu".

7. **content.js, recap "Use it when", ta** (Rule 3, Tanglish). "Oru chinna kelvi mattum na-vum UDP podhum."
   - "na-vum" is not something a friend says. The natural form is "mattumnaalum".

8. **types.js, `udp` bad, computer, ta** (Rule 3, spelling). "packet veliya poyi miss aagudhu"
   - "poyi" is written "poi" everywhere else.

9. **stories/tcp-udp.md, step 6** (lesson "Give the Builder the numbers"). "The toy car stands at 4 from 8.7 to 15.7 and at 14 from 18.7 to 25.7", and at the end of the row "throw it 0.5 s later".
   - The two do not fit together. With the delay, the copies fly at 14.7 and 24.7 and land at 16.2 and 26.2, so the car stands until 16.2 and 26.2.
   - "about 41% of the time" is true only with the delay. Without it, it is 37%. Both shares count only up to the last landing at 30.2. Over the whole 32 s loop it is about 36% with the delay.

10. **stories/tcp-udp.md, "Try it yourself"** (same lesson; the picture must match its words). "Story + just throw + wind: one page of six is missing in each round."
    - With a strong wind every 3rd plane is lost, so **two** of six are missing. The live message "a page is missing" is then wrong too.
    - With a light wind "every 6th" in rounds of six always takes the same page. If the count starts at 1, that is page 6. Then five pages hang in the right order with no gap, and "the first round already has a hole" cannot be seen. The plan must say which plane is lost first.

11. **stories/tcp-udp.md, sizes, step 8 and answers** (Rule 6, phone). "six planes ... with “House 12” on them", on a plane "40 wide ... number 16".
    - At size 16 "House 12" needs about 60, so it does not fit on 40. An IP address in Computer view needs about 90 or more, and "ACK 3" about 45. No other place or size is given for these words.

12. **stories/tcp-udp.md, copies beside Kayal** (Rule 6, "Nothing may run off the side"). "Next to her a row with the copies of the pages (from step 4 on)" and "six of 28 x 20, gap 5".
    - `tcp` good has twelve pages. Twelve copies in one row are 12 x 28 + 11 x 5 = 391, wider than the box of 380. No layout is given.
    - "From step 4 on" is also wrong for step 7, and for `udp`, where there are no copies.

**Your questions, no problem found**
- **Other numbers:** I calculated steps 2, 3, 4, 5, 7, 8, 9, `tcp` good, `tcp` bad, `udp` good, `udp` bad (7 read, 5 lost), `quic` good and `quic` bad. They are right, within 0.1 s.
- **"Try it yourself" times:** 12 s without wind and 63% for car + careful + light wind are right. For the strong wind, 85% fits. The 22 s, the 94 s and the "up to 10 planes" depend on which answers are lost, and the plan does not give that. My own versions gave 25 to 34 s, 79 to 119 s and 10 to 16 planes. The Builder must measure them again.
- **"Many big websites use QUIC today":** true. Google and Facebook use it (public study "Measuring HTTP/3 Adoption and Performance", and the Chromium blog). The Facts table has no source for it. W3Techs was blocked here, so I have no newer percentage.
- **Three types:** complete. Leaving out SCTP and sending to many is fine.
- **`stories/IDEAS.md`:** sure and in order, fast with some loss, and ports are all taught.
- **Level 1:** easy enough.
- **"A registered letter" (`tcp`, In real life, shop):** India Post joined Registered Post into Speed Post on 1 September 2025. I could not confirm in an official source whether a signed "registered" letter can still be sent. The Writer should check it, or say "Speed Post".

## Problems of the Story checker, round 2

All 12 old problems are fixed, in both languages and both views. The changed step 8 brings two new ones, both in the plan.

1. **stories/tcp-udp.md, sizes, step 8** (Rule 6; "a label on top of another label", which `npm run check` refuses). "In step 8 the windows stand at y 300 to 364, the heap below at y 372 to 454."
   - The street is above the windows. Together the three windows are 354 wide in a box of 380, with gaps of only 12. In part 1 every plane is 72 wide and flies to the heap below them.
   - So each plane with "House 12" flies over a window, and probably over its number or name. No path is given that avoids this. The place of the door, the sign "House 12" and Dev's long speech bubble is not given for the phone either.

2. **stories/tcp-udp.md, step 8, column "In the computer"** ("Do Shop and Computer show the same thing"; the picture must match its words). "Three programs: 443 Website, 25 Mail, 53 DNS. Part 1 only the IP address, part 2 with the port"
   - The new parts exist only for the balcony: the closed curtains, and from 9 to 10.8 Dev who "calls the three numbers". The plan does not say what these are in Computer view.
   - If the program calls out its port there, the words never explain it, and it is not how it works. The usual port numbers are known before, as the text itself says ("Websites usually use port 443"). The plan must say what the learner sees in Computer view at that moment.

**Your questions, no problem found**
- **Steps 1 to 7 with the closed curtains:** they still fit. Dev was on his balcony there, where Kayal could see him. Step 8 says that he is now in his room, and why she cannot aim.
- **Step 6:** the Writer is right. The car is 4 or more posts behind from 11.2 to 16.2 and from 21.2 to 26.2, so 10 s of 32, about 31%. My 36% was wrong: it is the share of the 27.8 s from the first plane on, not of the whole loop.
- **Other new sizes:** the arithmetic is right for the heap, the pile, the two rows in `quic` and the planes with words.
- **"Try it yourself":** a light wind takes page 3 and a strong wind takes pages 2 and 5, and 15 s for the story is right. For car + careful + light wind I get about 63 to 65%, not 77%. "Most of the time" stays true, and the plan already tells the Builder to measure again.

**QUIC sources**
- I could not open the study or the Chromium blog either. Both are blocked here (403). In round 1 I knew them only from search results and should have said so. The Facts table should not say more than that.
- I could open https://blog.cloudflare.com/http3-usage-one-year-on, a public source. It says that between about 23% and 30% of the requests it measured in 2022 used HTTP/3, which runs on QUIC. That supports wide use of QUIC, but it does not name Google or Facebook as websites that use it.
- The draft about starting QUIC and TCP nearly together opens, and it does cover both.

## For the Builder: hints of the Story checker (PASS in round 3)

- Step 8, phone: the sign "House 12" stands between Dev's bubble and window 1, from x 262 on. The tail of the bubble must pass left of it, at about x 250 to 260.
- Step 9: "as in step 8" means only the window numbers and the people. The two windows stand left and right there, not one below the other.
- "Try it yourself": measure the times again.
