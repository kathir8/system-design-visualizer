// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    title: 'Paintings glued into the register',
    sim: {
      place: 'book', rooms: 1, loop: 36, nextPic: 5,
      script: [
        [0.2, 0, 'save', 5, { name: 'Mala', look: 'long' }], [1.6, 0, 'ask', 5, { name: 'Grandpa', look: 'grandpa' }], [4.2, 0, 'save', 1], [5.6, 0, 'copy', 5],
        [8.2, 0, 'save', 2], [10.6, 0, 'save', 3], [12, 0, 'ask', 3, { look: 'grandpa' }], [15, 0, 'save', 4], [16.6, 0, 'copy', 2], [19.4, 0, 'save', 0],
        [21.8, 0, 'save', 5], [23, 0, 'ask', 0, { look: 'grandpa' }], [25.4, 0, 'save', 1], [29, 0, 'save', 2],
      ],
    },
    shop: {
      en: 'Leela has a small art shop. Children bring their paintings, and Leela glues each one into her register. Families come for a colour copy. The register gets thicker every day. Grandpa only asks, “Did Mala bring a painting?” But he must wait, because Leela is still busy with a big painting.',
      ta: 'Leela oru chinna art kadai vechirukanga. Pasanga avanga varanja padatha kondu varanga, Leela ovvonnaiyum register la otti vekkuranga. Family la irundhu vandhu color copy vaanguranga. Dhinamum register innum thadi aagudhu. Oru thatha “Mala padam kuduthaala?” nu mattum thaan kekuranga. Aana avar wait pannanum, yenna Leela innum oru periya padathoda busy.',
    },
    computer: {
      en: 'In a school app, children save photos of their drawings. The app puts each photo inside its database. Families open these photos on their phones. Photos are big, so the database gets bigger every day. One request only asks, “Did Mala save a photo?” The answer is tiny. But it must wait, because the database is still busy with a big photo.',
      ta: 'Oru school app la pasanga avanga varanjadha photo eduthu save pannuranga. App ovvoru photo-vaiyum database kulla vekkudhu. Family ellam andha photo-va phone la open pannuranga. Photo ellam perusu, so dhinamum database innum perusu aagudhu. Oru request “Mala photo save pannaala?” nu mattum thaan kekudhu. Badhil romba chinnadhu. Aana adhu wait pannanum, yenna database innum oru periya photo-voda busy.',
    },
  },
  {
    title: 'A cupboard in each room',
    sim: {
      place: 'cupboard', rooms: 2, cap: 12, loop: 30, start: [{ pic: 1, room: 0 }, { pic: 2, room: 1 }],
      script: [
        [0.2, 0, 'save', 5, { name: 'Mala', look: 'long' }], [0.9, 1, 'copy', 2], [4.4, 1, 'copy', 5, { name: 'Grandma', look: 'grandma' }], [5, 0, 'copy', 1], [8, 0, 'copy', 2], [8.8, 1, 'save', 4],
        [11.4, 0, 'copy', 5], [12.2, 1, 'copy', 1], [15, 0, 'copy', 4], [16, 1, 'copy', 4], [18.6, 0, 'save', 3], [19.6, 1, 'copy', 5], [22, 0, 'copy', 3], [23, 1, 'copy', 3],
      ],
    },
    shop: {
      en: 'Now the register has only a short line for each painting. The painting itself lies in a cupboard. The shop has two rooms, and each helper looks only in the cupboard of that room. Mala gave her boat in Room 1. Grandma comes to Room 2. The register knows the boat, but it is not in this cupboard. Some people get a copy, others go home with nothing.',
      ta: 'Ippo register la ovvoru padathukum oru chinna line mattum thaan. Padam oru cupboard la iruku. Kadai la rendu room, ovvoru helper-um andha room oda cupboard la mattum thaan paapanga. Mala avanga boat padatha Room 1 la kuduthanga. Paatti Room 2 ku varanga. Register-ku andha boat theriyum, aana indha cupboard la adhu illa. Sila perukku copy kidaikudhu, sila per verum kaiyoda poranga.',
    },
    computer: {
      en: 'Now the database has only a short line for each photo. The photo itself is a file on the disk of a server. The app has two servers, and each looks only on its own disk. Mala’s photo was saved on Server 1. The next request comes to Server 2. The database knows the photo, but it is not on this disk. Some requests get a photo, others fail.',
      ta: 'Ippo database la ovvoru photo-kum oru chinna line mattum thaan. Photo oru server oda disk la file-a iruku. App-ku rendu server, ovvonnum adhoda disk la mattum thaan paakum. Mala oda photo Server 1 la save aachu. Adutha request Server 2 ku varudhu. Database-ku andha photo theriyum, aana indha disk la adhu illa. Sila request-ku photo kidaikudhu, sila request fail aagudhu.',
    },
  },
  {
    title: 'One cabinet for both rooms',
    sim: {
      place: 'cabinet', rooms: 2, cap: 12, loop: 30, start: [{ pic: 1 }, { pic: 2 }, { pic: 3 }, { pic: 4 }, { pic: 0 }],
      script: [
        [0.2, 0, 'save', 5, { name: 'Mala', look: 'long' }], [3.4, 1, 'copy', 5, { name: 'Grandma', look: 'grandma' }], [6.6, 0, 'copy', 2], [9.8, 1, 'copy', 1], [13, 0, 'copy', 5],
        [16.2, 1, 'copy', 4], [19.4, 0, 'copy', 3], [22.6, 1, 'copy', 5],
      ],
    },
    shop: {
      en: 'Leela puts one big cabinet between the two rooms, and both helpers use it. It has a drawer for each class, and inside it a folder for each child. A helper opens Class 3, then Mala, and there is the boat. Now it does not matter which room you enter. Everybody gets a copy.',
      ta: 'Leela rendu room-kum naduvula oru periya cabinet vekkuranga, rendu helper-um adha use pannuranga. Ovvoru class-kum oru drawer, adhukulla ovvoru pullaikum oru folder. Helper Class 3-a thorakuranga, apram Mala, andha boat anga iruku. Ippo nee endha room-ku ponaalum paravala. Ellarukum copy kidaikudhu.',
    },
    computer: {
      en: 'Now both servers use one shared drive over the network. It has folders inside folders, like your own computer. The way through them is called the path: class3/mala/boat.jpg. This is called file storage. Now it does not matter which server gets the request. Every request gets its photo.',
      ta: 'Ippo rendu server-um network vazhiya ore oru shared drive-a use pannudhu. Un computer la irukura maari, folder kulla folder iruku. Adhu vazhiya pora paadhaiku peru path: class3/mala/boat.jpg. Idhuku peru file storage. Ippo endha server-ku request ponaalum paravala. Ella request-kum photo kidaikudhu.',
    },
  },
  {
    title: 'The cabinet is full',
    sim: {
      place: 'cabinet', rooms: 2, cap: 12, bigger: 15, bigCap: 18, loop: 41, nextPic: 3,
      start: [{ pic: 0 }, { pic: 1 }, { pic: 2 }, { pic: 3 }, { pic: 4 }, { pic: 5 }, { pic: 0 }, { pic: 1 }, { pic: 2 }],
      script: [0.2, 1.4, 2.7, 4.2, 5.6, 7, 8.4, 9.8, 11.2, 16, 18, 21, 22.4, 23.8, 25.2, 26.6, 28, 29.4, 30.8, 32.2, 33.6, 35, 36.4].map((t, i) => [t, i % 2, 'save']),
    },
    shop: {
      en: 'More and more children bring paintings. One day the cabinet is full. Some leave with their painting still in the hand. So Leela buys a bigger cabinet, and the helpers move every painting into it. Soon that one is full too, and again some leave.',
      ta: 'Innum innum neraya pasanga padam kondu varanga. Oru naal cabinet full. Sila per padatha kaila vechutte kelambidranga. So Leela innum periya cabinet vaanguranga, helpers ella padathaiyum adhuku maathuranga. Seekirame adhuvum full, marubadiyum sila per kelambidranga.',
    },
    computer: {
      en: 'More and more children save photos. The disk of this shared drive has a fixed size, and one day it is full. Some new photos fail. So the team sets up a bigger drive, and every photo is moved to it. Soon that one is full too, and again some fail.',
      ta: 'Innum innum neraya pasanga photo save pannuranga. Indha shared drive oda disk-ku oru alavu thaan iruku, oru naal adhu full. Sila pudhu photo save aagama fail aagudhu. So team innum periya drive ready pannuranga, ella photo-vaiyum adhuku maathuranga. Seekirame adhuvum full, marubadiyum sila photo fail aagudhu.',
    },
  },
  {
    title: 'Give it a name, get it back by name',
    sim: {
      place: 'store', rooms: 2, shelf: 3, first: 17, loop: 34, start: [{ id: 16 }],
      script: [
        [0.2, 0, 'save'], [1.2, 1, 'save'], [4.4, 0, 'copy', 5], [5.4, 1, 'save'], [8.6, 0, 'save'], [9.8, 1, 'save'], [12.4, 0, 'copy', 1], [14, 1, 'save'],
        [16.6, 0, 'save'], [18.2, 1, 'copy', 5, { id: 17 }], [20.8, 0, 'save'], [22.4, 1, 'copy', 3], [25, 0, 'copy', 0],
      ],
    },
    shop: {
      en: 'Across the road is a big storehouse. Leela rents a part of it. A helper gives a painting at a window, with a name on it: boat-17. The workers put it where there is place, and write the place in their own list. They add a new shelf when they need one. Later a helper only says “boat-17” and gets a copy. No drawers, no folders. The register keeps the name.',
      ta: 'Road-ku andha pakkam oru periya godown iruku. Leela adhula oru pangu vaadagaiku eduthutanga. Helper oru window la padatha kudukuranga, adhu mela oru peru: boat-17. Anga vela seiyuravanga edam irukura edathula vechutu, adhu enga iruku nu avanga list la ezhudhikuranga. Thevai na pudhu shelf podranga. Apram helper “boat-17” nu mattum sonna podhum, copy kidaikum. Drawer illa, folder illa. Andha pera register nyabagam vechukum.',
    },
    computer: {
      en: 'This is object storage. A photo and a few facts about it are kept together as one object. Each object has a name, called the key: boat-17. All photos of this app are in one bucket, and the storage grows by itself. A server only says the key and gets the photo, because the storage has its own list of where each key lies. There are no real folders. The database keeps the key.',
      ta: 'Idhu thaan object storage. Oru photo-vum adha pathina sila vishayamum serndhu oru object. Ovvoru object-kum oru peru iruku, adhuku peru key: boat-17. Indha app oda ella photo-vum oru bucket la iruku, storage thaanave valarum. Server key-a mattum sonna podhum, photo kidaikum. Endha key enga iruku nu storage adhoda list la vechurukum. Unmaiyana folder edhuvum illa. Andha key-a database vechukum.',
    },
  },
  {
    title: 'Always the whole painting',
    sim: {
      place: 'store', rooms: 2, shelf: 2, most: 2, first: 18, loop: 34, versions: true, start: [{ id: 15 }, { id: 17 }, { id: 16 }],
      script: [
        [0.2, 0, 'edit', 5, { id: 17, name: 'Mala', look: 'long' }], [14.6, 1, 'copy', 5, { id: 17, name: 'Grandma', look: 'grandma' }], [18.2, 0, 'copy', 5, { id: 17 }], [22, 1, 'copy', 5, { id: 17 }],
      ],
    },
    shop: {
      en: 'Mala wants a sun above her boat. But in the storehouse nobody paints. So Mala takes a copy, paints the sun on it, and the helper hands in the whole painting again, also as boat-17. Now everybody who asks for boat-17 gets the new one. Leela has asked the workers to keep old ones too, so the old boat stands behind it.',
      ta: 'Mala-ku avanga boat mela oru sooriyan venum. Aana godown la yaarum padam varaiya maatanga. So Mala oru copy vaangi, adhula sooriyan varaiyuranga. Helper andha muzhu padathaiyum marubadiyum kudukuranga, adhe boat-17 peru la. Ippo boat-17 kekura ellarukum pudhu padam thaan kidaikudhu. Pazhasaiyum vechukonga nu Leela solli irukanga, so pazhaya boat adhuku pinnadi iruku.',
    },
    computer: {
      en: 'Mala wants a sun above her boat. But normally you cannot change a small part of an object. So the app changes its own copy and sends the whole photo again, with the same key. Now every request for boat-17 gets the new one. This team has turned on versioning, so the old photo is kept too.',
      ta: 'Mala-ku avanga boat mela oru sooriyan venum. Aana oru object la chinna part-a mattum maatha saadharanama mudiyadhu. So app adhoda copy-a maathi, muzhu photo-vaiyum marubadiyum anuppudhu, adhe key-oda. Ippo boat-17 kekura ella request-kum pudhusu thaan kidaikudhu. Indha team versioning-a on pannirukanga, so pazhaya photo-vum anga iruku.',
    },
  },
  {
    title: 'A slip to go there yourself',
    sim: {
      place: 'store', rooms: 2, shelf: 4, first: 19, loop: 40, slips: true, slipsAt: 11, start: [{ id: 14 }, { id: 15 }, { id: 16 }, { id: 17 }, { id: 18 }],
      script: [
        [0.1, 0, 'copy', 5], [0.5, 1, 'copy', 3], [1.4, 0, 'copy', 2], [2, 1, 'copy', 4], [2.8, 0, 'copy', 0], [3.6, 1, 'copy', 5],
        [11.6, 0, 'copy', 3], [12.6, 1, 'copy', 2], [14, 1, 'save'], [15.6, 1, 'copy', 0], [18, 0, 'copy', 5, { old: true, name: 'Ravi', look: 'boy' }], [17.6, 1, 'copy', 5],
        [20, 1, 'copy', 4], [22.4, 1, 'copy', 3], [25.4, 1, 'copy', 1], [27.4, 0, 'copy', 0], [28.4, 1, 'copy', 5], [30, 0, 'copy', 2], [31, 1, 'copy', 3],
      ],
    },
    shop: {
      en: 'Until now a helper carried every painting across the road and back. Now the helper only writes a slip: one name, a time, and a stamp. With it you walk to the storehouse yourself, and the helper is free at once. There is also a slip for bringing a new painting. Ravi comes with yesterday’s slip. The workers say no, and Ravi must first get a new one.',
      ta: 'Ithana naala ovvoru padathaiyum helper thaan road-a thaandi eduthutu ponanga, vandhanga. Ippo helper oru slip mattum ezhudhuranga: oru peru, oru neram, oru seal. Adha vechutu nee-ye godown-ku nadandhu pogalam, helper udane free. Pudhu padam kondu poi kudukavum idhe maari slip iruku. Ravi nethu vaangina slip-oda varanga. Anga mudiyadhu nu solluranga, so Ravi mudhalla pudhu slip vaanganum.',
    },
    computer: {
      en: 'Until now every photo went through a server. Now the server only makes a signed link: for one key, and only for a short time. With it the phone gets the photo straight from the object storage, and the server is free at once. There are also such links for saving a new photo. This is called a presigned URL. Ravi’s link is from yesterday. It is refused, and Ravi’s phone must first get a new one.',
      ta: 'Ithana naala ovvoru photo-vum server vazhiya thaan ponadhu. Ippo server sign panna oru link mattum kudukudhu: oru key-ku mattum, konja nerathuku mattum. Adha vechu phone photo-va neraa object storage la irundhu vaangudhu, server udane free. Pudhu photo save pannavum idhe maari link iruku. Idhuku peru presigned URL. Ravi oda link nethu vaanginadhu. Adha yethukala, so Ravi oda phone mudhalla pudhu link vaanganum.',
    },
  },
  {
    title: 'Mice in one building',
    sim: {
      place: 'store', rooms: 2, copies: true, first: 19, slips: true, slipTime: 0.6, mice: 12, mend: 9, loop: 38, start: [{ id: 14 }, { id: 15 }, { id: 16 }, { id: 17 }, { id: 18 }],
      script: [
        [0.2, 0, 'save'], [1.4, 1, 'copy', 5], [3.6, 0, 'copy', 3], [4.6, 1, 'save'], [9, 0, 'copy', 2], [11, 1, 'copy', 4], [13, 0, 'copy', 5], [14.4, 1, 'copy', 3], [16, 0, 'copy', 0],
        [17.4, 1, 'copy', 5], [19, 0, 'copy', 1], [20.6, 1, 'copy', 2], [22.4, 0, 'copy', 5], [25, 1, 'copy', 4], [27.4, 0, 'save'], [29, 1, 'copy', 3], [31, 0, 'copy', 5],
      ],
    },
    shop: {
      en: 'This storehouse has three buildings. Every painting is copied for all three, and only then the workers say “Done”. One night mice get into Building 2 and eat the paintings there. But everybody still gets a copy, from the other two. Soon Building 2 has every painting again.',
      ta: 'Indha godown-ku moonu building iruku. Ovvoru padathaiyum moonukum copy edupanga, apram thaan “Mudinjudhu” nu solluvanga. Oru naal rathiri Building 2 kulla eli pugundhu, anga irukura padatha ellam saaptududhu. Aana ellarukum innum copy kidaikudhu, matha rendu building la irundhu. Seekirame Building 2 la marubadiyum ella padamum vandhududhu.',
    },
    computer: {
      en: 'This object storage keeps every photo in three data centres, and only then it says “Saved”. One night the disks in Data centre 2 break. But every request still gets its photo, from the other two. Soon Data centre 2 has every photo again. This is why people trust object storage with things that must not be lost.',
      ta: 'Indha object storage ovvoru photo-vaiyum moonu data centre la vekkum, apram thaan “Saved” nu sollum. Oru naal rathiri Data centre 2 la disk ellam udanju pochu. Aana ella request-kum innum photo kidaikudhu, matha rendula irundhu. Seekirame Data centre 2 la marubadiyum ella photo-vum vandhududhu. Tholaiya koodadha vishayatha object storage la vekka idhu thaan kaaranam.',
    },
  },
  {
    title: 'You use this every day',
    sim: {
      place: 'store', rooms: 2, shelf: 5, first: 24, files: true, slips: true, slipTime: 0.6, loop: 40, start: [17, 18, 19, 20, 21, 22, 23].map((id) => ({ id })),
      script: Array.from({ length: 44 }, (_, i) => (i % 4 === 2 ? [0.2 + i * 0.85, i % 2, 'save'] : [0.2 + i * 0.85, i % 2, 'copy', (i * 5 + 1) % 6])),
    },
    shop: {
      en: 'It is Children’s Day, and the whole town wants to see the paintings. Families get a slip in the art shop and walk across the road. The storehouse has many windows, so nobody waits long. New paintings come in all day, and there is always place. In the register, each one is still only one short line.',
      ta: 'Inniku Children’s Day, oorukey padam paakanum. Family ellam art kadai la slip vaangitu, road-a thaandi nadandhu poranga. Godown la neraya window iruku, so yaarum romba neram wait pannala. Naal muzhukka pudhu padam vandhutte iruku, eppavum edam iruku. Register la ippavum ovvonnukum oru chinna line mattum thaan.',
    },
    computer: {
      en: 'You open your hall ticket as a PDF, or watch a video of a class. Behind many apps it is the same story. The phone gets a link and takes the big file straight from the object storage. New files come in all day, and there is always place. In the database, each one is only one short line.',
      ta: 'Nee un hall ticket PDF-a open pannura, illana oru class video paakura. Neraya app pinnadi idhe kadhai thaan. Phone-ku oru link kidaikudhu, adha vechu periya file-a neraa object storage la irundhu edukudhu. Naal muzhukka pudhu file vandhutte iruku, eppavum edam iruku. Database la ovvonnukum oru chinna line mattum thaan.',
    },
  },
]

