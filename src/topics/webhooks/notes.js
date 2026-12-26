// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
import { allTypes } from './types.js'

const note = (line, en, ta) => ({ line, en, ta })
// One file for each type, with the name of that type. list[id] is the file and its three notes.
const variants = (list) => allTypes.map(({ id, name, tech }) => ({ id, name, tech, file: list[id][0], notes: list[id].slice(1).map((n) => note(...n)) }))

const real = ['First check the mark, before anything else. A wrong mark gets the answer 401, and nothing is written. This is step 7.', 'Vera edhuvum seiyum munnadi mark-a paaru. Mark thappa irundha 401 nu badhil, edhuvum ezhudha koodadhu. Idhu thaan step 7.']
const once = ['Did we have this number already? Then we only say OK, and write nothing. This is step 6.', 'Indha number munnadiye vandhucha? Appo “OK” mattum sollu, edhuvum ezhudhadha. Idhu thaan step 6.']
const later = ['The real work starts only now, after the OK. This is the nail from step 4. Here it lives in memory, so a restart would lose it. A real app uses a database or a queue.', 'OK sonna apram thaan unmaiyaana velai aarambikudhu. Step 4 la paatha aani idhu thaan. Inga idhu memory-la iruku, restart panna poidum. Unmaiyaana app database illana queue vechukum.']
const knock = ['The note brings only the ID of the lorry. So we keep only that, and say OK.', 'Note-la lorry oda ID mattum thaan iruku. So adha mattum vechutu “OK” sollidurom.']
const goAsk = ['Now we go to the office and ask. The answer is what is true at this moment, not what was true when the note was written.', 'Ippo namma office kitta poi kekkurom. Badhil la varradhu ippo irukura unmai, note ezhudhuna neratha unmai illa.']
const notYet = ['No good answer? Then the ID goes back on the nail, and we ask again in the next round.', 'Nalla badhil varalaya? Andha ID-a marubadi aani la kuthi, adutha round la kekkurom.']
const bag = ['One request brings a whole list. We keep all of it, and say OK one time.', 'Oru request la oru full list varudhu. Ellathaiyum vechutu, ore oru thadava “OK” sollurom.']
const each = ['Each note in the bag has its own number. So one repeated note does not stop the others.', 'Bag kulla ovvoru note-kum sondha number iruku. So onnu marubadi vandhaalum, mathadhu nikkadhu.']
const same = ['If the same question comes again, it gets the same answer. The boxes are not counted twice.', 'Adhe kelvi marubadi vandha, adhe badhil thaan. Box rendu thadava kanakku aagadhu.']
const decide = ['The rule is short and quick, because a lorry waits at the gate. Slow work does not belong here.', 'Rule chinnadhu, seekiram mudiyum, yenna gate la oru lorry wait pannudhu. Neram edukura velaiya inga podadha.']
const verdict = ['Here the answer itself is important. The office reads it, and does what we said.', 'Inga badhil thaan mukkiyam. Office adha padichu, namma sonna maari seiyum.']

