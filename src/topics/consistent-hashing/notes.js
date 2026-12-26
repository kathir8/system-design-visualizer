// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.

const maps = { line: 'const caches =', en: 'Three Maps stand for three cache servers, so you can try it on one computer.', ta: 'Moonu Map thaan inga moonu cache server. So oru computer laiye try pannalam.' }
const miss = { line: 'if (!hit)', en: 'The copy is not on this server. So the database is asked once, and the copy is kept here.', ta: 'Copy indha server la illa. So oru thadava database-a kettu, copy-a inga vechukum.' }
// One full file for each type. The ids and names match types.js.
const node = {
  ring: [
    { line: 'at: hash(name)', en: 'The name of the server is hashed too. So its place on the ring is only luck.', ta: 'Server oda per-aiyum hash pannudhu. So ring la adhoda edam verum luck thaan.' },
    { line: '?? ring[0]', en: 'After the last place comes the first one again. This makes a ring out of the list.', ta: 'Kadaisi edathuku apram marubadi mudhal edam. Idhu thaan list-a ring aakudhu.' },
    miss,
  ],
  many: [
    { line: 'const PLACES = 100', en: 'These are the virtual nodes. More places share the keys better, but the ring gets bigger.', ta: 'Idhu thaan virtual node. Adhiga edam irundha key innum samama piriyum, aana ring perusaagum.' },
    { line: '?? ring[0]', en: 'After the last place comes the first one again. This makes a ring out of the list.', ta: 'Kadaisi edathuku apram marubadi mudhal edam. Idhu thaan list-a ring aakudhu.' },
    miss,
  ],
  limit: [
    { line: '* 1.25', en: 'A server may have 25 percent more open requests than the average. This is the limit.', ta: 'Oru server average-a vida 25 percent adhiga request vechukalam. Idhu thaan limit.' },
    { line: 'busy[place.name] < limit', en: 'From its place on the ring, the request goes on until a server is not full.', ta: 'Ring la adhoda edathula irundhu, full illadha server varra varaikum request pogum.' },
    { line: 'busy[name]--', en: 'When the answer is sent, or the user goes away, the server has a free place again.', ta: 'Badhil ponadhum, illana user poitaalum, andha server la marubadi oru edam free.' },
  ],
  score: [
    maps,
    { line: 'const points =', en: 'The same server and the same key always give the same points. Nothing has to be stored.', ta: 'Adhe server, adhe key na eppavum adhe points. Edhaiyum store panna vendam.' },
    { line: 'names.reduce', en: 'All servers are compared for each key. The one with the most points gets it.', ta: 'Ovvoru key-kum ella server-aiyum compare pannum. Adhiga points irukuradhuku thaan andha key.' },
  ],
  draw: [
    { line: 'while (next < count)', en: 'The key jumps from server to server, until the next jump would go too far.', ta: 'Key server server-a jump pannum, adutha jump romba dhooram pona angaye ninnudum.' },
    { line: 'k * 2862933555777941757n', en: 'This makes the next number that looks like chance. The same key always gets the same numbers.', ta: 'Idhu adutha number-a kudukudhu, paaka luck maari irukum. Aana adhe key-ku eppavum adhe number thaan.' },
    { line: 'names[jump(', en: 'The answer is only a number from 0 on. So you can add or remove a server only at the end of the list.', ta: 'Badhil 0 la irundhu varra oru number mattum thaan. So list oda kadaisi la mattum thaan server-a serkavo edukavo mudiyum.' },
  ],
  list: [
    { line: 'const list =', en: 'This is the list. To give a new server some work, you change a few names here.', ta: 'Idhu thaan andha list. Pudhu server-ku vela kudukka, inga konjam per-a maathanum.' },
    { line: 'hash(key) % list.length', en: 'The number of slots never changes. So the slot of a key never changes.', ta: 'Slot ennikkai eppavum maaradhu. So oru key oda slot-um maaradhu.' },
    miss,
  ],
}
const names = { ring: 'One board each', many: 'Many boards each', limit: 'Full? Walk on', score: 'Every home gives points', draw: 'Lucky draw', list: 'The office has a list' }

