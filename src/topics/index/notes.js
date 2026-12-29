// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.

// One full file for each type. The ids and names match types.js.
const each = (file, notes) => [
  ['sorted', 'Notebook in order'], ['hash', 'Numbered drawers'], ['words', 'List of words'],
  ['clustered', 'The shelf itself in order'], ['composite', 'Writer first, then price'], ['covering', 'The answer in the notebook'],
].map(([id, name]) => ({ id, name, file: file(id), notes: notes(id) }))

// What the page asks for.
const wanted = {
  sorted: { line: '{ from: 40, to: 60 }', en: 'We want all books from ₹40 to ₹60.', ta: '₹40 la irundhu ₹60 varaikum irukura book ellam venum.' },
  hash: { line: "{ title: 'Kite' }", en: 'We know the full title, so we want exactly this one.', ta: 'Mulu title theriyum, so correct-a adhu mattum venum.' },
  words: { line: "{ word: 'rain' }", en: 'We know only one word from the story.', ta: 'Kadhai la irundhu oru vaarthai mattum thaan theriyum.' },
  clustered: { line: "{ first: 'F', before: 'K' }", en: 'We want the titles that start with F, G, H, I or J. The list starts at F and stops before K.', ta: 'F, G, H, I, J la aarambikura title venum. List F la aarambichu, K-ku munnadi ninnudum.' },
  composite: { line: "{ writer: 'Meena', upto: 80 }", en: 'We ask for two things together: the writer, and the highest price.', ta: 'Rendu vishayam onna kekkarom: writer, apram evlo vilai varaikum nu.' },
  covering: { line: "{ title: 'Kite' }", en: 'We show only the title and the price. So the index alone can answer this.', ta: 'Title-um price-um mattum thaan kaaturom. So index mattume badhil solla mudiyum.' },
}
const calls = {
  js: { line: 'new URLSearchParams(search)', en: 'This writes what we want into the address, after the question mark. The page never says which index to use.', ta: 'Namma ketadha idhu address la question mark-ku apram ezhudhum. Endha index nu page eppavum solladhu.' },
  ng: { line: "'/api/books', { params }", en: 'Angular writes what we want into the address. It is the same address as in JavaScript.', ta: 'Namma ketadha Angular address la ezhudhum. JavaScript la irukura adhe address thaan.' },
}

// The line that must fit the index.
const fits = {
  sorted: { line: 'WHERE price BETWEEN $1 AND $2', en: 'All prices between two values. The index has the prices in order, so it reads one short piece.', ta: 'Rendu value-ku naduvula irukura price ellam. Index la price order la iruku, so oru chinna part-a mattum padikum.' },
  hash: { line: 'WHERE title = $1', en: 'Only “is equal to” can use a hash index. With “bigger than” it would not help.', ta: '“Is equal to” mattum thaan hash index-a use pannum. “Bigger than” na adhu udhavadhu.' },
  words: { line: "to_tsvector('english', text) @@", en: 'This cuts the text into words and looks for ours. It must be written just like in the index.', ta: 'Idhu text-a vaarthai vaarthai-a pirichu, namma vaarthai-a thedum. Index la ezhudhuna maariye inga-yum ezhudhanum.' },
  clustered: { line: 'WHERE title >= $1 AND title < $2', en: 'From one letter up to another. With < the second letter, K, stays out. These rows lie close together, so few pages are read.', ta: 'Oru letter la irundhu innoru letter varaikum. < potta, rendavadhu letter K seraadhu. Indha row ellam pakkathula iruku, so konja page thaan padikum.' },
  composite: { line: 'WHERE writer = $1 AND price <= $2', en: 'The writer comes first, as in the index. Without the writer, the index would help little or not at all.', ta: 'Index la irukura maari writer thaan mudhalla. Writer illana, index romba kammiya thaan udhavum, illana udhavave udhavadhu.' },
  covering: { line: 'SELECT title, price FROM books', en: 'Only two columns, and the index has both. If we wrote SELECT *, the database would read the table too.', ta: 'Rendu column thaan, rendume index la iruku. SELECT * nu ezhudhuna, database table-aiyum padikanum.' },
}
const outside = {
  js: { line: 'process.env.DATABASE_URL', en: 'The address and the password come from outside. So they are never saved together with the code.', ta: 'Address-um password-um veliya irundhu varum. So code kooda adhu save aagave aagadhu.' },
  cs: { line: 'app.Configuration["DATABASE_URL"]', en: 'The address and the password come from outside, not from the code.', ta: 'Address-um password-um veliya irundhu varum, code la irundhu illa.' },
}
const values = {
  js: { sorted: '[from, to],', hash: '[title],', words: '[word],', clustered: '[first, before],', composite: '[writer, upto],', covering: '[title],' },
  cs: { sorted: 'AddWithValue(from)', hash: 'AddWithValue(title)', words: 'AddWithValue(word)', clustered: 'AddWithValue(first)', composite: 'AddWithValue(writer)', covering: 'AddWithValue(title)' },
}
const apart = { en: 'What we ask for is sent apart from the command. So nobody can hide a command inside it.', ta: 'Ketadhu command kooda serama thaniya pogum. So yaarum adhukulla oru command-a olichu anuppa mudiyadhu.' }

