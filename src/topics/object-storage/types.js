// Every type of storage for files, taught with a good day and a bad day.
// `name` and `tech` are always English. Code for each type lives in notes.js, not here. Every explanation has a `shop` and a
// `computer` version, each in `en` and `ta`, and the page shows the one that matches the picture.
const words = (en, ta) => ({ en, ta })

export const typesIntro = {
  title: 'Not everything belongs on the same shelf',
  text: words(
    'Some things change a little all day, some are shared, and some are only kept and looked at. No single place is good for all of them. So first ask: how do you want to use it? Then ask: how often do you need it? Pick a type, and see its good day and its bad day.',
    'Sila vishayam naal muzhukka konjam konjama maarum, sila vishayatha neraya per serndhu use pannuvanga, sila vishayatha vechu paaka mattum thaan. Ellathukum ore edam set aagadhu. So mudhalla kelu: adha epdi use panna pora? Apram kelu: evlo adikadi adhu venum? Oru type-a select panni, adhoda nalla naal, ketta naal rendaiyum paaru.'),
}

export const typeGroups = [
  {
    title: 'How do you want to use it?',
    types: [
      {
        id: 'block', name: 'Small boxes in your own room', tech: 'Block storage',
        good: {
          sim: { place: 'block', rooms: 2, loop: 30, script: Array.from({ length: 17 }, (_, i) => [0.2 + i * 1.6, 0, 'copy', (i * 7 + 3) % 16]) },
          shop: words(
            'In Room 1 stands a cupboard with small boxes, and each box has a number. The register is in there as loose pages, one page in each box. When one line changes, the helper opens only that one box. It is right here in the room, so each change takes only a moment.',
            'Room 1 la chinna chinna box irukura oru cupboard, ovvoru box-kum oru number. Register oda pages ellam thani thaniya adhula iruku, oru box-ku oru page. Oru line maarina, helper andha oru box-a mattum thaan thorakuranga. Adhu indha room laye iruku, so ovvoru maatramum oru nodila mudiyudhu.'),
          computer: words(
            'A database runs on Server 1. Its disk is cut into small blocks of the same size, and each block has a number. When one row changes, only the block with that row is written again, not the whole table. The disk belongs to this server, so each change takes only a moment.',
            'Server 1 la oru database odudhu. Adhoda disk ore size la chinna chinna block-a pirinju iruku, ovvoru block-kum oru number. Oru row maarina, andha row irukura block-a mattum thaan thirumba ezhudhum, muzhu table-aiyum illa. Disk indha server-ku sondham, so ovvoru maatramum oru nodila mudiyudhu.'),
        },
        bad: {
          sim: { place: 'block', rooms: 2, loop: 40, patience: 12, apart: 3.5, script: Array.from({ length: 60 }, (_, i) => [0.2 + i * 0.65, i % 2, 'copy', (i * 7 + 3) % 16]) },
          shop: words(
            'Now people also come to Room 2 and ask about the register. But the cupboard opens only into Room 1. So for every question, the helper of Room 2 must ask the helper of Room 1. That works, but now Room 1 does the work for both rooms. Too many people come, the lines grow, and some give up and leave.',
            'Ippo Room 2 kum per vandhu register pathi kekuranga. Aana cupboard-a Room 1 la irundhu mattum thaan thorakka mudiyum. So ovvoru kelvikum Room 2 helper, Room 1 helper kitta kekanum. Badhil kidaikudhu, aana ippo rendu room velaiyum Room 1 thaan seiyudhu. Romba neraya per varanga, line perusa aagudhu, sila per kaduppu aagi kelambidranga.'),
          computer: words(
            'Now requests also come to Server 2, and they need the same data. But this disk is connected to Server 1 only. So for every request, Server 2 must ask the database on Server 1. That works, but now Server 1 does the work for both. Too many requests come, they pile up, and some fail.',
            'Ippo Server 2 kum request varudhu, adhukum adhe data venum. Aana indha disk Server 1 oda mattum thaan connect aagi iruku. So ovvoru request-kum Server 2, Server 1 la irukura database kitta kekanum. Badhil kidaikudhu, aana ippo rendu server velaiyum Server 1 thaan seiyudhu. Romba neraya request varudhu, serndhutte pogudhu, sila fail aagudhu.'),
        },
        gain: {
          shop: words('It is very quick, and you can change one small part and leave the rest alone.', 'Romba vegam. Oru chinna part-a mattum maathalam, matha edhaiyum thoda vendam.'),
          computer: words('It is very quick, and a program can change one small part and leave the rest alone.', 'Romba vegam. Oru program chinna part-a mattum maathalam, matha edhaiyum thoda vendam.'),
        },
        cost: {
          shop: words('It is for one room. You also pay for the whole cupboard, even when half of it is empty.', 'Idhu oru room-ku mattum. Paadhi kaaliya irundhaalum, muzhu cupboard-kum kaasu kudukanum.'),
          computer: words('It is normally for one server. You also choose the size before, and pay for all of it, even when half of it is empty.', 'Saadharanama idhu oru server-ku mattum. Size-a munnadiye solli, paadhi kaaliya irundhaalum muzhusukum kaasu kattanum.'),
        },
        when: {
          shop: words('One helper changes many small things all day.', 'Oru helper naal muzhukka neraya chinna vishayatha maathuranga na.'),
          computer: words('One server changes many small parts all day, as a database does.', 'Oru server naal muzhukka neraya chinna part-a maathudhu na, database maari.'),
        },
        real: {
          shop: words('The spice box in a kitchen. Many small cups, right beside the cook, and only for this one stove.', 'Samayal arai la irukura anjarai petti. Chinna chinna kinnam, samaikuravanga pakkathulaye, andha oru aduppu-ku mattum.'),
          computer: words('The disk in your laptop, and the disk under the database of a bank or a ticket booking website.', 'Un laptop la irukura disk. Apram oru bank, illana ticket booking website oda database use pannura disk.'),
        },
      },
      {
        id: 'file', name: 'Drawers and folders for all', tech: 'File storage',
        good: {
          sim: { place: 'cabinet', rooms: 2, cap: 12, loop: 42, show: [0], most: 8 },
          shop: words(
            'Both helpers make one list for the school show. It lies in the cabinet, in the folder “Show”. The helper of Room 1 opens it, adds one line, and puts it back. A little later the helper of Room 2 opens the same list and sees the new line. Then it is the other way round.',
            'School show-ku rendu helper-um serndhu oru list ezhudhuranga. Adhu cabinet la “Show” nu oru folder la iruku. Room 1 helper adha thorandhu, oru line serthu, thirumba vekkuranga. Konja nerathula Room 2 helper adhe list-a thorakuranga, pudhu line anga iruku. Apram ivanga ezhudha, avanga paakuranga.'),
          computer: words(
            'Two servers work on one file. It is on the shared drive, in the folder “show”. Server 1 opens it, adds one line, and saves it. A little later Server 2 opens the same file and sees the new line. Then it is the other way round. The programs use it like a file on their own disk.',
            'Rendu server ore file la vela seiyudhu. Adhu shared drive la “show” nu oru folder la iruku. Server 1 adha thorandhu, oru line serthu, save pannudhu. Konja nerathula Server 2 adhe file-a thorakudhu, pudhu line anga iruku. Apram adhu ezhudha, idhu padikudhu. Than sondha disk la irukura file maari thaan program adha use pannudhu.'),
        },
        bad: {
          sim: { place: 'cabinet', rooms: 2, cap: 12, deep: true, loop: 40, patience: 12.5, apart: 3.5, start: [0, 1, 2, 3, 4, 5].map((pic) => ({ pic })), script: Array.from({ length: 40 }, (_, i) => [0.2 + i, i % 2, 'copy', (i * 5 + 2) % 6]) },
          shop: words(
            'Today the whole town wants copies. Each painting lies deep inside: a drawer, a folder, and a smaller folder. The helpers must open all three each time, and there is only this one cabinet. The line grows, and some people give up and leave.',
            'Inniku oorukey copy venum. Ovvoru padamum romba ulla iruku: oru drawer, oru folder, adhukulla innoru chinna folder. Helpers ovvoru thadavaiyum moonaiyum thorakanum, irukuradhum indha oru cabinet thaan. Line perusa aagudhu, sila per kaduppu aagi kelambidranga.'),
          computer: words(
            'Today many people open small photos. Each one lies deep: a folder, a folder in it, and one more. A server must ask over the network for each of these steps, and there is only this one shared drive. The requests pile up, and some fail.',
            'Inniku neraya per chinna chinna photo open pannuranga. Ovvonnum romba ulla iruku: oru folder, adhukulla innonnu, adhukulla innonnu. Ovvoru step-kum server network vazhiya kekanum, irukuradhum indha oru shared drive thaan. Request ellam serndhutte pogudhu, sila fail aagudhu.'),
        },
        gain: {
          shop: words('All helpers see the same things, and they can change them right there.', 'Ella helper-um ore vishayatha paakalam, adha angaye maathavum mudiyum.'),
          computer: words('Many servers share the same files. Old programs work with it without any change, because it looks like a normal folder.', 'Neraya server ore file-a share pannalam. Paaka saadharana folder maari irukuradhala, pazhaya program kooda edhuvum maathama vela seiyum.'),
        },
        cost: {
          shop: words('A place in the cabinet costs more than a place in the storehouse. And it is only as big as you bought it.', 'Godown-a vida cabinet la oru edathuku adhiga selavu. Nee vaangina alavu thaan adhu irukum.'),
          computer: words('Keeping one photo here usually costs more than in object storage. Your own file server is only as big as its disk. Some shared drives in the cloud grow by themselves.', 'Oru photo-va inga vekka, object storage-a vida saadharanama adhiga selavu. Un sondha file server, adhoda disk alavu thaan. Cloud la irukura sila shared drive thaanave valarum.'),
        },
        when: {
          shop: words('Several helpers work on the same papers and want folders.', 'Neraya helper ore paper la vela seiyuranga, folder-um venum na.'),
          computer: words('Several servers or people work on the same files, and the program wants real folders.', 'Neraya server, illana neraya per ore file la vela seiyuranga, program-ku unmaiyana folder venum na.'),
        },
        real: {
          shop: words('The big cupboard in a school office. Every teacher opens it and finds the folder of a class.', 'School office la irukura periya cupboard. Endha teacher-um adha thorandhu, oru class oda folder-a edukalam.'),
          computer: words('The shared folder of an office. Everybody opens the same lists and letters there.', 'Oru office oda shared folder. Ellarum adhe list, adhe letter-a anga open pannuvanga.'),
        },
      },
      {
        id: 'object', name: 'Say the name, get it back', tech: 'Object storage',
        good: {
          sim: { place: 'store', scene: 'hall', shelf: 6, first: 19, loop: 36, start: [{ id: 17 }, { id: 18 }], script: Array.from({ length: 44 }, (_, i) => (i % 2 ? [0.2 + i * 0.78, 2, 'copy', undefined, { id: 17 + (i * 3) % (2 + Math.floor(i / 3)) }] : [0.2 + i * 0.78, 2, 'save'])) },
          shop: words(
            'Children from the whole town bring paintings, more and more. Each one goes in at a free window, with a name on it. When the shelves are full, the workers add one more. Somebody says a name, and gets a copy after one short look. Nobody is sent away.',
            'Oor muzhukka irukura pasanga padam kondu varanga, innum innum neraya. Ovvonnum kaaliya irukura window la ulla pogudhu, adhu mela oru peru. Shelf full aana, anga vela seiyuravanga innonna serkuranga. Oruthar oru pera solluranga, oru thadava paathadhum copy kidaikudhu. Yaaraiyum thiruppi anuppala.'),
          computer: words(
            'Children from the whole country save photos, more and more. Each one is stored under its key. When more place is needed, the storage grows by itself. A request says a key and gets the photo, with no walk through folders. No request fails.',
            'Naadu muzhukka irukura pasanga photo save pannuranga, innum innum neraya. Ovvonnum adhoda key la save aagudhu. Innum edam venum na, storage thaanave valarudhu. Oru request oru key-a solludhu, photo kidaikudhu, folder vazhiya poga vendam. Endha request-um fail aagala.'),
        },
        bad: {
          sim: { place: 'store', scene: 'hall', long: true, loop: 34, dots: [0.3, 2.8, 5.1, 7.2, 9.1, 10.8, 12.3, 13.7, 15, 16.2, 17.4, 18.6, 19.8, 21, 22.2, 23.4, 24.6, 25.8, 27, 28.2, 29.4, 30.6] },
          shop: words(
            'Children paint one very long picture together, and every moment somebody has one more dot for it. But in the storehouse nobody paints. So for each dot, somebody takes a copy of the whole long picture, puts the dot on it, and hands in the whole picture again. The next dots are already waiting, and there are more and more of them.',
            'Pasanga ellam serndhu romba neelamana oru padam varaiyuranga, ovvoru nodiyum yaaravadhu innoru pulli vekkanum nu irukanga. Aana godown la yaarum padam varaiya maatanga. So ovvoru pullikum oruthar andha muzhu padathuku oru copy vaangi, pulli vechu, muzhu padathaiyum marubadiyum kudukanum. Adutha pulli ellam wait pannudhu, adhu innum innum adhigam aagudhu.'),
          computer: words(
            'An app writes a diary of everything that happens, one short line every moment. But a normal object cannot get one more line. So for each line, the app sends the whole long file again. The next lines are already waiting, and there are more and more of them.',
            'Oru app nadakuradha ellam oru diary la ezhudhudhu, ovvoru nodiyum oru chinna line. Aana oru saadharana object la innoru line serka mudiyadhu. So ovvoru line-kum app andha muzhu file-aiyum marubadiyum anuppudhu. Adutha line ellam wait pannudhu, adhu innum innum adhigam aagudhu.'),
        },
        gain: {
          shop: words('There is always place. One name is enough, and families can go there themselves with a slip.', 'Eppavum edam irukum. Oru peru podhum, family slip-oda neraa angaye pogalam.'),
          computer: words('There is always place, and keeping a file is cheap. Any phone with a right link can get the file itself.', 'Eppavum edam irukum, oru file-a vekka selavu kammi. Sariyana link irundha, endha phone-um neraa file-a vaangikalam.'),
        },
        cost: {
          shop: words('You cannot change a part of a painting there. Without the name, nobody finds it.', 'Anga oru padathoda oru part-a mattum maatha mudiyadhu. Peru theriyala na, yaaraalum adha kandupidika mudiyadhu.'),
          computer: words('You send the whole file for every small change. And each trip over the network takes longer than a look at your own disk.', 'Ovvoru chinna maatrathukum muzhu file-a anuppanum. Un sondha disk la paakuradha vida, network vazhiya porathuku adhiga neram aagum.'),
        },
        when: {
          shop: words('You have very many paintings, they stay as they are, and people only want to see them.', 'Romba neraya padam iruku, adhu maaradhu, ellarum paaka mattum thaan kekuranga na.'),
          computer: words('You have very many files, they rarely change, and people read them as a whole.', 'Romba neraya file iruku, adhu adhigama maaradhu, ellarum muzhusa thaan padikuranga na.'),
        },
        real: {
          shop: words('The parcel room at a big railway station. You say the number on your paper, and the box comes. Where it stood is not your problem.', 'Periya railway station oda parcel room. Un paper la irukura number-a sonna, box varum. Adhu enga irundhuchu nu nee kavala pada vendam.'),
          computer: words('Photos in a shopping app, hall tickets as PDFs, videos of classes, and backups.', 'Shopping app la irukura photo, hall ticket PDF, class video, backup ellam.'),
        },
      },
    ],
  },
  {
    title: 'How often do you need it?',
    types: [
      {
        id: 'hot', name: 'On the front shelf', tech: 'Hot storage (standard)',
        good: {
          sim: { place: 'store', scene: 'hall', month: 3.5, loop: 34, scale: 420, start: [18, 19, 20, 21, 22, 23].map((id) => ({ id, level: 0 })), script: Array.from({ length: 40 }, (_, i) => [0.2 + i * 0.82, 2, 'copy', (i * 5 + 2) % 6]) },
          shop: words(
            'These are the paintings of this week, and everybody wants a copy. They stand on the front shelf. The rent for this shelf is high, but taking from it costs nearly nothing. Leela pays only the paper for each copy, and she pays that on every shelf. So this is the right place for paintings that many people want.',
            'Idhellam indha vaarathu padam, ellarukum copy venum. Adhu front shelf la iruku. Indha shelf-ku vaadagai adhigam, aana inga irundhu edukka kitta thatta kaasu illa. Ovvoru copy-kum paper-ku mattum Leela kaasu kudukuranga, adhu endha shelf-kum undu. So neraya per kekura padathuku idhu thaan sariyana edam.'),
          computer: words(
            'These are the photos of this week, and everybody opens them. They are in hot storage. Keeping them there costs more, but each read costs very little. The team also pays for the data that goes out to the phones, and that is so for every kind of storage. So this is the right place for photos that many people open.',
            'Idhellam indha vaarathu photo, ellarum open pannuranga. Adhu hot storage la iruku. Anga vekka selavu adhigam, aana ovvoru thadava padika romba kammi selavu. Phone-ku veliya pora data-kum team kaasu kattudhu, adhu ella vagai storage-kum undu. So neraya per open pannura photo-ku idhu thaan sariyana edam.'),
        },
        bad: {
          sim: { place: 'store', scene: 'hall', month: 2.5, loop: 30, scale: 260, dusty: true, start: [18, 19, 20, 21, 22, 23].map((id) => ({ id, level: 0, age: 60 })) },
          shop: words(
            'These paintings are five years old. They still stand on the front shelf, and nobody asks for them. Month after month, Leela pays the high rent for every one of them, and nobody even looks.',
            'Indha padam ellam anju varusham pazhasu. Innum front shelf laye iruku, yaarum kekala. Maasa maasam Leela ovvonnukum adhiga vaadagai kudukuranga, paaka oru aal kooda illa.'),
          computer: words(
            'These photos are five years old. They are still in hot storage, and no request comes for them. Month after month, the team pays the high price for every one of them, and nobody even looks.',
            'Indha photo ellam anju varusham pazhasu. Innum hot storage laye iruku, oru request kooda varala. Maasa maasam team ovvonnukum adhiga kaasu kattudhu, paaka oru aal kooda illa.'),
        },
        gain: {
          shop: words('You get a copy at once, and many copies cost less here than on any other shelf.', 'Copy udane kidaikum. Neraya copy edutha, matha shelf-a vida inga selavu kammi.'),
          computer: words('The file comes at once, and a file that many people read costs less here than in the other kinds.', 'File udane varum. Neraya per padikura file-ku, matha vagaiya vida inga selavu kammi.'),
        },
        cost: {
          shop: words('This shelf has the highest rent. And the paper for each copy costs something here too.', 'Irukuradhulaye indha shelf-ku thaan vaadagai adhigam. Ovvoru copy-kum paper selavu ingayum undu.'),
          computer: words('Of these kinds, keeping a file here costs the most. And you still pay for the data that goes out.', 'Indha vagaigal la, oru file-a vekka inga thaan selavu adhigam. Veliya pora data-kum kaasu kattanum.'),
        },
        when: {
          shop: words('People ask for it often, or you do not know yet how often they will.', 'Adikadi kekuranga na, illana evlo adikadi kepanga nu innum theriyala na.'),
          computer: words('It is read often, or you do not know yet how often. It is also what most tools choose first.', 'Adikadi padikuranga na, illana evlo adikadi nu innum theriyala na. Mukkavaasi tool mudhalla idha thaan eduthukum.'),
        },
        real: {
          shop: words('The milk and the bread in front, near the door of a grocery shop.', 'Maligai kadai la vaasal pakkathulaye irukura paal, bread.'),
          computer: words('The product pictures in an online sale, and the video that came out today.', 'Online sale la irukura product picture. Inniku vandha pudhu video.'),
        },
      },
      {
        id: 'cool', name: 'Low rent, a fee for each copy', tech: 'Cool storage (infrequent access)',
        good: {
          sim: { place: 'store', scene: 'hall', month: 3.5, loop: 34, scale: 200, start: [18, 19, 20, 21, 22, 23].map((id) => ({ id, level: 1, age: 12 })), script: [[2, 2, 'copy', 2], [8.6, 2, 'copy', 4], [15, 2, 'copy', 0], [22, 2, 'copy', 5], [28, 2, 'copy', 1]] },
          shop: words(
            'These are the paintings of last year. The rent for this shelf is low. Only now and then somebody wants a copy. It comes at once, and Leela pays a small fee for it. Together this is much less than the rent of the front shelf.',
            'Idhellam pona varusha padam. Indha shelf-ku vaadagai kammi. Eppavaavadhu oruthar oru copy kekuranga. Adhu udane kidaikudhu, adhuku Leela konjam kaasu kudukuranga. Rendum serthaalum, front shelf vaadagaiya vida romba kammi thaan.'),
          computer: words(
            'These are the photos of last year. Keeping them here costs less. Only now and then somebody opens one. It comes at once, and the team pays a small fee for it. Together this is much less than hot storage.',
            'Idhellam pona varusha photo. Inga vekka selavu kammi. Eppavaavadhu oruthar onna open pannuranga. Adhu udane varudhu, adhuku team konjam kaasu kattudhu. Rendum serthaalum, hot storage-a vida romba kammi thaan.'),
        },
        bad: {
          sim: { place: 'store', scene: 'hall', month: 3.5, loop: 34, scale: 150, prize: 23, start: [{ id: 22, level: 1, age: 12 }, { id: 23, level: 1, age: 12 }], script: Array.from({ length: 30 }, (_, i) => [4.6 + i * 0.95, 2, 'copy', 5, { id: 23 }]) },
          shop: words(
            'Mala wins a big prize, and suddenly the whole town wants her old painting. Everybody gets a copy at once. But Leela pays the fee for every single copy. Soon she has paid more than the front shelf would cost.',
            'Mala oru periya parisu jeyichutanga, thideer nu oorukey avanga pazhaya padam venum. Ellarukum copy udane kidaikudhu. Aana ovvoru copy-kum Leela kaasu kudukanum. Seekirame front shelf-ku aagura selava vida adhigama kuduthutanga.'),
          computer: words(
            'Mala wins a big prize, and suddenly everybody opens her old photo. Every request gets it at once. But the team pays the fee each time. Soon it has paid more than hot storage would cost.',
            'Mala oru periya parisu jeyichutanga, thideer nu ellarum avanga pazhaya photo-va open pannuranga. Ella request-kum udane kidaikudhu. Aana ovvoru thadavaiyum team kaasu kattanum. Seekirame hot storage-ku aagura selava vida adhigama kattiduchu.'),
        },
        gain: {
          shop: words('The rent is lower, and a copy still comes at once.', 'Vaadagai kammi, aanalum copy udane kidaikum.'),
          computer: words('Keeping files costs less, and they still come at once.', 'File vekka selavu kammi, aanalum udane varum.'),
        },
        cost: {
          shop: words('Each copy has a fee. And you pay the rent for at least one month, even if you take the painting out earlier.', 'Ovvoru copy-kum kaasu. Munnadiye padatha veliya eduthaalum, kammiyadhu oru maasa vaadagai kudukanum.'),
          computer: words('Each read has a fee. And you usually pay for at least 30 days, even if you delete the file earlier.', 'Ovvoru thadava padikavum kaasu. File-a munnadiye delete pannaalum, saadharanama kammiyadhu 30 naal-ku kaasu kattanum.'),
        },
        when: {
          shop: words('You want it about once a month, but then you want it at once.', 'Maasathuku oru thadava thaan venum, aana ketta udane venum na.'),
          computer: words('It is read about once a month, but then it must come at once.', 'Maasathuku oru thadava thaan padikuranga, aana appo udane varanum na.'),
        },
        real: {
          shop: words('The festival lamps on the top shelf at home. You need them only some days in a year, but you can take them down any time.', 'Veetla mel shelf la irukura Karthigai vilakku. Varushathuku sila naal thaan venum, aana eppa venaalum eduthukalam.'),
          computer: words('Backups of last month, and last year’s photos in a photo app.', 'Pona maasa backup. Oru photo app la irukura pona varusha photo.'),
        },
      },
      {
        id: 'cold', name: 'Deep in the cellar', tech: 'Archive storage',
        good: {
          sim: { place: 'store', scene: 'hall', month: 3, each: 12, years: true, loop: 32, scale: 2200, start: [18, 19, 20, 21, 22, 23].map((id) => ({ id, level: 2, age: 40 })) },
          shop: words(
            'Leela has promised to keep every painting for ten years. The old ones are in closed boxes, deep in the cellar. Nobody comes for them, and nothing moves there. The rent is nearly nothing.',
            'Ella padathaiyum pathu varusham vechirupen nu Leela sollirukanga. Pazhasu ellam moodina box la, keezha cellar la iruku. Yaarum adha kekka varala, anga edhuvum asaiyala. Vaadagai kitta thatta onnume illa.'),
          computer: words(
            'The school must keep every photo for ten years. The old ones are in archive storage. No request comes for them, and nothing moves there. Keeping them costs nearly nothing.',
            'Ella photo-vaiyum school pathu varusham vechirukanum. Pazhasu ellam archive storage la iruku. Adhuku oru request kooda varala, anga edhuvum asaiyala. Vekka selavu kitta thatta onnume illa.'),
        },
        bad: {
          sim: { place: 'store', scene: 'hall', cellar: true, loop: 34, start: [18, 19, 20, 21, 22, 23].map((id) => ({ id, level: 2, age: 40 })), windows: [3, 2, 1], script: Array.from({ length: 15 }, (_, i) => [0.2 + i * 2.2, 2, 'copy', (i * 5 + 1) % 6]) },
          shop: words(
            'Today is a competition, and children need their old paintings now. The worker must first go down, find the box and bring it up. “Come tomorrow,” the worker says. Tomorrow is too late, so the children go home with nothing.',
            'Inniku oru competition, pasangaluku avanga pazhaya padam ippave venum. Anga vela seiyuravanga mudhalla keezha poi, box-a thedi, mela kondu varanum. “Naalaiku vaanga” nu solluranga. Naalaiku romba late, so pasanga verum kaiyoda poranga.'),
          computer: words(
            'Today is a competition, and children need their old photos now. The storage must first bring a file back from the archive, and that can take hours. The phone cannot wait so long. Every one of these requests fails.',
            'Inniku oru competition, pasangaluku avanga pazhaya photo ippave venum. Storage mudhalla andha file-a archive la irundhu veliya kondu varanum, adhuku sila mani neram kooda aagalam. Phone avlo neram wait panna mudiyadhu. Indha request ellame fail aagudhu.'),
        },
        gain: {
          shop: words('It has the lowest rent of all.', 'Irukuradhulaye vaadagai romba kammi inga thaan.'),
          computer: words('It is the cheapest way to keep a file for years.', 'Oru file-a varusha kanakula vekka, romba kammi selavu idhu thaan.'),
        },
        cost: {
          shop: words('You wait until the next day, and you pay to have it brought up.', 'Adutha naal varaikum wait pannanum, mela kondu varavum kaasu kudukanum.'),
          computer: words('You usually wait for hours, pay to read it, and pay for some months even if you delete it earlier. A few archives answer at once, for a higher price.', 'Saadharanama sila mani neram wait pannanum, padikavum kaasu. Munnadiye delete pannaalum, sila maasathuku kaasu kattanum. Sila archive mattum udane badhil tharum, adhuku selavu adhigam.'),
        },
        when: {
          shop: words('You must keep it, and you hope that you never need it.', 'Kandippa vechirukanum, aana thevaiye padaadhu nu nenaikura na.'),
          computer: words('A rule says that you must keep it, and nearly nobody ever reads it.', 'Vechirukanum nu oru rule iruku, aana kitta thatta yaarum padikavey maatanga na.'),
        },
        real: {
          shop: words('Old exam papers in the locked back room of a school.', 'School oda pootina pin room la irukura pazhaya exam paper.'),
          computer: words('Old bills of a company, and old pictures from hospital machines.', 'Oru company oda pazhaya bill. Hospital machine edutha pazhaya scan picture.'),
        },
      },
      {
        id: 'rule', name: 'Old things move down by themselves', tech: 'Lifecycle rules',
        good: {
          sim: { place: 'store', scene: 'hall', rule: true, month: 2, loop: 40, scale: 120, first: 40, start: Array.from({ length: 16 }, (_, i) => ({ id: 39 - i, level: i < 1 ? 0 : i < 12 ? 1 : 2, age: i })) },
          shop: words(
            'Leela gives the storehouse one rule: after one month to the shelf with low rent, after one year to the cellar. New paintings start on the front shelf. As they get older, the workers bring them down, one shelf after the other. Leela does nothing, and the rent stays low.',
            'Leela godown-ku oru rule sollirukanga: oru maasathuku apram vaadagai kammi shelf-ku, oru varushathuku apram cellar-ku. Pudhu padam ellam front shelf la aarambikum. Adhu pazhasu aaga aaga, anga vela seiyuravanga onnu onna keezha kondu poranga. Leela edhuvum seiyala, vaadagaiyum kammiyave iruku.'),
          computer: words(
            'The team gives the storage one rule: after 30 days to cool storage, after one year to the archive. New photos start in hot storage. As they get older, the storage moves them by itself. The team does nothing, and the bill stays low.',
            'Team storage-ku oru rule set pannirukanga: 30 naal-ku apram cool storage-ku, oru varushathuku apram archive-ku. Pudhu photo ellam hot storage la aarambikum. Adhu pazhasu aaga aaga, storage thaanave adha maathudhu. Team edhuvum seiyala, bill-um kammiyave iruku.'),
        },
        bad: {
          sim: { place: 'store', scene: 'hall', rule: true, still: true, first: 40, loop: 36, start: [...[0, 0].map((age, i) => ({ id: 39 - i, level: 0, age })), ...[2, 4, 6, 8, 10].map((age, i) => ({ id: 37 - i, level: 1, age })), ...Array.from({ length: 12 }, (_, i) => ({ id: 32 - i, level: 2, age: 24 + i }))], script: Array.from({ length: 28 }, (_, i) => [0.2 + i * 1.2, 2, 'copy', 0, i % 3 === 2 ? { id: 38 + (i % 2) } : { id: 32 - (i * 5) % 12, look: i % 2 ? 'grandma' : 'grandpa' }]) },
          shop: words(
            'It is Grandparents’ Day, and many families want paintings that are two years old. But this rule looks only at the age. It has brought them all down to the cellar, and nobody can get one today. Those families go home with nothing. Only people who want a new painting get a copy.',
            'Inniku thatha paatti dhinam. Neraya family-ku rendu varusham pazhaya padam venum. Aana indha rule vayasa mattum thaan paakum. Adhu ellathaiyum cellar-ku kondu poiduchu, inniku adha yaaralaiyum edukka mudiyadhu. Andha family ellam verum kaiyoda poranga. Pudhu padam kekuravangaluku mattum copy kidaikudhu.'),
          computer: words(
            'It is Grandparents’ Day, and many families open photos that are two years old. But this rule looks only at the age. It has moved them all to the archive, and nobody can get one today. Those requests fail. Only requests for new photos get an answer.',
            'Inniku thatha paatti dhinam. Neraya family rendu varusham pazhaya photo-va open pannuranga. Aana indha rule vayasa mattum thaan paakum. Adhu ellathaiyum archive-ku maathiduchu, inniku adha yaaralaiyum edukka mudiyadhu. Andha request ellam fail aagudhu. Pudhu photo-ku vara request-ku mattum badhil kidaikudhu.'),
        },
        gain: {
          shop: words('You say the rule once. After that, old paintings cost less and less, and nobody has to think of them.', 'Rule-a oru thadava sonna podhum. Apram pazhaya padathuku selavu koranjutte varum, yaarum adha pathi yosika vendam.'),
          computer: words('You set the rule once. After that, old files cost less and less. A rule can also delete files that nobody needs any more.', 'Rule-a oru thadava set panna podhum. Apram pazhaya file-ku selavu koranjutte varum. Yaarukum thevai illadha file-a delete pannavum rule podalam.'),
        },
        cost: {
          shop: words('A rule that looks only at the age does not know what people love.', 'Vayasa mattum paakura rule-ku, makkaluku edhu pidikum nu theriyadhu.'),
          computer: words('A rule that looks only at the age does not know what people still open. Some tools can look at the last use instead, often for a small extra fee.', 'Vayasa mattum paakura rule-ku, edha innum open pannuranga nu theriyadhu. Sila tool kadaisiya eppo use pannanga nu paakum, adhuku konjam extra selavu aagalam.'),
        },
        when: {
          shop: words('Things are wanted when they are new, and then less and less.', 'Pudhusa irukum bodhu kepanga, apram koranjutte varum na.'),
          computer: words('Files are read when they are new, and then less and less.', 'Pudhusa irukum bodhu padipanga, apram koranjutte varum na.'),
        },
        real: {
          shop: words('Newspapers at home. Today’s is on the table, last week’s is on a pile, and the old ones go to the store room.', 'Veetla newspaper. Inniku vandhadhu table mela, pona vaarathu paper oru kattu la, pazhasu ellam store room la.'),
          computer: words('The videos of security cameras. New ones are opened often, and old ones nearly never.', 'Security camera video. Pudhusa adikadi paapanga, pazhasa kitta thatta yaarum paaka maatanga.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
