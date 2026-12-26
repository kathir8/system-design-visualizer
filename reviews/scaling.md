# Review of scaling

Version: 7dc9ea2193

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | One tank with one tap, one person at the tap. The line grows and grows, with sad faces, and only 3 or 4 pots are done in 10 seconds. The same with requests in Computer view, wide and phone. |
| step 2 | OK | One wide tank with four taps in the same place, 2 to 4 taps in use, nobody waits long. |
| step 3 | OK | The widest tank, 6 of 6 taps in use all the time, and still 15 to 26 people wait. The number Waiting is red, and sad faces come later. The Tanglish text for Computer now says vilaiyum for price. |
| step 4 | OK | The tank is grey with a crack and the word Closed, 0 of 0 taps, nobody fills. The line grows to 9 to 14, and gets shorter when the tank opens again. |
| step 5 | OK | Three tanks with five taps, the helper points to all of them, the time in line is 0.0s, 34 or 35 done. |
| step 6 | OK | Tank 2 closes, its people walk over to Tank 1 and Tank 3. After that 8 to 10 of 10 taps are in use, 34 to 36 done, at most 1 waits. |
| step 7 | OK | Two tanks, each with its own book. Home 2 and Home 5 carry one full pot, go to the other tank, and get a tick there too. Both books show 2 and 5. |
| step 8 | OK | One book between the tanks, joined with lines. The second try of Home 2 and Home 5 gets a red ring in the book and a red cross, and the second pot stays empty. |
| step 9 | OK | One tank and three free places, then four tanks before the crowd, then the sign Temple festival or Exam results with 42 or 43 done, then one tank again. Nobody waits. |
| up good | OK | One tank with four taps and one book. Home 2 and Home 5 get a red ring and a cross. |
| up bad | OK | The only tank is closed with a crack, all taps are grey, nobody fills, 0 done, and the line of sad people grows. |
| out good | OK | Two tanks and two free places, then four tanks. No tank closes, at most 2 waited when I looked, the time in line is at most 1.1s, 41 to 45 done. |
| out bad | OK | One drum stands under one tap and fills slowly, and most of the other taps are free. The same with one big job in Computer view. |
| both good | OK | Tank 2 closes with a crack, its people walk to Tank 1, and 5 or 6 of 6 taps are enough. The time in line is at most 1.2s, 20 done. |
| both bad | OK | The sign says Rain or Night, like the text. Three big tanks, 0 to 2 of 18 taps in use, 4 or 5 done. |
| job good | OK | Pots and tubs have their own tank. A tub fills slowly, and nobody with a pot stands behind a tub. |
| job bad | OK | The sign says Washing day or End of the month. 10 to 19 tubs wait, and the tank for pots has 2 or 3 free taps. |
| street good | OK | Each street has its own tank and a small book. Home 2 and Home 5 come back to the same tank and get a red ring and a cross. |
| street bad | OK | The sign says Wedding: Street 1 or Famous user: Group 1. 10 to 15 people wait at Street 1, and the other two tanks have free taps. |
| try it | OK | The words about the line from before do not come back any more. In the simulation 0 of 1000 clicks near the moment the line is empty brought them back, and in two tries on the real page, Shop and Computer, a second tank at Waiting 0 gave the right message at once. With taps that are only just enough the words stay about 50 seconds, but now they speak of the line, and there is still a line. Once the line is empty they go within 3 to 4 seconds. More than 900 random learners: no good message beside a red face or a red number, nobody kept at a broken tank, the number done is always right. No errors in the console. The live message, the numbers and the buttons follow the view. |
| story | OK | One water shop from start to end. The problem comes first, then the bigger tank, its limit, more tanks, the book problem, one book, and the festival. Every step follows from the one before. |
| english | OK | Short and simple sentences in all steps, types, messages, recap, notes and quiz. The new message is clear: "Now there are enough taps. But the line from before is still there, and it takes a while to get short." |
| tanglish | OK | Both sentences about the price now say vilaiyum, in step 3 and in A bigger tank. The new message sounds natural: "Aana munnadi irundha line innum iruku, adhu koraya konjam neram aagum." People get respectful forms and machines do not. |
| facts | OK | Cores, vertical and horizontal scaling, single point of failure, load balancer, shared store and sharding are right. The m7i sizes with 2, 4 and 8 vCPUs are right, and Terraform stops the server to change its type. |
| code | OK | Samples and notes did not change since my first review of this topic. There I ran the frontend JavaScript with Node.js and with C# on this computer only, with a small test store: first 201, then 409, only 1 of 20 requests at once gets the coupon, and a clear answer when the store is down. Angular, Kubernetes and Terraform were only read, not run. All notes describe the lines they point to. |
