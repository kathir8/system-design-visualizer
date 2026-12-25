// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Important part',
    about: {
      en: 'The frontend is the one that asks. It must know the way to ask, but nothing about the inside. Keep all questions in one place, so that a new version of the API changes only one file.',
      ta: 'Kekkuradhu frontend thaan. Eppadi kekkanum nu adhuku theriyanum, ulla enna iruku nu theriya vendam. Ella kelviyaiyum ore edathula vechuko, apo API-ku pudhu version vandha oru file mattum maathina podhum.',
    },
    samples: [
      {
        name: 'JavaScript', file: 'frontend.js', comment: '//',
        notes: [
          { line: 'async function ask(path, body)', en: 'One function for every question. If something about asking changes, you change it only here.', ta: 'Ella kelvikum ore function. Kekkura vidham maarina, inga mattum maathina podhum.' },
          { line: 'throw new Error(answer.message)', en: 'The API tells what is missing, as in step 4. Show that to the person.', ta: 'Enna illa nu API solludhu, step 4 maari. Adha use pannuravangaluku kaatu.' },
          { line: "await ask('/v2/parcels'", en: 'The new way, with the PIN code. An old app that still calls /v1/parcels works too.', ta: 'Idhu pudhu vazhi, PIN code-oda. Innum /v1/parcels kekkura pazhaya app-um vela seiyum.' },
        ],
      },
      {
        name: 'Angular', file: 'frontend.angular.ts', comment: '//',
        notes: [
          { line: 'export class CourierApi', en: 'A service holds all the questions. The rest of the app does not know any address of the API.', ta: 'Ella kelviyum oru service kulla iruku. App oda matha edathuku API address edhuvum theriyadhu.' },
          { line: "this.http.post<Parcel>('/api/v2/parcels'", en: 'Parcel in the angle brackets says what will come back: a number and a place.', ta: 'Angle bracket la irukura Parcel, enna thirumbi varum nu solludhu: oru number, oru edam.' },
          { line: 'private problem =', en: 'If the answer is 400, the message of the API is shown as it is.', ta: 'Badhil 400 na, API sonna message-a apdiye kaatum.' },
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Mainly used here',
    about: {
      en: 'The backend makes the API. It decides what can be asked, checks what is given, and hides everything else. Try both samples: they are written in two languages, but the API is the same, so the frontend cannot tell which one answers. The line /api/all is the type “One trip for everything”.',
      ta: 'API-a uruvaakuradhu backend thaan. Enna kekkalam nu mudivu pannum, kudukuradha check pannum, mathadha maraikum. Rendu sample-aiyum paaru: language vera vera, API onnu thaan. So badhil sonnadhu edhu nu frontend-ku theriyadhu. /api/all nu irukura line thaan “One trip for everything” type.',
    },
    samples: [
      {
        name: 'Node.js', file: 'backend.mjs', comment: '//',
        notes: [
          { line: 'const parcels = []', en: 'The data stays in here. The API gives out only the number and the place, not the address of a person.', ta: 'Data ulla thaan irukum. API number-aiyum edathaiyum mattum thaan kudukum, oruthar oda address-a kudukadhu.' },
          { line: 'const api = {', en: 'This is the board. A question that is not in this list gets 404.', ta: 'Idhu thaan board. Indha list la illadha kelvi-ku 404 varum.' },
          { line: "'POST /api/v2/parcels'", en: 'Version 2 also needs the PIN code. Version 1 stays, one line above.', ta: 'Version 2-ku PIN code-um venum. Version 1 mela irukura line la apdiye iruku.' },
        ],
      },
      {
        name: 'C#', file: 'backend.cs', comment: '//',
        notes: [
          { line: 'Results.BadRequest(', en: 'BadRequest is 400. It says which part is missing.', ta: 'BadRequest na 400. Endha part illa nu sollum.' },
          { line: 'api.MapPost("/v1/parcels"', en: 'The old way stays, so old apps do not break.', ta: 'Pazhaya vazhi apdiye iruku, so pazhaya app edhuvum odaiyadhu.' },
          { line: 'app.MapFallback(', en: 'Everything else comes here. It is not on the board, so the answer is 404.', ta: 'Matha ellam inga varum. Board la illa, so badhil 404.' },
        ],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Important part',
    about: {
      en: 'Here the API is written down for others, and guarded. OpenAPI is the board as a file. NGINX stands in front and decides who may ask, and how often. Its three parts are the public, the partner and the private type.',
      ta: 'Inga API-a mathavangaluku nu ezhudhi vechu, paadhukaakurom. OpenAPI na board oru file-a. NGINX munnadi ninnu, yaaru kekkalam, ethana thadava kekkalam nu paathukum. Adhula irukura moonu part thaan public, partner, private type.',
    },
    samples: [
      {
        name: 'OpenAPI', file: 'devops.openapi.yaml', comment: '#',
        notes: [
          { line: '/api/v2/parcels:', en: 'One line of the board: what you can ask.', ta: 'Board la oru line: enna kekkalam nu solludhu.' },
          { line: 'required: [address, pin]', en: 'What you must give.', ta: 'Nee kattayam enna kudukanum nu solludhu.' },
          { line: 'deprecated: true', en: 'This warns people: it still works, but please move to the new way.', ta: 'Idhu oru warning: innum vela seiyum, aana seekiram pudhu vazhiku maaridunga.' },
        ],
      },
      {
        name: 'NGINX', file: 'devops.nginx.conf', comment: '#',
        notes: [
          { line: 'rate=5r/s', en: 'One person cannot fill the whole line any more. Who asks too often gets 429.', ta: 'Ini oruthare mulu line-aiyum adaika mudiyadhu. Romba thadava kettaa 429 varum.' },
          { line: 'map $http_x_api_key $partner', en: 'It looks at the key in the header and finds the name of the partner.', ta: 'Header la irukura key-a paathu, adhu endha partner nu kandupidikum.' },
          { line: 'location ~ /internal/', en: 'Private questions stop here, before they reach the server program.', ta: 'Private kelvi ellam inga-ye ninnudum, server program varaikum pogadhu.' },
        ],
      },
    ],
  },
]
