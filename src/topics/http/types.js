// The five common methods, and the three versions of HTTP, each taught with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` and a `computer` version, each in `en` and `ta`.
const BOOK = [{ no: 1, items: { rice: 2 } }, { no: 2, items: { sugar: 1 } }, { no: 3, items: { dal: 1 } }]
const BOTH = [{ no: 1, items: { rice: 2, sugar: 1 } }]
const one = (book, ...script) => ({ homes: 1, every: 1.4, papers: ['ask'], daily: true, book, scripts: [script] })

export const typesIntro = {
  title: 'Not every message is the same',
  text: {
    en: 'Reading an order is safe. Cancelling one is not. So the message must say clearly what should happen, and that is why there are different methods. HTTP itself also grew. Pages got bigger, so people found faster ways to carry many messages. Pick one, and see its good day and its bad day.',
    ta: 'Order-a padikuradhu la aabathu illa. Cancel pannuradhu apdi illa. So enna nadakanum nu message thelivaa sollanum, adhanala thaan vera vera method iruku. HTTP-um valarndhuduchu. Page ellam perusa aachu, so niraya message-a fast-a eduthutu poga pudhu vazhi kandupudichanga. Onna select panni, adhoda nalla naal, ketta naal rendaiyum paaru.',
  },
}

export const typeGroups = [
  {
    title: 'What do you want done?',
    types: [
      {
        id: 'get', name: 'Only show me', tech: 'GET',
        good: {
          sim: { homes: 3, every: 2, work: 0.4, book: BOOK, scripts: [1, 2, 3].map((no) => [{ do: 'SHOW', no }]) },
          shop: {
            en: 'Three homes ask to see their orders, again and again. The shopkeeper only reads the book. Nothing in it changes, so asking twice harms nobody.',
            ta: 'Moonu veetla irundhum avanga order-a kaata solli thirumba thirumba kekkuranga. Kadaikaaranga book-a padika mattum seiyuranga. Adhula edhuvum maaradhu, so rendu thadava kettalum onnum aagadhu.',
          },
          computer: {
            en: 'Three phones ask to see their orders, again and again. The server only reads its data. Nothing in it changes, so asking twice does no harm.',
            ta: 'Moonu phone adhoda order-a kaata solli thirumba thirumba kekkudhu. Server data-va padika mattum seiyudhu. Adhula edhuvum maaradhu, so rendu thadava kettalum onnum aagadhu.',
          },
        },
        bad: {
          sim: { homes: 5, every: 0.3, work: 1.8, book: [...BOOK, { no: 4, items: { rice: 1 } }, { no: 5, items: { sugar: 2 } }], scripts: [1, 2, 3, 4, 5].map((no) => [{ do: 'SHOW', no }]) },
          shop: {
            en: 'Five homes ask “What is in my order?” all the time. The answer is the same each time, but the shopkeeper must read the book for every slip. A line forms, and everyone waits.',
            ta: 'Anju veetla irundhum “En order la enna iruku?” nu kettute irukanga. Badhil adhe thaan, aana ovvoru slip-kum kadaikaaranga book-a padikanum. Line nikkudhu, ellarum wait pannuranga.',
          },
          computer: {
            en: 'Five phones ask to see their orders all the time. The answer is the same each time, but the server must read its data for every request. A line forms, and all of them wait.',
            ta: 'Anju phone adhoda order-a kaata solli kettute iruku. Badhil adhe thaan, aana ovvoru request-kum server data-va padikanum. Line serudhu, ellame wait pannudhu.',
          },
        },
        gain: {
          shop: { en: 'It is safe. No reply came? Just ask again.', ta: 'Bayame illa. Reply varalaya? Marubadiyum kelu, avlo thaan.' },
          computer: { en: 'It is safe to send again. The answer can also be kept for some time and used again.', ta: 'Marubadiyum anuppinalum onnum aagadhu. Badhil-a konja neram vechu marubadiyum use pannalam.' },
        },
        cost: {
          shop: { en: 'What you ask for is written on the outside of the slip, so never write a secret there.', ta: 'Nee enna kekkura nu slip-ku veliya theriyum. So ragasiyam edhuvum anga ezhudhadha.' },
          computer: { en: 'What you ask for is in the address, and addresses are saved in many places. Never put a password there.', ta: 'Nee kekkuradhu address laye irukum, address niraya edathula save aagum. Password-a anga podave podadha.' },
        },
        when: {
          shop: { en: 'You want to know something and change nothing.', ta: 'Edhaiyum maathama, therinjika mattum venum na.' },
          computer: { en: 'You read something: a page, a list, a photo.', ta: 'Edhavadhu padikanum na: page, list, photo.' },
        },
        real: {
          shop: { en: 'Asking the bank clerk to print what is in your passbook.', ta: 'Bank la un passbook-a print panni kuduka solli kekkuradhu.' },
          computer: { en: 'Opening the news, checking a train time, looking at a product.', ta: 'News open pannuradhu, train time paakuradhu, oru product-a paakuradhu.' },
        },
      },
      {
        id: 'post', name: 'Write a new one', tech: 'POST',
        good: {
          sim: { homes: 2, every: 2, scripts: [[{ do: 'NEW', items: { rice: 2 } }], [{ do: 'NEW', items: { sugar: 1 } }]] },
          shop: {
            en: 'Two homes send new orders. Each slip becomes one new line in the book, and the shopkeeper gives it the next number. When the page is full, a new day starts on a new page.',
            ta: 'Rendu veetla irundhu pudhu order varudhu. Ovvoru slip-um book la oru pudhu line aagudhu, kadaikaaranga adhuku adutha number kudupanga. Page full aana, pudhu naal pudhu page.',
          },
          computer: {
            en: 'Two phones send new orders. Each request makes one new order, and the server gives it the next number. When the list is full, a new day starts with an empty list.',
            ta: 'Rendu phone pudhu order anuppudhu. Ovvoru request-um oru pudhu order-a uruvaakum, server adhuku adutha number kudukum. List full aana, pudhu naal kaali list-oda aarambikum.',
          },
        },
        bad: {
          sim: one([], { do: 'NEW', items: { rice: 2 }, lose: true }),
          shop: {
            en: 'Wind takes the reply on the way home, so the child comes back with nothing. The home thinks the order did not reach, and sends the slip again. Now the book has the same order twice.',
            ta: 'Vazhila kaathu reply-a adichutu poiduchu, kozhandhai verum kaiyoda varudhu. Order pogala nu nenachu, veetla irundhu marubadiyum slip anuppuranga. Ippo book la adhe order rendu thadava iruku.',
          },
          computer: {
            en: 'The internet breaks for a moment and the response is lost. The phone thinks the order did not reach, and sends the request again. Now the server has the same order twice.',
            ta: 'Internet oru nimisham cut aagi, response vazhila miss aagudhu. Order pogala nu nenachu, phone marubadiyum request anuppudhu. Ippo server la adhe order rendu thadava iruku.',
          },
        },
        gain: {
          shop: { en: 'You do not need to know the next number. The shop gives it.', ta: 'Adutha number enna nu unaku theriya vendam. Kadaiye kudukum.' },
          computer: { en: 'The server gives the new number. The body can carry a lot, such as a form or a photo.', ta: 'Pudhu number-a server kudukum. Body la form, photo nu niraya anuppalam.' },
        },
        cost: {
          shop: { en: 'Each slip makes one more. If you are not sure that it reached, ask first before you send it again.', ta: 'Ovvoru slip-um innonna serkum. Pocha nu sandhegam na, marubadiyum anuppuradhuku munnadi kelu.' },
          computer: { en: 'Each request makes one more. Sending it again is risky, so good apps give each order a number of its own, so that the server can find doubles.', ta: 'Ovvoru request-um innonna serkum. Marubadiyum anuppuradhu risk. So nalla app ellam, ovvoru order-kum oru thani number kuduthu, rendu thadava vandha kandupudikum.' },
        },
        when: {
          shop: { en: 'You want to add something that is not in the book yet.', ta: 'Book la innum illadha onna serkanum na.' },
          computer: { en: 'You make something new: an order, a comment, an account.', ta: 'Pudhusa edhavadhu uruvaakanum na: order, comment, account.' },
        },
        real: {
          shop: { en: 'Giving a new form at the post office. They stamp it and give you a number.', ta: 'Post office la oru pudhu form kudukuradhu. Seal pottu, oru number kudupanga.' },
          computer: { en: 'Pressing “Place order” in a shopping app.', ta: 'Shopping app la “Place order” nu press pannuradhu.' },
        },
      },
      {
        id: 'put', name: 'Write it all again', tech: 'PUT',
        good: {
          sim: one(BOTH, { do: 'AGAIN', no: 1, items: { rice: 5, sugar: 1 }, lose: true }),
          shop: {
            en: 'The home writes order 1 again, complete: rice 5 kg and sugar 1 kg. Wind takes the reply, and the child comes back with nothing. So the home sends the same slip again. No harm: there is still one order, and it is right.',
            ta: 'Order 1-a mulusa marubadiyum ezhudhuranga: rice 5 kg, sugar 1 kg. Kaathu reply-a adichutu pogudhu, kozhandhai verum kaiyoda varudhu, so adhe slip marubadiyum pogudhu. Onnum aagala: innum ore order thaan, adhuvum correct-a iruku.',
          },
          computer: {
            en: 'The phone sends order 1 again, complete: rice 5 kg and sugar 1 kg. The response is lost, and the phone sends the same request again. No harm: there is still one order, and it is right.',
            ta: 'Phone order 1-a mulusa marubadiyum anuppudhu: rice 5 kg, sugar 1 kg. Response vazhila miss aagudhu, so adhe request marubadiyum pogudhu. Onnum aagala: innum ore order thaan, adhuvum correct-a iruku.',
          },
        },
        bad: {
          sim: one(BOTH, { do: 'AGAIN', no: 1, items: { rice: 5 } }, { do: 'SHOW', no: 1 }),
          shop: {
            en: 'The home wants more rice and writes only “Rice 5 kg”. But this slip takes the place of the whole old order. Then the home asks to see it. The sugar is gone, and nobody asked for that.',
            ta: 'Innum konjam rice venum nu, “Rice 5 kg” nu mattum ezhudhuranga. Aana indha slip pazhaya order mulusukum badhila varum. Apram order-a kaata sonna, sugar poiduchu, adha yaarum kekkala.',
          },
          computer: {
            en: 'The phone wants more rice and sends only “Rice 5 kg”. But this request takes the place of the whole old order. Then the phone asks to see it. The sugar is gone, and nobody asked for that.',
            ta: 'Innum konjam rice venum nu, phone “Rice 5 kg” nu mattum anuppudhu. Aana indha request pazhaya order mulusukum badhila varum. Apram phone order-a kekkudhu, sugar poiduchu, adha yaarum kekkala.',
          },
        },
        gain: {
          shop: { en: 'You can send the same slip two times, and the book looks the same as after one.', ta: 'Adhe slip-a rendu thadava anuppinalum, oru thadava anuppina madhiriye thaan book irukum.' },
          computer: { en: 'You can send it again without fear. The order looks the same as after one time. This is called idempotent.', ta: 'Bayapadama marubadiyum anuppalam. Oru thadava anuppina madhiriye thaan order irukum. Idhuku peru idempotent.' },
        },
        cost: {
          shop: { en: 'You must write everything, even the lines that stay the same.', ta: 'Maaradha line kooda serthu, ellathaiyum ezhudhanum.' },
          computer: { en: 'You must send every part, even the ones that stay the same. What you leave out may be gone.', ta: 'Maaradha part kooda serthu, ellathaiyum anuppanum. Vittadhu poidalam.' },
        },
        when: {
          shop: { en: 'You have the full new order in your hand.', ta: 'Pudhu order mulusa un kaila iruku na.' },
          computer: { en: 'You have the full new version, such as a settings page that is saved as a whole.', ta: 'Pudhu version mulusa unkitta iruku na. Mothama save aagura settings page madhiri.' },
        },
        real: {
          shop: { en: 'Giving a new address card to the school. They throw the old one away.', ta: 'School la pudhu address card kudukuradhu. Pazhaya card-a thooki potruvanga.' },
          computer: { en: 'Saving a file again under the same name in online storage.', ta: 'Online storage la adhe per la oru file-a marubadiyum save pannuradhu.' },
        },
      },
      {
        id: 'patch', name: 'Change one line', tech: 'PATCH',
        good: {
          sim: one(BOTH, { do: 'CHANGE', no: 1, items: { rice: 5 } }),
          shop: {
            en: 'The home writes only what is different: rice 5 kg. The shopkeeper corrects that one line. The sugar stays as it was.',
            ta: 'Enna maaranumo adha mattum ezhudhuranga: rice 5 kg. Kadaikaaranga andha oru line-a mattum maathuranga. Sugar apdiye iruku.',
          },
          computer: {
            en: 'The phone sends only what is different: rice 5 kg. The server corrects that one part. The sugar stays as it was.',
            ta: 'Enna maaranumo adha mattum phone anuppudhu: rice 5 kg. Server andha oru part-a mattum maathudhu. Sugar apdiye iruku.',
          },
        },
        bad: {
          sim: one([{ no: 1, items: { rice: 2 } }], { do: 'ADD', no: 1, items: { rice: 1 }, lose: true }),
          shop: {
            en: 'The slip says “1 kg more”. Wind takes the reply, and the child comes back with nothing. So the home sends the slip again. The shopkeeper adds 1 kg two times. The home wanted 3 kg, and the book says 4 kg.',
            ta: 'Slip la “innum 1 kg” nu iruku. Kaathu reply-a adichutu pogudhu, kozhandhai verum kaiyoda varudhu, slip marubadiyum pogudhu. Kadaikaaranga rendu thadava 1 kg serkuranga. Ketadhu 3 kg, book la 4 kg.',
          },
          computer: {
            en: 'The request says “1 kg more”. The response is lost, and the phone sends the request again. The server adds 1 kg two times. The phone wanted 3 kg, and the order says 4 kg.',
            ta: 'Request la “innum 1 kg” nu iruku. Response vazhila miss aagudhu, phone marubadiyum anuppudhu. Server rendu thadava 1 kg serkudhu. Ketadhu 3 kg, order la 4 kg.',
          },
        },
        gain: {
          shop: { en: 'The slip is short, and the other lines are safe.', ta: 'Slip chinnadhu, matha line ellam bathiram.' },
          computer: { en: 'The request is small, and the other parts are safe.', ta: 'Request chinnadhu, matha part ellam bathiram.' },
        },
        cost: {
          shop: { en: 'Be careful with words such as “more”. Write “make it 3 kg”, then a second slip does no harm.', ta: '“Innum” madhiri word use pannina paathuko. “3 kg aakunga” nu ezhudhu, rendavadhu slip ponalum onnum aagadhu.' },
          computer: { en: 'It may not be safe to send again. “Make it 3 kg” is safe, “1 kg more” is not.', ta: 'Marubadiyum anuppuradhu eppovum safe illa. “3 kg aaku” safe, “innum 1 kg” safe illa.' },
        },
        when: {
          shop: { en: 'Only one small thing in a long order is different.', ta: 'Neelamana order la oru chinna vishayam mattum maaranum na.' },
          computer: { en: 'You change one small part of something big.', ta: 'Periya onnu la oru chinna part mattum maathanum na.' },
        },
        real: {
          shop: { en: 'Asking the tailor to make only the sleeves shorter.', ta: 'Tailor kitta sleeve-a mattum konjam kammi panna sollradhu.' },
          computer: { en: 'Changing only your photo in a chat app.', ta: 'Chat app la un photo-va mattum maathuradhu.' },
        },
      },
      {
        id: 'delete', name: 'Cancel it', tech: 'DELETE',
        good: {
          sim: one(BOOK, { do: 'CANCEL', no: 2 }),
          shop: {
            en: 'The home does not need order 2 any more. The shopkeeper draws a line through it, and it is out of the book. Orders 1 and 3 stay.',
            ta: 'Order 2 ini thevai illa. Kadaikaaranga adhu mela kodu potuduvanga, book la irundhu poiduchu. Order 1, 3 apdiye irukum.',
          },
          computer: {
            en: 'The phone does not need order 2 any more. The server removes it from its data. Orders 1 and 3 stay.',
            ta: 'Phone-ku order 2 ini thevai illa. Server adha data la irundhu eduthudum. Order 1, 3 apdiye irukum.',
          },
        },
        bad: {
          sim: one(BOOK, { do: 'CANCEL', no: 1, wish: 2 }, { do: 'SHOW', no: 1 }),
          shop: {
            en: 'The home wants to cancel order 2, but writes 1 by mistake. The shopkeeper does what the slip says. Order 1 is gone, and when the home asks for it, it is not in the book.',
            ta: 'Order 2-a cancel pannanum, aana thappa 1 nu ezhudhitanga. Slip la irukuradha thaan kadaikaaranga seivanga. Order 1 poiduchu, thirumba kekkum bodhu adhu book la illa.',
          },
          computer: {
            en: 'The phone wants to delete order 2, but sends 1 by mistake. The server does what the request says. Order 1 is gone, and when the phone asks for it, the answer is 404.',
            ta: 'Order 2-a delete pannanum, aana phone thappa 1 nu anuppudhu. Request la irukuradha thaan server seiyum. Order 1 poiduchu, thirumba kekkum bodhu badhil 404.',
          },
        },
        gain: {
          shop: { en: 'The book stays clean. A second slip for the same order does no more harm.', ta: 'Book clean-a irukum. Adhe order-ku rendavadhu slip vandhalum onnum aagadhu.' },
          computer: { en: 'Only this one order goes away. Sending it again does no more harm: it is already gone, so the answer can be 404.', ta: 'Indha oru order mattum thaan poidum. Marubadiyum anuppinalum onnum aagadhu: adhu munnadiye poiduchu, so badhil 404 varalam.' },
        },
        cost: {
          shop: { en: 'What is gone is gone. Check the number before you send the slip.', ta: 'Ponadhu ponadhu thaan. Slip anuppuradhuku munnadi number-a check pannu.' },
          computer: { en: 'Often there is no way back. Good apps ask “Are you sure?”, or keep things in a bin for some days.', ta: 'Mukkalvaasi thirumba kidaikadhu. Nalla app ellam “Are you sure?” nu kekkum, illana konja naal bin la vechirukum.' },
        },
        when: {
          shop: { en: 'You are sure that you do not need it any more.', ta: 'Ini thevaiye illa nu uruthiya theriyum na.' },
          computer: { en: 'Something must go: an old photo, a comment, an item in the cart.', ta: 'Edhavadhu poganum na: pazhaya photo, comment, cart la irukura item.' },
        },
        real: {
          shop: { en: 'Telling the milk person that you need no milk from tomorrow.', ta: 'Naalaila irundhu paal vendam nu paal podravanga kitta sollradhu.' },
          computer: { en: 'Removing one item from your cart.', ta: 'Un cart la irundhu oru item-a remove pannuradhu.' },
        },
      },
    ],
  },
  {
    title: 'How do many messages travel?',
    types: [
      {
        id: 'single', name: 'One at a time', tech: 'HTTP/1.1',
        good: {
          sim: { things: 2, way: 'one', alone: true },
          shop: {
            en: 'The home needs only two things. A child brings the first one, and then goes for the second one. It is simple, and it does not take long.',
            ta: 'Veetuku rendu porul mattum thaan venum. Kozhandhai mudhal porul-a kondu vandhutu, apram rendavadhuku pogudhu. Simple, romba neram aagadhu.',
          },
          computer: {
            en: 'The page needs only two photos. The first request goes and its response comes back. Then the second one goes. It is simple, and it does not take long.',
            ta: 'Page-ku rendu photo mattum thaan venum. Mudhal request poi response varudhu. Apram rendavadhu pogudhu. Simple, romba neram aagadhu.',
          },
        },
        bad: {
          sim: { things: 6, way: 'one', slow: 1 },
          shop: {
            en: 'Now the home needs six things. The shopkeeper takes long to find the second one. Nobody can go before that child is back, so all the others wait at home.',
            ta: 'Ippo aaru porul venum. Rendavadhu porul-a theda kadaikaarangaluku romba neram aagudhu. Andha kozhandhai varama yaarum poga mudiyadhu, so mathavanga ellam veetlaye wait pannuranga.',
          },
          computer: {
            en: 'Now the page needs six photos. The server takes long to find the second one. No request can go before that response is back, so all the others wait.',
            ta: 'Ippo page-ku aaru photo venum. Rendavadhu photo-va theda server-ku romba neram aagudhu. Andha response varama endha request-um poga mudiyadhu, so matha ellam wait pannudhu.',
          },
        },
        gain: {
          shop: { en: 'Everybody knows how to do it, and every shop accepts it.', ta: 'Ellarukum theriyum, ella kadai laiyum idhu nadakum.' },
          computer: { en: 'Every browser and server knows it. You can read its messages with your own eyes.', ta: 'Ella browser-kum server-kum theriyum. Adhoda message-a nee kannala paathe padikalam.' },
        },
        cost: {
          shop: { en: 'One slow thing holds up everything after it. Homes send up to six children on six roads to help, but each road costs too.', ta: 'Oru slow-ana porul, pinnadi varra ellathaiyum niruthidum. Adhanala aaru road la aaru kozhandhai varaikum anuppuranga, aana ovvoru road-kum selavu iruku.' },
          computer: { en: 'One slow response holds up all the requests after it. Browsers open about six connections to help, but each one costs time.', ta: 'Oru slow response, pinnadi irukura ella request-aiyum niruthidum. Adhanala browser aaru connection varaikum open pannum, aana ovvonnukum neram selavu.' },
        },
        when: {
          shop: { en: 'You need only a few things.', ta: 'Konja porul mattum venum na.' },
          computer: { en: 'Small tools and servers that talk to each other with few requests.', ta: 'Chinna tool, illana konja request mattum anuppikura server ellam.' },
        },
        real: {
          shop: { en: 'A clinic with one doctor. The next patient goes in only when the one before comes out.', ta: 'Ore oru doctor irukura clinic. Munnadi ponavanga veliya vandha apram thaan aduthavanga ulla poga mudiyum.' },
          computer: { en: 'A small device with its own settings page, such as a printer.', ta: 'Settings page irukura oru chinna device, printer madhiri.' },
        },
      },
      {
        id: 'line', name: 'Many on one road', tech: 'HTTP/2',
        good: {
          sim: { things: 6, way: 'line' },
          shop: {
            en: 'Six children walk on the same road, one behind the other. Nobody waits for the first one to come back. All six things are at home in a short time.',
            ta: 'Aaru kozhandhainga ore road la, oruthar pinnadi oruthar poranga. Mudhal kozhandhai thirumba varattum nu yaarum wait pannala. Konja nerathula aaru porulum veetla.',
          },
          computer: {
            en: 'Six requests share one connection, one behind the other. No request waits for the first response. All six photos are here in a short time.',
            ta: 'Aaru request ore connection-a share pannudhu, onnu pinnadi onnu. Mudhal response-kaga endha request-um wait pannala. Konja nerathula aaru photo-vum vandhudum.',
          },
        },
        bad: {
          sim: { things: 6, way: 'line', fall: 0 },
          shop: {
            en: 'It rains, and the road is wet. The first child falls. The side for coming home is narrow, and nobody can pass. So everyone behind must stop and wait.',
            ta: 'Mazhai, road ellam eeram. Mudhal kozhandhai keezha vizhundhuduchu. Thirumbi varra pakkam chinnadhu, yaarum thaandi poga mudiyadhu. So pinnadi irukuravanga ellarum ninnu wait pannanum.',
          },
          computer: {
            en: 'The internet is weak, and a piece of the first photo is lost. It must be sent again. The connection keeps everything in order, so all that is behind it must stop and wait.',
            ta: 'Internet weak, mudhal photo oda oru piece vazhila miss aagudhu. Adha marubadiyum anuppanum. Connection ellathaiyum varisaiya vechirukum, so pinnadi irukura ellam ninnu wait pannanum.',
          },
        },
        gain: {
          shop: { en: 'Many things come in the time of one or two trips, and one road is enough.', ta: 'Onnu rendu thadava poitu varra nerathula niraya porul varum, ore road podhum.' },
          computer: { en: 'One connection carries many requests at the same time. Pages with many files open faster.', ta: 'Ore connection la niraya request ore nerathula pogum. Niraya file irukura page fast-a open aagum.' },
        },
        cost: {
          shop: { en: 'When one child falls, all behind must wait.', ta: 'Oru kozhandhai vizhundha, pinnadi irukura ellarum wait pannanum.' },
          computer: { en: 'When one piece is lost on the way, everything on that connection waits.', ta: 'Vazhila oru piece miss aana, andha connection la irukura ellame wait pannum.' },
        },
        when: {
          shop: { en: 'You need many things, and the road is good.', ta: 'Niraya porul venum, road-um nalla iruku na.' },
          computer: { en: 'Almost every website. It is a good choice for pages with many files.', ta: 'Kitta thatta ella website-kum. Niraya file irukura page-ku nalla choice.' },
        },
        real: {
          shop: { en: 'A line of ants on one path, each carrying a grain of rice.', ta: 'Ore vazhila varisaiya pogura erumbu, ovvonnum oru arisi eduthutu pogum.' },
          computer: { en: 'A shopping page with many small pictures.', ta: 'Niraya chinna picture irukura shopping page.' },
        },
      },
      {
        id: 'lanes', name: 'A lane for each one', tech: 'HTTP/3',
        good: {
          sim: { things: 6, way: 'lanes', fall: 0 },
          shop: {
            en: 'It rains again, and the first child falls again. But now each child has a lane. The others walk past and reach home. Only one thing comes late.',
            ta: 'Marubadiyum mazhai, mudhal kozhandhai marubadiyum vizhundhuduchu. Aana ippo ovvoru kozhandhai-kum oru lane iruku. Mathavanga thaandi veetuku vandhuduvanga. Oru porul mattum thaan late.',
          },
          computer: {
            en: 'The internet is weak again, and a piece of the first photo is lost again. But now each photo has its own stream. The others arrive. Only one photo comes late.',
            ta: 'Marubadiyum internet weak, mudhal photo oda oru piece marubadiyum miss aagudhu. Aana ippo ovvoru photo-kum oru thani stream iruku. Matha ellam vandhudum. Oru photo mattum thaan late.',
          },
        },
        bad: {
          sim: { things: 6, way: 'lanes', gate: true },
          shop: {
            en: 'A gate on the way does not let people use the lanes. The children stand there, turn back, and then take the old single road. Everything comes later.',
            ta: 'Vazhila oru gate, adhu lane la yaaraiyum vida maatengudhu. Kozhandhainga anga ninnu, thirumbi vandhu, apram pazhaya road la poranga. Ellame late-a varudhu.',
          },
          computer: {
            en: 'The office network does not let HTTP/3 pass. The requests stop there. After a while the browser gives up on it and uses HTTP/2. Everything comes later.',
            ta: 'Office network HTTP/3-a vida maatengudhu. Request ellam anga ninnudhu. Konja nerathula browser adha vittutu HTTP/2 use pannudhu. Ellame late-a varudhu.',
          },
        },
        gain: {
          shop: { en: 'One who falls does not stop the others.', ta: 'Oruthar vizhundhalum mathavanga nikka vendam.' },
          computer: { en: 'One lost piece does not stop the others. The start is quicker too, and everything is always locked.', ta: 'Oru piece miss aanalum matha ellam nikkadhu. Aarambikuradhum fast, ellame eppovum pooti thaan pogum.' },
        },
        cost: {
          shop: { en: 'Lanes need more work to build, and some gates do not allow them. The old road must stay.', ta: 'Lane poda vela adhigam, sila gate adha vidadhu. So pazhaya road-um irukanum.' },
          computer: { en: 'It is newer, and some networks block it. So servers must also keep HTTP/2 ready.', ta: 'Idhu pudhusu, sila network idha block pannum. So server HTTP/2-vaiyum ready-a vechirukanum.' },
        },
        when: {
          shop: { en: 'The way is often wet, and many things must come.', ta: 'Vazhi adikadi eerama irukum, niraya porul-um varanum na.' },
          computer: { en: 'Many people use it on phones, on trains and in places with weak internet.', ta: 'Niraya per phone la, train la, weak internet irukura edathula use pannuranga na.' },
        },
        real: {
          shop: { en: 'A running race. Each runner has a lane, and one who falls does not stop the rest.', ta: 'Ottapandhayam. Ovvorutharukum oru lane, oruthar vizhundhalum mathavanga oduvanga.' },
          computer: { en: 'Scrolling through short videos while you travel in a bus.', ta: 'Bus la pogum bodhu short video scroll pannuradhu.' },
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
