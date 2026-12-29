# Review of api

Version: 93734344db

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | Homes walk into the back room, the boxes get red edges in a wrong order, and most of them go home with a cross. The apps do the same with the data. |
| step 2 | OK | One window with a worker and a board with three lines. Each home gets a number, a place or a price, and nobody goes inside. |
| step 3 | OK | The board has three columns, and the part in use lights up. The home gives No. 3 and gets Erode. The computer view shows GET /parcels/{no} with no and place, exactly the endpoint that the new words name. |
| step 4 | OK | Home 1 comes without an address and is sent back, Home 2 asks for a cake that is not on the board. The phones get 400 and 404, and Phone 1 then gets a number. The boxes stay in order. |
| step 5 | OK | The worker changes to a machine, and the old program to a new one. The board stays the same and everybody still gets answers. |
| step 6 | OK | The board asks for a PIN, Homes 1 and 2 are sent away and Home 3 with the PIN gets a number. Then an old and a new line, or v1 and v2, stand side by side and all get answers. |
| step 7 | OK | One home sends three people to three windows and gets flowers, hall and parcel. The phone gets map, weather and bus. |
| open good | OK | Four homes come without any card, and each gets an answer. |
| open bad | OK | Home 3 fills the line with its children, and Homes 1 and 2 stand between or behind them. The line has five or six people. |
| partner good | OK | The sweet shop and the book shop have a card and their own line in the bills. The stranger has none and is sent away, in the computer view with 401 No key. |
| partner bad | OK | The stranger holds the card of the sweet shop, and the bill of the sweet shop grows twice as fast as the one of the book shop. |
| private good | OK | When the board asks for a PIN, driver, packer and cashier all have it at the same moment, and nobody is sent away. |
| private bad | OK | The board says Nothing is written here. The new worker comes with a question mark and gets the red words Wrong guess, or 404 in the computer view. |
| composite good | OK | One person goes to the wedding planner, who asks three shops at the same time and gives one bag. The phone sends one request. |
| composite bad | OK | The flower shop says Slow today. Hall and parcel are already with the planner, but the home gets nothing until the flowers come. |
| try it | OK | I ran 600 rounds with changes of every setting at any moment. No message was false, too short to read or switching. The new message says that no app sends a PIN code and every app gets the error 400, and this is what happens. |
| story | OK | One courier shop from start to end, first with an open back room, then with a window and a board. Each step follows from the one before. |
| english | OK | I read all steps, types, messages, recap, quiz and code notes. The sentences are short, and API and endpoint are explained when they come. |
| tanglish | OK | All texts have the same meaning as the English. The type One trip for everything now says "Servers onnoda onnu fast-aana network la pesikum", so the servers talk to each other, as in the English. |
| facts | OK | Endpoint, 400, 401, 404, versions, open, partner, private and composite APIs, and the secret key that stays on the own server are correct. |
| code | OK | I ran a copy of the Node.js sample on this computer only. Both versions, the place, the price, the combined answer and the wrong requests gave 201, 200, 400 and 404 as the notes say. C#, the browser, Angular, OpenAPI and NGINX samples I only read with their notes. |
