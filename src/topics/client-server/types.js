// Every common way to share the work between client and server, taught with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
const RUSH = { clients: 5, every: 0.8, real: false, office: true } // the same busy day for both, so they can be compared

export const typesIntro = {
  title: 'One idea, different ways to do it',
  text: {
    en: 'Someone asks and someone answers. That never changes. But should a question pass one place or two? And how much work should the one who asks do? A small shop and a big bank need different answers. That is why there are different types. Pick one, and see its good day and its bad day.',
    ta: 'Oruthar kekkuranga, innoruthar badhil solluranga. Idhu maaradhu. Aana kelvi oru edam vazhiya poganuma, rendu edam vazhiya poganuma? Kekkuravanga evlo vela seiyanum? Chinna kadai-ku oru badhil, periya bank-ku vera badhil. Adhanala thaan vera vera type iruku. Onna select panni, adhoda nalla naal, ketta naal rendaiyum paaru.',
  },
}

export const typeGroups = [
  {
    title: 'How many places does a question pass?',
    types: [
      {
        id: 'two', name: 'You ask the cook directly', tech: 'Two-tier (client and database)',
        good: {
          sim: { clients: 2, every: 3, places: ['cook'], work: [1.2], real: false, office: true },
          shop: {
            en: 'A small shop with two tables and no waiter. The customers walk to the cook and ask. The cook checks the order and makes the dosa. Nobody stands in between, and there is no line.',
            ta: 'Rendu table irukura chinna kadai, waiter illa. Customer-e samaikuravanga kitta nadandhu poi kekkuranga. Avanga order-a check panni, dosa suduvanga. Naduvula yaarum illa, line-um illa.',
          },
          computer: {
            en: 'A small office with two computers. All their data is kept in one place, called a database. The app on each computer asks it directly. Nothing stands in between, and there is no line.',
            ta: 'Rendu computer irukura chinna office. Avanga data ellam ore edathula iruku, adhu peru database. Ovvoru computer la irukura app, adhu kitta neradiya kekkum. Naduvula onnum illa, line-um illa.',
          },
        },
        bad: {
          sim: { ...RUSH, places: ['cook'], work: [1.6] },
          shop: {
            en: 'People from five tables come again and again. One cook must take every order, check it and make the dosa. A line forms at the cook, and everyone waits.',
            ta: 'Anju table la irundhu makkal thirumba thirumba varanga. Ore samaikuravanga order vaangi, check panni, dosa-vum sudanum. Avanga kitta line nikkudhu, ellarum wait pannuranga.',
          },
          computer: {
            en: 'Five busy apps ask again and again. One database must take every request, check it and find the data. A line forms at the database, and everyone waits.',
            ta: 'Anju app thirumba thirumba kekkudhu. Ore database ella request-aiyum vaangi, check panni, data-vaiyum thedanum. Database kitta line serudhu, ellarum wait pannuranga.',
          },
        },
        gain: {
          shop: { en: 'Simple. There is one person to talk to, and nobody else to pay.', ta: 'Romba simple. Oruthar kitta pesina podhum, vera yaarukum sambalam kuduka vendam.' },
          computer: { en: 'Simple to build and run. There are only two parts.', ta: 'Seiyuradhum, nadathuradhum simple. Rendu part thaan.' },
        },
        cost: {
          shop: { en: 'One cook does everything, so a crowd makes a line. Every customer can walk into the kitchen.', ta: 'Ore samaikuravanga ellathaiyum seiyanum, so koottam vandha line. Customer ellarum kitchen-kulla vandhuduvanga.' },
          computer: { en: 'Every app can touch the database, so it is hard to keep safe. When a rule changes, every app must change.', ta: 'Ella app-um database-a thoda mudiyum, so paathukakuradhu kashtam. Oru rule maarina, ella app-aiyum maathanum.' },
        },
        when: {
          shop: { en: 'The shop is small, and you know all the customers.', ta: 'Chinna kadai, customer ellaraiyum unaku theriyum na.' },
          computer: { en: 'A few trusted people in one office use it.', ta: 'Ore office la nambikaiyana konja per mattum use pannuranga na.' },
        },
        real: {
          shop: { en: 'A tea stall. You ask the tea master, and the tea master makes it and takes the money.', ta: 'Tea kadai. Tea master kitta kekkura, avangale tea pottu, kaasum vaangikuvanga.' },
          computer: { en: 'An old billing app in one office that talks straight to its database.', ta: 'Oru office la irukura pazhaya billing app. Neradiya database kitta pesum.' },
        },
      },
      {
        id: 'three', name: 'A counter in between', tech: 'Three-tier (client, server and database)',
        good: {
          sim: { ...RUSH, places: ['counter', 'store'], work: [0.75, 0.75] },
          shop: {
            en: 'Five busy tables again. Now a counter takes the orders and checks them, and the cook only cooks. They work at the same time, so the line stays short.',
            ta: 'Marubadiyum anju busy table. Ippo counter la order vaangi check pannuranga, samaikuravanga dosa mattum suduranga. Rendu perum ore nerathula vela seiyuranga, so line chinnadhave iruku.',
          },
          computer: {
            en: 'Five busy apps again. Now a server takes the requests and checks them. The database, the place where the data is kept, only finds the data. They work at the same time, so the line stays short.',
            ta: 'Marubadiyum anju busy app. Ippo server request vaangi check pannum. Data ellam irukura edam thaan database, adhu data-va mattum thedi kudukum. Rendum ore nerathula vela seiyudhu, so line chinnadhave iruku.',
          },
        },
        bad: {
          sim: { clients: 3, every: 1.8, places: ['counter', 'store'], real: false, office: true, events: [{ at: 0, off: 0 }] },
          shop: {
            en: 'The person at the counter is away today. The cook is ready and has nothing to do. But no order can reach the kitchen, so every table gets nothing.',
            ta: 'Innaiku counter la aal illa. Samaikuravanga ready, aana vela illa. Endha order-um kitchen-ku pogadhu, so endha table-kum onnum kidaikadhu.',
          },
          computer: {
            en: 'The server in the middle stops today. The database is fine and has nothing to do. But no request can reach it, so every app gets no answer.',
            ta: 'Innaiku naduvula irukura server ninnudhu. Database nalla thaan iruku, aana adhuku vela illa. Endha request-um anga pogadhu, so endha app-kum badhil varadhu.',
          },
        },
        gain: {
          shop: { en: 'Customers never enter the kitchen. If the crowd grows, you can add more counters.', ta: 'Customer kitchen-kulla varave maatanga. Koottam adhigam aana, innum counter podalam.' },
          computer: { en: 'Only the server can reach the database, so it is safer. If the crowd grows, you can add more servers.', ta: 'Server mattum thaan database-a thoda mudiyum, so bathiram. Koottam adhigam aana, innum server add pannalam.' },
        },
        cost: {
          shop: { en: 'There is one more stop on the way, and one more person who can be away.', ta: 'Vazhila innum oru edam nikkanum. Leave poda innum oruthar irukanga.' },
          computer: { en: 'There is one more trip for each request, and one more part that can stop.', ta: 'Ovvoru request-kum innum oru payanam. Ninnu poga innum oru part.' },
        },
        when: {
          shop: { en: 'Many customers come, and you do not know all of them.', ta: 'Niraya customer varanga, ellaraiyum unaku theriyadhu na.' },
          computer: { en: 'Anyone on the internet can use it. Most websites and apps today work like this.', ta: 'Internet la irukura yaar venalum use pannalam na. Innaiku mukkalvaasi website, app ellam ippadi thaan.' },
        },
        real: {
          shop: { en: 'A canteen where you buy a token at the counter first, and then the kitchen makes your food.', ta: 'Mudhalla counter la token vaangi, apram kitchen la saapadu ready aagura canteen.' },
          computer: { en: 'Online shopping, train booking and banking apps.', ta: 'Online shopping, train booking, bank app ellam.' },
        },
      },
    ],
  },
  {
    title: 'Who does most of the work?',
    types: [
      {
        id: 'thin', name: 'The kitchen does the work', tech: 'Thin client',
        good: {
          sim: { clients: 3, every: 3, real: false },
          shop: {
            en: 'The table has only a plate. The kitchen does all the cooking, and it is fast. Every table gets the same good dosa.',
            ta: 'Table la plate mattum thaan. Samayal ellam kitchen paathukum, adhuvum fast-a. Ella table-kum adhe nalla dosa.',
          },
          computer: {
            en: 'The phone only shows the answer. The server does all the work, and it is fast. Every phone gets the same good answer.',
            ta: 'Phone badhil-a kaata mattum seiyum. Vela ellam server paathukum, adhuvum fast-a. Ella phone-kum adhe nalla badhil.',
          },
        },
        bad: {
          sim: { clients: 3, every: 1.2, travel: 3.2, real: false },
          shop: {
            en: 'It is raining, and the way to the kitchen is slow. The table can make nothing by itself. So each time everyone waits for the waiter.',
            ta: 'Mazhai peyyudhu, kitchen-ku pogura vazhi slow. Table la irukuravangalaala edhuvum seiya mudiyadhu. So ovvoru thadavaiyum waiter-kaga ellarum wait pannuranga.',
          },
          computer: {
            en: 'The internet is slow today. The phone can do nothing by itself. So each time everyone waits for the answer to come.',
            ta: 'Innaiku internet slow. Phone-ala adhuva edhuvum seiya mudiyadhu. So ovvoru thadavaiyum badhil vara ellarum wait pannuranga.',
          },
        },
        gain: {
          shop: { en: 'A table needs nothing special. To change the recipe, you change it only in the kitchen.', ta: 'Table la edhuvum special-a thevai illa. Recipe-a maathanum na, kitchen la mattum maathina podhum.' },
          computer: { en: 'A cheap phone is enough. To change something, you change it only on the server.', ta: 'Vilai kammiyana phone-e podhum. Edhavadhu maathanum na, server la mattum maathina podhum.' },
        },
        cost: {
          shop: { en: 'You must wait for the waiter for every small thing.', ta: 'Chinna chinna vishayathukum waiter-kaga wait pannanum.' },
          computer: { en: 'It needs good internet all the time, and the server has a lot of work.', ta: 'Eppovum nalla internet venum, server-kum vela romba adhigam.' },
        },
        when: {
          shop: { en: 'The work is hard, and every plate must be the same.', ta: 'Vela kashtam, ella plate-um ore madhiri irukanum na.' },
          computer: { en: 'The work is heavy, or the data must stay on the server.', ta: 'Vela romba periyadhu, illana data server laye irukanum na.' },
        },
        real: {
          shop: { en: 'A hotel where the waiter brings everything to your table.', ta: 'Waiter ellathaiyum table-ke kondu vandhu kudukura hotel.' },
          computer: { en: 'Watching a cricket score page, or an exam result page.', ta: 'Match odum bodhu score paakuradhu, illana exam result vandhudha nu paakuradhu.' },
        },
      },
      {
        id: 'thick', name: 'Your table does the work', tech: 'Thick client (fat client)',
        good: {
          sim: { clients: 3, every: 2, alone: true, kit: true, real: false, events: [{ at: 5, off: 0 }] },
          shop: {
            en: 'The kitchen sends batter to each table once. After that each table cooks for itself. Then the kitchen closes, and the tables still make dosas.',
            ta: 'Kitchen ovvoru table-kum oru thadava maavu anuppum. Apram ovvoru table laiyum avangale suduvanga. Kitchen close aana apramum, table la dosa ready aagitte irukum.',
          },
          computer: {
            en: 'The server sends the program to each phone once. After that each phone works for itself. Then the server stops, and the phones still work.',
            ta: 'Server ovvoru phone-kum oru thadava program anuppum. Apram ovvoru phone-um adhuve vela seiyum. Server ninna apramum, phone ellam vela seiyum.',
          },
        },
        bad: {
          sim: { clients: 3, every: 2, alone: true, kit: true, real: false, speeds: [1, 0.18, 1] },
          shop: {
            en: 'Table 2 got a very small stove today. The kitchen cannot help, because each table cooks for itself. So Table 2 waits a very long time for each dosa.',
            ta: 'Innaiku Table 2 la romba chinna aduppu. Ovvoru table-um avangale samaikuradhala, kitchen help panna mudiyadhu. So Table 2 la ovvoru dosa-kum romba neram wait pannanum.',
          },
          computer: {
            en: 'Phone 2 is old and weak. The server cannot help, because each phone works for itself. So Phone 2 needs a very long time for each answer.',
            ta: 'Phone 2 romba pazhasu, weak-um kooda. Ovvoru phone-um adhuve vela seiyuradhala, server help panna mudiyadhu. So Phone 2 la ovvoru badhilukum romba neram aagudhu.',
          },
        },
        gain: {
          shop: { en: 'You do not wait for the waiter, and the kitchen has little to do.', ta: 'Waiter-kaga wait panna vendam, kitchen-kum vela kammi.' },
          computer: { en: 'It can work without the internet, and the server has little to do.', ta: 'Internet illama kooda vela seiyum, server-kum vela kammi.' },
        },
        cost: {
          shop: { en: 'Each table needs a good stove. When the recipe changes, every table must learn it.', ta: 'Ovvoru table laiyum nalla aduppu venum. Recipe maarina, ella table-kum solli tharanum.' },
          computer: { en: 'Each phone must be strong enough. When the program changes, every phone needs the update.', ta: 'Ovvoru phone-um strong-a irukanum. Program maarina, ella phone laiyum update pannanum.' },
        },
        when: {
          shop: { en: 'People want to cook at the table, and they have time.', ta: 'Table laye samaika aasai, neramum iruku na.' },
          computer: { en: 'It must react at once, or it must work without the internet.', ta: 'Udane react aaganum, illana internet illamalum vela seiyanum na.' },
        },
        real: {
          shop: { en: 'A barbecue restaurant, where the fire is on your own table.', ta: 'Barbecue hotel. Aduppu un table laye irukum.' },
          computer: { en: 'A game on your phone, or a photo editor on your laptop.', ta: 'Phone la irukura game, illana laptop la irukura photo editor.' },
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
