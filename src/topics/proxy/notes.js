// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
const note = (line, en, ta) => ({ line, en, ta })

const list = ['The list of the reverse proxy: this path goes to this server. When a server moves, only this list changes, and no app notices.', 'Reverse proxy oda list: indha path-ku indha server. Server edam maarina, indha list-a mattum maathuna podhum, endha app-kum theriyadhu.']
const asked = ['A server behind the proxy sees only the address of the proxy. So the proxy writes the address of the one who asked into this header.', 'Pinnadi irukura server-ku proxy oda address mattum thaan theriyum. So yaaru kettadhu nu proxy indha header la ezhudhi anuppudhu.']
const back = ['The answer comes from a server behind, and the proxy passes it back. The browser never learns the address of that server.', 'Badhil pinnadi irukura server la irundhu varudhu, proxy adha thirupi kudukudhu. Andha server oda address browser-ku theriyave theriyadhu.']
const away = ['When the server behind does not answer, the browser gets status 502 from the proxy. The page shows a friendly message.', 'Pinnadi irukura server badhil sollala na, proxy status 502 anuppum. Page oru nalla message kaattum.']

export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Small part',
    about: {
      en: 'The page asks only its own website and gives a path. It does not know that there is a reverse proxy. A forward proxy is not in the code of a page at all. It is a setting of the phone, the laptop or the network.',
      ta: 'Page than website kitta mattum thaan kekkum, path mattum sollum. Anga reverse proxy irukuradhe adhuku theriyadhu. Forward proxy page oda code laye varaadhu. Adhu phone, laptop illana network oda setting.',
    },
    samples: [
      {
        name: 'JavaScript', file: 'frontend.js', comment: '//',
        notes: [
          note('await fetch(path)', 'Only a path, no server name. So the request goes to the address of the website, and there stands the reverse proxy.', 'Path mattum thaan, server peru illa. So request website oda address-ku pogum, anga thaan reverse proxy nikkudhu.'),
          note("'Please try again in a minute.'", ...away),
          note("show('/api/pages')", 'Pages, payments and photos live on three servers. The page does not know it, because all three begin with the same address.', 'Pages, payments, photos moonum moonu server la iruku. Aana moonukum ore address thaan, so page-ku adhu theriyadhu.'),
        ],
      },
      {
        name: 'Angular', file: 'frontend.angular.ts', comment: '//',
        notes: [
          note('`/api/${kind}`', 'Only a path, no server name. The reverse proxy looks at it and chooses the server.', 'Path mattum thaan, server peru illa. Adha paathu reverse proxy server-a choose pannum.'),
          note("kinds = ['pages', 'payments', 'photos']", 'Three servers do this work, but the app needs only one address.', 'Indha velaiya moonu server paakudhu, aana app-ku ore oru address podhum.'),
          note('error: () =>', ...away),
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Important part',
    about: {
      en: 'This small program is a reverse proxy itself, so that you can see how it works inside. It looks at the path, asks the right server and passes the answer back. You need only Node.js or the .NET 10 SDK.',
      ta: 'Indha chinna program-e oru reverse proxy thaan, ulla eppadi vela seiyudhu nu paakalam. Path-a paakum, sariyana server kitta kekum, badhil-a thirupi kudukum. Node.js illana .NET 10 SDK mattum podhum.',
    },
    samples: [
      {
        name: 'Node.js', file: 'backend.mjs', comment: '//',
        notes: [
          note("'/api/pages': {", ...list),
          note("'x-forwarded-for'", ...asked),
          note('pipeline(answer, response', ...back),
        ],
      },
      {
        name: 'C#', file: 'backend.cs', comment: '//',
        notes: [
          note('["/api/pages"] =', ...list),
          note('TryAddWithoutValidation("X-Forwarded-For"', ...asked),
          note('answer.Content.CopyToAsync', ...back),
        ],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Mainly used here',
    about: {
      en: 'Most people do not write a proxy. They take a ready one and give it settings. NGINX here is a reverse proxy, and its file shows all four types of the front desk. Squid is a forward proxy, and its file shows the types that go out for you.',
      ta: 'Mukkalvaasi per proxy-a thaane ezhudha maatanga. Ready-a irukuradha eduthu setting kudupanga. Inga NGINX oru reverse proxy, andha file la front desk oda naalu type-um iruku. Squid oru forward proxy, andha file la unakaaga veliya pora type ellam iruku.',
    },
    samples: [
      {
        name: 'NGINX', file: 'devops.nginx.conf', comment: '#',
        notes: [
          note('upstream pages {', 'Two servers have the same name, “pages”. NGINX sends the requests to them in turn. This is a load balancer.', '“pages” nu ore perula rendu server. NGINX request-a maathi maathi anuppum. Idhu thaan load balancer.'),
          note('ssl_certificate     ', 'The one certificate is here, so NGINX opens the lock for all servers. The way to the servers is open, so it must be inside your own safe network.', 'Ore oru certificate inga iruku, so ella server-kaagavum NGINX-e lock-a thorakum. Server varaikum pora vazhi thorandhu iruku, so adhu un safe-ana network-kulla irukanum.'),
          note('location /api/payments {', ...list),
        ],
      },
      {
        name: 'Squid', file: 'devops.squid.conf', comment: '#',
        notes: [
          note('http_port 3128', 'The phones send their requests to this port, because it is in their settings.', 'Phone setting la indha port iruku, so request ellam inga varum.'),
          note('http_access deny games', 'The rule of the proxy. A request for this website stops here and never goes out.', 'Proxy oda rule. Indha website-ku pora request ingaye ninnudum, veliya pogadhu.'),
          note('http_access deny all', 'Only the phones of the school may use this proxy. All others are sent away, so it does not become an open proxy.', 'School phone mattum thaan indha proxy-a use pannalam. Matha ellarum thirupi anuppa paduvanga, so idhu open proxy aagadhu.'),
        ],
      },
    ],
  },
]
