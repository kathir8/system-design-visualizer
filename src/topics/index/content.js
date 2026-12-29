// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English.
// Change any line here without touching the animation code.

const ask = {
  title: (title) => ({ do: 'TITLE', title }),
  writer: (writer) => ({ do: 'WRITER', writer }),
  add: (title) => ({ do: 'NEW', title }),
}

export const steps = [
  {
    sim: { books: 5, rate: 0.4 },
    title: 'Five books, no problem',
    shop: {
      en: 'Nila opens a small shop for old books. Each place on the shelf has a few copies of one book, in the order they came. There are only five. The same title could stand in two places, so Nila looks at all five each time. That takes only a moment.',
      ta: 'Nila pazhaya book vikkura oru chinna kadai open pannuranga. Shelf la ovvoru edathulaiyum ore book oda sila copy iruku, ellam vandha order la. Motham anju thaan. Ore title rendu edathula irukalam, so ovvoru thadavaiyum Nila anjaiyum paakuranga. Adhuku konja neram thaan aagum.',
    },
    computer: {
      en: 'An app keeps five books in a table. When someone searches for a title, the database reads all five rows, one after the other. With so few rows, that is quick.',
      ta: 'Oru app anju book-a oru table la vechiruku. Yaaravadhu title thedina, database anju row-aiyum onnu onna padikum. Konja row thaan, so adhu fast-a mudinjudum.',
    },
  },
  {
    sim: { rate: 0.5, patience: 8 },
    title: 'Twenty books, a long line',
    shop: {
      en: 'The shop grows. Now there are twenty books, still in the order they came. For every person, Nila must look at all twenty. The line gets long, and some people give up and leave.',
      ta: 'Kadai valarudhu. Ippo irubadhu book, innum vandha order la thaan iruku. Ovvoruthar-kum Nila irubadhaiyum paakanum. Line perusa aagudhu, sila per kaduppu aagi kelambidranga.',
    },
    computer: {
      en: 'The table grows too. For every request, the database must read every row. This is called a full table scan. A real app can have millions of rows. The requests pile up, and some fail.',
      ta: 'Table-um valarudhu. Ovvoru request-kum database ella row-aiyum padikanum. Idhuku peru full table scan. Unmaiyana app la kodi kanakkula row irukum. Request serndhutte pogudhu, sila fail aagudhu.',
    },
  },
  {
    sim: { rate: 0.5, make: { at: 0, id: 'titles' }, making: 5 },
    title: 'A small notebook in ABC order',
    shop: {
      en: 'Nila writes a small notebook. It has every title in ABC order, and beside each title its place on the shelf. Now Nila finds the title in the notebook and goes straight to that place. The line is gone.',
      ta: 'Nila oru chinna notebook ezhudhuranga. Adhula ella title-um ABC order la iruku, pakkathula shelf la adhu endha edam nu iruku. Ippo title-a notebook la paathutu, nera andha edathuku poranga. Line-e illa.',
    },
    computer: {
      en: 'Such a notebook is called an index. It is a small extra list with the titles in order, and each title points to its row. The table itself stays as it is. The database opens the index by itself when it helps.',
      ta: 'Indha notebook-ku peru index. Title ellam order la irukura oru chinna extra list, ovvoru title-um adhoda row-a kaatum. Table appadiye thaan irukum. Index udhavum na, database thaanave adha use pannikum.',
    },
  },
  {
    sim: { rate: 0.17, look: 1.1, travel: 1, notebooks: ['titles'], closed: true },
    title: 'Three looks are enough',
    shop: {
      en: 'Now watch it slowly. The front page says which letters are on which page. Nila opens only that page and finds the title with its place. Then Nila takes the book from the shelf. That makes three looks, and the other pages stay closed.',
      ta: 'Ippo adha medhuva paaru. Endha letter endha page la nu mudhal page sollum. Nila andha oru page mattum thaan paakuranga, title-um edamum anga kidaikudhu. Apram shelf la irundhu book-a edukuranga. Moonu paarvai podhum, matha page ellam thodave illa.',
    },
    computer: {
      en: 'Most indexes are built like this. The first page points to the next pages, and they point to the rows. This is called a B-tree. Even with millions of rows, only a few pages are read on the way.',
      ta: 'Mukkalvaasi index ippadi thaan irukum. Mudhal page adutha page-a kaatum, adhu row-a kaatum. Idhuku peru B-tree. Kodi row irundhalum, vazhila konja page thaan padikanum.',
    },
  },
  {
    sim: { loop: 34, rate: 0.17, notebooks: ['titles'], shut: ['titles'], make: { at: 13, id: 'writers' }, show: 'writer', asks: ['Meena', 'Anbu', 'Ravi', 'Devi', 'Kumar'].map(ask.writer) },
    title: 'The notebook helps with one question only',
    shop: {
      en: 'Now people ask for all books by one writer. The notebook has only titles, so it is no help, and Nila looks at all twenty again. Then Nila writes a second notebook, with the writers. After that, it is quick again.',
      ta: 'Ippo “Indha writer oda book ellam kudunga” nu kekkuranga. Notebook la title mattum thaan iruku, so adhu udhavala. Nila marubadiyum irubadhaiyum paakuranga. Apram writer-ku nu innoru notebook ezhudhuranga. Adhuku apram marubadiyum fast.',
    },
    computer: {
      en: 'An index helps only with the column it is made for. A search by writer cannot use the index on titles, so the database reads the whole table. A second index, on the writer column, makes it quick again.',
      ta: 'Endha column-ku index pottomo, adhuku mattum thaan adhu udhavum. Writer vechu thedina title index use aagadhu, so database mulu table-aiyum padikum. Writer column-ku innoru index potta, marubadiyum fast.',
    },
  },
  {
    sim: { loop: 24, last: 8, rate: 0.65, write: 0.9, notebooks: ['titles', 'writers'], show: 'writer', asks: [ask.add('Cat'), ask.title('Owl'), ask.add('Hill'), ask.title('Fish'), ask.add('Milk'), ask.title('Sun'), ask.add('Rain'), ask.title('Kite')] },
    title: 'Every new book means more writing',
    shop: {
      en: 'But notebooks are not free. When a new book comes, Nila puts it on the shelf, and must write it in both notebooks too. That is three places for one book, and the next people wait.',
      ta: 'Aana notebook summa varadhu. Pudhu book vandha, Nila adha shelf la vekkanum, rendu notebook laiyum ezhudhanum. Oru book-ku moonu edathula vela, adhu varaikum aduthavanga wait pannuranga.',
    },
    computer: {
      en: 'Each index is one more list that must stay correct. One new row now means three writes: one in the table and one in each index. So an index makes reading quick, but writing slower. It also needs space.',
      ta: 'Ovvoru index-um correct-a vechuka vendiya innoru list. Oru pudhu row vandha moonu write: table la onnu, ovvoru index laiyum onnu. So index irundha padikuradhu fast, ezhudhuradhu slow. Adhuku edamum venum.',
    },
  },
  {
    sim: { loop: 30, last: 4, rate: 0.15, compare: true, notebooks: ['kinds'], show: 'kind', asks: [{ do: 'KIND', kind: 'Story' }] },
    title: 'Sometimes the notebook stays closed',
    shop: {
      en: 'Nila tries a notebook with the kinds of books. Fourteen of the twenty are story books, and someone wants them all. With the notebook, Nila goes back and forth, and that makes 28 looks. One walk along the shelf needs only twenty. So for the next people, the notebook stays closed.',
      ta: 'Nila book oda vagai vechu oru notebook ezhudhi paakuranga. Irubadhu book la padhinaalu story book. Oruthar adhu ellame kekkuranga. Notebook-a paathu paathu edutha, Nila angayum ingayum poganum, motham 28 paarvai. Shelf-a oru thadava nadandhu paatha irubadhu thaan. So aduthavangaluku Nila notebook-a thirakave illa.',
    },
    computer: {
      en: 'This index is on the kind of book. When a question fits most of the rows, an index does not help. Going back and forth between the index and the table is slower than reading the table once. So the database makes a guess first, and then often does not use the index.',
      ta: 'Indha index book oda vagai mela iruku. Oru kelvi-ku mukkalvaasi row badhil-a vandha, index udhavadhu. Index-kum table-kum maathi maathi pona, table-a oru thadava padikuradha vida slow. So database munnadiye oru guess pannum, apram index-a use pannama vittudum.',
    },
  },
  {
    sim: { rate: 1.05, look: 0.17, travel: 2.4, notebooks: ['titles', 'writers'], show: 'writer', asks: [ask.title('Kite'), ask.writer('Ravi'), ask.title('Queen'), ask.title('Goat'), ask.writer('Devi'), ask.title('Tiger'), ask.title('Lamp'), ask.writer('Meena'), ask.title('Ant')] },
    title: 'You use this every day',
    shop: {
      en: 'It is June, and school opens next week. The whole town comes to Nila. Some ask for a title, and some ask for a writer. One of the two notebooks always shows the way, so the line stays short.',
      ta: 'June maasam, adutha vaaram school open. Oorey Nila kadai-ku varudhu. Sila per title kekkuranga, sila per writer per solluranga. Rendu notebook la edhavadhu onnu vazhi kaatum, so line chinnadhaave iruku.',
    },
    computer: {
      en: 'Think of exam results day. Very many students type their roll number, and all the marks are in one big table. An index on the roll number leads the database straight to your row. So your marks come quickly.',
      ta: 'Exam results day-a yosichu paaru. Latcha kanakkula students roll number type pannuranga, ella mark-um ore periya table la iruku. Roll number-ku index irundha, database nera un row-ku poidum. So un mark seekiram varudhu.',
    },
  },
]

