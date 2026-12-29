// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.

// One full file for each type. The ids and names match types.js.
const postgres = {
  dirty: [
    { line: 'BEGIN ISOLATION LEVEL READ UNCOMMITTED', en: 'The level is written at the start of the transaction. MySQL and SQL Server really offer this one. PostgreSQL only takes the name.', ta: 'Transaction aarambathula level-a ezhudhanum. MySQL, SQL Server la idhu unmaiya iruku. PostgreSQL per-a mattum yethukum.' },
    { line: 'ANALYZE accounts', en: 'PostgreSQL looks at a part of the table and remembers about how big it is.', ta: 'PostgreSQL table oda oru paguthiya paathu, adhu kitta thatta evlo perusu nu nyabagam vechukum.' },
    { line: 'SELECT reltuples::bigint', en: 'This reads the remembered number. It is quick, even in a very big table, and it is only nearly right.', ta: 'Nyabagam vecha number-a idhu padikum. Romba periya table la kooda idhu fast, aana kitta thatta thaan correct.' },
  ],
  committed: [
    { line: 'SHOW default_transaction_isolation', en: 'This shows which level is used when you do not choose one.', ta: 'Nee edhuvum choose pannalana endha level use aagum nu idhu kaatum.' },
    { line: "balance - 30 WHERE name = 'Ravi'", en: 'We do not read the balance first and save a result. The database subtracts by itself, so no update gets lost here.', ta: 'Balance-a mudhalla padichu, result-a namma save pannala. Database-e kazhichukum, so inga endha update-um tholaiyadhu.' },
    { line: 'SELECT sum(balance)', en: 'One question for the whole sum. So it cannot see half of a payment.', ta: 'Motha kootuthogaikum ore kelvi. So oru payment-a paadhiya paaka mudiyadhu.' },
  ],
  photo: [
    { line: 'BEGIN ISOLATION LEVEL REPEATABLE READ', en: 'REPEATABLE READ gives the snapshot. READ ONLY says that we change nothing.', ta: 'REPEATABLE READ snapshot-a kudukum. READ ONLY na namma edhaiyum maatha maattom nu artham.' },
    { line: 'SELECT name, balance', en: 'With the first question, the snapshot is taken.', ta: 'Mudhal kelvi oda snapshot edukapadum.' },
    { line: 'SELECT sum(balance)', en: 'The same snapshot again. So the list and the sum always fit together.', ta: 'Marubadi adhe snapshot. So list-um motham-um eppavum porundhum.' },
  ],
  serial: [
    { line: 'BEGIN ISOLATION LEVEL SERIALIZABLE', en: 'The strictest level. PostgreSQL watches who reads and changes what.', ta: 'Romba strict-ana level. Yaar edha padikuranga, edha maathuranga nu PostgreSQL gavanikum.' },
    { line: ">= 160", en: 'The rule over two rows: 160 now, so that 100 is left after the payment.', ta: 'Rendu row serndha rule: ippo 160 irundha thaan, payment-ku apram 100 meedhi irukum.' },
    { line: 'Error 40001', en: 'Here nobody waits. If two get in each other’s way, one of them gets this error. Your code must run it again.', ta: 'Inga yaarum wait panna maatanga. Rendum onnukonnu kurukka vandha, onnuku indha error varum. Un code adha marubadi run pannanum.' },
  ],
  lock: [
    { line: "SET LOCAL lock_timeout = '5s'", en: 'This is only for this transaction. Without it, we could wait very long.', ta: 'Idhu indha transaction-ku mattum. Idhu illana romba neram wait panna vendi varalam.' },
    { line: 'ORDER BY name', en: 'Everybody locks the rows in the same order. So one payment may wait for the other, but two of them never wait for each other. That would be a deadlock.', ta: 'Ellarum ore order la row-a lock pannuvanga. So oru payment innonnukaga wait pannalam, aana rendume onnukonnu wait pannadhu. Apdi nadandha adhu deadlock.' },
    { line: 'FOR UPDATE', en: 'This is the padlock. It is opened by the commit or by a rollback.', ta: 'Idhu thaan poottu. Commit illana rollback aagum bodhu adhu thirakkum.' },
  ],
  version: [
    { line: 'ADD COLUMN IF NOT EXISTS version', en: 'Each row gets a number that goes up with every change.', ta: 'Ovvoru row-kum oru number kidaikum. Ovvoru maatrathukum adhu onnu koodum.' },
    { line: 'AND version = 1', en: 'We save only if nobody has changed the row since we read it.', ta: 'Namma padicha apram yaarum row-a maathala na mattum thaan save aagum.' },
    { line: 'RAISE EXCEPTION', en: 'If a row was changed, this error undoes everything in this block. Then we read again.', ta: 'Oru row maari irundha, indha error block la irukura ellathaiyum undo pannidum. Apram namma marubadi padikanum.' },
  ],
}
const names = { dirty: 'Look at every slip', committed: 'Only stamped slips', photo: 'A photo of the book', serial: 'As if one by one', lock: 'Hold the number', version: 'Check before the stamp' }

