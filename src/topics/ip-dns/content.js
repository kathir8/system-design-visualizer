// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

const MARKET = [[11, 'books'], [24, 'cakes'], [42, 'flowers'], [53, 'toys']]
const ANBU = [{ name: 'cakes', no: 24 }]

export const steps = [
  {
    sim: { homes: 3, doors: MARKET, by: 'search', plain: true, every: 2 },
    title: 'A name does not show the way',
    shop: {
      en: 'It is a birthday, and each home wants a cake from Anbu Cakes. People know the name of the shop. But in this big market all the doors look the same, so they knock on one door after another.',
      ta: 'Innaiku birthday, ella veetukum Anbu Cakes la irundhu cake venum. Kadai per theriyum. Aana indha periya market la ella door-um ore madhiri iruku, so ovvoru door-a thatti thatti paakuranga.',
    },
    computer: {
      en: 'You know the name of a website, such as example.com. But a name does not say which computer has it. Imagine that your phone had to ask one computer after another. There are billions of them.',
      ta: 'Oru website per unaku theriyum, example.com madhiri. Aana adhu endha computer la iruku nu per sollaadhu. Un phone ovvoru computer kittayum poi kekkanum nu yosichu paaru. Kodi kanakkula computer iruku.',
    },
  },
  {
    sim: { homes: 3, doors: MARKET, every: 2.6 },
    title: 'Every door gets a number',
    shop: {
      en: 'Now every door in the market has its own number. Anbu Cakes is at Door 24. People who know the number go straight to that door, and they are back soon with the cake.',
      ta: 'Ippo market la ella door-kum oru number iruku. Anbu Cakes Door 24 la iruku. Number therinjavanga nera andha door-ku poi, seekirama cake-oda thirumba varanga.',
    },
    computer: {
      en: 'Computers on the internet are found by a number too. It is called an IP address. The server of example.com has the number 203.0.113.24 in our picture, so each request goes straight to it.',
      ta: 'Internet la computer-aiyum number vechu thaan kandupidikuradhu. Adhu peru IP address. Namma picture la example.com server-oda number 203.0.113.24, so ovvoru request-um nera anga pogudhu.',
    },
  },
  {
    sim: { homes: 3, doors: MARKET, every: 2.6, numbers: [24, 42, 24] },
    title: 'Numbers are hard to remember',
    shop: {
      en: 'Nobody can remember the numbers of a hundred shops. Home 2 mixes it up and goes to Door 42, not Door 24. That is a flower shop. So Home 2 gets nothing, again and again.',
      ta: 'Nooru kadai number-a yaaralaiyum nyabagam vechuka mudiyadhu. Home 2 la irundhu maathi Door 42-ku poranga, Door 24-ku illa. Adhu poo kadai. So Home 2-ku thirumba thirumba onnum kidaikadhu.',
    },
    computer: {
      en: 'Could you remember 203.0.113.24, and one more number like this for every website? Phone 2 has 42 at the end, not 24. That is another computer, so Phone 2 gets nothing from it.',
      ta: '203.0.113.24 unaku nyabagam irukuma? Ovvoru website-kum ippadi oru number? Phone 2 la kadaisi la 24-ku badhila 42 iruku. Adhu vera computer, so Phone 2-ku anga irundhu onnum kidaikadhu.',
    },
  },
  {
    sim: { homes: 2, doors: [[11, 'books'], [24, 'cakes'], [42, 'flowers']], by: 'name', lines: ANBU, board: 'list', every: 0.9 },
    title: 'Ask the enquiry desk',
    shop: {
      en: 'The market opens an enquiry desk. You call the desk and say only the name, Anbu Cakes. The desk says, “Door 24.” Then you go to that door yourself. The desk never brings the cake.',
      ta: 'Market la oru enquiry desk open pannuranga. Nee desk-ku call panni, “Anbu Cakes” nu per mattum sollura. Desk la “Door 24” nu solluvanga. Apram nee thaan andha door-ku poganum. Desk la cake thara maatanga.',
    },
    computer: {
      en: 'This desk is called DNS, the Domain Name System. A name such as example.com is a domain name. Your phone sends the name, and DNS sends back the IP address. Then your phone asks that server itself.',
      ta: 'Indha desk-oda peru DNS, adhavadhu Domain Name System. example.com madhiri per-ku domain name nu solluvanga. Phone per-a anuppum, DNS IP address-a thirumba anuppum. Apram phone-e andha server kitta kekkum.',
    },
  },
  {
    sim: { homes: 2, doors: [[24, 'cakes'], [37, null]], by: 'name', lines: ANBU, chain: true, board: 'steps', every: 2.2 },
    title: 'How does the desk know?',
    shop: {
      en: 'One desk cannot know every shop in the world. So for each call it asks others. The market office says which street to ask. The street office says who keeps the list of Anbu Cakes. That list says, “Door 24.”',
      ta: 'Ulagathula irukura ella kadai-aiyum oru desk-ku theriyadhu. So ovvoru call-kum mathavanga kitta kekkuranga. Endha street-a kekkanum nu market office sollum. Anbu Cakes list yaar kitta iruku nu street office sollum. Andha list la “Door 24” nu irukum.',
    },
    computer: {
      en: 'One computer cannot keep every name in the world. So DNS asks step by step. A root server says who looks after .com. The .com server says who looks after example.com. That last one, the name server, knows the number.',
      ta: 'Ulagathula irukura ella per-aiyum ore computer la vekka mudiyadhu. So DNS step by step-a kekkum. .com-a yaar paathukuranga nu root server sollum. example.com-a yaar paathukuranga nu .com server sollum. Kadaisiya irukura name server-ku thaan number theriyum.',
    },
  },
  {
    sim: { homes: 3, doors: [[24, 'cakes'], [37, null]], by: 'name', lines: ANBU, chain: true, keep: 24, board: 'note', every: 1.4 },
    title: 'The desk writes it down',
    shop: {
      en: 'Asking everyone takes time. So the desk writes the answer in a notebook. The next home that calls gets the number at once. After some time the desk wipes the note, because a shop can move. At the next call it asks again.',
      ta: 'Ellar kittayum kekka neram aagudhu. So desk la badhil-a oru notebook la ezhudhi vechukuranga. Adutha call vandha, udane number solluranga. Konja neram kazhichu adha azhichiduvanga, yaen na kadai edam maaralam. Adutha call vandha, marubadiyum kekkuranga.',
    },
    computer: {
      en: 'DNS keeps the answer for some time. This is called a cache. The next phone gets the number at once. How long it is kept is called the TTL, which means time to live. After that, DNS must ask again for the next phone.',
      ta: 'DNS andha badhil-a konja neram vechukum. Adhu peru cache. Adutha phone-ku udane number kidaikum. Evlo neram vechukanum nu solradhu TTL, adhavadhu time to live. Adhu mudinja apram, adutha phone-kaaga DNS marubadiyum kekkum.',
    },
  },
  {
    sim: { homes: 3, doors: [[24, 'cakes'], [37, null]], by: 'name', lines: ANBU, chain: true, keep: 22, noted: true, board: 'note', every: 1.6, events: [{ at: 7.5, move: ['cakes', 1] }], loop: 45 },
    title: 'The shop moves',
    shop: {
      en: 'Anbu Cakes moves to Door 37 and corrects its own list. But the notebook at the desk still says Door 24. People go there and get nothing. When the note is wiped, the desk asks again at the next call, and everyone finds the shop.',
      ta: 'Anbu Cakes Door 37-ku maaridhu, avanga list-aiyum maathitanga. Aana desk notebook la innum Door 24 thaan iruku. Anga poravangaluku onnum kidaikadhu. Note-a azhicha apram, adutha call vandha desk la marubadiyum kekkuranga, ellarum kadai-a kandupidikuranga.',
    },
    computer: {
      en: 'The website moves to a new server, and the name server has the new number. But the DNS cache still has the old one. Phones go there and get nothing. When the TTL ends, DNS asks again for the next phone, and every phone finds the website.',
      ta: 'Website pudhu server-ku maarudhu, name server la pudhu number iruku. Aana DNS cache la innum pazhaya number thaan. Anga pora phone-ku onnum kidaikadhu. TTL mudinja apram, adutha phone-kaaga DNS marubadiyum kekkum, ella phone-um website-a kandupidikum.',
    },
  },
  {
    sim: { homes: 4, doors: [[11, 'books'], [24, 'cakes'], [42, 'flowers']], by: 'name', wants: ['cakes', 'books', 'flowers', 'cakes'], show: true, board: 'list', written: true, every: 2.4,
      lines: [{ name: 'books', no: 11 }, { name: 'cakes', no: 24 }, { name: 'flowers', no: 42 }] },
    title: 'You use this every day',
    shop: {
      en: 'It is Diwali, and people want cakes, books and flowers. Nobody knows a single door number. Each person says a name, the desk gives the number, and each one reaches the right shop.',
      ta: 'Diwali vandhachu. Cake, book, poo ellam venum. Yaarukum oru door number kooda theriyadhu. Avanga kadai per-a mattum solluranga, desk la number solluranga, ellarum correct-ana kadai-ku poranga.',
    },
    computer: {
      en: 'You type or tap only a name, and DNS finds the number for you before the page opens. It is like the contact list in your phone. You tap “Amma”, and the phone knows which number to call.',
      ta: 'Nee per-a mattum type pannura, illana tap pannura. Page open aagura munnadi DNS unakaga number-a kandupidikum. Phone la irukura contact list madhiri thaan. “Amma” nu tap panna, endha number-ku call pannanum nu phone-ku theriyum.',
    },
  },
]

