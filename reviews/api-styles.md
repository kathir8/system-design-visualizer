# Review of api-styles

Version: 3e247a686f

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Three counters with a bell, a slip and a call. Everyone comes back once with nothing, walks again and then gets a set. In Computer view it is the 404. Nobody leaves the picture at the top any more, measured for 100 seconds and in the browser. |
| step 2 | OK | All counters look the same, every person walks once and gets a packed set of four. Sent back stays 0. The way home of Home 1 is now fully inside the wide picture. |
| step 3 | OK | Each home needs one thing and four come. The other three lie grey in the red box, and the number Not needed grows by three for each order. |
| step 4 | OK | Each home visits Books, Pens and Colours, one after the other, so three trips and nine extra things for each order. All people stay inside the picture on the way back. |
| step 5 | OK | One counter, a person with a small list, and the worker puts just the three things on the table. One trip, extra stays 0, and nobody looks sad. |
| step 6 | OK | Home 3 brings the long list, the table counts up to 14, and the others stand behind it with sad faces after a while. The requests in Computer view wait in the same way. |
| step 7 | OK | Above, the full sentence is written line by line and read slowly. Below, P20 or 08 02 10 14 flies and many more orders are done: 21 against 11 after 70 seconds. |
| step 8 | OK | A set of books and a list at two counters. After each sale the store room gets a code for just the sold things: B4, P1, C1, or 08 01 10 04 in Computer view, and the same things come back. Readable at 1366 and 360 wide. |
| rest good | OK | Three homes take packed book sets with one trip each and nothing extra. The returning person is inside the picture and does not walk over the arriving one in the wide picture. |
| rest bad | OK | Every home walks three times and nine things that nobody needs lie in the red box. All of it stays inside the picture now. |
| graphql good | OK | The homes ask for one, three and two things with a list, walk once and get just that. Not needed stays 0 and nobody is sad. |
| graphql bad | OK | The worker picks the same four books again for each list, and after the start there is always somebody in the line. Sad faces come when the waiting is long. |
| grpc good | OK | Two shops and one store room. Often more than one note is on the wire, and the new text gives just this as the reason why many orders get done. |
| grpc bad | OK | Home 1 and Home 2 walk with a question mark, are not understood and come home with nothing. Only the shop with the blue roof gets its set. In Computer view the two web pages show Call failed. |
| soap good | OK | Every line of the form gets a green tick. School 3 has an empty circle in place of the stamp, sees No stamp and goes home with nothing. The other two get their books. |
| soap bad | OK | Each school wants one small thing, but the worker ticks the whole long form, so people always stand in the line and some faces are sad. |
| try it | OK | All settings ran for 100 seconds, and 30 changes of style with a switch set before. After each change the numbers and the message are the same as from a clean start. The first try costs 2 trips, or 6 for One of each. |
| story | OK | One school shop from the first to the last step, first the trouble, then the fix, and each step follows from the one before. June and the school opening fit daily life in India. |
| english | OK | Short and simple sentences. The new messages say only what the picture shows: one quick trip for ready sets, and the others do not wait long with the limit. |
| tanglish | OK | Sounds like a friend talking. The three corrected words read well, and Tamil script and Tanglish labels do not appear. Workers and customers get the respectful form. |
| facts | OK | REST is now usually, not always, for strangers. Many calls on one HTTP/2 connection, the bytes of the protobuf message, 404, gRPC-Web and WSDL are all right. |
| code | OK | The module name for AddTypes is set in the file and explained, the Kubernetes note says /books and everything below it, and http2 on names NGINX 1.25.1. The samples use the same addresses. |
