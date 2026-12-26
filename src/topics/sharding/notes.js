// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.

const servers = { line: 'CREATE SERVER db1', en: 'The three other databases. The app does not see them, it only talks to this one.', ta: 'Matha moonu database idhu. App-ku adhu theriyadhu, indha onnu kitta mattum thaan pesum.' }
// One full file for each type. The ids and names match types.js.
const postgres = {
  range: [
    servers,
    { line: 'FROM (1) TO (21)', en: 'Database 1 keeps the numbers 1 to 20. The last number, 21, is not part of the group.', ta: 'Database 1, 1 to 20 varaikum vechukum. Kadaisi number 21 indha group la varadhu.' },
    { line: 'TO (MAXVALUE)', en: 'All numbers from 41 on go here. If the numbers count up, this one gets all the new rows, as in step 5.', ta: '41 la irundhu ella number-um inga varum. Number varisaiya yerina, ella pudhu row-um idhuke pogum, step 5 maari.' },
  ],
  hash: [
    servers,
    { line: 'PARTITION BY HASH (number)', en: 'PostgreSQL does a sum with the number. The rest after dividing by 3 says which database.', ta: 'PostgreSQL number vechu oru kanakku podum. 3 aala vaguthu varra meedhi, endha database nu sollum.' },
    { line: 'WHERE number = 44', en: 'The shard key is in the question. So PostgreSQL does not ask the other two.', ta: 'Kelvi la shard key iruku. So matha renda PostgreSQL kekadhu.' },
  ],
  list: [
    servers,
    { line: "IN ('Anbu', 'Kavi', 'Nila')", en: 'This is the list: these three companies are in database 1. Big apps keep it in a table of its own.', ta: 'Idhu thaan andha list: indha moonu company Database 1 la iruku. Periya app la idha oru thani table la vechupanga.' },
    { line: "IN ('Malar')", en: 'Malar’s company is very big, so it gets a database alone. No sum could decide that.', ta: 'Malar company romba perusu, so adhuku thaniya oru database. Endha kanakkaalayum idha mudivu panna mudiyadhu.' },
  ],
  gate: [
    servers,
    { line: "IN ('india')", en: 'Orders from India are in database 1. To be quick, that machine must really stand near India.', ta: 'India order ellam Database 1 la. Fast-a irukanum na, andha machine unmaiyave India pakkathula irukanum.' },
    { line: "WHERE region = 'india'", en: 'The question must say the region. Then only one database is asked.', ta: 'Kelvi la region sollanum. Appo ore oru database-a thaan kekum.' },
  ],
  kind: [
    servers,
    { line: 'CREATE FOREIGN TABLE photos', en: 'All photos are in database 3. No other database keeps any of them.', ta: 'Photo ellam Database 3 la. Vera endha database laiyum adhu illa.' },
    { line: 'JOIN users', en: 'The orders are in one database and the users in another one. So this question is slower than before.', ta: 'Orders oru database la, users innonnu la. So indha kelvi munna vida slow.' },
  ],
}
const names = { range: 'Number groups', hash: 'Take turns', list: 'Ask the list', gate: 'One for each gate', kind: 'One for each kind' }

const frontendNotes = (send) => [
  { line: "? 'number' : 'name'", en: 'Only digits? Then it is the order number. This is the shard key.', ta: 'Verum number mattuma? Appo adhu order number. Adhu thaan shard key.' },
  { line: send, en: 'With the number, one database is asked. With a name, all of them. So ask people for the number when you can.', ta: 'Number irundha oru database-a kekum. Per mattum irundha ellathaiyum kekum. So mudinja makkal kitta number kelu.' },
  { line: "'No order found'", en: 'An empty answer is not an error. The page says it in clear words.', ta: 'Kaaliyana badhil error illa. Page adha theliva solludhu.' },
]