export const tryIt = {
  title: 'Now it is your turn',
  sim: { trying: true, place: 'cupboard', rooms: 2, cap: 12, copies: true, rate: 0.4, fresh: 0.1, patience: 13, mend: 5, start: [{ pic: 1, room: 0 }, { pic: 2, room: 1 }, { pic: 5, room: 0 }, { pic: 4, room: 1 }, { pic: 3, room: 0 }, { pic: 0, room: 1 }] },
  shop: {
    en: 'This time the art shop is yours. The paintings are in a cupboard in each room. Let more people come, and then let the mice in. Now try the cabinet, and then the storehouse with slips. Where does everybody get a copy, even with mice?',
    ta: 'Indha thadava art kadai unnodadhu. Padam ellam ovvoru room oda cupboard la iruku. Innum neraya per-a vara vidu, apram eli-a ulla vidu. Ippo cabinet-a try pannu, apram slip-oda godown-a try pannu. Eli vandhaalum ellarukum copy enga kidaikudhu?',
  },
  computer: {
    en: 'This time the app is yours. The photos are on the disk of each server. Send more requests, and then break a disk. Now try the shared drive, and then the object storage with signed links. Where does every request get its photo, even with a broken disk?',
    ta: 'Indha thadava app unnodadhu. Photo ellam ovvoru server oda disk la iruku. Innum neraya request anuppu, apram oru disk-a udachu paaru. Ippo shared drive-a try pannu, apram signed link-oda object storage-a try pannu. Disk udanjaalum ella request-kum photo enga kidaikudhu?',
  },
}

