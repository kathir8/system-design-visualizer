// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

export const steps = [
  {
    title: 'Only one word stays in your head',
    shop: {
      en: 'Anjali looks after the songs of a small radio station. There are eight sheets, one for each song. Listeners send her a message, and she answers with the number of their song. A title is easy, because she has a list of all titles in ABC order. But one listener knows only a word from the song: “kite”. The title list does not help. Another song could have this word too, so Anjali reads all eight sheets, from the first to the last. The others wait, and some give up.',
      ta: 'Oru chinna radio station oda paattu ellam Anjali thaan paathukuranga. Ettu sheet iruku, ovvoru paattukum onnu. Radio kekuravanga message anuppuvanga, Anjali andha paattu number-a badhil-a anuppuvanga. Title theriyum na easy, yaen na ella title-um ABC order la oru list la iruku. Aana oruthar-ku paattula irundhu “kite” nu oru vaarthai mattum thaan nyabagam iruku. Title list udhavala. Vera paattulaiyum andha vaarthai irukalam, so Anjali mudhal sheet la irundhu kadaisi varaikum ettaiyum padikuranga. Mathavanga wait pannuranga. Sila peraala innum wait panna mudiyala, radio-va off pannidranga.',
    },
    computer: {
      en: 'An app keeps the texts of eight songs. Such a text is called a document. A title is easy, because there is an index on the titles. But one user knows only a word from the song: “kite”. The index on the titles does not help. Another document could have this word too, so the search program reads all eight, from the first to the last. The other requests wait, and some fail.',
      ta: 'Oru app ettu paattoda text-a vechiruku. Andha maari oru text-ku peru document. Title theriyum na easy, yaen na title mela oru index iruku. Aana oru user-ku paattula irundhu “kite” nu oru vaarthai mattum thaan theriyum. Title index udhavala. Vera document laiyum andha vaarthai irukalam, so search program mudhal document la irundhu kadaisi varaikum ettaiyum padikudhu. Matha request wait pannudhu, sila fail aagudhu.',
    },
  },
  {
    title: 'A book of all the words',
    shop: {
      en: 'Anjali turns it around. She takes sheet after sheet and goes through it word by word. Each new word gets a line in a book, and behind it she writes the number of the song. Songs 1 to 4 are already in the book, and now she does 5 to 8. Then the message “kite” comes. Anjali looks at one line, and there it is: Song 5. She does not open a single sheet.',
      ta: 'Anjali idha appadiye thiruppi podranga. Ovvoru sheet-a eduthu, vaarthai vaarthaiya paakuranga. Pudhu vaarthai vandha, book la adhuku oru line. Adhuku pakkathula paattu number-a ezhudhuranga. Paattu 1 la irundhu 4 varaikum yerkanave book la iruku, ippo 5 la irundhu 8. Apram “kite” nu message varudhu. Anjali ore oru line-a paakuranga, anga iruku: Song 5. Oru sheet kooda thirakala.',
    },
    computer: {
      en: 'The program turns it around. It cuts each document into words. This is called tokenizing. Each new word gets a line in a list, and behind it stand the numbers of the documents that have it. This list is called an inverted index. A document leads you to its words. Here a word leads you to its documents. Now a search for “kite” reads one line, and not a single document.',
      ta: 'Program idha appadiye thiruppi podudhu. Ovvoru document-aiyum vaarthai vaarthaiya vettudhu. Idhuku peru tokenizing. Pudhu vaarthai vandha, list la adhuku oru line. Andha vaarthai endha document la ellam iruku nu pakkathula number irukum. Indha list-ku peru inverted index. Vazhakama document-a thirandha vaarthai kidaikum. Inga vaarthai-a paatha document kidaikum. Ippo “kite” nu thedina oru line mattum padicha podhum, oru document kooda thirakka vendam.',
    },
  },
  {
    title: 'Two words, one song',
    shop: {
      en: 'One listener writes only “rain”. Four songs have this word, and the right one is the third try. The next listener writes “rain moon”. Anjali looks at both lines. Only one number stands behind both words: Song 4. She still has not opened a sheet.',
      ta: 'Oruthar “rain” nu mattum anuppuranga. Naalu paattula andha vaarthai iruku, moonavadhu thadava thaan correct-ana paattu kidaikudhu. Aduthavanga “rain moon” nu anuppuranga. Anjali rendu line-aiyum paakuranga. Rendulaiyum irukura number onne onnu thaan: Song 4. Ippavum oru sheet kooda thirakala.',
    },
    computer: {
      en: 'One user searches only for “rain”. Four documents have this word, and the right one is the third result. The next user searches for “rain moon”. The program reads both lines of the inverted index. Only one number is in both lines: Song 4. It still has not read a document.',
      ta: 'Oru user “rain” nu mattum thedranga. Naalu document la andha vaarthai iruku, correct-anadhu moonavadhu result. Adutha user “rain moon” nu thedranga. Program inverted index la rendu line-aiyum padikudhu. Rendulaiyum irukura number onne onnu thaan: Song 4. Ippavum oru document kooda padikala.',
    },
  },
  {
    title: 'Boats and boat are one word',
    shop: {
      en: 'A listener writes “Boats”. There is no such line in the book, so the listener gets nothing. But Song 7 has it! It stands there as “Boats!”, and “boat” has its own line. “Kite?” with a question mark gets nothing too. So Anjali makes a rule: only small letters, no marks, and no “s” at the end. In the book, two lines become one. She changes every message in the same way. Now “Boats” finds Songs 3 and 7.',
      ta: 'Oruthar “Boats” nu anuppuranga. Book la appadi oru line illa, so avangaluku badhil illa. Aana Song 7 la adhu iruku! Book la adhu “Boats!” nu iruku, “boat”-ku thaniya innoru line. Kelvi kuri pota “Kite?”-kum badhil illa. So Anjali oru rule podranga: chinna ezhuthu mattum, kuri edhuvum vendam, kadaisila “s” vendam. Book la rendu line onnaa aagudhu. Varra message-aiyum adhe maari maathuranga. Ippo “Boats” nu anuppina Song 3-um 7-um kidaikudhu.',
    },
    computer: {
      en: 'A user searches for “Boats”. There is no such line in the index, so the user gets nothing. But Song 7 has it! It stands there as “Boats!”, and “boat” has its own line. “Kite?” with a question mark gets nothing too. So the program gets a rule: only small letters, no marks, and no simple endings such as “s”. In the index, two lines become one. Every search is changed in the same way. This is called text analysis. Now “Boats” finds Songs 3 and 7.',
      ta: 'Oru user “Boats” nu thedranga. Index la appadi oru line illa, so badhil illa. Aana Song 7 la adhu iruku! Index la adhu “Boats!” nu iruku, “boat”-ku thaniya innoru line. Kelvi kuri pota “Kite?”-kum badhil illa. So program-ku oru rule: chinna ezhuthu mattum, kuri edhuvum vendam, “s” maari simple-ana mudivum vendam. Index la rendu line onnaa aagudhu. Thedura vaarthai-aiyum adhe maari maathudhu. Idhuku peru text analysis. Ippo “Boats” nu thedina Song 3-um 7-um kidaikudhu.',
    },
  },
  {
    title: 'The best one first',
    shop: {
      en: 'A listener writes “rain”. Four songs have it, and Anjali answers in the order of the numbers: 1, 2, 4, 6. The listener tries all four, and only the last one is right. So now Anjali also counts. In Song 6 the word “rain” comes three times, in the others only once. So Song 6 is probably more about rain, and she puts it first. The next listener finds it at the first try.',
      ta: 'Oruthar “rain” nu anuppuranga. Naalu paattula adhu iruku, Anjali number order la badhil anuppuranga: 1, 2, 4, 6. Avanga naalaiyum try pannuranga, kadaisi thaan correct. So ippo Anjali count-um pannuranga. Song 6 la “rain” moonu thadava varudhu, mathadhula ore oru thadava. Appo Song 6 thaan rain pathi adhigama irukum nu adha mudhalla podranga. Aduthavangaluku mudhal thadavaye kidaichududhu.',
    },
    computer: {
      en: 'A user searches for “rain”. Four documents have it, and the results come in the order of the numbers: 1, 2, 4, 6. The user tries all four, and only the last one is right. So now the program also counts. In Song 6 the word “rain” comes three times, in the others only once. This gives Song 6 the most points, and points are called a score. Putting the best score first is called ranking. The next user finds it at the first try.',
      ta: 'Oru user “rain” nu thedranga. Naalu document la adhu iruku, result number order la varudhu: 1, 2, 4, 6. User naalaiyum try pannuranga, kadaisi thaan correct. So ippo program count-um pannudhu. Song 6 la “rain” moonu thadava varudhu, mathadhula ore oru thadava. So Song 6-ku thaan adhiga point, andha point-ku peru score. Nalla score-a mudhalla podradhuku peru ranking. Adutha user-ku mudhal thadavaye kidaichududhu.',
    },
  },
  {
    title: 'Some words say nothing',
    shop: {
      en: 'This listener writes “the rain”. Anjali counts both words, and now Song 1 is first, because it has “the” four times. That is wrong! Look at the book: “the” stands in every song, so it tells her nothing. Only half of the songs have “rain”, so it tells her more. Anjali makes a new rule. A word counts a lot when few songs have it, and nearly nothing when all songs have it. Song 6 is first again.',
      ta: 'Ivanga “the rain” nu anuppuranga. Anjali rendu vaarthai-aiyum ennuranga, ippo Song 1 mudhalla vandhuduchu, yaen na adhula “the” naalu thadava varudhu. Idhu thappu! Book-a paaru: “the” ella paattulaiyum iruku, so adhu edhuvume sollala. “Rain” paadhi paattula thaan iruku, so adhu konjam adhigama solludhu. Anjali pudhu rule podranga. Konja paattula mattum irukura vaarthai-ku adhiga mathippu, ella paattulaiyum irukuradhuku kitta thatta mathippe illa. Marubadiyum Song 6 mudhalla.',
    },
    computer: {
      en: 'This user searches for “the rain”. The program counts both words, and now Song 1 is first, because it has “the” four times. That is wrong! Look at the index: “the” is in every document, so it says nothing. Only half of the documents have “rain”, so it says more. Now a word counts a lot when few documents have it, and nearly nothing when all have it. Song 6 is first again. Many search engines use a formula with this idea, called BM25. It also looks at how long each document is.',
      ta: 'Indha user “the rain” nu thedranga. Program rendu vaarthai-aiyum ennudhu, ippo Song 1 mudhalla vandhuduchu, yaen na adhula “the” naalu thadava varudhu. Idhu thappu! Index-a paaru: “the” ella document laiyum iruku, so adhu edhuvume sollala. “Rain” paadhi document la thaan iruku, so adhu konjam adhigama solludhu. Ippo konja document la mattum irukura vaarthai-ku adhiga mathippu, ellathulaiyum irukuradhuku kitta thatta mathippe illa. Marubadiyum Song 6 mudhalla. Neraya search engine la indha idea-ku BM25 nu oru formula iruku. Document evlo neelam nu kooda adhu paakum.',
    },
  },
  {
    title: 'Two letters change places',
    shop: {
      en: 'A listener types too fast: “trian”. There is no such line, so the listener gets nothing. Anjali makes one more rule. When a word is not in the book, she looks for one that is nearly the same. From “trian” to “train” it is only one small step, because two letters changed places. So she answers with the songs for “train”. The next one writes “scool”. One letter is missing, and Anjali still finds “school”.',
      ta: 'Oruthar avasarama type pannuranga: “trian”. Appadi oru line illa, so avangaluku badhil illa. Anjali innoru rule podranga. Oru vaarthai book la illa na, kitta thatta adhe maari irukura vaarthai-a theduvanga. “Trian” la irundhu “train”-ku oru chinna step thaan, rendu ezhuthu idam maari iruku. So “train” irukura paatta badhil-a anuppuranga. Aduthavanga “scool” nu anuppuranga. Oru ezhuthu miss aagudhu, aanalum Anjali “school”-a kandupidichuduranga.',
    },
    computer: {
      en: 'A user types too fast: “trian”. There is no such line, so the user gets nothing. The program gets one more rule. When a word is not in the index, it looks for one that is nearly the same. One wrong, missing or extra letter is one small step. Two letters that changed places are one step too. The number of steps is called the edit distance, and such a search is called a fuzzy search. From “trian” to “train” it is one step, and from “scool” to “school” too.',
      ta: 'Oru user avasarama type pannuranga: “trian”. Appadi oru line illa, so badhil illa. Program-ku innoru rule. Oru vaarthai index la illa na, kitta thatta adhe maari irukura vaarthai-a thedum. Oru ezhuthu thappa irundha, miss aana, illa adhigama irundha, adhu oru chinna step. Rendu ezhuthu idam maarinaalum oru step thaan. Evlo step-ngiradhuku peru edit distance, indha maari search-ku peru fuzzy search. “Trian” la irundhu “train”-ku oru step, “scool” la irundhu “school”-kum oru step.',
    },
  },
  {
    title: 'A new song is not in the book yet',
    shop: {
      en: 'A new song comes: Song 9. Its sheet is on the shelf at once, but its words are not in the book yet. A listener writes “drum” and gets nothing, and the song is right there! A little later Anjali goes through the new sheet. It has four different words, so she writes in four lines, and “drum” is a new line. After that, “drum” finds Song 9.',
      ta: 'Oru pudhu paattu varudhu: Song 9. Sheet udane shelf-ku poidudhu, aana adhoda vaarthai innum book la illa. Oruthar “drum” nu anuppuranga, avangaluku badhil illa. Aana paattu anga thaan iruku! Konja neram kazhichu Anjali pudhu sheet-a paakuranga. Adhula naalu vera vera vaarthai, so naalu line la ezhudhuranga, “drum” oru pudhu line. Adhuku apram “drum” nu anuppina Song 9 kidaikudhu.',
    },
    computer: {
      en: 'A new document is saved: Song 9. But its words are not in the index yet. A user searches for “drum” and gets nothing, and the document is right there! A little later the program goes through it. It has four different words, so this means four writes, and “drum” is a new line. After that, “drum” finds Song 9. Many search engines show new documents only after a moment, often about one second. This is called near real-time search.',
      ta: 'Oru pudhu document save aagudhu: Song 9. Aana adhoda vaarthai innum index la illa. Oru user “drum” nu thedranga, badhil illa. Aana document anga thaan iruku! Konja neram kazhichu program adha paakudhu. Adhula naalu vera vera vaarthai, so naalu write, “drum” oru pudhu line. Adhuku apram “drum” nu thedina Song 9 kidaikudhu. Neraya search engine pudhu document-a konja neram kazhichu thaan kaatum, perumbaalum oru second. Idhuku peru near real-time search.',
    },
  },
  {
    title: 'You use this every day',
    shop: {
      en: 'On Sunday evening the radio plays the songs that listeners ask for, and message after message comes. One word, two words, a big letter, a wrong letter: the book of words helps with all of them. Anjali opens no sheet, and nobody has to wait. Look at the answers. The right song is always the first number.',
      ta: 'Sunday saayandhiram kekuravanga virumbura paattu radio la varum, so message mela message varudhu. Oru vaarthai, rendu vaarthai, periya ezhuthu, thappana ezhuthu, ellathukum andha book udhavudhu. Anjali oru sheet kooda thirakala, yaarum wait pannala. Badhil-a paaru. Correct-ana paattu eppavum mudhal number thaan.',
    },
    computer: {
      en: 'You search your mail for “ticket”, and a moment later you see the right mail among thousands. You type “chargar” in a shopping app, and you still get chargers. You look for a recipe with “tomato” in it. Behind such a search box there is often a list of words like this one, and the best answer comes first.',
      ta: 'Un mail la “ticket” nu thedura, aayiram mail-kulla correct-ana mail udane varudhu. Shopping app la “chargar” nu thappa type panna, appavum charger thaan varudhu. Illana “tomato” irukura recipe-a thedura. Indha maari search box-ku pinnadi perumbaalum ippadi oru vaarthai list irukum, nalla badhil mudhalla varum.',
    },
  },
]

