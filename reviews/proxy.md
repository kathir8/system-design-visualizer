# Review of proxy

Version: 49a86d2bc3

Round 2. The 11 problems of round 1 are fixed. One new problem was found, in two scenes on the phone.

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Each student walks to a shop and back, and each book gets a red line such as "Room 1: chips" only after that. Nobody stands in the middle. |
| step 2 | OK | Only Mani crosses the road, one slip on each walk, and every line in the books is "Mani", or 192.0.2.5 in Computer view. |
| step 3 | OK | Slips for the game shop come back with a red "no", the game shop's book stays empty, and the other slips are served. |
| step 4 | OK | Printing and binding sit behind each other's old door. Blue and yellow orders get "Wrong door" and go home with a red cross, pink ones are served. On the phone all homes stand beside the road now. |
| step 5 | OK | One door, one desk. Two rooms show "Moving…", the list lights up and changes with them, and nobody leaves with nothing. No home stands on the road. |
| step 6 | OK | Boxes are grey and closed on the road, open behind the desk, and closed again on the way out. The rooms get open slips. |
| step 7 | OK | I looked at 10 moments on the laptop and 5 on the phone, in both views. The paper "To / From" covers no name, not the box and not Mani or the proxy. "From: Mani" is green now, and the book says only "Mani". |
| step 8 | OK | The desk is empty, people turn back with red crosses, and no slip is in a room. Then Latha works, then Selvi, never both. In Computer view the second proxy takes over. |
| step 9 | OK | Eleven people, one desk, all three rooms busy, nobody fails. On the phone "Forward proxy" has two lines and lies on no home and no box. |
| named good | OK | Only Anu's slips reach the game shop, Bala gets a "no", the rest is served. |
| named bad | WRONG | The idea is right: Dev walks around Mani to all shops, and the books show "Room 4" in red. On the phone in Shop view Charu's hair covers the end of her name. |
| gate good | WRONG | The idea is right: all four go through Mani, and the wall is whole on both sides now. On the phone in Shop view Charu's hair covers the end of her name. |
| gate bad | OK | Closed boxes with the red mark pass Mani, and chips arrive in the rooms. The wall is whole on both sides, also on the phone. |
| closed good | OK | The box is closed on the whole way, open only at the shop, and closed on the way back. |
| closed bad | OK | Mani walks again and again, and the book shows only "Mani: exam paper". |
| open good | OK | Only Anu sends Guru, and the shops write "Guru: price list", or 203.0.113.9. |
| open bad | OK | Guru's book grows with room numbers and says "1 line", then "3 lines". Every thing has an AD. |
| rooms good | OK | The fourth room opens, the list gets a fourth line, and then green orders go there. No home stands on the road. |
| rooms bad | OK | The list shows the old places. Blue and yellow orders turn a room red and go home with a cross, pink is served. |
| share good | OK | The three rooms get the orders in turn, nobody is lost, and there is no line. |
| share bad | OK | One room takes, another waits in red, the line grows to 6 people, and then some leave with a red cross. |
| copies good | OK | One order goes to a room, then all copies come from the pile, and the rooms stay empty. |
| copies bad | OK | "No copy" at each order, all photos are different, and every order goes to the photo room. |
| lock good | OK | Old lock, change, new lock, and the three rooms work on. |
| lock bad | OK | The thief lights up for each open slip that goes in. On the road all boxes are closed. |
| try it | OK | 56 of 56 real clicks on Mani or the proxy worked, on laptop and phone, also on the road. In 1500 rows of three actions no message went away too fast by itself. The messages for both away, wrong doors, and Mani away with wrong doors fit the picture. |
| story | OK | One story from the hostel to the print shop. Each step follows from the one before, and the problem comes before the solution. |
| english | OK | Short sentences and easy words in steps, types, live messages, recap, quiz and notes. |
| tanglish | OK | I read all of it, also the new messages. It sounds like a friend, says the same as the English, and people get the respectful form. |
| facts | OK | Proxy kinds, HTTPS through a tunnel, X-Forwarded-For, TLS termination and caching are right. |
| code | OK | The Node.js sample ran as a copy on localhost, together with the JavaScript sample: 200, 404, 405 and 502 as the notes say. C# and Angular were only read. NGINX and Squid were checked in their documentation, and the comment about NAT is right now. |

## Problems

1. **named bad and gate good, phone, Shop view.** In the room of Charu her hair covers the right part of the last letter of the name "Charu". It is there in the first picture, and always while she is at home: about 40% of the time in `named` bad and 63% in `gate` good. It happens where four rooms stand side by side (`room` in `places.js`, `Hostel` in `Stage.jsx`), at 320 and 360 pixels. Rule: a label must not lie under or on something else.
