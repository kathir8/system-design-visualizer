# Review of index

Version: 66dba53fc5

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Five books. The magnifier passes all five for each person, the answer comes quickly and nobody waits long, as the words say. |
| step 2 | OK | Twenty books in no order. All twenty get looked at, a line of five stands at the desk, and a person leaves with a red face. |
| step 3 | OK | The notebook with titles in ABC order is written, the number leads to the place on the shelf, and the line is gone. |
| step 4 | OK | Front page, one page, one book: three looks. The other pages are marked as closed or not read. |
| step 5 | OK | People ask for a writer, the titles notebook stays closed and all twenty are looked at. Then the writers notebook is written and it is quick again. |
| step 6 | OK | Each new book is written in three places: the shelf and both notebooks. The others wait meanwhile. |
| step 7 | OK | Fourteen story books: with the notebook 28 looks (14 x 2), then the notebook stays closed and one walk needs twenty. |
| step 8 | OK | Titles and writers are asked in turn, one of the two notebooks always opens, and the line stays at two or three. |
| sorted good | OK | "₹10 to ₹30" opens one page, the lines 10, 20, 30 stand one after the other, and Goat, Boat and Kite are taken. |
| sorted bad | OK | "Ends with er": no page of the notebook opens, and the magnifier goes over all twenty books. |
| hash good | OK | One drawer of eight opens (Sun: drawer 6), then one book: two looks. |
| hash bad | OK | "All titles from K to M": all drawers stay closed, and all twenty books are looked at. |
| words good | OK | "cake" stands beside 2, 9, 12, 18, and only these four books are taken. |
| words bad | OK | A new book is put on the shelf and written beside five words, counted up to 6, while three or four people wait. |
| clustered good | OK | The racks are in ABC order. For F to J one rack is used: Fish, Goat, House, Ink, Jug, side by side. |
| clustered bad | OK | Rack K-O is full, half of it moves to the empty rack, the boards change to K-L and M-O, then Leaf gets its place while four people wait. |
| composite good | OK | "By Kumar, up to ₹50": the page Kumar opens and the two lines on top fit. |
| composite bad | OK | "Up to ₹60": the lines that fit are marked red on different pages, and all twenty books are looked at. |
| covering good | OK | The price stands in the notebook. Two looks, and no book on the shelf is touched. |
| covering bad | OK | Each new price is written on the book and in the notebook ("Writing 2"), and the next people wait. |
| try it | OK | The three old cases on the page: after the crowd gets smaller, "Some people waited too long and gave up, or will give up soon." stands for about 14 seconds, then one green message stays. In 800 random runs with my own numbers, 2 had a message that was gone in less than 3 seconds, and 1 had a green message that was not true for a moment; none of these came on a usual way of trying. The new message fits at 320, 360 and 1366 px in both languages and both views, and the picture moves smoothly on a slower processor. |
| story | OK | One book shop with Nila from start to end. The trouble comes before the notebook, and each step has one idea. |
| english | OK | Short sentences and easy words. The corrected notes say F, G, H, I and J, and "takes half a second or longer". |
| tanglish | OK | Same meaning and same numbers as the English, also in the two corrected notes. It sounds like a friend talking. |
| facts | OK | The range starts at F and stops before K: Fish and Jug are in, Eagle and Kite are not. The PostgreSQL documentation says that log_min_duration_statement writes down a statement that ran for at least that time. |
| code | OK | Each note was read beside its line in every sample. Frontend and backend use the same addresses. Nothing was run: Node.js needs the package pg and a database, and C#, SQL and Docker Compose were only read. |
