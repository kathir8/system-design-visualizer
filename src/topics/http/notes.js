// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Mainly used here',
    about: {
      en: 'The frontend writes the request and reads the response. It picks the method, and it looks at the status before it believes the answer. For HTTP/1.1, HTTP/2 and HTTP/3 this code stays the same, because the browser picks the version.',
      ta: 'Request ezhudhuradhum, response padikuradhum frontend thaan. Method-a adhu select pannum, badhil-a nambura munnadi status-a paakum. HTTP/1.1, HTTP/2, HTTP/3 ethuva irundhalum indha code maaradhu, version-a browser paathukum.',
    },
    samples: [
      {
        name: 'JavaScript', file: 'frontend.js', comment: '//',
        notes: [
          { line: 'const response = await fetch(path, {', en: 'fetch sends the request. The address, the method, the headers and the body are the four parts of the slip in step 3.', ta: 'fetch request-a anuppum. Address, method, headers, body: step 3 la paatha slip oda naalu part.' },
          { line: 'if (!response.ok)', en: 'fetch does not complain about 404 or 500 by itself. You must look. ok is true only for 200 to 299.', ta: '404, 500 vandha fetch thaana solladhu. Nee thaan paakanum. 200 la irundhu 299 varaikum mattum thaan ok true.' },
          { line: "await send('PATCH', path", en: 'The same address, but another method. PATCH sends one line, and PUT below it sends the whole order.', ta: 'Adhe address, aana vera method. PATCH oru line mattum anuppum, keezha irukura PUT mulu order-aiyum anuppum.' },
        ],
      },
      {
        name: 'Angular', file: 'frontend.angular.ts', comment: '//',
        notes: [
          { line: 'error: (e: HttpErrorResponse)', en: 'Angular looks at the status for you. 404 and 500 come here, not to next.', ta: 'Angular status-a unakaga paathukum. 404, 500 ellam inga varum, next-ku pogadhu.' },
          { line: 'this.http.post<Order>', en: 'Every method has its own function: post, get, patch, put and delete.', ta: 'Ovvoru method-kum oru function iruku: post, get, patch, put, delete.' },
          { line: 'this.http.delete<null>', en: 'The answer to DELETE is 204, and it has no body. So the order on the page becomes empty.', ta: 'DELETE-ku badhil 204, adhula body irukadhu. So page la irukura order kaali aagidum.' },
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Mainly used here',
    about: {
      en: 'The backend reads the method and the address, does the work, and picks the right status. If it always says 200, nobody can see that something went wrong. HTTP/2 and HTTP/3 are often set up in front of it, as the DevOps code shows.',
      ta: 'Backend method-aiyum address-aiyum padichu, vela senju, sariyana status-a select pannum. Eppovum 200 nu sonna, thappu nadandhadhu yaarukum theriyadhu. HTTP/2, HTTP/3 ellam mukkalvaasi adhuku munnadi set pannuvanga, DevOps code la paaru.',
    },
    samples: [
      {
        name: 'Node.js', file: 'backend.mjs', comment: '//',
        notes: [
          { line: 'response.writeHead(status', en: 'The status and the headers go first, and then the body. The same order as the reply in step 4.', ta: 'Mudhalla status, headers pogum, apram body. Step 4 la paatha reply madhiri adhe varisai.' },
          { line: 'reply(404', en: 'The number is not in the book, so the mistake is in the request.', ta: 'Andha number book la illa, so thappu request la.' },
          { line: "if (request.method === 'PUT')", en: 'PUT puts the new order in place of the old one. PATCH, one line below, starts with the old order and changes only what came.', ta: 'PUT pazhaya order-ku badhila pudhusa vekkum. Adutha line la PATCH, pazhaya order-a eduthu, vandhadha mattum maathum.' },
        ],
      },
      {
        name: 'C#', file: 'backend.cs', comment: '//',
        notes: [
          { line: 'api.MapPost(""', en: 'One function for each method: MapPost, MapGet, MapPut, MapPatch and MapDelete.', ta: 'Ovvoru method-kum oru function: MapPost, MapGet, MapPut, MapPatch, MapDelete.' },
          { line: 'Results.Created(', en: '201 Created. It also tells the address of the new order in a header.', ta: '201 Created. Pudhu order oda address-aiyum oru header la sollum.' },
          { line: 'Rice = part.Rice ?? old.Rice', en: '?? means: if nothing came, keep the old one. That is why the sugar stays.', ta: '?? na: edhuvum varalana pazhasa vechuko. Adhanala thaan sugar apdiye iruku.' },
        ],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Important part',
    about: {
      en: 'DevOps people choose which versions of HTTP the server speaks. They also send requests by hand to see what is wrong, and count how many answers start with 4 or 5.',
      ta: 'Server endha HTTP version pesanum nu DevOps la irukuravanga mudivu pannuvanga. Enna problem nu paaka kaiyala request anuppi paapanga. 4 la, 5 la aarambikura badhil evlo nu ennuvanga.',
    },
    samples: [
      {
        name: 'NGINX', file: 'devops.nginx.conf', comment: '#',
        notes: [
          { line: 'http2 on;', en: 'Now many requests can share one connection. Old browsers still get HTTP/1.1 at the same door.', ta: 'Ippo niraya request ore connection-a share pannalam. Pazhaya browser-ku adhe door la HTTP/1.1 kidaikum.' },
          { line: 'listen 443 quic reuseport;', en: 'This opens HTTP/3 on the same door number. If a network blocks it, the two lines above still work.', ta: 'Adhe door number la HTTP/3-a open pannudhu. Oru network adha block pannina, mela irukura rendu line innum vela seiyum.' },
          { line: 'add_header Alt-Svc', en: 'The browser first comes with HTTP/2 or HTTP/1.1. This header tells it that HTTP/3 is here too, so it can use that next time.', ta: 'Browser mudhalla HTTP/2 illana HTTP/1.1 la varum. HTTP/3-um iruku nu indha header sollum, so adutha thadava adha use pannalam.' },
        ],
      },
      {
        name: 'curl', file: 'devops.curl.sh', comment: '#',
        notes: [
          { line: 'curl -i -X POST', en: '-X picks the method, -H adds a header and -d is the body. You see the four parts of a request in one line.', ta: '-X method, -H header, -d body. Request oda naalu part-um ore line la theriyum.' },
          { line: 'curl -i -X DELETE', en: 'The answer is 204 with no body. The next line asks for the same order and gets 404.', ta: 'Badhil 204, body illa. Adutha line adhe order-a kekkum, 404 varum.' },
          { line: 'curl -v', en: 'Now you see the real words that travel: first the request, then the response.', ta: 'Ippo unmaiya poitu varra words-a paakalam: mudhalla request, apram response.' },
        ],
      },
    ],
  },
]
