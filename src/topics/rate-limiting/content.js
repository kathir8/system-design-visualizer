// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    title: 'One shop sends tin after tin',
    shop: {
      en: 'Families bring their rice to Bhaskar’s mill. Children carry the tins there, the mill grinds the rice, and the flour rolls down a ramp to the house. Three homes send a few tins, and all goes well. Then Vicky, who sells snacks, sends one orange tin after another. The line grows, and most of it is his. Usha and Joseph still send only a few tins, but now they wait longer and longer.',
      ta: 'Ellarum arisiya Bhaskar oda maavu mill-ku kudukuranga. Pasanga tin-a eduthutu poranga, mill araikudhu, maavu oru sarivula urundu veetuku varudhu. Moonu veedum konjam tin thaan anuppudhu, ellam nalla pogudhu. Apram snacks vikkura Vicky, orange tin-a onnu pinnadi onna anuppitte irukanga. Line perusa aagudhu, adhula mukkalvaasi avanga tin thaan. Usha-vum Joseph-um innum konjam tin thaan anuppuranga, aana ippo romba neram wait pannuranga.',
    },
    computer: {
      en: 'Three apps use one server. Each app sends requests, and the server works on them one after another and sends the answers back. At first all goes well. Then App 1 gets a small mistake in its code: it asks again and again, without a break. The line grows, and most of it is from App 1. App 2 and App 3 still ask only a little, but now they wait longer and longer.',
      ta: 'Moonu app ore server-a use pannudhu. Ovvoru app-um request anuppum, server onnu pinnadi onna vela senju badhil anuppum. Mudhalla ellam nalla pogudhu. Apram App 1 oda code la oru chinna thappu: break-e illama thirumba thirumba kettutte iruku. Line perusa aagudhu, adhula mukkalvaasi App 1 oda request thaan. App 2, App 3 innum konjama thaan kekudhu, aana ippo romba neram wait pannudhu.',
    },
  },
  {
    title: 'Three tins, until the bell rings',
    shop: {
      en: 'Now Pushpa stands at the gate, before the line. Each family has a board with room for three dots. For each tin that goes in she makes a dot. After three dots, the next tin is sent home. Every 9 seconds the bell rings, and she wipes all the boards. So Vicky gets three tins in for each bell. Usha and Joseph never use up their dots, and the line stays short.',
      ta: 'Ippo Pushpa gate la, line-ku munnadiye nikkuranga. Ovvoru family-kum oru board, adhula moonu pulli-ku thaan idam. Ulla pogura ovvoru tin-kum oru pulli vekkuranga. Moonu pulli aana apram, adutha tin veetuku thirumbi pogum. 9 second-ku oru thadava bell adikum, ella board-aiyum azhichuduvanga. So oru bell-ku Vicky oda moonu tin thaan ulla pogudhu. Usha, Joseph pulli-a mudikave illa, line-um chinnadhave iruku.',
    },
    computer: {
      en: 'Now a small check stands in front of the server. It counts the requests of each app. Three are allowed in 9 seconds. The next one gets an error at once and never comes to the server. After 9 seconds the count starts again at zero. This is called rate limiting: a limit for how often one caller may ask in a set time. The part that counts is the rate limiter. In real life the numbers are bigger, for example 100 in a minute.',
      ta: 'Ippo server-ku munnadi oru chinna check nikkudhu. Ovvoru app oda request-aiyum adhu ennudhu. 9 second la moonu varaikum OK. Adutha request-ku udane error, adhu server kitta pogave pogadhu. 9 second mudinja, count thirumba zero la irundhu aarambikum. Idhuku peru rate limiting: oruthar kurippitta nerathula evlo thadava kekalam nu oru limit. Ennura part peru rate limiter. Nijathula number perusa irukum, example-ku oru nimishathula 100.',
    },
  },
  {
    title: 'A “no” that helps',
    shop: {
      en: 'At first Pushpa only says “No”. So the children from Vicky’s shop come again at once, and again, all for nothing. Then she gives them a yellow slip. It says how many seconds are left until the bell. Vicky reads it, keeps his tins at home, and sends them after the bell. Now only one or two of his tins walk for nothing in each round.',
      ta: 'Mudhalla Pushpa “Illa” nu mattum solluranga. So Vicky kadai pasanga udane thirumba varanga, marubadiyum varanga, ellam waste. Apram avanga oru yellow slip kudukuranga. Bell adika innum ethana second iruku nu adhula irukum. Vicky adha padichu, tin-a veetlaye vechu, bell adicha apram anuppuranga. Ippo oru round la avanga tin onno rendo thaan summa nadakudhu.',
    },
    computer: {
      en: 'At first the limiter only says “No”. So App 1 asks again at once, and again, all for nothing. Then the “no” gets better. It has the number 429, which means “Too Many Requests”. And it has a line called Retry-After, which says how many seconds to wait. A good app reads it, waits, and asks again only then. Now only one or two of its requests are sent for nothing in each round.',
      ta: 'Mudhalla limiter “Illa” nu mattum solludhu. So App 1 udane thirumba kekudhu, marubadiyum kekudhu, ellam waste. Apram andha “illa” konjam better aagudhu. Adhula 429 nu oru number iruku, “Too Many Requests” nu artham. Kooda Retry-After nu oru line, ethana second wait pannanum nu sollum. Nalla app adha padichu, wait pannitu, apram thaan kekum. Ippo oru round la adhoda request onno rendo thaan waste aagudhu.',
    },
  },
  {
    title: 'Who gets a board?',
    shop: {
      en: 'Vicky, Usha and Joseph all live in House 12. One day Pushpa wants less work, so she keeps only one board for the whole house. Vicky’s tins come first and fill it. Then Usha is sent home with her very first tin, and Joseph too. That is not fair. So Pushpa gives each family its own board again. Now Vicky can only fill his own.',
      ta: 'Vicky, Usha, Joseph moonu perum House 12 la thaan irukanga. Oru naal Pushpa vela-va kuraikka, muzhu veetukum ore oru board vekkuranga. Vicky tin mudhalla vandhu adha fill panniduchu. Apram Usha oda mudhal tin-e thirumbi pogudhu, Joseph odadhum thaan. Idhu nyayam illa. So Pushpa thirumba ovvoru family-kum thani board kudukuranga. Ippo Vicky-aala avanga board-a mattum thaan fill panna mudiyum.',
    },
    computer: {
      en: 'All three apps run in one office, and from outside they have the same IP address. One day the limiter counts for each address. App 1 comes first and uses all three. Then App 2 gets a “no” for its very first request, and App 3 too. So the limiter counts for each API key instead, a secret word that says which app is asking. When people log in, count for each user. The address is for those who did not say who they are.',
      ta: 'Moonu app-um ore office la odudhu, veliya irundhu paatha ellathukum ore IP address. Oru naal limiter ovvoru address-kum ennudhu. App 1 mudhalla vandhu moonaiyum use panniduchu. Apram App 2 oda mudhal request-ke “illa”, App 3-kum thaan. So limiter ippo ovvoru API key-kum ennudhu. API key na endha app kekudhu nu sollura oru secret vaarthai. Login pannirundha, ovvoru user-kum ennu. Yaaru nu sollaadhavangaluku thaan address.',
    },
  },
  {
    title: 'Twelve tins around the bell',
    shop: {
      en: 'Deepavali is near, so now six tins are allowed for each bell. Today Vicky’s tins come late, just before the bell. Six go in, and his board is full. The bell rings, Pushpa wipes the boards, and six more go in. No board ever had more than six dots. But twelve orange tins went in within six seconds! The line gets long, and Usha and Joseph must wait behind it too.',
      ta: 'Deepavali kitta vandhuduchu, so ippo oru bell-ku aaru tin varaikum OK. Inaiku Vicky tin late-a, bell adikuradhuku konjam munnadi varudhu. Aaru ulla pogudhu, board full. Bell adikudhu, Pushpa board-a azhikuranga, innum aaru ulla pogudhu. Endha board layum aaru pulli-ku mela varave illa. Aana aaru second-kulla pannendu orange tin ulla poiduchu! Line perusa aagudhu, Usha, Joseph kooda adhuku pinnadi wait pannanum.',
    },
    computer: {
      en: 'It is a busy week, so now six requests are allowed in 9 seconds. Today the requests of App 1 come late, just before the count goes back to zero. Six are allowed. Then a new count starts, and six more are allowed. The count never went over six. But twelve requests went in within six seconds! Counting like this is called a fixed window, and this is its weak edge: for a short time, twice the limit can get in.',
      ta: 'Idhu busy-ana vaaram, so ippo 9 second la aaru request varaikum OK. Inaiku App 1 oda request late-a, count zero aaguradhuku konjam munnadi varudhu. Aaru OK. Pudhu count aarambikudhu, innum aaru OK. Count aara thaandave illa. Aana aaru second-kulla pannendu request ulla poiduchu! Ippadi ennuradhuku peru fixed window. Idhu thaan adhoda weak edge: konja nerathuku, limit-a vida double ulla poga mudiyum.',
    },
  },
  {
    title: 'A coin every few seconds',
    shop: {
      en: 'So Pushpa puts the bell away. Each family gets a cup with three coins, and each tin costs one coin. Every one and a half seconds a new coin falls in, but a cup never holds more than three. Over 9 seconds that is still six. Vicky wants to send his twelve tins again. Three coins are gone at once. After that only one tin goes in for each new coin. The others are sent home, or wait there until there is a coin. Now the line stays short.',
      ta: 'So Pushpa bell-a eduthu vechuduranga. Ovvoru family-kum oru cup, adhula moonu coin. Oru tin-ku oru coin. Onnara second-ku oru thadava pudhu coin vizhum, aana cup la moonuku mela irukadhu. 9 second-ku paatha innum aaru thaan. Vicky thirumba pannendu tin anuppa paakuranga. Moonu coin udane kaali. Apram oru pudhu coin-ku oru tin thaan ulla pogudhu. Mathadhu veetuku thirumbi pogudhu, illana coin vara varaikum veetlaye iruku. Ippo line chinnadhave iruku.',
    },
    computer: {
      en: 'So the limiter counts in another way. Each app has a bucket with three tokens, and each request costs one. Every one and a half seconds a new token comes, but a bucket never holds more than three. Over 9 seconds that is still six. App 1 wants to send its twelve requests again. Three tokens are gone at once. After that only one request goes in for each new token. The others get a 429, or App 1 keeps them until there is a token. This is called a token bucket. A few at once are fine, then only a steady speed.',
      ta: 'So limiter vera maari ennudhu. Ovvoru app-kum oru bucket, adhula moonu token. Oru request-ku oru token. Onnara second-ku oru thadava pudhu token varum, aana bucket la moonuku mela irukadhu. 9 second-ku paatha innum aaru thaan. App 1 thirumba pannendu request anuppa paakudhu. Moonu token udane kaali. Apram oru pudhu token-ku oru request thaan ulla pogudhu. Mathadhuku 429, illana token vara varaikum App 1 adha thaane vechukudhu. Idhuku peru token bucket. Onna konjam vandha paravala, apram ore seerana speed thaan.',
    },
  },
  {
    title: 'Two people at the gate',
    shop: {
      en: 'Kala comes to help Pushpa. They use boards and the bell again, and three tins are allowed. Vicky’s tins go to the two of them in turn. But each of them has her own board, so each lets three in. Together that is six in one round! Then they put up one board for both, and each looks there first. Now it is three again.',
      ta: 'Kala, Pushpa-ku help panna varanga. Thirumba board-um bell-um thaan, moonu tin varaikum OK. Vicky tin mura padi rendu per kittaiyum pogudhu. Aana ovvoruthar kittaiyum thani board, so ovvoruthar-um moonu tin ulla viduranga. Serthu paatha oru round la aaru! Apram rendu perukum serthu ore board vekkuranga, rendu perum mudhalla adha paapanga. Ippo thirumba moonu thaan.',
    },
    computer: {
      en: 'There is so much to do that two limiters work side by side, and they use the fixed window again, with three requests. The requests of App 1 go to them in turn. But each limiter has its own count, so each allows three. Together that is six in one round! Then they share one count, and each looks there first. Now it is three again. The shared count often lives in Redis, a very fast store.',
      ta: 'Vela adhigam, so rendu limiter pakkathu pakkathula odudhu, thirumba fixed window thaan, moonu request varaikum OK. App 1 oda request mura padi rendukum pogudhu. Aana ovvoru limiter-um thaniya ennudhu, so ovvonnum moonu request-a vidudhu. Serthu paatha oru round la aaru! Apram rendum ore count-a share pannudhu, rendum mudhalla adha paakum. Ippo thirumba moonu thaan. Indha shared count mukkalvaasi Redis la irukum, adhu romba fast-ana store.',
    },
  },
  {
    title: 'What if everybody comes?',
    shop: {
      en: 'It is the day before Deepavali. Tins come from three streets, and each tin is from another family. So each board has only one dot. Nobody is over the limit, and nobody is sent home. But the line grows and grows. A limit stops one who takes too much. It does not make the mill faster.',
      ta: 'Naalaiku Deepavali. Moonu street la irundhu tin varudhu, ovvoru tin-um vera vera family odadhu. So ovvoru board layum ore oru pulli thaan. Yaarum limit-a thaandala, yaaraiyum thirupi anuppala. Aana line perusa aagitte pogudhu. Romba adhigama edukura oruthara limit niruthum. Aana mill-a adhu fast aakadhu.',
    },
    computer: {
      en: 'It is a big sale. Requests come from very many users, and each request is from another one. So each count is only one. Nobody is over the limit, and nobody gets an error. But the line grows and grows. A limit for each user does not help when everybody together is too much. That needs load shedding, a later topic. An attack from many addresses, a DDoS, has a topic of its own too.',
      ta: 'Oru periya sale. Romba neraya user kitta irundhu request varudhu, ovvoru request-um vera vera user odadhu. So ovvoru count-um onnu thaan. Yaarum limit-a thaandala, yaarukum error illa. Aana line perusa aagitte pogudhu. Ellarum onna serndhu adhigama vandha, ovvoru user-kum vekkura limit udhavadhu. Adhuku load shedding venum, adhu apram vara topic. Neraya address la irundhu vara attack, adhaavadhu DDoS, adhukum thani topic iruku.',
    },
  },
  {
    title: 'You use this every day',
    shop: {
      en: 'A normal evening, with cups and coins. Vicky reads his slips and waits for the next coin. Usha and Joseph are served quickly, and the line stays short. You know such limits: a ration shop gives each family only so many kilos in a month, and at a wedding you get one sweet, so that there is one for everybody.',
      ta: 'Oru saadharana saayangaalam, cup-um coin-um. Vicky slip-a padichu, adutha coin varaikum wait pannuranga. Usha, Joseph-ku seekiram velai mudiyudhu, line chinnadhave iruku. Indha maari limit unaku theriyum: ration kadai la oru family-ku maasathuku ivlo kilo thaan. Kalyanathula oruthar-ku oru sweet, appo thaan ellarukum kedaikum.',
    },
    computer: {
      en: 'A normal evening, with a token bucket. App 1 reads each 429 and waits for the next token. App 2 and App 3 get quick answers, and the line stays short. You know such limits: “Send the OTP again in 30 seconds”, or “Too many wrong passwords, try later”. And GitHub lets a program that did not log in ask its API only 60 times in an hour.',
      ta: 'Oru saadharana saayangaalam, token bucket oda. App 1 ovvoru 429-aiyum padichu, adutha token varaikum wait pannudhu. App 2, App 3-ku seekiram badhil varudhu, line chinnadhave iruku. Indha maari limit unaku theriyum: “30 second apram OTP thirumba anuppu”, illana “Password romba thadava thappu, apram try pannu”. Login pannaadha oru program, GitHub API kitta oru mani nerathula 60 thadava thaan kekalam.',
    },
  },
]