export const tryIt = {
  title: 'Now it is your turn',
  shop: {
    en: 'Now you sit at Anjali’s desk. Choose which message comes. At first there is no book of words, so every search takes long. Write the book. Then try “Boats”, “the rain” and “trian”. Which rule does each of them need? Send a new song too. Can you make the right song the first one for every message?',
    ta: 'Ippo Anjali idathula nee ukkaandhuruka. Endha message varanum nu nee select pannu. Mudhalla vaarthai book illa, so ovvoru thadavaiyum romba neram aagum. Book-a ezhudhu. Apram “Boats”, “the rain”, “trian” ellam try pannu. Edhuku endha rule thevai? Oru pudhu paattum anuppu. Ella message-kum correct-ana paattu mudhalla vara vaika mudiyuma?',
  },
  computer: {
    en: 'Now the search program is yours. Choose what the users search for. At first there is no inverted index, so every search takes long. Build the index. Then try “Boats”, “the rain” and “trian”. Which rule does each of them need? Save a new document too. Can you make the right result the first one for every search?',
    ta: 'Ippo search program unnodadhu. User enna thedanum nu nee select pannu. Mudhalla inverted index illa, so ovvoru thadavaiyum romba neram aagum. Index-a build pannu. Apram “Boats”, “the rain”, “trian” ellam try pannu. Edhuku endha rule thevai? Oru pudhu document-um save pannu. Ella search-kum correct-ana result mudhalla vara vaika mudiyuma?',
  },
}