export const tryIt = {
  sim: { homes: 3, doors: [[24, 'cakes'], [37, null]], by: 'name', lines: ANBU, chain: true, keep: 20, board: 'note', every: 1.8 },
  title: 'Now it is your turn',
  shop: {
    en: 'Move the shop to the other door and watch the notebook. Close the desk. Then tap “A saved number”. Now the homes use Door 24, which they saved last week. Try both again.',
    ta: 'Kadai-a innoru door-ku maathi, notebook-a gavani. Desk-a close pannu. Apram “A saved number” tap pannu. Ippo pona vaaram save panna Door 24-ku thaan ellarum povanga. Rendaiyum marubadiyum try pannu.',
  },
  computer: {
    en: 'Move the website to the other server and watch the cache. Turn DNS off. Then tap “A saved number”. Now the phones use 203.0.113.24, which they saved last week. Try both again.',
    ta: 'Website-a innoru server-ku maathi, cache-a gavani. DNS-a off pannu. Apram “A saved number” tap pannu. Ippo phone ellam pona vaaram save panna 203.0.113.24-a use pannum. Rendaiyum marubadiyum try pannu.',
  },
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  done: 'Reached it',
  lost: 'Got nothing',
  calls: { shop: 'Calls to desk', computer: 'DNS questions' },
  waiting: 'On the way',
  time: 'Time each',
  homes: { shop: 'Homes', computer: 'Phones' },
  on: { shop: 'The desk is open', computer: 'DNS is on' },
  where: { shop: 'Where is Anbu Cakes?', computer: 'Where is the website?' },
  how: { shop: 'What do the homes use?', computer: 'What do the phones use?' },
  name: 'The name',
  number: 'A saved number',
  wipe: { shop: 'Wipe the notebook', computer: 'Clear the cache' },
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  good: say(
    ['The homes say the name, and the desk finds the right door.', 'Veetla irundhu kadai per-a solluranga, desk la correct-ana door-a kandupidikuranga.'],
    ['The phones send the name, and DNS finds the right number.', 'Phone per-a anuppudhu, DNS correct-ana number-a kandupidikudhu.'], true),
  number: say(
    ['The homes use the saved number, Door 24. It works as long as the shop stays there.', 'Save panna number, Door 24, adha use pannuranga. Kadai anga irukura varaikum idhu work aagum.'],
    ['The phones use the saved number. It works as long as the website stays there.', 'Phone save panna number-a use pannudhu. Website anga irukura varaikum idhu work aagum.'], true),
  alone: say(
    ['The desk is closed, but the homes know the number. They still reach the shop.', 'Desk close, aana avangaluku number theriyum. So innum kadai-ku poga mudiyudhu.'],
    ['DNS is off, but the phones know the number. They still reach the website.', 'DNS off, aana phone-ku number theriyum. So innum website-ku poga mudiyudhu.'], true),
  late: say(
    ['People who start now reach the shop. Those who started before can still get nothing, but they try again soon.', 'Ippo kelamburavanga kadai-ku poiduvanga. Munnadiye kelambunavangaluku onnum kidaikama pogalam, aana marubadiyum try pannuvanga.'],
    ['Phones that start now reach the website. Those that started before can still get nothing, but they try again soon.', 'Ippo kekkura phone website-ku poidum. Munnadiye ketta phone-ku onnum kidaikama pogalam, aana marubadiyum try pannum.']),
  old: say(
    ['The notebook still has the old door. People go there and get nothing. Wait until the note is wiped, or wipe it yourself.', 'Notebook la innum pazhaya door thaan iruku. Anga poravangaluku onnum kidaikadhu. Note azhiyura varaikum wait pannu, illana neeye azhichidu.'],
    ['The cache still has the old number. Phones go there and get nothing. Wait until the TTL ends, or clear the cache yourself.', 'Cache la innum pazhaya number thaan iruku. Anga pora phone-ku onnum kidaikadhu. TTL mudiyura varaikum wait pannu, illana neeye clear pannidu.']),
  closed: say(
    ['The desk is closed. The shop is open, but nobody can find its door by the name.', 'Desk close. Kadai open thaan, aana per-a vechu andha door-a yaaralaiyum kandupidika mudiyala.'],
    ['DNS is off. The website works, but no phone can find it by the name.', 'DNS off. Website nalla thaan iruku, aana per-a vechu endha phone-alaiyum adha kandupidika mudiyala.']),
  stuck: say(
    ['The shop is at Door 37 now, but the homes saved Door 24. A saved number does not change by itself, so they get nothing.', 'Kadai ippo Door 37 la iruku, aana avanga save pannadhu Door 24. Save panna number thaanave maaradhu, so onnum kidaikadhu.'],
    ['The website has a new number now, but the phones saved the old one. A saved number does not change by itself, so they get nothing.', 'Website-ku ippo pudhu number, aana phone save pannadhu pazhaya number. Save panna number thaanave maaradhu, so onnum kidaikadhu.']),
}

