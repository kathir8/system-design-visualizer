State: review problems
Round: 2

# Proxy and reverse proxy

Folder: `src/topics/proxy/`. Words: `content.js` and `types.js`. The Builder adds every `sim:`, `labels` and `moods`.

## The story

Anu, Bala and Charu live in a hostel, and across the road there are shops. They walk to the shops themselves, so every shop
writes down which room buys what, until Mani goes for all of them. Then the big print shop has its own trouble,
two of its three rooms changed doors, until Selvi sits at one desk in front: the same trick, but for the other side.

## People and places

| In the shop | In the computer | Notes |
|---|---|---|
| Hostel with rooms 1, 2, 3: Anu, Bala, Charu | three phones | always on the left (wide) or on top (tall) |
| Dev, room 4, only in the types `named` and `gate` | a new phone | he has no slip for Mani |
| Mani, the hostel helper | forward proxy | works at the hostel side, before the road |
| Guru, only in the type `open` | open proxy | stands on the road, not at the hostel |
| The road | the internet | in the middle |
| Snack shop, book shop, game shop | three websites | steps 1 to 3, and the first group of types |
| The book of a shop | the list of addresses that a website writes | each line can be read: "Room 1: chips" or "Mani: chips" |
| Print shop: printing (blue), binding (yellow), photos (pink) | servers: pages, payments, photos | steps 4 to 9, and the second group of types |
| Selvi at the desk, Latha her friend | reverse proxy, second reverse proxy | works at the shop side, after the road |
| A slip, and the thing that comes back | request and answer | the colour of a slip is the room that it needs. In steps 6 to 9, in the second group of types and in "Try it yourself" the colour is seen only while the slip is out of its box |
| A locked box | HTTPS | closed on the road, open behind the desk. From step 6 on it is in every picture of the print shop: steps 6 to 9, the second group of types, and "Try it yourself". All boxes look the same, grey, with only the name "Print shop" outside. The colour is seen from the moment Selvi opens the box until she locks the finished work in again, and at the end when the owner opens it at home |
| Selvi's list: which room is behind which inner door | the settings of the reverse proxy | seen at the desk in step 5, in `rooms` and in "Try it yourself" |

Mani carries one slip on each walk. Selvi stays at her desk, only the slip goes to the room and the finished work comes back.
Choose the speed so that at most two slips wait at Mani and at the desk, except where a table below says that a line grows.
In Computer view the proxies stand still and only the requests move.

## Steps

| Step | The one new idea | In the shop, what moves | In the computer | True all the time |
|---|---|---|---|---|
| 1 | If you ask yourself, the other side knows who you are | Each student walks to a shop and back. The book of that shop gets a line with the room and the thing, "Room 1: chips". | Requests go straight to three websites. Each writes the IP address and what was opened. | Mani is not there. Every line in a book is a room, never "Mani", and comes only after that student was in the shop. After 15 seconds at the latest every shop has a line. The books only get longer. |
| 2 | Somebody goes for you: a proxy | Students hand slips to Mani. Only Mani crosses the road. | All requests go through one computer. | No student is ever on the road. Every line in every book is "Mani". Everyone gets their thing. |
| 3 | The one in the middle can have rules | A slip for the game shop goes back from Mani to the student with a red "no". The others go out. | A request for the blocked website fails at the proxy. | No slip ever reaches the game shop, and its book stays empty. Every other slip is served. A "no" is seen again and again. |
| 4 | Without a front desk everybody must know every door | Printing and binding have a new sign on each other's door. Mani and people of the town go to the old door, get "wrong door", and go home with empty hands. Pink ones get their photos. | Two servers swapped addresses, and requests reach the wrong one and fail. | Three doors to the road, no Selvi. Every blue and yellow order fails, every pink one is served. The doors changed before the first picture. |
| 5 | One desk hides the rooms: a reverse proxy | One door. Selvi takes the order, the slip goes to the right room, the work comes back to the desk. During the loop two rooms change places: they tell Selvi, she changes her list, and nothing changes for the people. | One address in front. Two servers swap addresses behind it, and the settings of the reverse proxy change. | Nobody from outside is ever in a room. Every order reaches a room of its own colour. Nobody leaves with nothing, also just after a change. Her list always shows the true places. |
| 6 | One job is done once for all rooms: TLS termination | Locked boxes come over the road. At the desk Selvi opens them. Now the colour is seen for the first time. Open slips go to the rooms. Locked boxes go out. | Locked requests outside, open ones behind the proxy, locked answers. | On the road every box is closed and grey, so nobody there can see which room it needs. Behind the desk every slip is open. Only Selvi has a key. |
| 7 | Forward or reverse: which side does it work for? | One long way for a locked box: student, Mani, road, Selvi, who opens it, then the open slip to a room, and back. | Phone, forward proxy, internet, reverse proxy, server, and back. | Every box passes both. It is closed and grey until the desk, and open behind it. The name outside the box after Mani is "Mani", never a student. What Mani gets comes from the desk, never from a room. No people of the town here. |
| 8 | The one in the middle can stop everything | Selvi leaves, the desk is empty, people turn back with nothing, rooms stand open and idle. Then Latha sits down and orders move. Then Selvi is back and Latha rests. | The reverse proxy stops, all requests fail, the second one takes over. | While the desk is empty no order reaches a room. While Latha or Selvi sits there, all are served. Never both at work. Boxes on the road are closed. Suggested loop: away at 3, Latha at 10, Selvi back at 20, end at 24. |
| 9 | Where you meet it in real life | Many more people, all to the same desk, all three rooms busy. | Many requests, one address, all servers busy. | At least twice as many people as in step 5. Nobody leaves with nothing. Boxes on the road are closed. After the start all three rooms work. |