export const recap = {
  line: {
    en: 'Text search cuts every text into words and keeps a list: for each word, the texts that have it. So one word leads straight to the right texts, and the best one comes first.',
    ta: 'Text search ovvoru text-aiyum vaarthai vaarthaiya vetti, oru list vechukum: endha vaarthai endha text la iruku nu. So oru vaarthai podhum, nera correct-ana text-ku poidalam, nalladhu mudhalla varum.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'People remember a word from inside a text, such as a mail, a recipe, a product or a help page. And they want the best answer on top.',
        ta: 'Mail, recipe, product, help page maari oru text kulla irukura vaarthai mattum thaan nyabagam iruku, nalla badhil mela varanum na.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'You always look for one exact value, such as an order number. A normal index is enough for that. With only a few short texts, reading them all is quick too.',
        ta: 'Eppavum order number maari oru correct-ana value thaan thedura na. Adhuku normal index podhum. Konja chinna text mattum irundha, ellathaiyum padichaalum seekiram mudinjudum.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'You find a text by any word inside it, quickly, also with a small spelling mistake. And the best answers come first.',
        ta: 'Kulla irukura endha vaarthai vechum text seekiram kidaikum, chinna spelling mistake irundhaalum. Nalla badhil mudhalla varum.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'One new text means writing in many lines, and the list needs space. New texts can be missing for a moment. And somebody must choose good rules, because no order is right for everybody.',
        ta: 'Oru pudhu text vandha neraya line la ezhudhanum, list-kum edam venum. Pudhu text konja neram kidaikaama pogalam. Rule-a yaaravadhu yosichu podanum, yaen na ellarukum set aagura order nu onnu illa.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'Elasticsearch, OpenSearch and Apache Solr are search engines, and all three are built on Apache Lucene. PostgreSQL, MySQL and SQL Server have text search inside the database.',
        ta: 'Elasticsearch, OpenSearch, Apache Solr moonum search engine, ellame Apache Lucene mela kattinadhu. PostgreSQL, MySQL, SQL Server la database kullaye text search iruku.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'What stands in one line of an inverted index?',
    options: ['A document and its date', 'A word and the documents that have it', 'A title and its place on the shelf'],
    right: 1,
    why: { en: 'It goes from the word to the documents, as in step 2. So one line is enough to find them.', ta: 'Vaarthai la irundhu document-ku kootitu pogum, step 2 la paatha maari. So oru line-a paatha podhum.' },
  },
  {
    q: 'You search for “the mango”. Why does “mango” count much more than “the”?',
    options: ['Few documents have “mango”, but all have “the”', 'It is the longer word', 'It is the second word'],
    right: 0,
    why: { en: 'A word that is everywhere does not help you to choose. That was step 6.', ta: 'Ella edathulaiyum irukura vaarthai, edha edukanum nu solla udhavadhu. Adhu step 6.' },
  },
  {
    q: 'A user searches for “BOATS”, and the index has the line “boat”. When does it work?',
    options: ['Never', 'When the search word is changed by the same rules as the text', 'Only when the user types it again'],
    right: 1,
    why: { en: 'The text and the search must go through the same cleaning, as in step 4. Then both become “boat”.', ta: 'Text-um thedura vaarthai-um ore maari maaranum, step 4 la paatha maari. Appo rendume “boat” aagidum.' },
  },
  {
    q: 'You save a new document, search at once, and do not find it. What is a common reason?',
    options: ['Its words are not in the index yet', 'The document has too many words'],
    right: 0,
    why: { en: 'The document is there, but the index gets its words a moment later, as in step 8.', ta: 'Document iruku, aana adhoda vaarthai index-ku konja neram kazhichu thaan varum, step 8 maari.' },
  },
  {
    q: 'An app always finds an order by its exact number. What is enough?',
    options: ['A fuzzy search', 'A list of all the words in the order', 'A normal index on the order number'],
    right: 2,
    why: { en: 'The number is exact, so nothing has to be cut, cleaned or ranked.', ta: 'Number correct-a theriyum, so vettavo, suththam pannavo, order podavo thevai illa.' },
  },
]
