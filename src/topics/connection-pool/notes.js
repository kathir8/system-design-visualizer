// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.

// One full file for each type. The ids and names match types.js.
const mainDb = { line: 'shop = host=main-db', en: 'The app connects to PgBouncer, and PgBouncer connects to this database. The password is not here, it is in the file of auth_file.', ta: 'App PgBouncer kitta connect aagum, PgBouncer indha database kitta connect aagum. Password inga illa, adhu auth_file sollura file la iruku.' }
const clients = { line: 'max_client_conn = 1000', en: 'So many clients may connect to PgBouncer. Most of them only wait or do other work, and that costs little.', ta: 'Ivlo client PgBouncer kitta connect aagalam. Adhula perumbaalum summa wait pannum illana vera vela seiyum, so selavu kammi thaan.' }
const twenty = { line: 'default_pool_size = 20', en: 'But only 20 connections go on to the database. All clients share these.', ta: 'Aana 20 connection mattum thaan database varaikum pogum. Adha ella client-um pirichukum.' }
const giveUp = { line: 'query_wait_timeout = 10', en: 'Who gets no connection within 10 seconds is sent away. Without this line, PgBouncer lets clients wait for two minutes.', ta: '10 second kulla connection kidaikalana, client-a anuppidum. Indha line illana, PgBouncer rendu nimisham varaikum wait panna vidum.' }
const pgbouncer = {
  own: [
    { line: 'on the same machine as the app', en: 'For this type the pool in your code is enough, as the Backend sample shows. A PgBouncer beside each app is another way to do the same.', ta: 'Indha type-ku un code-kulla irukura pool-e podhum, Backend sample la adha paakalam. Ovvoru app pakkathulayum oru PgBouncer vekkuradhu, adhaiye seiya innoru vazhi.' },
    { line: 'listen_addr = 127.0.0.1', en: 'This address means “this same machine”. So no other server can use this pool.', ta: 'Indha address-ku “idhe machine” nu artham. So vera endha server-um indha pool-a use panna mudiyadhu.' },
    { line: 'default_pool_size = 10', en: 'This is the number for one server. With three servers, the database gets up to 30.', ta: 'Idhu oru server-kaana number. Moonu server irundha, database-ku 30 varaikum varum.' },
  ],
  shared: [
    { line: 'listen_addr = *', en: 'All servers may connect here. So they share one pool.', ta: 'Ella server-um inga connect aagalam. So ellam ore pool-a pirichukum.' },
    clients,
    { ...twenty, en: 'But only 20 connections go on to the database, no matter how many servers you add.', ta: 'Aana nee ethana server serthaalum, 20 connection mattum thaan database varaikum pogum.' },
  ],
  session: [
    { line: 'pool_mode = session', en: 'A client keeps the same connection until it leaves. Every feature of the database works.', ta: 'Client pora varaikum adhe connection-a vechukum. Database oda ella feature-um vela seiyum.' },
    { line: 'server_reset_query = DISCARD ALL', en: 'Before the next client gets the connection, all settings are cleaned.', ta: 'Adutha client-ku connection-a kudukuradhuku munnadi, ella setting-um clean aagidum.' },
    giveUp,
  ],
  transaction: [
    { line: 'pool_mode = transaction', en: 'The connection comes back after each transaction. Settings from SET are not cleaned here, so do not use them for one user.', ta: 'Ovvoru transaction-ku apramum connection thirumba varum. SET la vecha setting inga clean aagadhu, so oru user-kaaga mattum adha use pannaadha.' },
    clients,
    twenty,
  ],
  statement: [
    { line: 'pool_mode = statement', en: 'The connection comes back after every single question. A transaction with several questions gets an error.', ta: 'Ovvoru kelviku apramum connection thirumba varum. Pala kelvi irukura transaction-ku error varum.' },
    clients,
    twenty,
  ],
  fixed: [
    { line: 'min_pool_size = 20', en: 'At least 20 connections stay open, also in quiet hours. PgBouncer sees to this even when no client is there.', ta: 'Kootam illadha nerathulayum 20 connection open-a irukum. Oru client kooda illanaalum PgBouncer adha paathukum.' },
    { ...twenty, en: 'And never more than 20. The same number in both lines makes the pool a fixed size.', ta: '20 ku mela pogave pogaadhu. Rendu line layum adhe number irundha, pool eppavum ore size.' },
    giveUp,
  ],
  grow: [
    { line: 'min_pool_size = 2', en: 'In quiet hours two connections stay open.', ta: 'Kootam illadha nerathula rendu connection open-a irukum.' },
    { ...twenty, en: 'When many clients come, PgBouncer opens more, one after another, but never more than 20.', ta: 'Neraya client vandha, PgBouncer innum onnu onna open pannum, aana 20 ku mela pogaadhu.' },
    { line: 'server_idle_timeout = 600', en: 'A connection that nobody uses for 600 seconds is closed again.', ta: '600 second yaarum use pannadha connection-a thirumba close pannidum.' },
  ],
}
const names = { own: 'Each shop has its own ropes', shared: 'One rope stand for all shops', session: 'Keep it until you leave', transaction: 'Give it back after each order', statement: 'Give it back after each slip', fixed: 'Always the same number', grow: 'More when needed' }

