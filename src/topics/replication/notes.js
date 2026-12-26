// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.

// One full file for each type. The ids and names match types.js.
const postgres = {
  async: [
    { line: 'RESET synchronous_standby_names', en: 'An empty list means: wait for nobody. PostgreSQL works like this until you change it.', ta: 'List kaaliya irundha, yaarukaagavum wait pannadhu. Nee maathura varaikum PostgreSQL ippadi thaan irukum.' },
    { line: 'SELECT pg_reload_conf()', en: 'The new setting is used now. No restart is needed.', ta: 'Pudhu setting ippo vandhudum. Restart panna vendam.' },
    { line: 'replay_lag', en: 'This shows how late each replica is. Look at it often, because nobody waits for it.', ta: 'Ovvoru replica-vum evlo late nu idhu kaatum. Adhukaaga yaarum wait pannadhadhala, idha adikadi paaru.' },
  ],
  sync: [
    { line: "'FIRST 2 (copy2, copy3)'", en: 'A commit waits for two replicas. These are the names that the replicas give themselves when they connect.', ta: 'Commit rendu replica-kaaga wait pannum. Replica connect aagum bodhu sollura per thaan idhu.' },
    { line: "synchronous_commit = 'remote_apply'", en: 'The replica must not only have the change. A question there must also see it.', ta: 'Change replica-ku vandha mattum podhadhu. Anga kelvi ketta, adhu theriyavum venum.' },
    { line: 'sync_state', en: 'Both replicas must show “sync” here. If one stops, commits wait until it is back.', ta: 'Rendu replica-kum inga “sync” nu irukanum. Onnu ninna, adhu thirumba varra varaikum commit ellam wait pannum.' },
  ],
  semi: [
    { line: "'ANY 1 (copy2, copy3)'", en: 'Any one of the two is enough. So one replica can stop, and the work goes on.', ta: 'Rendula edhavadhu onnu podhum. So oru replica ninnaalum vela nadakum.' },
    { line: "synchronous_commit = 'on'", en: 'The replica has saved the change, but a question there may not see it yet.', ta: 'Replica change-a save pannirukum, aana anga kelvi ketta innum theriyama irukalam.' },
    { line: 'SELECT pg_reload_conf()', en: 'The new settings are used now. No restart is needed.', ta: 'Pudhu setting ellam ippo vandhudum. Restart panna vendam.' },
  ],
  single: [
    { line: "pg_create_physical_replication_slot('copy2', true)", en: 'The primary keeps all changes that copy2 does not have yet. Watch the disk: if copy2 is away for long, they pile up.', ta: 'Copy2 ku innum pogadha change ellathaiyum primary vechukum. Disk-a gavani: copy2 romba naal illana, adhu niraiya serndhudum.' },
    { line: "UPDATE houses SET tenant = 'Meena'", en: 'A replica only answers questions. It says no to every change.', ta: 'Replica kelviku mattum thaan badhil sollum. Ella change-kum mudiyadhu nu sollidum.' },
    { line: 'SELECT pg_promote()', en: 'This makes the replica a primary. First be sure that the old one cannot come back and take changes too.', ta: 'Idhu replica-va primary aakum. Pazhaya primary thirumba vandhu change vaangaadhu nu mudhalla urudhi pannu.' },
  ],
  multi: [
    { line: 'CREATE PUBLICATION from_db1', en: 'Database 1 offers its changes in this table to others.', ta: 'Indha table la nadakura change-a database 1 mathavangaluku kudukudhu.' },
    { line: "CONNECTION 'host=db2", en: 'Database 1 also takes the changes of database 2. So both can be changed.', ta: 'Database 2 oda change-aiyum database 1 vaangikudhu. So rendulaiyum maathalam.' },
    { line: 'origin = none', en: 'Take only what was written there first. Without this, a change would go round and round. If both change the same row, PostgreSQL does not solve that well by itself.', ta: 'Anga mudhalla ezhudhunadha mattum eduthuko. Idhu illana ore change suthi suthi varum. Rendum ore row-a maathuna, adha PostgreSQL thaana sariya theerka maatadhu.' },
  ],
  leaderless: [
    { line: "'datacenter1': 3", en: 'Each row lives on three machines, and none of them is the primary.', ta: 'Ovvoru row-um moonu machine la irukum, adhula edhuvum primary illa.' },
    { line: 'CONSISTENCY QUORUM', en: 'Quorum means more than half. Of three machines, two must say yes, for a change and for a question.', ta: 'Quorum na paadhiku mela. Moonu machine la rendu yes sollanum, change-kum kelvikum.' },
    { line: 'SELECT tenant', en: 'Two machines are asked, and the newest answer wins. At least one of them has the last change.', ta: 'Rendu machine kitta kekum, pudhu badhil jeikum. Adhula onnu kitta kandippa kadaisi change irukum.' },
  ],
}
const names = { async: 'Say it at once', sync: 'Wait for every copy', semi: 'Wait for one copy', single: 'One main shop', multi: 'Every shop may write', leaderless: 'Write to all, ask two' }

const newestNote = (line) => ({ line, en: 'After our own change, we ask the primary for ten seconds. So we see our change at once, as in step 6.', ta: 'Namma change pannadhuku apram, pathu second primary kitta kekurom. So namma change udane theriyum, step 6 maari.' })

