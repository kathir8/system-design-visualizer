// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    sim: { servers: 1, rate: 0.7 },
    title: 'A small shop, a few customers',
    shop: {
      en: 'A shop has one billing counter. Only a few people come. Each person pays and leaves quickly.',
      ta: 'Oru kadai la ore oru billing counter iruku. Konjam per thaan varanga. Vandhanga, bill pottanga, kelambitanga. No tension.',
    },
    computer: {
      en: 'A website works the same way. Your phone asks for something. This is a request. A computer called a server sends back the answer.',
      ta: 'Website-um ippadi thaan. Un phone edhavadhu kekkum, adhu peru request. Adhuku badhil anuppura computer peru server.',
    },
  },
  {
    sim: { servers: 1, rate: 2.4 },
    title: 'Suddenly, a big crowd',
    shop: {
      en: 'It is festival time. Many people come together, but there is still only one counter. The line grows. Some people give up and leave.',
      ta: 'Deepavali time! Ellarum onna vandhutanga, aana counter innum onnu thaan. Line perusa aagudhu. Sila per kaduppu aagi kelambidranga.',
    },
    computer: {
      en: 'When too many requests come, one server cannot keep up. The website becomes slow. Some people see an error.',
      ta: 'Request romba adhigama vandha, oru server-aala samaalika mudiyadhu. Website slow aagidum. Sila perukku error varum.',
    },
  },
  {
    sim: { servers: 3, rate: 2.4 },
    title: 'More counters, same problem',
    shop: {
      en: 'The shop opens two more counters. But nobody tells the customers. Everyone still stands at Counter 1, and some give up and leave. The other two stay empty.',
      ta: 'Innum rendu counter open pannitanga. Aana customers kitta yaarum sollala. Ellarum Counter 1 laye nikkuranga, sila per kaduppu aagi kelambidranga. Matha rendum summa iruku!',
    },
    computer: {
      en: 'Adding servers is not enough. Every request still goes to Server 1, and some fail. Something must share the requests between them.',
      ta: 'Server add panna mattum podhadhu. Ella request-um innum Server 1 ku thaan pogudhu, sila fail aagudhu. Vara request-a pirichu anuppa edhavadhu venum.',
    },
  },
  {
    sim: { servers: 3, rate: 2.4, lb: true },
    title: 'A helper stands at the door',
    shop: {
      en: 'Now a helper stands at the door. “You go to 1. You go to 2. You go to 3.” Every counter gets equal work, and the line moves fast.',
      ta: 'Ippo vaasal la oru helper. “Nee 1 ku po. Nee 2 ku po. Nee 3 ku po.” Ella counter-kum samama vela, line-um fast-a pogudhu.',
    },
    computer: {
      en: 'This helper is the load balancer. Load means work. Balance means share it well. Giving requests one by one in turn is called round robin.',
      ta: 'Indha helper thaan load balancer. Load na vela. Balance na adha sariya pirikuradhu. Mura vechu onnu onna anuppuradhuku peru round robin.',
    },
  },
  {
    sim: { servers: 3, rate: 2.2, lb: true, slow: [1] },
    title: 'One counter is slow today',
    shop: {
      en: 'Counter 2 is slow today. The helper does not notice and keeps sending people there in turn. Only that line grows, and in the end some people leave.',
      ta: 'Counter 2 innaiku slow. Helper adha gavanikama mura padi anuppitte irukanga. Andha line mattum perusa aagudhu, kadaisila sila per kelambidranga.',
    },
    computer: {
      en: 'Round robin follows only the turn. It does not check how busy a server is. So a slow server gets more work than it can finish, and some requests fail.',
      ta: 'Round robin murai mattum thaan paakum. Server evlo busy nu paakadhu. So slow server-ku mudiyadha alavuku vela poidum, sila request fail aagum.',
    },
  },
  {
    sim: { servers: 3, rate: 2.2, lb: true, slow: [1], algo: 'shortest' },
    title: 'Send people to the shortest line',
    shop: {
      en: 'Now the helper looks first, and then sends each person to the shortest line. Counter 2 is still slow, but it gets fewer people. Nobody waits too long.',
      ta: 'Ippo helper mudhalla paapanga, apram endha line chinnadho anga anuppuvanga. Counter 2 innum slow thaan, aana anga kammi per thaan poranga. Yaarum romba neram wait panna vendam.',
    },
    computer: {
      en: 'This is called least connections. The load balancer picks the server that has the least work right now.',
      ta: 'Idhu peru least connections. Ippo endha server-ku vela kammiya iruko, anga load balancer anuppum.',
    },
  },
  {
    sim: {
      servers: 3, rate: 1.8, lb: true,
      events: [{ at: 2, crash: 1 }, { at: 14, recover: 1 }], loop: 17,
    },
    checks: true,
    title: 'A counter suddenly closes',
    shop: {
      en: 'Counter 2 closes without warning. For a moment the helper does not know, and the people sent there lose their turn. But the helper checks every counter again and again, sees it is closed, and stops sending people there. When it opens again, people go there again.',
      ta: 'Counter 2 sollama kollama close aagiduchu. Konja neram helper-ku adhu theriyala, so anga ponavanga turn poiduchu. Aana helper adikadi ella counter-aiyum check pannuvanga. Close nu therinja udane anga yaaraiyum anuppa maatanga. Thirumba open aana, marubadiyum anuppuvanga.',
    },
    computer: {
      en: 'This is a health check. Every few seconds the load balancer asks each server, “Are you OK?” No answer means no more requests. When the server is back, it gets work again.',
      ta: 'Idhu peru health check. Konja neram ku oru thadava load balancer “nee OK va?” nu kekkum. Badhil illana request anuppadhu. Server thirumba vandha, marubadiyum vela kudukum.',
    },
  },
  {
    sim: {
      servers: 3, rate: 1.8, lb: true, backup: true,
      events: [{ at: 2, lbDown: true }, { at: 14, lbBack: true }], loop: 17,
    },
    title: 'What if the helper is away?',
    shop: {
      en: 'Now everyone enters only through the helper. If the helper goes away, people are turned back at the door. So a big shop keeps a second helper ready. When the first one is away, the second one soon starts work. When the first one is back, the second one rests.',
      ta: 'Ippo ellarum helper moolama thaan ulla varanga. Avanga poitta, vaasal laye thirumbi poganum. Adhanala periya kadai la innoru helper ready-a iruppanga. Mudhal helper illana, konja nerathula rendavadhu helper vela aarambipanga. Mudhal helper thirumba vandha, rendavadhu helper rest edupanga.',
    },
    computer: {
      en: 'One part that can stop everything is called a single point of failure. So big websites run at least two load balancers. When one stops, a few requests fail, and then the other one takes over.',
      ta: 'Oru part ninnu pona ellame ninnudum na, adhu peru single point of failure. Adhanala periya website ellam kammiyadhu rendu load balancer vechirukum. Onnu ninna, konja request fail aagum, apram innonnu andha velaiya eduthukum.',
    },
  },
  {
    sim: {
      servers: 5, rate: 1.4, lb: true, events: [{ at: 1.5, rate: 4.6 }],
    },
    title: 'You use this every day',
    shop: {
      en: 'It is 10 o’clock and ticket booking opens. In one second, a huge crowd runs in. The owner knew this would happen and kept five counters ready. The helper shares the crowd, and nobody is sent away.',
      ta: 'Mani 10. Ticket booking open aagudhu. Ore second la periya koottam ulla varudhu. Owner-ku idhu munnadiye theriyum, so anju counter ready-a vechirukanga. Helper koottatha pirichu anuppuranga, yaarum thirumbi pogala.',
    },
    computer: {
      en: 'The same thing happens on exam results day, in a big online sale and in a cricket final. Many people open the same app in the same second. Behind such apps there is almost always a load balancer.',
      ta: 'Exam results naal, periya online sale, cricket final. Ella edathulayum idhe kadhai thaan. Niraya per ore second la ore app-a open pannuvanga. Andha madhiri app pinnadi mukkalvaasi oru load balancer irukum.',
    },
  },
]

