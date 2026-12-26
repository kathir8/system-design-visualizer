# Review of api-styles

Version: 48e2199db3

| What | Result | What I saw |
|---|---|---|
| step 1 | OK | A bell, a slip and a call. People use the wrong one, come back with a red cross and "Wrong way!", and walk again. Computer view shows Error 404. Only Tanglish words changed since the last full review, so its measured result stays. |
| step 2 | OK | All counters look the same, people walk once and bring a packed set of four, and nobody has a red cross. Only Tanglish words changed since the last full review, so its measured result stays. |
| step 3 | OK | One thing lies on the table of the home and three grey ones lie in the red box, in both views and on the phone. Only Tanglish words changed since the last full review, so its measured result stays. |
| step 4 | OK | Each home collects a book, a pen and a colour box one after the other, with "1 of 3" and "2 of 3", and nine grey things at the end. Only Tanglish words changed since the last full review, so its measured result stays. |
| step 5 | OK | One counter, a small list, and the worker counts to 3. The bag has just these three things, and there is no red box. Only Tanglish words changed since the last full review, so its measured result stays. |
| step 6 | OK | The table shows "11 of 14" while two others stand in the line, one of them sad. The requests in Computer view wait in the same way. Only Tanglish words changed since the last full review, so its measured result stays. |
| step 7 | OK | Above, the sentence is written line by line. Below, P20 or 08 02 10 14 flies. After 70 s there are 21 orders done below and 11 above. "Ella name-aiyum ezhudhi text-a anuppudhu" fits the names "item" and "count" in the text above. Only Tanglish words changed since the last full review, so its measured result stays. |
| step 8 | OK | One home brings a set, the other a list, and codes such as B4, P1 and C1 go to the store room, or 08 01 10 04 in Computer view. Only Tanglish words changed since the last full review, so its measured result stays. |
| rest good | OK | Three homes take a set of four books with one walk, and no red box appears. Only Tanglish words changed since the last full review, so its measured result stays. |
| rest bad | OK | Every home walks three times, and nine grey things lie in its red box. Only Tanglish words changed since the last full review, so its measured result stays. |
| graphql good | OK | The bags hold one, two or three things, just as the lists ask, and nothing grey is left over. Only Tanglish words changed since the last full review, so its measured result stays. |
| graphql bad | OK | The worker picks the same four books again and again. I measured 8 runs of 150 s: after the first 8 s there was always somebody in the line, so "eppovum" is true too. Only Tanglish words changed since the last full review, so its measured result stays. |
| grpc good | OK | Two shops and one store room, with several codes and parcels on the wire at once, and 68 orders done for each after 70 s. Only Tanglish words changed since the last full review, so its measured result stays. |
| grpc bad | OK | Home 1 and Home 2 walk with a question mark and end with "Not understood". Only the shop with the blue roof gets its set. In Computer view it is "Call failed". Only Tanglish words changed since the last full review, so its measured result stays. |
| soap good | OK | The lines get green ticks. School 3 has an empty circle and gets "No stamp", and the others get their books. Only Tanglish words changed since the last full review, so its measured result stays. |
| soap bad | OK | The whole form is ticked for one pen, and people stand in the line, some of them sad. In 8 runs of 150 s the line was never empty after the first 8 s. Only Tanglish words changed since the last full review, so its measured result stays. |
| try it | OK | The first message, three walks and too many things, fits the picture and the number 9. I did not click through the settings again. Only Tanglish words changed since the last full review, so its measured result stays. |
| story | OK | One school shop from the first to the last step, first the trouble and then the fix. I read it all again and agree with the last review. |
| english | OK | A script compared the old and the new files: everything except the Tanglish is exactly the same. I read the English again and found nothing wrong. |
| tanglish | OK | I read every Tanglish line of the three text files. The new sentences about gRPC in the recap and in notes.js sound natural and mean the same as the English. The mistake from my last look is gone: in the note for "clusterIP: None" the caller is now "call pannura program", with "paakkum" and "adhuve", so a machine no longer gets the form for people. "Ella name-aiyum" in step 7 is clear. "Per" is only used for people, and headings, labels and the quiz are English. |
| facts | OK | No fact changed. The new line about gRPC is right for the sample: the store room is not in the list of open doors, so only our own servers reach it. I did not open the official pages again. |
| code | OK | No sample and no English note changed, and the notes still point to their lines in the tests. I did not run the samples again, and no DevOps sample was run. |
