// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Small part',
    about: {
      en: 'The frontend does not build the load balancer. It only calls one address. The load balancer behind that address does the sharing.',
      ta: 'Frontend load balancer-a build pannadhu. Adhu ore oru address-a mattum thaan call pannum. Pinnadi irukura load balancer adha pirichu anuppum.',
    },
    samples: [
      {
        name: 'JavaScript', file: 'frontend.js', comment: '//',
        notes: [
          { line: "const url = '/api/hello'", en: 'We write one address. We never write the address of Server 1 or Server 2.', ta: 'Ore oru address thaan ezhudharom. Server 1, Server 2 oda address-a inga ezhudhave koodadhu.' },
          { line: 'for (let tries = 1', en: 'If a server just stopped, we ask one more time. The next try can reach a good server.', ta: 'Oru server ippo thaan ninnudhuna, innoru thadava kekkarom. Adutha thadava nalla server-ku poga chance iruku.' },
          { line: "throw new Error('Please try again later')", en: 'If both tries fail, tell the user in simple words. Do not keep trying forever.', ta: 'Rendu thadavaiyum fail aana, user kitta simple-a sollidu. Summa try pannitte irukadha.' },
        ],
      },
      {
        name: 'Angular', file: 'frontend.angular.ts', comment: '//',
        notes: [
          { line: ".get('/api/hello'", en: 'The same idea as JavaScript: only one address.', ta: 'JavaScript la paatha adhe idea thaan: ore oru address.' },
          { line: '.pipe(retry(1))', en: 'retry(1) means: if it fails, try one more time. You do not write a loop yourself.', ta: 'retry(1) na, fail aana innoru thadava try pannu nu artham. Loop nee ezhudha vendam.' },
          { line: 'error: () =>', en: 'If the second try also fails, show a simple message.', ta: 'Rendavadhu thadavaiyum fail aana, simple-a oru message kaatu.' },
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Important part',
    about: {
      en: 'The backend is the server that does the work. You run many copies of the same code. Each copy must be able to say “I am OK”.',
      ta: 'Backend thaan vela seiyura server. Adhe code-a niraya copy-a run pannuvom. Ovvoru copy-um “naan OK” nu solla theriyanum.',
    },
    samples: [
      {
        name: 'Node.js', file: 'backend.mjs', comment: '//',
        notes: [
          { line: "request.url === '/health'", en: 'This is the health check from step 7. A load balancer or Kubernetes can call it again and again.', ta: 'Step 7 la paatha health check idhu thaan. Load balancer, illana Kubernetes, idha adikadi call pannum.' },
          { line: 'Hello from ${hostname()}', en: 'It sends back the name of the server. Refresh the page and you may see a different name.', ta: 'Endha server badhil sonnuchu nu per varum. Page-a refresh panna, vera per varalam.' },
          { line: 'server.listen(3000)', en: 'Every copy waits for requests at door number 3000. This is called a port.', ta: 'Ella copy-um 3000 nu oru door la request-ku wait pannum. Adhu peru port.' },
        ],
      },
      {
        name: 'C#', file: 'backend.cs', comment: '//',
        notes: [
          { line: 'app.MapGet("/health"', en: 'The health check. If the server is running, it answers “OK”.', ta: 'Health check. Server odittu irundha “OK” nu badhil sollum.' },
          { line: 'app.MapGet("/api/hello"', en: 'The real work. It also tells the name of the server that answered.', ta: 'Unmaiyana vela inga thaan. Endha server badhil sonnuchu nu per-um sollum.' },
          { line: 'app.Run("http://0.0.0.0:3000")', en: '0.0.0.0 means other machines can also reach this server. The load balancer needs that.', ta: '0.0.0.0 na, vera machine-um indha server-a reach panna mudiyum. Load balancer-ku adhu venum.' },
        ],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Mainly used here',
    about: {
      en: 'DevOps people set up the machines and keep them running. The load balancer itself is made here. It is mostly settings, not a program. The free NGINX has no regular health check. It notices a bad server only when a request fails.',
      ta: 'Machine ellam set up panni, nalla oda vekkuradhu DevOps vela. Load balancer-a inga thaan create pannuvanga. Idhu program illa, mukkalvaasi settings thaan. Free NGINX thaanave health check pannadhu. Oru request fail aana thaan, andha server sari illa nu adhuku theriyum.',
    },
    samples: [
      {
        name: 'NGINX', comment: '#',
        // One full file for each type. The ids match types.js.
        variants: [
          {
            id: 'turn', name: 'Turn by turn', file: 'devops.nginx.turn.conf',
            notes: [
              { line: 'upstream shop_servers', en: 'This is the list of servers. We wrote no rule, so NGINX goes turn by turn: 1, 2, 3, then 1 again.', ta: 'Idhu server list. Endha rule-um ezhudhala, so NGINX mura padi pogum: 1, 2, 3, apram marubadiyum 1.' },
              { line: 'server 10.0.0.11:3000', en: 'One line for each server. 10.0.0.11 is its address and 3000 is its port. These are examples, so write your own.', ta: 'Ovvoru server-kum oru line. 10.0.0.11 adhoda address, 3000 adhoda port. Idhu example thaan, un server address-a ezhudhu.' },
              { line: 'proxy_pass', en: 'This is the helper at the door. It passes each request to one server in the list.', ta: 'Idhu thaan vaasal la nikkura helper. Ovvoru request-aiyum list la irukura oru server-ku anuppum.' },
            ],
          },
          {
            id: 'shortest', name: 'Shortest line', file: 'devops.nginx.shortest.conf',
            notes: [
              { line: 'least_conn;', en: 'This is “shortest line” from step 6. Without this line, NGINX goes turn by turn.', ta: 'Step 6 la paatha “shortest line” idhu thaan. Indha line illana, NGINX mura padi anuppum.' },
              { line: 'server 10.0.0.11:3000', en: 'These are the counters. If one fails 3 times, NGINX stops sending there for 10 seconds.', ta: 'Idhellam thaan counters. Onnu 3 thadava fail aana, 10 second-ku NGINX anga anuppadhu.' },
              { line: 'proxy_pass', en: 'This is the helper at the door. It passes each request to one server in the list.', ta: 'Idhu thaan vaasal la nikkura helper. Ovvoru request-aiyum list la irukura oru server-ku anuppum.' },
            ],
          },
          {
            id: 'weighted', name: 'Strong counter gets more', file: 'devops.nginx.weighted.conf',
            notes: [
              { line: 'weight=2', en: 'Server 1 is a bigger machine. weight=2 gives it two requests for every one the others get.', ta: 'Server 1 periya machine. weight=2 na, mathadhuku oru request pona idhuku rendu pogum.' },
              { line: 'server 10.0.0.12:3000', en: 'If you write no weight, NGINX uses 1. So out of every 4 requests, the servers get 2, 1 and 1.', ta: 'Weight ezhudhala na, NGINX 1 nu eduthukum. So 4 request la, 2, 1, 1 nu pirinji pogum.' },
              { line: 'proxy_pass', en: 'This is the helper at the door. It passes each request to one server in the list.', ta: 'Idhu thaan vaasal la nikkura helper. Ovvoru request-aiyum list la irukura oru server-ku anuppum.' },
            ],
          },
          {
            id: 'same', name: 'Same person, same counter', file: 'devops.nginx.same.conf',
            notes: [
              { line: 'ip_hash;', en: 'NGINX looks at the user’s internet address and picks a server from it. The same address goes to the same server, as long as that server works.', ta: 'User oda internet address-a paathu, NGINX oru server-a select pannum. Andha server odura varaikum, adhe address adhe server-ku pogum.' },
              { line: 'server 10.0.0.11:3000', en: 'If one of these stops, its users move to another server. What that server remembered does not move.', ta: 'Idhula onnu ninna, adhoda users vera server-ku poiduvanga. Aana adhu nyabagam vechadhu kooda varadhu.' },
              { line: 'proxy_pass', en: 'This is the helper at the door. It passes each request to one server in the list.', ta: 'Idhu thaan vaasal la nikkura helper. Ovvoru request-aiyum list la irukura oru server-ku anuppum.' },
            ],
          },
          {
            id: 'l4', name: 'Only points the way', file: 'devops.nginx.l4.conf',
            notes: [
              { line: 'stream {', en: 'stream means: pass everything on and do not read it. That is why it is fast.', ta: 'stream na, ulla enna iruku nu padikama appadiye anuppu nu artham. Adhanala thaan fast.' },
              { line: 'listen 80;', en: 'It knows only the door number, 80. It does not know which page the user wants.', ta: 'Adhuku door number 80 mattum thaan theriyum. User-ku endha page venum nu theriyadhu.' },
              { line: 'proxy_pass shop_servers', en: 'It sends the user to one server in the list, turn by turn.', ta: 'List la irukura oru server-ku mura padi anuppum.' },
            ],
          },
          {
            id: 'l7', name: 'Asks what you need', file: 'devops.nginx.l7.conf',
            notes: [
              { line: 'upstream photo_servers', en: 'Now there are two lists: one for pages and one only for photos.', ta: 'Ippo rendu list iruku: onnu pages-ku, innonnu photos-ku mattum.' },
              { line: 'location /photos/', en: 'NGINX reads the address. If it starts with /photos/, the request goes to the photo list.', ta: 'NGINX address-a padikum. /photos/ nu aarambicha, photo list-ku anuppum.' },
              { line: 'location / {', en: 'Everything else goes to the page list.', ta: 'Matha ellam page list-ku pogum.' },
            ],
          },
        ],
      },
      {
        name: 'Kubernetes', file: 'devops.kubernetes.yaml', comment: '#',
        notes: [
          { line: 'replicas: 3', en: 'Run 3 copies of the server. If one stops, Kubernetes starts a new one.', ta: 'Server-a 3 copy run pannu. Onnu ninna, Kubernetes pudhusa onnu start pannum.' },
          { line: 'readinessProbe:', en: 'This is the health check. It calls /health from the backend code every 5 seconds.', ta: 'Idhu thaan health check. Backend code la irukura /health-a 5 second-ku oru thadava call pannum.' },
          { line: 'type: LoadBalancer', en: 'This asks the cloud, such as AWS or Azure, to give one public address and share the requests.', ta: 'AWS, Azure madhiri cloud kitta “oru public address kudu, request-a pirichu anuppu” nu kekkudhu.' },
        ],
      },
    ],
  },
]
