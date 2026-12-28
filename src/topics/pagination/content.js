// All words for this topic. Explanations have `en` (simple English) and `ta` (Tanglish).
// Headings, questions and answers are always English. The first view is called Home here, not Shop.
// Change any line here without touching the animation code.

export const steps = [
  {
    title: 'Everything in one go',
    shop: {
      en: 'Rajam Teacher does not work any more, and her knees hurt. Soon it is Teachers’ Day, and her old pupils send cards. Twenty hang on one long string, the newest next to the door. Each new card gets the next number. Her grandson Surya reads them all aloud, without a break. After six cards she falls asleep, and the rest is for nothing.',
      ta: 'Rajam Teacher retire aagitanga, avangaluku muzhangaal vali. Teachers’ Day varapogudhu, pazhaya students card anuppuranga. Oru neelamana kayithula irubadhu card thonguthu, pudhusu vaasal pakkathula. Ovvoru pudhu card-kum adutha number. Peran Surya niruthaama ellathaiyum saththama padikuranga. Aaru card mudinjadhum Teacher thoongidranga, meedhi ellam waste.',
    },
    computer: {
      en: 'A school app has a long list of posts, the newest first. Each new post gets the next number, its ID. A phone asks for the list, and the server sends all twenty. But the user looks at only six and puts the phone away. The rest still comes, for nothing. A real list can have lakhs of posts.',
      ta: 'Oru school app la neelamana post list iruku, pudhusu mela. Ovvoru pudhu post-kum adutha number, adhu thaan ID. Phone list-a kekkudhu, server irubadhaiyum anuppudhu. Aana user aaru post mattum paathutu phone-a vechiduranga. Meedhi ellam summa varudhu, waste thaan. Unmaiyana list la latcha kanakula post irukalam.',
    },
  },
  {
    title: 'Four at a time',
    shop: {
      en: 'Now Surya reads only four cards and stops. He waits beside the last one. When Teacher wants more, she says, “Next four, please”, and he reads on. So she hears a few cards, takes a short rest, and stays awake.',
      ta: 'Ippo Surya naalu card mattum padichutu niruthuranga. Kadaisiya padicha card pakkathulaye wait pannuranga. Teacher-ku innum venumna, “Adutha naalu padi” nu solluvanga, avanga thodarndhu padipanga. So Teacher konja card kettutu, konjam rest eduthutu, thoongama irukanga.',
    },
    computer: {
      en: 'Now the server sends only four posts. When the user wants more, the phone asks for the next four. One such part is called a page, and sending a long list in pages is called pagination. The first posts are there quickly. For now, the server waits and keeps the place.',
      ta: 'Ippo server naalu post mattum anuppudhu. User-ku innum venumna, phone adutha naala kekkum. Ippadi oru paguthi-ku peru page, neela list-a page page-a anuppuradhuku peru pagination. Mudhal post ellam seekiram vandhidum. Ippodhaiku server wait panni, vitta edatha nyabagam vechikudhu.',
    },
  },
  {
    title: 'Count first, then read',
    shop: {
      en: 'Surya cannot stand there all day. So he goes out to play, and his cousin Diya reads the next four. After her, he comes back. But the new reader never knows where the last one stopped. Teacher knows only how many cards she heard: “Skip four.” So the reader counts from the door. Each time there is more to count.',
      ta: 'Surya-aala naal mulukka angaye nikka mudiyadhu. So avanga velayada poidranga, adutha naala cousin Diya padikuranga. Avangaluku apram Surya marubadi varanga. Aana munnadi padichavanga enga niruthinanga nu adutha aalu-ku theriyadhu. Ethana card kettom nu mattum thaan Teacher-ku theriyum: “Naala thaandi padi.” So vaasal la irundhu ennanum. Ovvoru thadavaiyum enna vendiyadhu adhigam aagudhu.',
    },
    computer: {
      en: 'A server cannot wait for every phone. It forgets, and the next request can reach another server. So the phone says: skip four posts, send four. The number to skip is called the offset. The database must first go past all these posts. So each page takes longer than the one before.',
      ta: 'Ovvoru phone-kum server-aala wait panna mudiyadhu. Adhu marandhudum, adutha request vera server-ku pogalam. So phone solludhu: naalu post-a thaandi, naalu anuppu. Thaanda vendiya number-ku peru offset. Database mudhalla andha post ellathaiyum thaandi poganum. So ovvoru page-um munnadi page-a vida late aagudhu.',
    },
  },
  {
    title: 'Something new, and one comes twice',
    shop: {
      en: 'Teacher has heard four cards, down to 17. Then a new card comes. It hangs next to the door, and all the others move one place. “Skip four,” says Teacher. Diya counts four and reads on. But the fifth card is now 17 again. After the next new card, 14 comes twice too.',
      ta: 'Teacher naalu card kettutanga, kadaisiya 17. Appo oru pudhu card varudhu. Adha vaasal pakkathula maatuna, matha ellam oru edam thalli pogudhu. “Naala thaandi padi” nu Teacher solluranga. Diya naalu enni, apram padikuranga. Aana anjavadhu card ippo marubadiyum 17! Adutha pudhu card vandhadhum, 14-um rendu thadava varudhu.',
    },
    computer: {
      en: 'The phone has four posts, down to 17. Then somebody writes a new post. It goes to the top, and all the others move one place. The phone says: skip four. But the fifth post is now 17 again, so the user sees it twice. After the next new post, 14 comes twice too.',
      ta: 'Phone kitta naalu post iruku, kadaisi 17. Appo yaaro oru pudhu post poduranga. Adhu mela varudhu, matha ellam oru edam thalli pogudhu. Phone solludhu: naala thaandu. Aana anjavadhu post ippo marubadiyum 17, so user adha rendu thadava paakuranga. Adutha pudhu post vandhadhum, 14-um rendu thadava varudhu.',
    },
  },
  {
    title: 'One is gone, and another is never read',
    shop: {
      en: 'Teacher has heard 20, 19, 18 and 17. Then somebody takes card 19 home to write it better, and the cards behind it move up. “Skip four,” says Teacher. But the fourth card is now 16, so Diya skips it. Teacher misses 16, and nobody notices. Later 14 is taken away, and she misses 11.',
      ta: 'Teacher 20, 19, 18, 17 kettutanga. Appo yaaro card 19-a innum nalla ezhudha veetuku eduthutu poranga, pinnadi irukura card ellam munnadi varudhu. “Naala thaandi padi” nu Teacher solluranga. Aana naalavadhu card ippo 16, so Diya adhaiyum thaandidranga. Teacher 16-a miss pannidranga, adhu yaarukum theriyave illa. Apram 14-a eduthutu poranga, 11-um miss aagudhu.',
    },
    computer: {
      en: 'The phone has the posts 20, 19, 18 and 17. Then somebody deletes post 19, and the posts behind it move up. The phone says: skip four. But the fourth post is now 16, so the database skips it. The user misses 16, and there is no error message. Later 14 is deleted, and 11 is missed.',
      ta: 'Phone kitta 20, 19, 18, 17 post iruku. Appo yaaro post 19-a delete pannuranga, pinnadi irukura post ellam munnadi varudhu. Phone solludhu: naala thaandu. Aana naalavadhu post ippo 16, so database adhaiyum thaandidudhu. User 16-a miss pannuranga, error message edhuvum varala. Apram 14 delete aagudhu, 11-um miss aagudhu.',
    },
  },
  {
    title: 'Remember the last one, not the count',
    shop: {
      en: 'Now Teacher remembers the last card that she heard: “After 17, please.” The cards hang in the order of their numbers. So Diya goes straight to 17 and reads on. A new card comes, and later one is taken away. Still nothing comes twice, and nothing is skipped. The new card 21 must wait until Teacher starts from the door again.',
      ta: 'Ippo Teacher kadaisiya ketta card-a nyabagam vechikuranga: “17-ku apram padi.” Card ellam number order la thonguthu. So Diya nera 17 kitta poi, adhuku apram padikuranga. Oru pudhu card varudhu, apram oru card-a edukuranga. Appavum edhuvum rendu thadava varala, edhuvum vidupadala. Pudhu card 21 mattum, Teacher marubadi vaasal la irundhu aarambikura varaikum wait pannanum.',
    },
    computer: {
      en: 'Now the phone remembers the last post that it got: after 17, send four. This mark is called a cursor. An index keeps the IDs in order, so the database finds 17 quickly. A new post comes, and later one is deleted. Still nothing comes twice, and nothing is skipped. Post 21 shows up when the app starts from the top again.',
      ta: 'Ippo phone kadaisiya vandha post-a nyabagam vechikudhu: 17-ku apram naalu anuppu. Indha adaiyaalathuku peru cursor. Index ID-a order la vechiruku, so database 17-a seekiram kandupudikudhu. Oru pudhu post varudhu, apram onnu delete aagudhu. Appavum edhuvum rendu thadava varala, edhuvum vidupadala. App marubadi mela irundhu aarambikum bodhu post 21 varum.',
    },
  },
  {
    title: 'When two look the same',
    shop: {
      en: 'Today the cards with the most flowers hang in front. “After 3 flowers,” says Teacher. But three cards have 3 flowers, and she has heard only one of them. Diya goes past the other two, so Teacher misses them. Then they try again, and Teacher says more: “After 3 flowers, card 12.” Now nothing is skipped.',
      ta: 'Inaiku adhiga poo irukura card munnadi thonguthu. “3 poo-ku apram padi” nu Teacher solluranga. Aana 3 poo iruka card moonu iruku, adhula onna thaan avanga kettanga. Diya matha rendaiyum thaandi poidranga, so Teacher adha miss pannuranga. Apram marubadi try pannuranga, ippo Teacher innum theliva solluranga: “3 poo, card 12, adhuku apram.” Ippo edhuvum vidupadala.',
    },
    computer: {
      en: 'Today the posts with the most likes come first. The cursor says only: after 3 likes. But three posts have 3 likes, and the phone has only one of them. The database goes past the other two, so the user misses them. Now the cursor gets a second part, the ID, which never comes twice: after 3 likes, post 12.',
      ta: 'Inaiku adhiga like vaangina post mudhalla varudhu. Cursor solradhu ivlo thaan: 3 like-ku apram. Aana 3 like irukura post moonu iruku, phone kitta onnu thaan iruku. Database matha rendaiyum thaandi poidudhu, so user adha miss pannuranga. Ippo cursor-ku innoru paguthi, ID. Adhu rendu thadava varadhu: 3 like, post 12, adhuku apram.',
    },
  },
  {
    title: 'Is there more?',
    shop: {
      en: 'Now only eight cards hang there. Teacher has heard them all, but she does not know it. “After 1, please.” Surya walks to the end and finds nothing. So they make a rule. After four cards, the reader looks if one more hangs there. “There is more”, or “That was all”. Now nobody walks for nothing.',
      ta: 'Ippo ettu card thaan thonguthu. Teacher ellathaiyum kettutanga, aana adhu avangaluku theriyadhu. “1-ku apram padi.” Surya kadaisi varaikum poi paakuranga, onnume illa. So oru rule podranga. Naalu card padichadhum, innoru card iruka nu paakanum. “Innum iruku”, illana “Avlo thaan” nu sollanum. Ippo yaarum summa nadakka vendam.',
    },
    computer: {
      en: 'Now the list has only eight posts. The phone has them all, but it does not know that. It asks again and gets an empty page. So the server makes a rule: it looks for one post more than it sends. With each page it says if there is more. At the end the phone stops asking.',
      ta: 'Ippo list la ettu post thaan. Phone kitta ellame iruku, aana adhu phone-ku theriyadhu. Marubadi kekkudhu, kaali page varudhu. So server oru rule vechikudhu: anuppuradha vida oru post adhigama thedi paakum. Ovvoru page koodavum innum iruka nu sollidum. Kadaisi la phone kekkuradha niruthidum.',
    },
  },
  {
    title: 'You use this every day',
    shop: {
      en: 'It is Teachers’ Day. Between the readings new cards come, two at a time. Teacher hears the others four by four, and nothing comes twice. After “That was all” she says, “Now from the door again.” There hang the four new cards. So today she hears all sixteen.',
      ta: 'Inaiku Teachers’ Day. Padikuradhuku naduvula pudhu card varudhu, ovvoru thadavaiyum rendu. Teacher matha card-a naalu naala kekkuranga, edhuvum rendu thadava varala. “Avlo thaan” nu sonnadhum, “Ippo marubadi vaasal la irundhu padi” nu solluranga. Anga naalu pudhu card thonguthu. So inaiku padhinaaraiyum kettuduranga.',
    },
    computer: {
      en: 'It is the evening of a cricket final, and people write new posts. You scroll down, and older posts come page by page. Nothing comes twice. At the end you go to the top and pull down. The app asks for the first page again, and there are the four new posts. Many chats and photo apps work in this way.',
      ta: 'Cricket final nadakura evening, ellarum pudhu post poduranga. Nee keezha scroll panna, pazhaya post page page-a varudhu. Edhuvum rendu thadava varala. Kadaisi la mela poi, keezha izhukura. App mudhal page-a marubadi kekkudhu, anga naalu pudhu post iruku. Neraya chat app, photo app ippadi thaan vela seiyudhu.',
    },
  },
]

