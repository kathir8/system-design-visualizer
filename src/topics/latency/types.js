// The four parts of the time, and the two ways to count, each with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
import { FAR } from './sim.js'

const home = {}
const crowd = { crowd: true, every: 1.5 }
const silk = { kind: 'silk', work: 6 }
const small = { crowd: true, every: 1.2, work: 1.8, kind: 'small' } // even one handkerchief needs a slip and a fold
const big = { pieces: 5, work: 2.6 }
const words = (en, ta) => ({ en, ta })

export const typesIntro = {
  title: 'Where does the time go, and what do you count?',
  text: {
    en: 'The time of one request is made of four parts. On a slow day, usually one part is the biggest, and each part needs its own help. There is also more than one way to count what gets done. So first find out which one you are looking at.',
    ta: 'Oru request oda neram naalu part-a pirikalam. Slow-a irukura naal la, usual-a oru part thaan perusa irukum, ovvoru part-kum thani thani help venum. Evlo mudinjudhu nu ennurathukum onnuku mela vazhi iruku. So mudhalla nee edha paakura nu kandupudi.',
  },
}

export const typeGroups = [
  {
    title: 'Where does the time go?',
    types: [
      {
        id: 'road', name: 'Time on the road', tech: 'Network latency',
        good: {
          sim: { homes: [home, home], people: 2 },
          shop: words('The iron shop is in the next street. The cycle is there and back soon, so nobody waits long for a shirt.', 'Iron kadai pakkathu theruvula iruku. Cycle seekiram poitu vandhududhu, so sattai-kaaga yaarum romba neram wait pannala.'),
          computer: words('The server is in the same city. The request is there and back soon, so nobody waits long for an answer.', 'Server adhe city la iruku. Request seekiram poitu vandhududhu, so badhil-kaaga yaarum romba neram wait pannala.'),
        },
        bad: {
          sim: { homes: [home, home, home], people: 3, travel: FAR },
          shop: words('The iron shop is far away. Three people are ready to iron, and nothing lies in the pile. Still, every shirt is away for long, because it is on the road most of the time.', 'Iron kadai romba dhooram. Iron panna moonu per ready, kuviyal la edhuvum illa. Aanalum ovvoru sattai-um thirumbi vara neram aagudhu, yen na adhu mukkavaasi neram road la thaan iruku.'),
          computer: words('The server is in a far country. Three workers are ready, and nothing waits in line. Still, every answer takes long, because it is on the network most of the time.', 'Server vera oru dhooramana naatula iruku. Moonu worker ready, line la edhuvum illa. Aanalum ovvoru badhil-um vara neram aagudhu, yen na adhu mukkavaasi neram network la thaan iruku.'),
        },
        gain: {
          shop: words('A shorter road helps every shirt, on quiet days and on busy days.', 'Road chinnadhaana ella sattai-kum nalladhu, kootam irundhalum illanaalum.'),
          computer: words('A shorter way helps every request, on quiet days and on busy days.', 'Vazhi chinnadhaana ella request-kum nalladhu, kootam irundhalum illanaalum.'),
        },
        cost: {
          shop: words('You need a shop in many streets, and each one costs rent.', 'Neraya theruvula kadai podanum, ovvonnukum vaadagai aagum.'),
          computer: words('You need servers in many cities, and the data must be the same in all of them.', 'Neraya city la server venum, ellathulaiyum data ore maari irukanum.'),
        },
        when: {
          shop: words('Look here first if the shop is quiet, but the shirts still come back late.', 'Kadai la kootam illa, aana sattai late-a varudhu na, mudhalla inga paaru.'),
          computer: words('Look here first if the server is quiet, but the answers still come late.', 'Server summa iruku, aana badhil late-a varudhu na, mudhalla inga paaru.'),
        },
        real: {
          shop: words('A letter to another country takes days, even if the reply is written in a minute.', 'Vera naatuku letter pota naal kanakkula aagum, badhil oru nimishathula ezhudhinalum.'),
          computer: words('In an online game you throw the ball. If the game server is far away, the others see it late.', 'Online game la nee ball-a podura. Game server dhooram-a irundha, mathavangaluku adhu late-a thaan theriyum.'),
        },
      },
      {
        id: 'count', name: 'Time to count the clothes', tech: 'Transfer time',
        good: {
          sim: { homes: [home, home], hand: 0.6, stations: [{ kind: 'press', size: 6, seconds: 1.2, eager: true }] },
          shop: words('At each door, someone counts the clothes one by one. Each home sends only one shirt, so the counting is over in a moment. This big machine starts at once, also with one shirt.', 'Ovvoru vaasal la-yum oruthar thuniya onnu onna ennuvanga. Ovvoru veetla irundhum ore oru sattai thaan, so ennuradhu seekiram mudinjududhu. Indha periya machine full aagura varaikum kaathirukadhu, oru sattai irundhalum udane start aagum.'),
          computer: words('Data goes into the server piece by piece. Each phone sends only a short message, so the sending is over in a moment. This server starts at once, also with one message.', 'Data server kulla konjam konjama pogum. Ovvoru phone-um chinna message thaan anuppudhu, so anuppuradhu seekiram mudinjududhu. Indha server wait pannama, oru message irundhalum udane start pannum.'),
        },
        bad: {
          sim: { homes: [{ pieces: 6 }, { pieces: 6 }], hand: 0.6, stations: [{ kind: 'press', size: 6, seconds: 1.2, eager: true }] },
          shop: words('Now each home sends a bundle of six. The big machine irons all six at once, so that is quick. But they must be counted one by one, and that takes the longest.', 'Ippo ovvoru veetla irundhum aaru thuni irukura mootai varudhu. Periya machine aaraiyum onna iron pannudhu, so adhu vegam. Aana onnu onna ennanum, adhuku thaan romba neram aagudhu.'),
          computer: words('Now each phone sends a large video. The server saves it in a moment. But the video goes through a slow connection piece by piece, and that takes the longest.', 'Ippo ovvoru phone-um periya video anuppudhu. Server adha seekiram save pannidudhu. Aana slow connection la video konjam konjama thaan pogudhu, adhuku thaan romba neram aagudhu.'),
        },
        gain: {
          shop: words('Send less at a time, or count faster, and every big bundle is ready sooner.', 'Oru thadavaiku kammiya anuppu, illana vegama ennu, periya mootai ellam seekiram ready aagum.'),
          computer: words('Send less data, or use a faster connection, and every large file is there sooner.', 'Data kammiya anuppu, illana vegamana connection use pannu, periya file ellam seekiram poidum.'),
        },
        cost: {
          shop: words('Someone has to sort out at home what is not needed, and that is work too.', 'Theva illadhadha veetlaye yaaravadhu pirichu edukanum, adhuvum oru velai thaan.'),
          computer: words('The phone must make the file smaller first. That takes a little time, and a photo can look less clear.', 'Phone mudhalla file-a chinnadhaakanum. Adhuku konjam neram aagum, photo-um konjam theliva illama irukalam.'),
        },
        when: {
          shop: words('Look here first if small bundles are back soon, and only the big ones take long.', 'Chinna mootai seekiram varudhu, periya mootai mattum late aagudhu na, mudhalla inga paaru.'),
          computer: words('Look here first if short messages are quick, and only photos and videos take long.', 'Chinna message vegama pogudhu, photo-um video-um mattum late aagudhu na, mudhalla inga paaru.'),
        },
        real: {
          shop: words('At a supermarket, a full trolley takes long because every item is scanned.', 'Supermarket la trolley full-a irundha, ovvoru porulaiyum scan pannanum, so neram aagum.'),
          computer: words('You send a wedding video to the family chat, and the small circle turns and turns.', 'Family chat-ku kalyana video anuppura, andha chinna circle suthitte iruku.'),
        },
      },
      {
        id: 'line', name: 'Time in the pile', tech: 'Queueing time',
        good: {
          sim: { homes: [home, home], people: 2 },
          shop: words('Two homes send a shirt now and then, and two people iron. A free person takes each shirt at once, so nothing lies in the pile.', 'Rendu veetla irundhu appo appo oru sattai varudhu, iron panna rendu per irukanga. Vandha udane free-a irukuravanga eduthukuranga, so kuviyal la edhuvum illa.'),
          computer: words('Two phones send a request now and then, and there are two workers. A free worker takes each request at once, so nothing waits in line.', 'Rendu phone appo appo oru request anuppudhu, rendu worker iruku. Vandha udane free-a irukura worker eduthukudhu, so line la edhuvum illa.'),
        },
        bad: {
          sim: { homes: [1, 2, 3, 4].map(() => ({ crowd: true, every: 1.2, cap: 7 })), people: 2, scale: 20 },
          shop: words('The same two people iron, but four homes send one shirt after another. The ironing is as quick as before. Still, each shirt lies in the pile much longer than on the table.', 'Adhe rendu per thaan iron pannuranga, aana naalu veetla irundhu onnu pinnadi onnu sattai varudhu. Iron munna maari vegama thaan nadakudhu. Aanalum ovvoru sattai-um table la irukuradha vida kuviyal la thaan romba neram iruku.'),
          computer: words('There are the same two workers, but four phones send one request after another. The work is as quick as before. Still, each request waits in line much longer than the work takes.', 'Adhe rendu worker thaan, aana naalu phone onnu pinnadi onnu request anuppudhu. Velai munna maari vegama thaan nadakudhu. Aanalum velaiku aagura nerathai vida line la nikkura neram romba jaasthi.'),
        },
        gain: {
          shop: words('Take the pile away, and even the busiest morning feels like a quiet day.', 'Kuviyal illana, romba kootamana kaalai kooda summa irukura naal maari irukum.'),
          computer: words('Take the line away, and even the busiest hour feels like a quiet one.', 'Line illana, romba kootamana neram kooda summa irukura neram maari irukum.'),
        },
        cost: {
          shop: words('You pay more people for the busy hours, and in quiet hours they have little to do.', 'Kootamana nerathuku neraya perku sambalam kudukanum, kootam illadhapo avangaluku velai kammi.'),
          computer: words('You pay for more workers for the busy hours, and in quiet hours they have little to do.', 'Kootamana nerathuku neraya worker-ku kaasu kudukanum, kootam illadhapo adhuku velai kammi.'),
        },
        when: {
          shop: words('Look here first if everything is quick in the afternoon, but slow on Monday morning.', 'Madhiyanam ellam vegama iruku, Monday kaalaila mattum slow na, mudhalla inga paaru.'),
          computer: words('Look here first if everything is quick at night, but slow when many people come.', 'Raathiri ellam vegama iruku, neraya per varapo mattum slow na, mudhalla inga paaru.'),
        },
        real: {
          shop: words('At a temple festival, you stand for hours to see the god for one minute.', 'Koil thiruvizha la oru nimisha dharisanathuku mani kanakkula nikkanum.'),
          computer: words('The exam results come at 10 o’clock. The page is small, but a million people ask for it at once.', 'Pathu manikku exam result varudhu. Page chinnadhu thaan, aana latcha kanakkula per ore nerathula kekkuranga.'),
        },
      },
      {
        id: 'work', name: 'Time under the iron', tech: 'Processing time',
        good: {
          sim: { homes: [home, home, home], people: 3 },
          shop: words('Three homes send cotton shirts. Each one needs only a moment under the iron, so it is soon back at home.', 'Moonu veetla irundhum cotton sattai varudhu. Ovvonnukum iron panna konja neram podhum, so seekiram veetuku vandhududhu.'),
          computer: words('Three phones ask for something small. The server needs only a moment for each request, so the answer comes soon.', 'Moonu phone-um chinna vishayam kekkudhu. Ovvoru request-kum server-ku konja neram podhum, so badhil seekiram varudhu.'),
        },
        bad: {
          sim: { homes: [silk, silk, silk], people: 3 },
          shop: words('Now all three homes send silk sarees. The road is short, and nothing lies in the pile. But silk needs slow and careful ironing, so each saree is away for long.', 'Ippo moonu veetla irundhum pattu pudavai varudhu. Road chinnadhu, kuviyal la edhuvum illa. Aana pattu-ku mella, jaakiradhaiya iron pannanum, so ovvoru pudavai-um thirumbi vara neram aagudhu.'),
          computer: words('Now all three phones ask for a big report. The network is quick, and nothing waits in line. But the server must read a lot of data for it, so each answer takes long.', 'Ippo moonu phone-um periya report kekkudhu. Network vegam, line la edhuvum illa. Aana adhuku server neraya data padikanum, so ovvoru badhil-um vara neram aagudhu.'),
        },
        gain: {
          shop: words('Quicker ironing helps twice. One saree is back sooner, and the shop finishes more.', 'Iron vegama nadandha rendu vidhathula nalladhu. Oru pudavai seekiram varum, kadai la neraya mudiyum.'),
          computer: words('Quicker work helps twice. The latency goes down, and the throughput goes up.', 'Velai vegama nadandha rendu vidhathula nalladhu. Latency kuraiyum, throughput yerum.'),
        },
        cost: {
          shop: words('It needs skill and time to find a better way to iron, and you must not burn the silk.', 'Iron panna nalla vazhi kandupudika thiramai-um neramum venum, pattu-va eriya vidavum koodadhu.'),
          computer: words('Someone must find the slow code and write it better, and test that it is still correct.', 'Slow-a irukura code-a yaaravadhu kandupudichu nalla ezhudhanum, apram adhu sari thaana nu test pannanum.'),
        },
        when: {
          shop: words('Look here first if some clothes always take long, also when the shop is empty.', 'Kadai kaaliya irundhalum sila thuni-ku eppavum neram aagudhu na, mudhalla inga paaru.'),
          computer: words('Look here first if some pages always take long, also when nobody else is there.', 'Vera yaarum illadhapo kooda sila page eppavum late-a varudhu na, mudhalla inga paaru.'),
        },
        real: {
          shop: words('At a tea stall you get a tea in a minute, but a biryani needs an hour.', 'Tea kadai la oru nimishathula tea kidaikum, aana biryani-ku oru mani neram aagum.'),
          computer: words('Your bank app shows the balance at once, but the statement of a whole year takes some time.', 'Bank app la balance udane theriyum, aana oru varusha statement-ku konjam neram aagum.'),
        },
      },
    ],
  },
  {
    title: 'What do you count?',
    types: [
      {
        id: 'bundles', name: 'Count the bundles', tech: 'Requests per second',
        good: {
          sim: { show: 'count', homes: [crowd, crowd, crowd], people: 3 },
          shop: words('Every bundle has only one shirt in it. So it is easy: more bundles mean more work done. Under the picture, the number of bundles and the number of clothes are the same.', 'Ovvoru mootai la-yum ore oru sattai thaan. So easy: mootai jaasthi na velai jaasthi. Keezha paaru, mootai number-um thuni number-um onnu thaan.'),
          computer: words('All requests are small and of the same size. So it is easy: more requests mean more work done. Under the picture, the number of requests and the number for the data are the same.', 'Ella request-um chinnadhu, ore size. So easy: request jaasthi na velai jaasthi. Keezha paaru, request number-um data number-um onnu thaan.'),
        },
        bad: {
          sim: { show: 'count', homes: [big, big], people: 2 },
          shop: words('The shop finishes only a few bundles, and it looks lazy. But there are five clothes in every bundle. This number does not show how much was really ironed.', 'Konjam mootai thaan mudiyudhu, paatha kadai la somberi-a irukura maari iruku. Aana ovvoru mootai la-yum anju thuni iruku. Unmaiya evlo iron pannanga nu indha number kaatadhu.'),
          computer: words('The server finishes only a few requests, and it looks lazy. But every request brings five times as much data. This number does not show how much work was really done.', 'Server konjam request thaan mudikudhu, paatha somberi maari iruku. Aana ovvoru request la-yum anju madangu data iruku. Unmaiya evlo velai nadandhudhu nu indha number kaatadhu.'),
        },
        gain: {
          shop: words('It is simple. It shows how many times the shop says “ready”.', 'Romba simple. Kadai ethana thadava “ready” nu solludhu nu kaatum.'),
          computer: words('It is simple. It shows how many questions the server can answer.', 'Romba simple. Server ethana kelvi-ku badhil solla mudiyum nu kaatum.'),
        },
        cost: {
          shop: words('It counts a handkerchief and a mountain of clothes in the same way.', 'Oru kerchief-aiyum, malai maari thuniyaiyum ore maari thaan ennum.'),
          computer: words('It counts a tiny request and a huge one in the same way.', 'Romba chinna request-aiyum, romba periya request-aiyum ore maari thaan ennum.'),
        },
        when: {
          shop: words('All bundles are nearly the same size.', 'Ella mootai-um kitta thatta ore size na.'),
          computer: words('All requests are nearly the same size, as in most websites, chats and payments.', 'Ella request-um kitta thatta ore size na. Mukkavaasi website, chat, payment ellam ippadi thaan.'),
        },
        real: {
          shop: words('A barber counts how many haircuts were done today.', 'Innaiku ethana per mudi vettinanga nu saloon la ennuvanga.'),
          computer: words('In the first minute of an online sale, the team watches how many orders come in each second.', 'Online sale oda mudhal nimishathula, ovvoru second-um ethana order varudhu nu team paathutte irupanga.'),
        },
      },
      {
        id: 'clothes', name: 'Count the clothes', tech: 'Data per second',
        good: {
          sim: { show: 'count', homes: [big, big, big], people: 3 },
          shop: words('The homes send big bundles. If you count the clothes and not the bundles, you see how much this shop really finishes.', 'Veetla irundhu periya mootai varudhu. Mootai-a ennama thuniya ennina, kadai la unmaiya evlo mudiyudhu nu theriyum.'),
          computer: words('The phones send large files. If you count the data and not the requests, you see how much this server really moves.', 'Phone ellam periya file anuppudhu. Request-a ennama data-va ennina, server unmaiya evlo kondu pogudhu nu theriyum.'),
        },
        bad: {
          sim: { show: 'count', size: 0.1, homes: [small, small, small], people: 3, scale: 30 },
          shop: words('Now each bundle is only one handkerchief, but it still needs its own paper slip and its own fold. Fewer clothes get done than on the good day, and the shop looks lazy. But all three people iron all the time, and the pile is high.', 'Ippo ovvoru mootai-yum ore oru kerchief thaan, aana adhukum thani slip, thani madippu venum. Nalla naal-a vida kammiya thaan mudiyudhu, kadai somberi maari theriyudhu. Aana moonu perum nikkama iron pannuranga, kuviyal-um perusa iruku.'),
          computer: words('Now each request carries very little data, but the server must still open, check and answer every one. Far less data moves than on the good day, and the server looks lazy. But all three workers are busy all the time, and the line is long.', 'Ippo ovvoru request la-yum romba konjam data thaan, aana ovvonnaiyum server open panni, check panni, badhil sollanum. Nalla naal-a vida romba kammi data thaan pogudhu, server somberi maari theriyudhu. Aana moonu worker-um nikkama velai seiyudhu, line-um perusa iruku.'),
        },
        gain: {
          shop: words('It shows how much cloth goes through the shop, also when the bundles are not the same size.', 'Mootai vera vera size la irundhalum, kadai vazhiya evlo thuni pogudhu nu kaatum.'),
          computer: words('It shows how much data goes through, also when the requests are not the same size.', 'Request vera vera size la irundhalum, evlo data pogudhu nu kaatum.'),
        },
        cost: {
          shop: words('It does not see the work for each bundle, such as writing the slip.', 'Slip ezhudhura maari, ovvoru mootai-kum aagura velai idhula theriyadhu.'),
          computer: words('It does not see the work for each request, such as checking who asks.', 'Yaaru kekkuranga nu check pannura maari, ovvoru request-kum aagura velai idhula theriyadhu.'),
        },
        when: {
          shop: words('Big bundles come, and what counts is that all the clothes get done.', 'Periya mootai varudhu, ella thuniyum mudiyanum nu thaan mukkiyam na.'),
          computer: words('Large things move, such as films, photos and backups.', 'Padam, photo, backup maari periya vishayam pogudhu na.'),
        },
        real: {
          shop: words('A rice mill counts the kilos of rice in a day, not the number of farmers.', 'Rice mill la oru naal-ku ethana kilo arisi nu ennuvanga, ethana vivasayi nu illa.'),
          computer: words('Your internet plan says “100 Mbps”. That is how much data can come in each second.', 'Un internet plan la “100 Mbps” nu irukum. Oru second la evlo data vara mudiyum nu adhu solludhu.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