export const tryIt = {
  title: 'Now it is your turn',
  shop: {
    en: 'Vicky sends tin after tin, and nobody counts yet. Allow one, three or eight tins in each round. Use the bell or the coins. Keep one board for the whole house, or one for each family. And let Vicky read the slip, or not. Which limit helps Usha and Joseph? And which one sends them home?',
    ta: 'Vicky tin mela tin anuppuranga, innum yaarum ennala. Oru round-ku onnu, moonu, illana ettu tin nu limit vei. Bell-a illa coin-a nu select pannu. Muzhu veetukum ore board-a, illa ovvoru family-kum thani board-a nu mudivu pannu. Vicky slip-a padikanuma nu-m nee sollu. Endha limit Usha, Joseph-ku udhavudhu? Edhu avanga tin-a thirupi anuppudhu?',
  },
  computer: {
    en: 'App 1 asks again and again, and nobody counts yet. Allow one, three or eight requests in each round. Use a fixed window or a token bucket. Count for the IP address of the office, or for each API key. And let App 1 read Retry-After, or not. Which limit helps App 2 and App 3? And which one gives them a 429?',
    ta: 'App 1 thirumba thirumba kekudhu, innum yaarum ennala. Oru round-ku onnu, moonu, illana ettu request nu limit vei. Fixed window-a illa token bucket-a nu select pannu. Office oda IP address-ku ennu, illana ovvoru API key-kum ennu. App 1 Retry-After-a padikanuma nu-m nee sollu. Endha limit App 2, App 3-ku udhavudhu? Edhu adhungaluku 429 kudukudhu?',
  },
}