The people who go home with nothing are only in step 3 (the "no"), step 4 and step 8, and the words say it.

## Types

Group 1, "Who goes out for you?": hostel and three shops. Group 2, "What does the front desk do for the shop?": print shop and desk.

| Type and day | The one idea | What moves (in the computer: the same with phones, websites and servers) | True all the time |
|---|---|---|---|
| `named` good | He knows who asks | Anu's slip for the game shop goes out. Bala's slip for the game shop comes back with "no". | Only slips of Anu reach the game shop. All slips for the other shops are served. |
| `named` bad | Those who do not know him walk past | Dev walks to the shops himself, also to the game shop. The others use Mani. | Dev never goes to Mani. Books show "Mani" and "Room 4", no other room. |
| `gate` good | Nobody has to know him | Mani stands in the only gate. Everybody, Dev too, comes to the gate and hands the slip over. | No student passes the gate. Books show only "Mani". |
| `gate` bad | He cannot read a locked box | Locked boxes with a shop name outside. Mani brings some boxes back, and chips come out of them in the hostel. | Mani never stops a box. Chips arrive again and again. The learner sees a small red mark inside a box, Mani does not. |
| `closed` good | He carries without reading | Locked boxes go to the shop, are opened there, and locked boxes come back. | A box is closed all the way, and also while Mani has it. The student locks it, not Mani. |
| `closed` bad | He cannot reuse what he cannot see | Three students want the same paper. Mani walks for every single box. | All papers that arrive are the same. Number of walks = number of papers. There is no pile of copies. |
| `open` good | The shop does not learn who you are | Anu gives a slip to Guru, he walks, the price list comes back. | The book of the shop never shows Anu or her room. |
| `open` bad | A stranger knows everything | Guru writes a line in his own book for every slip, "Room 1: snack shop". An ad paper is in every thing he brings. | His book has one line for each slip that he took. Every thing that he gives back has an ad. |
| `rooms` good | A new room needs one new line | A fourth room, green, opens early in the loop. Selvi's list gets a fourth line, and only then green slips come out of the boxes. | One door. Every order goes to its own colour. Nobody leaves with nothing. |
| `rooms` bad | An old list sends everybody wrong | Selvi's list shows the old places. Blue and yellow orders go to the wrong room and come back with nothing. | Every blue and yellow order fails, every pink one is served. |
| `share` good | Equal rooms, shared work | All rooms print. Orders go one, two, three. | The three rooms get the same number, one more or less. The line at the desk stays short. |
| `share` bad | Sharing does not help a shared slow part | One cupboard behind the rooms, one hand at a time. Rooms wait there, the line at the desk grows, some leave. | At most one room at the cupboard. After the start at least one more room waits for it. |
| `copies` good | Ask once, give many times | The first order goes to a room, then Selvi gives copies from a pile. | After the first one, no order goes to a room. |
| `copies` bad | Copies do not help when all want something else | Selvi looks through the pile, shakes her head, and the order goes to a room. | Every order goes to a room. No two photos are the same. |
| `lock` good | Change the lock in one place | Selvi changes the lock at the desk once in the loop. The rooms go on. | The rooms never stop. The boxes on the road are closed. |
| `lock` bad | Behind the desk everything is open | A thief stands between desk and rooms. A mark lights up for each slip that goes past him. | He reads every slip on its way in. On the road all boxes are closed. |