const busy = (line) => ({ line, en: 'Only 503 means “too busy now”. Then it helps to ask again. After any other mistake it does not.', ta: '503 ku mattum thaan “ippo romba busy” nu artham. Appo thirumba keta use iruku. Vera thappu na use illa.' })
const after = (line) => ({ line, en: 'The backend says how many seconds to wait. The random part keeps everybody from coming back together.', ta: 'Ethana second wait pannanum nu backend sollum. Random serthadhala, ellarum onna thirumba vara maatanga.' })
const lend = (line) => ({ line, en: 'A free connection is lent at once. If none is free, the request waits here for up to 3 seconds.', ta: 'Kaaliya irukura connection udane kidaikum. Edhuvum illana, request inga 3 second varaikum wait pannum.' })
const always = (line) => ({ line, en: 'This runs always, also after a mistake. Without it the connection is lost, and that is a leak.', ta: 'Thappu nadandhaalum idhu kandippa odum. Idhu illana connection tholanju pogum, adhu thaan leak.' })

export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Small part',
    about: {
      en: 'The frontend never sees the pool. It only gets the answer 503 when no connection was free in time. Then it waits a little and asks again.',
      ta: 'Frontend-ku pool theriyave theriyadhu. Sariyana nerathula connection kidaikalana, adhuku 503 nu badhil mattum varum. Appo adhu konjam wait pannitu thirumba kekum.',
    },
    samples: [
      {
        name: 'JavaScript', file: 'frontend.js', comment: '//',
        notes: [
          { line: 'for (let tries = 1; tries <= 3; tries++)', en: 'We ask at most three times. Asking for ever would only make the line longer.', ta: 'Adhigama moonu thadava kekurom. Kettutte irundha line innum perusa thaan aagum.' },
          busy('if (answer.status !== 503'),
          after("answer.headers.get('Retry-After')"),
        ],
      },
      {
        name: 'Angular', file: 'frontend.angular.ts', comment: '//',
        notes: [
          busy('if (error.status !== 503)'),
          after("error.headers.get('Retry-After')"),
          { line: 'retry({ count: 2', en: 'After the first try we ask at most two more times. Asking for ever would only make the line longer.', ta: 'Mudhal thadavaiku apram, innum rendu thadava thaan kekurom. Kettutte irundha line innum perusa thaan aagum.' },
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Mainly used here',
    about: {
      en: 'The pool lives here. These samples build a small one, so that you can see inside, and they only play a database. Real apps use the pool of a library: pg for Node.js, and Npgsql or another ADO.NET provider for C#.',
      ta: 'Pool inga thaan iruku. Ulla enna nadakudhu nu theriya, indha sample oru chinna pool-a katudhu. Database unmaiyanadhu illa. Nejamana app library oda pool-a use pannum: Node.js ku pg, C# ku Npgsql illana vera ADO.NET provider.',
    },
    samples: [
      {
        name: 'Node.js', file: 'backend.mjs', comment: '//',
        notes: [
          { line: 'Array.from({ length: size }, connect)', en: 'The connections are opened once, at the start. After that, no request loses time with it.', ta: 'Aarambathula oru thadava mattum connection open aagum. Apram endha request-kum adhula neram pogaadhu.' },
          lend('db = await borrow()'),
          always('giveBack(db)'),
        ],
      },
      {
        name: 'C#', file: 'backend.cs', comment: '//',
        notes: [
          { line: 'pool.Writer.TryWrite(await PretendConnection.OpenAsync())', en: 'The connections are opened once, at the start. After that, no request loses time with it.', ta: 'Aarambathula oru thadava mattum connection open aagum. Apram endha request-kum adhula neram pogaadhu.' },
          lend('db = await pool.Reader.ReadAsync(limit.Token)'),
          always('pool.Writer.TryWrite(db)'),
        ],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Important part',
    about: {
      en: 'PgBouncer is a shared pool for PostgreSQL, and its settings are different for each type. With Kubernetes you must count: the number of servers times the size of each pool must fit into what the database allows.',
      ta: 'PgBouncer PostgreSQL-kaana oru shared pool. Adhoda setting ovvoru type-kum vera maari irukum. Kubernetes la kanaku podanum: server ennikkai-a pool size oda perukkina, database allow pannuradhukulla irukanum.',
    },
    samples: [
      { name: 'PgBouncer', comment: '#', variants: Object.entries(names).map(([id, name]) => ({ id, name, file: `devops.pgbouncer.${id}.ini`, notes: pgbouncer[id] })) },
      {
        name: 'Kubernetes', file: 'devops.kubernetes.yaml', comment: '#',
        notes: [
          { line: 'replicas: 3', en: 'Three servers run, and each one has its own pool. So always multiply the pool size by this number.', ta: 'Moonu server odum, ovvonnukum adhoda pool iruku. So pool size-a eppavum indha number-aala perukku.' },
          { line: 'maxSurge: 1', en: 'During an update one more server runs for a short time. Then it is up to 40 connections, so leave some room.', ta: 'Update nadakum bodhu konja neram innoru server odum. Appo 40 connection varaikum pogum, so konjam idam vittu vai.' },
          { line: 'DB_POOL_SIZE', en: 'The backend reads its pool size from here. So you can change it without changing the code.', ta: 'Backend adhoda pool size-a inga irundhu thaan padikum. So code-a maathama idha maathalam.' },
        ],
      },
    ],
  },
]
