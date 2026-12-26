// The common kinds of CDNs, each with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
import { C, J, N, S, W, Z } from './sim.js'
import { all } from './content.js'

const words = (en, ta) => ({ en, ta })
const rare = [N, S, C, J, W, Z]

export const typesIntro = {
  title: 'How do people build a CDN?',
  text: words(
    'Every CDN brings copies close to the people, but two things must be decided. How does a new page get to every place? And how do people find the right place? Each answer has a strong side and a weak side, so there is more than one type.',
    'Ella CDN-um copy-a makkal pakkathula kondu varum, aana rendu vishayam mudivu pannanum. Pudhu page ella edathukum eppadi pogum? Makkal sariyaana edatha eppadi kandupidippanga? Ovvoru badhilukum oru nalla pakkam, oru kashtamaana pakkam iruku, so onnuku mela type iruku.'),
}

export const typeGroups = [
  {
    title: 'How does a page get to every place?',
    types: [
      {
        id: 'pull', name: 'The town shop asks', tech: 'Pull CDN',
        good: {
          sim: { shops: all, wants: [N, N, S], show: 'city' },
          shop: words('Each town shop gets a page when the first home asks for it, and then keeps it. Everybody wants the same two pages. So after two trips from each town, nobody has to ride to the city.', 'Mudhal veedu kekumbodhu thaan oor kadai andha page-a kondu varum, apram vechukum. Ellarukum adhe rendu page thaan venum. So ovvoru oor la irundhum rendu trip mudinja, apram yaarum city ku poga vendam.'),
          computer: words('Each edge server gets a file when the first user asks for it, and then keeps it. Everybody wants the same two files. So after two requests from each area, the origin has nothing to do.', 'Mudhal user kekumbodhu thaan edge server andha file-a eduthutu varum, apram vechukum. Ellarukum adhe rendu file thaan venum. So ovvoru area la irundhum rendu request mudinja, origin-ku velaiye illa.'),
        },
        bad: {
          sim: { shops: all, ttl: 5, wants: rare, show: 'city' },
          shop: words('Today the homes want many different pages, and a page may stay only 5 seconds. When somebody asks for it again, it is already gone. So a rider goes to the city for almost every order, and almost everybody waits.', 'Innaiku veedugaluku vidha vidhamaana page venum, oru page 5 second thaan irukalam. Marubadiyum yaaravadhu kekumbodhu adhu munnadiye poiduchu. So kitta thatta ovvoru order-kum rider city ku poranga, kitta thatta ellarum wait pannuranga.'),
          computer: words('Today the users want many different files, and a copy may stay only 5 seconds. When somebody asks for it again, it is already deleted. So almost every request goes to the origin, and almost everybody waits.', 'Innaiku users-ku vidha vidhamaana file venum, oru copy 5 second thaan irukalam. Marubadiyum yaaravadhu kekumbodhu adhu delete aagiduchu. So kitta thatta ovvoru request-um origin-ku pogudhu, kitta thatta ellarum wait pannuranga.'),
        },
        gain: {
          shop: words('Nobody has to plan anything. A town shop holds only the pages that its homes really want.', 'Yaarum edhuvum plan panna vendam. Anga irukura veedu unmaiyaa kekura page mattum thaan oor kadai la irukum.'),
          computer: words('It needs almost no work from you. An edge server holds only the files that its users really want.', 'Unaku kitta thatta velaiye illa. Anga irukura users unmaiyaa kekura file mattum thaan edge server la irukum.'),
        },
        cost: {
          shop: words('The first one who asks always waits. And a town shop can have an old page until its time is over.', 'Mudhalla kekuravanga eppavum wait pannanum. Neram mudiyura varaikum oor kadai la pazhaya page irukalam.'),
          computer: words('The first user always waits. And an edge server can have an old copy until its time is over.', 'Mudhal user eppavum wait pannanum. Neram mudiyura varaikum edge server la pazhaya copy irukalam.'),
        },
        when: {
          shop: words('There are many pages, and nobody knows before which ones people will want. This is the usual way, so start with it.', 'Neraya page iruku, makkal edha kepanga nu munnadiye theriyaadhu. Idhu thaan saadharana vazhi, so idhula irundhu aarambi.'),
          computer: words('There are many files, and nobody knows before which ones users will want. This is the usual way, so start with it.', 'Neraya file iruku, users edha kepanga nu munnadiye theriyaadhu. Idhu thaan saadharana vazhi, so idhula irundhu aarambi.'),
        },
        real: {
          shop: words('A medical shop does not have a rare medicine. It orders it when you ask, and keeps a few more for the next person.', 'Medical shop la oru rare marundhu irukaadhu. Nee ketta apram order panni, aduththavangalukum serthu konjam vechuppanga.'),
          computer: words('The photos of a news website or a shopping app usually come this way.', 'News website illana shopping app oda photos ellam mukkalvaasi ippadi thaan varum.'),
        },
      },
      {
        id: 'push', name: 'The city sends it first', tech: 'Push CDN',
        good: {
          sim: { shops: all, push: [N, S], late: 5, wants: [N, S], changes: { page: N, first: 14, every: 16 }, show: 'city' },
          shop: words('The city sends the News and the Sport page to every town before anybody asks. When there is a new News, the city sends it at once. A few homes still get the old one while the riders are on the road.', 'Yaarum kekuradhuku munnadiye, city News-aiyum Sport page-aiyum ella oorukum anupidum. Pudhu News vandha, city udane adha anuppum. Riders road la irukura neram mattum, sila veetuku pazhasu kidaikum.'),
          computer: words('The origin sends the News and the Sport file to every edge server before any user asks. When there is a new News, the origin sends it at once. A few users still get the old one while it is on the way.', 'Endha user-um kekuradhuku munnadiye, origin News-aiyum Sport file-aiyum ella edge server-kum anupidum. Pudhu News vandha, origin udane adha anuppum. Adhu vazhi la irukura neram mattum, sila users-ku pazhasu varum.'),
        },
        bad: {
          sim: { shops: all, push: [N, S], late: 5, forget: true, wants: [N, S, C], show: 'lost' },
          shop: words('Today people also want the Cinema page. But in the city they forgot to send it. These town shops only have what the city sends, and they do not ask. So everybody who wants the Cinema page goes home with nothing.', 'Innaiku makkaluku Cinema page-um venum. Aana city la irukuravanga adha anuppa marandhutaanga. City anuppuradhu mattum thaan indha oor kadai la irukum, avanga kekavum maatanga. So Cinema page kekura ellarum verum kaiyoda poranga.'),
          computer: words('Today users also want the Cinema file. But somebody forgot to upload it to the edge servers. These servers only have what they were sent, and they do not ask the origin. So every request for the Cinema file fails.', 'Innaiku users-ku Cinema file-um venum. Aana adha edge server-ku upload panna yaaro marandhutaanga. Anuppinadhu mattum thaan indha server la irukum, origin-a kekavum maataadhu. So Cinema file-kaana ella request-um fail aagudhu.'),
        },
        gain: {
          shop: words('The page is there before the crowd comes, so hardly anybody waits for a rider.', 'Koottam varadhuku munnadiye page anga irukum, so rider-kaaga kitta thatta yaarum wait panna vendam.'),
          computer: words('The file is there before the crowd comes, so hardly any user waits for the origin.', 'Koottam varadhuku munnadiye file anga irukum, so origin-kaaga kitta thatta endha user-um wait panna vendam.'),
        },
        cost: {
          shop: words('The city must remember every page and every change. And every town keeps all pages, also those that nobody there wants.', 'City ovvoru page-aiyum ovvoru maatrathaiyum nyabagam vechukanum. Anga yaarum kekkaadha page kooda ella oor layum irukum.'),
          computer: words('You must send every file and every change. And you pay for space on every edge server, also for files that nobody there wants.', 'Ovvoru file-aiyum ovvoru maatrathaiyum nee anuppanum. Anga yaarum kekkaadha file-kum, ella edge server layum edathuku panam katanum.'),
        },
        when: {
          shop: words('There are a few big pages, and you know before that everybody will want them.', 'Konjam periya page thaan iruku, adhu ellarukum venum nu munnadiye theriyum bodhu.'),
          computer: words('There are a few big files, and you know before that everybody will want them.', 'Konjam periya file thaan iruku, adhu ellarukum venum nu munnadiye theriyum bodhu.'),
        },
        real: {
          shop: words('Before Diwali, a sweet company sends boxes to its shops in every town. It does not wait until somebody asks.', 'Diwali-ku munnadiye, oru sweet company ella oor kadaikum box anupidum. Yaaravadhu kekatum nu wait pannaadhu.'),
          computer: words('A new film or a big game update is often put near the users before the day it starts.', 'Pudhu padam illana periya game update-a, release aagura naaluku munnadiye users pakkathula vechiduvaanga.'),
        },
      },
      {
        id: 'mid', name: 'A bigger shop on the way', tech: 'Origin shield',
        good: {
          sim: { shops: all, mid: true, ttl: 7, wants: [N], show: 'city' },
          shop: words('Between the towns and the city there is now one bigger shop. When the time of the News is over, riders from all three towns come to it. But only one of them rides on to the city. The others wait here and get the same page.', 'Oorukum city-kum naduvula ippo oru periya kadai iruku. News oda neram mudinja, moonu oor riders-um anga varuvanga. Aana oruthar mattum thaan city varaikum povanga. Mathavanga ingaye wait panni, adhe page-a vaangipanga.'),
          computer: words('Between the edge servers and the origin there is now one bigger server. When the time of the News is over, all three edge servers ask it. But only one request goes on to the origin. The others wait here and get the same file.', 'Edge server-kum origin-kum naduvula ippo oru periya server iruku. News oda neram mudinja, moonu edge server-um idha thaan kekum. Aana ore oru request mattum origin varaikum pogum. Mathadhu ingaye wait panni, adhe file-a vaangikum.'),
        },
        bad: {
          sim: { shops: all, mid: true, ttl: 4, local: [[N, S], [C, J], [W, Z]], show: 'city' },
          shop: words('Today every town wants other pages than its neighbours, and a page may stay only 4 seconds. So the bigger shop never has the page that a rider needs. All of them stop there, look, and still ride on to the city. It is one more stop, and it helps nobody.', 'Innaiku ovvoru oorukum vera vera page venum, oru page 4 second thaan irukalam. So rider-ku venum-aana page periya kadai la eppavum irukaadhu. Ellarum anga ninnu paathutu, apramum city varaikum poranga. Innoru stop thaan, yaarukum use illa.'),
          computer: words('Today every area wants other files than the areas around it, and a copy may stay only 4 seconds. So the bigger server never has the file that is needed. All requests stop there, look, and still go on to the origin. It is one more stop, and it helps nobody.', 'Innaiku ovvoru area-kum vera vera file venum, oru copy 4 second thaan irukalam. So venum-aana file periya server la eppavum irukaadhu. Ella request-um anga ninnu paathutu, apramum origin varaikum pogudhu. Innoru stop thaan, yaarukum use illa.'),
        },
        gain: {
          shop: words('The city gets far fewer orders, because one rider brings the page for all towns.', 'Ella oorukum serthu oru rider page-a kondu varadhaala, city-ku order romba korayum.'),
          computer: words('The origin gets far fewer requests, because it is asked once for all edge servers.', 'Ella edge server-kum serthu ore thadava kekuradhaala, origin-ku request romba korayum.'),
        },
        cost: {
          shop: words('There is one more stop on the way. When the bigger shop does not have the page, everybody waits a little longer.', 'Vazhi la innoru stop. Periya kadai la page illana, ellarum innum konja neram wait pannanum.'),
          computer: words('There is one more stop on the way. When the shield does not have the file, the answer takes a little longer. Often it costs extra money too.', 'Vazhi la innoru stop. Shield la file illana, badhil vara innum konja neram aagum. Neraya nerathula idhuku thani panamum katanum.'),
        },
        when: {
          shop: words('There are very many towns, and the shop in the city is small.', 'Romba neraya oor iruku, aana city la irukura kadai chinnadhu.'),
          computer: words('Your users are in very many places, and your origin is small or far away.', 'Un users romba neraya edathula irukaanga, aana un origin chinnadhu illana dhoorathula iruku.'),
        },
        real: {
          shop: words('Small shops buy rice from the big market of the district. They do not go to the rice mill themselves.', 'Chinna kadaikaaranga maavatta periya market la arisi vaanguvanga. Avangale rice mill varaikum poga maatanga.'),
          computer: words('A live cricket video goes to very many edge servers. A shield keeps them from asking the origin all at once.', 'Live cricket video romba neraya edge server-ku pogum. Ellam onna origin-a kekaama irukka, shield naduvula nikkum.'),
        },
      },
    ],
  },
  {
    title: 'How do people find the nearest place?',
    types: [
      {
        id: 'book', name: 'The address book', tech: 'DNS routing',
        good: {
          sim: { shops: all, route: 'book', close: { town: 1, first: 15, every: 32, long: 10, plan: true }, show: 'lost' },
          shop: words('Everybody looks up the address of the nearest shop in a book, and remembers it for a while. Shop 2 will close for painting. So early enough, the book names Shop 1 for the homes of Town 2. When Shop 2 closes, nobody comes to its door.', 'Ellarum oru address book la pakkathu kadai oda address-a paathu, konja neram nyabagam vechuppanga. Shop 2 paint adika mooda pogudhu. So munnadiye, Town 2 veedugaluku book la Shop 1 nu maathiduvaanga. Shop 2 moodumbodhu, andha kadhavuku yaarum varala.'),
          computer: words('Every phone asks DNS for the address of the nearest edge server, and remembers it for a while. Edge 2 will stop for an update. So early enough, DNS names Edge 1 for the users of Area 2. When Edge 2 stops, no request comes to it.', 'Ovvoru phone-um pakkathu edge server oda address-a DNS kitta kettu, konja neram nyabagam vechukum. Edge 2 update-kaaga nikka pogudhu. So munnadiye, Area 2 users-ku DNS Edge 1 nu sollidum. Edge 2 nikkumbodhu, adhuku endha request-um varala.'),
        },
        bad: {
          sim: { shops: all, route: 'book', close: { town: 1, first: 4, every: 40, long: 18 }, show: 'lost' },
          shop: words('Shop 2 suddenly closes. The book is corrected at once, but the homes of Town 2 still remember the old address. They ride to a closed door again and again, and go home with nothing. Only later they look into the book again.', 'Shop 2 thidirnu moodiduchu. Book-a udane maathitaanga, aana Town 2 veedugaluku innum pazhaya address thaan nyabagam. Moodina kadhavuku thirumba thirumba poitu, verum kaiyoda varaanga. Apram thaan book-a marubadiyum paakuranga.'),
          computer: words('Edge 2 suddenly stops. DNS is corrected at once, but the phones in Area 2 still remember the old address. They ask a stopped server again and again, and their requests fail. Only later they ask DNS again.', 'Edge 2 thidirnu ninnuduchu. DNS-a udane maathitaanga, aana Area 2 la irukura phone-ku innum pazhaya address thaan nyabagam. Ninnupona server-a thirumba thirumba kekudhu, request ellam fail aagudhu. Apram thaan DNS-a marubadiyum kekudhu.'),
        },
        gain: {
          shop: words('The newspaper decides who goes where. It can send the homes of a town to another shop whenever it wants.', 'Yaaru enga poganum nu newspaper thaan mudivu pannum. Eppo venaalum oru oor veedugala vera kadaiku anuppalam.'),
          computer: words('The CDN decides who goes where. It can send the users of an area to another edge server, for example when one is too busy.', 'Yaaru enga poganum nu CDN thaan mudivu pannum. Oru edge server romba busy na, andha area users-a vera onnuku anuppalam.'),
        },
        cost: {
          shop: words('People remember an address for a while. So a change needs time until everybody knows it.', 'Makkal oru address-a konja neram nyabagam vechuppanga. So oru maatram ellarukum theriya neram aagum.'),
          computer: words('Phones and networks remember an address for a while. So a change needs time until it reaches everybody.', 'Phone-um network-um oru address-a konja neram nyabagam vechukum. So oru maatram ellarukum poi sera neram aagum.'),
        },
        when: {
          shop: words('You want to choose the shop for each town yourself.', 'Ovvoru oorukum endha kadai nu nee-ye mudivu pannanum na.'),
          computer: words('You want to choose the edge server for each area yourself.', 'Ovvoru area-kum endha edge server nu nee-ye mudivu pannanum na.'),
        },
        real: {
          shop: words('You call a bank, and they tell you the address of the branch near your home.', 'Bank-ku phone panna, un veetu pakkathula irukura branch oda address-a solluvanga.'),
          computer: words('One website name can lead a user in Chennai and a user in Delhi to two different servers.', 'Ore website peru, Chennai user-aiyum Delhi user-aiyum vera vera server-ku kootitu pogalam.'),
        },
      },
      {
        id: 'signs', name: 'The signs on the road', tech: 'Anycast',
        good: {
          sim: { shops: all, close: { town: 1, first: 8, every: 24, long: 12 }, show: 'lost' },
          shop: words('Nobody needs an address here. Signs on the road show the way to a near shop. When Shop 2 suddenly closes, the signs change in a moment. Only the riders who are there right now go home with nothing. The next ones go to Shop 1.', 'Inga yaarukum address vendam. Road la irukura board pakkathu kadaiku vazhi kaatum. Shop 2 thidirnu moodina, board ellam oru nodi la maaridum. Appo anga irukura riders mattum verum kaiyoda poranga. Aduththavanga Shop 1 ku poranga.'),
          computer: words('All edge servers have the same address, and the network leads each request to a near one. When Edge 2 suddenly stops, the network changes the way in a moment. Only the requests that are there right now fail. The next ones go to Edge 1.', 'Ella edge server-kum ore address, network ovvoru request-aiyum pakkathula irukuradhuku kootitu pogum. Edge 2 thidirnu ninna, network oru nodi la vazhiya maathidum. Appo anga irukura request mattum fail aagum. Aduththadhu ellam Edge 1 ku pogudhu.'),
        },
        bad: {
          sim: { shops: all, detour: { town: 0, to: 1 }, wants: [N], show: 'city' },
          shop: words('The signs show the way with the fewest crossings, not the fastest way. So two of three homes in Town 1 are led to Shop 2, although their own shop is open and much nearer. They get their paper, but later than their neighbour.', 'Korachala crossing irukura vazhiya thaan board kaatum, vegamaana vazhiya illa. So Town 1 la moonu veetla rendu veetukaaranga Shop 2 ku poranga, avanga oor kadaiye thirandhu, romba pakkathula irundhaalum. Paper kidaikudhu, aana pakkathu veetukaaranga vida late-a.'),
          computer: words('The network takes the way through the fewest networks, not the fastest way. So two of three users in Area 1 are led to Edge 2, although their own edge server is running and much nearer. They get their answer, but later than their neighbour.', 'Korachala network vazhiya pogura paadhaiya thaan idhu edukum, vegamaana paadhaiya illa. So Area 1 la moonu users la rendu per Edge 2 ku poranga, avanga edge server nalla odittu, romba pakkathulaye irundhaalum. Badhil varudhu, aana pakkathula irukuravanga vida late-a.'),
        },
        gain: {
          shop: words('Nobody has to remember an address. When a shop closes, people are led to another one very soon.', 'Yaarum address nyabagam vechuka vendam. Oru kadai moodina, romba seekiram vera kadaiku vazhi kidaikum.'),
          computer: words('No phone holds an old address. When an edge server stops, requests are led to another one very soon. A flood of bad requests is also spread over all of them.', 'Endha phone layum pazhaya address irukaadhu. Oru edge server ninna, request romba seekiram vera onnuku pogum. Ketta request vellama vandhaalum, ella server-kum pirinju poidum.'),
        },
        cost: {
          shop: words('The signs belong to others, so the newspaper cannot choose who goes where. Sometimes the way is not the best one.', 'Board ellam mathavangaloda, so yaaru enga poganum nu newspaper mudivu panna mudiyaadhu. Sila neram vazhi nalladha irukaadhu.'),
          computer: words('The networks between decide the way, so the CDN has less control. Sometimes the way is not the best one.', 'Naduvula irukura network thaan vazhiya mudivu pannum, so CDN-ku control kammi. Sila neram vazhi nalladha irukaadhu.'),
        },
        when: {
          shop: words('It is most important that people are led away quickly from a closed shop.', 'Moodina kadai la irundhu makkal seekiram vera edathuku poganum nu mukkiyam na.'),
          computer: words('It is most important that requests are led away quickly from a stopped server.', 'Ninnupona server la irundhu request seekiram vera edathuku poganum nu mukkiyam na.'),
        },
        real: {
          shop: words('On the highway you follow the sign “Petrol”. You do not know which petrol station it will be.', 'Highway la “Petrol” nu oru board-a paathu pova. Adhu endha petrol bunk nu munnadiye theriyaadhu.'),
          computer: words('The public DNS address 1.1.1.1 is the same everywhere, and a server near you answers.', '1.1.1.1 nu irukura public DNS address ella edathulayum onnu thaan, un pakkathula irukura server badhil tharum.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
