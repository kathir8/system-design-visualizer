// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.

// One full file for each type. The ids and names match types.js.
const each = (file, notes) => [
  ['relational', 'Linked lists'], ['document', 'One envelope each'], ['keyvalue', 'Token and locker'], ['wide', 'A strip for each bus'], ['graph', 'Pins and threads'],
].map(([id, name]) => ({ id, name, file: file(id), notes: notes[id] }))

export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Small part',
    about: {
      en: 'The frontend never talks to the database. It asks the backend, and it cannot see which kind of database is behind. So this code is the same for every type.',
      ta: 'Frontend database kitta nera pesave pesadhu. Adhu backend kitta thaan kekkum. Pinnadi endha vagai database iruku nu adhuku theriyadhu. So ella type-kum idhe code thaan.',
    },
    samples: [
      {
        name: 'JavaScript', file: 'frontend.js', comment: '//',
        notes: [
          { line: 'await fetch(', en: 'We ask the backend for the trip of Esha. There is no word here about SQL or NoSQL.', ta: 'Esha oda trip-a backend kitta kekkarom. SQL, NoSQL pathi inga oru vaarthai kooda illa.' },
          { line: 'if (!response.ok)', en: 'If there is no such trip, or the backend has a problem, we say it in simple words.', ta: 'Andha trip illana, illa backend la problem na, simple-a solliduvom.' },
          { line: 'Object.entries(trip)', en: 'One trip has a boat ride, another has a cake. So we go through all details that came, and do not write fixed names.', ta: 'Oru trip la boat ride, innonnula cake. So vandha ella details-aiyum kaaturom, per-a fix panni ezhudhala.' },
        ],
      },
      {
        name: 'Angular', file: 'frontend.angular.ts', comment: '//',
        notes: [
          { line: 'trip() | keyvalue', en: 'The keyvalue pipe goes through all details, whatever their names are.', ta: 'keyvalue pipe ella details-aiyum onnu onna edukkum, per enna-va irundhalum sari.' },
          { line: "'/api/trips/Esha'", en: 'The same address as in JavaScript. The database behind it can change, and this line stays.', ta: 'JavaScript la irukura adhe address. Pinnadi database maarinaalum indha line maaradhu.' },
          { line: 'error: () =>', en: 'If the answer is a problem, show a simple message.', ta: 'Badhil problem-a vandha, simple-a oru message kaatu.' },
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Mainly used here',
    about: {
      en: 'The backend talks to the database. Every sample answers the same address, /api/trips/Esha. The way of asking changes with the type, and so do some details in the answer. Look at that part and compare.',
      ta: 'Database kitta pesuradhu backend thaan. Ella sample-um /api/trips/Esha nu ore address-ku badhil sollum. Type maarina, kekkura vidham maarum, badhil la varra sila details-um maarum. Andha idatha compare panni paaru.',
    },
    samples: [
      {
        name: 'Node.js', comment: '//',
        variants: each((id) => `backend.${id}.mjs`, {
          relational: [
            { line: 'process.env.DATABASE_URL', en: 'The address and the password come from outside. So they are never saved together with the code.', ta: 'Address-um password-um veliya irundhu varum. So code kooda adhu save aagave aagadhu.' },
            { line: 'JOIN buses ON buses.no = trips.bus', en: 'This is the link from step 2. The trip knows only the bus number, and JOIN brings the time.', ta: 'Step 2 la paatha link idhu thaan. Trip-ku bus number mattum theriyum, time-a JOIN kondu varum.' },
            { line: 'WHERE trips.name = $1', en: '$1 is an empty place for the name. The name is sent apart, so nobody can hide a command inside it.', ta: '$1 na per-ku oru kaali idam. Per thaniya pogum, so yaarum adhukulla command-a olichu anuppa mudiyadhu.' },
          ],
          document: [
            { line: "collection('trips')", en: 'A collection is a box full of documents. We did not plan any columns.', ta: 'Collection na document ellam irukura oru petti. Columns edhuvum plan pannave illa.' },
            { line: "boat: 'yes'", en: 'The boat ride is inside this one document. Other trips do not need it.', ta: 'Boat ride indha oru document kulla mattum iruku. Matha trip-ku adhu thevai illa.' },
            { line: 'trips.findOne({ name }', en: 'One read brings the whole trip. No JOIN is needed.', ta: 'Ore oru read, mulu trip-um vandhudum. JOIN thevai illa.' },
          ],
          keyvalue: [
            { line: "db.on('error'", en: 'If the connection breaks, write it down. The program goes on and connects again.', ta: 'Connection pochuna, adha ezhudhi vekkarom. Program nikkaadhu, marubadiyum connect aagum.' },
            { line: 'db.get(`trip:${name}`)', en: 'This is the token. trip:Esha is the key, and we go straight to it.', ta: 'Idhu thaan token. trip:Esha nradhu key, nera anga poidurom.' },
            { line: 'JSON.parse(text)', en: 'For the database, the value is only a text. Our code must know what is inside.', ta: 'Database-ku value na summa oru text. Kulla enna iruku nu namma code-ku thaan theriyanum.' },
          ],
          wide: [
            { line: "localDataCenter: 'datacenter1'", en: 'The data is on many servers. This says which group of servers is near us.', ta: 'Data neraya server la iruku. Namakku pakkathula irukura server group edhu nu idhu sollum.' },
            { line: 'PRIMARY KEY (name, at)', en: 'name picks the strip, and at keeps the stops in order of time.', ta: 'name endha strip nu sollum, at nradhu stop-a time order la vekkum.' },
            { line: 'WHERE name = ? LIMIT 3', en: 'We read the last three stops of one strip. To ask for a town instead, we would need another table.', ta: 'Oru strip oda kadaisi moonu stop-a padikarom. Town vechu kekkanum na, innoru table venum.' },
          ],
          graph: [
            { line: 'process.env.DATABASE_PASSWORD', en: 'The password comes from outside, and never from the code.', ta: 'Password veliya irundhu varum, code la irundhu illa.' },
            { line: '-[:FRIEND]-()-[:FRIEND]-', en: 'It looks like the picture: from me to a friend, and from there to another friend.', ta: 'Picture maariye iruku: en kitta irundhu oru friend, anga irundhu innoru friend.' },
            { line: 'AND NOT (me)-[:FRIEND]-(other)', en: 'People who are my friends already are left out.', ta: 'Already en friend-a irukuravangala vittudarom.' },
          ],
        }),
      },
      {
        name: 'C#', comment: '//',
        variants: each((id) => `backend.${id}.cs`, {
          relational: [
            { line: 'app.Configuration["DATABASE_URL"]', en: 'The address and the password come from outside, not from the code.', ta: 'Address-um password-um veliya irundhu varum, code la irundhu illa.' },
            { line: 'JOIN buses ON buses.no = trips.bus', en: 'The link between the two tables. The SQL is the same as in Node.js.', ta: 'Rendu table-kum naduvula irukura link. Node.js la irukura adhe SQL thaan.' },
            { line: 'AddWithValue(name)', en: 'The name is sent apart from the question, so nobody can hide a command inside it.', ta: 'Per kelvi-la irundhu thaniya pogum, so yaarum adhukulla command-a olichu anuppa mudiyadhu.' },
          ],
          document: [
            { line: 'GetCollection<BsonDocument>("trips")', en: 'BsonDocument means a document of any shape. We did not plan any columns.', ta: 'BsonDocument na endha maari document-um varalam. Columns edhuvum plan pannala.' },
            { line: 'trips.Find(sameName)', en: 'One read brings the whole trip. No JOIN is needed.', ta: 'Ore oru read, mulu trip-um vandhudum. JOIN thevai illa.' },
            { line: 'trip.Remove("_id")', en: 'MongoDB gives each document its own number. The app does not need it.', ta: 'Ovvoru document-kum MongoDB thaniya oru number kudukkum. App-ku adhu thevai illa.' },
          ],
          keyvalue: [
            { line: 'ConnectionMultiplexer.ConnectAsync', en: 'One connection is opened once, and all requests share it.', ta: 'Oru connection-a oru thadava open pannuvom, ella request-um adhaye share pannum.' },
            { line: 'StringGetAsync($"trip:{name}")', en: 'The key goes in and the value comes out. That is all it can do here.', ta: 'Key ulla pogum, value veliya varum. Avlo thaan.' },
            { line: 'Results.Text(text', en: 'The value is already JSON text, so we send it on without opening it.', ta: 'Value already JSON text-a iruku, so open pannama appadiye anuppidurom.' },
          ],
          wide: [
            { line: 'PRIMARY KEY (name, at)', en: 'name picks the strip, and at keeps the stops in order of time.', ta: 'name endha strip nu sollum, at nradhu stop-a time order la vekkum.' },
            { line: 'WHERE name = ? LIMIT 3', en: 'It looks like SQL, but it is CQL. There is no JOIN, and you ask by the key.', ta: 'SQL maari iruku, aana idhu CQL. JOIN kidaiyadhu, key vechu thaan kekkanum.' },
            { line: 'ask.Bind(name)', en: 'The question is prepared once. After that we only put in the name.', ta: 'Kelvi-a oru thadava ready pannidurom. Apram per-a mattum podurom.' },
          ],
          graph: [
            { line: 'app.Configuration["DATABASE_PASSWORD"]', en: 'The password comes from outside, and never from the code.', ta: 'Password veliya irundhu varum, code la irundhu illa.' },
            { line: '-[:FRIEND]-()-[:FRIEND]-', en: 'Two steps along the lines: my friend, and the friend of my friend.', ta: 'Line la rendu step: en friend, apram en friend oda friend.' },
            { line: 'RETURN DISTINCT', en: 'If two of my friends know the same person, that name comes only once.', ta: 'En rendu friends-kum ore aala theriyum na, andha per oru thadava thaan varum.' },
          ],
        }),
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Important part',
    about: {
      en: 'DevOps people start the database, keep its data safe and hide its password. Docker Compose starts one on your own computer. Terraform orders one in a cloud.',
      ta: 'Database-a start pannuradhu, data-va safe-a vekkuradhu, password-a maraikuradhu ellam DevOps vela. Docker Compose un computer laye onnu start pannum. Terraform cloud la onnu order pannum.',
    },
    samples: [
      {
        name: 'Docker Compose', comment: '#',
        variants: each((id) => `devops.compose.${id}.yaml`, {
          relational: [
            { line: 'POSTGRES_PASSWORD_FILE', en: 'The password is read from a file of its own. That file must not go into git.', ta: 'Password thaniya oru file la irundhu varum. Andha file-a git la podave koodadhu.' },
            { line: '127.0.0.1:5432:5432', en: '127.0.0.1 means only this computer can reach the database.', ta: '127.0.0.1 na, indha computer mattum thaan database-a reach panna mudiyum.' },
            { line: 'trips:/var/lib/postgresql/data', en: 'The data lives in a volume. If the container is made new, the data is still there.', ta: 'Data oru volume la irukum. Container-a pudhusa create pannaalum data appadiye irukum.' },
          ],
          document: [
            { line: 'image: mongo:8', en: 'A ready-made MongoDB. We choose the version, so it does not change by surprise.', ta: 'Ready-made MongoDB. Version-a naama select pannurom, so thideer nu maaradhu.' },
            { line: 'MONGO_INITDB_ROOT_PASSWORD_FILE', en: 'With a user and a password, a stranger cannot read the trips.', ta: 'User-um password-um irundha, theriyadhavanga trip-a padika mudiyadhu.' },
            { line: 'trips:/data/db', en: 'Here we plan no columns. We only say where the documents are kept.', ta: 'Inga columns plan pannala. Document-a enga vekkanum nu mattum solrom.' },
          ],
          keyvalue: [
            { line: '--appendonly', en: 'Redis works in memory, so it is fast. With this setting it also writes each change to the disk.', ta: 'Redis memory la vela seiyum, adhanala fast. Indha setting potta, ovvoru maatrathaiyum disk laiyum ezhudhum.' },
            { line: '127.0.0.1:6379:6379', en: 'There is no password here, so only this computer may reach it.', ta: 'Inga password illa, so indha computer mattum thaan reach pannalam.' },
            { line: 'trips:/data', en: 'The changes are saved here. Without it, a new container starts empty.', ta: 'Maatrangal inga save aagum. Idhu illana, pudhu container kaaliya start aagum.' },
          ],
          wide: [
            { line: 'healthcheck:', en: 'Cassandra needs time to start. We ask it a small question until it answers.', ta: 'Cassandra start aaga konja neram aagum. Badhil varra varaikum chinna kelvi kettutte irupom.' },
            { line: 'CASSANDRA_SEEDS: first', en: 'The second server meets the first one, and they share the strips out.', ta: 'Rendavadhu server mudhal server-a paathu serndhukum, strips-a rendum pirichukum.' },
            { line: 'condition: service_healthy', en: 'The second one starts only when the first one is ready.', ta: 'Mudhal server ready aana piragu thaan rendavadhu start aagum.' },
          ],
          graph: [
            { line: 'NEO4J_AUTH_FILE', en: 'The login is read from a file of its own, with one line: neo4j, a slash and the password. That file must not go into git.', ta: 'Login thaniya oru file la irundhu varum. Adhula ore line: neo4j, oru slash, apram password. Andha file-a git la podave koodadhu.' },
            { line: '127.0.0.1:7474:7474', en: 'Open this port in your browser, and you see the points and the lines.', ta: 'Indha port-a browser la open pannu, point-um line-um kannala paakalam.' },
            { line: 'friends:/data', en: 'The points and lines are kept here, also when the container is made new.', ta: 'Point-um line-um inga irukum, container pudhusa vandhaalum pogadhu.' },
          ],
        }),
      },
      {
        name: 'Terraform', file: 'devops.terraform.tf', comment: '#',
        notes: [
          { line: 'instance_class', en: 'For this SQL database we choose the size of the machine. More people? Choose a bigger one.', ta: 'Indha SQL database-ku machine size-a naama select pannurom. Adhigam per vandha, periya machine edukkanum.' },
          { line: 'manage_master_user_password', en: 'AWS makes the password and keeps it in a safe place. We never write it.', ta: 'Password-a AWS-e create panni safe-a vechukum. Naama adha ezhudhave maatom.' },
          { line: 'hash_key', en: 'For DynamoDB we name only the key. It shares the trips out by this key.', ta: 'DynamoDB-ku key-a mattum solrom. Indha key vechu thaan adhu trip-a pirichu vekkum.' },
        ],
      },
    ],
  },
]