export const tryIt = {
  sim: { servers: 3, rate: 2.2, lb: true },
  title: 'Now it is your turn',
  shop: {
    en: 'Bring a crowd, add counters, or make one slow. Tap a counter in the picture to close it.',
    ta: 'Koottatha kootu, counter add pannu, illana oru counter-a slow aaku. Picture la counter-a tap panna adhu close aagum.',
  },
  computer: {
    en: 'Send more requests, add servers, or make one slow. Tap a server in the picture to stop it.',
    ta: 'Niraya request anuppu, server add pannu, illana oru server-a slow aaku. Picture la server-a tap panna adhu ninnudum.',
  },
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  served: 'Served',
  waiting: 'Waiting',
  lost: 'Lost',
  time: 'Time each',
  customers: { shop: 'Crowd', computer: 'Requests' },
  perSecond: 'each second',
  counter: { shop: 'Counter', computer: 'Server' },
  counters: { shop: 'Counters', computer: 'Servers' },
  slow: { shop: 'Make a counter slow', computer: 'Make a server slow' },
  helper: { shop: 'Helper at the door', computer: 'Load balancer' },
  rule: { shop: 'How the helper sends people', computer: 'How requests are shared' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  good: say(
    ['All good. Everyone is served quickly.', 'Ellam super. Ellarum fast-a mudichutu poranga.'],
    ['All good. Every request gets a quick answer.', 'Ellam super. Ella request-kum badhil fast-a varudhu.'], true),
  handled: say(
    ['Not every counter is open, but the open ones are managing the work.', 'Oru counter-aavadhu close, aana open-a irukuradhu samaalikudhu.'],
    ['Not every server is running, but the running ones are managing the work.', 'Oru server-aavadhu ninnuruku, aana odura server samaalikudhu.'], true),
  catchingUp: say(
    ['There is a line now, but the counters can manage it.', 'Ippo line iruku, aana counters adha samaalichidum.'],
    ['Some requests are waiting now, but the servers can manage them.', 'Ippo sila request wait pannudhu, aana servers adha samaalichidum.'], true),
  slowLine: say(
    ['A slow counter gets the same work as the others, so its line grows. Try “Shortest line”.', 'Slow counter-kum matha counter madhiri same vela pogudhu, so andha line perusa aagudhu. “Shortest line” try pannu.'],
    ['A slow server gets the same work as the others, so requests pile up there. Try “Least connections”.', 'Slow server-kum matha server madhiri same vela pogudhu, so anga request serndhutte pogudhu. “Least connections” try pannu.']),
  slowShared: say(
    ['The slow counter now gets fewer people, so its line stays short.', 'Slow counter-ku ippo kammi per thaan poranga, so andha line chinnadhave iruku.'],
    ['The slow server now gets fewer requests, so nothing piles up.', 'Slow server-ku ippo kammi request thaan pogudhu, so edhuvum serala.'], true),
  tooMany: say(
    ['Too many people for the open counters. Add one more counter.', 'Irukura counter-ku koottam romba adhigam. Innoru counter add pannu.'],
    ['Too many requests for the running servers. Add one more server.', 'Irukura server-ku request romba adhigam. Innoru server add pannu.']),
  tooManyClosed: say(
    ['Too many people for the open counters. Tap a closed counter to open it.', 'Open-a irukura counter-ku koottam romba adhigam. Close-a irukura counter-a tap panni open pannu.'],
    ['Too many requests for the running servers. Tap a stopped server to start it.', 'Odura server-ku request romba adhigam. Ninnu pona server-a tap panni start pannu.']),
  tooManyMax: say(
    ['Too many people, even for all five counters. Make the crowd smaller. If a counter is slow, make it fast again.', 'Anju counter irundhum podhala. Koottatha kammi pannu. Edhavadhu counter slow-a irundha, adha fast aaku.'],
    ['Too many requests, even for all five servers. Send fewer requests. If a server is slow, make it fast again.', 'Anju server irundhum podhala. Request-a kammi pannu. Edhavadhu server slow-a irundha, adha fast aaku.']),
  nobodyGuides: say(
    ['Everyone stands at Counter 1 because there is no helper. Bring the helper back.', 'Helper illa, adhanala ellarum Counter 1 la nikkuranga. Helper-a thirumba kootitu vaa.'],
    ['Every request goes to Server 1 because there is no load balancer. Turn it on again.', 'Load balancer illa, adhanala ella request-um Server 1 ku pogudhu. Adha thirumba on pannu.']),
  overload: say(
    ['At least one counter gets more people than it can serve, so a line grows there. Try “Shortest line”.', 'Oru counter-kaavadhu adhu samaalikuradha vida adhigam per poranga, so anga line perusa aagudhu. “Shortest line” try pannu.'],
    ['At least one server gets more requests than it can answer, so they pile up there. Try “Least connections”.', 'Oru server-kaavadhu adhu samaalikuradha vida adhigam request pogudhu, so anga serndhutte pogudhu. “Least connections” try pannu.']),
  justCrashed: say(
    ['A counter just closed. The helper sees it only at the next check. People sent there before that are lost.', 'Ippo thaan oru counter close aachu. Adutha check la thaan helper-ku theriyum. Adhuku munnadi anga ponavanga miss aaguranga.'],
    ['A server just stopped. The load balancer sees it only at the next check. Requests sent there before that fail.', 'Ippo thaan oru server ninnudhu. Adutha check la thaan load balancer-ku theriyum. Adhuku munnadi anga pona request fail aagum.']),
  firstClosed: say(
    ['Counter 1 is closed and there is no helper to send people elsewhere.', 'Counter 1 close. Vera edathuku anuppa helper-um illa.'],
    ['Server 1 is stopped, and there is no load balancer to use the others.', 'Server 1 ninnudhu. Vera server-ku anuppa load balancer-um illa.']),
  allClosed: say(
    ['Every counter is closed. Tap one to open it.', 'Ella counter-um close. Edhavadhu onna tap panni open pannu.'],
    ['Every server is stopped. Tap one to start it.', 'Ella server-um ninnudhu. Edhavadhu onna tap panni start pannu.']),
}

export const recap = {
  line: {
    en: 'A load balancer stands in front of many servers and gives each request to a server that can handle it.',
    ta: 'Load balancer niraya server-ku munnadi nikkum. Vara request-a, samaalika mudinja server-ku anuppum.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'One server is not enough, or your website must stay open even when one server stops.',
        ta: 'Oru server podhala na, illana oru server ninnalum website odanum na.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'The website is small, one server is enough, and a short break is not a big problem.',
        ta: 'Website chinnadhu, oru server podhum, konja neram ninnalum paravala na.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'More people can use the website. One server can stop and the others carry on. You can add or repair servers while it is open.',
        ta: 'Niraya per use pannalam. Oru server ninnalum matha server paathukum. Website odum bodhe server add pannalam, repair pannalam.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'It is one more part to pay for and look after. If you have only one, it can also stop everything.',
        ta: 'Idhuvum innoru part. Selavum iruku, paathukavum venum. Onne onnu vechirundha, adhu ninnalum ellam ninnudum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'NGINX, HAProxy and AWS Elastic Load Balancing are popular load balancers.',
        ta: 'NGINX, HAProxy, AWS Elastic Load Balancing. Idhellam famous-ana load balancers.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'You have 3 servers but no load balancer. What can happen?',
    options: [
      'One server gets all the work',
      'The work is shared by itself',
    ],
    right: 0,
    why: { en: 'Remember step 3: two counters were open, but empty.', ta: 'Step 3 nyabagam iruka? Rendu counter open, aana kaali.' },
  },
  {
    q: 'One server is slower than the others. Which rule is better?',
    options: [
      'Turn by turn (round robin)',
      'Shortest line (least connections)',
    ],
    right: 1,
    why: { en: 'The slow server gets less work, so its line stays short.', ta: 'Slow server-ku kammi vela pogum, so line perusa aagadhu.' },
  },
  {
    q: 'You want only a few people to get the new version of your app first. Which type?',
    options: [
      'Strong counter gets more (weighted)',
      'Same person, same counter (IP hash)',
    ],
    right: 0,
    why: { en: 'You choose the numbers: 95 visits to the old one, 5 to the new one.', ta: 'Number-a nee mudivu pannalam: 95 visit pazhasuku, 5 visit pudhusuku.' },
  },
  {
    q: 'How does a load balancer know that a server stopped?',
    options: [
      'A customer calls and tells it',
      'It does a health check every few seconds',
    ],
    right: 1,
    why: { en: 'It keeps asking, “Are you OK?” No answer means no more requests.', ta: '“Nee OK va?” nu kettutte irukum. Badhil illana request anuppadhu.' },
  },
]