export const tryIt = {
  title: 'Now it is your turn',
  shop: {
    en: 'This time you decide in the house. Choose how the next reader finds the place: count from the door, or go on after the last card. Then hang a new card on the string, or take one away. It happens before the next reader comes. Can you make Teacher hear one twice, or miss one? And how do you fix it?',
    ta: 'Indha thadava veetla nee thaan mudivu pannura. Adutha aalu edatha eppadi kandupudikanum nu choose pannu: vaasal la irundhu ennanuma, illa kadaisi card-ku apram poganuma? Apram oru pudhu card maatu, illana onna edu. Adutha aalu varadhukulla adhu nadandhidum. Teacher oru card-a rendu thadava kekka, illana miss panna vekka mudiyuma? Adha eppadi sari pannuva?',
  },
  computer: {
    en: 'This time the server is yours. Choose how it finds the next page: with an offset, or with a cursor. Then write a new post, or delete one. It happens before the next page is asked for. Can you make the user see one twice, or miss one? And how do you fix it?',
    ta: 'Indha thadava server unnudhu. Adutha page-a adhu eppadi kandupudikanum nu choose pannu: offset-a, cursor-a? Apram oru pudhu post podu, illana onna delete pannu. Adutha page-a kekkuradhukulla adhu nadandhidum. User oru post-a rendu thadava paaka, illana miss panna vekka mudiyuma? Adha eppadi sari pannuva?',
  },
}