export const recap = {
  line: {
    en: 'Object storage keeps big things whole, each under its own name. The database keeps only a short line with that name.',
    ta: 'Object storage periya vishayatha muzhusa vechukum, ovvonnukum oru thani peru. Database la andha peroda oru chinna line mattum thaan.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'You keep photos, videos, PDFs or backups. They are big, they are read as a whole, and there are more of them every day.',
        ta: 'Photo, video, PDF, backup ellam vekkanum na. Adhu perusu, muzhusa thaan padipom, dhinamum innum neraya varum.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'The data is small and you search in it or change it often. Then a database is better. If your programs must open folders and change files in place, take a shared drive.',
        ta: 'Data chinnadhu, adhula adikadi theduva illana maathuva na, database thaan nalladhu. Un program folder-a thorandhu, file-a angaye maathanum na, shared drive eduthuko.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'There is always place, and you pay only for what you keep and use. A broken disk does not lose your files. Phones can get them directly, so your servers and your database stay light.',
        ta: 'Eppavum edam irukum, nee vekkuradhukum use pannuradhukum mattum kaasu. Oru disk udanja un file tholaiyaadhu. Phone neraa vaangikalam, so un server-kum database-kum vela kammi.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'For a small change you send the whole thing again. You can find it only by its name, so the names must be kept somewhere. It is slower than a disk in your own server. You also pay for the data that goes out to the phones. And if you set the rights wrong, strangers can see your files.',
        ta: 'Chinna maatrathukum muzhusaiyum marubadi anuppanum. Peru vechu thaan kandupidika mudiyum, so andha pera engayavadhu vekkanum. Un server kulla irukura disk-a vida slow. Phone-ku veliya pora data-kum kaasu kattanum. Yaar paakalam nu thappa set panna, theriyaadhavanga kooda un file-a paakalam.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'Amazon S3, Azure Blob Storage and Google Cloud Storage are object storage. Amazon EFS and Azure Files are shared drives. Amazon EBS and Azure managed disks are disks for one server.',
        ta: 'Amazon S3, Azure Blob Storage, Google Cloud Storage, idhellam object storage. Amazon EFS, Azure Files, idhellam shared drive. Amazon EBS, Azure managed disks, idhu oru server-ku thani disk.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'An app has two servers, and each saves photos on its own disk. What can go wrong?',
    options: ['The other server does not have the photo', 'The photo is saved two times', 'Nothing, both servers see every photo'],
    right: 0,
    why: { en: 'In step 2 the boat was in the cupboard of Room 1, and Grandma came to Room 2.', ta: 'Step 2 la boat Room 1 cupboard la irundhuchu, aana paatti Room 2 ku vandhanga.' },
  },
  {
    q: 'What does the database keep when the photos are in object storage?',
    options: ['The whole photo', 'Nothing', 'Only a short line with the key'],
    right: 2,
    why: { en: 'The register kept only a short line with the name: boat-17.', ta: 'Register la oru chinna line, andha peru mattum thaan irundhuchu: boat-17.' },
  },
  {
    q: 'You want to change one small corner of a photo in object storage. What does the app send?',
    options: ['Only the small corner', 'The whole photo again'],
    right: 1,
    why: { en: 'In step 6 Mala had to hand in the whole painting again, only because of a sun.', ta: 'Step 6 la oru sooriyan-kaaga Mala muzhu padathaiyum marubadiyum kuduka vendi irundhuchu.' },
  },
  {
    q: 'Why does a server give the phone a presigned URL?',
    options: ['So that the big file does not go through the server', 'So that everybody can see all files for ever'],
    right: 0,
    why: { en: 'The helper wrote a slip and was free at once. The slip was for one name, and only for a short time.', ta: 'Helper slip ezhudhitu udane free. Andha slip oru peru-ku mattum, konja nerathuku mattum.' },
  },
  {
    q: 'A company must keep old bills for years, and nearly never opens them. Which type fits best?',
    options: ['On the front shelf (hot storage)', 'Deep in the cellar (archive storage)'],
    right: 1,
    why: { en: 'The rent in the cellar is very low, and nobody minds waiting some hours for an old bill.', ta: 'Cellar la vaadagai romba kammi. Oru pazhaya bill-ku sila mani neram wait panna yaarukum prachana illa.' },
  },
]

