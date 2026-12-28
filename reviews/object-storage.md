# Review of object-storage

Version: 75cb8ce535

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Paintings are glued into the thick register, and it gets thicker. While somebody turns the pages the others wait, and the line grows. Both views, 320, 360 and 1366. |
| step 2 | WRONG | Two rooms with their own cupboard. "Not here" comes, and people leave with a red cross. But the words say that the register has a line for each painting, and on a phone "Ravi: kite" disappears from the register when the fifth painting comes, while the kite still lies in the cupboard. |
| step 3 | WRONG | Phone, both views: six paintings, but the register draws only the last 4 lines, with no sign of more. "Ravi: kite" and "Anu: fish" are missing. In 28 seconds, 2 of the 7 paintings looked up in the register have no line there, so nothing turns yellow. The helper still finds the fish. |
| step 4 | OK | The cabinet gets full, the bigger one comes, and all paintings are carried over while people wait. The register draws only the last 4 lines on a phone and the last 8 on a laptop, of 16. See step 3. |
| step 5 | WRONG | Phone, both views: at about 19 seconds a person has the copy of boat-17 in the hand, but the register shows only kite-19 to flower-22. The step says that the register keeps the name. 1 of 5 look-ups has no line. The flying copy is short and hides nothing that matters. |
| step 6 | WRONG | Shop view on 320 and 360: the name "Mala" is fully behind her wish bubble the whole time that she waits (13 of 44 seconds). She is the person of this step. Small thing: in Computer view the frame of the old picture cuts through the bottom of "version 1". |
| step 7 | WRONG | The slips, the four windows and the old slip that is refused are right. But on a phone the register draws 4 of 6 lines, and 1 of 4 look-ups has no line. |
| step 8 | OK | One building turns red and its paintings get a cross, and people still get copies from the other two. The new copies come back. On a phone the register draws 4 of 7 lines. See step 3. |
| step 9 | OK | Paintings, tickets and videos come to the shelves, the rooms stay calm and shelves are added. The register draws the last 4 or 8 of 14 lines. See step 3. |
| block good | OK | The line goes to one numbered box, and only that page changes. The people are served at once. |
| block bad | OK | The wall is there, room 2 has to ask room 1, and both lines grow. |
| file good | OK | Both rooms write in the same list, one line after the other, and both see all lines. |
| file bad | WRONG | Phone, both views: the register shows 4 of 6 lines the whole time. "Sam: elephant" and "Ravi: kite" are missing, but people ask for them. 4 of 12 look-ups have no line. The slow walk through the folders and the long lines are right. |
| object good | OK | Many phones at four windows, no long line, and a new shelf comes. On a phone the list drops its oldest names late in the loop. |
| object bad | OK | The whole diary is carried in and out for each new line, and the lines that wait grow from 0 to more than 10. |
| hot good | OK | Many copies, only rent and paper are paid, and there is no fee. |
| hot bad | OK | Dusty paintings that nobody takes, and the paid coins grow each month. |
| cool good | OK | The paid bar stays far below the front shelf bar. |
| cool bad | OK | The fee coins grow, and the paid number passes the grey one and turns red. A flying copy touches the shelf label for less than a second. |
| cold good | OK | Closed boxes, very few coins, and nobody asks. |
| cold bad | OK | People get "Come tomorrow" and leave with a red cross. The box comes up when it is too late. |
| rule good | OK | The paintings move down by themselves while Leela drinks tea. The rent of a month stays at about 15 while the grey bar grows. |
| rule bad | OK | On Grandparents' Day the asked paintings are in the cellar, and grandparents leave with nothing. |
| try it | WRONG | 1. One cabinet, 1 person, then the mice: the message says for about 20 of 60 seconds "it lies in the cupboard of the other room. Try one cabinet for both". The cabinet is already chosen, there is no cupboard, and the mice ate the painting. It also comes for the cupboards after the mice. 2. Cupboards, 1 to 3 people, 0 new: a green "So far everybody was sent to the right room" stands above "Went home with nothing 1", and later 8. 3. Cabinet full, then new paintings to 0: a green message says "bring more paintings" beside "Free places 0", with the sign "Full" still in the picture. |
| story | OK | One story in one art shop with the same people. The problem comes first, and each step follows from the one before. |
| english | OK | Short and simple. No shop word in Computer view and no computer word in Shop view. |
| tanglish | OK | Sounds like a friend. People get the respectful form, machines do not. |
| facts | OK | Compared with the AWS, Kubernetes, Terraform and .NET documentation: keys, versions, signed links, storage classes, waiting time of the archive, and lifecycle rules. |
| code | OK | Node.js and JavaScript ran together on localhost: save, show, wrong link 403, old link 403, new link, wrong type 415, unknown key 404. Angular, C#, Terraform and Kubernetes never ran. I read them line by line and compared them with the documentation. |
