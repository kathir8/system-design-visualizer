// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
const note = (line, en, ta) => ({ line, en, ta })
const variant = (id, name, notes) => ({ id, name, file: `devops.terraform.${id}.tf`, notes })

const origin = ['The origin decides how long each file may stay, with the header Cache-Control. For a file without this header, the origin is asked every time.', 'Ovvoru file evlo neram irukalam nu Cache-Control header moolama origin mudivu pannum. Andha header illaadha file-ku ovvoru thadavaiyum origin-a kekkum.']
const own = ['The account page is private. No edge server and no browser may keep it.', 'Account page private. Endha edge server-um, endha browser-um adha vechuka koodaadhu.']
const forever = ['This file never changes, because a new News gets a new number. So the edge and the browser may keep it for a year.', 'Indha file eppavum maaraadhu, yen na pudhu News-ku pudhu number varum. So edge-um browser-um idha oru varusham vechukalam.']
const short = ['Only the name of the newest file is asked for again and again. The edge may keep it for 10 seconds, the browser must always ask.', 'Pudhu file oda peru mattum thaan thirumba thirumba kekkanum. Edge idha 10 second vechukalam, browser eppavum kekkanum.']

export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Small part',
    about: {
      en: 'The page only has to ask for the right address. The CDN does the rest, and the page does not even see it. First it asks for the name of the newest file, then for the file itself.',
      ta: 'Page sariyaana address-a ketta mattum podhum. Mathadha CDN paathukum, page-ku adhu theriyave theriyaadhu. Mudhalla pudhu file oda peru-a kekum, apram andha file-a kekum.',
    },
    samples: [
      {
        name: 'JavaScript', file: 'frontend.js', comment: '//',
        notes: [
          note("get('/api/news')", 'This small answer says which file is the newest one.', 'Endha file pudhusu nu indha chinna badhil sollum.'),
          note('await get(file)', 'The name has a number in it, such as news.2.txt. So an old copy can never be shown for a new News.', 'Peru la number iruku, udharanathuku news.2.txt. So pudhu News-ku badhila pazhaya copy eppavum varaadhu.'),
          note("cache: 'no-store'", 'A private answer is not kept in the browser either.', 'Private badhila browser layum vechuka vendam.'),
        ],
      },
      {
        name: 'Angular', file: 'frontend.angular.ts', comment: '//',
        notes: [
          note("get<{ file: string }>('/api/news')", 'First the name of the newest file.', 'Mudhalla pudhu file oda peru.'),
          note('switchMap((', 'Then the file with this name. It mostly comes from the edge server near the user.', 'Apram andha peru irukura file. Adhu mukkalvaasi user pakkathula irukura edge server la irundhu varum.'),
          note("'/api/account'", 'The account page goes through the CDN too, but the backend says that nobody may keep it.', 'Account page-um CDN vazhiya thaan pogum, aana yaarum adha vechuka koodaadhu nu backend solludhu.'),
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Important part',
    about: {
      en: 'This is the origin. For each answer it says who may keep a copy, and for how long. It does that with one line, the header Cache-Control. These samples stay the same for every type of CDN. You need only Node.js or the .NET 10 SDK.',
      ta: 'Idhu thaan origin. Ovvoru badhilukum yaaru copy vechukalam, evlo neram nu idhu sollum. Adhuku ore oru line podhum, Cache-Control header. Endha type CDN-aa irundhaalum indha samples maaraadhu. Node.js illana .NET 10 SDK mattum podhum.',
    },
    samples: [
      {
        name: 'Node.js', file: 'backend.mjs', comment: '//',
        notes: [note('immutable', ...forever), note('s-maxage=10', ...short), note('private, no-store', ...own)],
      },
      {
        name: 'C#', file: 'backend.cs', comment: '//',
        notes: [note('immutable', ...forever), note('s-maxage=10', ...short), note('private, no-store', ...own)],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Mainly used here',
    about: {
      en: 'Most teams rent a CDN and only write its settings. Terraform can do that for every type, here with the services of Amazon. NGINX shows what one single edge server does.',
      ta: 'Mukkalvaasi team CDN-a vaadagaiku eduthu, adhoda settings mattum ezhudhuvanga. Ella type-kum Terraform adha seiyum, inga Amazon services vechu kaatirukom. Ore oru edge server enna seiyudhu nu NGINX kaatudhu.',
    },
    samples: [
      {
        name: 'Terraform', comment: '#',
        variants: [
          variant('pull', 'The town shop asks', [
            note('UseOriginCacheControlHeaders', ...origin),
            note('domain_name', 'When an edge server does not have a file, it gets it from here.', 'Edge server la oru file illana, inga irundhu thaan eduthukum.'),
            note('allowed_methods', 'Users can only read through this CDN. To send something, they would need another address or more methods.', 'Indha CDN vazhiya users padikka mattum thaan mudiyum. Edhaavadhu anuppanum na, vera address illana innum methods venum.'),
          ]),
          variant('push', 'The city sends it first', [
            note('regions = toset', 'The places that get a copy of every file.', 'Ella file oda copy-um pora edangal.'),
            note('for_each = { for pair', 'Every file is sent to every region now, not when the first user asks. A file that is not in the folder is nowhere.', 'Mudhal user kekumbodhu illa, ippove ella file-um ella region-kum pogudhu. Folder la illaadha file engayume irukaadhu.'),
            note('cache_control', 'A new News gets a new file name, such as news.3.txt. So a file that is already there never changes, and may be kept for a year.', 'Pudhu News-ku pudhu file peru varum, udharanathuku news.3.txt. So anga irukura file eppavum maaraadhu, oru varusham vechukalam.'),
          ]),
          variant('mid', 'A bigger shop on the way', [
            note('UseOriginCacheControlHeaders', ...origin),
            note('origin_shield {', 'This block puts one more cache between all edge servers and the origin. It costs extra.', 'Ella edge server-kum origin-kum naduvula innoru cache-a indha block vekudhu. Idhuku thani panam.'),
            note('origin_shield_region', 'It should be near your origin, not near your users. Here it is Mumbai.', 'Idhu un origin pakkathula irukanum, users pakkathula illa. Inga Mumbai.'),
          ]),
          variant('book', 'The address book', [
            note('failure_threshold', 'After three failed checks in a row, the edge server counts as not healthy. The check does not say why.', 'Thodarndhu moonu check fail aana, edge server sariya illa nu eduthukum. Yen nu indha check sollaadhu.'),
            note('ttl ', 'A phone may remember the address for 60 seconds. For that long it can still ask a stopped server.', 'Phone andha address-a 60 second nyabagam vechukalam. Avlo neram ninnupona server-a kooda kekalam.'),
            note('latency_routing_policy', 'Each user gets the edge server with the fastest way for them.', 'Ovvoru user-kum avangaluku romba vegamaana edge server kidaikum.'),
          ]),
          variant('signs', 'The signs on the road', [
            note('"aws_globalaccelerator_accelerator" "news"', 'You get fixed addresses, the same ones for the whole world. Many places of Amazon share them. This is anycast.', 'Maaraadha address kidaikum, ulagam full-a adhe thaan. Amazon oda neraya edam adha share pannum. Idhu thaan anycast.'),
            note('"aws_globalaccelerator_endpoint_group" "edge"', 'There is one group of servers for each region. Users come to a near and healthy one.', 'Ovvoru region-kum oru server group. Users pakkathula, nalla odura onnuku varuvanga.'),
            note('endpoint_id', 'The servers behind it can change, but the address of the website stays the same.', 'Pinnaadi irukura server maaralam, aana website oda address maaraadhu.'),
          ]),
        ],
      },
      {
        name: 'NGINX', file: 'devops.nginx.conf', comment: '#',
        notes: [
          note('proxy_cache_path', 'The place for the copies. A file that nobody wanted for 30 days is deleted.', 'Copy ellam vekura edam. 30 naal yaarum kekkaadha file delete aagum.'),
          note('proxy_cache_lock on', 'The first one brings the file, and the others wait for it. It is like the one rider of a town shop.', 'Mudhal request file-a kondu varum, mathadhu adhukaaga wait pannum. Oor kadai oda ore oru rider maari.'),
          note('proxy_cache_use_stale', 'When the origin is down, users still get the last copy, even if its time is over.', 'Origin ninnaalum, users-ku kadaisi copy kidaikum, adhoda neram mudinjirundhaalum.'),
        ],
      },
    ],
  },
]
