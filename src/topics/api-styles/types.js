// The four common styles of an API, each taught with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
const both = (shop, computer) => ({ shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })

export const typesIntro = {
  title: 'Four ways to ask for the same thing',
  text: {
    en: 'A stranger, a phone app, a server and a bank do not need the same thing. One wants it simple, one wants it exact, one wants it fast, and one wants it strict. So there is more than one style. The first two are for many different people who ask. The other two are for partners who know each other.',
    ta: 'Theriyadha oruthar, oru phone app, oru server, oru bank, ellarukum ore thevai illa. Oruthar-ku easy-a venum, innoruthar-ku kettadhu mattum venum, onnuku fast-a venum, innonnuku strict-a venum. Adhanala thaan vera vera style. Mudhal rendum yaar venalum kekkura edathuku. Matha rendum munnadiye therinja partner-kulla pesikuradhuku.',
  },
}

export const typeGroups = [
  {
    title: 'How do many different people ask?',
    types: [
      {
        id: 'rest', name: 'Ready sets', tech: 'REST',
        good: {
          sim: { homes: [{ kind: 'book' }, { kind: 'book' }, { kind: 'book' }] },
          ...both(
            ['All three homes need the full set of books. The sets are packed already, so nobody waits long. The worker only hands them over.', 'Moonu veetukum books oda mulu set venum. Set ellam munnadiye pack panni iruku, so yaarum romba neram wait pannala. Worker eduthu kudutha podhum.'],
            ['All three screens need the full list of books. The answer is the same for everyone and is ready, so no request waits long.', 'Moonu screen-kum books oda mulu list venum. Badhil ellarukum onnu thaan, ready-a iruku, so endha request-um romba neram wait pannala.']),
        },
        bad: {
          sim: { need: 'each' },
          ...both(
            ['Each home needs one small thing from every counter. They walk three times and carry home nine things that nobody needs.', 'Ovvoru veetukum ovvoru counter la irundhum oru chinna porul venum. Moonu thadava nadandhu, yaarukum thevai illadha ombadhu porul-a thookitu varanga.'],
            ['Each screen needs one small part from every address. The app sends three requests, and nine parts come that nobody needs.', 'Ovvoru screen-kum ovvoru address la irundhum oru chinna part venum. App moonu request anuppudhu, yaarukum thevai illadha ombadhu part varudhu.']),
        },
        gain: both(
          ['Everyone understands it at once. A ready set can also wait in a small stand near your home, so the way gets shorter.', 'Paatha udane ellarukum puriyum. Ready set-a un veetu pakkathula oru chinna kadai la kooda vekkalam, so dhooram kammi aagum.'],
          ['Every language and every tool can use it, even a browser alone. Answers can be kept as a copy near the user, which is called a cache.', 'Ella language-um, ella tool-um idha use pannum, browser mattum irundha kooda podhum. Badhil-a user pakkathula copy-a vechukalam, adhuku peru cache.']),
        cost: both(
          ['A set often has too much in it. And if you need things from many counters, you walk many times.', 'Set la mukkalvaasi thevaiku mela irukum. Neraya counter la irundhu porul venum na, neraya thadava nadakanum.'],
          ['An answer often has too much in it. And a page that needs many things sends many requests.', 'Badhil la mukkalvaasi thevaiku mela irukum. Neraya vishayam venum na, page neraya request anuppanum.']),
        when: both(
          ['Many people ask for the same things, and you do not know all of them.', 'Neraya per adhe porul thaan kekkuranga, avanga ellaraiyum unaku theriyadhu na.'],
          ['Many apps ask for the same things, and other companies use your API too. When you are not sure, start with REST.', 'Neraya app adhe vishayam thaan kekkudhu, vera company-um un API-a use pannudhu na. Sandhegam irundha REST la irundhu aarambi.']),
        real: both(
          ['A hotel at lunch time. You say “one meals”, and the full plate comes, the same for everyone.', 'Madhiyaanam hotel la “oru meals” nu sonna, mulu saapadu thattu varum, ellarukum adhe thaan.'],
          ['The weather or the cricket score. Thousands of apps ask for the same answer, and one ready copy is enough for all.', 'Weather illana cricket score. Aayira kanakkula app adhe badhil-a kekkum, ready-a oru copy irundha ellarukum podhum.']),
      },
      {
        id: 'graphql', name: 'Your own list', tech: 'GraphQL',
        good: {
          sim: { style: 'list', homes: [{ need: 1 }, { need: 3 }, { need: 2 }] },
          ...both(
            ['Each home needs something different: one thing, three things, two things. Everyone walks once, with a list, and gets just that.', 'Ovvoru veetukum vera vera thevai: onnuku oru porul, onnuku moonu, onnuku rendu. Ellarum list-oda ore thadava nadandhu, adha mattum vaangikuranga.'],
            ['Each screen needs something different: one part, three parts, two parts. Every app sends one query, and gets just that.', 'Ovvoru screen-kum vera vera thevai: onnuku oru part, onnuku moonu, onnuku rendu. Ovvoru app-um ore query anuppi, adha mattum vaangikudhu.']),
        },
        bad: {
          sim: { style: 'list', pick: 0.9, busy: true, homes: [{ kind: 'book' }, { kind: 'book' }, { kind: 'book' }] },
          ...both(
            ['All three homes want the same four books. But there are no ready sets, so the worker picks them one by one for each list. So somebody almost always waits in the line.', 'Moonu veetukum adhe naalu book thaan venum. Aana ready set illa, so worker ovvoru list-kum onnu onna edukuraaru. So line la kitta thatta eppovum yaaravadhu wait pannuranga.'],
            ['All three screens want the same four books. But no ready copy is kept, so the server collects them again for each query. So a request almost always waits.', 'Moonu screen-kum adhe naalu book thaan venum. Aana ready-a copy edhuvum vekkala, so server ovvoru query-kum marubadiyum sekkudhu. So kitta thatta eppovum oru request wait pannudhu.']),
        },
        gain: both(
          ['One trip brings everything, and nothing extra. The next home can bring a new list, and the counter stays the same.', 'Ore trip la ellam vandhudum, extra edhuvum illa. Adutha veetla pudhu list kondu varalam, counter-a maatha thevai illa.'],
          ['One request brings everything, and nothing extra. A new screen can ask for other parts, and the server code can stay the same.', 'Ore request la ellam vandhudum, extra edhuvum illa. Pudhu screen vera part kekkalam, server code-a maatha thevai illa.']),
        cost: both(
          ['Each list is packed by hand, so the worker has more to do. A very long list can stop everyone, so you need a rule for it.', 'Ovvoru list-aiyum kaiyala pack pannanum, so worker-ku velai adhigam. Romba periya list ellaraiyum niruthidum, so adhuku oru rule venum.'],
          ['Each query can be different, so ready copies are harder to keep. A very big query can keep the server busy, so you need a limit.', 'Ovvoru query-um vera maari irukalam, so ready copy vechukuradhu kashtam. Romba periya query server-a busy aakidum, so oru limit venum.']),
        when: both(
          ['Every home needs other things, and the road is long.', 'Ovvoru veetukum vera vera porul venum, road-um dhooram na.'],
          ['You have many different screens, such as phone, web and TV, and one page needs parts from many places.', 'Phone, web, TV nu neraya vidhamaana screen iruku, ore page-ku neraya edathula irundhu part venum na.']),
        real: both(
          ['The provision store in your street. You give a list at the counter, and they pack just that.', 'Un theru la irukura maligai kadai. Counter la list kudutha, adhula irukuradha mattum pack pannuvanga.'],
          ['The first page of a shopping app. It needs your name, your cart and a few offers, all in one request.', 'Shopping app oda mudhal page. Un peru, un cart, konjam offer, ellam ore request la venum.']),
      },
    ],
  },
  {
    title: 'How do two partners talk?',
    types: [
      {
        id: 'grpc', name: 'Short codes', tech: 'gRPC',
        good: {
          sim: { homes: [], lanes: [{ codes: true, many: 3 }, { codes: true, many: 3 }] },
          ...both(
            ['Two shops talk to the store room. Both sides have the same code book. Many notes can be on the wire at once, so the next note does not have to wait for the answer, and many orders get done.', 'Rendu kadai store room kooda pesudhu. Rendu pakkamum ore code book iruku. Wire la ore nerathula neraya note pogalam, so adutha note badhil-ku wait panna thevai illa, neraya order mudiyudhu.'],
            ['Two servers call a third one. Both sides have the same small file. One open connection carries many calls at once, so the next call does not have to wait for the answer, and many calls get done.', 'Rendu server moonavadhu server-a call pannudhu. Rendu pakkamum ore chinna file iruku. Ore connection la ore nerathula neraya call pogalam, so adutha call badhil-ku wait panna thevai illa, neraya call mudiyudhu.']),
        },
        bad: {
          sim: { style: 'codes', homes: [{ book: false, name: 'page' }, { book: false, name: 'page' }, { name: 'shop' }] },
          ...both(
            ['Two homes go to the store room by themselves. They have no code book, and nobody there understands them. So they go home with nothing. Only the shop gets its set.', 'Rendu veetla irundhu nera store room-ku poranga. Avanga kitta code book illa, anga yaarukum avanga pesuradhu puriyala. So verum kaiyoda thirumbi poranga. Kadai-ku mattum set kidaikudhu.'],
            ['Two web pages call the gRPC server by themselves. A browser cannot speak gRPC directly, so their calls fail. Only the other server gets its answer. The pages need a translator in between.', 'Rendu web page nera gRPC server-a call pannudhu. Browser-ala nera gRPC pesa mudiyadhu, so adhoda call fail aagudhu. Matha server-ku mattum badhil kidaikudhu. Browser-kum gRPC server-kum naduvula oru translator venum.']),
        },
        gain: both(
          ['Notes are short and quick to read. The code book also shows a wrong code at once.', 'Note chinnadhu, seekiram padichidalam. Thappana code irundha code book-a paatha udane therinjudum.'],
          ['Messages are small and quick to read. The shared file also makes the code for both sides, so a wrong name is found early.', 'Message chinnadhu, seekiram padichidalam. Andha file la irundhu rendu pakkathukum code varum, so thappana peru munnadiye therinjudum.']),
        cost: both(
          ['A person without the code book cannot read a note. And when the book changes, both sides must know the new codes.', 'Code book illadhavanga note-a padika mudiyadhu. Book maarina, rendu pakkathukum pudhu code theriyanum.'],
          ['People cannot read the messages with their eyes, so finding a mistake is harder. And web pages need a translator, such as gRPC-Web.', 'Message-a kannala paathu padika mudiyadhu, so thappu kandupudikuradhu kashtam. Web page-ku gRPC-Web maari oru translator venum.']),
        when: both(
          ['The shop and its store room talk all day long, and both belong to you.', 'Kadai-um store room-um naal full-a pesikudhu, rendum unnodadhu na.'],
          ['Your own servers talk to each other very often, and you can change both sides.', 'Un server ellam adikadi pesikudhu, rendu pakkathaiyum unnala maatha mudiyum na.']),
        real: both(
          ['A tea stall. The master hears “two light, one strong”, and nobody needs a full sentence.', 'Tea kadai. “Rendu light, onnu strong” nu sonna master-ku podhum, mulu vaakiyam thevai illa.'],
          ['A cab app at night. The servers for maps, prices and drivers ask each other many times for one ride.', 'Raathiri oru cab app. Oru ride-ku map, price, driver server ellam onnu kitta onnu neraya thadava kekkum.']),
      },
      {
        id: 'soap', name: 'The stamped form', tech: 'SOAP',
        good: {
          sim: { style: 'form', homes: [{ kind: 'book', name: 'school' }, { kind: 'book', name: 'school' }, { kind: 'book', name: 'school', stamp: false }] },
          ...both(
            ['The shop takes orders of schools only on a form with a stamp. Every line of it is checked. School 3 has no stamp, so it is sent away with nothing. No wrong order gets in.', 'School order-a stamp potta form la mattum thaan kadai vaangum. Ovvoru line-aiyum check pannuvanga. School 3 kitta stamp illa, so verum kaiyoda thiruppi anuppiduranga. Thappana order edhuvum ulla varadhu.'],
            ['This server takes a request only as an XML message with a signature. Every line of it is checked. Office 3 has no signature, so it fails. No wrong order gets in.', 'Indha server signature irukura XML message-a mattum thaan eduthukum. Ovvoru line-aiyum check pannum. Office 3 kitta signature illa, so adhu fail aagudhu. Thappana order edhuvum ulla varadhu.']),
        },
        bad: {
          sim: { style: 'form', need: 'one', form: 1.6, check: 5.6, busy: true, homes: [{ name: 'school' }, { name: 'school' }, { name: 'school' }] },
          ...both(
            ['Each school needs only one thing. But it must fill the whole long form, and the worker checks every line of it. So somebody almost always waits in the line, for one small thing.', 'Ovvoru school-kum ore oru porul thaan venum. Aana mulu form-aiyum fill pannanum, worker ovvoru line-aiyum check pannuvaaru. Oru chinna porul-ku, line la kitta thatta eppovum yaaravadhu wait pannuranga.'],
            ['Each office needs only one thing. But it must send the whole long message, and the server checks every line of it. So a request almost always waits, for one small answer.', 'Ovvoru office-kum ore oru vishayam thaan venum. Aana mulu message-aiyum anuppanum, server ovvoru line-aiyum check pannum. Oru chinna badhil-ku, kitta thatta eppovum oru request wait pannudhu.']),
        },
        gain: both(
          ['The form says exactly what goes where. With the stamp, both sides can prove later who ordered.', 'Enga enna ezhudhanum nu form laye irukum. Stamp irukuradhala, yaaru order panna nu apram kooda kaata mudiyum.'],
          ['A strict file, called WSDL, says how every message must look. A message can carry a signature, so both sides can prove who sent it.', 'Ovvoru message-um eppadi irukanum nu WSDL nu oru strict-aana file sollum. Message la signature podalam, so yaaru anuppinadhu nu kaata mudiyum.']),
        cost: both(
          ['A small wish needs a big form. Filling and checking it takes longer than packing the thing.', 'Chinna thevaiku kooda periya form. Porul-a pack pannura nerathai vida, form fill panni check pannura neram adhigam.'],
          ['The messages are long and hard to read. Few new projects start with it, and it needs special tools.', 'Message neelama, padika kashtama irukum. Pudhu project romba kammiya thaan idhula aarambikum, thani tool-um venum.']),
        when: both(
          ['A partner such as a government school says: only with our form.', 'Government school maari oru partner “enga form la mattum thaan” nu sonna.'],
          ['A partner such as a bank or an old system already uses it. You will rarely choose it for something new.', 'Bank illana pazhaya system maari oru partner munnadiye idha use panna. Pudhusa seiyura vishayathuku idha edukuradhu romba kammi.']),
        real: both(
          ['A bank counter. Without the filled and signed form, nothing moves.', 'Bank counter. Form fill panni sign podama, onnum nadakadhu.'],
          ['Old systems of banks, insurance and government offices. Many of them still talk in SOAP.', 'Bank, insurance, government office oda pazhaya system. Adhula neraya innum SOAP la thaan pesudhu.']),
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
