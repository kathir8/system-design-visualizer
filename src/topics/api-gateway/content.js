// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    title: 'Three rooms, and three times the card',
    shop: {
      en: 'Sumathi has a daughter, Nila. She wants to know three things: the marks, the fees and the bus time. Each has its own room at school. So she walks to three rooms, and shows her parent card three times. Each teacher needs more time to check the card than to answer.',
      ta: 'Sumathi oda ponnu Nila. Avangaluku moonu vishayam theriyanum: marks, fees, bus time. School la ovvonnukum oru thani room. So avanga moonu room-ku nadandhu, moonu thadava parent card-a kaaturanga. Badhil solla aagura nerathai vida, card-a check panna thaan teacher-ku adhiga neram aagudhu.',
    },
    computer: {
      en: 'A school app needs three small programs: Marks, Fees and Bus. Such a program with one job is called a service. Each one has its own address, so the phone sends three requests. With each one it sends a token, a proof that the user has logged in. Checking the token takes longer than the answer.',
      ta: 'Oru school app-ku moonu chinna program venum: Marks, Fees, Bus. Ippadi oru velai mattum seiyura program-ku peru service. Ovvonnukum thani address, so phone moonu request anuppudhu. Ovvonnu koodavum oru token pogudhu, adhu user login pannitanga nu oru proof. Badhil-a vida token-a check panna thaan adhiga neram aagudhu.',
    },
  },
  {
    title: 'One room forgets to look',
    shop: {
      en: 'A new teacher sits in the Marks room today. Nobody told her about the cards, so she does not look at them. A stranger without a card comes in and asks for the marks of Nila. He gets them! Fees and Bus still check, but one room that forgets is enough.',
      ta: 'Inaiku Marks room la oru pudhu teacher. Card pathi avanga kitta yaarum sollala, so avanga adha paakave illa. Theriyaadha oruthar, card illama ulla vandhu, Nila oda marks kekuranga. Avangaluku adhu kidaichuduchu! Fees-um Bus-um innum check pannudhu. Aana oru room marandha podhum, velai kettudum.',
    },
    computer: {
      en: 'The Marks service has new code today, and the team forgot the check. A request without a token comes in and asks for the marks of Nila. It gets them! Fees and Bus still check, but one service that forgets is enough.',
      ta: 'Inaiku Marks service-ku pudhu code, adhula check-a team marandhutanga. Token illadha oru request vandhu, Nila oda marks kekudhu. Adhuku badhil kidaichuduchu! Fees-um Bus-um innum check pannudhu. Aana oru service marandha podhum, velai kettudum.',
    },
  },
  {
    title: 'One window at the gate',
    shop: {
      en: 'Now the rooms close their doors to the road. There is only one window at the gate, and Geetha sits there. You write on a slip what you want. She reads it, and a helper runs with your slip and card to the right room. The teacher there still checks the card, now in the Marks room too. The answer comes back to the window. No parent has to know where a room is.',
      ta: 'Ippo road pakkam irundha room kadhavu ellam mooditanga. Gate la ore oru window, anga Geetha irukanga. Unaku enna venum nu oru slip la ezhudhu. Avanga adha padipanga, oru helper un slip-aiyum card-aiyum sariyana room-ku eduthutu oduvanga. Anga teacher innum card-a check pannuranga, ippo Marks room layum. Badhil window-ke thirumbi varum. Endha room enga iruku nu parents-ku theriya vendam.',
    },
    computer: {
      en: 'Now the internet cannot reach the services directly. All apps know only one address. The program there reads what each request wants, sends it to the right service, and passes the answer back. This is an API gateway. Each service still checks the token itself, now Marks too. An API gateway is a reverse proxy that can also do common work for many services. You see this work in the next steps.',
      ta: 'Ippo internet la irundhu service-a neraa thoda mudiyadhu. Ella app-kum ore oru address thaan theriyum. Anga irukura program, ovvoru request-kum enna venum nu padichu, sariyana service-ku anuppi, badhil-a thirumba kudukum. Idhu thaan API gateway. Ovvoru service-um innum thaane token-a check pannudhu, ippo Marks-um. API gateway oru reverse proxy, aana neraya service-ku podhuvana velaiyaiyum adhaala seiya mudiyum. Andha velai enna nu adutha step la paaka pora.',
    },
  },
  {
    title: 'Show your card once',
    shop: {
      en: 'Until now, every room had to look at the card itself. Now Geetha checks it at the window, and writes the name of the parent on the slip. The stranger has no card, so he is sent away with nothing. His slip never reaches a room. The teachers only answer, and that is quick.',
      ta: 'Idhu varaikum ovvoru room-um thaane card-a paaka vendi irundhudhu. Ippo Geetha window laye card-a check panni, slip la parent oda pera ezhudhuranga. Andha theriyaadha aal kitta card illa, so avanga verum kaiyoda thirumbi poranga. Avanga slip endha room-kum pogaadhu. Teachers badhil mattum sonna podhum, adhu seekiram mudiyudhu.',
    },
    computer: {
      en: 'Until now, every service had to check the token itself. Now the gateway checks it once, and adds the name of the user to the request. A request without a token fails with 401, and never reaches a service. The services only answer, and that is quick.',
      ta: 'Idhu varaikum ovvoru service-um thaane token-a check panna vendi irundhudhu. Ippo gateway oru thadava check panni, request la user oda pera serkudhu. Token illadha request 401 nu fail aagum, endha service-kum pogaadhu. Service ellam badhil mattum sonna podhum, adhu seekiram mudiyudhu.',
    },
  },
  {
    title: 'One father asks again and again',
    shop: {
      en: 'The marks come today, and the father of Varun cannot wait. He puts in slip after slip. The tray of the Marks room fills up, and the others wait behind his slips. So Geetha makes a rule: three slips for each card, until the clock has gone round once. More slips are sent away. Soon the tray is nearly empty.',
      ta: 'Inaiku marks varudhu, Varun appa-vaala porukka mudiyala. Slip mela slip-a pottutte irukanga. Marks room tray nerambitte varudhu, avar slip-ku pinnadi mathavanga wait pannuranga. So Geetha oru rule podranga: clock oru suthu mudiyura varaikum, oru card-ku moonu slip thaan. Adhuku mela vandha, verum kaiyoda thiruppi anuppiduvanga. Konja nerathula tray kitta thatta kaali.',
    },
    computer: {
      en: 'The marks come today, and one phone asks again and again. The requests pile up at Marks, and all the others wait behind them. So the gateway counts: three requests for each user in a set time. More than that fail with 429, too many requests. This is called rate limiting. Soon almost nothing waits.',
      ta: 'Inaiku marks varudhu, oru phone thirumba thirumba kettutte iruku. Marks kitta request serndhutte pogudhu, matha ellam adhuku pinnadi wait pannudhu. So gateway ennika aarambikudhu: kurippitta nerathula oru user-ku moonu request thaan. Adhuku mela vandha 429, too many requests, nu fail aagum. Idhuku peru rate limiting. Konja nerathula kitta thatta edhuvum wait pannala.',
    },
  },
  {
    title: 'One slip, three answers',
    shop: {
      en: 'The road from home to school is long. At first Sumathi comes three times, with one question each time. Then she writes all three on one slip. Geetha sends three helpers at the same moment. She waits for the answers, puts them on one sheet, and gives it to Sumathi. One trip, and she knows everything.',
      ta: 'Veetla irundhu school-ku romba dhooram. Mudhalla Sumathi moonu thadava varanga, ovvoru thadavaiyum oru kelvi. Apram moonaiyum ore slip la ezhudhuranga. Geetha ore nerathula moonu helper-a anuppuranga. Badhil ellam varura varaikum wait panni, ore sheet la serthu Sumathi kitta kudukuranga. Oru thadava vandha podhum, ellam therinjudum.',
    },
    computer: {
      en: 'The way from the phone over the mobile network is slow. At first the app sends three requests, one after the other. Then it sends only one. The gateway asks all three services at the same moment, joins their answers, and sends back one. This is called aggregation. The whole screen comes with one request.',
      ta: 'Phone la irundhu mobile network vazhiya pogura vazhi slow. Mudhalla app moonu request anuppudhu, onnu pinnadi onna. Apram onnu mattum anuppudhu. Gateway ore nerathula moonu service-aiyum kettu, badhil ellam serthu onna thirumba anuppum. Idhuku peru aggregation. Ore request la muzhu screen-um vandhudum.',
    },
  },
  {
    title: 'One room does not answer',
    shop: {
      en: 'Today the door of the Fees room stays shut, and the helper there gets no answer. If Geetha waited for ever, no parent would get a sheet. So she waits only a short time. Then she gives the sheet with the marks and the bus time. Beside Fees she writes “Ask later”.',
      ta: 'Inaiku Fees room kadhavu moodiye iruku, anga pona helper-ku badhil kidaikala. Geetha wait pannitte irundha, endha parent-kum sheet kidaikadhu. So avanga konja neram thaan wait pannuranga. Apram marks-um bus time-um irukura sheet-a kuduthuduranga. Fees pakkathula “Ask later” nu ezhudhuranga.',
    },
    computer: {
      en: 'Today the Fees service is down, and sends no answer. If the gateway waited for ever, no phone would get its screen. So it waits only a short time. This is called a timeout. Then it sends the marks and the bus time, and a small note: no fees right now.',
      ta: 'Inaiku Fees service down, adhu badhil anuppala. Gateway wait pannitte irundha, endha phone-kum screen varaadhu. So adhu konja neram thaan wait pannum. Idhuku peru timeout. Apram marks-um bus time-um anuppi, kooda oru chinna note: ippo fees theriyala.',
    },
  },
  {
    title: 'The window does too much',
    shop: {
      en: 'Geetha also starts to work out the fees herself. For each family she looks in thick books and adds up numbers. Everybody behind waits, even those who only want the bus time, and the line grows. So she gives this work back to the Fees room, which knows it best. She only checks, counts and sends. Soon the line is gone.',
      ta: 'Geetha fees kanakkaiyum avangale poda aarambikuranga. Ovvoru family-kum periya book-a paathu, number ellam kooturanga. Pinnadi irukura ellarum wait pannuranga, bus time mattum venum nu vandhavanga kooda. Line perusa aagudhu. So andha velaiya Fees room-ke thiruppi kuduthuduranga, avangaluku thaan adhu nalla theriyum. Geetha check panni, enni, anuppuradhu mattum thaan. Konja nerathula line kaali.',
    },
    computer: {
      en: 'The team also puts the fee sums into the gateway. Now all requests wait behind these sums, even those that only want the bus time. More and more of them wait. So the sums go back into the Fees service. A gateway should do only the common work. What belongs to one service stays there. Soon nothing waits.',
      ta: 'Team fees kanakkaiyum gateway kullaye podranga. Ippo ella request-um andha kanakku pinnadi wait pannudhu, bus time mattum kekura request kooda. Wait pannura request yeritte pogudhu. So kanakku thirumba Fees service-ke pogudhu. Gateway podhuvana velai mattum thaan seiyanum. Oru service-oda sondha velai andha service laye irukanum. Konja nerathula edhuvum wait pannala.',
    },
  },
  {
    title: 'You use this every day',
    shop: {
      en: 'It is the last day of the school year, and all parents come. Two windows are open today, and each room has three teachers. Geetha goes for tea, and Salma goes on at the second window, so nobody is turned away. Cards are checked, slips are counted, helpers run, and each parent goes home with one sheet.',
      ta: 'School varushathoda kadaisi naal, ella parents-um varanga. Inaiku rendu window open, ovvoru room layum moonu teachers. Geetha tea kudika poranga, Salma rendavadhu window la velaiya thodaruranga, so yaaraiyum thiruppi anuppala. Card check aagudhu, slip enni vekkuranga, helpers oduranga. Ovvoru parent-um ore sheet-oda veetuku poranga.',
    },
    computer: {
      en: 'It is the last day of the school year, and everybody opens the school app. So the team runs two gateways, and three copies of each service. One gateway stops for a moment, the other goes on, and every phone gets its full screen. A food app can work like this too: your orders and the offers come from different services, and a gateway joins them.',
      ta: 'Inaiku school varushathoda kadaisi naal, ellarum school app-a open pannuranga. So team rendu gateway oda viduranga, ovvoru service-kum moonu copy. Oru gateway konja neram nikkudhu, innonnu velaiya thodarudhu, ella phone-kum muzhu screen varudhu. Food app kooda ippadi velai seiyalam: un order-um offer-um vera vera service la irundhu varum, gateway adha onna serkum.',
    },
  },
]

