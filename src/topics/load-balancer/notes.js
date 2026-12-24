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
          { line: '.pipe(retry(1))', en: 'retry(1) means: if it fails, try one more time. Angular does the loop for you.', ta: 'retry(1) na, fail aana innoru thadava try pannu nu artham. Loop ellam Angular paathukum.' },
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
          { line: "request.url === '/health'", en: 'This is the health check from step 7. The load balancer calls it again and again.', ta: 'Step 7 la paatha health check idhu thaan. Load balancer idha adikadi call pannum.' },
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
      en: 'DevOps people set up the machines and keep them running. The load balancer itself is made here. It is mostly settings, not a program.',
      ta: 'Machine ellam set up panni, nalla oda vekkuradhu DevOps vela. Load balancer-a inga thaan create pannuvanga. Idhu program illa, mukkalvaasi settings thaan.',
    },
    samples: [
      {
        name: 'NGINX', file: 'devops.nginx.conf', comment: '#',
        notes: [
          { line: 'least_conn;', en: 'This is “shortest line” from step 6. Without this line, NGINX goes turn by turn.', ta: 'Step 6 la paatha “shortest line” idhu thaan. Indha line illana, NGINX mura padi anuppum.' },
          { line: 'server 10.0.0.11:3000', en: 'These are the counters. If one fails 3 times, NGINX stops sending there for 10 seconds.', ta: 'Idhellam thaan counters. Onnu 3 thadava fail aana, 10 second-ku NGINX anga anuppadhu.' },
          { line: 'proxy_pass', en: 'This is the helper at the door. It passes each request to one server in the list.', ta: 'Idhu thaan vaasal la nikkura helper. Ovvoru request-aiyum list la irukura oru server-ku anuppum.' },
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
