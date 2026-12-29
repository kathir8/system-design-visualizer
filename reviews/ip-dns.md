# Review of ip-dns

Version: 0d1d99fdcd

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Four doors look the same, with a question mark instead of a number. People knock at one after another until they come home with a cake. The phones ask one server after another. |
| step 2 | OK | Each door has its number now. Everybody carries a 24 straight to Anbu Cakes and comes back with a cake, and the requests go straight to 203.0.113.24. |
| step 3 | OK | Home 2 carries a red 42 to the flower shop and always comes back with a cross. Homes 1 and 3 get their cake. The phones show the same. |
| step 4 | OK | A home calls, gets 24 from the desk, and only then goes out itself. The cake comes from the shop and never from the desk. |
| step 5 | OK | For each call the desk asks the market office, the street office and the list of Anbu, and the answers stand below each other. The computer view shows root, .com and name server. |
| step 6 | OK | The notebook has Door 24 with a bar that gets shorter. Calls get the number at once. When the bar is empty the note is gone, and the desk asks again only when the next call comes, as the new words say. |
| step 7 | OK | The shop is at Door 37 and its own list says 37, but the notebook has a red 24. People get nothing until the note is wiped and the next call makes the desk ask again. Then all find the shop. |
| step 8 | OK | Four homes want cakes, books and flowers, call the desk and reach the right shops. The words now say that they tell the name of the shop. |
| public good | OK | Three homes go to Door 24 on the street and each gets a cake. |
| public bad | OK | Three pranksters or red attackers stand in the line again and again, and the two real homes wait behind them. |
| private good | OK | Two workers inside the building get flour from Room 5. The stranger outside comes back with a cross. The phones on the Wi-Fi print, and the stranger gets nothing. |
| private bad | OK | Two other buildings also have a Room 5, and both friends come back with nothing. The worker inside has no problem. The new example says that each machine at home has its own private number behind one public number, which is right. |
| static good | OK | The days go from 1 to 15 and Anbu Cakes stays at Door 24. Every home gets its cake. |
| static bad | OK | Two shops both have Door 24. Some people come to the book shop and get nothing, others get their cake. |
| dynamic good | OK | The room or the 192.168.1 number of each guest or phone changes each day, and each of them still gets what it wants. |
| dynamic bad | OK | Anbu Cakes is at another door each day. People carry the number of the day before and always meet an empty door. |
| v4 good | OK | Short numbers, and each home reaches the shop it wants. |
| v4 bad | OK | The toy shop has the red words No number. Homes 2 and 3 look for it and get nothing, and Home 1 gets its cake. |
| v6 good | OK | Long numbers on all shops, also on the new toy shop, and everybody gets what they want. The servers show 2001:db8 addresses. |
| v6 bad | OK | Only Home 2 comes back with nothing. Home 3 reaches the same toy shop without a problem. |
| a good | OK | Three lines with a name and a door number, and each home finds its shop. |
| a bad | OK | One line says 37, two red lines still say 24. The homes with these two names meet an empty door. |
| cname good | OK | Two lines say "same as Anbu Cakes". The shop moves, one line changes to 37, and all three names still work. |
| cname bad | OK | The first line says removed. Every call comes back with a cross while the shop is open. |
| mx good | OK | One line for the shop and one for letters. The home gets a cake and both senders get a green tick. |
| mx bad | OK | The line for letters still names the old, closed post room. The home gets its cake, and both letters come back. |
| try it | OK | I ran 900 rounds with changes of every setting at any moment. No message was false, too short to read or switching. The hint now names the button "A saved number" exactly as the page does. |
| story | OK | One market with Anbu Cakes and the enquiry desk from start to end. A problem comes first, and each step follows from the one before. |
| english | OK | I read all steps, types, messages, recap, quiz and code notes. The sentences are short, and IP address, DNS, domain name, cache and TTL are explained when they come. |
| tanglish | OK | The same meaning and numbers as the English in every text. Step 8 and the live message now say kadai per, so nobody thinks that the people say their own name. |
| facts | OK | Root, .com and name server, TTL, private numbers behind one public number, IPv4 and IPv6, A, AAAA, CNAME and MX are correct. The example names and numbers are the ones kept for documentation. |
| code | OK | I ran a copy of the Node.js sample on this computer only. It gave 404 with the right messages for a name without an answer and for a wrong path. The 200 could not be tried, because this computer has no DNS. C#, the browser, Angular, Terraform and Kubernetes samples I only read with their notes. |
