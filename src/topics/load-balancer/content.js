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
      en: 'The shop opens two more counters. But nobody tells the customers. Everyone still stands at Counter 1, and the other two stay empty.',
      ta: 'Innum rendu counter open pannitanga. Aana customers kitta yaarum sollala. Ellarum Counter 1 laye nikkuranga. Matha rendum summa iruku!',
    },
    computer: {
      en: 'Adding servers is not enough. Something must share the requests between them.',
      ta: 'Server add panna mattum podhadhu. Vara request-a pirichu anuppa edhavadhu venum.',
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
      en: 'Counter 2 is slow today. The helper does not notice and keeps sending people there in turn. Only that line keeps growing.',
      ta: 'Counter 2 innaiku slow. Helper adha gavanikama mura padi anuppitte iruku. Andha line mattum perusa aagitte pogudhu.',
    },
    computer: {
      en: 'Round robin follows only the turn. It does not check how busy a server is. So a slow server gets more work than it can finish.',
      ta: 'Round robin murai mattum thaan paakum. Server evlo busy nu paakadhu. So slow server-ku mudiyadha alavuku vela poidum.',
    },
  },
  {
    sim: { servers: 3, rate: 2.2, lb: true, slow: [1], algo: 'shortest' },
    title: 'Send people to the shortest line',
    shop: {
      en: 'Now the helper looks first, and then sends each person to the shortest line. Counter 2 is still slow, but it gets fewer people. Nobody waits too long.',
      ta: 'Ippo helper mudhalla paakum, apram yaaroda line chinnadho anga anuppum. Counter 2 innum slow thaan, aana anga kammi per thaan poranga. Yaarum romba neram wait panna vendam.',
    },
    computer: {
      en: 'This is called least connections. The load balancer picks the server that has the least work right now.',
      ta: 'Idhu peru least connections. Ippo yaaruku vela kammiya iruko, andha server-ku load balancer anuppum.',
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
      en: 'Counter 2 closes without warning. The people already there lose their place. But the helper checks every counter again and again, sees it is closed, and stops sending people there. When it opens again, people go there again.',
      ta: 'Counter 2 sollama kollama close aagiduchu. Anga ninnavanga paavam. Aana helper adikadi ella counter-aiyum check pannum. Close nu therinja udane anga yaaraiyum anuppadhu. Thirumba open aana, marubadiyum anuppum.',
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
      en: 'If the only helper goes away, nobody can get in. So a big shop keeps a second helper ready. When the first one is away, the second one starts work. When the first one is back, the second one rests.',
      ta: 'Irukura ore helper-um poitta, yaarum ulla poga mudiyadhu. Adhanala periya kadai la innoru helper ready-a irukum. Mudhal helper illana, rendavadhu helper vela aarambikum. Mudhal helper thirumba vandha, rendavadhu rest edukum.',
    },
    computer: {
      en: 'One part that can stop everything is called a single point of failure. So big websites run at least two load balancers.',
      ta: 'Oru part ninnu pona ellame ninnudum na, adhu peru single point of failure. Adhanala periya website ellam kammiyadhu rendu load balancer vechirukum.',
    },
  },
  {
    sim: {
      servers: 5, rate: 1.4, lb: true, events: [{ at: 1.5, rate: 4.6 }],
    },
    title: 'You use this every day',
    shop: {
      en: 'It is 10 o’clock and ticket booking opens. In one second, a huge crowd runs in. The owner knew this would happen and kept five counters ready. The helper shares the crowd, and nobody is sent away.',
      ta: 'Mani 10. Ticket booking open aagudhu. Ore second la periya koottam ulla varudhu. Owner-ku idhu munnadiye theriyum, so anju counter ready-a vechirukanga. Helper koottatha pirichu anuppudhu, yaarum thirumbi pogala.',
    },
    computer: {
      en: 'The same thing happens on exam results day, in a big online sale and in a cricket final. Many people open the same app in the same second. Behind such apps there is almost always a load balancer.',
      ta: 'Exam results naal, periya online sale, cricket final. Ella edathulayum idhe kadhai thaan. Niraya per ore second la ore app-a open pannuvanga. Andha madhiri app pinnadi mukkalvaasi oru load balancer irukum.',
    },
  },
]

export const tryIt = {
  sim: { servers: 3, rate: 2.2, lb: true },
  title: 'Now you run the shop',
  intro: {
    en: 'Bring a crowd, add counters, or make one slow. Tap a counter in the picture to close it.',
    ta: 'Koottatha kootu, counter add pannu, illana oru counter-a slow aaku. Picture la counter-a tap panna adhu close aagum.',
  },
}

// Names of the numbers and controls. Always English.
export const labels = {
  served: 'Served',
  waiting: 'Waiting',
  lost: 'Lost',
  time: 'Time each',
  customers: 'Crowd',
  perSecond: 'each second',
  counter: 'Counter',
  counters: 'Counters',
  slow: 'Make a counter slow',
  helper: 'Helper at the door',
  rule: 'How the helper sends people',
}

// Live messages in "Try it yourself". `ok` ones are green, the others are red.
export const moods = {
  good: { ok: true, en: 'All good. Everyone is served quickly.', ta: 'Ellam super. Ellarum fast-a mudichutu poranga.' },
  handled: { ok: true, en: 'One is closed, but the others are managing the work.', ta: 'Onnu close, aana matha counter ellam samaalikudhu.' },
  catchingUp: { ok: true, en: 'There is a line, but it is getting shorter.', ta: 'Line iruku, aana konjam konjama kammi aagudhu.' },
  slowLine: { en: 'A slow counter gets the same work as the others, so its line grows. Try “Shortest line”.', ta: 'Slow counter-kum matha counter madhiri same vela pogudhu, so andha line perusa aagudhu. “Shortest line” try pannu.' },
  slowShared: { ok: true, en: 'The slow counter now gets fewer people, so its line stays short.', ta: 'Slow counter-ku ippo kammi per thaan poranga, so andha line chinnadhave iruku.' },
  tooMany: { en: 'Too many people for the open counters. Add one more counter.', ta: 'Irukura counter-ku koottam romba adhigam. Innoru counter add pannu.' },
  nobodyGuides: { en: 'Everyone stands at Counter 1 because there is no helper. Bring the helper back.', ta: 'Helper illa, adhanala ellarum Counter 1 la nikkuranga. Helper-a thirumba kootitu vaa.' },
  uneven: { en: 'One line is long, but another one is short. Try “Shortest line”.', ta: 'Oru line perusa iruku, aana innonnu chinnadha iruku. “Shortest line” try pannu.' },
  justCrashed: { en: 'A counter just closed. The helper has not noticed yet, so some people are lost.', ta: 'Ippo thaan oru counter close aachu. Helper innum gavanikala, so sila per miss aaguranga.' },
  firstClosed: { en: 'Counter 1 is closed and there is no helper to send people elsewhere.', ta: 'Counter 1 close. Vera edathuku anuppa helper-um illa.' },
  allClosed: { en: 'Every counter is closed. Tap one to open it.', ta: 'Ella counter-um close. Edhavadhu onna tap panni open pannu.' },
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
    why: { en: 'You choose the numbers: 95 people to the old one, 5 to the new one.', ta: 'Number-a nee mudivu pannalam: 95 per pazhasuku, 5 per pudhusuku.' },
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