const make = {
  sorted: { line: 'CREATE INDEX CONCURRENTLY books_price', en: 'This builds the list of prices. We name no type, so it is a B-tree. CONCURRENTLY lets people go on saving while it is built.', ta: 'Idhu price list-a build pannum. Type edhuvum sollala, so adhu B-tree. CONCURRENTLY irundha, build aagum bodhum mathavanga save pannalam.' },
  hash: { line: 'USING hash (title)', en: 'USING hash asks for the numbered drawers instead of a B-tree.', ta: 'USING hash potta, B-tree-ku badhila numbered drawers kidaikum.' },
  words: { line: "USING gin (to_tsvector('english', text))", en: 'GIN is the list of words. to_tsvector cuts the text into words, and “trains” becomes “train”.', ta: 'GIN thaan vaarthai list. to_tsvector text-a vaarthai-a pirikum, “trains” na “train” aagidum.' },
  clustered: { line: 'CLUSTER books USING books_title', en: 'PostgreSQL puts the rows in order only once, and new rows are not sorted in. MySQL keeps the rows in order of the primary key all the time.', ta: 'PostgreSQL row-a oru thadava mattum thaan order pannum, pudhu row order la seraadhu. MySQL eppavume primary key order la row-a vechurukum.' },
  composite: { line: 'ON books (writer, price)', en: 'Two columns in one index. The first one is the one that we always know.', ta: 'Ore index la rendu column. Eppavum theriyura column thaan mudhalla.' },
  covering: { line: 'INCLUDE (price)', en: 'INCLUDE carries the price along beside the title. Nobody can search by it here, but it can be read.', ta: 'INCLUDE na title pakkathula price-um kooda varum. Inga adha vechu theda mudiyadhu, aana padikalam.' },
}
const count = { line: 'ANALYZE books', en: 'PostgreSQL counts what is in the table. With these numbers it guesses if the index is worth it.', ta: 'Table la enna iruku nu PostgreSQL ennum. Andha number vechu thaan index use aaguma nu adhu guess pannum.' }
const tidy = { line: 'VACUUM ANALYZE books', en: 'If this is not done from time to time, PostgreSQL must still look into the table for many rows.', ta: 'Idha appappo pannalana, neraya row-ku PostgreSQL marubadiyum table-a paakanum.' }
const proof = { line: 'EXPLAIN SELECT', en: 'EXPLAIN shows the plan and does not run the query. “Seq Scan” means the whole table is read. In a very small table that is normal.', ta: 'EXPLAIN plan-a mattum kaatum, query-a run pannadhu. “Seq Scan” na mulu table-aiyum padikudhu nu artham. Romba chinna table la adhu normal.' }

export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Small part',
    about: {
      en: 'The frontend never sees an index. It only feels it, because the answer comes quickly. The page is the same for every type. Only what we ask for is different.',
      ta: 'Frontend index-a paakave paakadhu. Badhil seekiram varum bodhu thaan adhu theriyum. Ella type-kum page onnu thaan. Enna kekkarom nradhu mattum vera.',
    },
    samples: [
      {
        name: 'JavaScript', comment: '//',
        variants: each((id) => `frontend.${id}.js`, (id) => [
          calls.js,
          { line: 'list.replaceChildren(', en: 'Each book that came becomes one line on the page.', ta: 'Vandha ovvoru book-um page la oru line aagum.' },
          { ...wanted[id], line: `showBooks(${wanted[id].line}` },
        ]),
      },
      {
        name: 'Angular', comment: '//',
        variants: each((id) => `frontend.${id}.angular.ts`, (id) => [
          { line: '@for (book of books()', en: 'One line on the page for each book that came.', ta: 'Vandha ovvoru book-kum page la oru line.' },
          { ...wanted[id], line: `const params = ${wanted[id].line}` },
          calls.ng,
        ]),
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Important part',
    about: {
      en: 'The backend writes the question for the database. It never names the index. But the question must fit the index, or the whole table is read. Look at the WHERE line and compare.',
      ta: 'Database-ku kelvi ezhudhuradhu backend thaan. Adhu index per-a sollave solladhu. Aana kelvi index-ku porundhanum, illana mulu table-aiyum padikum. WHERE line-a compare panni paaru.',
    },
    samples: [
      { name: 'Node.js', comment: '//', variants: each((id) => `backend.${id}.mjs`, (id) => [outside.js, fits[id], { line: values.js[id], ...apart }]) },
      { name: 'C#', comment: '//', variants: each((id) => `backend.${id}.cs`, (id) => [outside.cs, fits[id], { line: values.cs[id], ...apart }]) },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Mainly used here',
    about: {
      en: 'Here the index is made. On a live system this must be done with care, because building it is work for the database. In many teams the backend people write this file, and it runs with a new release.',
      ta: 'Index-a create pannuradhu inga thaan. Live system la idha paathu pannanum, yaen na build pannuradhu database-ku oru vela. Neraya team la backend aalunga idha ezhudhuvanga, pudhu release kooda idhu run aagum.',
    },
    samples: [
      { name: 'PostgreSQL', comment: '--', variants: each((id) => `devops.${id}.sql`, (id) => [make[id], id === 'covering' ? tidy : count, proof]) },
      {
        name: 'Docker Compose', file: 'devops.compose.yaml', comment: '#',
        notes: [
          { line: '- log_min_duration_statement=500', en: 'Every query that takes half a second or longer is written down. Look at these first, and then check if an index would help.', ta: 'Arai second, illana adhuku mela aagura ella query-um ezhudhi vekkapadum. Mudhalla idha paaru, apram index udhavuma nu check pannu.' },
          { line: '- auto_explain.log_min_duration=500', en: 'For these slow queries, the plan is written down too. There you see if the whole table was read.', ta: 'Indha slow query-ku plan-um ezhudhi vekkapadum. Mulu table-aiyum padichudha nu anga theriyum.' },
          { line: 'POSTGRES_PASSWORD_FILE', en: 'The password is in its own file, and that file is never saved with the code.', ta: 'Password thaniya oru file la iruku. Andha file code kooda save aagadhu.' },
        ],
      },
    ],
  },
]