export const tryIt = {
  sim: { trying: true, rate: 0.5, write: 0.85, patience: 9, notebooks: ['titles'], show: 'writer' },
  title: 'Now it is your turn',
  shop: {
    en: 'This time the shop is yours. Choose what the people want. For an exchange, each place has only one book. It goes, and another takes its place. Write a notebook, or throw it away. Then let more people come. Which notebook helps, and when is it too much?',
    ta: 'Indha thadava kadai unnudhu. Vandhavangaluku enna venum nu nee mudivu pannu. Exchange na, ovvoru edathulaiyum oru book mattum thaan. Adhu poidum, adhe edathula innoru book varum. Notebook ezhudhu, illana thooki podu. Apram koottatha kootu. Endha notebook udhavudhu, eppo adhu thevai illa nu paaru.',
  },
  computer: {
    en: 'This time the database is yours. Choose what the requests want. A change gives a row a new title and a new writer. Create an index, or remove it. Then send more requests. Which index helps, and when is it too much?',
    ta: 'Indha thadava database unnudhu. Request-ku enna venum nu nee mudivu pannu. Change na, oru row-ku pudhu title-um pudhu writer-um varum. Index create pannu, illana eduthudu. Apram neraya request anuppu. Endha index udhavudhu, eppo adhu thevai illa nu paaru.',
  },
}