export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Small part',
    about: {
      en: 'The browser does not know the ring. But it can help: the same thing should always have the same address. Then it always reaches the same cache.',
      ta: 'Browser-ku ring pathi theriyadhu. Aana udhava mudiyum: adhe vishayathuku eppavum adhe address irukanum. Appo thaan adhe cache-ku pogum.',
    },
    samples: [
      {
        id: 'js', name: 'JavaScript', comment: '//', file: 'frontend.js',
        notes: [
          { line: 'query.sort()', en: 'Without this, one page asks with “id” first and another one with “size” first. For the ring, these are two different keys.', ta: 'Idhu illana, oru page “id” mudhalla vechu kekum, innonnu “size” mudhalla vechu kekum. Ring-ku adhu rendu vera vera key.' },
          { line: 'await fetch(', en: 'The page only asks for the photo. It does not know which cache server answers.', ta: 'Page photo-va mattum thaan kekudhu. Endha cache server badhil sollum nu adhuku theriyadhu.' },
          { line: 'if (!res.ok)', en: 'If no server can answer, the page says it in clear words.', ta: 'Endha server-um badhil sollalana, page adha theliva solludhu.' },
        ],
      },
      {
        id: 'angular', name: 'Angular', comment: '//', file: 'frontend.angular.ts',
        notes: [
          { line: 'photo.error()', en: 'If no server can answer, the page says it in clear words.', ta: 'Endha server-um badhil sollalana, page adha theliva solludhu.' },
          { line: 'private url = computed', en: 'The address is made in one place only, always with “id” first. So the key is always the same.', ta: 'Address ore edathula mattum thaan uruvaagudhu, eppavum “id” mudhalla. So key eppavum onnu thaan.' },
          { line: 'httpResource<Photo>', en: 'Angular asks again by itself when the id or the size changes.', ta: 'Id illana size maarina, Angular adhuve marubadi kekum.' },
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Mainly used here',
    about: {
      en: 'The program that asks the cache must know which server has the copy. Often a library does this. Here you see how small the idea is.',
      ta: 'Cache-a kekura program-ku, endha server la copy iruku nu theriyanum. Perumbaalum oru library idha pannidum. Indha idea evlo chinnadhu nu inga paaru.',
    },
    samples: [
      {
        id: 'node', name: 'Node.js', comment: '//',
        variants: Object.entries(node).map(([id, notes]) => ({ id, name: names[id], file: `backend.${id}.mjs`, notes })),
      },
      {
        id: 'csharp', name: 'C#', comment: '//', file: 'backend.cs',
        notes: [
          { line: 'Enumerable.Range(0, 100)', en: 'Each server gets 100 places on the ring. These are the virtual nodes.', ta: 'Ovvoru server-kum ring la 100 edam. Idhu thaan virtual node.' },
          { line: 'photo ??=', en: 'The copy is not on this server. So the database is asked once, and the copy is kept here.', ta: 'Copy indha server la illa. So oru thadava database-a kettu, copy-a inga vechukum.' },
          { line: 'if (place.At >= at)', en: 'The ring is in order. So the first place that is not smaller is the next server.', ta: 'Ring varisaiya iruku. So chinnadha illadha mudhal edam thaan adutha server.' },
        ],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Important part',
    about: {
      en: 'A load balancer in front of the caches can do it too. Then one word in the settings is enough, and no program must know the ring.',
      ta: 'Cache-ku munnadi irukura load balancer-um idha pannum. Appo settings la oru vaarthai podhum, endha program-kum ring theriya vendam.',
    },
    samples: [
      {
        id: 'nginx', name: 'NGINX', comment: '#', file: 'devops.nginx.conf',
        notes: [
          { line: 'hash $request_uri consistent', en: 'The whole address is the key. The word “consistent” makes the ring. Without this one word, most keys move when a server is added or removed.', ta: 'Muzhu address thaan key. “consistent” ngra vaarthai thaan ring-a uruvaakudhu. Indha oru vaarthai illana, server serthaalum eduthaalum perumbaalana key maarum.' },
          { line: 'weight=2', en: 'This server is bigger, so it gets more keys than the others.', ta: 'Indha server perusu, so mathadha vida adhiga key idhuku varum.' },
          { line: 'proxy_pass', en: 'The browser only knows this one address. NGINX chooses the cache server behind it.', ta: 'Browser-ku indha oru address mattum thaan theriyum. Pinnadi irukura cache server-a NGINX choose pannum.' },
        ],
      },
      {
        id: 'haproxy', name: 'HAProxy', comment: '#', file: 'devops.haproxy.cfg',
        notes: [
          { line: 'balance uri whole', en: 'The address is the key. “whole” also counts what comes after the question mark.', ta: 'Address thaan key. “whole” potta, question mark-ku apram irukuradhaiyum serthukum.' },
          { line: 'hash-type consistent', en: 'This makes the ring. Without it, HAProxy uses the simple way, and most keys move after a change.', ta: 'Idhu thaan ring-a uruvaakudhu. Illana HAProxy simple vazhi use pannum, oru maatram vandha perumbaalana key maarum.' },
          { line: 'hash-balance-factor 150', en: 'This is the limit. A server may have at most one and a half times the average. Then the next one helps.', ta: 'Idhu thaan limit. Oru server average-a vida onnara madangu varaikum thaan vechukum. Apram aduthadhu udhavum.' },
        ],
      },
    ],
  },
]