export const recap = {
  line: {
    en: 'Pagination means that a long list comes in small parts. The next part is found by counting, which can go wrong when the list changes, or with a cursor, which remembers the last thing you got.',
    ta: 'Pagination na neela list chinna chinna paguthiya varadhu. Adutha paguthiya enni kandupudikalam, aana list maarina adhu thappa pogalam. Illana cursor vechu kandupudikalam, adhu kadaisiya vandhadha nyabagam vechikum.',
  },
  points: [
    {
      head: 'Use it when',
      body: {
        en: 'A list is long or keeps growing, and people mostly need the first part. Take a cursor when the list changes all the time. Take page numbers when the list is short and quiet, and people want to jump.',
        ta: 'List neelama iruku, illana valandhute pogudhu, mukkalvaasi per-ku mudhal paguthi podhum na. List adikadi maarina cursor edu. List chinnadhu, adhigam maaradhu, nera oru page-ku poganum na page number edu.',
      },
    },
    {
      head: 'You may not need it when',
      body: {
        en: 'The list is always short, such as the states of India or your five saved addresses. Then send everything in one go.',
        ta: 'List eppovum chinnadha irukum na, India oda state list illana nee save panna anju address maari. Appo ellathaiyum onna anuppidu.',
      },
    },
    {
      head: 'What you gain', tone: 'gain',
      body: {
        en: 'The first part comes quickly. Little is sent that nobody looks at. With a cursor, a far page is about as quick as the first one, and new or deleted things do not disturb the order.',
        ta: 'Mudhal paguthi seekiram varum. Yaarum paakadhadha anuppuradhu kammi. Cursor irundha, romba thalli irukura page-um mudhal page maari thaan seekiram varum, pudhusu vandhalum onnu ponaalum order kalaiyadhu.',
      },
    },
    {
      head: 'What it costs', tone: 'cost',
      body: {
        en: 'There are more requests, and somebody must remember the place. Counting is slow far back and goes wrong when the list changes. A cursor cannot jump to page 40. Both ways need a fixed order, with no two things the same.',
        ta: 'Request adhigam aagum, vitta edatha yaaravadhu nyabagam vechikanum. Enni poradhu romba thalli slow, list maarina thappa pogum. Cursor-aala nera page 40-ku thaava mudiyadhu. Rendu vazhikum maaradha order venum, rendu item onna maari iruka koodadhu.',
      },
    },
    {
      head: 'Tools people use',
      body: {
        en: 'PostgreSQL and MySQL can do both ways, with LIMIT and OFFSET, or with a WHERE on the last row. Elasticsearch has search_after, DynamoDB sends a LastEvaluatedKey, and GraphQL APIs often use cursors. In C#, Entity Framework Core has Skip and Take.',
        ta: 'PostgreSQL, MySQL rendum rendu vazhiyum pannum: LIMIT, OFFSET vechu, illana kadaisi row mela oru WHERE vechu. Elasticsearch la search_after, DynamoDB la LastEvaluatedKey, GraphQL API la adikadi cursor. C# la Entity Framework Core-ku Skip, Take iruku.',
      },
    },
  ],
}

