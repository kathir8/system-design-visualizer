// Six common types of index, each taught with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
const prices = (from, to) => ({ do: 'PRICES', from, to })
const word = (w) => ({ do: 'WORD', word: w })
const title = (t) => ({ do: 'TITLE', title: t })
const cost = (t) => ({ do: 'COST', title: t })
const letters = (from, to) => ({ do: 'FROM', from, to })
const pair = (writer, to) => ({ do: 'PAIR', writer, to })
const newPrice = (t, price) => ({ do: 'REPRICE', title: t, price })

export const typesIntro = {
  title: 'Not every question needs the same list',
  text: {
    en: 'One list cannot be good for every question. Some people know the exact title. Some want everything between two prices. Some remember only one word. So there are different types. There are also small extras: a unique index refuses the same value twice, and a partial index lists only some of the rows. For places on a map there are special ones too.',
    ta: 'Ella kelvi-kum ore list porundhadhu. Sila peruku correct-ana title theriyum. Sila peruku rendu vilai-ku naduvula irukuradhu ellam venum. Sila peruku oru vaarthai mattum thaan nyabagam iruku. Adhanala thaan vera vera type. Chinna extra-vum iruku: unique index ore value-a rendu thadava vidaadhu, partial index sila row-a mattum list pannum. Map la edam thedavum special-a iruku.',
  },
}

