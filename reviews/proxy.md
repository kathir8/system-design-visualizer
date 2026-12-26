# Review of proxy

Version: a78a9a6e1a

Round 1. In all phone pictures of the print shop, some homes of the town stand on the road (problem 4). The rows of these scenes say WRONG for that reason only, if nothing else is written.

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Each student walks to a shop and back, and each book gets a red line such as "Room 1: chips" only after that. After about 15 seconds every shop has all three rooms. Nobody stands in the middle. |
| step 2 | OK | Only Mani crosses the road, one slip on each walk, and every line in the books is "Mani", or 192.0.2.5 in Computer view. |
| step 3 | OK | Slips for the game shop come back with a red "no", the game shop's book stays empty, and the other slips are served. |
| step 4 | WRONG | The idea is right: two rooms changed doors, blue and yellow orders fail, pink ones are served. On the phone, homes stand on the road. |
| step 5 | WRONG | The idea is right: one door, the list changes with the rooms, 0 lost in 90 seconds. On the phone, homes stand on the road. |
| step 6 | WRONG | The idea is right: boxes are closed on the road, open behind the desk, and closed again on the way out. On the phone, homes stand on the road. |
| step 7 | WRONG | On the laptop the paper with "To / From" covers the name "Forward proxy" and the name on the box, and it covers the proxy or Mani. "From: Mani" is red, but that is the good part of this step. |
| step 8 | WRONG | The idea is right: the desk is empty, 6 people fail, Latha comes, then Selvi, never both at work. On the phone, homes stand on the road. |
| step 9 | WRONG | All rooms are busy and nobody fails. On the phone in Computer view the name "Forward proxy" lies on a phone of the town and on boxes that pass. Homes stand on the road. |
| named good | OK | Only Anu's slips reach the game shop, Bala gets a "no", the rest is served. |
| named bad | OK | Dev walks around Mani to all shops, and the books show "Room 4" in red beside "Mani". |
| gate good | WRONG | The idea is right: all four students go through Mani, and the books show only him. On the phone in Computer view the right half of the wall is missing. |
| gate bad | WRONG | The idea is right: closed boxes with the red mark pass, and chips arrive. On the phone in Computer view the right half of the wall is missing. |
| closed good | OK | The box is closed on the whole way, open only at the shop, and closed on the way back. |
| closed bad | OK | Mani walks again and again, and the book shows only "Mani: exam paper". |
| open good | OK | Only Anu sends Guru, and the shops write "Guru: price list". |
| open bad | WRONG | The idea is right: Guru's book grows with room numbers, and every thing has an AD. The book says "1 lines". |
| rooms good | WRONG | The idea is right: the fourth room opens, the list gets a line, and then green orders go there. On the phone, homes stand on the road. |
| rooms bad | WRONG | The idea is right: the old list sends blue and yellow to the wrong room, and pink is served. On the phone, homes stand on the road. |
| share good | OK | The three rooms get the orders in turn, 0 lost, no line. |
| share bad | OK | One room takes, another waits in red, the line grows to 6, and people leave from second 25. |
| copies good | WRONG | The idea is right: one order goes to a room, then all copies come from the pile. On the phone, homes stand on the road. |
| copies bad | WRONG | The idea is right: "No copy" at each order, all photos are different, and every order goes to a room. On the phone, homes stand on the road. |
| lock good | WRONG | The idea is right: old lock, change, new lock, and the rooms work on. On the phone, homes stand on the road. |
| lock bad | WRONG | The idea is right: the thief lights up for each slip that goes in. On the phone, homes stand on the road. |
| try it | WRONG | In Shop view a tap on Mani does nothing. Two messages are not true, and one is gone too fast. See below. |
| story | OK | One story from the hostel to the print shop. Each step follows from the one before, and the problem comes before the solution. |
| english | WRONG | Short sentences and easy words in steps, types, recap, quiz and notes. Only "1 lines" is wrong. |
| tanglish | OK | I read all of it. It sounds like a friend, says the same as the English, and people get the respectful form. |
| facts | OK | Proxy kinds, HTTPS through a tunnel, X-Forwarded-For, TLS termination and caching are right. |
| code | WRONG | The Node.js sample ran as a copy on localhost with the JavaScript sample: 200, 404, 405 and 502 as the notes say. C# and Angular were only read, C# with learn.microsoft.com. NGINX fits nginx.org. One comment in the Squid file is not enough. No "Which type?" switch is needed, see below. |

