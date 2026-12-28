// Every type of API gateway, taught with a good day and a bad day.
// `name` and `tech` are always English. Code for each type lives in notes.js, not here. Every explanation has a `shop` and a
// `computer` version, each in `en` and `ta`, and the page shows the one that matches the picture.
const words = (en, ta) => ({ en, ta })

export const typesIntro = {
  title: 'What it does, and how many you need',
  text: words(
    'Two questions make the difference. What should the front door do for everybody? It can send, check, join or translate, and many do all four. And is one front door enough, or does each kind of visitor or each team get its own? No answer is the best one for everybody. Pick a type, and see its good day and its bad day.',
    'Rendu kelvi thaan vithyasam. Andha vaasal ellarukum enna velai seiyanum? Anuppalam, check pannalam, serkalam, translate pannalam. Neraya idathula naalum nadakum. Apram, ore vaasal podhuma, illa ovvoru vagai aalukum, ovvoru team-kum thani vaasal venuma? Ellarukum ore badhil kidaiyadhu. Oru type-a select panni, adhoda nalla naal, ketta naal rendaiyum paaru.'),
}

export const typeGroups = [
  {
    title: 'What does it do for everybody?',
    types: [
      {
        id: 'route', name: 'Knows every room', tech: 'Gateway routing',
        good: {
          shop: words(
            'The Marks room has a new form, and a second teacher for it. Most parents still have the old form. Geetha looks at the form. The old one goes to the old teacher, the new one to the new teacher. Everybody gets an answer, and nobody at the window has to know that there are two.',
            'Marks room la pudhu form vandhuruku, adhuku rendavadhu teacher-um irukanga. Mukkalvaasi parents kitta innum pazhaya form thaan. Geetha form-a paakuranga. Pazhasu pazhaya teacher-ku, pudhusu pudhu teacher-ku. Ellarukum badhil kidaikudhu, rendu teacher irukanga nu window la nikkuravangaluku theriya vendam.'),
          computer: words(
            'Marks has a new version, and the old one still runs. Most phones have the old app, so they ask for /v1/marks. New apps ask for /v2/marks. The gateway reads this, and sends each request to the right version. Every phone gets an answer from the same address.',
            'Marks service-ku pudhu version vandhuruku, pazhasum innum odudhu. Mukkalvaasi phone la pazhaya app, adhu /v1/marks nu kekum. Pudhu app /v2/marks nu kekum. Gateway adha padichu, ovvoru request-aiyum sariyana version-ku anuppum. Ella phone-kum ore address la irundhu badhil varudhu.'),
        },
        bad: {
          shop: words(
            'Today the school opens a new Food room. The teacher is ready, but nobody told Geetha. Food is not on her list. When a parent asks about lunch, she says: “We have no such room.” Those parents leave with nothing, and the new teacher sits there alone.',
            'Inaiku school la pudhusa oru Food room open aagudhu. Teacher ready, aana Geetha kitta yaarum sollala. Avanga list la Food illa. Lunch pathi ketta, “Appadi oru room illa” nu solluranga. Andha parents verum kaiyoda kelambidranga, pudhu teacher thaniya ukkandhu irukanga.'),
          computer: words(
            'Today the team starts a new Food service. It runs well, but nobody added it to the list of the gateway. When a phone asks for food, the gateway answers 404, not found. Those requests fail, and the new service has nothing to do.',
            'Inaiku team pudhusa oru Food service start pannuranga. Adhu nalla odudhu, aana gateway list la adha yaarum serkala. Food kekura phone-ku gateway 404, not found, nu badhil anuppudhu. Andha request ellam fail aagudhu, pudhu service-ku velaiye illa.'),
        },
        gain: {
          shop: words('Rooms can move, split or get a second teacher, and parents still come to the same window.', 'Room maaralam, rendaa piriyalam, rendavadhu teacher varalam. Parents eppovum adhe window-ku vandha podhum.'),
          computer: words('Services can move, split or run in two versions, and apps still use the same address.', 'Service maaralam, rendaa piriyalam, rendu version la odalam. App-ku eppovum adhe address thaan.'),
        },
        cost: {
          shop: words('The list at the window must always be up to date. What is not on it cannot be found.', 'Window la irukura list eppovum correct-a irukanum. Adhula illadhadhu yaarukum kidaikadhu.'),
          computer: words('The list of routes must always be up to date. A service that is not on it cannot be found.', 'Route list eppovum correct-a irukanum. Adhula illadha service yaarukum kidaikadhu.'),
        },
        when: {
          shop: words('There are several rooms, and they change more often than the parents want to learn.', 'Pala room iruku, adhu adikadi maarudhu, parents-aala ovvoru thadavaiyum kathuka mudiyadhu na.'),
          computer: words('You have several services, and old and new apps are used at the same time.', 'Pala service iruku, pazhaya app-um pudhu app-um ore nerathula use pannuranga na.'),
        },
        real: {
          shop: words('A waiter in a small hotel. He takes the tea order to one cook and the dosa order to another, and brings you both. You never go to the kitchen.', 'Chinna hotel la waiter. Tea order oru master kitta, dosa order innoru master kitta. Rendaiyum avare kondu varuvaar, nee kitchen-ku poga vendam.'),
          computer: words('A ticket app that you did not update for a year, and it still works next to the new one.', 'Oru varushama update pannadha ticket app. Pudhu app pakkathula adhuvum innum velai seiyum.'),
        },
      },
      {
        id: 'check', name: 'Does the common work for all', tech: 'Gateway offloading',
        good: {
          shop: words(
            'Geetha checks the card for every slip, no matter which room it is for. Then a new Food room opens. Geetha adds it to her list, and it is guarded at once, without one more rule. Strangers without a card are sent away at the window, also when they ask for Food.',
            'Endha room-ku slip vandhaalum, Geetha mudhalla card-a check pannuranga. Apram pudhusa oru Food room open aagudhu. Geetha adha list la serkuranga, udane adhukum kaaval vandhuduchu, pudhu rule edhuvum vendam. Card illadhavanga window laye verum kaiyoda thirumbi poranga, Food ketta kooda.'),
          computer: words(
            'Here the token check is set for the whole gateway, and not for each route. A route says which address goes to which service. Then a new Food service starts. The team adds one route, and the same check works for it at once. Requests without a token fail at the gateway, also when they ask for Food.',
            'Inga token check muzhu gateway-kum serthu set panni iruku, ovvoru route-kum thaniya illa. Endha address endha service-ku pogum nu solradhu thaan route. Apram pudhusa oru Food service start aagudhu. Team oru route serkuranga, adhe check udane adhukum velai seiyudhu. Token illadha request gateway laye fail aagum, Food ketta kooda.'),
        },
        bad: {
          shop: words(
            'The father of Varun has a real card, so Geetha writes “Varun’s father” on his slip and lets it in. But he asks for the marks of Nila! The Marks room thinks that the window has checked everything, and gives them to him. Geetha checks who somebody is. Whose marks he may see, only the room can know.',
            'Varun appa kitta unmaiyana card iruku, so Geetha slip la “Varun’s father” nu ezhudhi, adha ulla anuppuranga. Aana avar Nila oda marks-a kekuranga! Window la ellam check panniyachu nu Marks room nenachu, adha kuduthuduranga. Yaar vandhurukanga nu Geetha paapanga. Yaar marks-a avar paakalam nu room-ku mattum thaan theriyum.'),
          computer: words(
            'The father of Varun has a good token, so the gateway adds “Varun’s father” to his request and lets it in. But it asks for the marks of Nila! The Marks service thinks that everything is checked, and sends them. The gateway checks who the user is. Whose marks he may see, the service must check itself.',
            'Varun appa kitta nalla token iruku, so gateway avar request la “Varun’s father” nu serthu, adha ulla vidudhu. Aana adhu Nila oda marks-a kekudhu! Ellam check aayiduchu nu Marks service nenachu, adha anuppidudhu. User yaaru nu gateway check pannum. Yaar marks-a avar paakalam nu andha service thaan check pannanum.'),
        },
        gain: {
          shop: words('A rule is made once, and it is the same for every room. Teachers have time for the answers.', 'Rule-a oru thadava potta podhum, ella room-kum adhe thaan. Teachers-ku badhil solla neram kidaikum.'),
          computer: words('A rule is written once, and it is the same for every service. The services stay small.', 'Rule-a oru thadava ezhudhuna podhum, ella service-kum adhe thaan. Service ellam chinnadhave irukum.'),
        },
        cost: {
          shop: words('Rooms can trust the window too much. And a back door to a room makes all checks useless.', 'Room ellam window-a romba nambidum. Pinnadi kadhavu onnu open-a irundha, endha check-um udhavadhu.'),
          computer: words('Services can trust the gateway too much. And if a service is open to the internet, the checks are useless there.', 'Service ellam gateway-a romba nambidum. Oru service internet-ku open-a irundha, anga indha check udhavadhu.'),
        },
        when: {
          shop: words('Every room needs the same check, the same counting or the same notes.', 'Ella room-kum adhe card check, adhe slip limit, adhe kurippu venum na.'),
          computer: words('Every service needs the same login check, limits or logs.', 'Ella service-kum adhe login check, limit, illana log venum na.'),
        },
        real: {
          shop: words('The ticket check at the gate of a big fair. Inside, the rides still check who is tall enough.', 'Periya exhibition gate la ticket check. Ulla rattinam kitta, evlo uyaram nu avanga thaniya check pannuvanga.'),
          computer: words('Your exam results. The front door sees that you logged in. The results service checks that they are yours.', 'Un exam results. Nee login pannita nu front door paakum. Adhu un results thaana nu results service check pannum.'),
        },
      },
      {
        id: 'join', name: 'One sheet from many rooms', tech: 'Gateway aggregation',
        good: {
          shop: words(
            'It is Monday morning, and all parents are on the way to work. Each one gives one slip, and wants marks, fees and bus time. Three helpers run at the same moment, and all three rooms are quick. Each parent makes one trip and leaves with a full sheet.',
            'Monday kaalai, ella parents-um velaiku kelambi irukanga. Ovvoruthar-um ore slip kudukuranga, marks, fees, bus time moonum venum. Moonu helper ore nerathula oduranga, moonu room-um fast. Ovvoru parent-um ore thadava vandhu, muzhu sheet-oda poranga.'),
          computer: words(
            'It is Monday morning, and many phones open the app. Each one sends one request for the whole first screen. The gateway asks three services at the same moment, and all three are quick. Each phone gets one full answer.',
            'Monday kaalai, neraya phone app-a open pannudhu. Ovvonnum mudhal screen-ku ore oru request anuppudhu. Gateway ore nerathula moonu service-aiyum kekudhu, moonum fast. Ovvoru phone-kum ore muzhu badhil varudhu.'),
        },
        bad: {
          shop: words(
            'Today the Bus room is slow, but not shut. Marks and fees are on the sheet quickly. The bus time comes much later, just before Geetha would stop waiting. So the sheet lies on the table, and each parent waits for the slowest room. Even a parent who only wants the marks waits as long, if he asks for the full sheet.',
            'Inaiku Bus room romba slow, aana moodala. Marks-um fees-um sheet la seekirama vandhudum. Bus time romba late-a, Geetha “podhum” nu niruthuradhuku konjam munnadi thaan varudhu. So sheet table laye kedakudhu, ovvoru parent-um romba slow-ana room-kaaga wait pannuranga. Marks mattum venum na kooda, muzhu sheet ketta avlo neram wait pannanum.'),
          computer: words(
            'Today the Bus service is slow, but not down. Marks and fees are at the gateway quickly. The bus time comes much later, just before the timeout. So the gateway sends nothing until then, and each phone waits for the slowest service. If a screen shows only the marks, it waits as long for nothing.',
            'Inaiku Bus service romba slow, aana down illa. Marks-um fees-um gateway-ku seekirama vandhudum. Bus time romba late-a, timeout-ku konjam munnadi thaan varudhu. So adhu varaikum gateway edhuvum anuppadhu, ovvoru phone-um romba slow-ana service-kaaga wait pannudhu. Marks mattum kaatura screen kooda summa avlo neram wait pannudhu.'),
        },
        gain: {
          shop: words('One trip over the long road brings everything.', 'Neela road la oru thadava vandha podhum, ellam kidaikum.'),
          computer: words('One request over the slow network brings a whole screen.', 'Slow network la ore request podhum, muzhu screen-um varum.'),
        },
        cost: {
          shop: words('The sheet is only as quick as the slowest room. The window needs a table and somebody who puts it together.', 'Romba slow-ana room evlo vegamo, sheet-um avlo thaan. Adha serthu vekka window la table-um aal-um venum.'),
          computer: words('The answer is only as quick as the slowest service. The gateway needs memory, a timeout and more code.', 'Romba slow-ana service evlo vegamo, badhil-um avlo thaan. Gateway-ku memory, timeout, innum konjam code venum.'),
        },
        when: {
          shop: words('Parents live far away and need several answers together.', 'Parents dhoorama irukanga, pala badhil onna venum na.'),
          computer: words('Phones are on a slow network, and one screen needs several services.', 'Phone slow network la iruku, oru screen-ku pala service venum na.'),
        },
        real: {
          shop: words('A full thali. You order once, and rice, curry and sweet come from different cooks on one plate.', 'Full meals. Oru thadava order pannina podhum, saadham, kuzhambu, sweet vera vera cook kitta irundhu ore thattula varum.'),
          computer: words('The first screen of a shopping app: your name, your cart and the offers of today.', 'Shopping app oda mudhal screen: un peru, un cart, inaiku offer.'),
        },
      },
      {
        id: 'translate', name: 'Speaks both languages', tech: 'Protocol and format translation',
        good: {
          shop: words(
            'Some families came from the north, and they write their slips in Hindi. The Fees teacher reads only Tamil. Geetha knows both. She writes each slip again in Tamil, and writes the answer in Hindi. Everybody understands, and nobody has to learn a new language.',
            'Sila family north la irundhu vandhavanga, avanga slip-a Hindi la ezhudhuranga. Fees teacher-ku Tamil mattum thaan padika theriyum. Geetha-ku rendum theriyum. Avanga ovvoru slip-aiyum Tamil la maathi ezhudhi, badhil-a Hindi la ezhudhi kudukuranga. Ellarukum puriyudhu, yaarum pudhu mozhi kathuka vendam.'),
          computer: words(
            'The Fees service is many years old, and reads only XML. New apps send JSON. Both are ways to write data. The gateway turns each request from JSON into XML, and each answer back into JSON. Both sides understand, and the old code can stay.',
            'Fees service romba varusham pazhasu, adhuku XML mattum thaan puriyum. Pudhu app JSON la anuppum. Rendum data-va ezhudhura vidham. Gateway ovvoru request-aiyum JSON la irundhu XML-ku maathum, badhil-a thirumba JSON-ku maathum. Rendu pakkamum puriyudhu, pazhaya code appadiye irukalam.'),
        },
        bad: {
          shop: words(
            'From today the Fees teacher writes a second line on each answer: the last day to pay. The word list of Geetha does not have it, so she leaves this line out. The parents read how much to pay, but not until when. Nobody at the window notices that something is missing.',
            'Inaila irundhu Fees teacher ovvoru badhil layum rendavadhu line ezhudhuranga: kadaisi naal eppo nu. Geetha oda word list la adhu illa, so andha line-a vittuduranga. Evlo kattanum nu parents-ku theriyudhu, eppokulla nu theriyala. Edho miss aagudhu nu window la yaarum gavanikala.'),
          computer: words(
            'From today the Fees service sends one more field: the last day to pay. This gateway passes on only the fields in its list, and the new one is not there. So it is left out. The app shows how much to pay, but not until when. And there is no error.',
            'Inaila irundhu Fees service innoru field anuppudhu: kadaisi naal. Indha gateway adhoda list la irukura field mattum thaan anuppum, pudhusu adhula illa. So adhu vittu pogudhu. Evlo kattanum nu app kaatudhu, eppokulla nu kaatala. Error-um varala.'),
        },
        gain: {
          shop: words('Both sides keep their own language, and an old room can stay as it is.', 'Rendu pakkamum avanga avanga mozhi thaan. Pazhaya room appadiye irukalam.'),
          computer: words('Both sides keep their own format, and an old service can stay as it is.', 'Rendu pakkamum adhadhu format thaan. Pazhaya service appadiye irukalam.'),
        },
        cost: {
          shop: words('Each slip takes longer at the window. When a room adds something, the word list must change too.', 'Ovvoru slip-kum window la adhiga neram aagum. Oru room edhavadhu serthaa, word list-aiyum maathanum.'),
          computer: words('Each request takes a little longer. When a service adds something, the list in the gateway must change too.', 'Ovvoru request-kum konjam adhiga neram aagum. Oru service edhavadhu serthaa, gateway list-aiyum maathanum.'),
        },
        when: {
          shop: words('One side cannot learn the language of the other side.', 'Oru pakkam irukuravangaala innoru pakkam oda mozhiya kathuka mudiyadhu na.'),
          computer: words('An old service must work with new apps, or services inside speak gRPC and the apps do not.', 'Pazhaya service pudhu app-oda velai seiyanum na. Illana ulla service gRPC pesudhu, app-ku adhu theriyadhu na.'),
        },
        real: {
          shop: words('A friend who comes along to an office in another state and speaks for you.', 'Vera state office-ku kooda vandhu, unakaaga pesura friend.'),
          computer: words('A new phone app that shows data from a very old computer system of an office.', 'Oru office oda romba pazhaya computer system la irukura data-va kaatura pudhu phone app.'),
        },
      },
    ],
  },
  {
    title: 'How many, and for whom?',
    types: [
      {
        id: 'one', name: 'One window for all', tech: 'Single API gateway',
        good: {
          shop: words(
            'All parents and all rooms use the window of Geetha. Today the school changes from white cards to blue ones, and every parent already has a blue card. The school tells only Geetha. From that moment she takes only blue cards, for every room. One place, one change.',
            'Ella parents-um, ella room-um Geetha window thaan use pannuranga. Inaiku school white card-a vittu blue card-ku maarudhu, ella parent kittaiyum blue card munnadiye iruku. School Geetha kitta mattum solludhu. Appo irundhu ella room-kum avanga blue card mattum thaan vaanguranga. Ore edam, ore maatram.'),
          computer: words(
            'All apps and all services use the same gateway. Today the team changes to a new kind of token, and every phone already has one. Only the gateway gets a new setting. From that moment it takes only new tokens, for every service. One place, one change.',
            'Ella app-um, ella service-um ore gateway thaan use pannudhu. Inaiku team pudhu vagai token-ku maaruranga, ella phone layum adhu munnadiye iruku. Gateway-ku mattum pudhu setting. Appo irundhu ella service-kum adhu pudhu token mattum thaan vaangum. Ore edam, ore maatram.'),
        },
        bad: {
          shop: words(
            'It rains hard, and lots of parents ask when the bus comes. They all stand in the one line, and it grows. Behind them stand parents who only want marks or fees. Those two rooms have nearly nothing to do, but their parents wait as long as the others.',
            'Semma mazhai, bus eppo varum nu neraya parents kekuranga. Ellarum irukura ore line la nikkuranga, line perusa aagudhu. Avanga pinnadi marks illana fees mattum venum nu nikkuravanga. Andha rendu room-kum kitta thatta velaiye illa, aana avangalum mathavanga maariye wait pannuranga.'),
          computer: words(
            'It rains hard, and lots of phones ask when the bus comes. All requests wait at the one gateway, more and more of them. Behind them wait requests for marks and fees. Those two services have nearly nothing to do, but their requests wait as long as the others.',
            'Semma mazhai, bus eppo varum nu neraya phone kekudhu. Ella request-um ore gateway kitta wait pannudhu, adhu yeritte pogudhu. Pinnadi marks, fees kekura request-um wait pannudhu. Andha rendu service-kum kitta thatta velaiye illa, aana adhoda request-um mathadhu maariye wait pannudhu.'),
        },
        gain: {
          shop: words('One place to go, one list, and one person to tell.', 'Poga ore edam, ore list, solla ore aal.'),
          computer: words('One address, one list of rules, and one part to look after.', 'Ore address, ore rule list, paathuka ore part.'),
        },
        cost: {
          shop: words('A crowd for one room makes everybody wait. And every room must ask the same person for each change.', 'Oru room-kaaga kootam vandha, ellarum wait pannanum. Ovvoru maatrathukum ella room-um adhe aal kitta thaan kekanum.'),
          computer: words('A rush for one service can slow down all of them. And all teams wait for the people who change this one gateway.', 'Oru service-ku request kuvinja, ellam slow aagalam. Ovvoru maatrathukum ella team-um indha gateway-a paathukuravangalukaaga wait pannanum.'),
        },
        when: {
          shop: words('The school is not big, and all parents want about the same.', 'School romba perusu illa, ella parents-kum kitta thatta ore maari thaan venum na.'),
          computer: words('You have a small team, a few services, and apps that need about the same.', 'Chinna team, konjam service, app ellathukum kitta thatta ore maari thaan venum na.'),
        },
        real: {
          shop: words('The one office window of a small school.', 'Chinna school la irukura ore oru office window.'),
          computer: words('A new food app in one town, with one app and four services.', 'Oru oorla mattum irukura pudhu food app. Ore app, naalu service.'),
        },
      },
      {
        id: 'own', name: 'A window for each kind of visitor', tech: 'Backend for frontend (BFF)',
        good: {
          shop: words(
            'Some parents stop their scooter for a moment, and want only a small note: marks and bus time. Grandparents sit down and like to read everything. So Geetha writes small notes at window 1, and Salma writes long sheets at window 2. Both ask the same rooms, and everybody gets what fits.',
            'Sila parents scooter-a oru nimisham niruthi, oru chinna note mattum kekuranga: marks, bus time. Thatha paati ukkandhu ellathaiyum padikanum nu aasai paduvanga. So window 1 la Geetha chinna note ezhudhuranga, window 2 la Salma neela sheet ezhudhuranga. Rendu perum adhe room kitta thaan kekuranga, ellarukum avangaluku yetha maari kidaikudhu.'),
          computer: words(
            'The phone app has a small screen, and wants only marks and bus time. The website has a big screen, and shows everything. So each has its own gateway, made only for it. The phone gets a short answer, the website a long one. Behind them are the same services.',
            'Phone app-ku chinna screen, marks-um bus time-um mattum podhum. Website-ku periya screen, adhu ellathaiyum kaatum. So ovvonnukum thani gateway, adhukaagave senjadhu. Phone-ku chinna badhil, website-ku neela badhil. Pinnadi irukuradhu adhe service thaan.'),
        },
        bad: {
          shop: words(
            'From today the Marks room gives letters, such as A or B, and no numbers. Geetha changes her note at once. Nobody told Salma, and her sheet has room only for numbers. So the marks stay empty on every long sheet. Each change must now be made twice.',
            'Inaila irundhu Marks room number-ku badhila A, B maari ezhuthu kudukudhu. Geetha than note-a udane maathitanga. Salma kitta yaarum sollala, avanga sheet la number-ku mattum thaan edam. So ella neela sheet layum marks kaaliyave iruku. Ini ovvoru maatrathaiyum rendu thadava pannanum.'),
          computer: words(
            'From today the Marks service sends letters, such as A or B, and no numbers. The gateway of the phone app is changed at once. The one of the website is forgotten, and it knows only numbers. So the marks stay empty on every web page. Each change must now be made twice.',
            'Inaila irundhu Marks service number-ku badhila A, B maari ezhuthu anuppudhu. Phone app oda gateway-a udane maathitanga. Website oda gateway-a marandhutanga, adhuku number mattum thaan theriyum. So ella web page layum marks kaaliyave iruku. Ini ovvoru maatrathaiyum rendu thadava pannanum.'),
        },
        gain: {
          shop: words('Each visitor gets just what fits, and one window can change without the other.', 'Ovvoruthar-kum yetha maari kidaikum. Oru window-a maathuna, innonna thoda vendam.'),
          computer: words('Each app gets just what its screen needs, and its team can change its gateway alone.', 'Ovvoru app-kum adhoda screen-ku thevaiyanadhu mattum varum. Andha team avanga gateway-a thaniya maathikalam.'),
        },
        cost: {
          shop: words('Two windows need two people, and much of the work is done twice.', 'Rendu window-ku rendu aal venum. Neraya velai rendu thadava nadakum.'),
          computer: words('More programs to run and look after, and much of the code is written twice.', 'Oda vekka, paathuka neraya program. Neraya code-a rendu thadava ezhudhanum.'),
        },
        when: {
          shop: words('Visitors want very different things from the same rooms.', 'Adhe room kitta, varavanga romba vera vera vishayam kekuranga na.'),
          computer: words('A phone app, a website and a TV app need very different answers from the same services.', 'Phone app, website, TV app moonukum adhe service kitta irundhu romba vera vera badhil venum na.'),
        },
        real: {
          shop: words('A hotel with one counter for parcels and another for families who sit and eat. The kitchen is the same.', 'Parcel-ku oru counter, ukkandhu saapidura family-ku innoru idam. Kitchen onnu thaan.'),
          computer: words('A cricket app. The phone shows only the score, the big TV shows the score, the players and the next match.', 'Cricket app. Phone la score mattum, periya TV la score, players, adutha match ellam.'),
        },
      },
      {
        id: 'team', name: 'A window for each group of rooms', tech: 'Gateway per domain or team',
        good: {
          shop: words(
            'It rains hard, and lots of parents ask when the bus comes. But now the Bus room has its own window. The bus line is long, and it bothers nobody else. At the window for marks and fees almost nobody waits.',
            'Semma mazhai, bus eppo varum nu neraya parents kekuranga. Aana ippo Bus room-ku thani window. Bus line neelama iruku, aana adhu vera yaaraiyum thondharavu pannala. Marks-um fees-um kekura window la kitta thatta yaarum wait pannala.'),
          computer: words(
            'It rains hard, and lots of phones ask when the bus comes. But now the Bus service has its own gateway. Many requests wait there, and it bothers nobody else. At the gateway for marks and fees almost nothing waits.',
            'Semma mazhai, bus eppo varum nu neraya phone kekudhu. Aana ippo Bus service-ku thani gateway. Anga neraya request wait pannudhu, aana adhu vera edhaiyum thondharavu pannala. Marks, fees gateway kitta kitta thatta edhuvum wait pannala.'),
        },
        bad: {
          shop: words(
            'Since this morning only blue cards are good. The first window knows it. Nobody told the Bus window. A stranger found an old white card on the road. At the first window he is sent away. At the Bus window he gets the bus time, because the rules are not the same any more.',
            'Inaiku kaalaila irundhu blue card mattum thaan sellum. Mudhal window-ku adhu theriyum. Bus window kitta yaarum sollala. Theriyaadha oruthar road la oru pazhaya white card-a eduthurukanga. Mudhal window la avara thiruppi anuppiduranga, verum kaiyoda poranga. Bus window la avaruku bus time kidaichududhu, yen na rule ippo rendu edathulayum vera.'),
          computer: words(
            'Since this morning only new tokens are good. The first gateway has the new rule. The Bus gateway was forgotten. Somebody has an old token from a lost phone. At the first gateway the request fails. At the Bus gateway it gets the bus time, because the rules are not the same any more.',
            'Inaiku kaalaila irundhu pudhu token mattum thaan sellum. Mudhal gateway-ku pudhu rule iruku. Bus gateway-a marandhutanga. Yaaro oruthar kitta, tholanja phone oda pazhaya token iruku. Mudhal gateway la andha request fail aagudhu. Bus gateway la bus time kidaichududhu, yen na rule ippo rendu edathulayum vera.'),
        },
        gain: {
          shop: words('A crowd at one window does not stop the other. Each group of rooms looks after its own window.', 'Oru window la kootam irundha, innonnu nikkadhu. Ovvoru group-um avanga window-a avangale paathupanga.'),
          computer: words('A rush at one gateway does not stop the other. Each team changes its own gateway and waits for nobody.', 'Oru gateway la request kuvinja, innonnu nikkadhu. Ovvoru team-um avanga gateway-a avangale maathalam, yaarukaagavum wait panna vendam.'),
        },
        cost: {
          shop: words('Parents must know which window. The same rules must be kept the same at each one.', 'Endha window nu parents-ku theriyanum. Ella window layum rule ore maari irukanum.'),
          computer: words('There is more to run, and often more than one address. Somebody must keep the rules the same at every gateway.', 'Oda vekka neraya iruku, address-um onnuku mela irukalam. Ella gateway layum rule ore maari iruka nu yaaravadhu paathukanum.'),
        },
        when: {
          shop: words('The school is big, and one window has become too busy.', 'School perusu, oru window-aala samaalika mudiyala na.'),
          computer: words('Many teams build many services, and one shared gateway makes them wait for each other.', 'Neraya team, neraya service, ore gateway-aala oruthar innoruthar-kaaga wait pannuranga na.'),
        },
        real: {
          shop: words('A railway station with one window for tickets and another for parcels.', 'Railway station la ticket-ku oru window, parcel-ku innoru window.'),
          computer: words('A bank with one gateway for savings accounts and another for loans, each made by its own team.', 'Oru bank la savings account-ku oru gateway, loan-ku innonnu. Ovvonnaiyum adhadhu team paathukum.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