// Labels and buttons. Always English.
export const labels = {
  done: { shop: 'Copies and paintings', computer: 'Requests answered' },
  copies: { shop: 'Got a copy', computer: 'Got a photo' },
  saved: { shop: 'Paintings kept', computer: 'Photos saved' },
  lost: { shop: 'Went home with nothing', computer: 'Requests failed' },
  waiting: { shop: 'Waiting now', computer: 'Waiting now' },
  pages: { shop: 'Glued into the register', computer: 'Photos in the database' },
  lines: { shop: 'Lines in the register', computer: 'Rows in the database' },
  free: { shop: 'Free places', computer: 'Free places' },
  shelves: { shop: 'Shelves', computer: 'Disks' },
  whole: { shop: 'Whole paintings carried', computer: 'Whole photos sent' },
  helpers: { shop: 'Helpers in their rooms', computer: 'Servers free for work' },
  gone: { shop: 'Paintings that are lost', computer: 'Photos that are lost' },
  boxes: { shop: 'Boxes open now', computer: 'Blocks written now' },
  list: { shop: 'Lines on the list', computer: 'Lines in the file' },
  opened: { shop: 'Things opened', computer: 'Folder steps' },
  dots: { shop: 'Dots waiting', computer: 'Lines waiting' },
  moved: { shop: 'Whole picture handed in', computer: 'Whole file sent' },
  months: { shop: 'Months', computer: 'Months' },
  years: { shop: 'Years', computer: 'Years' },
  paid: { shop: 'Coins paid', computer: 'Coins paid' },
  front: { shop: 'Front shelf would cost', computer: 'Hot would cost' },
  month: { shop: 'Rent this month', computer: 'Bill this month' },
  late: { shop: 'Boxes that came too late', computer: 'Files that came too late' },
  place: { shop: 'Where do the paintings lie?', computer: 'Where do the photos lie?' },
  places: {
    cupboard: { shop: 'Cupboard in each room', computer: 'Disk of each server' },
    cabinet: { shop: 'One cabinet', computer: 'Shared drive' },
    store: { shop: 'Storehouse', computer: 'Object storage' },
  },
  people: { shop: 'People in 10 seconds', computer: 'Requests in 10 seconds' },
  fresh: { shop: 'New paintings in 10 seconds', computer: 'New photos in 10 seconds' },
  slips: { shop: 'Slips', computer: 'Signed links' },
  mice: { shop: 'Let the mice in', computer: 'Break a disk' },
}

