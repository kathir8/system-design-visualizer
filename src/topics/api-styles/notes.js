// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
import { allTypes } from './types.js'

const note = (line, en, ta) => ({ line, en, ta })
// One file for each type, with the name of that type. list[id] is the file and its three notes.
const variants = (list) => allTypes.map(({ id, name, tech }) => ({ id, name, tech, file: list[id][0], notes: list[id].slice(1).map((n) => note(...n)) }))

const address = ['The address says which thing you want: the books of class 5. GET means “give it to me”. This is step 2.', 'Enna venum nu address-e sollidum: class 5 oda books. GET na “enaku kudu” nu artham. Idhu thaan step 2.']
const noClass = ['REST uses the normal status numbers of the web. 404 means that this thing does not exist.', 'REST web oda saadhaarana status number-a use pannum. 404 na andha porul illa nu artham.']
const onlyNames = ['Name, price and pages came, but this page needs only the names. This is the over-fetching of step 3.', 'Name, price, pages ellam vandhuduchu, aana indha page-ku name mattum thaan venum. Idhu thaan step 3 la paatha over-fetching.']
const list = ['This is the list of step 5. It asks only for the names, so price and pages do not come.', 'Step 5 la paatha list idhu thaan. Name mattum kekkudhu, so price-um pages-um varadhu.']
const oneAddress = ['There is only one address for everything. What you want is in the list, not in the address.', 'Ellathukum ore address thaan. Enna venum nu list la iruku, address la illa.']
const errors = ['Look inside the answer too. In GraphQL a mistake can come back even with the status 200. So the code checks errors first.', 'Badhil ullayum paaru. GraphQL la status 200 vandhaalum ulla thappu irukalam. So code mudhalla errors iruka nu paakum.']
const noGrpc = ['This page does not speak gRPC. On the bad day of gRPC you saw why: a browser cannot do it directly.', 'Indha page gRPC pesala. Yen nu gRPC oda bad day la paatha: browser-ala nera pesa mudiyadhu.']
const samePage = ['The page needs no code book. It gets normal JSON, as in the REST sample.', 'Page-ku code book thevai illa. REST sample maari saadhaarana JSON thaan varudhu.']
const form = ['A long form for one small number. This is what the bad day of SOAP shows. Pages rarely do this by themselves, because servers mostly do it.', 'Oru chinna number-ku evlo periya form paaru. SOAP oda bad day la paathadhu idhu thaan. Page idha nera panradhu romba kammi, mukkalvaasi server thaan pannum.']
const action = ['This form is written in SOAP 1.1, and that version also wants this extra line, the SOAPAction. It says what the form is for.', 'Indha form SOAP 1.1 la iruku, andha version-ku indha SOAPAction line-um venum. Form edhuku nu adhu sollum.']
const fault = ['When something is wrong, the reason comes inside the XML, in a part called Fault.', 'Edhavadhu thappu na, kaaranam XML kulla Fault nu oru part la varum.']

const copy = ['The set is the same for everyone. So a browser or a stand on the way may keep a copy for 600 seconds.', 'Set ellarukum onnu thaan. So browser illana vazhila irukura oru chinna kadai, 600 second-ku copy vechukalam.']
const full = ['Always the full set goes out. The page takes what it needs and leaves the rest.', 'Eppovum mulu set thaan pogum. Page-ku thevaiyanadha adhu eduthukum, meedhi summa irukum.']
const clear = ['One clear address for each thing. If there is no such class, the answer is 404.', 'Ovvoru porulukum oru thelivaana address. Andha class illa na 404 varum.']
const book = ['This is the code book, shop.proto. Each part has a number, and only this number travels, not the name.', 'Idhu thaan code book, shop.proto. Ovvoru part-kum oru number iruku, name pogadhu, andha number mattum thaan pogum.']
const store = ['This is the store room. It fills in the function that the code book promised.', 'Idhu thaan store room. Code book la sonna function-a inga ezhudhurom.']
const call = ['It looks like a normal function, but it runs on the other side. If no answer comes in 2 seconds, the shop stops waiting.', 'Paaka saadhaarana function maari thaan iruku, aana andha pakkam run aagudhu. 2 second la badhil varala na, kadai wait panradha niruthidum.']
const envelope = ['Every answer goes into the same envelope, even a very small one.', 'Ovvoru badhil-um ore maari envelope kulla thaan pogum, chinna badhil kooda.']
const sign = ['A real service also checks the signature, which is the stamp in our story. A library does that. Here we read only the form.', 'Unmaiyaana service signature-aiyum check pannum, namma kadhai la adhu thaan stamp. Adha oru library pannum. Inga form-a mattum thaan padikurom.']
const checked = ['A form that is not right gets no books. It gets a Fault with the reason.', 'Form sariya illa na books kidaikadhu. Kaaranathoda oru Fault thaan varum.']