export const typeGroups = [
  {
    title: 'How do you want to search?',
    types: [
      {
        id: 'sorted', name: 'Notebook in order', tech: 'B-tree index',
        good: {
          sim: { rate: 0.3, notebooks: ['prices'], show: 'price', asks: [prices(40, 60), prices(120, 130), prices(90, 110), prices(10, 30), prices(150, 160)] },
          shop: {
            en: 'This notebook has the prices in order. Someone asks for all books from ₹40 to ₹60. Nila goes to ₹40 and just reads on until ₹60. All the lines that fit stand one after the other.',
            ta: 'Indha notebook la vilai ellam order la iruku. Oruthar “₹40 la irundhu ₹60 varaikum irukura book ellam” nu kekkuranga. Nila ₹40-ku poitu, ₹60 varaikum appadiye padichutte poranga. Venum-ngira line ellam pakkathula pakkathula iruku.',
          },
          computer: {
            en: 'This index has the prices in order. A request asks for all rows from ₹40 to ₹60. The database goes to ₹40 and just reads on until ₹60. All the entries that fit stand one after the other.',
            ta: 'Indha index la price ellam order la iruku. Oru request ₹40 la irundhu ₹60 varaikum irukura row-a kekkudhu. Database ₹40-ku poitu, ₹60 varaikum appadiye padikudhu. Venum-ngira entry ellam pakkathula pakkathula iruku.',
          },
        },
        bad: {
          sim: { rate: 0.21, notebooks: ['titles'], asks: ['oat', 'oon', 'er'].map((end) => ({ do: 'ENDS', end })) },
          shop: {
            en: 'Someone knows only the end of a title: “It ends with oat.” The notebook is in order of the first letter, so it does not help. Nila looks at all twenty books on the shelf.',
            ta: 'Oruthar-ku title oda kadaisi mattum thaan theriyum: “oat nu mudiyum”. Notebook mudhal letter order la iruku, so adhu udhavala. Nila shelf la irukura irubadhu book-aiyum paakuranga.',
          },
          computer: {
            en: 'A request knows only the end of a title: “It ends with oat.” The index is in order of the first letter, so the database cannot jump to the right entry. Here it reads all twenty rows of the table.',
            ta: 'Oru request-ku title oda kadaisi mattum thaan theriyum: “oat nu mudiyum”. Index mudhal letter order la iruku, so database nera correct-ana entry-ku poga mudiyadhu. Inga adhu table oda irubadhu row-aiyum padikudhu.',
          },
        },
        gain: {
          shop: { en: 'It helps with one title, with everything between two prices, and with putting books in order.', ta: 'Oru title-kum udhavum, rendu vilai-ku naduvula irukura ellathukum udhavum, book-a order-a adukavum udhavum.' },
          computer: { en: 'It helps with one value, with everything between two values, and with sorting. Most databases use it when you do not choose.', ta: 'Oru value-kum udhavum, rendu value-ku naduvula irukuradhukum udhavum, sort pannavum udhavum. Nee edhuvum sollalana mukkalvaasi database idha thaan podum.' },
        },
        cost: {
          shop: { en: 'You must know how the word begins. And each new book must be written in the right line, not just at the end.', ta: 'Vaarthai eppadi aarambikudhu nu theriyanum. Pudhu book vandha, kadaisila illa, correct-ana edathula ezhudhanum.' },
          computer: { en: 'You must know how the value begins. And each new row must go to the right place in the index.', ta: 'Value eppadi aarambikudhu nu theriyanum. Pudhu row vandha, index la adhuku correct-ana edathula thaan pogum.' },
        },
        when: {
          shop: { en: 'You are not sure which one to take. This one helps with the most questions.', ta: 'Edhu edukuradhu nu theriyala na. Neraya kelvi-ku idhu thaan udhavum.' },
          computer: { en: 'You search for a value, for a range or for the newest rows. Start with this one.', ta: 'Oru value, oru range, illana pudhusa vandha row thedura na. Idhula irundhu aarambi.' },
        },
        real: {
          shop: { en: 'A dictionary. You open it near the letter, and then you read on to the word.', ta: 'Dictionary. Andha letter pakkathula thirandhu, apram vaarthai varaikum padichutte porom.' },
          computer: { en: 'A shopping app, when you choose “₹500 to ₹1000”. Or your bank app, when it shows the payments of last week.', ta: 'Online shopping la “₹500 to ₹1000” nu select pannum bodhu. Illana bank app la pona vaara payment ellam paakum bodhu.' },
        },
      },
      {
        id: 'hash', name: 'Numbered drawers', tech: 'Hash index',
        good: {
          sim: { rate: 0.7, notebooks: ['drawers'] },
          shop: {
            en: 'Nila has eight small drawers with cards. A fixed rule turns each title into a drawer number. For Kite, the rule always gives the same drawer. So Nila opens only that one, reads the place on the card, and takes the book.',
            ta: 'Nila kitta card pota ettu chinna drawer iruku. Oru fixed rule ovvoru title-aiyum oru drawer number-a maathum. Kite-ku eppavum adhe drawer thaan varum. So Nila adha mattum thirandhu, card la edatha paathu, book-a edukuranga.',
          },
          computer: {
            en: 'This index has eight small groups, called buckets. A fixed rule, the hash function, turns each title into a bucket number. For Kite it is always the same bucket. So the database reads only that one, and then the row.',
            ta: 'Indha index la bucket nu ettu chinna group iruku. Hash function nu oru fixed rule ovvoru title-aiyum bucket number-a maathum. Kite-ku eppavum adhe bucket thaan. So database adha mattum padichutu, apram andha row-a padikum.',
          },
        },
        bad: {
          sim: { rate: 0.21, notebooks: ['drawers'], asks: [letters('A', 'C'), letters('K', 'M'), letters('F', 'G'), letters('R', 'T')] },
          shop: {
            en: 'Now someone wants all titles from A to C. The rule needs one full title, and the drawers are not in ABC order. So the drawers stay closed, and Nila looks at all twenty books.',
            ta: 'Ippo oruthar A la irundhu C varaikum irukura title ellam kekkuranga. Rule-ku oru mulu title venum, drawer-um ABC order la illa. So drawer ellam moodiye iruku, Nila irubadhu book-aiyum paakuranga.',
          },
          computer: {
            en: 'Now a request wants all titles from A to C. The hash function needs one full title, and the buckets are not in ABC order. So the index is not used, and the database reads all twenty rows.',
            ta: 'Ippo oru request A la irundhu C varaikum irukura title ellam kekkudhu. Hash function-ku oru mulu title venum, bucket-um ABC order la illa. So index use aagala, database irubadhu row-aiyum padikudhu.',
          },
        },
        gain: {
          shop: { en: 'One look into one drawer is enough, and it does not matter how many books there are.', ta: 'Oru drawer la oru paarvai podhum. Evlo book irundhalum adhe thaan.' },
          computer: { en: 'One value is found in about one step. The entries can also be small, even for long values.', ta: 'Oru value-a kitta thatta oru step la kandupidikum. Value neelama irundhalum entry chinnadha irukalam.' },
        },
        cost: {
          shop: { en: 'It answers only one question: “Is this exact title here?” Nothing in order, and no “from A to C”.', ta: 'Ore oru kelvi-ku thaan badhil: “Indha title appadiye iruka?” Order-um kidaiyadhu, “A to C”-um kidaiyadhu.' },
          computer: { en: 'It works only for “is equal to”. It cannot sort, and it cannot find a range.', ta: '“Is equal to” kelvi-ku mattum thaan use aagum. Sort panna mudiyadhu, range-um thedi edukka mudiyadhu.' },
        },
        when: {
          shop: { en: 'People always know the exact and full title.', ta: 'Vandhavangaluku eppavum correct-ana mulu title theriyum na.' },
          computer: { en: 'You always search for one exact value, such as a long code. If you are not sure, a B-tree is the safer choice.', ta: 'Eppavum oru correct-ana value thaan thedura na, neelamana code maari. Doubt-a irundha B-tree thaan safe.' },
        },
        real: {
          shop: { en: 'The post office. The PIN code on a letter tells at once which box it belongs to.', ta: 'Post office. Letter la irukura PIN code-a paatha odane, adhu endha petti-ku pogum nu theriyum.' },
          computer: { en: 'Looking up one short link or one login code, always by the full code.', ta: 'Oru short link illana oru login code thedum bodhu, eppavum mulu code vechu thaan.' },
        },
      },
      {
        id: 'words', name: 'List of words', tech: 'Full-text index',
        good: {
          sim: { rate: 0.4, notebooks: ['words'], asks: ['rain', 'king', 'train', 'school', 'cake', 'tree'].map(word) },
          shop: {
            en: 'Someone says, “I forgot the title, but there was rain in the story.” Nila has a list of words. Beside each word are the places of all books that have it. One look at the list, and Nila takes only those books.',
            ta: 'Oruthar “Title marandhuduchu, aana kadhai la rain varum” nu solluranga. Nila kitta vaarthai list onnu iruku. Ovvoru vaarthai pakkathulaiyum, adhu irukura book ellathoda edam iruku. List-a oru thadava paathutu, andha book-a mattum edukuranga.',
          },
          computer: {
            en: 'Someone searches for one word that is inside the text. This index is a list of words. Beside each word are all rows that have it. One look at the list, and the database reads only those rows.',
            ta: 'Text kulla irukura oru vaarthai-a yaaro thedranga. Indha index oru vaarthai list. Ovvoru vaarthai pakkathulaiyum, adhu irukura row ellam iruku. List-a oru thadava paathutu, database andha row-a mattum padikum.',
          },
        },
        bad: {
          sim: {
            loop: 24, last: 6, rate: 0.5, write: 0.9, notebooks: ['words'],
            asks: [{ do: 'NEW', title: 'Cat', words: ['bus', 'king', 'rain', 'school', 'tree'] }, word('rain'), { do: 'NEW', title: 'Hill', words: ['cake', 'farm', 'road', 'song', 'train'] }, word('king'), word('cake'), word('tree')],
          },
          shop: {
            en: 'A new book comes, and it has five words from the list. So Nila puts it on the shelf and writes its place beside all five words. That is six places for one book, and the next people wait.',
            ta: 'Oru pudhu book varudhu, adhula list la irukura anju vaarthai iruku. So Nila adha shelf la vechutu, anju vaarthai pakkathulaiyum adhoda edatha ezhudhuranga. Oru book-ku aaru edathula vela, aduthavanga wait pannuranga.',
          },
          computer: {
            en: 'A new row comes, and its text has five words from the list. So the database writes the row, and adds it beside all five words. That is six writes for one row, and the next requests wait.',
            ta: 'Oru pudhu row varudhu, adhoda text la list la irukura anju vaarthai iruku. So database row-a ezhudhitu, anju vaarthai pakkathulaiyum adha serkudhu. Oru row-ku aaru write, adutha request ellam wait pannudhu.',
          },
        },
        gain: {
          shop: { en: 'You find a book by any word inside it, not only by the title.', ta: 'Title mattum illa, kulla irukura endha vaarthai vechum book-a kandupidikalam.' },
          computer: { en: 'You find a row by any word inside a long text. It can also know that “trains” and “train” belong together.', ta: 'Periya text kulla irukura endha vaarthai vechum row kidaikum. “Trains”-um “train”-um onnu nu kooda adhuku theriyalam.' },
        },
        cost: {
          shop: { en: 'The list gets long, and one new book must be written beside many words.', ta: 'List neelama aagidum, oru pudhu book-a neraya vaarthai pakkathula ezhudhanum.' },
          computer: { en: 'It needs a lot of space, and one new text means many small writes.', ta: 'Neraya edam venum, oru pudhu text vandha neraya chinna chinna write.' },
        },
        when: {
          shop: { en: 'People remember a word from the story, but not the title.', ta: 'Kadhai la oru vaarthai nyabagam iruku, aana title marandhuduchu na.' },
          computer: { en: 'Users search inside long texts, such as news, messages or help pages.', ta: 'News, message, help page maari periya text kulla thedanum na.' },
        },
        real: {
          shop: { en: 'The last pages of a school book. Beside each word you find the page numbers.', ta: 'School book oda kadaisi pakkam. Ovvoru vaarthai pakkathulaiyum page number irukum.' },
          computer: { en: 'The search box of a news site or a recipe app.', ta: 'News site illana recipe app la irukura search box.' },
        },
      },
    ],
  },
  {
    title: 'What should be kept together?',
    types: [
      {
        id: 'clustered', name: 'The shelf itself in order', tech: 'Clustered index',
        good: {
          sim: { rate: 0.38, racks: 4, asks: [letters('F', 'J'), letters('A', 'C'), letters('P', 'S'), letters('K', 'N')] },
          shop: {
            en: 'Here the books themselves stand in ABC order, and a board says which rack has which letters. Someone wants all titles from F to J. Nila goes to that rack, and they stand side by side.',
            ta: 'Inga book-e ABC order la nikkudhu, endha rack la endha letter nu oru board sollum. Oruthar F la irundhu J varaikum irukura title ellam kekkuranga. Nila andha rack-ku poranga, ellame pakkathula pakkathula iruku.',
          },
          computer: {
            en: 'Here the rows themselves are kept in order, on pages, and there is no second list. A request wants all titles from F to J. The database goes to that page, and the rows are side by side.',
            ta: 'Inga row-e order la, page page-a iruku, thaniya innoru list illa. Oru request F la irundhu J varaikum irukura title ellam kekkudhu. Database andha page-ku pogudhu, row ellam pakkathula pakkathula iruku.',
          },
        },
        bad: {
          sim: { loop: 18, last: 5, rate: 0.6, write: 1.1, racks: 5, asks: [{ do: 'NEW', title: 'Leaf' }, title('Fish'), title('Moon'), title('Ant'), title('Sun')] },
          shop: {
            en: 'A new book comes: Leaf. It must stand between Lamp and Moon, but that rack is full. So Nila moves half of the books to an empty rack, and corrects the board. Only then is there space, and the next people wait.',
            ta: 'Leaf nu oru pudhu book varudhu. Adhu Lamp-kum Moon-kum naduvula nikkanum, aana andha rack full. So Nila paadhi book-a oru kaali rack-ku maathitu, board-aiyum maathuranga. Apram thaan edam kidaikudhu, aduthavanga wait pannuranga.',
          },
          computer: {
            en: 'A new row comes: Leaf. It must stand between Lamp and Moon, but that page is full. So the database moves half of the rows to an empty page. This is called a page split. Only then is there space, and the next requests wait.',
            ta: 'Leaf nu oru pudhu row varudhu. Adhu Lamp-kum Moon-kum naduvula irukanum, aana andha page full. So database paadhi row-a oru kaali page-ku maathum. Idhuku peru page split. Apram thaan edam kidaikudhu, adutha request ellam wait pannudhu.',
          },
        },
        gain: {
          shop: { en: 'You need no second list, and books that are close in order stand close together.', ta: 'Thaniya list vendam, order la pakkathula irukura book ellam shelf laiyum pakkathulaye irukum.' },
          computer: { en: 'The whole row is there as soon as the place is found, and ranges are very quick.', ta: 'Edam kidaicha odane mulu row-um anga iruku, range-um romba fast.' },
        },
        cost: {
          shop: { en: 'The books can stand in one order only. And a new book in the middle can mean moving others.', ta: 'Book ore oru order la thaan nikka mudiyum. Naduvula pudhu book vandha, mathadha nagathanum.' },
          computer: { en: 'A table can have only one, because the rows can be in one order only. New rows in the middle can split pages.', ta: 'Oru table-ku onnu thaan irukalam, yaen na row ore oru order la thaan irukum. Naduvula pudhu row vandha page split aagalam.' },
        },
        when: {
          shop: { en: 'Nearly everybody asks in the same order, and new books mostly go to the end.', ta: 'Mukkalvaasi per ore order la thaan kekkuranga, pudhu book-um kadaisila thaan serudhu na.' },
          computer: { en: 'Choose a value that grows, such as an order number. MySQL does this by itself with the primary key.', ta: 'Order number maari yeritte pogura value-a eduthuko. MySQL la primary key vechu idhu thaanave nadakum.' },
        },
        real: {
          shop: { en: 'The medicine shop, where the boxes stand on the racks from A to Z.', ta: 'Medical shop. Marundhu box ellam rack la A to Z order la irukum.' },
          computer: { en: 'The messages of one chat, kept in the order of time. Your screen needs many of them together.', ta: 'Oru chat oda message ellam time order la irukum. Un screen-ku adhu neraya onna thevai.' },
        },
      },
      {
        id: 'composite', name: 'Writer first, then price', tech: 'Composite index',
        good: {
          sim: { rate: 0.38, notebooks: ['pairs'], show: 'both', asks: [pair('Meena', 80), pair('Ravi', 30), pair('Anbu', 110), pair('Devi', 70), pair('Kumar', 50)] },
          shop: {
            en: 'This notebook has a page for each writer, and on it the prices in order. Someone wants the books by Meena up to ₹80. Nila opens the page of Meena, and the lines that fit are right on top.',
            ta: 'Indha notebook la ovvoru writer-kum oru page, adhula vilai order la iruku. Oruthar Meena ezhudhina book, ₹80 varaikum kekkuranga. Nila Meena page-a thirakuranga, venum-ngira line ellam mela-ye iruku.',
          },
          computer: {
            en: 'This index is made of two columns: first the writer, then the price. A request wants the rows with Meena up to ₹80. The database goes to Meena, and the entries that fit come first.',
            ta: 'Indha index-ku rendu column: mudhalla writer, apram price. Oru request Meena oda row, ₹80 varaikum kekkudhu. Database Meena-ku pogudhu, venum-ngira entry ellam mudhalla iruku.',
          },
        },
        bad: {
          sim: { rate: 0.21, notebooks: ['pairs'], show: 'both', asks: [50, 40, 60].map((to) => prices(undefined, to)) },
          shop: {
            en: 'Now someone wants every book up to ₹50, and the writer does not matter. But the notebook begins with the writer, so the cheap books are on different pages. It does not help here, and Nila looks at all twenty books.',
            ta: 'Ippo oruthar-ku ₹50 varaikum irukura ella book-um venum, writer yaara irundhalum sari. Aana notebook writer la thaan aarambikudhu, so vilai kammiyana book vera vera page la iruku. Inga adhu udhavala, Nila irubadhu book-aiyum paakuranga.',
          },
          computer: {
            en: 'Now a request wants every row up to ₹50, and the writer does not matter. But the index begins with the writer, so the low prices are in different parts of it. Here the database reads all twenty rows of the table.',
            ta: 'Ippo oru request-ku ₹50 varaikum irukura ella row-um venum, writer yaara irundhalum sari. Aana index writer la thaan aarambikudhu, so kammiyana price vera vera edathula iruku. Inga database table oda irubadhu row-aiyum padikudhu.',
          },
        },
        gain: {
          shop: { en: 'One notebook answers a question with two parts. It also helps when people ask only for the writer.', ta: 'Rendu part irukura kelvi-ku ore notebook podhum. Writer mattum kettaalum adhu udhavum.' },
          computer: { en: 'One index answers a search with two columns. It also helps when only the first column is used.', ta: 'Rendu column vechu thedura-ku ore index podhum. Mudhal column mattum use pannaalum adhu udhavum.' },
        },
        cost: {
          shop: { en: 'The order matters. Without the writer, the notebook is of little use.', ta: 'Edhu mudhalla nu mukkiyam. Writer theriyalana, notebook-aala perusa payan illa.' },
          computer: { en: 'The order of the columns matters. A search that leaves out the first column gets little or no help.', ta: 'Column order mukkiyam. Mudhal column illama thedina, perusa udhavadhu.' },
        },
        when: {
          shop: { en: 'People nearly always ask for both things together.', ta: 'Mukkalvaasi per rendaiyum serthu thaan kekkuranga na.' },
          computer: { en: 'You often search by the same two or three columns. Put the one that you always know first.', ta: 'Adikadi adhe rendu, moonu column vechu thedura na. Eppavum theriyura column-a mudhalla podu.' },
        },
        real: {
          shop: { en: 'The school register. First the class, then the roll number.', ta: 'School register-a yosichu paaru. Mudhalla class theduvom, adhukulla roll number.' },
          computer: { en: 'Train search. First the station and then the date, or your orders in a shopping app, newest first.', ta: 'Train search la mudhalla station, apram date. Illana shopping app la un order ellam, pudhusu mudhalla.' },
        },
      },
      {
        id: 'covering', name: 'The answer in the notebook', tech: 'Covering index',
        good: {
          sim: { rate: 0.8, cover: true, notebooks: ['titles'], show: 'price', asks: ['Kite', 'Queen', 'Goat', 'Lamp', 'Ant', 'Tiger', 'Moon', 'Drum'].map(cost) },
          shop: {
            en: 'Most people ask only, “How much is Kite?” So Nila writes the price beside each title in the notebook. Now the answer is already there, and Nila does not go to the shelf at all.',
            ta: 'Mukkalvaasi per “Kite evlo?” nu mattum thaan kekkuranga. So Nila notebook la ovvoru title pakkathulaiyum vilai-aiyum ezhudhuranga. Ippo badhil anga-ye iruku, shelf-ku pogave vendam.',
          },
          computer: {
            en: 'Most requests ask only for the price of one title. So the index keeps the price beside each title. Now the answer is already there, and the database does not read the table at all.',
            ta: 'Mukkalvaasi request oru title oda price mattum thaan kekkudhu. So index la ovvoru title pakkathulaiyum price-um iruku. Ippo badhil anga-ye iruku, database table-a padikave vendam.',
          },
        },
        bad: {
          sim: {
            rate: 0.67, write: 0.8, cover: true, notebooks: ['titles'], show: 'price',
            asks: [newPrice('Kite', 20), newPrice('Queen', 90), newPrice('Owl', 80), newPrice('Lamp', 50), cost('Kite'), cost('Owl'), newPrice('Kite', 30), newPrice('Queen', 130), newPrice('Owl', 110), newPrice('Lamp', 60), cost('Queen'), cost('Lamp')],
          },
          shop: {
            en: 'It is a sale, and the prices change all day. Each new price must be written in two places: on the book and in the notebook. Without prices in the notebook, one place would be enough. So the others wait longer.',
            ta: 'Sale nadakudhu, naal full-a vilai maaritte iruku. Ovvoru pudhu vilai-aiyum rendu edathula ezhudhanum: book laiyum, notebook laiyum. Notebook la vilai illana, oru edam podhum. So mathavanga innum konjam wait pannuranga.',
          },
          computer: {
            en: 'It is a sale, and the prices change all day. Each new price must be written in two places: in the table and in the index. Without prices in the index, one write would be enough. So the other requests wait longer.',
            ta: 'Sale nadakudhu, naal full-a price maaritte iruku. Ovvoru pudhu price-aiyum rendu edathula ezhudhanum: table laiyum, index laiyum. Index la price illana, oru write podhum. So matha request innum konjam wait pannudhu.',
          },
        },
        gain: {
          shop: { en: 'The way to the shelf is saved for the question that comes most often.', ta: 'Adikadi varra kelvi-ku shelf varaikum poga vendam.' },
          computer: { en: 'The second read, from the index to the table, is saved for the most common question.', ta: 'Adikadi varra kelvi-ku, index la irundhu table-ku pogura rendavadhu read michham.' },
        },
        cost: {
          shop: { en: 'The notebook gets thicker, and what stands in it must be corrected in two places.', ta: 'Notebook thadi aagum, adhula irukuradha rendu edathula maathanum.' },
          computer: { en: 'The index gets bigger, and the extra columns must be written twice.', ta: 'Index perusa aagum, extra column-a rendu thadava ezhudhanum.' },
        },
        when: {
          shop: { en: 'One short question comes all day long, and the answer does not change often.', ta: 'Oru chinna kelvi naal full-a varudhu, badhil adikadi maaradhu na.' },
          computer: { en: 'One question comes very often, needs only one or two columns, and they do not change often.', ta: 'Oru kelvi romba adikadi varudhu, oru rendu column thaan thevai, adhuvum adikadi maaradhu na.' },
        },
        real: {
          shop: { en: 'The menu card. You see the price beside the dish, and nobody has to ask the kitchen.', ta: 'Menu card. Dish pakkathulaye vilai iruku, kitchen la poi kekka vendam.' },
          computer: { en: 'A contact list that shows only the name and the number. The full page opens only when you tap.', ta: 'Contact list la per-um number-um mattum varum. Tap panna thaan mulu page open aagum.' },
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
