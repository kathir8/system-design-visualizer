// All words of the story. `en` is simple English, `ta` is Tanglish. A plain string is always English.
import { C, J, L, N, S, W, Z } from './sim.js'

const words = (en, ta) => ({ en, ta })
export const all = [true, true, true] // a shop in every town

export const steps = [
  {
    sim: { show: 'city' },
    title: 'The only shop is far away',
    shop: words(
      'A newspaper has only one shop, and it is in the big city. People in three small towns want the News too. For each paper, somebody rides all the way to the city and back. The city is quick, but the road is long.',
      'Oru newspaper-ku ore oru kadai thaan, adhuvum periya city la iruku. Moonu chinna ooru makkalukum andha News venum. Ovvoru paper-kaagavum yaaravadhu city varaikum otitu poi, thirumbi varanum. City la velai seekiram mudiyum, aana road thaan romba neelam.'),
    computer: words(
      'A website has only one server, and it is in one big data centre. Users in three areas far away open it too. Each request travels all the way to this server and back. The server is quick, but the way is long.',
      'Oru website-ku ore oru server thaan, adhuvum oru periya data centre la iruku. Romba dhooram irukura moonu area users-um adha open pannuranga. Ovvoru request-um andha server varaikum poi thirumbi varanum. Server vegam thaan, aana vazhi romba neelam.'),
  },
  {
    sim: { homes: 4, gap: 0.2, show: 'waiting' },
    title: 'The morning after the final',
    shop: words(
      'Last night was the cricket final, and now every home wants the News. The city can help only one rider at a time. So the riders stand on the road and wait. Now the way is long, and the line is long too.',
      'Nethu raathiri cricket final. Ippo ella veetukum News venum. City la oru nerathula orutharuku thaan kuduka mudiyum. So ellarum road laye ninnu wait pannuranga. Vazhiyum neelam, ippo line-um neelam.'),
    computer: words(
      'Last night was the cricket final, and now everybody opens the News. The server can only do one thing after the other. So the requests wait in line. Now the way is long, and the line is long too.',
      'Nethu raathiri cricket final. Ippo ellarum News-a open pannuranga. Server onnu mudinja apram thaan aduththa velaiya paakum. So request ellam line la wait pannudhu. Vazhiyum neelam, ippo line-um neelam.'),
  },
  {
    sim: { homes: 4, gap: 0.4, shops: all, show: 'city' },
    title: 'A small shop in every town',
    shop: words(
      'Now the newspaper opens a small shop in every town. Its rider gets the News from the city once. The shop keeps it, and prints a copy for each home. The way is short, and the city has almost nothing to do.',
      'Ippo ovvoru oor layum newspaper oru chinna kadai thorakudhu. Kadai oda rider ore oru thadava city ku poi News-a kondu varuvanga. Kadai adha vechukitu, ovvoru veetukum oru copy print pannum. Vazhi romba kitta, city-ku kitta thatta velaiye illa.'),
    computer: words(
      'Now there is a small server near the users in every area. It gets the News from the far server once, keeps a copy, and answers everybody nearby. These servers together are called a CDN, content delivery network. Each one is an edge server, and the far one is the origin.',
      'Ippo ovvoru area layum users pakkathula oru chinna server iruku. Adhu dhoorathu server kitta News-a ore oru thadava vaangi, oru copy vechukitu, pakkathula irukura ellarukum badhil tharum. Indha server ellam serndhadhu thaan CDN, content delivery network. Ovvonnum oru edge server, dhoorathula irukuradhu origin.'),
  },
  {
    sim: { shops: all, room: 3, wants: [N, S, C, J, W, Z], turns: 8, show: 'city' },
    title: 'The first one waits',
    shop: words(
      'A town shop is small. It has place for only three pages, the ones that its homes asked for last. When somebody wants a page that is not there, they must wait until the rider of the shop is back from the city. The next one who wants this page gets it at once.',
      'Oor kadai chinnadhu. Moonu page-ku thaan edam, kadaisiya ketta moonu page anga irukum. Illaadha page-a yaaravadhu ketta, kadai rider city la irundhu thirumbi vara varaikum wait pannanum. Adhe page-a kekura aduththa aalukku udane kidaikum.'),
    computer: words(
      'An edge server is small too. It has place for only a few files, the ones that its users asked for last. When a file is not there, this is a miss, and the user waits until the origin has answered. The next one who wants this file gets it at once. This is a hit.',
      'Edge server-um chinnadhu thaan. Sila file-ku thaan edam, users kadaisiya ketta sila file anga irukum. File illana adhu miss, origin badhil thara varaikum user wait pannanum. Adhe file-a kekura aduththa user-ku udane kidaikum. Adhu hit.'),
  },
  {
    sim: { shops: all, wants: [N, N, L], show: 'city' },
    title: 'A letter for one home only',
    shop: words(
      'Some people also ask for their own letter. It is for one home, and nobody else may read it. So the town shop never keeps a letter. For each one, a rider goes to the city and back.',
      'Sila per avanga sondha letter-um kepanga. Adhu oru veetuku mattum thaan, vera yaarum padikka koodaadhu. So oor kadai letter-a eppavum vechukaadhu. Ovvoru letter-kum oru rider city ku poitu varanum.'),
    computer: words(
      'Some users also open their own account page. It is for one user, and nobody else may see it. So the edge server never keeps it. Each of these requests goes on to the origin. If a private page is kept by mistake, a stranger could see it.',
      'Sila users avanga sondha account page-aiyum open pannuvanga. Adhu oru user-ku mattum thaan, vera yaarum paaka koodaadhu. So edge server adha eppavum vechukaadhu. Indha request ellam origin varaikum pogum. Private page-a thappa vechukitta, theriyaadha oruthar adha paathuda mudiyum.'),
  },
  {
    sim: { shops: all, ttl: 12, changes: { page: N, first: 9, every: 18 }, show: 'old' },
    title: 'Yesterday’s News',
    shop: words(
      'In the city there is a newer News, and the number on it goes up. But the town shops do not know that. So some homes get the old one. That is why each page has a small clock. When its time is over, the shop throws the page away. For the next home that asks, it gets a new one.',
      'City la pudhu News vandhuduchu, adhu mela irukura number yerudhu. Aana oor kadaigaluku adhu theriyaadhu. So sila veetuku pazhasu thaan kidaikudhu. Adhunaala thaan ovvoru page-kum oru chinna clock iruku. Neram mudinja, kadai andha page-a thooki podum. Aduththa veetla irundhu ketta, pudhusa kondu varum.'),
    computer: words(
      'There is a newer News on the origin, and its number goes up. But the edge servers do not know that. So some users get the old one. That is why each copy has a time limit, the time to live. When it is over, the copy is deleted. At the next request, the edge server asks the origin again.',
      'Origin la pudhu News vandhuduchu, adhoda number yerudhu. Aana edge server-ku adhu theriyaadhu. So sila users-ku pazhasu thaan kidaikudhu. Adhunaala thaan ovvoru copy-kum oru time limit iruku, peru time to live. Adhu mudinja, copy delete aagum. Aduththa request vandha, edge server marubadiyum origin-a kekum.'),
  },
  {
    sim: { shops: all, numbers: true, changes: { page: N, first: 9, every: 12 }, show: 'old' },
    title: 'Ask for the number',
    shop: words(
      'Now the radio says the number of the newest News. So people do not ask for “the News”, they ask for “News 2”. If the shop only has News 1, its rider gets the new one. Nobody goes home with an old paper.',
      'Ippo pudhu News oda number-a radio la solluranga. So makkal “News kudunga” nu kekala, “News 2 kudunga” nu kekuranga. Kadai la News 1 mattum irundha, rider poi pudhusa kondu varuvanga. Yaarum pazhaya paper-oda veetuku pogala.'),
    computer: words(
      'Now the name of each file has a number in it. When the file changes, its name changes too, such as news.2.jpg. A new name is not at the edge yet, so the edge server gets it from the origin. Nobody gets an old file.',
      'Ippo ovvoru file oda peru layum oru number iruku. File maarina, peru-um maarum, udharanathuku news.2.jpg. Pudhu peru edge la innum illa, so edge server adha origin la irundhu eduthutu varum. Yaarukum pazhaya file varala.'),
  },
  {
    sim: { shops: all, close: { town: 1, first: 8, every: 20, long: 12 }, show: 'lost' },
    title: 'One town shop is closed',
    shop: words(
      'Today there is no power in Town 2, and its shop closes. The first ones who come to the door go home with nothing. Then the signs on the road show the way to the next town. It is a little farther, but everybody gets a paper.',
      'Innaiku Town 2 la current illa, so anga kadai moodi iruku. Mudhalla vandhavanga verum kaiyoda poranga. Apram road la irukura board ellam pakkathu ooruku vazhi kaatudhu. Konjam dhooram thaan, aana ellarukum paper kidaikudhu.'),
    computer: words(
      'Today there is no power in Area 2, and its edge server stops. The first requests fail. Then the network leads the users of this area to the next edge server. It is a little farther, but everybody gets an answer.',
      'Innaiku Area 2 la current illa, so anga edge server ninnuduchu. Mudhal sila request fail aagudhu. Apram network andha area users-a pakkathu edge server-ku anuppudhu. Konjam dhooram thaan, aana ellarukum badhil kidaikudhu.'),
  },
  {
    sim: { homes: 4, gap: 0.3, shops: all, wants: [N, N, S], have: [N, S], sign: true, show: 'city' },
    title: 'You use this every day',
    shop: words(
      'It is the morning after another cricket final. Every home wants the News or the Sport page, as fast as it can. But this time nobody rides to the city. Every town shop has the pages already and prints the papers itself. The line in the city is gone.',
      'Marubadiyum oru cricket final mudinja kaalai. Ella veetukum News illana Sport page venum, adhuvum seekirama. Aana indha thadava yaarum city varaikum pogala. Ovvoru oor kadai layum page munnadiye iruku, paper-a angaye print pannuranga. City la line-e illa.'),
    computer: words(
      'It is the same when all of India watches a cricket final on the phone. The video comes in small pieces, and most of them come from a CDN near you. The photos of a shopping sale and the updates of your apps come this way too.',
      'India full-a phone la cricket final paakumbodhu idhe kadhai thaan. Video chinna chinna thundaa varudhu, adhula mukkalvaasi un pakkathula irukura CDN la irundhu varum. Shopping sale oda photos, un app oda updates ellam ippadi thaan varudhu.'),
  },
]