export const tryIt = {
  title: 'Now it is your turn',
  shop: {
    en: 'Now the school is yours. At first there is no window, and a stranger walks around. Open the window, and let it check the cards. Let the father of Varun ask very often, then set a limit. Tap a room to close it. Then tap the window, and see who still gets an answer.',
    ta: 'Ippo school unnodadhu. Mudhalla window illa, theriyaadha oruthar ulla suthitu irukanga. Window-a open panni, card check panna vei. Varun appa-va adikadi keka vidu, apram oru limit vei. Oru room-a tap panni moodu. Kadaisila window-a tap panni, yaaruku innum badhil kidaikudhu nu paaru.',
  },
  computer: {
    en: 'Now the system is yours. At first there is no gateway, and some requests come without a token. Turn the gateway on, and let it check the tokens. Let one phone ask very often, then set a limit. Tap a service to stop it. Then tap the gateway, and see what still gets an answer.',
    ta: 'Ippo indha system unnodadhu. Mudhalla gateway illa, sila request token illama varudhu. Gateway-a on panni, token check panna vei. Oru phone-a adikadi keka vidu, apram oru limit vei. Oru service-a tap panni niruthu. Kadaisila gateway-a tap panni, edhuku innum badhil kidaikudhu nu paaru.',
  },
}