export const quiz = [
  {
    q: 'You have seen the first page. A new item comes to the top. The app asks: skip four, send four. What do you see?',
    options: ['The new item', 'One item again that you already saw', 'An empty page'],
    right: 1,
    why: { en: 'Everything moved one place. So the last one of the first page is now number five, as in step 4.', ta: 'Ellame oru edam thalli poiduchu. So mudhal page oda kadaisi item ippo anjavadhu edathula iruku, step 4 maari.' },
  },
  {
    q: 'Why does a cursor not have this problem?',
    options: ['It remembers the last item, not a count', 'It stops new items from coming', 'It sends the whole list'],
    right: 0,
    why: { en: 'The last item is still the same item, also when its place in the list has changed. That is step 6.', ta: 'List la edam maarinaalum, kadaisi item adhe item thaan. Idhu thaan step 6.' },
  },
  {
    q: 'You sort by price, and many things cost the same. What must the cursor hold?',
    options: ['Only the price', 'Only the page number', 'The price and the ID'],
    right: 2,
    why: { en: 'With only the price, the others with the same price are skipped. The ID never comes twice, so the place is clear, as in step 7.', ta: 'Price mattum irundha, adhe price irukura mathadhu vidupattudum. ID rendu thadava varadhu, so edam thelivu, step 7 maari.' },
  },
  {
    q: 'People want to jump to page 40 of a short list that hardly ever changes. What fits?',
    options: ['A cursor', 'An offset with page numbers', 'A page token'],
    right: 1,
    why: { en: 'Only counting can jump to any page. The list is short and quiet, so counting is quick and nothing moves.', ta: 'Enni pona mattum thaan endha page-kum nera poga mudiyum. List chinnadhu, maaradhu, so ennuradhum fast, edhuvum nagaradhu.' },
  },
]