export const tryIt = {
  sim: { homes: 2, trying: true, show: 'old' },
  title: 'Now it is your turn',
  shop: words(
    'This time the newspaper is yours. It has only the shop in the city. Open shops in the towns, and look at the riders. Then print a new News in the city, and see who gets the old one. Can you give every home the newest paper, and fast?',
    'Indha thadava newspaper unnodadhu. City la mattum thaan kadai iruku. Oor la ellam kadai thorandhu, riders-a paaru. Apram city la pudhu News print panni, yaaruku pazhasu kidaikudhu nu paaru. Ella veetukum pudhu paper-a, seekirama kuduka mudiyuma?'),
  computer: words(
    'This time the website is yours. It has only the origin server. Start edge servers in the areas, and look at the requests. Then change the News on the origin, and see who gets the old one. Can you give every user the newest answer, and fast?',
    'Indha thadava website unnodadhu. Origin server mattum thaan iruku. Ovvoru area layum edge server aarambichu, request ellam enga pogudhu nu paaru. Apram origin la News-a maathi, yaaruku pazhasu varudhu nu paaru. Ella user-kum pudhu badhil-a, seekirama kuduka mudiyuma?'),
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  done: { shop: 'Papers at home', computer: 'Answers' },
  time: 'Time to get it',
  near: { shop: 'Found in the town', computer: 'Edge hits' },
  city: { shop: 'Orders in the city', computer: 'Requests at the origin' },
  waiting: { shop: 'Waiting in the city', computer: 'Waiting at the origin' },
  old: { shop: 'Old papers', computer: 'Old answers' },
  lost: { shop: 'Got nothing', computer: 'Failed requests' },
  shops: { shop: 'Shops in the towns', computer: 'Edge servers' },
  town: { shop: 'Town', computer: 'Area' },
  crowd: { shop: 'The morning after a final', computer: 'Many more users' },
  change: { shop: 'Print a new News in the city', computer: 'Change the News on the origin' },
  ttl: { shop: 'How long may a page stay?', computer: 'Time to live (TTL)' },
  keeps: [[8, '8 seconds'], [20, '20 seconds'], [0, 'No limit']],
  numbers: { shop: 'People ask for the number', computer: 'A new name for every new file' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: words(...shop), computer: words(...computer) })
