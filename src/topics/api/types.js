// Four common types of API, each taught with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
const send = { do: 'SEND', address: true }
const where = (no) => ({ do: 'WHERE', no })
const price = (kg) => ({ do: 'PRICE', kg })
const guess = { do: 'GUESS' }

export const typesIntro = {
  title: 'Not every window is for everyone',
  text: {
    en: 'Some things can be asked by anyone. Some are only for people you know, and some only for your own team. And sometimes one answer needs many places. So there is more than one type of API. They can also be written in different styles, such as REST and GraphQL. Those have their own topic later.',
    ta: 'Sila vishayam yaaru venalum kekkalam. Sila vishayam therinjavanga mattum, sila vishayam namma team mattum. Sila neram oru badhil-ku neraya edathula kekka vendi irukum. Adhanala thaan API la vera vera type. Adha ezhudhura style-um vera vera, REST, GraphQL maari. Adhuku apram thani topic iruku.',
  },
}

export const typeGroups = [
  {
    title: 'Who may ask?',
    types: [
      {
        id: 'open', name: 'Open to everyone', tech: 'Public API',
        good: {
          sim: { homes: 4, every: 2.4, work: 0.6, scripts: [[where(3), price(2)], [price(4), where(1)], [where(5), send], [price(1), where(2)]] },
          shop: {
            en: 'Four homes that the shop has never seen come to the window. Nobody has to show a card. They read the board, ask, and go home with an answer.',
            ta: 'Kadai-ku munna pinna theriyadha naalu veetla irundhu window-ku varanga. Yaarum card kaata vendam. Board-a padichu, kettu, badhil-oda veetuku poranga.',
          },
          computer: {
            en: 'Four apps that the server has never seen use the API. Nobody has to sign a contract. They read how to ask, send a request, and get an answer.',
            ta: 'Server-ku munna pinna theriyadha naalu app indha API-a use pannudhu. Yaarum contract poda vendam. Eppadi kekkanum nu padichu, request anuppi, badhil vaangikudhu.',
          },
        },
        bad: {
          sim: { every: 1.5, work: 0.8, callers: [{ script: [where(3)] }, { script: [price(2)] }, { crowd: true, script: [where(1), where(2), where(3), where(4), where(5)] }] },
          shop: {
            en: 'Home 3 sends one child after another, and never stops. The line gets long. The other two homes ask only one small thing, but they must wait behind all these children.',
            ta: 'Home 3 la irundhu onnu pinnadi onnu kozhandhaigal vandhutte irukanga, nikkave illa. Line perusa aagudhu. Matha rendu veetla irundhu oru chinna vishayam thaan kekkuranga, aana ivanga ellarukum pinnadi wait pannanum.',
          },
          computer: {
            en: 'Phone 3 sends one request after another, and never stops. The line gets long. The other two phones ask only one small thing, but they must wait behind all these requests.',
            ta: 'Phone 3 onnu pinnadi onnu request anuppitte iruku, nikkave illa. Line perusa aagudhu. Matha rendu phone oru chinna vishayam thaan kekkudhu, aana indha request ellathukum pinnadi wait pannanum.',
          },
        },
        gain: {
          shop: {
            en: 'Anyone can come and ask, so many people use the shop and tell others about it.',
            ta: 'Yaaru venalum vandhu kekkalam, so neraya per kadai-ku varuvanga, mathavanga kittaiyum solluvanga.',
          },
          computer: {
            en: 'People you have never met can build new apps with your data.',
            ta: 'Nee paathadhe illadha per kooda un data-va vechu pudhu app seiyalam.',
          },
        },
        cost: {
          shop: {
            en: 'You do not know who comes, or how many. You need a rule such as “ten questions a day for each home”.',
            ta: 'Yaaru varuvanga, ethana per varuvanga nu theriyadhu. “Oru veetuku oru naalaiku pathu kelvi thaan” nu oru rule venum.',
          },
          computer: {
            en: 'You do not know who asks, or how often. You need a limit for each app. Many public APIs give a free key, so that they can count.',
            ta: 'Yaaru kekkuranga, ethana thadava nu theriyadhu. Ovvoru app-kum oru limit venum. Count panna, neraya public API free-a oru key kudukum.',
          },
        },
        when: {
          shop: {
            en: 'The answer is no secret, and it is good for you if many people ask.',
            ta: 'Badhil la ragasiyam onnum illa, neraya per ketta unaku nalladhu na.',
          },
          computer: {
            en: 'The data is no secret, and it is good for you if many apps use it.',
            ta: 'Data la ragasiyam onnum illa, neraya app use panna unaku nalladhu na.',
          },
        },
        real: {
          shop: {
            en: 'The enquiry window at a railway station. Anyone can walk up and ask when the train comes.',
            ta: 'Railway station la irukura enquiry window. Train eppo varum nu yaaru venalum poi kekkalam.',
          },
          computer: {
            en: 'Weather. A service gives its forecast through a public API, and many small apps and websites show it.',
            ta: 'Weather. Oru service adhoda forecast-a public API vazhiya kudukum, neraya chinna app-um website-um adha kaatum.',
          },
        },
      },
      {
        id: 'partner', name: 'Only with a card', tech: 'Partner API',
        good: {
          sim: { every: 1.8, needCard: true, callers: [{ name: 'sweet', card: 'sweet' }, { name: 'book', card: 'book' }, { name: 'stranger' }] },
          shop: {
            en: 'The sweet shop and the book shop each have a card. They send their parcels and pay at the end of the month. A stranger has no card, and is sent away.',
            ta: 'Sweet kadai, book kadai rendukum card iruku. Parcel-a ippo anuppi, maasa kadaisila kaasu kudupanga. Theriyadha oruthar kitta card illa, so avara thiruppi anuppiduranga.',
          },
          computer: {
            en: 'The sweets app and the books app each have a secret key. They send parcels, and each one gets its own bill. An unknown app has no key, so it fails with 401.',
            ta: 'Sweets app, books app rendukum oru ragasiya key iruku. Parcel anuppum, ovvonnukum thani bill. Theriyadha app kitta key illa, so 401 vandhu fail aagidum.',
          },
        },
        bad: {
          sim: { every: 1.8, needCard: true, callers: [{ name: 'sweet', card: 'sweet' }, { name: 'book', card: 'book' }, { name: 'stranger', card: 'sweet' }] },
          shop: {
            en: 'The sweet shop lost a card, and a stranger found it. The window looks only at the card. So the stranger’s parcels go on the bill of the sweet shop.',
            ta: 'Sweet kadai oru card-a tholachutanga, theriyadha oruthar kaila adhu kidaichuduchu. Window la card-a mattum thaan paapanga. So avar anuppura parcel ellam sweet kadai bill la yerudhu.',
          },
          computer: {
            en: 'The sweets app put its key in the code of its page, and an unknown app copied it. The server looks only at the key. So the unknown app’s parcels go on the bill of the sweets app.',
            ta: 'Sweets app adhoda key-a page oda code laye vechuduchu, theriyadha app adha copy pannikichu. Server key-a mattum thaan paakum. So adhu anuppura parcel ellam sweets app bill la yerudhu.',
          },
        },
        gain: {
          shop: {
            en: 'You know who asks. You can send each one a bill, and you can stop one card without closing the window.',
            ta: 'Yaaru kekkuranga nu theriyum. Ovvoruthar-kum thani bill kudukalam, window-va moodama oru card-a mattum niruthalam.',
          },
          computer: {
            en: 'You know which app asks. You can count and send a bill, and you can stop one key without stopping the others.',
            ta: 'Endha app kekkudhu nu theriyum. Count panni bill podalam, matha app-a niruthama oru key-a mattum niruthalam.',
          },
        },
        cost: {
          shop: {
            en: 'Giving out cards takes work, and each card must be kept safe. A lost card must be stopped quickly.',
            ta: 'Card kudukuradhum oru velai, ovvoru card-aiyum pathirama vechukanum. Tholanja card-a seekiram niruthanum.',
          },
          computer: {
            en: 'Giving out keys takes work, and each key must stay secret on a server. A stolen key must be replaced quickly.',
            ta: 'Key kudukuradhum oru velai, ovvoru key-um server la ragasiyama irukanum. Thirudu pona key-a seekiram maathanum.',
          },
        },
        when: {
          shop: {
            en: 'You work with a few shops that you know, or you want money for the work.',
            ta: 'Therinja sila kadai-oda mattum velai seiyura na, illana seiyura velai-ku kaasu venum na.',
          },
          computer: {
            en: 'You work with a few companies that you know, or you want money for each request.',
            ta: 'Therinja sila company-oda mattum velai seiyura na, illana ovvoru request-kum kaasu venum na.',
          },
        },
        real: {
          shop: {
            en: 'A wholesale market. Only shops that have an account can take goods now and pay later.',
            ta: 'Wholesale market. Account vechiruka kadai mattum thaan ippo sarakku eduthutu apram kaasu kuduka mudiyum.',
          },
          computer: {
            en: 'Payments. A shopping app gets its own key from a payment service before it can take money.',
            ta: 'Payment. Kaasu vaanga munnadi, shopping app payment service kitta irundhu adhuku nu oru key vaanganum.',
          },
        },
      },
      {
        id: 'private', name: 'Only for our own team', tech: 'Private API',
        good: {
          sim: { every: 1.6, team: true, callers: [{ name: 'driver' }, { name: 'packer' }, { name: 'cashier' }], plan: [{ for: 9 }, { pin: true, for: 11 }] },
          shop: {
            en: 'Only the driver, the packer and the cashier of the shop use this window. When the board changes, they all hear about it at the same moment. Nobody is sent away.',
            ta: 'Indha window-va kadai oda driver, packer, cashier mattum thaan use pannuvanga. Board maarina, ore nerathula ellarukum theriyum. Yaaraiyum thiruppi anuppa maatanga.',
          },
          computer: {
            en: 'Only the programs of the company itself use this API. When it changes, one team can change all of them at the same moment. No request fails.',
            ta: 'Indha API-a andha company oda program mattum thaan use pannum. Adhu maarina, oru team-e ella program-aiyum ore nerathula maathidalam. Endha request-um fail aagadhu.',
          },
        },
        bad: {
          sim: { every: 1.4, blank: true, callers: [{ name: 'driver', script: [where(3)] }, { name: 'packer', script: [send] }, { name: 'newbie', script: [guess, guess, guess, send] }] },
          shop: {
            en: 'It is only for us, so nobody wrote anything on the board. The driver and the packer know what to say. The new worker has to guess, and is sent away again and again.',
            ta: 'Namaku mattum thaane nu yaarum board la edhuvum ezhudhala. Driver-kum packer-kum enna kekkanum nu theriyum. Pudhusa vandha worker guess panna vendi iruku, thirumba thirumba thiruppi anuppuranga.',
          },
          computer: {
            en: 'It is only for us, so nobody wrote down how to ask. The two old programs know it. The people who make a new program have to guess, and most of its requests fail with 404.',
            ta: 'Namaku mattum thaane nu eppadi kekkanum nu yaarum ezhudhi vekkala. Rendu pazhaya program-kum theriyum. Pudhu program seiyuravanga guess panna vendi iruku, adhoda request mukkalvaasi 404 vandhu fail aagudhu.',
          },
        },
        gain: {
          shop: {
            en: 'You can change the board on any day. Everyone who uses it is in your shop.',
            ta: 'Endha naal venalum board-a maathalam. Use pannuravanga ellarum un kadai la thaan irukanga.',
          },
          computer: {
            en: 'You can change it on any day, and strangers cannot reach it from outside.',
            ta: 'Endha naal venalum maathalam, veliya irundhu theriyadhavanga adha thoda mudiyadhu.',
          },
        },
        cost: {
          shop: {
            en: 'People forget to write things down. Then only the old workers know how to ask.',
            ta: 'Ezhudhi vekka marandhuduvanga. Apram pazhaya worker-ku mattum thaan eppadi kekkanum nu theriyum.',
          },
          computer: {
            en: 'People forget to write it down. Then only the old team knows how to use it.',
            ta: 'Ezhudhi vekka marandhuduvanga. Apram pazhaya team-ku mattum thaan adha use panna theriyum.',
          },
        },
        when: {
          shop: {
            en: 'Only your own workers need it.',
            ta: 'Un kadai worker-ku mattum thevai na.',
          },
          computer: {
            en: 'Only your own apps and servers need it.',
            ta: 'Un company oda app-kum server-kum mattum thevai na.',
          },
        },
        real: {
          shop: {
            en: 'The small window between the kitchen and the hall in a hotel. Only the staff use it.',
            ta: 'Hotel la kitchen-kum hall-kum naduvula irukura chinna window. Anga velai seiyuravanga mattum thaan adha use pannuvanga.',
          },
          computer: {
            en: 'A bank. Its phone app and the computers in its branches can ask the same private API for your balance.',
            ta: 'Bank. Adhoda phone app-um branch la irukura computer-um, un balance-a ore private API kitta kekkalam.',
          },
        },
      },
    ],
  },
  {
    title: 'What if you need many answers?',
    types: [
      {
        id: 'composite', name: 'One trip for everything', tech: 'Composite API',
        good: {
          sim: { many: true, planner: true },
          shop: {
            en: 'The wedding needs three shops, but you go only to the wedding planner. The planner asks all three at the same time, and gives you everything in one bag.',
            ta: 'Kalyanathuku moonu kadai la vela iruku, aana nee wedding planner kitta mattum poi sonna podhum. Avanga moonu edathulaiyum ore nerathula kettu, ellathaiyum ore bag la kuduthuduvanga.',
          },
          computer: {
            en: 'The page needs three APIs, but the phone sends only one request. One server asks all three at the same time, and sends everything back in one answer.',
            ta: 'Page-ku moonu API venum, aana phone ore oru request thaan anuppudhu. Oru server moonaiyum ore nerathula kettu, ellathaiyum ore badhil la anuppidum.',
          },
        },
        bad: {
          sim: { many: true, planner: true, slow: 0 },
          shop: {
            en: 'The flower shop is slow today. The hall and the courier shop answered long ago. But the bag is not full, so the planner waits, and you get nothing until the flowers come.',
            ta: 'Poo kadai inaiku romba slow. Mandapam-um courier kadai-um eppovo badhil sollitanga. Aana bag innum full aagala, so planner wait pannuranga, poo varura varaikum unaku onnum kidaikadhu.',
          },
          computer: {
            en: 'The map API is slow today. The other two answered long ago. But the answer is not complete, so the server waits, and the phone gets nothing until the map comes.',
            ta: 'Map API inaiku romba slow. Matha rendum eppovo badhil sollidhu. Aana badhil innum full aagala, so server wait pannudhu, map varura varaikum phone-ku onnum kidaikadhu.',
          },
        },
        gain: {
          shop: {
            en: 'One long walk instead of three. You do not even need to know which shops there are.',
            ta: 'Moonu thadava nadakura edathula oru thadava. Endha kadai ellam iruku nu kooda unaku theriya vendam.',
          },
          computer: {
            en: 'One request over the slow mobile network instead of three. The servers talk to each other on a fast network.',
            ta: 'Slow-aana mobile network la moonu request-ku badhila onnu. Server-kulla pesikuradhu fast-aana network la nadakum.',
          },
        },
        cost: {
          shop: {
            en: 'The slowest shop decides how long you wait. And if the planner is away, you get nothing.',
            ta: 'Romba slow-aana kadai thaan unna evlo neram wait panna vekkum nu mudivu pannum. Planner illana unaku onnum kidaikadhu.',
          },
          computer: {
            en: 'The slowest API decides how long you wait. And there is one more server that can fail.',
            ta: 'Romba slow-aana API thaan evlo neram wait pannanum nu mudivu pannum. Adhoda, fail aagura maari innoru server serndhudum.',
          },
        },
        when: {
          shop: {
            en: 'You always need the same few things together.',
            ta: 'Eppovum adhe sila vishayam onna thevai padudhu na.',
          },
          computer: {
            en: 'One page needs answers from many APIs, and it is opened on phones.',
            ta: 'Ore page-ku neraya API oda badhil venum, adha phone la open pannuvanga na.',
          },
        },
        real: {
          shop: {
            en: 'A travel agent. You ask once, and get the bus, the room and the lunch.',
            ta: 'Travel agent. Oru thadava ketta podhum, bus, room, saapadu ellam ready.',
          },
          computer: {
            en: 'A trip page that shows the flight, the hotel and the weather after one request.',
            ta: 'Oru trip page. Ore request la flight, hotel, weather ellam kaatum.',
          },
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