export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Small part',
    about: {
      en: 'The frontend does not know the shards. But it can help: a search with the order number is much less work than a search with a name.',
      ta: 'Shard pathi frontend-ku edhuvum theriyadhu. Aana adhu udhavalam: per vechu theduradha vida, order number vechu theduradhu romba kammi vela.',
    },
    samples: [
      { name: 'JavaScript', file: 'frontend.js', comment: '//', notes: frontendNotes('await fetch(') },
      { name: 'Angular', file: 'frontend.angular.ts', comment: '//', notes: frontendNotes('this.http.get<Order[]>') },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Important part',
    about: {
      en: 'Something must know the rule. Here the backend does it by itself, with the hash type. Both samples run without installing anything more, and play the three databases in memory. Many databases can also do this for you.',
      ta: 'Rule yaarukaavadhu therinjirukanum. Inga hash type-a backend thaane pannudhu. Rendu sample-um vera edhuvum install pannama odum, moonu database-aiyum memory laiye vechiruku. Neraya database idha unakaaga adhuve pannum.',
    },
    samples: [
      {
        name: 'Node.js', file: 'backend.mjs', comment: '//',
        notes: [
          { line: 'shards[number % shards.length]', en: 'The whole rule: divide by 3 and look at the rest. With 4 shards the rest changes, so most orders would have to move.', ta: 'Motha rule-um idhu thaan: 3 aala vaguthu meedhiya paaru. 4 shard aana meedhi maarum, so mukkalvaasi order maara vendi varum.' },
          { line: 'shardFor(last).set(last, name)', en: 'A new order is saved in one shard only.', ta: 'Pudhu order ore oru shard la thaan save aagum.' },
          { line: 'shards.flatMap(', en: 'A name does not say which shard. So we look in all of them, as in step 7.', ta: 'Per vechu endha shard nu theriyadhu. So ellathulaiyum thedurom, step 7 maari.' },
        ],
      },
      {
        name: 'C#', file: 'backend.cs', comment: '//',
        notes: [
          { line: 'shards[(uint)number % shards.Length]', en: 'The whole rule: divide by 3 and look at the rest. With 4 shards the rest changes, so most orders would have to move.', ta: 'Motha rule-um idhu thaan: 3 aala vaguthu meedhiya paaru. 4 shard aana meedhi maarum, so mukkalvaasi order maara vendi varum.' },
          { line: 'ShardFor(number)[number] = name', en: 'A new order is saved in one shard only.', ta: 'Pudhu order ore oru shard la thaan save aagum.' },
          { line: 'shards.SelectMany(', en: 'A name does not say which shard. So we look in all of them, as in step 7.', ta: 'Per vechu endha shard nu theriyadhu. So ellathulaiyum thedurom, step 7 maari.' },
        ],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Mainly used here',
    about: {
      en: 'Often the database itself knows the rule, and the app sees only one database. You choose the shard key, add machines and watch if one of them gets too much. PostgreSQL looks different for each type.',
      ta: 'Perumbaalum database-ke rule therinjirukum, app-ku ore oru database maari thaan theriyum. Shard key choose pannuradhu, machine serkuradhu, onnuku mattum adhigama pogudha nu paakuradhu ellam un vela. PostgreSQL ovvoru type-kum vera maari irukum.',
    },
    samples: [
      { name: 'PostgreSQL', comment: '--', variants: Object.entries(names).map(([id, name]) => ({ id, name, file: `devops.${id}.sql`, notes: postgres[id] })) },
      {
        name: 'MongoDB', file: 'devops.mongodb.js', comment: '//',
        notes: [
          { line: "{ number: 'hashed' }", en: 'The number is the shard key, and a hash spreads it. With 1 in place of “hashed” you get number groups.', ta: 'Number thaan shard key, hash adha pirichu podum. “hashed” ku badhila 1 potta number groups aagum.' },
          { line: "find({ name: 'Meena' })", en: 'It works, but every shard has to search. For a question that comes often, this is too much work.', ta: 'Idhu vela seiyum, aana ella shard-um thedanum. Adikadi varra kelviku idhu romba adhigama vela.' },
          { line: 'sh.addShard(', en: 'A new shard is a group of three machines, so each part also has copies. MongoDB moves only a part of the orders, not most of them.', ta: 'Pudhu shard na moonu machine serndha oru group, so ovvoru pangukum copy irukum. MongoDB konjam order-a mattum thaan nagathum, mukkalvaasiya illa.' },
        ],
      },
    ],
  },
]