## Try it yourself

Scene: the hostel, Mani, the road, Selvi and the print shop with three rooms, as in step 7. No people of the town.

Who opens the boxes: with the desk, only Selvi has a key, and the rooms have none. When the learner takes the desk away, a key hangs in
each room, and each room opens and locks its own boxes, before and after its work. So each room is a little slower, but nobody leaves for
that reason. In Computer view each server then has its own certificate and does the work of HTTPS itself. When the desk is back, the keys in the
rooms go away. Without the desk others can see to which door a box goes, but still not what is in it.

| The learner can | What breaks | How to fix it |
|---|---|---|
| Switch: hostel helper (forward proxy) on or off | Off: the students walk themselves, and the book of the shop fills with room numbers | Turn it on again: from now on only "Mani" is written |
| Switch: front desk (reverse proxy) on or off | Off alone: everybody still gets their work, because they know the doors. But now there are three keys, and each room must stop its work to open and lock every box | Turn it on again: one key, one door, and the rooms only do their work |
| Button: two rooms change places (two servers swap addresses) | With the desk: Selvi's list changes too, and nothing breaks. Without the desk: people go to the old doors. The room there opens the box with its own key, sees that it is not its work, and they get nothing | Bring the desk back, or change the rooms back |
| Tap Mani | He is at tea: the students get nothing, although the shop is open | Tap again, or turn the helper off, so that they walk themselves |
| Tap Selvi | The desk is empty: nobody gets anything, although all rooms are open | Tap again, or turn the desk off |

Live messages that are needed: all good with both; good, but the shop knows the rooms; good, but everybody must know all doors, and every room (server) must open its own locks; rooms
changed and nobody noticed; wrong doors; Mani is away; Selvi is away. "Tap" works only for a person who is there.

## Ideas for the code (the Builder decides)

- DevOps: NGINX as reverse proxy, main area ("Mainly used here"), and Squid as forward proxy.
- Backend: a small reverse proxy that passes on by path. Frontend: small part, one address for everything, such as `/api/...`.

## Facts

The documentation sites could not be opened from this computer, its network does not allow them. So each fact was checked with
the search tool, which showed text from the page. "Not seen" means that the page was not read, and the fact is general knowledge.

