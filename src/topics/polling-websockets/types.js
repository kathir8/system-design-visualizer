// The four common ways to get news from a server, each taught with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
const both = (shop, computer) => ({ shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })

export const typesIntro = {
  title: 'Four ways to hear the news',
  text: {
    en: 'Some news is in no hurry. Some news must come at once. Sometimes only one side talks, and sometimes both. An open line is quick, but it takes a place all the time. So there is more than one way, and the simplest one that is quick enough is the best.',
    ta: 'Sila news-ku avasarame illa. Sila news udane varanum. Sila neram oru pakkam mattum pesum, sila neram rendu pakkamum. Open line fast thaan, aana eppovum oru edatha pudichukum. Adhanala thaan vera vera vazhi. Thevaiyana vegathula irukura romba simple-aana vazhi thaan best.',
  },
}

export const typeGroups = [
  {
    title: 'A new question every time',
    types: [
      {
        id: 'poll', name: 'Ask again and again', tech: 'Polling',
        good: {
          sim: { every: 4.5, fix: 5, homes: [{}, {}] },
          ...both(
            ['Nobody is in a hurry today. Each home calls only now and then, and between the calls all lines are free. The mechanic has a lot of time for the cycles. The news comes a little late, and that is fine.', 'Inaiku yaarukum avasaram illa. Ovvoru veetla irundhum eppovavadhu thaan call varudhu, naduvula ella line-um free. Mechanic-ku cycle-a paaka neraya neram. News konjam late, aana paravala.'],
            ['No app is in a hurry today. Each one asks only now and then, and between the questions nothing stays open. The server has a lot of time for its work. The news comes a little late, and that is fine.', 'Inaiku endha app-kum avasaram illa. Ovvonnum eppovavadhu thaan kekkudhu, naduvula edhuvum open-a illa. Server-ku velai seiya neraya neram. News konjam late, aana paravala.']),
        },
        bad: {
          sim: { every: 0.4, fix: 5 },
          ...both(
            ['Everyone wants to know it first, so the homes call almost without a rest. Nearly every answer is “Not yet”. The mechanic is on the phone most of the time, and the repair hardly moves.', 'Ellarukum mudhal-la theriyanum, so gap-e illama call pannuranga. Kitta thatta ella badhil-um “Innum illa” thaan. Mechanic mukkalvaasi neram phone-la irukaaru, repair nagarave illa.'],
            ['Every app wants to know it first, so they ask almost without a rest. Nearly every answer is empty. The server spends most of its time on answers, and the real work hardly moves.', 'Ella app-kum mudhal-la theriyanum, so gap-e illama kekkudhu. Kitta thatta ella badhil-um kaali. Server mukkalvaasi neram badhil sollave selavu pannudhu, unmaiyaana velai nagarave illa.']),
        },
        gain: both(
          ['Very easy. Any phone can do it, and no line is taken between two calls. If one call fails, the next one brings the news.', 'Romba easy. Endha phone-laiyum pannalam, rendu call-ku naduvula line free. Oru call pogala naalum, adutha call la news vandhudum.'],
          ['Very easy. It is only normal requests, and they work everywhere. If one request fails, the next one brings the news.', 'Romba easy. Saadhaarana request thaan, ella edathulayum vela seiyum. Oru request pogala naalum, adutha request la news vandhudum.']),
        cost: both(
          ['Many calls for nothing, or late news. You can have one of them small, but not both.', 'Neraya veen call, illana late news. Rendula onna thaan kammi panna mudiyum.'],
          ['Many empty answers, or late news. You can have one of them small, but not both.', 'Neraya kaali badhil, illana late news. Rendula onna thaan kammi panna mudiyum.']),
        when: both(
          ['A small delay does not hurt, and there is not much news.', 'Konjam late aana paravala, news-um kammi thaan na.'],
          ['A small delay does not hurt, and there is not much news. When you are not sure, start here.', 'Konjam late aana paravala, news-um kammi thaan na. Sandhegam irundha idhula irundhu aarambi.']),
        real: both(
          ['You ask the tailor every few days if your clothes are ready.', 'Thuni ready aa nu tailor kitta rendu moonu naalaiku oru thadava kekkuradhu.'],
          ['A page that shows if your train is on time, or where your parcel is. It asks again after some time.', 'Train correct time-ku varudha, parcel enga iruku nu kaatura page. Konja neram kazhichu marubadi kekkum.']),
      },
      {
        id: 'long', name: 'Stay until there is news', tech: 'Long polling',
        good: {
          sim: { how: 'long', fix: 6 },
          ...both(
            ['Big repairs today, so there is news only now and then. The homes stay on the line and wait. When a cycle is ready, they hear it at once, and nobody hears “Not yet”.', 'Inaiku periya repair, so eppovavadhu thaan news. Veetla irukuravanga line-laye wait pannuranga. Cycle ready aana udane theriyudhu, “Innum illa” nu yaarum kekkala.'],
            ['There is news only now and then today. The server holds each request until there is something to say. Then the app gets it at once, and no answer is empty.', 'Inaiku eppovavadhu thaan news. Solla edhavadhu vara varaikum server ovvoru request-aiyum pidichu vekkudhu. Vandha udane app-ku pogudhu, kaali badhil-e illa.']),
        },
        bad: {
          sim: { how: 'long', fix: 1.2, homes: [{}, {}] },
          ...both(
            ['Only small repairs today, so a cycle is ready every moment. After every single answer the call ends, and the home must call again. The mechanic is on the phone about half of the time.', 'Inaiku chinna chinna repair, so adikkadi oru cycle ready. Ovvoru badhilukum apram call mudinjidudhu, marubadiyum call pannanum. Mechanic paadhi neram phone-laye irukaaru.'],
            ['Today there is news every moment. After every single answer the request ends, and the app must send a new one. The server spends about half of its time on new requests.', 'Inaiku adikkadi news. Ovvoru badhilukum apram request mudinjidudhu, app marubadiyum pudhusa anuppanum. Server paadhi neram pudhu request-a paakave selavu pannudhu.']),
        },
        gain: both(
          ['The news comes at once, and there are no calls for nothing. The homes need nothing new, only a normal phone.', 'News udane theriyum, veen call illa. Pudhusa edhuvum thevai illa, saadhaarana phone podhum.'],
          ['The news comes at once, and there are very few empty answers, only after a long quiet time. It is still a normal request, so it works almost everywhere.', 'News udane varum, kaali badhil romba kammi, romba neram news illa na mattum thaan. Idhuvum saadhaarana request thaan, so kitta thatta ella edathulayum vela seiyum.']),
        cost: both(
          ['Each waiting home takes a line. And after each answer, somebody must call again.', 'Wait pannura ovvoru veedum oru line-a pudichukum. Ovvoru badhilukum apram marubadi call pannanum.'],
          ['Each waiting request takes a place on the server. And after each answer, a new request is needed.', 'Wait pannura ovvoru request-um server la oru edatha pudichukum. Ovvoru badhilukum apram pudhu request venum.']),
        when: both(
          ['The news is rare, but must come at once, and you cannot keep one line open all day.', 'News kammi, aana udane theriyanum, naal full-a line-a open-a vechuka mudiyadhu na.'],
          ['The news is rare, but must come at once, and something on the way does not allow a connection that stays open.', 'News kammi, aana udane varanum, vazhila edho onnu open-aana connection-a vidadhu na.']),
        real: both(
          ['You call the doctor’s clinic, and they say, “Hold on, I tell you when the doctor is free.”', 'Clinic-ku call panna, “Line-la irunga, doctor free aana udane solren” nu solluvanga.'],
          ['Older chat pages. Also programs that wait for the next message of a chat bot.', 'Pazhaya chat page. Chat bot-ku adutha message vara wait pannura program-um idha use pannum.']),
      },
    ],
  },
  {
    title: 'The line stays open',
    types: [
      {
        id: 'sse', name: 'Only listen', tech: 'Server-Sent Events',
        good: {
          sim: { how: 'stream', fix: 1.2 },
          ...both(
            ['Many small repairs today, so there is a lot of news. Each home calls only once and listens. One piece of news after the other comes on the same call, and nobody calls again.', 'Inaiku neraya chinna repair, so neraya news. Ovvoru veetla irundhum ore oru call panni kekkuranga. Onnu mela onnu news adhe call la varudhu, yaarum marubadi call pannala.'],
            ['There is a lot of news today. Each app sends only one request, and the answer never ends. One piece of news after the other comes on it, and no app asks again.', 'Inaiku neraya news. Ovvoru app-um ore oru request anuppudhu, adhoda badhil mudiyave illa. Onnu mela onnu news adhula varudhu, endha app-um marubadi kekkala.']),
        },
        bad: {
          sim: { how: 'stream', fix: 4, wish: 3, homes: [{}, {}] },
          ...both(
            ['Today the homes also want to say something: “Please add a bell.” But on this line they can only listen. So they make a second call for each thing, and the phone rings a lot again.', 'Inaiku veetla irukuravangalum edhavadhu sollanum: “Oru bell podunga.” Aana indha line la kekka mattum thaan mudiyum. So ovvonnukum rendavadhu call, phone marubadiyum neraya adikudhu.'],
            ['Today the apps also want to send something. But on this connection only the server can talk. So each app sends one more request for each message, and there are many requests again.', 'Inaiku app-um edhavadhu anuppanum. Aana indha connection la server mattum thaan pesa mudiyum. So ovvoru message-kum innoru request, marubadiyum neraya request aagudhu.']),
        },
        gain: both(
          ['One call brings all the news, one after the other. If the line breaks, the phone calls again by itself.', 'Ore call la ella news-um onnu mela onnu varum. Line cut aana, phone adhuvave marubadi call pannum.'],
          ['One normal request brings all the news. If it breaks, the browser usually connects again by itself, and tells the server the number of the last news it got.', 'Ore saadhaarana request la ella news-um varum. Adhu odanja, browser mukkalvaasi adhuvave marubadi connect panni, kadaisiya endha news vandhudhu nu server kitta sollum.']),
        cost: both(
          ['The homes can only listen. And each listener takes a line all day.', 'Veetla irukuravanga kekka mattum thaan mudiyum. Ovvoruthar-um naal full-a oru line-a pudichukuvanga.'],
          ['Only the server can talk, and only with text. Each app holds a connection open. An older kind of connection, HTTP/1.1, lets a browser keep only about six to one website.', 'Server mattum thaan pesum, adhuvum text mattum. Ovvoru app-um oru connection-a open-a vechukum. Pazhaya HTTP/1.1 la, oru browser oru website-ku sumaar aaru connection thaan vechuka mudiyum.']),
        when: both(
          ['The shop has a lot to tell, and the homes only listen.', 'Kadai la solla neraya iruku, veetla kekka mattum thaan poranga na.'],
          ['The server has a lot to tell, and the app only shows it.', 'Server-ku solla neraya iruku, app adha kaatuna mattum podhum na.']),
        real: both(
          ['The cricket commentary on the radio. You hear every ball, but you cannot talk back.', 'Radio la cricket commentary. Ovvoru ball-um kekkalam, aana nee thirumba pesa mudiyadhu.'],
          ['A live cricket score, or an AI chat that writes its answer word by word.', 'Live cricket score, illana badhil-a vaarthai vaarthaiya ezhudhura AI chat.']),
      },
      {
        id: 'ws', name: 'Open line', tech: 'WebSocket',
        good: {
          sim: { how: 'open', fix: 3, wish: 3, homes: [{}, {}] },
          ...both(
            ['Both sides have a lot to say today. The mechanic tells the news, and the homes ask for small things in between. All of it goes over the one call that each home made in the morning.', 'Inaiku rendu pakkamum pesa neraya iruku. Mechanic news solluraaru, naduvula veetla irundhu chinna chinna vishayam kekkuranga. Ellame kaalaila panna andha ore call la nadakudhu.'],
            ['Both sides have a lot to say today. The server sends news, and the apps send messages in between. All of it goes over the one connection that each app opened at the start.', 'Inaiku rendu pakkamum pesa neraya iruku. Server news anuppudhu, naduvula app message anuppudhu. Ellame aarambathula open panna andha ore connection la nadakudhu.']),
        },
        bad: {
          sim: { how: 'open', fix: 1.6, cut: 8, homes: [{}, {}] },
          ...both(
            ['The line breaks now and then, and nobody notices it at first. What the mechanic says into a dead line is lost. After a while the home notices the silence, and must call again.', 'Line appappo cut aagudhu, mudhal-la yaarukum theriyala. Mechanic cut aana line la sonna news tholanju poiduchu, yaarukum kekkala. Konja neram kazhichu thaan veetla kavanichu, marubadi call pannuranga.'],
            ['The connection breaks now and then, and nobody notices it at first. What the server sends into a broken connection is lost. After a while the app notices the silence, and must connect again.', 'Connection appappo odayudhu, mudhal-la yaarukum theriyala. Odanja connection la server anuppuna news tholanju poiduchu, app-ku varala. Konja neram kazhichu thaan app kavanichu, marubadi connect pannudhu.']),
        },
        gain: both(
          ['Both sides can speak at any moment, and no time goes into new calls.', 'Rendu pakkamum eppo venalum pesalam, pudhu call pannura neram michcham.'],
          ['Both sides can send at any moment, and no time goes into new requests. Text and files can both travel on it.', 'Rendu pakkamum eppo venalum anuppalam, pudhu request-ku aagura neram michcham. Text-um file-um rendume idhula pogum.']),
        cost: both(
          ['A line for each home, all day. If it breaks, you must notice it, call again, and ask what you missed.', 'Ovvoru veetukum naal full-a oru line. Cut aana, neeye kavanichu, marubadi call panni, enna miss aachu nu kekkanum.'],
          ['An open connection for each app, all day. If it breaks, your code must notice it, connect again, and ask what it missed.', 'Ovvoru app-kum naal full-a oru open connection. Odanja, un code thaan kavanichu, marubadi connect panni, enna miss aachu nu kekkanum.']),
        when: both(
          ['Both sides talk a lot, and nobody wants to wait.', 'Rendu pakkamum neraya pesanum, yaarukum wait panna pidikadhu na.'],
          ['Both sides send a lot, and every moment counts.', 'Rendu pakkamum neraya anuppanum, ovvoru nodiyum mukkiyam na.']),
        real: both(
          ['A long phone talk with a friend. Both of you speak whenever you want.', 'Friend kooda neram pogama phone pesuradhu. Rendu perum thonum bodhu pesalam.'],
          ['Chat, online games, and a page where many people write in one document together.', 'Chat, online game, oru document la neraya per serndhu ezhudhura page.']),
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