export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Small part',
    about: {
      en: 'The frontend never makes the transaction. It sends one request for the whole payment, not one for each number. And it tells people honestly what happened.',
      ta: 'Frontend transaction-a pannadhu. Mulu payment-kum ore request anuppum, ovvoru number-kum thaniya illa. Enna nadandhuchu nu unmaiya sollum.',
    },
    samples: [
      {
        name: 'JavaScript', file: 'frontend.js', comment: '//',
        notes: [
          { line: 'button.disabled = true', en: 'The button is off while we wait. So nobody pays twice by pressing twice.', ta: 'Namma wait pannum bodhu button off. So rendu thadava amukki rendu thadava pay panna mudiyadhu.' },
          { line: 'response.status === 409', en: '409 means that the server said no. Everything was undone, so nothing was changed.', ta: '409 na server mudiyadhu nu solliduchu. Ellam undo aayiduchu, so edhuvum maarala.' },
          { line: 'We do not know if it worked', en: 'No answer does not mean that it failed. Maybe the commit was done, and only the answer got lost.', ta: 'Badhil varala na fail aayiduchu nu artham illa. Commit aagi, badhil mattum tholanju poirukalam.' },
        ],
      },
      {
        name: 'Angular', file: 'frontend.angular.ts', comment: '//',
        notes: [
          { line: '[disabled]="waiting()"', en: 'The button is off while we wait. So nobody pays twice by pressing twice.', ta: 'Namma wait pannum bodhu button off. So rendu thadava amukki rendu thadava pay panna mudiyadhu.' },
          { line: "post('/api/payments', payment)", en: 'One request for the whole payment. The server makes one transaction out of it.', ta: 'Mulu payment-kum ore request. Server adha oru transaction-a maathum.' },
          { line: 'We do not know if it worked', en: 'No answer does not mean that it failed. Maybe the commit was done, and only the answer got lost.', ta: 'Badhil varala na fail aayiduchu nu artham illa. Commit aagi, badhil mattum tholanju poirukalam.' },
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Mainly used here',
    about: {
      en: 'The backend decides where a transaction begins and where it ends. Both samples run without installing anything more. Node.js has the database SQLite inside. .NET has none, so the C# sample does the same work with a file. In a real C# project, a database does this for you.',
      ta: 'Transaction enga aarambikum, enga mudiyum nu backend thaan mudivu pannum. Rendu sample-um vera edhuvum install pannama odum. Node.js kulla SQLite database iruku. .NET kulla database illa, so C# sample adhe vela-ya oru file vechu pannudhu. Unmaiyana C# project la idha database paathukum.',
    },
    samples: [
      {
        name: 'Node.js', file: 'backend.mjs', comment: '//',
        notes: [
          { line: "db.exec('BEGIN IMMEDIATE')", en: 'Here the transaction begins. IMMEDIATE takes the lock at once, so only one can write at a time.', ta: 'Transaction inga aarambikudhu. IMMEDIATE udane lock edukum, so ore nerathula onnu mattum thaan ezhudha mudiyum.' },
          { line: "db.exec('COMMIT')", en: 'Only now both changes count. Before this line, nobody else can see them.', ta: 'Ippo thaan rendu change-um kanakku. Indha line-ku munnadi vera yaaralaiyum adha paaka mudiyadhu.' },
          { line: "db.exec('ROLLBACK')", en: 'If anything goes wrong, both changes are undone. Also when the balance would go below zero.', ta: 'Edhavadhu thappa pona, rendu change-um undo aagidum. Balance zero-ku keezha pona kooda idhe thaan.' },
        ],
      },
      {
        name: 'C#', file: 'backend.cs', comment: '//',
        notes: [
          { line: 'lock (oneAtATime)', en: 'Only one payment at a time may come in here. The next one waits. This works only inside one program.', ta: 'Ore nerathula oru payment mattum thaan ulla vara mudiyum. Aduthadhu wait pannum. Idhu ore program kulla mattum thaan vela seiyum.' },
          { line: 'file.Flush(flushToDisk: true)', en: 'This waits until the disk has the new file. So the change is still there after a restart.', ta: 'Pudhu file disk-ku pora varaikum idhu wait pannum. So thirumba start aana apramum change irukum.' },
          { line: 'File.Move("savings.new", "savings.json"', en: 'This is the commit. The new file takes the place of the old one in a single step. If we stop before it, the old file is still whole.', ta: 'Idhu thaan commit. Pudhu file ore step la pazhaya file edathuku varum. Idhuku munnadi ninna, pazhaya file mulusa irukum.' },
        ],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Important part',
    about: {
      en: 'Here you choose how safe the log must be, how long to wait, and how much one transaction may see. SQLite needs no installation, because it runs inside Node.js. PostgreSQL is a server of its own. Its sample is different for each type.',
      ta: 'Log evlo safe-a irukanum, evlo neram wait pannanum, oru transaction evlo paakalam nu inga thaan choose pannuradhu. SQLite Node.js kullaye odum, so install panna vendam. PostgreSQL thani server. Adhoda sample ovvoru type-kum vera.',
    },
    samples: [
      {
        name: 'SQLite', file: 'devops.sqlite.sql', comment: '--',
        notes: [
          { line: 'PRAGMA journal_mode = WAL', en: 'WAL means that the change goes to the log first, and to the table later. It is the iron box.', ta: 'WAL na change mudhalla log-ku pogum, apram thaan table-ku. Idhu thaan andha irumbu petti.' },
          { line: 'PRAGMA synchronous = FULL', en: 'The commit is ready only when the disk has it. A weaker setting is quicker, but a power cut can take the last changes.', ta: 'Disk la save aana apram thaan commit mudiyum. Idha kammi panna fast aagum, aana current pona kadaisi change-lam poida vaaippu iruku.' },
          { line: 'CHECK (balance >= 0)', en: 'The rule on the wall. The database itself says no when a balance would go below zero.', ta: 'Suvathula irukura rule. Balance zero-ku keezha pona, database-e mudiyadhu nu sollidum.' },
        ],
      },
      { name: 'PostgreSQL', comment: '--', variants: Object.entries(names).map(([id, name]) => ({ id, name, file: `devops.${id}.sql`, notes: postgres[id] })) },
    ],
  },
]
