# Review of proxy

Version: 52a12897b5

Second round after the fixes B3, B4, L33 and L34, in the running page at 320x640, 360x740, 740x360, 768x1024 and 1366x768, in both views and both languages.

Pause and Restart on phones (B3) are good now. They stand in the bar between Back and Next, 50 to 52 px wide and 52 px high, and cover nothing. In all 9 steps the picture and the whole heading are above the bar: at 320 the heading ends at 566 and the bar starts at 572, at 360 it is 646 and 668. At 740x360 they stand above the picture, beside the view switch.

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Each student walks alone, and each book gets a red line only after that. |
| step 2 | OK | Only Mani crosses the road, and every line says "Mani" or 192.0.2.5. |
| step 3 | OK | A game slip comes back with a red "no", the game book stays empty, and the other slips are served. |
| step 4 | OK | B4 is fixed: "Payments" ends 11.8 px before its arrow at 320, 14.2 at 360, and 13.7 before "Address 2" at 1366. Blue and yellow orders go to the wrong door and home with a red cross. |
| step 5 | OK | The list lights up and changes with the rooms, nobody fails, and "Payments" keeps 16 px or more before and after the change. |
| step 6 | OK | Boxes are closed on the road, open behind the desk and closed again on the way out. |
| step 7 | OK | One box, two proxies, and the paper "To / From" fits each part of the way. |
| step 8 | OK | The desk is empty and people go home with red crosses, then Latha works, then Selvi. |
| step 9 | OK | Eleven people, one desk, all three rooms busy, and nobody fails. |
| named good | OK | Only Anu's slips reach the game shop, and the other slips are served. |
| named bad | OK | Dev walks around Mani, and the books show "Room 4" in red, also at the game shop. All names are free on the phone. |
| gate good | OK | All four go through Mani at the only gate, and every line in the books says Mani. |
| gate bad | OK | Closed boxes with the red mark pass Mani, and chips arrive in the rooms. |
| closed good | OK | The box is closed on the whole way and open only at the shop. |
| closed bad | OK | Mani walks again and again, and the book fills with "Mani: exam paper". |
| open good | OK | Only Anu sends Guru, and the shops write "Guru: price list" or 203.0.113.9. |
| open bad | OK | Guru's book grows from 1 line to 14 lines, and every thing that comes back has an AD. |
| rooms good | OK | The fourth room opens, the list gets a fourth line and lights up, and then green orders go there. |
| rooms bad | OK | The list shows the old places. Blue and yellow go home with a cross, pink is served. |
| share good | OK | The three rooms get the orders in turn, and no line grows. |
| share bad | OK | One room takes, another waits in red, the line grows to 6, and then somebody leaves with a red cross. |
| copies good | OK | After the first order all copies come from the pile, and the rooms stay empty. |
| copies bad | OK | "No copy" shows at an order, all photos are different, and every order goes to the photo room. |
| lock good | OK | Old lock, new lock at the desk, and the three rooms work on. |
| lock bad | OK | The thief lights up when an open slip goes past him. On the road all boxes are closed. |
| try it | WRONG | The two messages are right now: "deskEmpty" offers only the tap, and "wrongDoors" names the exact switches. Neither is cut at 320, 360 or 1366. But on a phone, a tap on Selvi or on the reverse proxy leaves a black frame of the browser in the picture until the learner taps something else. Its left line runs through the words of "Selvi's list" and "Settings". It was there before these fixes, and the first round missed it. |
| story | OK | One story from the hostel to the print shop. The problem comes before the solution, and no step contradicts another. |
| english | OK | Easy words and short sentences, also in the two new messages. The names of the switches are the same as on the page. |
| tanglish | OK | It sounds like a friend and says the same as the English, also in the two new messages. |
| facts | OK | Proxy kinds, HTTPS through a tunnel, X-Forwarded-For, TLS termination and caching are right. |
| code | OK | The Node.js sample ran as a copy on localhost with the JavaScript sample: 200, 404, 405 and 502 as the notes say. C# and Angular were only read. NGINX and Squid were only checked in their documentation. |
