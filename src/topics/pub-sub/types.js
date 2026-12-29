// The common kinds of publish and subscribe, each taught with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
const both = (shop, computer) => ({ shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
const all = (topic) => Array(4).fill([topic])
// Each time the news comes, nobody is in home 3. A little later the people are back.
const water = { writers: ['notice'], every: 12, away: { home: 2, from: 2.5, long: 5.5, every: 12 } }

export const typesIntro = {
  title: 'Six kinds of publish and subscribe',
  text: {
    en: 'There are two questions. The first one: who gets a copy? Sometimes everybody must know, and sometimes only a few. The second one: what happens to a copy when its reader is away? Some news is worth nothing after a minute. Other news must never get lost. So you choose one answer to each question.',
    ta: 'Rendu kelvi iruku. Mudhal kelvi: yaaruku copy pogum? Sila neram ellarukum theriyanum, sila neram konja perku mattum. Rendavadhu kelvi: vaanguravanga illadha neram copy enna aagum? Sila news oru nimishathula pazhasu aagidum. Sila news tholaiyave koodadhu. So ovvoru kelvikum oru badhil select pannanum.',
  },
}

export const typeGroups = [
  {
    title: 'Who gets a copy?',
    types: [
      {
        id: 'all', name: 'A copy for every home', tech: 'Fan-out',
        good: {
          sim: { writers: ['notice'], how: 'all', every: 6 },
          ...both(
            ['The water office writes, “No water tomorrow.” Every home must know this. So the shop asks nobody, and sends a copy to every home. All of them read it.', 'Water office “Naalaiku thanni varadhu” nu ezhudhuranga. Idhu ella veetukum theriyanum. So kadai yaarkittayum kekkaama, ella veetukum oru copy anuppudhu. Ellarum adha padikuranga.'],
            ['A price changes in an online store. The website, the phone app, the bills and the reports all need the new price. So the broker sends a copy to every service, and all of them use it.', 'Online store la oru price maarudhu. Website, phone app, bill, report, ellathukum pudhu price venum. So broker ella service-kum oru copy anuppudhu, ellame adha use pannudhu.']),
        },
        bad: {
          sim: { writers: ['cricket', 'cooking'], how: 'all', every: 6, wants: [['cricket'], ['cricket'], ['cooking'], ['cooking']], names: 'half' },
          ...both(
            ['Now the shop has cricket and cooking pages. Homes 1 and 2 like only cricket, and homes 3 and 4 like only cooking. But every home gets everything. So half of the copies are unwanted, and the piles grow.', 'Ippo kadaila cricket page-um iruku, samayal page-um iruku. Home 1-kum 2-kum cricket mattum pudikum, Home 3-kum 4-kum samayal mattum. Aana ella veetukum ellame varudhu. So paadhi copy yaarukum vendam, adhu kuviyudhu.'],
            ['Now there are orders and reviews. Stock and Bill need only orders, and Rating and Report need only reviews. But every service gets everything. So half of the copies are unwanted, and each service must throw them away.', 'Ippo orders-um iruku, reviews-um iruku. Stock-kum Bill-kum orders mattum podhum, Rating-kum Report-kum reviews mattum podhum. Aana ella service-kum ellame varudhu. So paadhi copy vendadhadhu, adha ovvoru service-um thooki podanum.']),
        },
        gain: both(
          ['It is the simplest way. Nobody has to say what they want, and nobody is forgotten.', 'Idhu thaan romba simple. Enna venum nu yaarum solla vendam, yaaraiyum marakavum maatanga.'],
          ['It is the simplest and quickest way. There is no rule to check, and no service is forgotten.', 'Idhu thaan simple, fast. Endha rule-um check panna vendam, endha service-aiyum marakaadhu.']),
        cost: both(
          ['Every home gets everything. With many kinds of pages, a lot of the paper is for nothing.', 'Ella veetukum ellame varum. Neraya vidhamana page irundha, neraya paper veen thaan.'],
          ['Every service gets everything. With many kinds of messages, a lot of the traffic is for nothing.', 'Ella service-kum ellame varum. Neraya vidhamana message irundha, neraya traffic veen thaan.']),
        when: both(
          ['Really every home must know it.', 'Unmaiyave ella veetukum adhu theriyanum na.'],
          ['Really every service needs it, such as “the price has changed”.', 'Unmaiyave ella service-kum adhu theva na, “price maariduchu” madhiri.']),
        real: both(
          ['The loudspeaker at a railway station. Everybody hears every train.', 'Railway station la irukura speaker. Ella train pathiyum ellarukum kekkum.'],
          ['A group chat. Each message goes to the phone of every member.', 'Group chat. Ovvoru message-um group la irukura ellaroda phone-kum pogum.']),
      },
      {
        id: 'topic', name: 'A shelf for each topic', tech: 'Topic',
        good: {
          sim: { writers: ['cricket', 'cooking'], every: 6, wants: [['cricket'], ['cricket'], ['cooking'], ['cooking']], names: 'half' },
          ...both(
            ['The same homes as before. But now each page goes on its own shelf, cricket or cooking, and each home chooses a shelf. So every copy is wanted, and no pile grows.', 'Adhe veedu thaan. Aana ippo cricket page oru shelf, samayal page innoru shelf, ovvoru veedum oru shelf-a select pannudhu. So ella copy-um venum nu kettadhu thaan, edhuvum kuviyala.'],
            ['The same services as before. But now each message goes to its own topic, orders or reviews, and each service chooses a topic. So every copy is wanted, and nothing is thrown away.', 'Adhe service thaan. Aana ippo orders oru topic, reviews innoru topic, ovvoru service-um oru topic-a select pannudhu. So ella copy-um venum nu kettadhu thaan, edhaiyum thooki poda vendam.']),
        },
        bad: {
          sim: { teams: ['M', 'K', 'C'], likes: { 0: 'C' }, every: 4 },
          ...both(
            ['Each cricket page is about one team: C for Chennai, M for Mumbai, K for Kolkata. Home 1 wants to read only about Chennai. But there is only one cricket shelf. So home 1 gets all of them, and most of its copies are unwanted.', 'Ovvoru cricket page-um oru team pathi: C na Chennai, M na Mumbai, K na Kolkata. Home 1-ku Chennai pathi mattum thaan venum. Aana cricket-ku ore oru shelf thaan iruku. So Home 1-ku ellame varudhu, adhula mukkalvaasi vendadhadhu.'],
            ['Each order comes from one city: C for Chennai, M for Mumbai, K for Kolkata. The service of the Chennai store needs only its own orders. But there is only one topic for orders. So it gets all of them, and most of its copies are unwanted.', 'Ovvoru order-um oru city la irundhu varudhu: C na Chennai, M na Mumbai, K na Kolkata. Chennai store oda service-ku than order mattum podhum. Aana orders-ku ore oru topic thaan iruku. So adhuku ellame varudhu, adhula mukkalvaasi vendadhadhu.']),
        },
        gain: both(
          ['It is easy to understand, and the shop is quick. It only looks at the name of the shelf.', 'Purinjukuradhu easy, kadaiyum fast. Shelf oda pera mattum paatha podhum.'],
          ['It is easy to understand, and the broker is quick. It only looks at the name of the topic.', 'Purinjukuradhu easy, broker-um fast. Topic oda pera mattum paatha podhum.']),
        cost: both(
          ['You must choose good shelves at the start. If a shelf has too much in it, the homes must sort it themselves.', 'Aarambathulaye nalla shelf ah pirikanum. Oru shelf la ellathaiyum potta, veetla irukuravanga thaan adha pirikanum.'],
          ['You must choose good topics at the start. If a topic has too much in it, the services must sort it themselves.', 'Aarambathulaye nalla topic ah pirikanum. Oru topic la ellathaiyum potta, service thaan adha pirikanum.']),
        when: both(
          ['There are a few clear kinds of pages. This is the right way for most shops.', 'Konja vidhamana page thaan, adhuvum thelivaa iruku na. Neraya kadaiku idhu thaan sari.'],
          ['There are a few clear kinds of messages. This is the right start for most systems.', 'Konja vidhamana message thaan, adhuvum thelivaa iruku na. Neraya system-ku idhu la aarambikuradhu thaan sari.']),
        real: both(
          ['The clubs in a school. Chess news goes to everyone in the chess club, and dance news only to the dance club.', 'School la irukura club. Chess news chess club la irukura ellarukum pogum, dance news dance club-ku mattum thaan.'],
          ['A video app. You subscribe to a channel, and hear only about its new videos.', 'Video app. Oru channel-a subscribe panna, adhoda pudhu video pathi mattum news varum.']),
      },
      {
        id: 'pattern', name: 'One wish for many shelves', tech: 'Wildcard topic',
        good: {
          sim: { writers: ['cricket.chennai', 'cricket.kolkata'], starts: [0, 11], every: 6, wants: [['cricket.*'], ['cricket.chennai'], ['cricket.chennai'], ['cricket.*']] },
          ...both(
            ['Homes 1 and 4 say, “We want all cricket shelves.” First there is only the Chennai shelf. Then Ravi comes, and the shop opens a new Kolkata shelf. Homes 1 and 4 get these pages too, and do not have to ask again.', 'Home 1-um 4-um “Ella cricket shelf-um venum” nu solranga. Mudhal-la Chennai shelf mattum thaan iruku. Apram Ravi varanga, kadai pudhusa oru Kolkata shelf open pannudhu. Home 1-kum 4-kum andha page-um varudhu, marubadi kekka vendam.'],
            ['Report and History subscribe to orders.*, and the star means “anything”. First there is only the topic orders.new. Then the pay app comes with a new topic, orders.paid. Report and History get these messages too, and do not have to subscribe again.', 'Report-um History-um orders.* ku subscribe pannudhu, star na “edhuva irundhaalum” nu artham. Mudhal-la orders.new topic mattum thaan iruku. Apram pay app orders.paid nu pudhu topic-oda varudhu. Report-kum History-kum andha message-um varudhu, marubadi subscribe panna vendam.']),
        },
        bad: {
          sim: { writers: ['cricket.chennai', 'cricket.kolkata', 'cricket.adverts'], starts: [0, 2, 6], every: [9, 9, 3], dull: ['cricket.adverts'], wants: [['cricket.*'], ['cricket.chennai'], ['cricket.chennai'], ['cricket.*']] },
          ...both(
            ['Then Kumar comes, and a third cricket shelf opens. It is full of adverts. Homes 1 and 4 asked for all cricket shelves. So they get every advert, and never wanted one. Homes 2 and 3 asked only for the Chennai shelf, and have no trouble.', 'Apram Kumar varanga, moonavadha oru cricket shelf open aagudhu. Adhula fulla advert thaan. Home 1-um 4-um ella cricket shelf-um kettanga. So ella advert-um varudhu, avanga adha kekkave illa. Home 2-um 3-um Chennai shelf mattum kettanga, avangaluku prachanai illa.'],
            ['Then the click app comes with a third topic, orders.clicks. It sends a message for each click. Report and History subscribed to orders.*, so they get every click, and never wanted one. Mail and Stock subscribed only to orders.new, and have no trouble.', 'Apram click app orders.clicks nu moonavadha oru topic-oda varudhu. Ovvoru click-kum oru message anuppudhu. Report-um History-um orders.* subscribe pannudhu, so ella click-um varudhu, adhu kekkave illa. Mail-um Stock-um orders.new mattum subscribe pannudhu, adhuku prachanai illa.']),
        },
        gain: both(
          ['One wish is enough for many shelves, and also for shelves that open later.', 'Neraya shelf-ku ore oru wish podhum. Apram open aagura shelf-kum adhu podhum.'],
          ['One subscription is enough for many topics, and also for topics that come later.', 'Neraya topic-ku ore oru subscription podhum. Apram vara topic-kum adhu podhum.']),
        cost: both(
          ['You do not know what will come. Everybody must also give the shelves good names, in the same way.', 'Enna varum nu munnadiye theriyadhu. Ellarum shelf-ku ore maari nalla peru vekanum.'],
          ['You do not know what will come. Everybody must also give the topics good names, in the same way.', 'Enna varum nu munnadiye theriyadhu. Ellarum topic-ku ore maari nalla peru vekanum.']),
        when: both(
          ['You want a whole family of shelves, also the ones that do not exist yet.', 'Oru kudumbam maari irukura ella shelf-um venum na, innum varadhadhum serthu.'],
          ['One service must see everything of one family, such as a history of all orders.', 'Oru service-ku oru family la irukura ellame theriyanum na, ella order oda history maari.']),
        real: both(
          ['You tell the sweet seller, “Keep a box for me on every festival.” A new festival comes, and you get a box too.', 'Sweet kadaila “Ella pandigaikum enaku oru box vei” nu solra. Pudhusa oru pandigai vandhaalum unaku oru box varum.'],
          ['A weather app. It listens to weather.*, and a new city shows up by itself.', 'Weather app. Adhu weather.* ku subscribe pannum, pudhu city sertha adhu thaanave varum.']),
      },
      {
        id: 'read', name: 'The shop reads each page', tech: 'Content filter',
        good: {
          sim: { teams: ['C', 'M', 'K'], likes: { 0: 'C', 1: 'M' }, how: 'read', check: 0.3, every: 5 },
          ...both(
            ['Home 1 says, “Only pages about Chennai”, and home 2 says, “Only Mumbai.” The shop reads each page first, and then looks who wants it. So home 1 gets only C pages, and home 2 gets only M pages. No copy is unwanted.', 'Home 1 “Chennai pathi mattum” nu solludhu, Home 2 “Mumbai mattum” nu solludhu. Kadai mudhal-la ovvoru page-aiyum padichu, apram yaaruku venum nu paakudhu. So Home 1-ku C page mattum, Home 2-ku M page mattum varudhu. Vendadha copy edhuvum illa.'],
            ['The Chennai store asks only for orders from Chennai, and the Mumbai store only for its own. The broker looks into each message first, and then checks who wants it. So the Chennai store gets only C orders, and the Mumbai store gets only M orders. No copy is unwanted.', 'Chennai store “Chennai order mattum” nu kekkudhu, Mumbai store than order mattum kekkudhu. Broker mudhal-la ovvoru message ullaiyum paathu, apram yaaruku venum nu check pannudhu. So Chennai store-ku C order mattum, Mumbai store-ku M order mattum varudhu. Vendadha copy edhuvum illa.']),
        },
        bad: {
          sim: { teams: ['C', 'M', 'K'], likes: { 0: 'C', 1: 'M' }, how: 'read', check: 1, every: 2.6 },
          ...both(
            ['Today many pages come, and the shop must check each page for each home. That takes longer than writing a new page. So the pages wait on the shelf, and all homes get them late.', 'Inaiku neraya page varudhu, ovvoru page-aiyum ovvoru veetukaga kadai check pannanum. Pudhu page ezhudhuradha vida idhuku adhiga neram aagudhu. So page ellam shelf la wait pannudhu, ella veetukum late-a thaan varudhu.'],
            ['Today many orders come, and the broker must check each message against each rule. It cannot keep up. So the messages wait in the broker, and all services get them late.', 'Inaiku neraya order varudhu, ovvoru message-aiyum ovvoru rule-odaiyum broker check pannanum. Adhuku kattupadi aagala. So message ellam broker la wait pannudhu, ella service-kum late-a thaan varudhu.']),
        },
        gain: both(
          ['Each home gets exactly what it wants. The writers do not need a new shelf for each small wish.', 'Ovvoru veetukum venungradhu mattum correct-a varum. Ovvoru chinna wish-kum pudhu shelf theva illa.'],
          ['Each service gets exactly what it needs. You do not need a new topic for each small wish.', 'Ovvoru service-kum venungradhu mattum correct-a varum. Ovvoru chinna wish-kum pudhu topic theva illa.']),
        cost: both(
          ['The shop has much more work. And somebody must note every rule, and keep it right.', 'Kadaiku velai romba adhigam. Ella rule-aiyum yaaravadhu ezhudhi, sariya vechukanum.'],
          ['The broker has more work for each message. And a wrong rule hides messages, and nobody sees an error.', 'Ovvoru message-kum broker-ku velai adhigam. Rule thappa irundha message varave varadhu, error-um theriyadhu.']),
        when: both(
          ['A few homes want only a small part of a big shelf.', 'Periya shelf la irundhu konja bagam mattum sila veetuku venum na.'],
          ['A few services want only a small part of a big topic.', 'Periya topic la irundhu konja bagam mattum sila service-ku venum na.']),
        real: both(
          ['A person who finds houses. You say, “Two rooms, near the school”, and hear only about such houses.', 'Veedu paathu kudukuravanga. “Rendu room, school pakkathula” nu solra, andha maari veedu pathi mattum solluvanga.'],
          ['A job app. You ask for jobs in Madurai, and only those come to your phone.', 'Job app. Madurai la irukura job mattum kekkura, adhu mattum un phone-ku varum.']),
      },
    ],
  },
  {
    title: 'What if a reader is away?',
    types: [
      {
        id: 'live', name: 'Only if you are there', tech: 'Non-durable subscription',
        good: {
          sim: { writers: ['score'], every: 3, away: { home: 1, from: 6, long: 3, every: 21 } },
          ...both(
            ['Today is a big match, and a new score comes every few moments. Nobody is in home 2 for a short time, and a copy is lost. It does not matter. The next page has the newest score, and the old one is worth nothing.', 'Inaiku periya match, konja nerathuku oru thadava pudhu score varudhu. Home 2 la konja neram yaarum illa, oru copy poiduchu. Paravala. Adutha page la romba pudhu score irukum, pazhaya score-ku madhippe illa.'],
            ['Today is a big match, and a new score comes every few moments. Phone 2 is out of the network for a short time, and a copy is lost. It does not matter. The next message has the newest score, and the old one is worth nothing.', 'Inaiku periya match, konja nerathuku oru thadava pudhu score varudhu. Phone 2-ku konja neram network illa, oru copy poiduchu. Paravala. Adutha message la romba pudhu score irukum, pazhaya score-ku madhippe illa.']),
        },
        bad: {
          sim: { ...water },
          ...both(
            ['“No water tomorrow”, says the page. But just then nobody is in home 3, and the copy is lost. The people come back, and nobody tells them. The next day they stand there without water.', '“Naalaiku thanni varadhu” nu page la iruku. Aana appo paathu Home 3 la yaarum illa, copy poiduchu. Avanga thirumbi varanga, yaarum avanga kitta sollala. Adutha naal thanni illama nikkuranga.'],
            ['A new price comes. But just then Bill is down, and the copy is lost. Bill comes up again, and nobody tells it. So the bills still have the old price.', 'Pudhu price varudhu. Aana appo paathu Bill down, copy poiduchu. Bill marubadi up aagudhu, yaarum adhu kitta sollala. So bill la innum pazhaya price thaan iruku.']),
        },
        gain: both(
          ['The shop needs no boxes, and no old pages lie around. It is quick and cheap.', 'Kadaila box theva illa, pazhaya page edhuvum kidakaadhu. Fast, selavum kammi.'],
          ['The broker stores nothing, so it is very quick and cheap.', 'Broker edhaiyum store pannadhu, so romba fast, selavum kammi.']),
        cost: both(
          ['If you are not there, the copy is lost, and nobody tells you.', 'Nee anga illana copy poidum, adha yaarum unkitta solla maatanga.'],
          ['If a subscriber is down for only one second, it can miss a message, and nobody tells it.', 'Subscriber oru second down aanaalum message miss aagalam, adhu yaarukum theriyadhu.']),
        when: both(
          ['A new page soon takes the place of the old one.', 'Pudhu page seekiram vandhu, pazhaya page-ku badhila irukum na.'],
          ['Only the newest message counts, and the next one comes soon.', 'Romba pudhu message mattum thaan mukkiyam, adutha message-um seekiram varum na.']),
        real: both(
          ['The radio. If it is off, you miss the song, and it does not wait for you.', 'Radio. Adhu off-la irundha paattu miss aagidum, unakaga wait pannadhu.'],
          ['The moving car on the map of a taxi app. If one position is missing, the next one comes at once.', 'Taxi app map la nagara car. Oru position varala na kooda, adutha position udane varum.']),
      },
      {
        id: 'keep', name: 'The copies wait for you', tech: 'Durable subscription',
        good: {
          sim: { ...water, keep: true },
          ...both(
            ['Nobody is in home 3 again when the water page comes. But now its copy waits in its box. The people come back, and get it. So home 3 fills its pots in time.', 'Thanni page varum bodhu, marubadiyum Home 3 la yaarum illa. Aana ippo avanga copy avanga box la wait pannudhu. Avanga thirumbi vandha udane adhu kidaikudhu. So Home 3 nerathoda thanni pidichu vechukuranga.'],
            ['Bill is down again when the new price comes. But now its copy waits in its waiting line. Bill comes up again, and gets it. So the bills have the right price.', 'Pudhu price varum bodhu, marubadiyum Bill down. Aana ippo adhoda copy waiting line la wait pannudhu. Bill marubadi up aana udane adhu kidaikudhu. So bill la sariyana price iruku.']),
        },
        bad: {
          sim: { every: 3, keep: true, room: 4, away: { home: 1, from: 4, long: 24, every: 40 } },
          ...both(
            ['Home 2 goes on a long trip, and tells nobody. Its box has room for only four copies, and soon it is full. For each new copy the oldest one is thrown out, and is lost. When the people come back, a pile of old pages comes first.', 'Home 2 la irukuravanga neenda trip poitanga, yaarkittayum sollala. Avanga box la naalu copy-ku thaan idam, seekiram full aagidudhu. Ovvoru pudhu copy-kum romba pazhaya copy-a thooki poduvanga, adhu poiduchu. Avanga thirumbi vandha, mudhal-la pazhaya page thaan kuviyala varudhu.'],
            ['Stock is down for very long, and nobody notices. Its waiting line has room for only four copies, and soon it is full. For each new copy the oldest one is deleted, and is lost. When Stock is up again, a pile of old messages comes first.', 'Stock romba neram down, yaarum gavanikala. Adhoda waiting line la naalu copy-ku thaan idam, seekiram full aagidudhu. Ovvoru pudhu copy-kum romba pazhaya copy delete aagum, adhu poiduchu. Stock marubadi up aana, mudhal-la pazhaya message thaan kuviyala varudhu.']),
        },
        gain: both(
          ['You can be away for some time, and still get all copies that are in your box.', 'Konja neram nee illana kooda, un box la irukura ella copy-um unaku kidaikum.'],
          ['A service can be down for some time, or start again, and still gets all copies that are in its waiting line.', 'Oru service konja neram down aanaalum, restart aanaalum, adhoda waiting line la irukura ella copy-um adhuku kidaikum.']),
        cost: both(
          ['The boxes need room. Somebody must also watch for boxes that nobody empties.', 'Box-ku idam venum. Yaarume edukadha box iruka nu oruthar paathukanum.'],
          ['The broker needs memory or disk. Somebody must also watch for waiting lines that nobody reads.', 'Broker-ku memory illana disk venum. Yaarume padikadha waiting line iruka nu oruthar paathukanum.']),
        when: both(
          ['Every page is important, also when nobody is there.', 'Yaarum illadha nerathulaiyum ovvoru page-um mukkiyam na.'],
          ['Every message is important: orders, payments, prices.', 'Ovvoru message-um mukkiyam na: order, payment, price.']),
        real: both(
          ['The post office keeps your letters while you are away, but only for some days.', 'Nee oorla illadha bodhu post office un letter-a vechukum, aana konja naal thaan.'],
          ['A chat app. Your phone was off at night, and in the morning all messages come.', 'Chat app. Night phone off la irundhudhu, kaalaila ella message-um varudhu.']),
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
