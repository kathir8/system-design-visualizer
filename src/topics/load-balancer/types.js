// Every type of load balancing, taught with a good day and a bad day.
// `name` and `tech` are always English. Code for each type lives in notes.js, not here. Every explanation has a `shop` and a
// `computer` version, each in `en` and `ta`, and the page shows the one that matches the picture.
const CROWD = { servers: 3, lb: true }

export const typesIntro = {
  title: 'One helper, many ways to share',
  text: {
    en: 'Every shop is different. In one shop all counters are equal. In another, one counter is fast, or one customer must always go back to the same person. No single way is best every day. That is why there are different types. Pick one, and see its good day and its bad day.',
    ta: 'Ella kadai-um onnu illa. Oru kadai la ella counter-um samam. Innonnula oru counter mattum fast, illana oru customer adhe aal kitta thaan thirumba poganum. Ore oru vazhi ella naalum set aagadhu. Adhanala thaan ivlo types iruku. Onna select panni, adhoda nalla naal, ketta naal rendaiyum paaru.',
  },
}

export const typeGroups = [
  {
    title: 'How does the helper choose a counter?',
    types: [
      {
        id: 'turn', name: 'Turn by turn', tech: 'Round robin',
        good: {
          sim: { ...CROWD, rate: 2.4 },
          shop: {
            en: 'All three counters are equally fast, and every customer buys only one or two things. 1, 2, 3, then 1 again. It is simple and fair.',
            ta: 'Moonu counter-um ore speed. Ella customer-um onnu rendu porul thaan vaanguranga. 1, 2, 3, apram marubadiyum 1. Simple, ellarukum samam.',
          },
          computer: {
            en: 'All three servers have the same power, and every request is small. The load balancer sends requests to 1, 2, 3, then 1 again. Each server gets the same number.',
            ta: 'Moonu server-kum ore power. Ella request-um chinnadhu. Load balancer 1, 2, 3, apram marubadiyum 1 nu anuppum. Ella server-kum ore alavu request.',
          },
        },
        bad: {
          sim: { ...CROWD, rate: 2.3, slow: [1] },
          shop: {
            en: 'Counter 2 is slow today. The helper does not look, and still sends every third person there. That line grows until some people give up and leave.',
            ta: 'Counter 2 innaiku slow. Helper adha paakama, moonu per la oruthara anga anuppitte irukanga. Andha line perusa aagi, sila per kaduppu aagi kelambidranga.',
          },
          computer: {
            en: 'Server 2 is slow today. The load balancer does not check, and still sends it every third request. Requests pile up there until some of them fail.',
            ta: 'Server 2 innaiku slow. Load balancer adha check pannama, moonu request la onna anga anuppitte iruku. Anga request serndhutte poi, kadaisila sila fail aagudhu.',
          },
        },
        gain: {
          shop: { en: 'Very simple. The helper has nothing to count or remember.', ta: 'Romba simple. Helper edhaiyum enna vendam, nyabagam vechika vendam.' },
          computer: { en: 'Very simple and light. The load balancer only remembers whose turn is next.', ta: 'Romba simple. Adutha turn yaarodadhu nu mattum load balancer nyabagam vechika podhum.' },
        },
        cost: {
          shop: { en: 'The helper cannot see a slow or busy counter.', ta: 'Oru counter slow-a, busy-a nu helper-ku theriyadhu.' },
          computer: { en: 'It does not know which server is slow or busy.', ta: 'Endha server slow, endha server busy nu adhuku theriyadhu.' },
        },
        when: {
          shop: { en: 'All counters work at the same speed, and everyone buys only a few things.', ta: 'Ella counter-um ore speed, ellarum konjam porul thaan vaanguranga na.' },
          computer: { en: 'All servers are the same size, and every request is small and similar.', ta: 'Ella server-um ore size, ella request-um chinnadha ore madhiri irundha.' },
        },
        real: {
          shop: { en: 'Serving food at a wedding. Each person gets one plate, so the hall sends people to each serving table in turn.', ta: 'Kalyana saapadu. Oruthar-ku oru plate thaan, so ovvoru table-kum mura padi anuppuvanga.' },
          computer: { en: 'Exam results day. Lakhs of students open the same small page, so every request needs the same work.', ta: 'Exam results varum naal. Latcha kanakula students adhe chinna page-a open pannuvanga. Ella request-kum ore alavu vela.' },
        },
      },
      {
        id: 'shortest', name: 'Shortest line', tech: 'Least connections',
        good: {
          sim: { ...CROWD, rate: 2.3, slow: [1], algo: 'shortest' },
          shop: {
            en: 'Counter 2 is slow again. This helper looks at the lines first and sends each person to the shortest one. Nobody is stuck.',
            ta: 'Marubadiyum Counter 2 slow. Aana indha helper mudhalla line-a paapanga, apram chinna line-ku anuppuvanga. Yaarum maattika maatanga.',
          },
          computer: {
            en: 'Server 2 is slow again. The load balancer counts the open work on each server, and sends the next request to the one with the least. Server 2 gets fewer requests.',
            ta: 'Marubadiyum Server 2 slow. Ovvoru server kitta evlo vela open-a iruku nu load balancer ennum. Kammiya irukuradhuku adutha request pogum. Server 2 ku kammi request thaan.',
          },
        },
        bad: {
          sim: { ...CROWD, rate: 4, broken: [1], algo: 'shortest' },
          shop: {
            en: 'The machine at Counter 2 is broken. It says “Sorry, no” at once and sends people away. So its line is always short, and the helper sends even more people there!',
            ta: 'Counter 2 la machine repair. Vandha udane “Sorry, mudiyadhu” nu anuppidum. So anga line eppovum chinnadha iruku. Helper adha nambi innum niraya pera anga anuppuranga!',
          },
          computer: {
            en: 'Server 2 has a fault and answers every request with an error at once. It never has open work, so it looks free. The load balancer sends it even more requests, and they all fail.',
            ta: 'Server 2 la oru fault. Ella request-kum udane error anuppudhu. Adhu kitta vela-e illadha madhiri theriyum. So load balancer innum niraya request anga anuppum, ellam fail aagum.',
          },
        },
        gain: {
          shop: { en: 'A slow or busy counter gets fewer people, without anyone telling the helper.', ta: 'Slow illana busy-ana counter-ku thaanave kammi per poranga. Helper kitta yaarum sollave vendam.' },
          computer: { en: 'A slow or busy server gets fewer requests by itself. Nobody has to change a setting.', ta: 'Slow illana busy-ana server-ku thaanave kammi request pogum. Yaarum setting maatha vendam.' },
        },
        cost: {
          shop: { en: 'The helper must count all the lines, all the time. A counter that only sends people away can look free.', ta: 'Helper eppovum ella line-aiyum ennitte irukanum. Aala thirupi anuppura counter kooda free-a irukura madhiri theriyum.' },
          computer: { en: 'The load balancer must count open connections all the time. A server that fails fast can look free, so good health checks are important.', ta: 'Load balancer eppovum open connections-a ennitte irukanum. Udane fail aagura server free-a irukura madhiri theriyum. So nalla health check mukkiyam.' },
        },
        when: {
          shop: { en: 'Some people buy one thing, and some come with a full trolley.', ta: 'Sila per oru porul vaanguvanga, sila per full trolley oda varuvanga na.' },
          computer: { en: 'Some requests take a second and some take many minutes.', ta: 'Sila request oru second, sila request pala nimisham edukum na.' },
        },
        real: {
          shop: { en: 'A supermarket on Sunday. You look at all the billing lines and join the shortest one.', ta: 'Sunday supermarket. Ella billing line-aiyum paathutu, chinna line la poi nikkura la, adhe thaan.' },
          computer: { en: 'A chat app. One person stays connected for two hours, another for one minute. Counting open connections keeps the servers even.', ta: 'Chat app. Oruthar rendu mani neram connect-la irupanga, innoruthar oru nimisham. Evlo connection open-a iruku nu enni pirikuradhu nalladhu.' },
        },
      },
      {
        id: 'weighted', name: 'Strong counter gets more', tech: 'Weighted round robin',
        good: {
          sim: { ...CROWD, rate: 3.4, strong: [0], algo: 'weighted' },
          shop: {
            en: 'Counter 1 has two people working, so it is twice as fast. The owner tells the helper: “Send two people to Counter 1 for every one you send to each of the others.”',
            ta: 'Counter 1 la rendu per vela seiyuranga, so double speed. Owner helper kitta solliduvanga: “Matha ovvoru counter-kum oruthar anuppuna, Counter 1 ku rendu per anuppu.”',
          },
          computer: {
            en: 'Server 1 is a bigger machine, so it is twice as fast. We give it weight 2 and the others weight 1. The load balancer sends it two requests for every one it sends to each of the others.',
            ta: 'Server 1 periya machine, so double speed. Adhuku weight 2, mathadhuku weight 1 kudukarom. Matha server-ku oru request pona, Server 1 ku rendu request pogum.',
          },
        },
        bad: {
          sim: { ...CROWD, rate: 2.4, strong: [0], algo: 'weighted', events: [{ at: 1, slow: 0 }] },
          shop: {
            en: 'Today Counter 1 becomes slow. But the rule on the paper still says “send two”. The helper follows the old rule. That line grows until some people leave.',
            ta: 'Innaiku Counter 1 slow aagiduchu. Aana paper la innum “rendu per anuppu” nu thaan iruku. Helper pazhaya rule-a follow pannuranga. Line perusa aagi, sila per kelambidranga.',
          },
          computer: {
            en: 'Today Server 1 becomes slow. But its weight is still 2 in the settings. The load balancer follows the old number, and requests pile up on Server 1 until some fail.',
            ta: 'Innaiku Server 1 slow aagiduchu. Aana settings la adhoda weight innum 2 thaan. Load balancer pazhaya number-a follow pannudhu, Server 1 la request serndhutte poi, sila fail aagudhu.',
          },
        },
        gain: {
          shop: { en: 'Fast and slow counters can work together, and each gets the right number of people.', ta: 'Fast counter, slow counter rendum onna vela seiyalam. Adhadhuku yetha alavu per poranga.' },
          computer: { en: 'You can use big and small servers together, and each gets work that fits it.', ta: 'Periya server, chinna server rendaiyum onna use pannalam. Adhadhuku yetha vela pogum.' },
        },
        cost: {
          shop: { en: 'The owner must write the rule, and must change it when a counter changes.', ta: 'Rule-a owner thaan ezhudhanum. Counter la edhavadhu maarina, rule-aiyum maathanum.' },
          computer: { en: 'A person must set the weights, and must change them when the servers change.', ta: 'Weight-a oruthar set pannanum. Server maarina, adhaiyum maathanum.' },
        },
        when: {
          shop: { en: 'One counter has more staff than the others, or you want to send only a few people to a new counter.', ta: 'Oru counter la adhiga staff irundha, illana pudhu counter-ku konjam pera mattum anuppanum na.' },
          computer: { en: 'Your servers have different power, or you want to send only a few requests to a new server.', ta: 'Server ellam vera vera power, illana pudhu server-ku konjam request mattum anuppanum na.' },
        },
        real: {
          shop: { en: 'A hotel tries a new cook. Only 5 of 100 orders go to the new cook at first. If the food is not good, only a few people notice.', ta: 'Hotel la pudhu cook. Mudhalla 100 order la 5 mattum pudhu cook-ku. Saapadu nalla illana kooda, konjam perukku thaan theriyum.' },
          computer: { en: 'Trying a new version of an app. 95 of 100 visits go to the old one and 5 go to the new one. If the new one has a problem, only a few people see it.', ta: 'App oda pudhu version try panna. 100 visit la 95 pazhasuku, 5 pudhusuku pogum. Pudhusula problem irundhalum konjam per thaan paapanga.' },
        },
      },
      {
        id: 'same', name: 'Same person, same counter', tech: 'IP hash, sticky session',
        good: {
          sim: { ...CROWD, rate: 1.8, algo: 'same' },
          shop: {
            en: 'Each colour is one family. Counter 1 is keeping a half-finished bill for the family in pink. So everyone in pink always goes to Counter 1. Follow one colour and see.',
            ta: 'Ovvoru colour-um oru family. Pink family oda paadhi bill Counter 1 la iruku. So pink la vara ellarum eppovum Counter 1 ku thaan poganum. Oru colour-a mattum follow panni paaru.',
          },
          computer: {
            en: 'Each colour is one user. Server 1 remembers the pink user, so every pink request goes to Server 1. The load balancer decides this from the user’s address on the internet, the IP address. Some keep a small note in the browser instead, called a cookie.',
            ta: 'Ovvoru colour-um oru user. Pink user-a Server 1 nyabagam vechiruku, so ella pink request-um Server 1 ku thaan pogum. User oda internet address, adhavadhu IP address vechu load balancer idha mudivu pannum. Silar adhuku badhila browser la oru chinna note vepanga, adhu peru cookie.',
          },
        },
        bad: {
          sim: { ...CROWD, rate: 2.2, algo: 'same', regular: 0 },
          shop: {
            en: 'One big office sends many people today, all in the same colour. All of them go to one counter, and some leave because the line is too long. The others are almost free, but the helper cannot use them.',
            ta: 'Oru periya office la irundhu niraya per varanga, ellarum ore colour. Ellarum ore counter-ku poranga. Line romba perusu nu sila per kelambidranga. Matha counter kitta thatta free, aana helper anga anuppa mudiyadhu.',
          },
          computer: {
            en: 'Hundreds of people in one office can share one IP address. To the load balancer they look like one user, so all their requests go to Server 1, and some fail. The other servers are almost free.',
            ta: 'Oru office la nooru per irundhalum, ellarukum ore IP address irukalam. Load balancer-ku avanga ellarum ore user madhiri theriyum. So ella request-um Server 1 ku pogum, sila fail aagum. Matha server kitta thatta free.',
          },
        },
        gain: {
          shop: { en: 'The person at the counter already knows you, so you do not start again.', ta: 'Counter la irukuravangaluku unna munnadiye theriyum. Mudhalla irundhu aarambika vendam.' },
          computer: { en: 'The server already has your data, so you do not start again.', ta: 'Un data server kitta munnadiye iruku. Mudhalla irundhu aarambika vendam.' },
        },
        cost: {
          shop: { en: 'One line can become long while others are free. If that counter closes, your half-finished bill is lost.', ta: 'Oru line perusa irukum bodhu matha counter free-a irukalam. Andha counter close aana, un paadhi bill poidum.' },
          computer: { en: 'The work can become uneven. If that server stops, what it remembered is lost.', ta: 'Vela samama piriyadhu. Andha server ninna, adhu nyabagam vechadhu ellam poidum.' },
        },
        when: {
          shop: { en: 'A counter keeps something for each customer, such as an open bill.', ta: 'Counter ovvoru customer-kum edhavadhu vechirundha, open bill madhiri.' },
          computer: { en: 'A server keeps something about the user in its own memory.', ta: 'Server user pathi edhavadhu than memory la vechirundha.' },
        },
        real: {
          shop: { en: 'A tailor. The tailor who took your measurements should stitch your dress, so you go back to the same one.', ta: 'Tailor kadai. Alavu eduthavanga thaan dress thaikanum. So adhe tailor kitta thaan thirumba pova.' },
          computer: { en: 'An older shopping site that keeps your cart inside one server. If you go to another server, your cart looks empty.', ta: 'Pazhaya shopping site. Un cart ore oru server la thaan irukum. Vera server-ku pona, cart kaali-a theriyum.' },
        },
      },
    ],
  },
  {
    title: 'How much does the helper look at?',
    types: [
      {
        id: 'l4', name: 'Only points the way', tech: 'Layer 4 (transport)',
        good: {
          sim: { ...CROWD, rate: 2.8 },
          shop: {
            en: 'This helper asks no questions and does not look inside your bag. The helper only points to a counter, so nobody stops at the door.',
            ta: 'Indha helper kelvi-e kekka maatanga. Un bag-a thorandhu paaka maatanga. Counter-a mattum kaattuvanga, so vaasal la yaarum nikka vendam.',
          },
          computer: {
            en: 'This load balancer does not read the request. It looks only at the address on the outside, like a post office with a closed letter, and passes it on at once.',
            ta: 'Indha load balancer request-a padikadhu. Post office la moodina letter madhiri, veliya irukura address-a mattum paathu udane anuppidum.',
          },
        },
        bad: {
          sim: { ...CROWD, rate: 1.8, only: [0, 0, 1] },
          shop: {
            en: 'Now Counter 3 takes only returns. People with a red box want to return something. The helper never looks, so many people reach the wrong counter.',
            ta: 'Ippo Counter 3 la return mattum thaan. Red box vechirukuravanga return panna vandhavanga. Helper adha paaka maatanga, so niraya per thappana counter-ku poranga.',
          },
          computer: {
            en: 'Now Server 3 has only photos, and the red requests want photos. The load balancer never reads what a request wants, so many requests reach the wrong server and fail.',
            ta: 'Ippo Server 3 la photos mattum thaan iruku. Red request ellam photo kekkudhu. Request la enna iruku nu load balancer padikadhu, so niraya request thappana server-ku poi fail aagudhu.',
          },
        },
        gain: {
          shop: { en: 'Very fast. Nobody has to stop and talk at the door.', ta: 'Romba fast. Vaasal la yaarum ninnu pesa vendam.' },
          computer: { en: 'Very fast. It works for games, calls and databases too, not only websites.', ta: 'Romba fast. Website mattum illa, game, call, database edhuku venalum use aagum.' },
        },
        cost: {
          shop: { en: 'The helper cannot choose by what you want. Every counter must be able to do every job.', ta: 'Unaku enna venum nu paathu helper anuppa mudiyadhu. Ella counter-um ella velaiyum seiyanum.' },
          computer: { en: 'It cannot choose by what the request wants. Every server must be able to do every job.', ta: 'Request enna kekkudhu nu paathu anuppa mudiyadhu. Ella server-um ella velaiyum seiyanum.' },
        },
        when: {
          shop: { en: 'All counters do the same job, and people must move in quickly.', ta: 'Ella counter-um ore vela seiyudhu, koottam fast-a ulla poganum na.' },
          computer: { en: 'Speed matters most, and all servers do the same job.', ta: 'Speed thaan mukkiyam, ella server-um ore vela seiyudhu na.' },
        },
        real: {
          shop: { en: 'A toll gate on the highway. The person outside waves each car to a free lane and never asks where it is going.', ta: 'Highway toll gate. Veliya nikkuravanga vandiya free lane-ku kai kaattuvanga. Enga pora nu kekka maatanga.' },
          computer: { en: 'Online games and live calls. Many tiny messages come every second, and each one must pass quickly. AWS Network Load Balancer is this type.', ta: 'Online game, live call. Oru second-ku niraya kutti message varum, ellam fast-a poganum. AWS Network Load Balancer indha type thaan.' },
        },
      },
      {
        id: 'l7', name: 'Asks what you need', tech: 'Layer 7 (application)',
        good: {
          sim: { ...CROWD, rate: 1.8, only: [0, 0, 1], algo: 'kind' },
          shop: {
            en: 'This helper asks, “What do you need?” People with a red box go to the returns counter. Everyone else goes to billing. Nobody reaches the wrong place.',
            ta: 'Indha helper “unaku enna venum?” nu kekkuranga. Red box vechirukuravanga return counter-ku. Matha ellarum billing-ku. Yaarum thappana edathuku poga maatanga.',
          },
          computer: {
            en: 'This load balancer reads each request. The red ones want photos, so they go to the photo server. The blue ones want pages, so they go to the page servers. Nothing reaches the wrong server.',
            ta: 'Indha load balancer ovvoru request-aiyum padikum. Red request photo kekkudhu, so photo server-ku. Blue request page kekkudhu, so page server-ku. Edhuvum thappana server-ku pogadhu.',
          },
        },
        bad: {
          sim: { ...CROWD, rate: 2.4, only: [0, 0, 1], algo: 'kind', read: 0.6 },
          shop: {
            en: 'A very big crowd comes. Asking each person takes time, so now the line is at the helper, and some people give up.',
            ta: 'Romba periya koottam. Ovvoruthar kittaiyum kekka neram aagudhu, so ippo helper kittaye line. Sila per kaduppu aagi kelambidranga.',
          },
          computer: {
            en: 'Too many requests come together. Reading each one takes time, so now they wait at the load balancer, and some fail. We slowed this down so you can see it. In real life it takes far less than a second.',
            ta: 'Ore nerathula romba request varudhu. Ovvonnaiyum padikka neram aagudhu, so ippo load balancer kittaye wait pannudhu, sila fail aagudhu. Unaku puriya slow-a kaaturom. Real-la idhu oru second-a vida romba kammi neram thaan.',
          },
        },
        gain: {
          shop: { en: 'Each person reaches the counter made for that job.', ta: 'Ovvorutharum andha velaikaana counter-ku correct-a povanga.' },
          computer: { en: 'It can send each request to the server made for that job.', ta: 'Ovvoru request-aiyum andha velaikaana server-ku correct-a anuppum.' },
        },
        cost: {
          shop: { en: 'Asking everyone takes time, and the helper has more work.', ta: 'Ellar kittaiyum kekka neram aagum, helper-ku velaiyum adhigam.' },
          computer: { en: 'Reading every request needs more work and more computer power.', ta: 'Ella request-aiyum padikka adhiga vela, adhiga computer power venum.' },
        },
        when: {
          shop: { en: 'Different counters do different jobs, such as billing and returns.', ta: 'Vera vera counter vera vera vela seiyudhu na. Billing onnu, return onnu madhiri.' },
          computer: { en: 'Different servers do different jobs, as in most websites and apps.', ta: 'Vera vera server vera vera vela seiyudhu na. Mukkalvaasi website, app ellam ippadi thaan.' },
        },
        real: {
          shop: { en: 'A hospital front desk. They ask what the problem is, and then send you to the right doctor.', ta: 'Hospital reception. Enna problem nu kettutu, sariyana doctor kitta anuppuvanga.' },
          computer: { en: 'A shopping app. Photos come from one group of servers and payments go to another. AWS Application Load Balancer is this type.', ta: 'Shopping app. Photo ellam oru server group la irundhu varum, payment innoru group-ku pogum. AWS Application Load Balancer indha type thaan.' },
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
