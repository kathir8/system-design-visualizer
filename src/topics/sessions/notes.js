// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
const note = (line, en, ta) => ({ line, en, ta })
const variant = (id, name, file, notes) => ({ id, name, file, notes })

const empty = 'When the cart is not known, the answer is 409. This is what Ravi sees in step 2.'
const emptyTa = 'Cart theriyala na, badhil 409. Step 2 la Ravi-ku nadandhadhu idhu thaan.'

export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Small part',
    about: {
      en: 'The page does not know where the session is. The browser keeps a cookie from the server and sends it with each request. So the page stays the same for every type.',
      ta: 'Session enga iruku nu page-ku theriyadhu. Server kudutha cookie-a browser vechukittu, ovvoru request kudavum anuppum. So endha type-ku maarinaalum page-a maatha vendam.',
    },
    samples: [
      {
        name: 'JavaScript', file: 'frontend.js', comment: '//',
        notes: [
          note("fetch(path, { method: 'POST' })", 'There is no cookie in this code. The browser adds it by itself, because the request goes to the same website.', 'Indha code la cookie pathi edhuvume illa. Request adhe website-ku pogudhu, so browser-e adha serthu anuppidum.'),
          note('const { cart } = await', 'The server sends back the full cart. If an old thing is missing here, the server did not know you.', 'Server full cart-aiyum thirumba anuppum. Pazhaya porul inga illana, server-ku unna theriyala nu artham.'),
          note('answer.status === 409', '409 means here that the cart is empty. Tell it in simple words, so nobody thinks that they bought something.', 'Inga 409 na cart kaali nu artham. Adha simple-a sollu, illana vaangiyaachu nu yaaravadhu ninaipanga.'),
        ],
      },
      {
        name: 'Angular', file: 'frontend.angular.ts', comment: '//',
        notes: [
          note('this.http.post<{ cart: string[] }>', 'The same request as in JavaScript. Here too the browser adds the cookie.', 'JavaScript la irundha adhe request. Ingaiyum cookie-a browser thaan serkum.'),
          note('next: ({ bought }) =>', 'This runs when everything was still in the cart.', 'Cart la ellam appadiye irundhuchu na idhu odum.'),
          note('problem.status === 409', 'Two kinds of trouble: the cart is empty, or no server could answer.', 'Rendu maari prachana: cart kaali, illana endha server-aalayum badhil solla mudiyala.'),
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Mainly used here',
    about: {
      en: 'Here you decide where the session lives. Every sample does the same small job: put a thing in the cart, and buy. They need nothing extra, only Node.js or the .NET 10 SDK. Start one two times, with PORT 3001 and PORT 3002. The line “Try it” in each sample shows how to ask them. The program curl is already on Windows and Mac.',
      ta: 'Session enga irukanum nu inga thaan mudivu pannuvanga. Ella sample-um ore chinna velai thaan seiyudhu: cart la porul podum, apram vaangum. Vera edhuvum install panna vendam, Node.js illana .NET 10 SDK mattum podhum. Onna rendu thadava start pannu, PORT 3001, PORT 3002 vechu. Eppadi kekkanum nu ovvoru sample la “Try it” line la iruku. curl Windows, Mac rendulayum munnadiye irukum.',
    },
    samples: [
      {
        name: 'Node.js', comment: '//',
        variants: [
          variant('head', 'In the head', 'backend.head.mjs', [
            note('new Map()', 'All carts are in the memory of this one program. When it stops, they are gone.', 'Ella cart-um indha oru program oda memory la iruku. Idhu ninna, ellam poidum.'),
            note('carts.has(sent)', 'If this server does not know the session ID, it makes a new one, and you start with an empty cart.', 'Indha server-ku session ID theriyala na, pudhusa onnu kudukkum, nee kaali cart oda aarambipa.'),
            note('answer(409', empty, emptyTa),
          ]),
          variant('same', 'Always the same counter', 'backend.same.mjs', [
            note('must send each user back', 'The code is the same as before. The work is done by the load balancer, so look at NGINX under DevOps.', 'Code munnadi irundha maari dhaan. Velai seiyuradhu load balancer, so DevOps la NGINX-a paaru.'),
            note('new Map()', 'The carts are still only in this memory. When this server stops, its carts are lost.', 'Cart innum indha memory la mattum thaan. Indha server ninna, adhoda cart ellam poidum.'),
            note('carts.has(sent)', 'After that another server gets your request. It does not know your ID, and gives you a new one.', 'Apram un request vera server ku pogum. Adhuku un ID theriyadhu, so pudhusa onnu kudukkum.'),
          ]),
          variant('copy', 'Everybody tells everybody', 'backend.copy.mjs', [
            note('process.env.OTHERS', 'Each server must know the addresses of all the others.', 'Ovvoru server-kum matha ella server oda address-um therinjirukanum.'),
            note('carts.set(copy', 'A copy comes from another server and goes into the memory here. The outside world must never reach this address.', 'Innoru server la irundhu vara copy, inga memory ku pogum. Indha address-a veliya irundhu yaarum thoda koodadhu.'),
            note('await tellOthers(id, cart)', 'After each change the server tells all others, and only then answers you. This small sample does not send old carts to a server that starts later.', 'Ovvoru maatrathukum apram server mathadhu ellathukum sollum, apram thaan unaku badhil. Apram start aagura server-ku pazhaya cart-a indha chinna sample anuppadhu.'),
          ]),
          variant('book', 'One book', 'backend.book.mjs', [
            note('process.env.STORE', 'All servers use the same place. In this small sample it is a folder, so you can try it at once.', 'Ella server-um adhe edatha thaan use pannum. Indha chinna sample la adhu oru folder, so udane try pannalam.'),
            note('await read(sent)', 'The server looks into the store at each request. It keeps nothing itself.', 'Ovvoru request-kum server store-a paakum. Than kitta edhuvum vechukaadhu.'),
            note('await write(id, cart)', 'Then it writes the new cart back, and the next request can go to any server.', 'Apram pudhu cart-a thirumba ezhudhum, adutha request endha server ku venaalum pogalam.'),
          ]),
          variant('card', 'Your own card', 'backend.card.mjs', [
            note('process.env.SIGN_KEY', 'This key is the stamp of the shop. All servers have the same one, and nobody else may know it.', 'Indha key thaan kadai oda stamp. Ella server kittaiyum adhe key, vera yaarukum adhu theriya koodadhu.'),
            note('!timingSafeEqual(', 'The server signs the text again and compares. If one letter was changed, the note is not accepted.', 'Server andha text-a marubadiyum sign panni oppittu paakum. Oru ezhuthu maarinaalum, note selladhu.'),
            note('until > Date.now()', 'A note works only for one hour. A copy of it still works until then.', 'Oru note oru mani neram mattum thaan sellum. Adhu varaikum adhoda copy-um sellum.'),
          ]),
        ],
      },
      {
        name: 'C#', comment: '//',
        variants: [
          variant('head', 'In the head', 'backend.head.cs', [
            note('new ConcurrentDictionary', 'All carts are in the memory of this one program. When it stops, they are gone.', 'Ella cart-um indha oru program oda memory la iruku. Idhu ninna, ellam poidum.'),
            note('statusCode: 409', empty, emptyTa),
            note('carts.ContainsKey(sent)', 'If this server does not know the session ID, it makes a new one.', 'Indha server-ku session ID theriyala na, pudhusa onnu kudukkum.'),
          ]),
          variant('same', 'Always the same counter', 'backend.same.cs', [
            note('must send each user back', 'The code is the same as before. The work is done by the load balancer, so look at NGINX under DevOps.', 'Code munnadi irundha maari dhaan. Velai seiyuradhu load balancer, so DevOps la NGINX-a paaru.'),
            note('new ConcurrentDictionary', 'The carts are still only in this memory. When this server stops, its carts are lost.', 'Cart innum indha memory la mattum thaan. Indha server ninna, adhoda cart ellam poidum.'),
            note('carts.ContainsKey(sent)', 'After that another server gets your request. It does not know your ID, and gives you a new one.', 'Apram un request vera server ku pogum. Adhuku un ID theriyadhu, so pudhusa onnu kudukkum.'),
          ]),
          variant('copy', 'Everybody tells everybody', 'backend.copy.cs', [
            note('GetEnvironmentVariable("OTHERS")', 'Each server must know the addresses of all the others.', 'Ovvoru server-kum matha ella server oda address-um therinjirukanum.'),
            note('app.MapPut(', 'A copy comes from another server and goes into the memory here. The outside world must never reach this address.', 'Innoru server la irundhu vara copy, inga memory ku pogum. Indha address-a veliya irundhu yaarum thoda koodadhu.'),
            note('await TellOthers(id, cart)', 'After each change the server tells all others, and only then answers you. This small sample does not send old carts to a server that starts later.', 'Ovvoru maatrathukum apram server mathadhu ellathukum sollum, apram thaan unaku badhil. Apram start aagura server-ku pazhaya cart-a indha chinna sample anuppadhu.'),
          ]),
          variant('book', 'One book', 'backend.book.cs', [
            note('GetEnvironmentVariable("STORE")', 'All servers use the same place. In this small sample it is a folder, so you can try it at once.', 'Ella server-um adhe edatha thaan use pannum. Indha chinna sample la adhu oru folder, so udane try pannalam.'),
            note('await Write(id, cart)', 'The server writes the new cart into the store and keeps nothing itself.', 'Server pudhu cart-a store la ezhudhum, than kitta edhuvum vechukaadhu.'),
            note('File.ReadAllTextAsync', 'At the next request, any server reads it from there.', 'Adutha request la, endha server-um anga irundhu adha padikum.'),
          ]),
          variant('card', 'Your own card', 'backend.card.cs', [
            note('GetEnvironmentVariable("SIGN_KEY")', 'This key is the stamp of the shop. All servers have the same one, and nobody else may know it.', 'Indha key thaan kadai oda stamp. Ella server kittaiyum adhe key, vera yaarukum adhu theriya koodadhu.'),
            note('FixedTimeEquals', 'The server signs the text again and compares. If one letter was changed, the note is not accepted.', 'Server andha text-a marubadiyum sign panni oppittu paakum. Oru ezhuthu maarinaalum, note selladhu.'),
            note('note.Until >', 'A note works only for one hour. A copy of it still works until then.', 'Oru note oru mani neram mattum thaan sellum. Adhu varaikum adhoda copy-um sellum.'),
          ]),
        ],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Important part',
    about: {
      en: 'Here you decide how many servers run, and if a user may go to any of them. With stateless servers nothing special is needed. With sessions in the memory you must send people back to the same server.',
      ta: 'Ethana server odanum, oru user endha server ku venaalum pogalaama nu inga mudivu pannuvanga. Stateless server na special-a edhuvum vendam. Session memory la irundha, aalungala adhe server ku thirumba anuppanum.',
    },
    samples: [
      {
        name: 'NGINX', comment: '#',
        variants: [
          variant('head', 'In the head', 'devops.nginx.head.conf', [
            note('upstream shop', 'This is the list of servers behind NGINX.', 'NGINX pinnadi irukura server oda list idhu.'),
            note('server shop1:3000', 'There is only one, so it gets every request and knows every cart.', 'Onnu thaan iruku, so ella request-um adhuku thaan pogum, ella cart-um adhuku theriyum.'),
            note('proxy_pass', 'NGINX hands the requests to the list above.', 'NGINX request-a mela irukura list-ku anuppum.'),
          ]),
          variant('same', 'Always the same counter', 'devops.nginx.same.conf', [
            note('ip_hash;', 'NGINX looks at your internet address and picks a server from it. The same address gives the same server.', 'NGINX un internet address-a paathu oru server-a select pannum. Adhe address na adhe server.'),
            note('server shop1:3000', 'If this one stops, its users go to the other one, and their carts are lost.', 'Idhu ninna, adhoda users innonnuku poidvanga, avanga cart poidum.'),
            note('proxy_pass', 'Nothing else changes. But when your phone moves from Wi-Fi to mobile data, your address changes, and so may your server.', 'Vera edhuvum maaradhu. Aana phone Wi-Fi la irundhu mobile data-ku maarina un address maarum, server-um maaralam.'),
          ]),
          variant('copy', 'Everybody tells everybody', 'devops.nginx.copy.conf', [
            note('server shop1:3000', 'No ip_hash here. NGINX sends the requests in turn, because the servers send each other every cart.', 'Inga ip_hash illa. Server ellam cart-a onnukonnu anuppikkum, so NGINX request-a maathi maathi anuppum.'),
            note('location /api/', 'Only addresses that start with /api/ go inside. So nobody outside can send a false copy to /copy/.', '/api/ la aarambikura address mattum thaan ulla pogum. So veliya irundhu yaarum /copy/ ku poiyaana copy anuppa mudiyadhu.'),
            note('proxy_pass', 'NGINX hands the request to the next server in the list.', 'NGINX request-a list la adutha server-ku anuppum.'),
          ]),
          variant('book', 'One book', 'devops.nginx.book.conf', [
            note('upstream shop', 'No special line is needed. That is the beauty of stateless servers.', 'Special-a endha line-um vendam. Stateless server oda azhagu idhu thaan.'),
            note('server shop3:3000', 'One more server is one more line. No cart has to move.', 'Innoru server venum na, innoru line. Endha cart-um idam maara vendam.'),
            note('proxy_pass', 'Any server can take the request, because each one asks the same store.', 'Ella server-um adhe store-a kekkum, so request-a endha server-um edukalam.'),
          ]),
          variant('card', 'Your own card', 'devops.nginx.card.conf', [
            note('upstream shop', 'Here too no special line is needed.', 'Ingaiyum special-a endha line-um vendam.'),
            note('server shop3:3000', 'You can add as many as you like. They only need the same key to check the notes.', 'Evlo venaalum serkalam. Note-a check panna adhe key irundha podhum.'),
            note('proxy_pass', 'NGINX passes your cookie on, and the signed note is inside it.', 'NGINX un cookie-a appadiye anuppum, sign panna note adhukulla iruku.'),
          ]),
        ],
      },
      {
        name: 'Kubernetes', comment: '#',
        variants: [
          variant('head', 'In the head', 'devops.kubernetes.head.yaml', [
            note('replicas: 1', 'Only one copy of the app may run, because a second one would not know the carts.', 'App oda ore copy mattum thaan odanum, rendavadhuku cart ellam theriyadhu.'),
            note('type: Recreate', 'A new version first stops the old one. All carts are lost at that moment.', 'Pudhu version varumbodhu pazhasu mudhalla nikkum. Andha nerathula ella cart-um poidum.'),
            note('kind: Service', 'The Service gives the app one fixed address.', 'Service app-ku maaradha oru address kudukkum.'),
          ]),
          variant('same', 'Always the same counter', 'devops.kubernetes.same.yaml', [
            note('replicas: 2', 'Two copies run, and each one has only its own carts.', 'Rendu copy odudhu, ovvonnukum adhoda cart mattum thaan theriyum.'),
            note('sessionAffinity: ClientIP', 'The same address goes to the same copy, as long as you keep coming and that copy runs.', 'Nee thodarndhu vandhutte irundha, andha copy-um odura varaikum, adhe address adhe copy-ku pogum.'),
            note('timeoutSeconds: 3600', 'If nothing comes from you for one hour, Kubernetes may pick another copy.', 'Oru mani neram un kitta irundhu edhuvum varala na, Kubernetes vera copy-a select pannalam.'),
          ]),
          variant('copy', 'Everybody tells everybody', 'devops.kubernetes.copy.yaml', [
            note('kind: StatefulSet', 'Its copies have fixed names, shop-0 and shop-1, so they can find each other.', 'Idhoda copy-ku maaradha peru iruku, shop-0, shop-1. So adhu onna onnu kandupidikum.'),
            note('- name: OTHERS', 'Every copy gets the list of all copies. For a third one you must change this line too.', 'Ovvoru copy-kum ella copy oda list kidaikum. Moonavadhu onnu venum na, indha line-aiyum maathanum.'),
            note('clusterIP: None', 'This second Service has no shared address. It only gives each copy a name.', 'Indha rendavadhu Service-ku pothuvaana address illa. Ovvoru copy-kum oru peru mattum kudukkum.'),
          ]),
          variant('book', 'One book', 'devops.kubernetes.book.yaml', [
            note('replicas: 3', 'Change this number at any time. The carts are not in the copies.', 'Indha number-a eppa venaalum maathu. Cart ellam copy kulla illa.'),
            note('mountPath: /sessions', 'Every copy sees the same shared folder here.', 'Ovvoru copy-um inga adhe shared folder-a thaan paakum.'),
            note('ReadWriteMany', 'All copies may read and write it at the same time. Not every kind of disk can do this. Many teams run Redis instead.', 'Ella copy-um ore nerathula padikalam, ezhudhalam. Ella vagai disk-aalayum idhu mudiyadhu. Neraya team idhuku badhila Redis use pannuvanga.'),
          ]),
          variant('card', 'Your own card', 'devops.kubernetes.card.yaml', [
            note('replicas: 3', 'Any number of copies, and no store beside them.', 'Evlo copy venaalum irukalam, pakkathula store edhuvum vendam.'),
            note('- name: SIGN_KEY', 'All copies get the same key. With different keys, one copy would not accept the notes of another.', 'Ella copy-kum adhe key. Vera vera key irundha, oru copy kudutha note-a innonnu ethukaadhu.'),
            note('secretKeyRef', 'The key is not written here. It comes from a Kubernetes Secret, which you make separately.', 'Key-a inga ezhudhala. Adhu Kubernetes Secret la irundhu varum, adha nee thaniya create pannanum.'),
          ]),
        ],
      },
    ],
  },
]