export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Small part',
    about: {
      en: 'The frontend does not know how many databases there are. But it knows when somebody has just changed something. Then it asks for the newest data.',
      ta: 'Evlo database iruku nu frontend-ku theriyadhu. Aana ippo thaan oruthar edhaiyo maathunaanga nu adhuku theriyum. Appo adhu pudhu data-va kekum.',
    },
    samples: [
      {
        name: 'JavaScript', file: 'frontend.js', comment: '//',
        notes: [
          { line: 'const newest = Date.now() < askNewestUntil', en: 'Did we change something a moment ago? Only then we need the newest data.', ta: 'Konja neram munnadi namma edhavadhu maathinoma? Appo mattum thaan pudhu data venum.' },
          { line: "'/api/houses?newest'", en: 'All other questions go without this word, and a replica can answer them.', ta: 'Matha kelvi ellam indha vaarthai illama pogum, adhuku replica badhil sollum.' },
          newestNote('askNewestUntil = Date.now() + 10_000'),
        ],
      },
      {
        name: 'Angular', file: 'frontend.angular.ts', comment: '//',
        notes: [
          { line: 'const newest = Date.now() < this.askNewestUntil', en: 'Did we change something a moment ago? Only then we need the newest data.', ta: 'Konja neram munnadi namma edhavadhu maathinoma? Appo mattum thaan pudhu data venum.' },
          { line: "'/api/houses?newest'", en: 'All other questions go without this word, and a replica can answer them.', ta: 'Matha kelvi ellam indha vaarthai illama pogum, adhuku replica badhil sollum.' },
          newestNote('this.askNewestUntil = Date.now() + 10_000'),
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Important part',
    about: {
      en: 'The backend decides where each question goes: changes to the primary, most questions to a replica. Both samples run without installing anything more. They play the three databases in memory, and the replicas get each change two seconds later.',
      ta: 'Ovvoru kelviyum enga poganum nu backend mudivu pannum: change primary-ku, perumbaalaana kelvi replica-ku. Rendu sample-um vera edhuvum install pannama odum. Moonu database-aiyum memory laiye vechiruku, replica-ku ovvoru change-um rendu second kazhichu pogum.',
    },
    samples: [
      {
        name: 'Node.js', file: 'backend.mjs', comment: '//',
        notes: [
          { line: 'primary[house] = tenant', en: 'Every change goes to the primary first.', ta: 'Ella change-um mudhalla primary-ku thaan pogum.' },
          { line: 'setTimeout(() => { replica[house] = tenant }, 2000)', en: 'The replicas get it a little later, and we do not wait for them. This is the asynchronous type.', ta: 'Replica-ku adhu konjam late-a pogum, adhukaaga namma wait pannala. Idhu asynchronous type.' },
          { line: 'if (newest) return primary', en: 'Who needs the newest data gets it from the primary. The replicas share all the other questions.', ta: 'Pudhu data venum na primary la irundhu varum. Matha kelvi ellam replica pirichukum.' },
        ],
      },
      {
        name: 'C#', file: 'backend.cs', comment: '//',
        notes: [
          { line: 'newest != null ? primary', en: 'Who needs the newest data gets it from the primary. The replicas share all the other questions.', ta: 'Pudhu data venum na primary la irundhu varum. Matha kelvi ellam replica pirichukum.' },
          { line: 'primary[house] = tenant;', en: 'Every change goes to the primary first.', ta: 'Ella change-um mudhalla primary-ku thaan pogum.' },
          { line: '_ = SendLater(replica, house, tenant)', en: 'The replicas get it a little later, and we do not wait for them. This is the asynchronous type.', ta: 'Replica-ku adhu konjam late-a pogum, adhukaaga namma wait pannala. Idhu asynchronous type.' },
        ],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Mainly used here',
    about: {
      en: 'The database does the copying. You only choose who is the primary, how long “done” waits, and what happens when a machine stops. PostgreSQL looks different for each type. It has no leaderless type, so that sample is for Cassandra.',
      ta: 'Copy pannuradha database-e paathukum. Yaar primary, “done” evlo neram wait pannanum, oru machine ninna enna pannanum nu mattum nee choose pannanum. PostgreSQL ovvoru type-kum vera maari irukum. Adhula leaderless type illa, so andha sample Cassandra-ku.',
    },
    samples: [
      { name: 'PostgreSQL', comment: '--', variants: Object.entries(names).map(([id, name]) => ({ id, name, file: `devops.${id}.sql`, notes: postgres[id] })) },
      {
        name: 'Redis', file: 'devops.redis.conf', comment: '#',
        notes: [
          { line: 'replicaof main-db 6379', en: 'This one line makes a Redis server a replica. It first gets a full copy, and then every new change.', ta: 'Indha oru line Redis server-a replica aakum. Mudhalla mulu copy varum, apram ovvoru pudhu change-um varum.' },
          { line: 'replica-read-only yes', en: 'The replica only answers questions. It says no to changes.', ta: 'Replica kelviku mattum thaan badhil sollum. Change-ku mudiyadhu nu sollidum.' },
          { line: 'min-replicas-to-write 1', en: 'If no replica is there, the primary takes no change. But Redis still does not wait for the copy, so a last change can get lost.', ta: 'Replica edhuvum illana, primary change-a vaangadhu. Aana copy aagura varaikum Redis wait pannadhu, so kadaisi change tholaya vaaippu iruku.' },
        ],
      },
    ],
  },
]
