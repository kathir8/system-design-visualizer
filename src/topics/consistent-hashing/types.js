// Every way to give each home its booth without a big change: a good day, a bad day, and when to choose it.
// Headings and names are English. Explanations have `en` and `ta`.
import { LUCK } from './sim.js'

const say = (shop, computer) => ({ shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
const before = [0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2]
const after = [0, 1, 3, 0, 1, 2, 3, 1, 2, 0, 3, 2]
const wedding = { hot: 5, rate: 1.2, hotEvery: 1.2, before: 40, patience: 7 }

export const typesIntro = {
  title: 'Who gets which one?',
  text: {
    en: 'All these ways have the same goal: when something opens or closes, only a few must change. But one way is easy and not fair, another one is fair and needs a list. One helps when something is very popular, and another one is very small and quick. So there is more than one type.',
    ta: 'Indha ella vazhikum ore nokkam: edhavadhu thorandhaalum moodinaalum, konjam per mattum thaan maaranum. Aana oru vazhi sulabam, samama pirikadhu. Innonnu samama pirikum, aana oru list venum. Onnu romba famous-ana vishayathuku udhavum, innonnu romba chinnadhu, fast. Adhanaala thaan onnuku mela type iruku.',
  },
}

export const typeGroups = [
  {
    title: 'How many places does each one get?',
    types: [
      {
        id: 'ring', name: 'One board each', tech: 'Simple hash ring',
        good: {
          sim: { rule: 'ring', room: 4, rate: 1.5, events: [{ at: 5, every: 44, do: 'open', booth: 3 }, { at: 27, every: 44, do: 'close', booth: 3 }] },
          ...say(
            ['Booth 4 opens and needs only one board. The 4 homes before the board come here now. The other 20 homes keep their booth, and nobody leaves without milk.',
              'Booth 4 thorakudhu, oru board mattum podhum. Board-ku munnadi irukura 4 veedu ippo inga varum. Matha 20 veetukum pazhaya booth thaan, yaarum paal illama pogala.'],
            ['Server 4 starts and needs only one place on the ring. The 4 keys before this place come here now. The other 20 keys keep their server, and no request fails.',
              'Server 4 start aagudhu, ring la oru edam mattum podhum. Andha edathuku munnadi irukura 4 key ippo inga varum. Matha 20 key-kum pazhaya server thaan, endha request-um fail aagala.']),
        },
        bad: {
          sim: { rule: 'ring', boards: LUCK, rate: 1.32, patience: 40, before: 25 },
          ...say(
            ['The three boards stand close together, only by luck. So 20 homes walk to Booth 1, and its line is long. Only 2 homes go to Booth 2, and it has almost nothing to do.',
              'Luck-aala moonu board-um pakkathu pakkathula iruku. So 20 veetu pasanga Booth 1 ku poranga, adhoda line neelam. Booth 2 ku 2 veedu thaan, anga kitta thatta velaiye illa.'],
            ['The three places are close together, only by luck. So 20 keys go to Server 1, and its line is long. Only 2 keys go to Server 2, and it has almost nothing to do.',
              'Luck-aala moonu edamum pakkathu pakkathula iruku. So 20 key Server 1 ku pogudhu, adhoda line neelam. Server 2 ku 2 key thaan, anga kitta thatta velaiye illa.']),
        },
        gain: say(
          ['It is very simple. One board for each booth is enough, and every child finds the way.', 'Romba simple. Ovvoru booth-kum oru board podhum, ella pasangalum vazhi kandupidichuduvanga.'],
          ['It is very simple. The ring is small, and the next server is found quickly.', 'Romba simple. Ring chinnadhu, adutha server-a seekirama kandupidikalam.']),
        cost: say(
          ['The work is often not fair. And when a booth closes, only one other booth gets all its homes.', 'Vela perumbaalum samama irukadhu. Oru booth moodina, adhoda ella veedum ore oru booth-ku thaan pogum.'],
          ['The work is often not fair. And when a server stops, only one other server gets all its keys.', 'Vela perumbaalum samama irukadhu. Oru server ninna, adhoda ella key-um ore oru server-ku thaan pogum.']),
        when: say(
          ['There are only a few booths, and somebody chooses good places for the boards by hand, not by luck.', 'Konjam booth thaan iruku, board edatha luck-ku vidama, oruthar yosichu choose pannuranga na.'],
          ['You choose the places on the ring yourself, or you want to learn how a ring works.', 'Ring la edatha neengale choose panna mudiyum na, illana ring epdi vela seiyudhu nu kathuka.']),
        real: say(
          ['A round bus line. You wait at the next stop on your way, and each stop has the people who live just before it.', 'Suthi varra bus route. Unga vazhi la irukura adutha stop la nippeenga, ovvoru stop-kum adhuku munnadi irukura veetu makkal varuvanga.'],
          ['A small app with a few cache servers, where a person has given each server a good place.', 'Konjam cache server mattum irukura chinna app, anga oruthar ovvoru server-kum nalla edam choose panni vechirupanga.']),
      },
      {
        id: 'many', name: 'Many boards each', tech: 'Virtual nodes',
        good: {
          sim: { rule: 'many', open: 4, rate: 1.5, events: [{ at: 6, every: 44, do: 'close', booth: 2 }, { at: 28, every: 44, do: 'open', booth: 2 }] },
          ...say(
            ['Booth 3 closes, and its four boards are covered. Each board had homes of its own, and they walk on to different booths. So the 6 homes are shared, and nobody leaves without milk.',
              'Booth 3 moodudhu, adhoda naalu board-aiyum moodidranga. Ovvoru board-kum konjam veedu irundhudhu, avanga vera vera booth-ku nadakuranga. So 6 veetaiyum pangu potukuranga, yaarum paal illama pogala.'],
            ['Server 3 stops, and its four places are gone. Each place had keys of its own, and they go on to different servers. So the 6 keys are shared, and no request fails.',
              'Server 3 ninnududhu, adhoda naalu edamum poidudhu. Ovvoru edathukum konjam key irundhudhu, adhu vera vera server-ku pogudhu. So 6 key-aiyum pangu potukudhu, endha request-um fail aagala.']),
        },
        bad: {
          sim: { rule: 'many', ...wedding },
          ...say(
            ['Home 5, with the star, has a wedding and sends one child after another. But one home always goes to the same booth. So the line of Booth 3 grows, and some leave with nothing. More boards do not help here.',
              'Star potta Veedu 5 la kalyanam, pasanga mela pasanga varanga. Aana oru veetuku eppavum ore booth thaan. So Booth 3 line perusa aagudhu, sila per onnum vaangama kelambidranga. Inga adhiga board vechaalum udhavaadhu.'],
            ['Key 5, with the star, is suddenly very popular, and many ask for it. But one key always goes to the same server. So the line of Server 3 grows, and some requests fail. This is called a hot key. More places do not help here.',
              'Star potta Key 5 thideernu romba famous, neraya per kekuranga. Aana oru key-ku eppavum ore server thaan. So Server 3 line perusa aagudhu, sila request fail aagudhu. Idhuku peru hot key. Inga adhiga edam irundhaalum udhavaadhu.']),
        },
        gain: say(
          ['The homes are shared fairly, also when a booth closes. A big booth can put up more boards and get more homes.', 'Veedu ellam samama pirikum, oru booth moodina kooda. Periya booth adhiga board vechu adhiga veetu eduthukalam.'],
          ['The keys are shared fairly, also when a server stops. A bigger server can get more places, and so more keys.', 'Key ellam samama pirikum, oru server ninna kooda. Periya server-ku adhiga edam kuduthu, adhiga key kudukalam.']),
        cost: say(
          ['There are many boards to look after. And a new booth needs cards from the homes of all the others.', 'Neraya board-a paathukanum. Apram pudhu booth-ku matha ella booth kittaiyum irundhu konjam veedu varum, avanga card venum.'],
          ['The ring is bigger and needs more memory. And a new server takes a few keys from all the others.', 'Ring perusu, adhiga memory venum. Apram pudhu server matha ella server kitta irundhum konjam key edukum.']),
        when: say(
          ['Booths open and close often, and all of them should have the same work.', 'Booth adikadi thorandhu moodum, ellathukum ore alavu vela venum na.'],
          ['Servers come and go often. This is the usual choice.', 'Server adikadi vandhu pogum na. Perumbaalum idha thaan choose pannuvanga.']),
        real: say(
          ['A big bank with a cash machine in many streets. When all its machines are off, people walk to the machines of different banks.', 'Neraya theru la ATM vechiruka periya bank. Adhoda ATM ellam vela seiyalana, makkal vera vera bank ATM-ku poiduvanga.'],
          ['A website for train tickets with many cache servers before a festival, and a database such as Cassandra.', 'Pandigai-ku munnadi neraya cache server vechiruka train ticket website, apram Cassandra maari database.']),
      },
    ],
  },
  {
    title: 'What if one gets too much work?',
    types: [
      {
        id: 'limit', name: 'Full? Walk on', tech: 'Bounded loads',
        good: {
          sim: { rule: 'limit', limit: 4, ...wedding },
          ...say(
            ['Home 5, with the star, has a wedding again. But now a booth may have only 4 in its line. If it is full, the next child walks on to the next board. So the big work is shared, and nobody leaves without milk.',
              'Star potta Veedu 5 la marubadi kalyanam. Aana ippo oru booth line la 4 per thaan nikalam. Adhu full na, adutha pasanga adutha board-ku nadakuranga. So periya vela pirinjidudhu, yaarum paal illama pogala.'],
            ['Key 5, with the star, is very popular again. But now a server may have only 4 requests in its line. If it is full, the next request goes on to the next server. So the big work is shared, and no request fails.',
              'Star potta Key 5 marubadi romba famous. Aana ippo oru server line la 4 request thaan irukalam. Adhu full na, adutha request adutha server-ku pogudhu. So periya vela pirinjidudhu, endha request-um fail aagala.']),
        },
        bad: {
          sim: { rule: 'limit', limit: 2, rate: 2.4, patience: 7 },
          ...say(
            ['Too many children come, and the limit is only 2. So many must walk on, but the next booth does not have their card. The office gets call after call. Soon all booths are full, and the shortest line must take the next child. So the lines get long, and some leave with nothing.',
              'Neraya pasanga varanga, limit 2 thaan. So neraya per adutha booth-ku poranga, aana anga avanga card illa. Office-ku call mela call varudhu. Seekirame ella booth-um full, chinna line irukura booth thaan adutha pasangala eduthukanum. So line ellam neelam, sila per onnum vaangama kelambidranga.'],
            ['Too many requests come, and the limit is only 2. So many must go on, but the next server does not have their copy. The database gets question after question. Soon all servers are full, and the shortest line must take the next request. So the lines get long, and some requests fail.',
              'Neraya request varudhu, limit 2 thaan. So neraya request adutha server-ku pogudhu, aana anga adhoda copy illa. Database-ku kelvi mela kelvi pogudhu. Seekirame ella server-um full, chinna line irukura server thaan adutha request-a eduthukanum. So line ellam neelam, sila request fail aagudhu.']),
        },
        gain: say(
          ['No booth has a very long line, also when one home needs a lot.', 'Oru veetuku romba adhigama venum naalum, endha booth laiyum romba neelamana line irukadhu.'],
          ['No server has too much work, also when one key is very popular.', 'Oru key romba famous-a irundhaalum, endha server-kum romba adhiga vela irukadhu.']),
        cost: say(
          ['One home can have cards at more than one booth. And if the limit is too small, the office gets many calls.', 'Oru veetoda card onnuku mela booth la irukalam. Limit romba kammi na, office-ku neraya call varum.'],
          ['One key can have copies on more than one server. And if the limit is too small, there are many cache misses.', 'Oru key oda copy onnuku mela server la irukalam. Limit romba kammi na, neraya cache miss varum.']),
        when: say(
          ['Some homes need much more than others, and you do not know which ones.', 'Sila veetuku mathavanga vida romba adhigama venum, aana yaaruku nu munnadiye theriyadhu na.'],
          ['Some keys are much more popular than others, and you do not know which ones.', 'Sila key mathadha vida romba famous, aana edhu nu munnadiye theriyadhu na.']),
        real: say(
          ['A full bus. You usually take the same one, but when it is full you take the next one.', 'Full aana bus. Eppavum adhe bus la thaan poveenga, aana full na adutha bus.'],
          ['A site with short videos. One video is suddenly seen by everybody, and more servers have to help.', 'Chinna video site. Oru video-va thideernu ellarum paakuranga, appo innum sila server udhavanum.']),
      },
    ],
  },
  {
    title: 'Is there another way?',
    types: [
      {
        id: 'score', name: 'Every home gives points', tech: 'Rendezvous hashing',
        good: {
          sim: { rule: 'score', open: 4, rate: 1.5, events: [{ at: 5, every: 44, do: 'close', booth: 1 }, { at: 27, every: 44, do: 'open', booth: 1 }] },
          ...say(
            ['No boards are needed. Each home gives points to each booth, and always the same points. The child goes to the open booth with the most points. When Booth 2 closes, only its 6 homes change, and the other booths share them.',
              'Board-e venam. Ovvoru veedum ella booth-kum points kudukum, eppavum adhe points thaan. Thorandhiruka booth la edhuku adhiga points-o, pasanga anga poranga. Booth 2 moodina, adhoda 6 veedu mattum thaan maarum, matha booth ellam adha pangu potukum.'],
            ['No ring is needed. A hash of the key and the server gives points, and always the same points. The request goes to the running server with the most points. When Server 2 stops, only its 6 keys change, and the other servers share them.',
              'Ring-e venam. Key-um server-um serthu hash panna points varum, eppavum adhe points thaan. Odura server la edhuku adhiga points-o, request anga pogudhu. Server 2 ninna, adhoda 6 key mattum thaan maarum, matha server ellam adha pangu potukum.']),
        },
        bad: {
          sim: { rule: 'score', open: 4, rate: 1.2, each: 25, think: 0.07 },
          ...say(
            ['This town has 100 booths, but we draw only four. Before each child can go, it must look at the points of all 100. You see it count at the door. So everybody starts late, and the booths wait.',
              'Indha oor la 100 booth iruku, naama naalu thaan varaiyurom. Pasanga kelambura munnadi 100 booth oda points-aiyum paakanum. Veetu vaasal la ennuradha paaru. So ellarum late-a kelamburanga, booth ellam kaathutu iruku.'],
            ['This app has 100 servers, but we draw only four. Before each request can go, the points of all 100 must be calculated. You see the count at the key. So every request starts late, and the servers wait. We show it slowly here.',
              'Indha app la 100 server iruku, naama naalu thaan varaiyurom. Request kelambura munnadi 100 server-kum points kanakku podanum. Key pakkathula andha ennikaiya paaru. So ella request-um late-a kelambudhu, server ellam kaathutu iruku. Inga adha slow-a kaaturom.']),
        },
        gain: say(
          ['It is fair, and there is nothing to put up. If a booth closes, its homes go to many different booths.', 'Samama pirikum, edhaiyum nattu vekka vendam. Oru booth moodina, adhoda veedu ellam vera vera booth-ku pogum.'],
          ['It is fair, and there is no ring to keep. The points also give a second and a third choice, which is good for replicas.', 'Samama pirikum, ring vechuka vendam. Rendavadhu, moonavadhu choice-um points-e sollidum, adhu replica-ku nalladhu.']),
        cost: say(
          ['Each child must look at every booth first. With many booths this takes long.', 'Ovvoru thadavaiyum pasanga mudhalla ella booth-aiyum paakanum. Neraya booth na neram aagum.'],
          ['For each key, the points of every server are calculated. With thousands of servers this takes time.', 'Ovvoru key-kum ella server points-um kanakku podanum. Aayiram server-ku mela na neram aagum.']),
        when: say(
          ['There are only a few booths, and you want it fair and simple.', 'Konjam booth thaan iruku, samama-vum simple-a-vum venum na.'],
          ['There are only a few servers, or you need two or three servers for each key.', 'Konjam server thaan iruku, illana ovvoru key-kum rendu moonu server venum na.']),
        real: say(
          ['A family has a list of favourite hotels. They go to the best one that is open today.', 'Oru kudumbam pidicha hotel-ku ellam points kuduthu vechirukanga. Innaiku thorandhiruka hotel la adhiga points edhuku-o, anga poranga.'],
          ['A chat app that keeps each group on one of a few servers.', 'Ovvoru group-aiyum konjam server la edhavadhu onnula vechiruka chat app.']),
      },
      {
        id: 'draw', name: 'Lucky draw', tech: 'Jump hash',
        good: {
          sim: { rule: 'draw', room: 4, rate: 1.5, events: [{ at: 6, every: 44, do: 'open', booth: 3 }, { at: 28, every: 44, do: 'close', booth: 3 }] },
          ...say(
            ['Booth 4 opens, and there is a lucky draw. One of four homes wins, and only these 6 homes go to Booth 4. All others stay. No boards and no list are needed, and every booth has 6 homes. When Booth 4 closes, the 6 homes go back.',
              'Booth 4 thorakudhu, oru lucky draw nadakudhu. Naalu veetla oru veedu jeikum, andha 6 veedu mattum thaan Booth 4 ku pogum. Mathavanga angaye irupanga. Board-um venam, list-um venam, ovvoru booth-kum 6 veedu. Booth 4 moodina, andha 6 veedum thirumbi pogum.'],
            ['Server 4 starts. A small sum lets one of four keys jump, and only these 6 keys go to Server 4. All others stay. No ring and no list are needed, and every server has 6 keys. When Server 4 stops, the 6 keys jump back.',
              'Server 4 start aagudhu. Oru chinna kanakku naalu key la onna jump panna vekkudhu, andha 6 key mattum thaan Server 4 ku pogum. Mathadhu angaye irukum. Ring-um venam, list-um venam, ovvoru server-kum 6 key. Server 4 ninna, andha 6 key-um thirumbi varum.']),
        },
        bad: {
          sim: { rule: 'draw', stays: true, rate: 1.5, events: [{ at: 3, every: 40, do: 'close', booth: 1 }, { at: 27, every: 40, do: 'open', booth: 1 }] },
          ...say(
            ['Now Booth 2 closes. But the draw only knows how many booths there are, and only the last one can go away. So the homes of Booth 2 still walk to the closed door. They get no milk and leave with nothing.',
              'Ippo Booth 2 moodudhu. Aana draw-ku ethana booth iruku nu mattum thaan theriyum, kadaisi booth-a mattum thaan edukka mudiyum. So Booth 2 veetu pasanga innum moodina kadhavuku thaan poranga. Paal kidaikama, onnum vaangama kelambidranga.'],
            ['Now Server 2 stops. But the sum only knows how many servers there are, and only the last one can go away. So the keys of Server 2 still go to it. Nobody answers there, and these requests fail.',
              'Ippo Server 2 ninnududhu. Aana kanakku-ku ethana server iruku nu mattum thaan theriyum, kadaisi server-a mattum thaan edukka mudiyum. So Server 2 oda key innum anga thaan pogudhu. Anga badhil illa, andha request ellam fail aagudhu.']),
        },
        gain: say(
          ['Nothing to put up and nothing to write down. And all booths have nearly the same work.', 'Edhaiyum nada vendam, ezhudhavum vendam. Ella booth-kum kitta thatta ore vela.'],
          ['It needs no memory, it is very quick, and all servers get nearly the same work.', 'Memory-e venam, romba fast, ella server-kum kitta thatta ore vela.']),
        cost: say(
          ['Only the last booth can be taken away. A booth in the middle must be opened again, or another one takes its place.', 'Kadaisi booth-a mattum thaan edukka mudiyum. Naduvula irukura booth-a marubadi thorakanum, illana vera onnu adhoda edathuku varanum.'],
          ['Only the last server can be taken away. For one in the middle, a copy of it must take its place.', 'Kadaisi server-a mattum thaan edukka mudiyum. Naduvula irukuradhu ninna, adhoda copy adhoda edathuku varanum.']),
        when: say(
          ['The number of booths only grows, and a closed booth quickly gets a helper.', 'Booth ennikkai yerikitte thaan pogum, moodina booth-ku seekirama oru helper varuvanga na.'],
          ['You share data over many machines, the number only grows, and each machine has a replica.', 'Neraya machine la data-va pirikureenga, ennikkai yerikitte thaan pogum, ovvoru machine-kum replica iruku na.']),
        real: say(
          ['A school opens section D. A lucky draw sends some children there from A, B and C, and all others stay.', 'School la section D aarambikuranga. A, B, C la irundhu lucky draw la konjam pasanga anga poranga, mathavanga angaye irupanga.'],
          ['A big store for files or logs that adds machines from time to time, but does not take them away.', 'File illana log vekkura periya storage. Appo appo machine serpanga, aana edukka maatanga.']),
      },
      {
        id: 'list', name: 'The office has a list', tech: 'Fixed slots',
        good: {
          sim: { rule: 'list', room: 4, rate: 1.5, events: [{ at: 5, every: 48, do: 'open', booth: 3 }, { at: 7, every: 48, do: 'list', list: after }, { at: 30, every: 48, do: 'list', list: before }, { at: 32, every: 48, do: 'close', booth: 3 }] },
          ...say(
            ['Two homes next to each other are a pair, from A to L. A list says which pair goes to which booth. When Booth 4 opens, Ponni gives it three pairs, one from each booth. She can choose, so the work is always fair.',
              'Pakkathu pakkathu veedu rendum oru jodi, A la irundhu L varaikum. Endha jodi endha booth-ku nu oru list sollum. Booth 4 thorandhadhum, Ponni adhuku moonu jodi kudukuranga, ovvoru booth la irundhum onnu. Avangale choose pannuradhala, vela eppavum samama irukum.'],
            ['The keys are in fixed groups, from A to L. They are called slots. A list says which slot is on which server. When Server 4 starts, it gets three slots, one from each server. Somebody can choose, so the work is always fair.',
              'Key ellam maaradha group la iruku, A la irundhu L varaikum. Adhuku peru slot. Endha slot endha server la nu oru list sollum. Server 4 start aanadhum adhuku moonu slot, ovvoru server la irundhum onnu. Choose panna mudiyuradhala, vela eppavum samama irukum.']),
        },
        bad: {
          sim: { rule: 'list', room: 4, rate: 3.2, patience: 25, before: 15, events: [{ at: 1, do: 'open', booth: 3 }] },
          ...say(
            ['Many children come, and Booth 4 opens to help. But nobody has changed the list. So Booth 4 stands there with no child at all, and the other three have long lines.',
              'Neraya pasanga varanga, udhavi-ku Booth 4 thorakudhu. Aana list-a yaarum maathala. So Booth 4 la oru kozhandha kooda illa, matha moonu booth laiyum line neelam.'],
            ['Many requests come, and Server 4 starts to help. But nobody has changed the list. So Server 4 has no slot and no request at all, and the other three have long lines.',
              'Neraya request varudhu, udhavi-ku Server 4 start aagudhu. Aana list-a yaarum maathala. So Server 4 kitta oru slot-um illa, oru request-um illa, matha moonu server laiyum line neelam.']),
        },
        gain: say(
          ['You decide which pair goes where. And whole pairs move, so it is easy to follow.', 'Endha jodi enga poganum nu neenga mudivu pannalam. Jodi jodiya maaruradhala, purinjikka sulabam.'],
          ['You decide which slot goes where. A whole slot moves at once, and a strong server can get more slots.', 'Endha slot enga poganum nu neenga mudivu pannalam. Oru slot muzhusa maarum, periya server-ku adhiga slot kudukalam.']),
        cost: say(
          ['Somebody must keep the list and change it each time. Everybody needs the newest list.', 'Oruthar andha list-a paathukanum, ovvoru thadavaiyum maathanum. Ellarukum pudhu list theriyanum.'],
          ['The list must be kept and changed each time. Every client needs the newest one.', 'List-a paathukanum, ovvoru thadavaiyum maathanum. Ella client-kum pudhu list theriyanum.']),
        when: say(
          ['You want to decide yourself, and it is fine to change the list by hand or with a tool.', 'Neengale mudivu pannanum na, list-a kaiyaala illana oru tool vechu maathuradhu paravala na.'],
          ['You want to move data step by step, and see which server has what.', 'Data-va step by step-a nagathanum, endha server la enna iruku nu paakanum na.']),
        real: say(
          ['An exam hall. A list at the door says which numbers sit in which room.', 'Exam hall. Endha number endha room nu vaasal la oru list ottirupanga.'],
          ['Redis Cluster. It has 16384 slots, and each server keeps a part of them.', 'Redis Cluster. Adhula 16384 slot iruku, ovvoru server-um oru pangu vechukum.']),
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
