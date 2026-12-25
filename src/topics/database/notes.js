// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Small part',
    about: {
      en: 'The page never opens the database itself. If it could, anyone could read and change everything. It asks the backend, and gets back only what it may see. So this code is the same for every type of database.',
      ta: 'Page neradiya database-a thodave thodadhu. Apdi mudinja, yaar venalum ellathaiyum padikalam, maathalam. Adhu backend kitta kekkum, adhuku evlo theriyalaamo avlo mattum thaan kidaikum. Adhanala endha type database-a irundhaalum indha code maaradhu.',
    },
    samples: [
      {
        name: 'JavaScript', file: 'frontend.js', comment: '//',
        notes: [
          { line: 'if (!response.ok) throw', en: 'If an order is refused, the backend says so. This line turns that into a problem the page can show. This is step 5.', ta: 'Oru order-a eduthuka mudiyala na, backend adha sollum. Indha line adha page kaata mudiyura maari maathudhu. Idhu thaan step 5.' },
          { line: 'const { no } = await ask', en: 'The number comes back with the answer. The page does not make it up.', ta: 'Indha number badhil kooda varudhu. Page adhuva onnum kandupidikala.' },
          { line: "await ask('/orders?name=Meena')", en: 'A question, as in step 4: only the orders of Meena come back.', ta: 'Step 4 maari oru kelvi: Meena oda order mattum thirumbi varum.' },
        ],
      },
      {
        name: 'Angular', file: 'frontend.angular.ts', comment: '//',
        notes: [
          { line: 'export interface Order', en: 'One order here has the same parts as one order in the database.', ta: 'Inga oru order-ku enna part iruko, database la irukura order-kum adhe thaan.' },
          { line: "this.http.get<Order[]>('/api/orders'", en: 'The answer is a list, because many orders can fit.', ta: 'Neraya order porundhalam, adhanala badhil oru list.' },
          { line: '@for (order of orders(); track order.no)', en: 'Every order has its own number, so Angular also uses it to tell the lines apart.', ta: 'Ovvoru order-kum thani number iruku. Adha vechu thaan Angular-um endha line edhu nu kandupidikudhu.' },
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Mainly used here',
    about: {
      en: 'Each type of database has its own language, so the backend is different for each type. But all samples answer the same three questions of the page, in the same way. In the first type, Node.js uses SQLite, where the whole database is one file, and C# uses PostgreSQL, a program of its own.',
      ta: 'Ovvoru type database-kum oru thani language. So backend ovvoru type-kum vera maari irukum. Aana page kekkura moonu kelvi-kum ella sample-um ore maari thaan badhil sollum. Modhal type la, Node.js SQLite use pannudhu, adhula mulu database-um ore oru file. C# PostgreSQL use pannudhu, adhu thani program.',
    },
    samples: [
      {
        name: 'Node.js', comment: '//',
        variants: [
          {
            id: 'relational', name: 'A register with columns', file: 'backend.relational.mjs',
            notes: [
              { line: "new DatabaseSync('tailor.db')", en: 'The orders go into this file, not only into memory. So a restart does not lose them.', ta: 'Order ellam indha file kulla pogum, verum memory la illa. So restart aanalum tholaiyadhu.' },
              { line: 'name  TEXT NOT NULL', en: 'A rule of the table: every order needs a name. The database checks it each time.', ta: 'Table oda rule: ovvoru order-kum per venum. Database ovvoru thadavaiyum check pannum.' },
              { line: "'INSERT INTO orders", en: 'The question marks are filled in later. So a name can never turn into a command.', ta: 'Question mark irukura edam apram nirappa padum. So oruthar oda per command-a maara vaaipe illa.' },
            ],
          },
          {
            id: 'document', name: 'A folder for each order', file: 'backend.document.mjs',
            notes: [
              { line: 'const { last } = await counters', en: 'This database does not count for you. So a small document holds the last number, and each order adds one to it.', ta: 'Indha database thaana number podadhu. So oru chinna document la kadaisi number irukum, ovvoru order-um adhula onnu kootum.' },
              { line: 'await orders.insertOne(', en: 'The whole order goes in as one document. If there is no `extra`, the field is left out. No table has to change.', ta: 'Mulu order-um oru document-a ulla pogum. `extra` illana andha field-e irukadhu. Endha table-aiyum maatha vendam.' },
              { line: 'const complete =', en: 'No rule was set in the database here. So the program itself checks that nothing is missing.', ta: 'Inga database la edhuvum rule podala. So edhavadhu vittu poirukka nu program thaan paakanum.' },
            ],
          },
          {
            id: 'keyvalue', name: 'A token for each bag', file: 'backend.keyvalue.mjs',
            notes: [
              { line: '.hSet(`order:${no}`', en: 'The key is made from the number, for example order:7. Everything about the order lies under it.', ta: 'Number vechu key seiyurom, udharanam-ku order:7. Andha order pathi ellame adhuku keezha irukum.' },
              { line: '.rPush(`orders-of:${name}`', en: 'With these simple commands, an order is found only by its key. So we keep a second key with the numbers of all orders of that person.', ta: 'Indha simple command-la key vechu mattum thaan order-a edukalam, per vechu mudiyadhu. So andha aal oda ella order number-um innoru key la vechukurom.' },
              { line: 'await db.hGetAll(', en: 'One key, one look. No other order is read.', ta: 'Oru key, oru thadava paatha podhum. Matha order edhaiyum padikadhu.' },
            ],
          },
          {
            id: 'widecolumn', name: 'A notebook for each street', file: 'backend.widecolumn.mjs',
            notes: [
              { line: 'CREATE TABLE IF NOT EXISTS tailor.by_no', en: 'You plan the questions first. This table is only for the question: which order has this number?', ta: 'Enna kelvi varum nu munnadiye yosikanum. “Indha number endha order?” indha kelvi-ku mattum thaan indha table.' },
              { line: 'PRIMARY KEY (name, no)', en: 'All orders of one person lie together on one machine. In our story it was the street.', ta: 'Oruthar oda ella order-um onna, ore machine la irukum. Namma kadhai la adhu theru.' },
              { line: 'IF NOT EXISTS\', [no', en: 'Many machines cannot easily count together. So we take a random number, and the row goes in only if the number is free.', ta: 'Neraya machine serndhu ennuradhu kashtam. So edho oru number edukurom, adhu free-a irundha mattum row ulla pogum.' },
            ],
          },
          {
            id: 'graph', name: 'People joined by strings', file: 'backend.graph.mjs',
            notes: [
              { line: 'MERGE (p:Person {name: $name})', en: 'It looks for the person. If the person is not there yet, it makes a new point.', ta: 'Andha aala theduvom. Innum illana, pudhusa oru point podum.' },
              { line: 'CREATE (p)-[:ORDERED]->(o:Order', en: 'The arrow is the string of our story. It joins the person with the order.', ta: 'Indha arrow thaan namma kadhai la vandha kayiru. Aalaiyum order-aiyum idhu inaikudhu.' },
              { line: 'MATCH (p:Person {name: $name})', en: 'It starts at one person and follows the arrows. The orders of other people are not read.', ta: 'Oru aal kitta aarambichu arrow vazhiya pogudhu. Mathavanga order-a padikadhu.' },
            ],
          },
        ],
      },
      {
        name: 'C#', comment: '//',
        variants: [
          {
            id: 'relational', name: 'A register with columns', file: 'backend.relational.cs',
            notes: [
              { line: 'NpgsqlDataSource.Create(address)', en: 'It keeps a few open lines to the database, and many requests share them.', ta: 'Idhu database-ku konjam connection-a thirandhe vechirukum, neraya request adha pangu pottukum.' },
              { line: 'GENERATED ALWAYS AS IDENTITY', en: 'The database gives every new row its own number. A number is not used twice, so sometimes one is missing.', ta: 'Ovvoru pudhu row-kum database-e oru number kudukum. Oru number rendu thadava varaadhu, so sila neram nadula onnu irukadhu.' },
              { line: 'problem.SqlState.StartsWith("23")', en: 'Codes that start with 23 mean: a rule of the table said no. The app then gets 400.', ta: '23 la aarambikura code na, table oda rule mudiyadhu nu solliduchu nu artham. Apo app-ku 400 pogum.' },
            ],
          },
          {
            id: 'document', name: 'A folder for each order', file: 'backend.document.cs',
            notes: [
              { line: 'if (order is not {', en: 'No rule was set in the database here. So the program itself checks that nothing is missing.', ta: 'Inga database la edhuvum rule podala. So edhavadhu vittu poirukka nu program thaan paakanum.' },
              { line: 'await orders.InsertOneAsync(', en: 'The whole order goes in as one document. No table has to be made or changed first.', ta: 'Mulu order-um oru document-a ulla pogum. Modhalla table podavum vendam, maathavum vendam.' },
              { line: '[property: BsonIgnoreIfNull]', en: 'If an order has no extra wish, the document has no such field at all.', ta: 'Extra edhuvum kekkala na, andha document la andha field-e irukadhu.' },
            ],
          },
          {
            id: 'keyvalue', name: 'A token for each bag', file: 'backend.keyvalue.cs',
            notes: [
              { line: 'await db.HashGetAsync(', en: 'One key, one look. No other order is read.', ta: 'Oru key, oru thadava paatha podhum. Matha order edhaiyum padikadhu.' },
              { line: 'both.HashSetAsync(', en: 'The key is made from the number, for example order:7. Everything about the order lies under it.', ta: 'Number vechu key seiyurom, udharanam-ku order:7. Andha order pathi ellame adhuku keezha irukum.' },
              { line: 'both.ListRightPushAsync(', en: 'With these simple commands, an order is found only by its key. So we keep a second key with the numbers of all orders of that person.', ta: 'Indha simple command-la key vechu mattum thaan order-a edukalam, per vechu mudiyadhu. So andha aal oda ella order number-um innoru key la vechukurom.' },
            ],
          },
          {
            id: 'widecolumn', name: 'A notebook for each street', file: 'backend.widecolumn.cs',
            notes: [
              { line: 'CREATE TABLE IF NOT EXISTS tailor.by_no', en: 'You plan the questions first. This table is only for the question: which order has this number?', ta: 'Enna kelvi varum nu munnadiye yosikanum. “Indha number endha order?” indha kelvi-ku mattum thaan indha table.' },
              { line: 'PRIMARY KEY (name, no)', en: 'All orders of one person lie together on one machine. In our story it was the street.', ta: 'Oruthar oda ella order-um onna, ore machine la irukum. Namma kadhai la adhu theru.' },
              { line: 'while (!first.First()', en: 'Many machines cannot easily count together. So we take a random number, and try again if somebody already has it.', ta: 'Neraya machine serndhu ennuradhu kashtam. So edho oru number edukurom, adhu yaar kittayavadhu irundha marubadi try pannurom.' },
            ],
          },
          {
            id: 'graph', name: 'People joined by strings', file: 'backend.graph.cs',
            notes: [
              { line: 'MERGE (p:Person {name: $name})', en: 'It looks for the person. If the person is not there yet, it makes a new point.', ta: 'Andha aala theduvom. Innum illana, pudhusa oru point podum.' },
              { line: 'CREATE (p)-[:ORDERED]->(o:Order', en: 'The arrow is the string of our story. It joins the person with the order.', ta: 'Indha arrow thaan namma kadhai la vandha kayiru. Aalaiyum order-aiyum idhu inaikudhu.' },
              { line: 'MATCH (p:Person {name: $name})', en: 'It starts at one person and follows the arrows. The orders of other people are not read.', ta: 'Oru aal kitta aarambichu arrow vazhiya pogudhu. Mathavanga order-a padikadhu.' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Important part',
    about: {
      en: 'Somebody must keep the database running, and keep a copy of it. Docker starts it and stores the data in a safe place. The second sample is for PostgreSQL. Its tools make a copy every night, and try it out. Other databases have tools of their own for this.',
      ta: 'Database eppovum odanum, adhuku oru copy-um irukanum. Docker adha start panni, data-va pathirama vekkum. Rendaavadhu sample PostgreSQL-ku. Adhoda tools dhinam raathiri oru copy eduthu, adhu vela seiyudha nu paakum. Matha database-kum idhu maari thani tools iruku.',
    },
    samples: [
      {
        name: 'Docker Compose', comment: '#',
        variants: [
          {
            id: 'relational', name: 'A register with columns', file: 'devops.compose.relational.yaml',
            notes: [
              { line: 'POSTGRES_PASSWORD_FILE:', en: 'The password is read from a file of its own. It is not written here.', ta: 'Password thani file la irundhu varum. Inga ezhudha maatom.' },
              { line: '- orders:/var/lib/postgresql', en: 'The data lives outside the container. A new container finds all the rows again.', ta: 'Data container-ku veliya iruku. Pudhu container vandhaalum ella row-um kidaikum.' },
              { line: '"127.0.0.1:5432:5432"', en: 'The outside world cannot knock on this door. Only programs on this computer can.', ta: 'Veli aalungala indha kadhava thatta mudiyadhu. Indha computer la irukura program mattum thaan mudiyum.' },
            ],
          },
          {
            id: 'document', name: 'A folder for each order', file: 'devops.compose.document.yaml',
            notes: [
              { line: 'MONGO_INITDB_ROOT_PASSWORD_FILE:', en: 'The password is read from a file of its own. It is not written here.', ta: 'Password thani file la irundhu varum. Inga ezhudha maatom.' },
              { line: '- orders:/data/db', en: 'The data lives outside the container. A new container finds all the orders again.', ta: 'Data container-ku veliya iruku. Pudhu container vandhaalum ella order-um kidaikum.' },
              { line: '"127.0.0.1:27017:27017"', en: 'The outside world cannot knock on this door. Only programs on this computer can.', ta: 'Veli aalungala indha kadhava thatta mudiyadhu. Indha computer la irukura program mattum thaan mudiyum.' },
            ],
          },
          {
            id: 'keyvalue', name: 'A token for each bag', file: 'devops.compose.keyvalue.yaml',
            notes: [
              { line: '"--appendonly", "yes"', en: 'Redis works in memory. This makes it write every change to the disk too. After a sudden power cut, the last second can still be lost.', ta: 'Redis memory la thaan vela seiyum. Idhu pota, ovvoru maathathaiyum disk la-yum ezhudhum. Thideer nu power pona, kadaisi oru second data mattum pogalam.' },
              { line: '- orders:/data', en: 'The data lives outside the container. A new container finds all the orders again.', ta: 'Data container-ku veliya iruku. Pudhu container vandhaalum ella order-um kidaikum.' },
              { line: '"127.0.0.1:6379:6379"', en: 'Without a password, anyone who can reach it can read everything. So only this computer may.', ta: 'Password illa, so idha thoda mudinja yaar venalum ellathaiyum padikalam. Adhanala indha computer-ku mattum thaan anumadhi.' },
            ],
          },
          {
            id: 'widecolumn', name: 'A notebook for each street', file: 'devops.compose.widecolumn.yaml',
            notes: [
              { line: 'CASSANDRA_CLUSTER_NAME:', en: 'Here it is only one machine. Later, more machines with the same name can join and share the rows.', ta: 'Inga oru machine mattum thaan. Apram adhe per la innum machine serndhu row-a pirichukalam.' },
              { line: '- orders:/var/lib/cassandra', en: 'The data lives outside the container. A new container finds all the orders again.', ta: 'Data container-ku veliya iruku. Pudhu container vandhaalum ella order-um kidaikum.' },
              { line: '"127.0.0.1:9042:9042"', en: 'Without a password, anyone who can reach it can read everything. So only this computer may.', ta: 'Password illa, so idha thoda mudinja yaar venalum ellathaiyum padikalam. Adhanala indha computer-ku mattum thaan anumadhi.' },
            ],
          },
          {
            id: 'graph', name: 'People joined by strings', file: 'devops.compose.graph.yaml',
            notes: [
              { line: 'NEO4J_AUTH_FILE:', en: 'The name and the password are read from a file of their own. They are not written here.', ta: 'Per-um password-um thani file la irundhu varum. Inga ezhudha maatom.' },
              { line: '- orders:/data', en: 'The data lives outside the container. A new container finds all the orders again.', ta: 'Data container-ku veliya iruku. Pudhu container vandhaalum ella order-um kidaikum.' },
              { line: '"127.0.0.1:7687:7687"', en: 'The outside world cannot knock on this door. Only programs on this computer can.', ta: 'Veli aalungala indha kadhava thatta mudiyadhu. Indha computer la irukura program mattum thaan mudiyum.' },
            ],
          },
        ],
      },
      {
        name: 'PostgreSQL', file: 'devops.postgres.sh', comment: '#',
        notes: [
          { line: 'pg_dump --format=custom', en: 'It writes all tables and rows into one file. Keep that file on another computer too.', ta: 'Ella table-um row-um oru file la ezhudhum. Andha file-a innoru computer la-yum vechuko.' },
          { line: 'pg_restore --exit-on-error', en: 'It puts the copy into an empty test database. If anything is wrong, the script stops here.', ta: 'Copy-a kaaliyana test database la podum. Edhavadhu thappa irundha, script inga-ye ninnudum.' },
          { line: "' orders are safe in the copy'", en: 'It counts the orders in the copy, so you know that they really are there.', ta: 'Copy la ethana order iruku nu ennum. So adhu nejamave iruku nu theriyum.' },
        ],
      },
    ],
  },
]