export const recap = {
  line: {
    en: 'An API gateway is one front door for many services. It checks who comes, counts the requests, sends each to the right service, and can join several answers into one.',
    ta: 'API gateway na neraya service-ku ore oru vaasal. Yaar varanga nu check pannum, request-a ennum, ovvonnaiyum sariyana service-ku anuppum, pala badhil-a onna serthum kudukum.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'Apps need many services, and all of them need the same checks and limits. Or one screen needs answers from several services, and the phone is on a slow network.',
        ta: 'App-ku neraya service venum, ellathukum ore maari check-um limit-um venum na. Illana oru screen-ku pala service oda badhil venum, phone slow network la iruku na.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'You have only one or two services. Then a simple reverse proxy, or a check inside the service, is often enough. If all you want is to share requests between equal servers, a load balancer does that.',
        ta: 'Onnu rendu service thaan iruku na. Appo oru simple reverse proxy, illana service kullaye oru check, mukkalvaasi podhum. Ore maari server-ku request-a pirichu kuduka mattum venum na, load balancer podhum.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'Apps know only one address. The common work is written once, and not again in every service. You can move or split a service, and the apps do not change. One request can bring a whole screen.',
        ta: 'App-ku ore oru address theriyanum, avlo thaan. Podhuvana velaiya oru thadava ezhudhuna podhum, ovvoru service layum marubadi ezhudha vendam. Service-a maathalam, pirikalam, app maara vendam. Ore request la muzhu screen-um varum.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'Every request makes one more stop. If the only gateway stops, nobody reaches any service, so run at least two. Somebody must keep its list up to date. And if a service can also be reached from outside, all checks are useless there.',
        ta: 'Ovvoru request-um innoru edathula ninnu poganum. Irukura ore gateway ninna, endha service-aiyum yaaralaiyum thoda mudiyadhu, so kammiyadhu rendu venum. Adhoda list-a yaaravadhu correct-a vechukanum. Service-a veliya irundhu neraavum thoda mudinja, anga indha check edhukum udhavadhu.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'Kong, KrakenD, Envoy Gateway, Amazon API Gateway, Azure API Management and Apigee. For simple cases, NGINX can check, count and send too.',
        ta: 'Kong, KrakenD, Envoy Gateway, Amazon API Gateway, Azure API Management, Apigee. Simple-ana velaiku NGINX kooda check panni, enni, anuppum.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'Ten services need the same token check. Where do you write it?',
    options: ['Once, in the gateway', 'Ten times, once in each service', 'In the app on the phone'],
    right: 0,
    why: { en: 'In step 2 one room forgot the check, and that was enough. In the gateway you write it once. Just make sure that it is on for every service.', ta: 'Step 2 la oru room check-a marandhadhe ellathaiyum keduthuduchu. Gateway la oru thadava ezhudhuna podhum. Aana adhu ella service-kum on-a iruka nu paathuko.' },
  },
  {
    q: 'A home screen needs answers from four services, and the mobile network is slow. What helps most?',
    options: ['A longer timeout', 'Four requests, one after the other', 'One request, and the gateway asks all four'],
    right: 2,
    why: { en: 'The long way is used only once, as in step 6. The short ways inside are quick.', ta: 'Neela vazhi oru thadava thaan, step 6 maari. Ulla irukura chinna vazhi ellam fast.' },
  },
  {
    q: 'A new discount for families must be worked out. Where does this code belong?',
    options: ['In the gateway, because every request passes there', 'In the Fees service'],
    right: 1,
    why: { en: 'In step 8 everybody waited behind the sums. The gateway does only what all services need.', ta: 'Step 8 la kanakku pinnadi ellarum wait pannanga. Ella service-kum thevaiyana velai mattum thaan gateway seiyanum.' },
  },
  {
    q: 'A user with a good token asks for the marks of another child. Who must stop this?',
    options: ['Nobody, the token is good', 'The Marks service', 'The mobile network'],
    right: 1,
    why: { en: 'The gateway sees that the token is real. Only the Marks service knows whose marks these are, so it must check that too.', ta: 'Token unmai nu gateway-ku theriyum. Aana andha marks yaarodadhu nu Marks service-ku thaan theriyum, so adhuvum check pannanum.' },
  },
]
