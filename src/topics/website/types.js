// Every way to make a page, taught with a good day and a bad day.
// `name` and `tech` are always English. Code for each type lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
export const typesIntro = {
  title: 'One page, three ways to make it',
  text: {
    en: 'Some pages are the same for everyone, such as a price list. Some are different for each person, such as “Where is my order?”. Some change all the time while you look at them. One way of making pages does not suit all of these. That is why there are different types. Pick one, and see its good day and its bad day.',
    ta: 'Sila page ellarukum onnu thaan, price list madhiri. Sila page ovvorutharukum vera, “En order enga?” madhiri. Sila page nee paathutu irukum bodhe maarite irukum. Ellathukum ore vazhi set aagadhu. Adhanala thaan vera vera type iruku. Onna select panni, adhoda nalla naal, ketta naal rendaiyum paaru.',
  },
}

export const typeGroups = [
  {
    title: 'Who makes the page, and when?',
    types: [
      {
        id: 'ready', name: 'One paper for everyone', tech: 'Static website',
        good: {
          sim: { visitors: 4, every: 2.2 },
          shop: {
            en: 'The price list is printed in the morning. Whoever asks gets the same paper at once. The shop has nothing to write, so nobody waits.',
            ta: 'Kaalaila-ye price list print panniyachu. Yaar kettalum adhe paper-a udane kuduthuduvanga. Ezhudha onnum illa, so yaarum wait panna vendam.',
          },
          computer: {
            en: 'The page is a finished file. Whoever asks gets the same file at once. The server has nothing to work out, so the page opens quickly.',
            ta: 'Page munnadiye ready-ana oru file. Yaar kettalum adhe file udane pogum. Server yosikka onnum illa, so page fast-a open aagum.',
          },
        },
        bad: {
          sim: { visitors: 4, every: 2.2, wantsOwn: true },
          shop: {
            en: 'Today people ask, “Where is my order?” The shop has only one printed paper, so everyone gets the price list again. It comes quickly, but it does not help.',
            ta: 'Innaiku ellarum “En order enga?” nu kekkuranga. Aana kadai la oru print paper thaan iruku, so marubadiyum price list thaan kidaikudhu. Fast-a varudhu, aana use illa.',
          },
          computer: {
            en: 'Today each user asks, “Where is my order?” The server has only one finished file, so everyone gets the same page. It opens quickly, but it is not their answer.',
            ta: 'Innaiku ovvoru user-um “En order enga?” nu kekkuranga. Server kitta ore oru ready file thaan iruku, so ellarukum adhe page. Fast-a open aagudhu, aana avanga kettadhu adhu illa.',
          },
        },
        gain: {
          shop: { en: 'Very fast and cheap. One paper is enough for everybody.', ta: 'Romba fast, selavum kammi. Ore paper ellarukum podhum.' },
          computer: { en: 'Very fast and cheap to run. There is little that can break or be attacked.', ta: 'Romba fast, selavum kammi. Udaiyavo, attack pannavo perusa onnum illa.' },
        },
        cost: {
          shop: { en: 'It cannot answer a personal question. To change it, you must print it again.', ta: 'Personal kelvi-ku badhil solla mudiyadhu. Maathanum na, marubadiyum print pannanum.' },
          computer: { en: 'By itself it cannot show each user their own page. To change it, you must put a new file on the server.', ta: 'Adhuva ovvoru user-kum thani page kaata mudiyadhu. Maathanum na, server la pudhu file podanum.' },
        },
        when: {
          shop: { en: 'Everyone needs the same news, and it does not change every minute.', ta: 'Ellarukum ore vishayam, adhuvum nimishathuku nimisham maaradhu na.' },
          computer: { en: 'Every user should see the same page, and it does not change often.', ta: 'Ella user-um ore page paakanum, adhu adikadi maaradhu na.' },
        },
        real: {
          shop: { en: 'A bus timetable on the wall. One board, and everyone reads the same times.', ta: 'Bus stand la irukura time table. Oru board thaan, ellarum adhe time-a paapanga.' },
          computer: { en: 'A hotel menu that opens with a QR code, a school page, or a company page that rarely changes.', ta: 'QR code scan panna open aagura hotel menu, school page, illana adikadi maaradha company page.' },
        },
      },
      {
        id: 'fresh', name: 'Written fresh for you', tech: 'Dynamic website (server-side rendering)',
        good: {
          sim: { visitors: 3, every: 3, own: true, wantsOwn: true, work: 0.5 },
          shop: {
            en: 'You ask, “Where is my order?” The owner opens the order book, writes a paper for you and sends it. Look at the number on each paper: everyone gets their own.',
            ta: '“En order enga?” nu kekkura. Owner order book-a paathu, unakunu oru paper ezhudhi anuppuvaanga. Ovvoru paper la irukura number-a paaru: avangavangaluku avanga order.',
          },
          computer: {
            en: 'You ask, “Where is my order?” The server looks up your order, makes a page for you and sends it. Look at the number on each screen: everyone gets their own page.',
            ta: '“En order enga?” nu kekkura. Server un order-a thedi, unakunu oru page senju anuppum. Ovvoru screen la irukura number-a paaru: avangavangaluku avanga page.',
          },
        },
        bad: {
          sim: { visitors: 4, every: 0.3, own: true, wantsOwn: true, work: 1.6, newPhones: true },
          shop: {
            en: 'On a festival day everyone asks at the same time. Each paper is written by hand, so a line forms and everyone waits.',
            ta: 'Deepavali naal, ellarum ore nerathula kekkuranga. Ovvoru paper-um kaiyala ezhudhanum. So line nikkudhu, ellarum wait pannuranga.',
          },
          computer: {
            en: 'On a sale day everyone asks at the same time. The server must make each page, so everyone waits and pages open slowly.',
            ta: 'Sale naal, ellarum ore nerathula kekkuranga. Server ovvoru page-aiyum seiyanum. So ellarum wait pannanum, page slow-a open aagudhu.',
          },
        },
        gain: {
          shop: { en: 'Each person gets their own answer, and it is always the latest.', ta: 'Ovvorutharukum avanga badhil kidaikum, adhuvum eppovum latest.' },
          computer: { en: 'Each user gets their own page, with the latest details.', ta: 'Ovvoru user-kum avanga page, latest details oda varum.' },
        },
        cost: {
          shop: { en: 'Someone must write every paper. A big crowd means more work and more waiting.', ta: 'Ovvoru paper-aiyum oruthar ezhudhanum. Koottam adhigam na, velaiyum adhigam, wait-um adhigam.' },
          computer: { en: 'The server works for every page. A big crowd needs more servers, or saved copies of pages.', ta: 'Ovvoru page-kum server vela seiyanum. Koottam adhigam na, innum niraya server, illana save panna copy venum.' },
        },
        when: {
          shop: { en: 'The answer is different for each person, or changes many times a day.', ta: 'Badhil aalukku aal maarum, illana oru naal la pala thadava maarum na.' },
          computer: { en: 'The page is different for each user, or its details change often.', ta: 'Page user-ku user maarum, illana details adikadi maarum na.' },
        },
        real: {
          shop: { en: 'A bank passbook. The clerk prints your own entries for you, not the same paper for everyone.', ta: 'Bank passbook. Un entries-a thaan unaku print panni tharuvanga, ellarukum ore paper illa.' },
          computer: { en: 'Train ticket status, your electricity bill page, and the order page of many online stores.', ta: 'Train ticket status, un current bill page, niraya online store oda order page.' },
        },
      },
      {
        id: 'app', name: 'Frame once, then small notes', tech: 'Single-page app (client-side rendering)',
        good: {
          sim: { visitors: 3, every: 1.8, parts: ['frame', 'note'], keepFirst: true, own: true, wantsOwn: true, heavy: 2.4, events: [{ at: 8, newHome: 0 }, { at: 16, newHome: 1 }, { at: 24, newHome: 2 }], loop: 24 },
          shop: {
            en: 'The first time, the shop sends a big empty frame to your home. After that it sends only a small note, and you put it in the frame. The first time is slow. Every time after that is quick. A new home starts with the frame again.',
            ta: 'Mudhal thadava, kadai oru periya kaali frame-a un veetuku anuppum. Adhuku apram chinna note mattum varum, nee adha frame la vechuppa. Mudhal thadava slow, apram ellam fast. Pudhu veedu na, marubadiyum frame-la irundhu aarambam.',
          },
          computer: {
            en: 'The first time, the server sends a big program, and your browser keeps it. After that the browser asks only for the new details and puts them on the page itself. The first time is slow. Every time after that is quick. A new phone starts with the program again.',
            ta: 'Mudhal thadava, server oru periya program anuppum, browser adha vechukum. Adhuku apram pudhu details mattum kettu, browser-e page la podum. Mudhal thadava slow, apram ellam fast. Pudhu phone na, marubadiyum program-la irundhu aarambam.',
          },
        },
        bad: {
          sim: { visitors: 3, every: 1, parts: ['frame', 'note'], keepFirst: true, own: true, wantsOwn: true, heavy: 6, newPhones: true },
          shop: {
            en: 'Today every home is a new customer, and the road is bad. The big frame takes a long time to come. Until then the wall is empty.',
            ta: 'Innaiku ellarum pudhu customer, road-um mosam. Periya frame vandhu sera romba neram aagudhu. Adhu varaikum suvaru kaali.',
          },
          computer: {
            en: 'Today every user is new, and the internet is slow. The program takes a long time to come. Until then the screen is empty.',
            ta: 'Innaiku ellarum pudhu user, internet-um slow. Program vandhu sera romba neram aagudhu. Adhu varaikum screen kaali.',
          },
        },
        gain: {
          shop: { en: 'After the first time, only small notes travel, so changes come quickly.', ta: 'Mudhal thadavaiku apram, chinna note mattum thaan varum. So maatram ellam fast-a therium.' },
          computer: { en: 'After the first time, only small details travel. The new part changes, and the rest of the page stays.', ta: 'Mudhal thadavaiku apram, chinna details mattum thaan varum. Pudhu vishayam mattum maarum, page la matha ellam appadiye irukum.' },
        },
        cost: {
          shop: { en: 'The first time is slow, and you do some of the work at home.', ta: 'Mudhal thadava slow. Konjam vela nee veetla seiyanum.' },
          computer: { en: 'The first opening can be slow, and the phone must do more work. Search engines may also find it harder to read.', ta: 'Mudhal thadava open aaga slow-a irukalam, phone-kum vela adhigam. Search engine padikavum konjam kashtama irukalam.' },
        },
        when: {
          shop: { en: 'The same person asks again and again, and only a small thing changes each time.', ta: 'Adhe aal thirumba thirumba kekkuranga, ovvoru thadavaiyum chinna vishayam thaan maarudhu na.' },
          computer: { en: 'People stay for a long time and tap many things, and only small details change.', ta: 'User romba neram irundhu niraya tap pannuvanga, chinna details mattum maarum na.' },
        },
        real: {
          shop: { en: 'A cricket scoreboard. The board stays, and only the numbers are changed.', ta: 'Cricket scoreboard. Board appadiye irukum, number mattum maathuvanga.' },
          computer: { en: 'Email in the browser, online maps and chat pages. You choose another email, and only the message changes. The rest of the page stays.', ta: 'Browser la email, online map, chat page. Vera email-a select panna, andha message mattum thaan maarum. Page la matha ellam appadiye irukum.' },
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
