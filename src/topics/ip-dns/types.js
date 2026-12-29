// Every common kind of address and of DNS record, taught with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
const STREET = [[11, 'books'], [24, 'cakes'], [42, 'flowers']]
const TOYS = ['cakes', 'toys', 'toys'] // the same wishes on both days, so they can be compared
const line = (name, no, more) => ({ name, no, shop: 'cakes', ...more })
const NAMES = { homes: 3, wants: ['cakes', 'birthday', 'corner'], show: true, by: 'name', board: 'list', every: 2 }

export const typesIntro = {
  title: 'Many kinds of addresses and names',
  text: {
    en: 'An address answers “where?”, and DNS turns a name into an address. But should everyone reach it, or only your own people? Should it stay the same? Is one name enough? Different needs, so different types. Pick one, and see its good day and its bad day.',
    ta: '“Enga?” nu ketta badhil address, per-a address-a maathuradhu DNS. Aana ellarum anga varanuma, illa namma aalunga mattuma? Adhu maarama irukanuma? Oru per podhuma? Thevai vera vera, so type-um vera vera. Onna select panni, adhoda nalla naal, ketta naal rendaiyum paaru.',
  },
}

export const typeGroups = [
  {
    title: 'Who can reach the address?',
    types: [
      {
        id: 'public', name: 'A door on the street', tech: 'Public IP address',
        good: {
          sim: { homes: 3, doors: STREET, every: 2.4 },
          shop: {
            en: 'Door 24 is on the main street. Anyone who has the number can walk in, from any part of the town. Every home gets its cake.',
            ta: 'Door 24 main street la iruku. Number therinja yaar venalum, oor-oda endha pakkathula irundhum varalam. Ella veetukum cake kidaikudhu.',
          },
          computer: {
            en: 'This server has a public IP address. Any phone on the internet can reach it, from any country. Every phone gets its page.',
            ta: 'Indha server-ku public IP address iruku. Internet la irukura endha phone-um, endha naatula irundhum idha reach pannalam. Ella phone-kum page kidaikudhu.',
          },
        },
        bad: {
          sim: { homes: 5, kinds: ['home', 'home', 'prank', 'prank', 'prank'], doors: STREET, every: 1.5, serve: 1.4 },
          shop: {
            en: 'The door is open to everyone, so three pranksters come too. They buy nothing and come back again and again. A line forms, and the real customers wait long.',
            ta: 'Door ellarukum open, so vambu pannura moonu perum varanga. Avanga edhuvum vaangala, aana thirumba thirumba varanga. Line nikkudhu, unmaiyana customer romba neram wait pannuranga.',
          },
          computer: {
            en: 'The server is open to everyone, so three attackers come too. They send useless requests again and again. A line forms, and the real phones wait long.',
            ta: 'Server ellarukum open, so moonu attacker-um varanga. Avanga vetti request-a thirumba thirumba anuppuranga. Line nikkudhu, unmaiyana phone romba neram wait pannudhu.',
          },
        },
        gain: {
          shop: { en: 'Everyone in the town can come to you.', ta: 'Oor la irukura ellarum un kitta varalam.' },
          computer: { en: 'Everyone on the internet can reach you.', ta: 'Internet la irukura ellarum unna reach pannalam.' },
        },
        cost: {
          shop: { en: 'Bad people can come too, so you need a guard. A door on the street also costs more.', ta: 'Kettavangalum varalam, so oru kaavalaali venum. Main street la door-na kaasum adhigam.' },
          computer: { en: 'Attackers can reach it too, so you must protect it. These addresses are few, and many companies charge for them.', ta: 'Attacker-um reach pannalam, so nee adha paathukanum. Indha address kammiya thaan iruku, niraya company adhuku kaasu vaanguranga.' },
        },
        when: {
          shop: { en: 'People you do not know must find you.', ta: 'Unaku theriyadhavangalum unna kandupidikanum na.' },
          computer: { en: 'People on the internet must open your website.', ta: 'Internet la irukuravanga un website-a open pannanum na.' },
        },
        real: {
          shop: { en: 'A medical shop on the main road.', ta: 'Main road la irukura medical shop.' },
          computer: { en: 'The first server that a train booking website or a news website shows to the world.', ta: 'Train booking website, news website ellam veliya kaatura mudhal server.' },
        },
      },
      {
        id: 'private', name: 'A room inside the building', tech: 'Private IP address',
        good: {
          sim: { homes: 3, kinds: ['worker', 'worker', 'stranger'], wants: ['flour', 'flour', 'flour'], numbers: [5, 5, 5], doors: [[5, 'flour']], style: 'room', wall: 2, every: 2.2 },
          shop: {
            en: 'Anbu Cakes keeps its flour in Room 5, inside its own building. The workers get it quickly. A stranger on the street wants it too, but cannot come in and gets nothing.',
            ta: 'Anbu Cakes maavu-a avanga building-kulla Room 5 la vechurukanga. Vela seiyuravanga seekirama eduthukuranga. Veliya irukura oruthar-um kekkuranga, aana ulla vara mudiyadhu, onnum kidaikadhu.',
          },
          computer: {
            en: 'The printer in your house has the number 192.168.1.5. The phones on your Wi-Fi print on it. A stranger on the internet wants it too, but cannot reach it and gets nothing.',
            ta: 'Un veetla irukura printer-oda number 192.168.1.5. Un Wi-Fi la irukura phone ellam adhula print pannudhu. Internet la irukura oruthar-um try pannuranga, aana reach panna mudiyadhu, onnum kidaikadhu.',
          },
        },
        bad: {
          sim: { homes: 3, kinds: ['worker', 'friend', 'friend'], wants: ['flour', 'flour', 'flour'], numbers: [5, 5, 5], doors: [[5, 'flour']], style: 'room', wall: 1, every: 2.2 },
          shop: {
            en: 'Anbu tells two friends, “Come to Room 5.” But every building has a Room 5, and nobody on the street knows which one. The friends get nothing.',
            ta: 'Anbu rendu friends kitta “Room 5-ku vaanga” nu solluranga. Aana ella building laiyum oru Room 5 iruku, edhu nu veliya yaarukum theriyadhu. Friends-ku onnum kidaikadhu.',
          },
          computer: {
            en: 'You send the number 192.168.1.5 to two friends. But this number is used in millions of houses, and the internet does not know which one. The friends get nothing.',
            ta: '192.168.1.5 nu number-a rendu friends-ku anuppura. Aana idhe number latcha kanakkana veetla iruku, edhu nu internet-ku theriyadhu. Friends-ku onnum kidaikadhu.',
          },
        },
        gain: {
          shop: { en: 'Strangers cannot walk in, and every building can use the same room numbers again.', ta: 'Theriyadhavanga ulla vara mudiyadhu. Ella building laiyum adhe room number-a use pannikalam.' },
          computer: { en: 'The internet cannot reach it directly. The numbers are free, and every network can use them again.', ta: 'Internet la irundhu neradiya reach panna mudiyadhu. Number free, ella network-um adhaye use pannikalam.' },
        },
        cost: {
          shop: { en: 'People outside need another way, such as a counter at the front door.', ta: 'Veliya irukuravangaluku vera vazhi venum, munnadi oru counter madhiri.' },
          computer: { en: 'To let the internet in or out, you need a machine in between, such as a router or a load balancer.', ta: 'Internet la irundhu ulla vara, veliya poga, naduvula oru machine venum. Router, load balancer madhiri.' },
        },
        when: {
          shop: { en: 'Only your own people need it.', ta: 'Un aalungaluku mattum thevai na.' },
          computer: { en: 'Only your own machines need it, such as a database.', ta: 'Un machine-ku mattum thevai na, database madhiri.' },
        },
        real: {
          shop: { en: 'Room numbers inside a hospital. “Room 5” means nothing until you are in the right hospital.', ta: 'Hospital-kulla irukura room number. Correct-ana hospital la irundha thaan “Room 5” nu sonna puriyum.' },
          computer: { en: 'The phones, the TV and the printer on your Wi-Fi.', ta: 'Un Wi-Fi la irukura phone, TV, printer.' },
        },
      },
    ],
  },
  {
    title: 'Does the address change?',
    types: [
      {
        id: 'static', name: 'The same door always', tech: 'Static IP address',
        good: {
          sim: { homes: 3, doors: STREET, every: 2.4, day: 5 },
          shop: {
            en: 'The days go by, but Anbu Cakes stays at Door 24. A number that people wrote down long ago is still right. Every home gets its cake.',
            ta: 'Naal pogudhu, aana Anbu Cakes eppovum Door 24 la thaan. Romba naal munnadi ezhudhi vecha number innum correct thaan. Ella veetukum cake kidaikudhu.',
          },
          computer: {
            en: 'The days go by, but this server keeps its number. A number that was saved long ago is still right. Every phone gets its page.',
            ta: 'Naal pogudhu, aana indha server number maarala. Romba naal munnadi save panna number innum correct thaan. Ella phone-kum page kidaikudhu.',
          },
        },
        bad: {
          sim: { homes: 3, doors: [[24, 'cakes'], [24, 'books']], every: 2 },
          shop: {
            en: 'The owners paint the numbers by hand. By mistake two shops have the number 24. Some people come to the wrong one and get nothing.',
            ta: 'Owner-e kaiyala number ezhudhuranga. Thappa rendu kadai laiyum 24 nu iruku. Sila per thappana kadai-ku poi, onnum kidaikadhu nu thirumba varanga.',
          },
          computer: {
            en: 'People typed these numbers by hand. By mistake two servers have the same number. Some requests come to the wrong one, and those phones get nothing.',
            ta: 'Indha number ellam kaiyala type pannadhu. Thappa rendu server-kum ore number. Sila request thappana server-ku pogudhu, andha phone-ku onnum kidaikadhu.',
          },
        },
        gain: {
          shop: { en: 'People can find you with the same number for years.', ta: 'Varusha kanakka ore number vechu unna kandupidikalam.' },
          computer: { en: 'Other machines and DNS can point to it, and it stays right.', ta: 'Matha machine, DNS ellam adha kaatalam, adhu eppovum correct-a irukum.' },
        },
        cost: {
          shop: { en: 'Someone must choose each number with care. You keep the door even on days when you are closed.', ta: 'Ovvoru number-aiyum oruthar gavanama select pannanum. Leave naal la kooda andha door un per la thaan irukum.' },
          computer: { en: 'Someone must plan the numbers. You often pay more, and the number stays yours even when it is not used.', ta: 'Number-a yaaravadhu plan pannanum. Adhuku kaasu adhigam aagalam, use pannalanaalum number un per la thaan irukum.' },
        },
        when: {
          shop: { en: 'Other people must find you again and again.', ta: 'Mathavanga unna thirumba thirumba kandupidikanum na.' },
          computer: { en: 'It is a server or a printer that others must find.', ta: 'Mathavanga kandupidika vendiya server, illana printer na.' },
        },
        real: {
          shop: { en: 'A post office. It has been at the same place since your grandparents were young.', ta: 'Post office. Thaatha paati kaalathula irundhu ore edathula thaan iruku.' },
          computer: { en: 'The server behind a bank website.', ta: 'Bank website-ku pinnadi irukura server.' },
        },
      },
      {
        id: 'dynamic', name: 'Any free door each day', tech: 'Dynamic IP address',
        good: {
          sim: { homes: 3, kinds: ['guest', 'guest', 'guest'], doors: STREET, every: 2.4, day: 5, lodge: true },
          shop: {
            en: 'Three guests stay in a lodge. Each day they get any free room, so their own number changes. That is no problem. They only go out to buy, and nobody comes to look for them.',
            ta: 'Moonu guest oru lodge la irukanga. Dhinamum edhavadhu kaali room kidaikum, so avanga number maarum. Adhu oru problem-e illa. Avanga veliya poi vaanga mattum seiyuranga, avangala thedi yaarum varala.',
          },
          computer: {
            en: 'Each phone gets any free number when it joins the network, so its own number changes. That is no problem. The phones only ask, and nobody comes to look for them.',
            ta: 'Network la join pannum bodhu ovvoru phone-kum edhavadhu free number kidaikum, so adhoda number maarum. Adhu oru problem-e illa. Phone kekka mattum seiyum, adha thedi yaarum varala.',
          },
        },
        bad: {
          sim: { homes: 3, doors: [[11, 'cakes'], [24, null], [42, null]], every: 1.8, day: 6, roam: [0, 1, 2] },
          shop: {
            en: 'Now Anbu Cakes itself sells from any free door, and each day it is another one. People go to the door of yesterday and get nothing.',
            ta: 'Ippo Anbu Cakes-e edhavadhu kaali door la vikkuranga, dhinamum vera vera door. Makkal nethu irundha door-ku poranga, onnum kidaikadhu.',
          },
          computer: {
            en: 'Now the server itself gets any free number, and each day it is another one. Phones use the number of yesterday and get nothing.',
            ta: 'Ippo server-ke edhavadhu free number thaan, dhinamum vera vera. Phone nethu irundha number-a use pannudhu, onnum kidaikadhu.',
          },
        },
        gain: {
          shop: { en: 'Nobody has to choose the numbers, and a few rooms are enough for many guests.', ta: 'Yaarum number select panna vendam. Konja room irundha niraya guest-ku podhum.' },
          computer: { en: 'It works by itself. The router gives a free number, and takes it back later. This is called DHCP.', ta: 'Adhuva nadakum. Router oru free number kudukum, apram thirumba vaangikum. Adhu peru DHCP.' },
        },
        cost: {
          shop: { en: 'A saved number is soon wrong, so nobody can find you with it.', ta: 'Save panna number seekirama thappa aagidum, so adha vechu unna kandupidika mudiyadhu.' },
          computer: { en: 'A saved number is soon wrong. If others must find the machine, its name in DNS must change each time too.', ta: 'Save panna number seekirama thappa aagidum. Mathavanga andha machine-a kandupidikanum na, ovvoru thadavaiyum DNS la-yum maathanum.' },
        },
        when: {
          shop: { en: 'You only go out, and nobody has to find you.', ta: 'Nee veliya poga mattum seiyura, unna yaarum thedi vara vendam na.' },
          computer: { en: 'It is a phone, a laptop or a TV that only asks.', ta: 'Kekka mattum seiyura phone, laptop, TV na.' },
        },
        real: {
          shop: { en: 'A seat in a town bus. You take any free one, and tomorrow it is another one.', ta: 'Town bus la seat. Edhu kaali-yo adhula ukkaruva, naalaiku vera seat.' },
          computer: { en: 'Your phone on the Wi-Fi of a café or a railway station.', ta: 'Café, railway station Wi-Fi la irukura un phone.' },
        },
      },
    ],
  },
  {
    title: 'How long is the number?',
    types: [
      {
        id: 'v4', name: 'Short door numbers', tech: 'IPv4 address',
        good: {
          sim: { homes: 3, wants: ['cakes', 'books', 'flowers'], numbers: [24, 11, 42], show: true, doors: STREET, every: 2.4 },
          shop: {
            en: 'The doors have short numbers, such as 24. They are easy to read, and everybody in the town understands them. Every home finds its shop.',
            ta: 'Door number ellam chinnadhu, 24 madhiri. Padika easy, oor la ellarukum puriyum. Ella veetla irundhum avanga kadai-a kandupidikuranga.',
          },
          computer: {
            en: 'An IPv4 address has four small numbers, such as 203.0.113.24. Almost every machine and network understands it. Every phone finds its server.',
            ta: 'IPv4 address la naalu chinna number irukum, 203.0.113.24 madhiri. Kitta thatta ella machine-kum, network-kum idhu puriyum. Ella phone-um adhoda server-a kandupidikudhu.',
          },
        },
        bad: {
          sim: { homes: 3, wants: TOYS, numbers: [24, null, null], show: true, doors: [...STREET, [null, 'toys']], every: 2 },
          shop: {
            en: 'All the short numbers are taken. A new toy shop opens, and there is no number left for it. People look for it on the street and get nothing.',
            ta: 'Chinna number ellam mudinju pochu. Pudhusa oru bommai kadai open aagudhu, aana adhuku kudukka number illa. Street la thedi paakuranga, onnum kidaikadhu.',
          },
          computer: {
            en: 'There are only about four billion IPv4 addresses, and they are taken. A new server gets no number of its own. Phones that want it get nothing.',
            ta: 'IPv4 address motham sumar naanooru kodi thaan, adhu ellam mudinju pochu. Pudhu server-ku thaniya number illa. Adha thedura phone-ku onnum kidaikadhu.',
          },
        },
        gain: {
          shop: { en: 'Short, easy to read, and known everywhere.', ta: 'Chinnadhu, padika easy, ella edathulaiyum theriyum.' },
          computer: { en: 'It works almost everywhere, also with old machines.', ta: 'Kitta thatta ella edathulaiyum work aagum, pazhaya machine la kooda.' },
        },
        cost: {
          shop: { en: 'There are not enough numbers, so many people must share one door.', ta: 'Number pathadhu, so niraya per ore door-a share pannikanum.' },
          computer: { en: 'There are not enough numbers. Each machine in a house has its own private number. But on the internet, the router often uses one public number for all of them. This is called NAT.', ta: 'Number pathadhu. Veetla ovvoru machine-kum thani private number iruku. Aana internet-ku pogum bodhu, router perumbaalum ellathukum ore public number-a use pannum. Adhu peru NAT.' },
        },
        when: {
          shop: { en: 'Everybody must be able to read it, also the old people.', ta: 'Ellaralaiyum padika mudiyanum, periyavangalum kooda na.' },
          computer: { en: 'Everybody must reach you. Most websites still keep one.', ta: 'Ellarum unna reach pannanum na. Mukkalvaasi website innum onnu vechurukanga.' },
        },
        real: {
          shop: { en: 'Old vehicle number plates. They were short, and one day they were all used.', ta: 'Pazhaya vandi number plate. Chinnadha irundhudhu, oru naal ellam theendhu pochu.' },
          computer: { en: 'The address that your Wi-Fi router shows on its settings page.', ta: 'Un Wi-Fi router settings page la theriyura address.' },
        },
      },
      {
        id: 'v6', name: 'Long door numbers', tech: 'IPv6 address',
        good: {
          sim: { homes: 3, wants: TOYS, numbers: [24, 53, 53], show: true, style: 'long', doors: [...STREET, [53, 'toys']], every: 2 },
          shop: {
            en: 'The town uses long numbers now, so there are enough for everyone. The new toy shop gets its own number too. Every home finds its shop.',
            ta: 'Oor la ippo periya number use pannuranga, so ellarukum podhum. Pudhu bommai kadai-kum oru number kidaichudhu. Ella veetla irundhum avanga kadai-a kandupidikuranga.',
          },
          computer: {
            en: 'An IPv6 address is long, such as 2001:db8::24. There are so many that they will not run out. The new server gets its own number too. Every phone finds its server.',
            ta: 'IPv6 address neelama irukum, 2001:db8::24 madhiri. Theerave theeradha alavuku niraya iruku. Pudhu server-kum oru number kidaichudhu. Ella phone-um adhoda server-a kandupidikudhu.',
          },
        },
        bad: {
          sim: { homes: 3, wants: TOYS, numbers: [24, 53, 53], old: 1, show: true, style: 'long', doors: [...STREET, [53, 'toys']], every: 2 },
          shop: {
            en: 'The people in Home 2 can read only short numbers. The toy shop has only a long one. So Home 2 gets nothing, and the other homes have no problem.',
            ta: 'Home 2 la irukuravangaluku chinna number mattum thaan padika theriyum. Bommai kadai-ku periya number mattum thaan iruku. So Home 2-ku onnum kidaikadhu, matha veetuku problem illa.',
          },
          computer: {
            en: 'Phone 2 is on an old network that knows only IPv4. The new server has only an IPv6 address. So Phone 2 gets nothing, and the other phones have no problem.',
            ta: 'Phone 2 irukuradhu IPv4 mattum therinja pazhaya network la. Pudhu server-ku IPv6 address mattum thaan iruku. So Phone 2-ku onnum kidaikadhu, matha phone-ku problem illa.',
          },
        },
        gain: {
          shop: { en: 'There are enough numbers for every shop, every room and every cupboard.', ta: 'Ella kadai, ella room, ella cupboard-kum kudukka number podhum.' },
          computer: { en: 'There are enough numbers for every machine in the world, so nobody has to share.', ta: 'Ulagathula irukura ella machine-kum number podhum, so yaarum share panna vendam.' },
        },
        cost: {
          shop: { en: 'The numbers are hard to read and to remember, and some people do not know them yet.', ta: 'Padikavum nyabagam vechukavum kashtam, sila perukku innum theriyadhu.' },
          computer: { en: 'It is hard to read, and some old networks do not know it. So for now most people run both.', ta: 'Padika kashtam, sila pazhaya network-ku idhu theriyadhu. So ippodhaiku mukkalvaasi per rendaiyum vechukuranga.' },
        },
        when: {
          shop: { en: 'You need very many numbers.', ta: 'Romba niraya number thevai na.' },
          computer: { en: 'You have very many machines, or your visitors use mobile networks. Keep IPv4 beside it.', ta: 'Romba niraya machine iruku, illana mobile network la irundhu varanga na. Kooda IPv4-um vechuko.' },
        },
        real: {
          shop: { en: 'New vehicle number plates. One more letter was added, so there are enough again.', ta: 'Pudhu vandi number plate. Innoru letter serthanga, so marubadiyum ellarukum podhum.' },
          computer: { en: 'Many mobile networks in India give phones an IPv6 address.', ta: 'India la niraya mobile network phone-ku IPv6 address kudukudhu.' },
        },
      },
    ],
  },
  {
    title: 'What does the list say about a name?',
    types: [
      {
        id: 'a', name: 'The door number', tech: 'A and AAAA records',
        good: {
          sim: { ...NAMES, doors: STREET, wants: ['cakes', 'books', 'flowers'], lines: [{ name: 'cakes', no: 24 }, { name: 'books', no: 11 }, { name: 'flowers', no: 42 }] },
          shop: {
            en: 'The list has one line for each name, and beside it the door number. The desk reads it out, and every home finds its shop.',
            ta: 'List la ovvoru per-kum oru line, pakkathula door number. Desk la adha padichu solluranga, ella veetla irundhum avanga kadai-a kandupidikuranga.',
          },
          computer: {
            en: 'Each line of DNS is called a record. An A record gives the IPv4 number of a name, and an AAAA record gives the IPv6 number. Every phone finds its server.',
            ta: 'DNS la ovvoru line-kum record nu peru. A record oru per-oda IPv4 number-a sollum, AAAA record IPv6 number-a sollum. Ella phone-um adhoda server-a kandupidikudhu.',
          },
        },
        bad: {
          sim: { ...NAMES, doors: [[24, null], [37, 'cakes']], lines: [line('cakes', 37), line('birthday', 24), line('corner', 24)] },
          shop: {
            en: 'One shop has three names, and each name has its own number in the list. The shop moved to Door 37. The owner corrected one line and forgot two. People who use those names get nothing.',
            ta: 'Oru kadai-ku moonu per, list la ovvoru per-kum thani number. Kadai Door 37-ku maaridhu. Owner oru line-a maathi, rendu line-a marandhutanga. Andha per-a use pannuravangaluku onnum kidaikadhu.',
          },
          computer: {
            en: 'One website has three names, and each name has its own A record. The website moved to a new number. The owner corrected one record and forgot two. Phones that use those names get nothing.',
            ta: 'Oru website-ku moonu per, ovvoru per-kum thani A record. Website pudhu number-ku maaridhu. Owner oru record-a maathi, rendu record-a marandhutanga. Andha per-a use pannura phone-ku onnum kidaikadhu.',
          },
        },
        gain: {
          shop: { en: 'Simple and quick. The desk looks once and has the number.', ta: 'Simple, fast. Desk la oru thadava paathale number kidaichidum.' },
          computer: { en: 'Simple and quick. One look gives the number.', ta: 'Simple, fast. Oru thadava paathale number kidaichidum.' },
        },
        cost: {
          shop: { en: 'When the shop moves, you must correct every line that has its number.', ta: 'Kadai maarina, andha number irukura ella line-aiyum maathanum.' },
          computer: { en: 'When the server gets a new number, you must correct every record that has the old one.', ta: 'Server number maarina, pazhaya number irukura ella record-aiyum maathanum.' },
        },
        when: {
          shop: { en: 'You know the number, and it does not change often.', ta: 'Number unaku theriyum, adhu adikadi maaradhu na.' },
          computer: { en: 'You know the number of your server, and it does not change often.', ta: 'Un server number unaku theriyum, adhu adikadi maaradhu na.' },
        },
        real: {
          shop: { en: 'A board at the entrance of a hospital: “X-ray, Room 12”.', ta: 'Hospital vaasal la irukura board: “X-ray, Room 12”.' },
          computer: { en: 'The main name of a website, such as example.com, almost always has one.', ta: 'example.com madhiri oru website-oda main per-ku perumbaalum idhu irukum.' },
        },
      },
      {
        id: 'cname', name: 'Same as another name', tech: 'CNAME record',
        good: {
          sim: { ...NAMES, doors: [[24, 'cakes'], [37, null]], lines: [line('cakes', 24), line('birthday', undefined, { same: 'cakes' }), line('corner', undefined, { same: 'cakes' })], events: [{ at: 7, quiet: true, move: ['cakes', 1] }] },
          shop: {
            en: 'Only Anbu Cakes has a number in the list. The other two names say, “Same as Anbu Cakes.” When the shop moves, the owner corrects one line. All three names still lead to the shop.',
            ta: 'List la Anbu Cakes-ku mattum thaan number iruku. Matha rendu per-kum “Anbu Cakes madhiriye” nu iruku. Kadai maarina, owner oru line mattum maathina podhum. Moonu per-um innum kadai-ku thaan kootitu pogudhu.',
          },
          computer: {
            en: 'Only example.com has a number. The other two names have a CNAME record that says, “Same as example.com.” When the website moves, the owner corrects one record. All three names still lead to it.',
            ta: 'example.com-ku mattum thaan number iruku. Matha rendu per-kum “example.com madhiriye” nu solra CNAME record. Website maarina, owner oru record mattum maathina podhum. Moonu per-um innum anga thaan kootitu pogudhu.',
          },
        },
        bad: {
          sim: { ...NAMES, doors: [[24, 'cakes'], [37, null]], lines: [line('cakes', 24, { gone: true }), line('birthday', undefined, { same: 'cakes' }), line('corner', undefined, { same: 'cakes' })] },
          shop: {
            en: 'By mistake someone removes the number of Anbu Cakes from the list. The other names only say, “Same as Anbu Cakes.” So the desk has no number for any name. The shop is open, but everyone gets nothing.',
            ta: 'Yaaro thappa list la irundhu Anbu Cakes number-a eduthutanga. Matha per la “Anbu Cakes madhiriye” nu mattum thaan iruku. So endha per-kum desk la number illa. Kadai open thaan, aana yaarukum onnum kidaikadhu.',
          },
          computer: {
            en: 'By mistake someone removes the number of example.com. The other names only say, “Same as example.com.” So DNS has no number for any name. The server is on, but every phone gets nothing.',
            ta: 'Yaaro thappa example.com number-a eduthutanga. Matha per la “example.com madhiriye” nu mattum thaan iruku. So endha per-kum DNS la number illa. Server on thaan, aana endha phone-kum onnum kidaikadhu.',
          },
        },
        gain: {
          shop: { en: 'You correct one line, and every name is right.', ta: 'Oru line-a maathina, ella per-um correct aagidum.' },
          computer: { en: 'You correct one record, and every name is right. The number can even belong to another company.', ta: 'Oru record-a maathina, ella per-um correct aagidum. Andha number vera company-oda number-a kooda irukalam.' },
        },
        cost: {
          shop: { en: 'The desk must look twice, and all the names depend on one line.', ta: 'Desk la rendu thadava paakanum. Ella per-um ore line-a nambi iruku.' },
          computer: { en: 'DNS must look twice. All the names depend on one record. The main name itself, such as example.com, cannot be a CNAME.', ta: 'DNS rendu thadava paakanum. Ella per-um ore record-a nambi iruku. Main per, adhavadhu example.com, CNAME-a iruka mudiyadhu.' },
        },
        when: {
          shop: { en: 'One shop has many names, or the number is in the hands of someone else.', ta: 'Oru kadai-ku niraya per, illana number vera oruthar kaila iruku na.' },
          computer: { en: 'One website has many names, or a hosting company may change the number.', ta: 'Oru website-ku niraya per, illana hosting company number-a maathalam na.' },
        },
        real: {
          shop: { en: 'A wedding card that says, “Same hall as last year.”', ta: '“Pona varusham nadandha adhe mandapam” nu solra kalyana patrikai.' },
          computer: { en: 'The name www.example.com, or a help page that runs on the servers of another company.', ta: 'www.example.com nu per, illana vera company server la odura help page.' },
        },
      },
      {
        id: 'mx', name: 'Where the letters go', tech: 'MX record',
        good: {
          sim: { homes: 3, kinds: ['home', 'letter', 'letter'], wants: ['cakes', 'post', 'post'], by: 'name', board: 'list', show: true, every: 2, doors: [[24, 'cakes'], [52, 'post']], lines: [{ name: 'cakes', no: 24 }, { name: 'post', no: 52, to: 'post' }] },
          shop: {
            en: 'The list has a line for people and another line for letters. People go to the shop at Door 24. Letters go to the post room at Door 52. Both reach the right place.',
            ta: 'List la aalungaluku oru line, letter-ku innoru line. Aalunga Door 24 la irukura kadai-ku poranga. Letter Door 52 la irukura post room-ku pogudhu. Rendum correct-ana edathuku pogudhu.',
          },
          computer: {
            en: 'A website and its email can be on two servers. The A record shows the way to the page. The MX record names the mail server for mail to anbu@example.com. Both reach the right place.',
            ta: 'Website-um email-um rendu server la irukalam. A record page-ku vazhi kaatum. anbu@example.com-ku vara mail endha mail server-ku poganum nu MX record sollum. Rendum correct-ana edathuku pogudhu.',
          },
        },
        bad: {
          sim: { homes: 3, kinds: ['home', 'letter', 'letter'], wants: ['cakes', 'post', 'post'], by: 'name', board: 'list', show: true, every: 2, doors: [[24, 'cakes'], [52, 'oldpost', { on: false }], [37, 'post']], lines: [{ name: 'cakes', no: 24 }, { name: 'post', no: 52, to: 'oldpost' }] },
          shop: {
            en: 'The post room moved, but the line for letters still shows the old one. People get their cake, so nobody sees a problem. But the letters find a closed door, and the senders get nothing back.',
            ta: 'Post room maaridhu, aana letter-oda line la innum pazhaya edam thaan iruku. Cake vaanguravangaluku kidaikudhu, so yaarukum problem theriyala. Aana letter close-ana door-ku pogudhu, anuppunavangaluku onnum kidaikadhu.',
          },
          computer: {
            en: 'The company has a new mail server, but the MX record still names the old one. The page opens, so nobody sees a problem. But the mails find a server that is off, so sending fails.',
            ta: 'Company-ku pudhu mail server vandhachu, aana MX record la innum pazhaya server per thaan. Page open aagudhu, so yaarukum problem theriyala. Aana mail off-ana server-ku pogudhu, so anuppuradhu fail aagudhu.',
          },
        },
        gain: {
          shop: { en: 'The shop does not have to handle letters. Another place can do that work.', ta: 'Kadai la letter-a paathuka vendam. Andha vela-a vera edam paathukum.' },
          computer: { en: 'Your website and your email can be with two different companies.', ta: 'Website oru company kitta, email innoru company kitta irukalam.' },
        },
        cost: {
          shop: { en: 'It is one more line to keep right, and a mistake is not seen at once.', ta: 'Innum oru line-a correct-a vechukanum, thappu irundha udane theriyadhu.' },
          computer: { en: 'It is one more record to keep right. You also need TXT records, which help to stop false mails in your name.', ta: 'Innum oru record-a correct-a vechukanum. Kooda TXT record-um venum, un per la poi mail anuppuradha thaduka adhu help pannum.' },
        },
        when: {
          shop: { en: 'You want to get letters in the name of your shop.', ta: 'Un kadai per la letter varanum na.' },
          computer: { en: 'You want email in your own name, such as anbu@example.com.', ta: 'Un sondha per la email venum na, anbu@example.com madhiri.' },
        },
        real: {
          shop: { en: 'An apartment where visitors take the lift, but parcels go to the security guard.', ta: 'Apartment la visitor lift la varuvanga, aana parcel security kitta pogum.' },
          computer: { en: 'A college website on one server, and its email with Gmail or Outlook.', ta: 'College website oru server la, adhoda email Gmail illana Outlook la.' },
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