export const recap = {
  line: {
    en: 'An IP address is the number that shows where a computer is. DNS turns a name that people remember into that number.',
    ta: 'Oru computer enga iruku nu kaatura number thaan IP address. Namaku nyabagam irukura per-a andha number-a maathi tharadhu DNS.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'People must find your website or app by a name, or your server may move to another number later.',
        ta: 'Un website, app-a makkal per vechu kandupidikanum na. Illana un server apram vera number-ku maaralam na.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'You test on your own computer, or two machines in one room always keep the same numbers. Then the number alone is enough.',
        ta: 'Un computer laye test pannura na, illana ore room la irukura rendu machine number maarave maaradhu na. Appo number mattum podhum.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'People remember an easy name. You can move to a new server without telling anyone. One name can also lead to many servers.',
        ta: 'Easy-ana per nyabagam vechuka podhum. Yaar kittayum sollama pudhu server-ku maaralam. Ore per niraya server-ku kootitu pogavum mudiyum.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'The first question takes a little time. A change reaches everyone only after the TTL ends. If DNS stops, people cannot find a website that works well.',
        ta: 'Mudhal kelvi-ku konjam neram aagum. Oru maatram ellarukum poga TTL mudiyanum. DNS ninna, nalla work aagura website-a kooda kandupidika mudiyadhu.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'To keep your names: Cloudflare DNS, Amazon Route 53 and Azure DNS. To answer phones: Google Public DNS and 1.1.1.1. To look up a name yourself: nslookup and dig.',
        ta: 'Un per-ellam vechuka: Cloudflare DNS, Amazon Route 53, Azure DNS. Phone-ku badhil solla: Google Public DNS, 1.1.1.1. Neeye oru per-a thedi paaka: nslookup, dig.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'You type example.com. What does DNS send back?',
    options: ['The page', 'The IP address of the server', 'The password of the website'],
    right: 1,
    why: { en: 'DNS only tells the number, like the desk in step 4. The page comes from the server.', ta: 'DNS number mattum thaan sollum, step 4 la paatha desk madhiri. Page server la irundhu varum.' },
  },
  {
    q: 'A website moved to a new server an hour ago. Some people still reach the old one. Why?',
    options: ['An old answer is still in a DNS cache', 'Their phones are too slow'],
    right: 0,
    why: { en: 'The notebook still has the old number. It is wiped when the TTL ends.', ta: 'Notebook la innum pazhaya number iruku. TTL mudinja adhu azhinjidum.' },
  },
  {
    q: 'DNS stops working, but the website is fine. What happens?',
    options: ['Nothing, every page still opens', 'The website is deleted', 'Most people cannot find it by its name'],
    right: 2,
    why: { en: 'The shop is open, but nobody tells the door number. Only those who still have the number can go.', ta: 'Kadai open thaan, aana door number solla yaarum illa. Number vechurukuravanga mattum thaan poga mudiyum.' },
  },
  {
    q: 'Your laptop at home has the address 192.168.1.5. Can a friend in another city use this number to open it?',
    options: ['Yes, every number works everywhere', 'No, it works only inside your home network'],
    right: 1,
    why: { en: 'It is a private address, like Room 5 inside a building. Many homes use the same number.', ta: 'Adhu private address, building-kulla irukura Room 5 madhiri. Niraya veetla ore number irukum.' },
  },
]