export const moods = {
  none: say(
    ['No town has a shop. So every home sends somebody all the way to the city. Open a shop in a town.', 'Endha oor layum kadai illa. So ovvoru veetla irundhum city varaikum poganum. Oru oor la kadai thora.'],
    ['No area has an edge server. So every request goes all the way to the origin. Start an edge server.', 'Endha area layum edge server illa. So ovvoru request-um origin varaikum pogudhu. Oru edge server aarambi.']),
  line: say(
    ['Too many riders come to the city, and they must stand in line. Shops in the towns can take this work.', 'City ku romba per varaanga, so line la nikka vendiyadhu thaan. Oor la irukura kadai indha velaiya eduthuka mudiyum.'],
    ['Too many requests come to the origin, and they must wait in line. Edge servers can take this work.', 'Origin-ku romba request varudhu, so line la wait pannudhu. Edge server indha velaiya eduthuka mudiyum.']),
  some: say(
    ['Homes in a town with a shop get their paper close by. The others still ride to the city. Open a shop in every town.', 'Kadai irukura oor la paper pakkathulaye kidaikudhu. Mathavanga innum city varaikum poranga. Ella oor layum kadai thora.'],
    ['Users near an edge server get the answer close by. The others still go to the origin. Start one in every area.', 'Edge server pakkathula irukura users-ku badhil kitta irundhe varudhu. Mathavanga innum origin varaikum poranga. Ella area layum onnu aarambi.']),
  cold: say(
    ['Not every town shop has the newest News yet. The first one who asks must wait, until a rider brings it.', 'Pudhu News innum ella oor kadai layum illa. Mudhalla kekuravanga, rider adha kondu vara varaikum wait pannanum.'],
    ['Not every edge server has the newest News yet. The first one who asks must wait, until the origin sends it.', 'Pudhu News innum ella edge server layum illa. Mudhalla kekuravanga, origin adha anuppura varaikum wait pannanum.']),
  soon: say(
    ['The town shops have the newest News now. But somebody waited long for a paper, or got an old one before.', 'Oor kadai la ellam ippo pudhu News iruku. Aana konja neram munnadi yaaro romba wait pannanga, illana pazhasu kidaichudhu.'],
    ['The edge servers have the newest News now. But somebody waited long for an answer, or got an old one before.', 'Edge server la ellam ippo pudhu News iruku. Aana konja neram munnadi yaaro romba wait pannanga, illana pazhasu vandhudhu.']),
  old: say(
    ['The city has a newer News, but a town shop still has the old one, and it does not know. Give each page a time limit, or let people ask for the number.', 'City la pudhu News iruku, aana oru oor kadai la innum pazhasu thaan, adhuku idhu theriyaadhu. Page-ku oru time limit kudu, illana number solli kekka sollu.'],
    ['The origin has a newer News, but an edge server still has the old one, and it does not know. Set a time to live, or give every new file a new name.', 'Origin la pudhu News iruku, aana oru edge server la innum pazhasu thaan, adhuku idhu theriyaadhu. Oru time to live vei, illana ovvoru pudhu file-kum pudhu peru kudu.']),
  oldShort: say(
    ['The city has a newer News, but a town shop still has the old one. When its time is over, the next home that asks gets the new one.', 'City la pudhu News iruku, aana oru oor kadai la innum pazhasu thaan. Adhoda neram mudinja, aduththu kekura veetuku pudhusu kidaikum.'],
    ['The origin has a newer News, but an edge server still has the old one. When its time is over, the next user who asks gets the new one.', 'Origin la pudhu News iruku, aana oru edge server la innum pazhasu thaan. Adhoda neram mudinja, aduththu kekura user-ku pudhusu kidaikum.']),
  good: say(
    ['Every town has a shop, and nobody rides far. Now print a new News in the city.', 'Ella oor layum kadai iruku, yaarum dhooram pogala. Ippo city la pudhu News print pannu.'],
    ['Every area has an edge server, and the answers come from close by. Now change the News on the origin.', 'Ella area layum edge server iruku, badhil pakkathula irundhe varudhu. Ippo origin la News-a maathu.'], true),
  ttl: say(
    ['Each page is thrown away when its time is over. When the next home asks for it, a rider brings it again. Print a new News, and count the old papers.', 'Neram mudinja ovvoru page-aiyum thooki poduvanga. Aduththa veetla irundhu ketta, rider marubadiyum kondu varuvanga. Pudhu News print panni, evlo pazhaya paper pogudhu nu ennu.'],
    ['Each copy is deleted when its time is over. At the next request, the origin is asked again. Change the News, and count the old answers.', 'Neram mudinja ovvoru copy-um delete aagum. Aduththa request vandha, marubadiyum origin-a kekum. News-a maathi, evlo pazhaya badhil varudhu nu ennu.'], true),
  numbers: say(
    ['People ask for the newest number. Print a new News as often as you like: nobody who asks gets an old one.', 'Makkal pudhu number-a solli kekuranga. Evlo thadava venaalum pudhu News print pannu: kekura yaarukum pazhasu kidaikaadhu.'],
    ['Every new file has a new name. Change the News as often as you like: nobody who asks gets an old one.', 'Ovvoru pudhu file-kum pudhu peru. News-a evlo thadava venaalum maathu: kekura yaarukum pazhasu varaadhu.'], true),
}

