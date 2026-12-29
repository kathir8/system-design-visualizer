// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
import { allTypes } from './types.js'

const note = (line, en, ta) => ({ line, en, ta })
// One file for each type, with the name of that type. list[id] is the file and its three notes.
const variants = (list) => allTypes.map(({ id, name, tech }) => ({ id, name, tech, file: list[id][0], notes: list[id].slice(1).map((n) => note(...n)) }))

const after = ['The page says which news it has already. So nothing comes twice, and nothing is missed.', 'Endha news varaikum vandhuduchu nu page sollum. So edhuvum rendu thadava varadhu, edhuvum miss aagadhu.']
const rest = ['This is the rest between two questions. A short rest means many empty answers, and a long rest means late news. These are steps 3 and 4.', 'Rendu kelvi-ku naduvula irukura gap idhu. Gap kammi na neraya kaali badhil, gap adhigam na late news. Step 3-um step 4-um idhu thaan.']
const failed = ['One lost question is no problem in polling. The next one brings the news.', 'Polling la oru kelvi pogala naalum paravala. Adutha kelvi la news vandhudum.']
const held = ['It looks like a normal request, but the answer takes its time. This is step 5: stay on the line until there is news.', 'Paaka saadhaarana request thaan, aana badhil vara neram aagum. Idhu thaan step 5: news vara varaikum line-laye iru.']
const again = ['After each answer, ask again at once. This is the new call from step 5.', 'Ovvoru badhilukum apram udane marubadi kekkum. Step 5 la paatha pudhu call idhu thaan.']
const calm = ['Rest a little after an error. Without this, the page would ask a broken server again and again without a stop.', 'Error vandha konjam wait pannum. Idhu illa na, odanja server kitta page nikkaamale kettutu irukum.']
const source = ['One line opens the connection for listening. EventSource is built into every modern browser.', 'Kekkuradhuku connection-a indha ore line open pannum. EventSource ella pudhu browser-laiyum munnadiye iruku.']
const message = ['This runs each time when news comes. There is no question between two of them.', 'Ovvoru news-kum idhu run aagum. Rendu news-ku naduvula kelvi-e illa.']
const alone = ['After a break, the browser usually connects again by itself. But after an error answer, such as 502, it gives up. Then we start a new one.', 'Line cut aana, browser mukkalvaasi adhuvave marubadi connect pannum. Aana 502 maari error badhil vandha, vitrum. Appo namma pudhusa aarambikkanum.']
const open = ['This is the one call of step 6. We add the number of our last news, so that a new connection brings what we missed.', 'Step 6 la paatha ore call idhu thaan. Kadaisi news number-aiyum anuppurom, so marubadi connect aana bodhu miss aanadhum vandhudum.']
const redial = ['On the bad day you saw it: a WebSocket does not come back by itself. So when it closes, we open a new one after 3 seconds. Some lines die silently, so real apps also send a small sign of life now and then, called a ping.', 'Bad day la paathadhu idhu thaan: WebSocket adhuva thirumba varadhu. So close aana, 3 second kazhichu namma pudhusa open pannurom. Sila line sathame illama cut aagum, so unmaiyaana app appappo ping nu oru chinna sign anuppum.']
const speak = ['The page speaks on the same connection. No new request is needed.', 'Page adhe connection la pesudhu. Pudhu request thevai illa.']
const leave = ['Close the line together with the page. If not, it would still take a place on the server.', 'Page close aagum bodhu line-aiyum close pannu. Illana server la oru edatha summa pudichutu irukum.']

const onlyNew = ['Send only what this page does not have yet. This list can be empty.', 'Page kitta illadhadha mattum anuppu. Indha list kaali-yavum irukalam.']
const noCopy = ['Tell everyone on the way to keep no copy. If not, the page could get an old answer again and again.', 'Vazhila yaarum copy vechuka koodadhu nu solludhu. Illana page-ku pazhaya badhil-e thirumba thirumba varalam.']
const atOnce = ['The answer goes out at once, with news or without. The server remembers nobody.', 'News irundhalum illa naalum badhil udane pogum. Server yaaraiyum nyabagam vechukadhu.']
const quiet = ['After 25 quiet seconds, an empty list goes out, and the page asks again. If not, a server on the way could close the silent line.', '25 second news illa na, kaali list pogum, page marubadi kekkum. Illana vazhila irukura server amaidhiya irukura line-a close pannidum.']
const missed = ['After a break, the browser sends the number of the last news by itself. So the server can send what was missed.', 'Line cut aagi thirumba varum bodhu, kadaisi news number-a browser adhuvave anuppum. So miss aanadha server anuppalam.']