## Problems

1. **Try it yourself, Shop view.** Text: "Or tap Mani or Selvi in the picture". A tap on Mani himself does nothing, on laptop and phone (0 of 40 taps reached the button, a real click changed nothing). He is drawn over his button and is not a part of it. Only his empty place works, or the edge of the circle. Rules: "A message that asks the learner to do something the page does not allow at that moment", and the learner must be able to break it.
2. **Step 7, laptop.** The paper "To / From" lies on the name "Forward proxy" (at 7.5 s only "Forward pro" can be read), on "Print shop" or "Website" on the box (2.3 s and 7.9 s), and on the proxy itself (8.4 s). On the phone it covers Mani and the proxy at 8.4 s. It happens in every round. Rule: "a label on top of another label".
3. **Step 7, all sizes.** "From: Mani" (192.0.2.5) is red, as if it was a problem. In the books of the same topic, red is a room that is known, and Mani is dark. Here the shop does not see the student, and that is the good part. Rule 6: red for a problem.
4. **Phone pictures of steps 4, 5, 6, 8, 9 and of rooms, copies and lock.** One to three homes (phones in Computer view) on each side stand on the road itself. The words say people come from the town to the shop, and that nobody on the road can read an order. Rule 1: the picture must match its words. `house` in `places.js`.
5. **Step 9, phone, Computer view.** The name "Forward proxy" lies on the edge of the first home on the left all the time, and boxes from there pass under it (3 of 60 seconds, first at 0.3 s). Rule: labels on other things.
6. **gate good and gate bad, phone, Computer view.** The wall is on the left of the proxy only. On the right is a small piece and then nothing, so there is a way around the proxy. The words say that all requests leave through one network. On the laptop and in Shop view both halves are there. Rule 1: the picture must match its words.
7. **Try it yourself, message when both are away.** Tap Selvi, then Mani: "Mani is drinking tea. The shop is open, but ..." and "The website is fine, but ...", while the desk is empty and shows "Away" / "Stopped". The same message comes with the desk taken away and the rooms changed. Rule 1: the picture must match its words all the time.
8. **Try it yourself, message for wrong doors.** "people go to the old doors and get nothing", but those who want photos get them, and "Got it" goes up. Step 4 says it correctly with "many". Rule 1: the same.
9. **Try it yourself, "It is fine again ...".** After Mani is brought back, this message was gone in less than 1 second in 43 of 300 tries, and in less than 2.5 seconds in 97. The test in `sim.test.js` leaves out exactly the message that comes with the click. Rule: "A live message that is gone before it can be read".
10. **open bad, both views.** Guru's book and "Its list" say "1 lines" after the first slip. Rule 3: correct simple English.
11. **Code, Squid, lines 7 to 9.** "The router must also be told to send the web requests of port 80 here." This alone does not work: the requests come to port 80, and Squid listens on 3129. The computer with Squid must turn them to 3129 itself (NAT). wiki.squid-cache.org/SquidFaq/InterceptionProxy: "NAT configuration will only work when used on the squid box." Rule 7: facts.

## The "Which type?" switch

Not needed. The four types of the front desk are not a choice between files: one NGINX file uses them together, and each part has the name of its type. The Squid file does the same for the types that go out. Frontend and Backend are the same for each type. "What is an API", "IP address and DNS" and "Request and response" do it in the same way.