export const recap = {
  line: words(
    'A CDN is a group of servers near the users, all over the world. Each one keeps copies of your files, so the way is short and your own server has less work.',
    'Ulagam full-a, users pakkathula irukura server koottam thaan CDN. Ovvonnum un file oda copy vechukum, so vazhi kitta aagum, un sondha server-kum velai korayum.'),
  points: [
    { head: 'Use it when', body: words(
      'Your users are in many places, and many of them want the same files: photos, videos, app downloads, and the design and code of a web page. It also helps when a big crowd comes at once.',
      'Un users neraya edathula irundhu, neraya perku adhe file venum na: photo, video, app download, web page oda design, code. Ore nerathula periya koottam vandhaalum idhu help pannum.') },
    { head: 'You may not need it when', body: words(
      'All users are close to your server, such as an app only for one office. It also helps little when every answer is different for each user.',
      'Ella users-um un server pakkathulaye irundha, udharanathuku ore oru office-kaana app. Ovvoru user-kum badhil vera vera na, appavum periya help illa.') },
    { head: 'What you gain', tone: 'gain', body: words(
      'Pages open fast, also far away. Your own server has much less to do. When one edge server stops, the users are led to the next one.',
      'Romba dhoorathula irundhaalum page vegama open aagum. Un sondha server-ku velai romba korayum. Oru edge server ninnaalum, users aduththadhuku poiduvanga.') },
    { head: 'What it costs', tone: 'cost', body: words(
      'You pay for the data that it sends. Copies can be old, so you need time limits, new names, or a purge, which deletes the copies everywhere. And you must be careful that no private page is kept.',
      'Adhu anuppura data-ku panam katanum. Copy pazhasa irukalam, so time limit, pudhu peru, illana purge venum. Purge na ella edathulayum copy-a delete pannuradhu. Private page edhuvum anga thangama paathukanum.') },
    { head: 'Tools people use', body: words(
      'Cloudflare, Akamai, Fastly, Amazon CloudFront, Google Cloud CDN and Azure Front Door are well-known. Most of them have servers in Indian cities too.',
      'Cloudflare, Akamai, Fastly, Amazon CloudFront, Google Cloud CDN, Azure Front Door ellam famous. Idhula mukkalvaasi per Indian city layum server vechirukaanga.') },
  ],
}