export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Important part',
    about: {
      en: 'The page decides how it hears the news: it asks again and again, or it keeps a line open. All pages here do the same small job. They show a list, and each ready cycle appears in it without a reload.',
      ta: 'News eppadi kekkanum nu page thaan mudivu pannum: marubadi marubadi kekkalam, illana line-a open-a vechukalam. Inga ella page-um ore chinna velaiya thaan seiyudhu. Oru list kaatum, ready aana ovvoru cycle-um reload illama adhula varum.',
    },
    samples: [
      {
        name: 'JavaScript', comment: '//',
        variants: variants({
          poll: ['frontend.poll.js', ['fetch(`/news?after=${last}`)', ...after], ['} catch {', ...failed], ['setTimeout(ask, 5000)', ...rest]],
          long: ['frontend.long.js', ['fetch(`/wait?after=${last}`)', ...held], ['    wait();', ...again], ['setTimeout(wait, 3000)', ...calm]],
          sse: ['frontend.sse.js', ['new EventSource(', ...source], ['events.onmessage', ...message], ['EventSource.CLOSED', ...alone]],
          ws: ['frontend.ws.js', ['new WebSocket(', ...open], ['socket.onclose', ...redial], ['socket.send(', ...speak]],
        }),
      },
      {
        name: 'Angular', comment: '//',
        variants: variants({
          poll: ['frontend.angular.poll.ts', ['timer(0, 5000)', ...rest], ['takeUntilDestroyed(),', 'When the user leaves this page, the questions stop. If not, they would go on for nothing.', 'User indha page-a vittu pona, kelviyum nikkum. Illana summa kettutu irukum.'], ["this.http.get<News[]>('/news'", ...after]],
          long: ['frontend.angular.long.ts', ["this.http.get<News[]>('/wait'", ...held], ['retry({', ...calm], ['repeat(),', ...again]],
          sse: ['frontend.angular.sse.ts', ['this.events.close()', ...leave], ['new EventSource(', ...source], ['EventSource.CLOSED', ...alone]],
          ws: ['frontend.angular.ws.ts', ['new WebSocket(', ...open], ['socket.onclose', ...redial], ['this.socket.send(box.value)', ...speak]],
        }),
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Mainly used here',
    about: {
      en: 'The server is the repair shop. It answers at once, or holds the request, or keeps the line open. In these samples a cycle gets ready every 4 seconds, so you can watch the news come. The news lives only in memory, to keep the code small.',
      ta: 'Server thaan namma repair kadai. Udane badhil sollalam, request-a pidichu vekkalam, illana line-a open-a vechukalam. Indha sample la 4 second-ku oru cycle ready aagum, so news varradha nee paakalam. Code chinnadha iruka, news memory la mattum iruku.',
    },
    samples: [
      {
        name: 'Node.js', comment: '//',
        variants: variants({
          poll: ['backend.poll.mjs', ['news.filter(', ...onlyNew], ["'Cache-Control': 'no-store'", ...noCopy], ['response.end(JSON.stringify(fresh))', ...atOnce]],
          long: ['backend.long.mjs', ['for (const answer of [...waiting])', 'There is news, so everyone who waits gets an answer now.', 'News vandhuduchu, so wait pannura ellarukum ippo badhil pogum.'], ['waiting.add(answer)', 'This is the main idea. The request is not answered. The server only remembers it.', 'Idhu thaan mukkiyamaana idea. Request-ku badhil pogala. Server adha nyabagam mattum vechukudhu.'], ['setTimeout(answer, 25_000)', ...quiet]],
          sse: ['backend.sse.mjs', ['const write =', 'News is plain text here: a number, the words, and an empty line at the end. This is the format of Server-Sent Events.', 'News inga saadhaarana text thaan: oru number, vaarthai, kadaisila oru kaali line. Server-Sent Events oda format idhu thaan.'], ["'text/event-stream'", 'This tells the browser: the answer is a stream, so do not wait for its end.', 'Browser kitta idhu solludhu: badhil oru stream, mudiyura varaikum wait pannadha.'], ["request.headers['last-event-id']", ...missed]],
          ws: ['backend.ws.mjs', ["server.on('upgrade'", 'A WebSocket knocks on the door as a normal request, and asks to be changed into an open line. Node.js calls this “upgrade”.', 'WebSocket mudhal-la saadhaarana request-a thaan varum, apram open line-a maatha solli kekkum. Node.js idha “upgrade” nu solludhu.'], ["createHash('sha1')", 'The server mixes the key of the browser with a fixed text, and sends the result back. So the browser knows that this server really speaks WebSocket.', 'Browser kudutha key-oda oru fixed text-a serthu, server result-a thiruppi anuppum. So indha server-ku WebSocket theriyum nu browser-ku puriyum.'], ['byte ^ mask', 'A browser mixes every message with 4 random bytes. It sends them along, so the server can turn the text back. The package ws does all of this for you.', 'Browser ovvoru message-aiyum 4 random byte oda kalandhu anuppum. Andha 4 byte-um kooda varum, so server text-a thirumba eduthukum. Idhellam ws package unakaga pannidum.']],
        }),
      },
      {
        name: 'C#', comment: '//',
        variants: variants({
          poll: ['backend.poll.cs', ['CacheControl = "no-store"', ...noCopy], ['news.Where(', ...onlyNew], ['return Results.Json(fresh)', ...atOnce]],
          long: ['backend.long.cs', ['if (fresh.Length > 0)', 'Is there news already? Then nobody has to wait.', 'News munnadiye iruka? Appo yaarum wait panna thevai illa.'], ['await Task.WhenAny(', ...quiet], ['bell.SetResult()', 'This rings the bell. Everyone who waits wakes up and gets an answer.', 'Idhu bell adikudhu. Wait pannura ellarum ezhundhu badhil vaangikuvanga.']],
          sse: ['backend.sse.cs', ['[FromHeader(Name = "Last-Event-ID")]', ...missed], ['yield return', 'One piece of news goes out here, with its number. The loop goes on, so the answer never ends.', 'Oru news number-oda inga pogudhu. Loop thodarndhu odum, so badhil mudiyave mudiyadhu.'], ['bell.WaitAsync(gone)', 'Wait quietly for the next news. When the page is closed, the waiting stops, and the place is free again.', 'Adutha news-ku amaidhiya wait pannum. Page close aana, wait nikkum, andha edam free aagum.']],
          ws: ['backend.ws.cs', ['AcceptWebSocketAsync()', 'The normal request becomes an open line here. The method must keep running as long as the line is open.', 'Saadhaarana request inga open line-a maarudhu. Line open-a irukura varaikum indha method odanum.'], ['Task.WhenAny(Tell(), Hear())', 'Two loops run side by side: one tells the news, and one hears the page. This is “both sides talk” from step 6.', 'Rendu loop pakkathula pakkathula odum: onnu news sollum, onnu page solradha kekkum. Step 6 la “rendu perum pesuranga” nu paathadhu idhu thaan.'], ['foreach (var item in fresh)', 'News that came during a break is sent first, because the page told us its last number.', 'Line cut aana neram vandha news mudhal-la pogum, yen na page kadaisi number-a solliduchu.']],
        }),
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Important part',
    about: {
      en: 'Often another server stands in front of yours, such as NGINX or HAProxy. It was made for short questions and quick answers. An open line looks strange to it, so you must tell it: do not hang up, do not collect, and do not take too many.',
      ta: 'Un server-ku munnadi mukkalvaasi innoru server irukum, NGINX illana HAProxy maari. Adhu chinna kelvi, seekiram badhil, idhukaga senjadhu. Open line adhuku pudhusu, so nee thaan sollanum: cut pannadha, sekkadha, thevaiku mela eduthukadha.',
    },
    samples: [
      {
        name: 'NGINX', comment: '#',
        variants: variants({
          poll: ['devops.nginx.poll.conf', ['limit_req_zone', 'This stops the busy phone of step 3. One internet address can ask only 2 times in a second.', 'Step 3 la phone nikkaama adichadhu illa, adha idhu thadukum. Oru internet address oru second-ku 2 thadava thaan kekkalam.'], ['burst=10', 'If a few apps in one house ask at the same moment, that is fine. Only when far too many come, the rest are stopped.', 'Ore veetla konjam app ore nerathula ketta paravala. Alavuku meeri neraya vandha mattum thaan niruthum.'], ['limit_req_status 429', '429 is the normal number for “too many questions”. The page can then rest a little longer.', '“Romba neraya kelvi” nu solra number 429. Page appo konjam adhigama rest edukalam.']],
          long: ['devops.nginx.long.conf', ['limit_conn_zone', 'Each waiting request takes a place, as in step 7. So we count the lines of each internet address.', 'Step 7 maari, wait pannura ovvoru request-um oru edatha pudikum. So ovvoru internet address oda line-aiyum ennurom.'], ['limit_conn lines 20', 'More than 20 at the same time are refused. So one visitor cannot take all the places.', 'Ore nerathula 20 ku mela na ulla vidadhu. So oruthare ella edathaiyum edukka mudiyadhu.'], ['proxy_read_timeout 40s', 'This must be longer than the 25 quiet seconds of the shop. If not, NGINX hangs up just before the answer.', 'Kadai amaidhiya irukura 25 second-a vida idhu adhigama irukanum. Illana badhil varradhuku munnadiye NGINX cut pannidum.']],
          sse: ['devops.nginx.sse.conf', ['proxy_buffering off', 'NGINX normally collects a part of the answer before it passes it on. Here, that would make the news late, so we switch it off.', 'NGINX saadhaarana-ma badhil-a konjam sethu vechu thaan anuppum. Inga adhanaala news late aagum, so adha off pannurom.'], ['proxy_read_timeout 1h', 'Without this line, NGINX hangs up after 60 quiet seconds. The browser would connect again, but that is work for nothing.', 'Indha line illa na, 60 second amaidhiya irundha NGINX cut pannidum. Browser marubadi connect pannum, aana adhu veen velai.'], ['proxy_cache off', 'Off is the normal value. We still write it, so that a copy setting for the whole site can never catch these live lines.', 'Off thaan saadhaarana value. Aanalum ezhudhurom, yen na mulu site-ku copy setting pota kooda, indha live line-a adhu thoda koodadhu.']],
          ws: ['devops.nginx.ws.conf', ['proxy_http_version 1.1', 'This way of opening a WebSocket belongs to HTTP/1.1. Older versions of NGINX speak 1.0 to the shop, so we say it clearly.', 'WebSocket-a ippadi open panradhu HTTP/1.1 la irukura vazhi. Pazhaya NGINX kadai kitta 1.0 la pesum, so thelivaa solrom.'], ['proxy_set_header Upgrade', 'The page asks to change the request into an open line. NGINX must pass this wish on to the shop.', 'Request-a open line-a maatha page kekkudhu. Adha NGINX kadai kitta sollanum.'], ['proxy_read_timeout 1h', 'A quiet chat is still a chat. Without this line, NGINX hangs up after 60 seconds without a word from the shop.', 'Chat amaidhiya irundhalum adhu chat thaan. Indha line illa na, kadai 60 second pesala na NGINX cut pannidum.']],
        }),
      },
      {
        name: 'HAProxy', comment: '#',
        file: 'devops.haproxy.cfg',
        notes: [
          note('timeout server 60s', 'For polling, long polling and Server-Sent Events: the shop may be quiet for 60 seconds. If your news can be rarer, send a small sign of life in between, as the Node.js sample for listening does.', 'Polling, long polling, Server-Sent Events, moonukum: kadai 60 second amaidhiya irukalam. News adha vida kammiya varum na, naduvula “innum iruken” nu oru chinna sign anuppu. Kekka mattum irukura Node.js sample la adhu iruku.'),
          note('timeout tunnel 1h', 'For WebSocket: an open line may be quiet for one hour before HAProxy closes it.', 'WebSocket-ku: open line oru mani neram amaidhiya irundha apram thaan HAProxy close pannum.'),
          note('maxconn 10000', 'This is the number of lines from step 7. When all are taken, a new visitor must wait outside until one is free.', 'Step 7 la paatha line oda count idhu thaan. Ellam full aana, pudhusa varravanga oru edam free aagura varaikum veliya wait pannanum.'),
        ],
      },
    ],
  },
]