export const recap = {
  line: {
    en: 'Rate limiting counts how often each caller asks, and says a friendly “not now” when it is too often, so that one caller cannot take everything from the others.',
    ta: 'Rate limiting ovvoruthar-um evlo thadava kekuranga nu ennum. Romba adhigam aana, “ippo illa” nu nalla vidhama sollum. So oruthar ellathaiyum eduthutu, mathavangaluku illama panna mudiyadhu.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'Many callers share one server, your API is open to people you do not know, each request costs you money, or somebody could try thousands of passwords.',
        ta: 'Neraya per ore server-a share pannuranga, un API theriyaadhavangalukum open-a iruku, ovvoru request-kum kaasu selavaagudhu, illana yaaravadhu aayiram password try panna mudiyum na.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'Only you and your own few programs use the server, and it is never busy. It is also not the answer when everybody together is too much, because then nobody is over the limit.',
        ta: 'Nee-yum un sondha konjam program-um mattum server-a use pannuringa, adhu busy aagave aagadhu na. Ellarum onna serndhu adhigama vandhaalum idhu badhil illa, yenna appo yaarum limit-a thaanda maatanga.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'One caller with a mistake cannot slow down all the others. Guessing passwords gets very slow. You can plan how much each caller may use.',
        ta: 'Oru caller oda thappaala mathavanga ellarum slow aaga maatanga. Password guess pannuradhu romba slow aagidum. Ovvoruthar-um evlo use pannalam nu nee plan pannalam.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'Every request is counted, and that takes a little time and memory. With many limiters the count must be shared. If the limit is too low, or counts the wrong thing, good callers get a “no”.',
        ta: 'Ovvoru request-aiyum ennanum, adhuku konjam neram-um memory-um venum. Neraya limiter irundha count-a share pannanum. Limit romba kammi-a irundha, illana thappana onna enninaa, nalla caller-ku “illa” nu varum.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'NGINX and Amazon API Gateway can limit before the request comes to your app. ASP.NET Core has a rate limiter inside. Redis is often used for a shared count.',
        ta: 'NGINX, Amazon API Gateway, request un app-ku varuradhuku munnadiye limit pannum. ASP.NET Core kullaye oru rate limiter iruku. Shared count-ku mukkalvaasi Redis use pannuvanga.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'Your app gets a 429 with “Retry-After: 20”. What should it do?',
    options: [
      'Ask again at once, maybe it works now',
      'Wait 20 seconds, then ask again',
    ],
    right: 1,
    why: { en: 'Remember step 3: whoever asks again at once only gets the next “no”.', ta: 'Step 3 nyabagam iruka? Udane thirumba ketta, adutha “illa” thaan varum.' },
  },
  {
    q: 'A whole college uses one IP address. You count for each address. What can happen?',
    options: [
      'One busy student uses up the limit of all the others',
      'Each student has their own limit',
    ],
    right: 0,
    why: { en: 'It is one board for the whole house. Count for each user or API key when you can.', ta: 'Idhu muzhu veetukum ore board maari. Mudinja ovvoru user-kum illana API key-kum ennu.' },
  },
  {
    q: 'Three servers count alone, and each allows 100 in a minute. How many can one caller get in?',
    options: [
      'Up to 300',
      'Never more than 100',
    ],
    right: 0,
    why: { en: 'Each server knows only its own count. One shared count brings it back to 100.', ta: 'Ovvoru server-kum adhoda count mattum thaan theriyum. Ore shared count vecha thirumba 100 aagidum.' },
  },
  {
    q: 'A big sale starts. A million people each ask once. Does a limit for each person help?',
    options: [
      'Yes, the line gets short',
      'No, because nobody is over the limit',
    ],
    right: 1,
    why: { en: 'Each one is fair, but together they are too much. That is a job for other ideas, such as load shedding.', ta: 'Ovvoruthar-um limit-kulla thaan irukanga, aana serthu paatha romba adhigam. Adhuku load shedding maari vera idea venum.' },
  },
]