// The live message in "Try it yourself".
export const moods = {
  soFar: {
    ok: true,
    shop: { en: 'So far everybody was sent to the right room. Wait a little.', ta: 'Ithu varaikum ellarum sariyana room-ku ponanga. Konjam wait pannu.' },
    computer: { en: 'So far every request came to the right server. Wait a little.', ta: 'Ithu varaikum ella request-um sariyana server-ku pochu. Konjam wait pannu.' },
  },
  other: {
    ok: false,
    shop: { en: 'Some people are sent to the wrong room. The register knows the painting, but it lies in the cupboard of the other room. Try one cabinet for both.', ta: 'Sila per thappana room-ku poidranga. Register-ku andha padam theriyum, aana adhu innoru room oda cupboard la iruku. Rendukum ore cabinet try pannu.' },
    computer: { en: 'Some requests come to the wrong server. The database knows the photo, but it is on the disk of the other server. Try one shared drive for both.', ta: 'Sila request thappana server-ku pogudhu. Database-ku andha photo theriyum, aana adhu innoru server oda disk la iruku. Rendukum ore shared drive try pannu.' },
  },
  oneCabinet: {
    ok: true,
    shop: { en: 'Every painting is found from both rooms. Now let more people come, or bring more paintings.', ta: 'Endha room la kettaalum padam kidaikudhu. Ippo innum neraya per-a vara vidu, illana neraya padam kondu vara vidu.' },
    computer: { en: 'Every photo is found from both servers. Now send more requests, or save more photos.', ta: 'Endha server la kettaalum photo kidaikudhu. Ippo innum neraya request anuppu, illana neraya photo save pannu.' },
  },
  fullRoom: {
    ok: false,
    shop: { en: 'A cupboard is full. Whoever brings a painting there must take it home again.', ta: 'Oru cupboard full. Anga padam kondu varavanga adha thirumba veetuku eduthutu poganum.' },
    computer: { en: 'A disk is full. New photos cannot be saved there, so they fail.', ta: 'Oru disk full. Pudhu photo anga save aagama fail aagudhu.' },
  },
  fullCabinet: {
    ok: false,
    shop: { en: 'The cabinet is full. New paintings have no place. The storehouse adds shelves.', ta: 'Cabinet full. Pudhu padathuku edam illa. Godown na innum shelf serkuvanga.' },
    computer: { en: 'The shared drive is full. New photos fail. Object storage grows by itself.', ta: 'Shared drive full. Pudhu photo fail aagudhu. Object storage na thaanave valarum.' },
  },
  nearFull: {
    ok: false,
    shop: { en: 'There is hardly any place left in the cabinet. The storehouse adds shelves.', ta: 'Cabinet la edam kitta thatta mudinjiduchu. Godown na innum shelf serkuvanga.' },
    computer: { en: 'There is hardly any place left on the shared drive. Object storage grows by itself.', ta: 'Shared drive la edam kitta thatta mudinjiduchu. Object storage na thaanave valarum.' },
  },
  lineRooms: {
    ok: false,
    shop: { en: 'Too many people for two helpers. The lines are long, and some may give up and leave.', ta: 'Rendu helper-ku romba neraya per. Line romba perusu, sila per kaduppu aagi kelambalam.' },
    computer: { en: 'Too many requests for two servers. They pile up, and some may fail.', ta: 'Rendu server-ku romba neraya request. Serndhutte pogudhu, sila fail aagalam.' },
  },
  lineCabinet: {
    ok: false,
    shop: { en: 'Both helpers want the same cabinet, and it opens only for one at a time. The lines are long.', ta: 'Rendu helper-kum adhe cabinet venum, aana adhu oru nerathula oruthar-ku thaan. Line romba perusu.' },
    computer: { en: 'Both servers want the same shared drive, and it is busy all the time. The requests pile up.', ta: 'Rendu server-kum adhe shared drive venum, adhu eppavum busy. Request ellam serndhutte pogudhu.' },
  },
  calm: {
    ok: true,
    shop: { en: 'Everybody gets a copy, and there is always place. But look how often the helpers run across the road.', ta: 'Ellarukum copy kidaikudhu, eppavum edam iruku. Aana helpers evlo thadava road-a thaandi odranga nu paaru.' },
    computer: { en: 'Every request is answered, and there is always place. But every photo still goes through a server.', ta: 'Ella request-kum badhil varudhu, eppavum edam iruku. Aana ovvoru photo-vum innum server vazhiya thaan pogudhu.' },
  },
  carry: {
    ok: false,
    shop: { en: 'The helpers are busy with carrying, and people wait. Turn on the slips.', ta: 'Helpers thookitu odradhulaye busy, ellarum wait pannuranga. Slips-a on pannu.' },
    computer: { en: 'The servers are busy with carrying photos, and requests wait. Turn on the signed links.', ta: 'Server rendum photo thooki kudukuradhulaye busy, request ellam wait pannudhu. Signed links-a on pannu.' },
  },
  soon: {
    ok: true,
    shop: { en: 'The helpers only write slips now. The people from before are served one after another.', ta: 'Helpers ippo slip mattum thaan ezhudhuranga. Munnadi irundhu nikkuravangaluku onnu onna velai mudiyudhu.' },
    computer: { en: 'The servers only make links now. The requests from before are answered one after another.', ta: 'Server rendum ippo link mattum thaan kudukudhu. Munnadi vandha request-ku onnu onna badhil varudhu.' },
  },
  good: {
    ok: true,
    shop: { en: 'All good now. People go to the storehouse themselves, and the helpers are free at once.', ta: 'Ippo ellam super. Ellarum thaanave godown-ku poranga, helpers udane free aagiduranga.' },
    computer: { en: 'All good now. The phones get the photos straight from the object storage, and the servers are free at once.', ta: 'Ippo ellam super. Phone neraa object storage la irundhu photo-va vaangudhu, server udane free aagidudhu.' },
  },
  miceRoom: {
    ok: false,
    shop: { en: 'The mice ate everything in the cupboard of Room 1.', ta: 'Room 1 cupboard la irundha ellathaiyum eli saaptududhu.' },
    computer: { en: 'The disk of Server 1 broke. All photos on it are lost.', ta: 'Server 1 oda disk udanju pochu. Adhula irundha ella photo-vum pochu.' },
  },
  miceCabinet: {
    ok: false,
    shop: { en: 'The mice were in the cabinet. Every painting that lay there is gone.', ta: 'Eli cabinet kulla poiduchu. Adhula irundha ella padamum pochu.' },
    computer: { en: 'The disk of the shared drive broke. Every photo that lay on it is gone.', ta: 'Shared drive oda disk udanju pochu. Adhula irundha ella photo-vum pochu.' },
  },
  gone: {
    ok: false,
    shop: { en: 'The paintings that the mice ate do not come back. Whoever asks for one gets nothing. In the storehouse they would be safe.', ta: 'Eli saapta padam thirumba varadhu. Adha kekuravangaluku onnum kidaikadhu. Godown la irundha adhuku onnum aagi irukadhu.' },
    computer: { en: 'The photos on the broken disk do not come back. Every request for one of them fails. In object storage they would be safe.', ta: 'Udanja disk la irundha photo thirumba varadhu. Adha kekura request ellam fail aagum. Object storage la irundha adhuku onnum aagi irukadhu.' },
  },
  miceStore: {
    ok: true,
    shop: { en: 'The mice ate everything in Building 2, but nothing is lost. The copies come from the other two.', ta: 'Building 2 la irundha ellathaiyum eli saaptududhu, aana edhuvum tholaiyala. Copy ellam matha rendu building la irundhu varudhu.' },
    computer: { en: 'The disks in Data centre 2 broke, but nothing is lost. The photos come from the other two.', ta: 'Data centre 2 la disk udanju pochu, aana edhuvum tholaiyala. Photo ellam matha rendula irundhu varudhu.' },
  },
  miceCarry: {
    ok: false,
    shop: { en: 'Nothing is lost, because two buildings still have everything. But people wait, because the helpers carry. Turn on the slips.', ta: 'Edhuvum tholaiyala, rendu building la innum ellame iruku. Aana helpers thookitu poradhala ellarum wait pannuranga. Slips-a on pannu.' },
    computer: { en: 'Nothing is lost, because two data centres still have everything. But requests wait, because the servers carry. Turn on the signed links.', ta: 'Edhuvum tholaiyala, rendu data centre la innum ellame iruku. Aana server thookitu poradhala request wait pannudhu. Signed links-a on pannu.' },
  },
  left: {
    ok: false,
    shop: { en: 'Some people waited too long, or will give up soon. A shorter line would help.', ta: 'Sila per romba neram wait pannitanga, illana seekiram kelambiduvanga. Line chinnadha iruntha nalla irukum.' },
    computer: { en: 'Some requests waited too long, or will fail soon. Fewer requests would help.', ta: 'Sila request romba neram wait panniduchu, illana seekiram fail aagidum. Request kammiya iruntha nalla irukum.' },
  },
  again: {
    ok: true,
    shop: { en: 'Some people went home with nothing before. At the moment the lines are short.', ta: 'Munnadi sila per verum kaiyoda ponanga. Ippo line ellam chinnadha iruku.' },
    computer: { en: 'Some requests failed before. At the moment few requests wait.', ta: 'Munnadi sila request fail aachu. Ippo konjam request thaan wait pannudhu.' },
  },
  quiet: {
    ok: true,
    shop: { en: 'Nobody comes at the moment. Move the slider to let people in.', ta: 'Ippo yaarum varala. Slider-a nagathi per-a vara vidu.' },
    computer: { en: 'No request comes at the moment. Move the slider to send some.', ta: 'Ippo oru request-um varala. Slider-a nagathi konjam anuppu.' },
  },
}