export const quiz = [
  {
    q: 'Your server is in Mumbai. Why does a photo open faster in London with a CDN?',
    options: ['The CDN makes the photo smaller', 'A copy of the photo is already near London', 'The server in Mumbai runs faster'],
    right: 1,
    why: words('It is like the small shop in every town. The way is short, so the answer is there soon.', 'Ovvoru oor layum irundha chinna kadai maari thaan. Vazhi kitta, so badhil seekiram varum.'),
  },
  {
    q: 'What should a CDN never keep for everybody?',
    options: ['A page with the bank balance of one user', 'The logo of the website', 'A video that many people watch'],
    right: 0,
    why: words('It is like the letter in step 5. It is for one user only, and a stranger must not see it.', 'Step 5 la vandha letter maari. Adhu oru user-ku mattum thaan, vera yaarum paaka koodaadhu.'),
  },
  {
    q: 'You put a new logo on your website, but some users still see the old one. What helps best next time?',
    options: ['Ask the users to buy a new phone', 'Turn off the origin', 'Give the new logo file a new name'],
    right: 2,
    why: words('A new name is a new file for the edge server, so it must get it from the origin. Step 7 shows this with “News 2”.', 'Pudhu peru na, edge server-ku adhu oru pudhu file. So adha origin la irundhu thaan edukanum. Step 7 la “News 2” va vandhudhe, adhe thaan.'),
  },
  {
    q: 'Who waits longest when an edge server uses “pull”?',
    options: ['The first one who asks for a file', 'The last one who asks for a file', 'Everybody waits the same time'],
    right: 0,
    why: words('The file is not there yet, so it must come from the origin first. The next ones get it at once.', 'File innum anga illa, so mudhalla origin la irundhu varanum. Adhuku apram kekuravangaluku udane kidaikum.'),
  },
]