// Names of the numbers and controls. Always English. Some follow the Shop / Computer view.
export const labels = {
  answered: { shop: 'Helped', computer: 'Answered' },
  waiting: 'Waiting',
  left: { shop: 'Gave up', computer: 'Failed' },
  looks: 'Places to look',
  writes: 'Places to write',
  time: 'Time each',
  want: { shop: 'What do the people want?', computer: 'What do the requests want?' },
  questions: { TITLE: 'A title', WRITER: 'A writer', SWAP: { shop: 'An exchange', computer: 'A change' } },
  notebooks: { shop: 'Notebooks', computer: 'Indexes' },
  books: { titles: 'Titles', writers: 'Writers' },
  crowd: { shop: 'Crowd', computer: 'Requests' },
  perSecond: 'each second',
}

// Live messages in "Try it yourself", for each view. `ok` ones are green, the others are red.
const say = (shop, computer, ok) => ({ ok, shop: { en: shop[0], ta: shop[1] }, computer: { en: computer[0], ta: computer[1] } })
export const moods = {
  quick: say(
    ['The notebook shows the way, so only a few looks are needed.', 'Notebook vazhi kaatudhu, so konja paarvai podhum.'],
    ['The index shows the way, so only a few reads are needed.', 'Index vazhi kaatudhu, so konja read podhum.'], true),
  fewPeople: say(
    ['Nila looks at all twenty books for each person. It works, because only a few people come.', 'Ovvoruthar-kum Nila irubadhu book-aiyum paakuranga. Konja per thaan varanga, so samaalikalam.'],
    ['The database reads all twenty rows for each request. It works, because only a few requests come.', 'Ovvoru request-kum database irubadhu row-aiyum padikudhu. Konja request thaan varudhu, so samaalikudhu.'], true),
  noBook: say(
    ['There is no notebook, so Nila looks at all twenty books for each person. The line grows. Write a notebook.', 'Notebook illa, so ovvoruthar-kum Nila irubadhu book-aiyum paakuranga. Line perusa aagudhu. Oru notebook ezhudhu.'],
    ['There is no index, so the database reads all twenty rows for each request. The line grows. Create an index.', 'Index illa, so ovvoru request-kum database irubadhu row-aiyum padikudhu. Line perusa aagudhu. Oru index create pannu.']),
  wrongBook: say(
    ['There is a notebook, but it does not fit this question. So Nila looks at all twenty books. Write the other notebook.', 'Notebook iruku, aana indha kelvi-ku adhu porundhala. So Nila irubadhu book-aiyum paakuranga. Innoru notebook-a ezhudhu.'],
    ['There is an index, but it does not fit this question. So the database reads all twenty rows. Create the other index.', 'Index iruku, aana indha kelvi-ku adhu porundhala. So database irubadhu row-aiyum padikudhu. Innoru index-a create pannu.']),
  making: say(
    ['Nila is writing the notebook. This is work too, so everybody waits a little.', 'Nila notebook ezhudhuranga. Idhuvum vela thaan, so ellarum konjam wait pannuranga.'],
    ['The database is building the index. This is work too, so the requests wait a little.', 'Database index-a build pannudhu. Idhuvum vela thaan, so request ellam konjam wait pannudhu.'], true),
  crowd: say(
    ['Each person is quick now, but the crowd is too big for one shop desk. Make the crowd smaller.', 'Ovvoruthar-kum seekiram mudiyudhu, aana kadai la oru desk-ku indha koottam romba adhigam. Koottatha kammi pannu.'],
    ['Each request is quick now, but there are too many for one database. Send fewer.', 'Ovvoru request-um seekiram mudiyudhu, aana oru database-ku idhu romba adhigam. Kammiya anuppu.']),
  writeOnce: say(
    ['There is no notebook, so each exchange means writing in one place only.', 'Notebook edhuvum illa, so oru book maathina ore oru edathula thaan vela.'],
    ['There is no index, so each change is only one write.', 'Index edhuvum illa, so ovvoru change-kum ore oru write thaan.'], true),
  writeSome: say(
    ['Each exchange must be written in every notebook too. The desk still manages it.', 'Oru book maathina, ella notebook laiyum adha maathanum. Desk innum samaalikudhu.'],
    ['Title and writer change together here, so every index must be corrected too. The database still manages it.', 'Inga title-um writer-um onna maarudhu, so ella index-aiyum maathanum. Database innum samaalikudhu.'], true),
  writeMany: say(
    ['Every notebook makes each exchange longer, and now the line grows. Throw a notebook away, or make the crowd smaller.', 'Ovvoru notebook-um velaya adhigam aakudhu, ippo line perusa aagudhu. Oru notebook-a thooki podu, illana koottatha kammi pannu.'],
    ['Title and writer change together here. So every index makes each change longer, and now the line grows. Remove an index, or send fewer requests.', 'Inga title-um writer-um onna maarudhu. So ovvoru index-um velaya adhigam aakudhu, ippo line perusa aagudhu. Oru index-a eduthudu, illana request-a kammiya anuppu.']),
  line: say(
    ['There is a line now, but the work is quick enough for this crowd.', 'Ippo line iruku, aana indha koottathuku vela podhumana alavuku fast-a nadakudhu.'],
    ['Some requests are waiting now, but the work is quick enough for them.', 'Ippo sila request wait pannudhu, aana adhuku vela podhumana alavuku fast-a nadakudhu.'], true),
  late: say(
    ['Some people waited too long and gave up, or will give up soon.', 'Sila per romba neram wait panni kelambitanga, illana seekiram kelambiduvanga.'],
    ['Some requests waited too long and failed, or will fail soon.', 'Sila request romba neram wait panni fail aayiduchu, illana seekiram fail aagidum.']),
}

