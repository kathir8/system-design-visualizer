State: written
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
| A slip, and the thing that comes back | request and answer | the colour of a slip is the room that it needs |
| A locked box | HTTPS | closed on the road, open behind the desk. From step 6 on it is in every picture of the print shop: steps 6 to 9, the second group of types, and "Try it yourself". The box has the colour of its order |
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
| 6 | One job is done once for all rooms: TLS termination | Locked boxes come over the road. At the desk Selvi opens them. Open slips go to the rooms. Locked boxes go out. | Locked requests outside, open ones behind the proxy, locked answers. | On the road every box is closed. Behind the desk every slip is open. Only Selvi has a key. |
| 7 | Forward or reverse: which side does it work for? | One long way for a locked box: student, Mani, road, Selvi, who opens it, then the open slip to a room, and back. | Phone, forward proxy, internet, reverse proxy, server, and back. | Every box passes both. It is closed until the desk and open behind it. The name outside the box after Mani is "Mani", never a student. What Mani gets comes from the desk, never from a room. No people of the town here. |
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
| `rooms` good | A new room needs one new line | A fourth room, green, opens early in the loop. Selvi's list gets a fourth line, and only then green orders come. | One door. Every order goes to its own colour. Nobody leaves with nothing. |
| `rooms` bad | An old list sends everybody wrong | Selvi's list shows the old places. Blue and yellow orders go to the wrong room and come back with nothing. | Every blue and yellow order fails, every pink one is served. |
| `share` good | Equal rooms, shared work | All rooms print. Orders go one, two, three. | The three rooms get the same number, one more or less. The line at the desk stays short. |
| `share` bad | Sharing does not help a shared slow part | One cupboard behind the rooms, one hand at a time. Rooms wait there, the line at the desk grows, some leave. | At most one room at the cupboard. After the start at least one more room waits for it. |
| `copies` good | Ask once, give many times | The first order goes to a room, then Selvi gives copies from a pile. | After the first one, no order goes to a room. |
| `copies` bad | Copies do not help when all want something else | Selvi looks through the pile, shakes her head, and the order goes to a room. | Every order goes to a room. No two photos are the same. |
| `lock` good | Change the lock in one place | Selvi changes the lock at the desk once in the loop. The rooms go on. | The rooms never stop. The boxes on the road are closed. |
| `lock` bad | Behind the desk everything is open | A thief stands between desk and rooms. A mark lights up for each slip that goes past him. | He reads every slip on its way in. On the road all boxes are closed. |

## Try it yourself

Scene: the hostel, Mani, the road, Selvi and the print shop with three rooms, as in step 7. No people of the town.

| The learner can | What breaks | How to fix it |
|---|---|---|
| Switch: hostel helper (forward proxy) on or off | Off: the students walk themselves, and the book of the shop fills with room numbers | Turn it on again: from now on only "Mani" is written |
| Switch: front desk (reverse proxy) on or off | Off alone: everything still works, because everybody knows the doors | |
| Button: two rooms change places (two servers swap addresses) | With the desk: Selvi's list changes too, and nothing breaks. Without the desk: people go to the old doors and get nothing | Bring the desk back, or change the rooms back |
| Tap Mani | He is at tea: the students get nothing, although the shop is open | Tap again, or turn the helper off, so that they walk themselves |
| Tap Selvi | The desk is empty: nobody gets anything, although all rooms are open | Tap again, or turn the desk off |

Live messages that are needed: all good with both; good, but the shop knows the rooms; good, but everybody must know all doors; rooms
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

## Problems of the Story checker, round 1

1. `types.js`, `closed` good and gain, computer, en and ta. Facts. "What you send stays secret, also from the proxy. A SOCKS proxy can carry more than websites" and "The words are locked from the phone to the website. This way is called a tunnel." CONNECT and SOCKS lock nothing. HTTPS between phone and website does the locking. Without HTTPS the proxy can read everything, also through SOCKS. HTTPS is not named in this type.
2. `types.js`, `closed` real, computer, en and ta. Facts. "The office proxy knows the name of the shopping website, but not your card number." Many offices install their own certificate on office laptops, and then the proxy opens and reads HTTPS. The fact table says "unless it breaks the lock", but the text leaves it out.
3. `content.js` step 5, shop and computer, and quiz question 2. "How does it work?", and two parts that contradict each other. "The rooms change places again, but nobody outside notices." It never says that Selvi (the reverse proxy) is told the new places. Type `rooms` bad shows the same change and everything fails because "nobody told Selvi". The right answer of quiz question 2, "Only the reverse proxy", is taught nowhere.
4. `stories/proxy.md` step 7, 8 and 9, against `content.js` step 6. Contradiction. Step 6: "So every order comes in a locked box." From step 7 the plan shows open slips on the road again. No word says why.
5. `content.js` step 2 and the plan of step 2. Facts, and a thing in the picture that is not explained. "No shop knows the room, so no ads come to the rooms." In Computer view the ads vanish too, without a word. The learner concludes that a proxy removes ads. The website still shows ads and can know people by login or cookie. Only the address is hidden.
6. `content.js` step 4 computer, and `types.js` `rooms` bad computer, en. English and Tanglish differ, and facts. "changed their addresses. The apps still use the old ones, so many requests reach the wrong server." An old address reaches the wrong server only if the servers swapped addresses. The Shop view and the Tanglish say that. The English does not.
7. `types.js`, `named` good, shop, en and ta. Picture and words. "When Bala asks for the game shop, he gets nothing. All other slips go out, and everyone gets their things." Bala does not, so "everyone" ("ellarukum") is false.
8. `content.js` step 1 computer, en and ta. Language. "Three phones open websites by themselves." / "thaanave" means automatically. Meant is: directly, with nobody in between.
9. `types.js`, `lock` good computer, en and ta, and again in gain. "Say what the word means." The word "certificate" is never explained.
10. `content.js` step 1 shop, ta. Spelling. "avangavange road-a cross panni" must be "avangavanga" or "avangale".
11. `content.js` step 3 computer, ta. Spelling. "proxy layae" must be "laye", as everywhere else in this topic.