export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Important part',
    about: {
      en: 'The page asks in the style that the backend offers. All pages here do the same small job: you type a class, and the names of its books appear. Look at what changes in the question, and at what comes back.',
      ta: 'Backend endha style kudukudho, page adhula thaan kekkum. Inga ella page-um ore chinna velaiya thaan seiyudhu: class number type panna, adhoda book name ellam varum. Kelvi la enna maarudhu, badhil la enna varudhu nu paaru.',
    },
    samples: [
      {
        name: 'JavaScript', comment: '//',
        variants: variants({
          rest: ['frontend.rest.js', ['fetch(`/books/${grade}`)', ...address], ['response.status === 404', ...noClass], ['books.map(', ...onlyNames]],
          graphql: ['frontend.graphql.js', ['const query =', ...list], ["fetch('/graphql'", ...oneAddress], ['if (errors)', ...errors]],
          grpc: ['frontend.grpc.js', ['fetch(`/books/${grade}`)', ...noGrpc], ['if (!response.ok)', 'If the store room does not answer, the shop tells the page with a normal error number.', 'Store room badhil sollala na, kadai adha oru saadhaarana error number la page-ku sollum.'], ['await response.json()', ...samePage]],
          soap: ['frontend.soap.js', ['const form =', ...form], ['SOAPAction:', ...action], ["texts('faultstring')", ...fault]],
        }),
      },
      {
        name: 'Angular', comment: '//',
        variants: variants({
          rest: ['frontend.angular.rest.ts', ['this.http.get<Book[]>', ...address], ['books.map(', ...onlyNames], ['e.status === 404', ...noClass]],
          graphql: ['frontend.angular.graphql.ts', ['const query =', ...list], ["'/graphql'", ...oneAddress], ['errors || !data', ...errors]],
          grpc: ['frontend.angular.grpc.ts', ['this.http.get<Book[]>', ...noGrpc], ['next: (books)', ...samePage], ['error: (e', 'If the store room does not answer, the shop tells the page with a normal error number.', 'Store room badhil sollala na, kadai adha oru saadhaarana error number la page-ku sollum.']],
          soap: ['frontend.angular.soap.ts', ['const form =', ...form], ['SOAPAction:', ...action], ["'faultstring'", ...fault]],
        }),
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Mainly used here',
    about: {
      en: 'The style is chosen and built here. Each sample gives the books of a class, in one of the four styles. The gRPC sample has the shop and the store room in one file, so you can see both sides.',
      ta: 'Endha style nu mudivu pannuradhum, adha kattuvadhum inga thaan. Ovvoru sample-um oru class oda books-a kudukum, naalu style la oru style la. gRPC sample la kadai-um store room-um ore file la iruku, so rendu pakkathaiyum paakalam.',
    },
    samples: [
      {
        name: 'Node.js', comment: '//',
        variants: variants({
          rest: ['backend.rest.mjs', ['request.url.match', ...clear], ["'Cache-Control'", ...copy], ['JSON.stringify(BOOKS[grade])', ...full]],
          graphql: ['backend.graphql.mjs', ['the package "graphql"', 'This sample needs a package: graphql. It reads the list, checks it and packs the answer.', 'Indha sample-ku graphql nu oru package venum. Adhu list-a padichu, check panni, badhil-a pack pannum.'], ['text.length > 2000', 'This is the limit of step 6. Big services also limit how deep a list may go and how much work it makes.', 'Step 6 la paatha limit idhu thaan. Periya service la, list evlo aazhama pogalam, evlo velai tharum nu kooda limit vepanga.'], ['send(200, await graphql(', 'The library picks only the parts on the list. We wrote no code for each page.', 'List la irukura part-a mattum library edukum. Ovvoru page-kum nu thaniya code ezhudhala.']],
          grpc: ['backend.grpc.mjs', ['the packages "@grpc/grpc-js"', `${book[0]} The two packages in this line read it.`, `${book[1]} Indha line la irukura rendu package-um adha padikum.`], ['store.addService(', ...store], ['client.GetBooks(', ...call]],
          soap: ['backend.soap.mjs', ['uses a library', ...sign], ['const envelope =', ...envelope], ['text.match(', ...checked]],
        }),
      },
      {
        name: 'C#', comment: '//',
        variants: variants({
          rest: ['backend.rest.cs', ['app.MapGet(', ...clear], ['CacheControl', ...copy], ['Results.Json(books)', ...full]],
          graphql: ['backend.graphql.cs', ['the packages "HotChocolate', 'This sample needs the packages of Hot Chocolate, HotChocolate.AspNetCore and HotChocolate.Types.Analyzers. They read the list, check it and pack the answer. The word Types in the next line gives AddTypes its name.', 'Indha sample-ku Hot Chocolate oda package venum: HotChocolate.AspNetCore, HotChocolate.Types.Analyzers. Adhu list-a padichu, check panni, badhil-a pack pannum. Adutha line la irukura Types thaan AddTypes-ku peru kudukudhu.'], ['.AddMaxExecutionDepthRule(5)', 'This is a limit as in step 6. It does not count the things. It counts how deep a list goes inside a list.', 'Step 6 maari idhuvum oru limit. Porul-a ennadhu, list kulla list evlo aazhama pogudhu nu ennum.'], ['GetBooks(int grade) =>', 'We give the full books. The library sends only the parts that are on the list.', 'Naama mulu book-a kudukurom. List la irukura part-a mattum library anuppum.']],
          grpc: ['backend.grpc.cs', ['the package "Grpc.AspNetCore"', `${book[0]} The package in this line makes C# code from it.`, `${book[1]} Indha line la irukura package adhula irundhu C# code-a undaakum.`], ['client.GetBooksAsync(', ...call], ['class StoreRoom', ...store]],
          soap: ['backend.soap.cs', ['uses a library', ...sign], ['IResult Send(', ...envelope], ['XDocument.LoadAsync', ...checked]],
        }),
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Small part',
    about: {
      en: 'The settings here open the right door for each style. REST can use a copy near the user. GraphQL needs limits. gRPC stays inside, between our own servers. SOAP is open only for a known partner. In Kubernetes, one file holds the doors of the first three styles.',
      ta: 'Ovvoru style-kum sariyaana kadhava indha setting thaan thirakum. REST user pakkathula oru copy vechukalam. GraphQL-ku limit venum. gRPC veliya varadhu, namma server-ku naduvula mattum thaan irukum. SOAP therinja partner-ku mattum thaan. Kubernetes la, mudhal moonu style oda kadhavum ore file la iruku.',
    },
    samples: [
      {
        name: 'NGINX', comment: '#',
        variants: variants({
          rest: ['devops.nginx.rest.conf', ['proxy_cache_path', 'This is the small stand near the homes. Ready sets are kept here as copies.', 'Veetu pakkathula irukura chinna kadai idhu thaan. Ready set oda copy inga irukum.'], ['proxy_cache_valid 200 10m', 'A good answer is kept for 10 minutes. But our shop also sends Cache-Control, and NGINX follows that first. Here both say 10 minutes.', 'Nalla badhil 10 nimisham inga irukum. Namma kadai Cache-Control-um anuppudhu, NGINX adha thaan mudhalla paakum. Inga rendume 10 nimisham thaan.'], ['add_header X-Cache', 'With this line you can see in the browser if the answer was a copy.', 'Badhil copy-a illaya nu, indha line irundha browser laye paakalam.']],
          graphql: ['devops.nginx.graphql.conf', ['limit_req_zone', 'The query itself can be work for the server. So one home may send only 10 in a second.', 'Query-e server-ku oru velai thaan. So oru veetla irundhu oru second-ku 10 mattum thaan anuppalam.'], ['client_max_body_size 2k', 'A very long list is stopped at the door, before the worker sees it. This is the limit of step 6.', 'Romba periya list vaasal laye ninnudum, worker kitta varave varadhu. Step 6 la paatha limit idhu thaan.'], ['burst=20 nodelay', 'A page may send a few at once. If more than that come, the answer is an error.', 'Page konjam query-a ore nerathula anuppalam. Adhukum mela vandha error thaan varum.']],
          grpc: ['devops.nginx.grpc.conf', ['upstream store_rooms', 'There are two store rooms here, and NGINX shares the calls between them.', 'Inga rendu store room iruku, call ellathaiyum NGINX rendukum pirichu kudukum.'], ['http2 on', 'gRPC travels over HTTP/2. Without this line the calls do not work.', 'gRPC HTTP/2 mela thaan pogum. Indha line illa na call vela seiyadhu.'], ['grpc_pass', 'This is a special word for gRPC. It is not a translator, so web pages still cannot call it.', 'Idhu gRPC-kunu irukura thani vaarthai. Idhu translator illa, so web page innum idha call panna mudiyadhu.']],
          soap: ['devops.nginx.soap.conf', ['allow 203.0.113.10', 'Only this one partner may come in. For all others the answer is 403.', 'Indha oru partner mattum thaan ulla varalam. Matha ellarukum 403 thaan badhil.'], ['client_max_body_size 5m', 'Forms are long, so a bigger message is allowed than usual. The usual limit is 1 MB.', 'Form neelama irukum, so vazhakatha vida periya message-a vidurom. Vazhakama 1 MB thaan limit.'], ['proxy_read_timeout 120s', 'Checking a form can take time, so NGINX waits longer for the answer.', 'Form-a check panna neram aagalam, so NGINX badhil-ku konjam adhiga neram wait pannum.']],
        }),
      },
      {
        name: 'Kubernetes', comment: '#',
        file: 'devops.kubernetes.yaml',
        notes: [
          note('path: /books', 'The door for ready sets. The address /books and everything below it, such as /books/5, goes to the REST program.', 'Ready set-ku irukura kadhavu. /books-um, adhukku keela irukuradhum, /books/5 maari, REST program-ku pogum.'),
          note('path: /graphql', 'The door for lists. It is only this one address, so Exact is enough.', 'List-ku irukura kadhavu. Indha ore address thaan, so Exact podhum.'),
          note('clusterIP: None', 'gRPC keeps one line open, so a normal Service sends all calls of that line to the same store room. With None, the caller sees them all. It must then share the calls by itself.', 'gRPC oru line-a open-laye vechukum, so saadhaarana Service la andha line oda ella call-um ore store room-ku thaan pogum. None potta, call pannura program ellathaiyum paakkum. Apram adhuve thaan call-a pirichu anuppanum.'),
        ],
      },
    ],
  },
]