export const recap = {
  line: {
    en: 'An index is a small extra list in good order. It leads straight to the right row, so the database does not have to read the whole table.',
    ta: 'Index na nalla order la irukura oru chinna extra list. Adhu nera correct-ana row-ku kootitu pogum, so mulu table-aiyum padikka vendam.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'The table is big, and you often search or sort by the same column, and each search needs only a few rows.',
        ta: 'Table perusa iruku, adhe column vechu thaan adikadi thedura illana sort pannura, ovvoru thadavaiyum konja row mattum thaan venum na.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'The table is small, or most rows fit the question, or the column is almost never used in a search.',
        ta: 'Table chinnadhu, illana mukkalvaasi row badhil-a varudhu, illana andha column vechu yaarum thedave maatanga na.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'Finding a row stays quick, even when the table gets very big. Sorting can be quicker too, because the list is already in order.',
        ta: 'Table evlo perusa aanaalum, oru row-a thedi edukuradhu fast-a irukum. List already order la irukuradhala, sort pannuradhum seekiram mudiyalam.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'Every new, changed or deleted row can mean work in the indexes too. They need space. An index that nobody uses only costs.',
        ta: 'Oru row-a serthaalum, maathinaalum, azhichaalum, index laiyum vela irukalam. Adhuku edamum venum. Yaarum use pannadha index verum selavu thaan.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'PostgreSQL, MySQL, SQL Server and MongoDB all have indexes. For words in long texts, many people use Elasticsearch.',
        ta: 'PostgreSQL, MySQL, SQL Server, MongoDB ellathulaiyum index iruku. Periya text la word theda, neraya per Elasticsearch use pannuranga.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'A table has an index on title. You search by writer. What happens?',
    options: ['The index on title finds it quickly', 'The database reads the whole table', 'The search is not allowed'],
    right: 1,
    why: { en: 'The titles are in order, but the writers are not. So this index does not help, as in step 5.', ta: 'Title thaan order la iruku, writer illa. So indha index udhavadhu, step 5 la paatha maari.' },
  },
  {
    q: 'You add five indexes to one table. What gets slower?',
    options: ['Saving a new row', 'Finding one row by its title'],
    right: 0,
    why: { en: 'The new row must be written in the table and in all five indexes.', ta: 'Pudhu row-a table laiyum ezhudhanum, anju index laiyum ezhudhanum.' },
  },
  {
    q: 'Almost all rows have the value “yes”. You ask for all of them. What is quickest?',
    options: ['Look up each row in an index', 'Create a second index', 'Read the table once'],
    right: 2,
    why: { en: 'Nearly every row is needed. Going back and forth is more work than one walk, as in step 7.', ta: 'Kitta thatta ella row-um venum. Maathi maathi poradha vida oru thadava padikuradhu easy, step 7 maari.' },
  },
  {
    q: 'Why is a B-tree index quick, even in a very big table?',
    options: ['It keeps a copy of every row on the first page', 'Each page leads to the right next page, so few pages are read'],
    right: 1,
    why: { en: 'The first page tells you which page to open next. All the others stay closed.', ta: 'Aduthu endha page-a thirakanum nu mudhal page sollidum. Matha page ellam thodave vendam.' },
  },
]