export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Small part',
    about: {
      en: 'A page in the browser has no address of its own, so no webhook can reach it. The server gets the news, and the page asks its own server. This one page fits all four types.',
      ta: 'Browser la irukura page-ku sondha address illa, so webhook adhu kitta vara mudiyadhu. News-a server vaangum, page than server kitta kekkum. Indha ore page naalu type-kum podhum.',
    },
    samples: [
      {
        name: 'JavaScript', comment: '//', file: 'frontend.js',
        notes: [
          note("fetch('/board'", 'The page asks our own server, and not the market office. The webhook has brought the news there already.', 'Page namma sondha server kitta kekkudhu, market office kitta illa. Webhook news-a munnadiye anga konduvandhuduchu.'),
          note('setTimeout(look, 3000)', 'Look again after 3 seconds. The topic “Polling and WebSockets” shows faster ways for this last part.', '3 second kazhichu marubadi paaru. Indha kadaisi part-ku innum fast-aana vazhi “Polling and WebSockets” topic la iruku.'),
          note('.textContent', 'Write the new number into the page. Nobody has to reload it.', 'Pudhu number-a page la ezhudhudhu. Yaarum reload panna vendam.'),
        ],
      },
      {
        name: 'Angular', comment: '//', file: 'frontend.angular.ts',
        notes: [
          note('timer(0, 3000)', 'Look now, and then every 3 seconds.', 'Ippo oru thadava paaru, apram ovvoru 3 second-kum paaru.'),
          note("'/board'", 'The page asks our own server. If one question fails, the next one tries again.', 'Page namma sondha server kitta kekkudhu. Oru kelvi fail aana, adutha kelvi marubadi try pannum.'),
          note('this.boxes.set(', 'The new number goes into the signal, and Angular draws it.', 'Pudhu number signal kulla pogudhu, Angular adha page la kaatum.'),
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Mainly used here',
    about: {
      en: 'The server has the address, so the webhook knocks here. In all samples it knocks at /hooks. The names of the headers and the way to make the mark follow the open rules called Standard Webhooks. Some services use other names, so read their page first.',
      ta: 'Address irukuradhu server kitta thaan, so webhook inga thaan kadhava thattum. Ella sample-layum andha kadhavu /hooks. Header peru-um mark podura vidhamum Standard Webhooks ngura open rules padi iruku. Sila service vera peru vechurukum, so mudhal-la avanga page-a padi.',
    },
    samples: [
      {
        name: 'Node.js', comment: '//',
        variants: variants({
          full: ['backend.full.mjs', ['if (!isReal(', ...real], ['if (!seen.has(id))', ...once], ['nail.shift()', ...later]],
          thin: ['backend.thin.mjs', ['nail.add(note.data.id)', ...knock], ['await fetch(', ...goAsk], ['nail.add(id); //', ...notYet]],
          batch: ['backend.batch.mjs', ['if (!isReal(', ...real], ['nail.push(', ...bag], ['if (seen.has(note.id))', ...each]],
          ask: ['backend.ask.mjs', ['if (!answers.has(id))', ...same], ['<= PLACE', ...decide], ['take: answers.get(id)', ...verdict]],
        }),
      },
      {
        name: 'C#', comment: '//',
        variants: variants({
          full: ['backend.full.cs', ['if (!IsReal(', ...real], ['if (seen.TryAdd(', ...once], ['nail.TryDequeue(', ...later]],
          thin: ['backend.thin.cs', ['.Data.Id] = true', ...knock], ['GetFromJsonAsync', ...goAsk], ['catch { nail[id]', ...notYet]],
          batch: ['backend.batch.cs', ['if (!IsReal(', ...real], ['nail.Enqueue(', ...bag], ['if (seen.Add(note.Id))', ...each]],
          ask: ['backend.ask.cs', ['if (!answers.TryGetValue(', ...same], ['<= Place', ...decide], ['Results.Json(new { take })', ...verdict]],
        }),
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Important part',
    about: {
      en: 'Webhooks matter here in two ways. NGINX guards the open address in front of your server. And monitoring tools send webhooks themselves: Alertmanager, a part of Prometheus, calls an address when something breaks.',
      ta: 'Inga webhook rendu vidhathula mukkiyam. Un server munnadi open-a irukura address-a NGINX kaapaathum. Monitoring tool-um thaanaave webhook anuppum: Prometheus oda oru part aana Alertmanager, edhavadhu odanja oru address-a koopidum.',
    },
    samples: [
      {
        name: 'NGINX', comment: '#', file: 'devops.nginx.conf',
        notes: [
          note('listen 443 ssl', 'Webhooks should come over HTTPS. So nobody on the way can read the notes.', 'Webhook HTTPS la varanum. Appo thaan vazhila yaarum note-a padika mudiyadhu.'),
          note('client_max_body_size 64k', 'A note is small. A bigger body is refused with the error 413, before it reaches the server.', 'Note chinnadhu thaan. Adha vida perusa vandha, server-ku pogum munnadiye 413 error-oda thiruppi anuppidum.'),
          note('limit_req zone=hooks', 'A short rush of 100 is fine. More than that gets the error 429, and a good sender tries again later. That is the retry from step 5.', 'Thideer nu 100 vandha paravala. Adhuku mela vandha 429 error, nalla sender konjam kazhichu marubadi varum. Step 5 la paatha retry adhu thaan.'),
        ],
      },
      {
        name: 'Alertmanager', comment: '#', file: 'devops.alertmanager.yml',
        notes: [
          note('group_wait: 30s', 'Wait 30 seconds and collect alerts of the same kind. Then they go together, like many notes in one trip.', '30 second wait panni, ore maari alert-a serthu vekkum. Apram ellam onna pogum, ore nadai la neraya note pogura maari.'),
          note('url: https://help.example/alerts', 'This is the address in the book, as in step 2. A small program there tells the team.', 'Step 2 la paatha book la irukura address idhu thaan. Anga oru chinna program team kitta sollum.'),
          note('credentials_file', 'Alertmanager shows a password from this file. So the other side knows who is calling. This is a simpler way than a signature.', 'Alertmanager indha file la irukura password-a kaatum. So koopiduradhu yaaru nu andha pakkam theriyum. Signature-a vida idhu simple-aana vazhi.'),
        ],
      },
    ],
  },
]