| Fact | Page |
|---|---|
| A proxy is chosen by the client, usually by a setting. A gateway, also called reverse proxy, acts as the real server for the outside and passes requests on. A tunnel passes messages on without changing them. | RFC 9110, 3.7: https://www.rfc-editor.org/rfc/rfc9110.html |
| An interception proxy, also called transparent proxy, is not chosen by the client. | RFC 9110, 3.7 |
| There are forward and reverse proxies. CONNECT asks a proxy for a tunnel and names only host and port. SOCKS is another kind of proxy. | https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Proxy_servers_and_tunneling and `/Reference/Methods/CONNECT` |
| The server behind or after a proxy sees only the address of the last proxy, unless a header such as X-Forwarded-For names the client. | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Forwarded-For |
| Squid adds the address of the client by default (`forwarded_for on`). So "it hides you" depends on the setting: see the cost of `named`. | https://www.squid-cache.org/Doc/config/forwarded_for/ |
| A proxy can block websites by name. | https://wiki.squid-cache.org/SquidFaq/SquidAcl |
| A transparent proxy cannot ask for a login. | https://www.squid-cache.org/Doc/config/acl/ |
| A tunnel or SOCKS locks nothing, HTTPS between phone and website does. A proxy can still read HTTPS when the phone or laptop was set up to trust the certificate of that proxy. | RFC 9110, 3.7, and https://wiki.squid-cache.org/Features/SslPeekAndSplice (own knowledge for the second part) |
| With HTTPS a transparent proxy sees the address, and often the name, but not the content, unless it breaks the lock. | https://wiki.squid-cache.org/Features/SslPeekAndSplice |
| An open proxy lets anybody reach anything and hide who they are. This is dangerous for your network and for the internet. | https://httpd.apache.org/docs/2.4/mod/mod_proxy.html |
| A reverse proxy hides the address of the servers, shares work, keeps copies and does the work of HTTPS for them. | https://www.cloudflare.com/learning/cdn/glossary/reverse-proxy/ |
| NGINX passes requests on by path with `proxy_pass` in a `location`. | https://nginx.org/en/docs/http/ngx_http_proxy_module.html |
| After TLS termination the traffic behind it is open, so the network must be safe, or it must be locked again. | https://docs.nginx.com/nginx/admin-guide/security-controls/terminating-ssl-tcp/ and `/securing-tcp-traffic-upstream/` |
| Not seen: a page for one user must not be kept for others; a certificate has an end date; Envoy, Traefik and Caddy are reverse proxies. | RFC 9111 (caching), RFC 5280 (certificates), the home pages of the tools |

## For the Builder

The Story checker said PASS in round 3 (11 problems in round 1, 2 in round 2, all fixed).
- The box in step 7 needs two names: to "Print shop", from "Mani". In Computer view these are the website and the address that the request comes from.
- The facts marked "Not seen", and most others, were read only in search results. The official pages were blocked then, but they open now. Check these facts there before the code samples are written.

## Problems of the Final checker, round 1 (version a78a9a6e1a)

1. "Try it yourself", Shop view: the text says "tap Mani", but a tap on Mani himself does nothing, on laptop and phone (0 of 40 taps reached the button). He is drawn over his button; only his empty place works. Computer view and Selvi work.
2. Step 7, laptop: the "To / From" paper covers the name "Forward proxy" (7.5 s) and the name on the box (2.3 s, 7.9 s). At 8.4 s it covers the proxy or Mani, on the phone too.
3. Step 7, all sizes: "From: Mani" / "From: 192.0.2.5" is red, but that is the good part of the step. Red is for a problem. In the books red means a known room, and Mani is dark.
4. Phone pictures of steps 4, 5, 6, 8, 9 and of `rooms`, `copies` and `lock`, both days: some homes of the town stand on the road itself (`house` in `places.js`).
5. Step 9, phone, Computer view: the name "Forward proxy" lies on the edge of the first town phone all the time, and on boxes that pass (3 of 60 s, first at 0.3 s).
6. `gate` good and bad, phone, Computer view: the right half of the wall is missing (`H200` in `Stage.jsx`), so there is a way around the proxy, while the words say that all requests leave through one network.
7. "Try it yourself", Selvi and Mani both away: the message says "The shop is open" / "The website is fine", but the desk is empty. The same message comes without the desk and with the rooms changed.
8. "Try it yourself", wrong doors: the message says "people go to the old doors and get nothing", but photo orders are served and "Got it" goes up. Step 4 says "many" correctly.
9. "Try it yourself", "It is fine again": after Mani is brought back, this message is gone in less than 1 s in 43 of 300 tries, and in less than 2.5 s in 97. The test in `sim.test.js` leaves out exactly the message that comes with the click.
10. `open` bad, both views: the book says "1 lines".
11. Squid sample, lines 7 to 9: the comment says only the router must send port 80 here, but Squid listens on 3129. The computer with Squid must turn port 80 to 3129 itself (NAT). See wiki.squid-cache.org/SquidFaq/InterceptionProxy.

## Final check, round 2: 1 problem

1. `named` bad and `gate` good, phone, Shop view (320 and 360 px): Charu's hair covers part of the last letter of her label "Charu" whenever she is
   at home. Rules: nothing is drawn on top of a label, and the lesson about labels in the phone layout. It happens only where four rooms stand side by
   side (`room` in `src/topics/proxy/places.js`, `Hostel` in `src/topics/proxy/Stage.jsx`).
