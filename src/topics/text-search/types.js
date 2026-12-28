// The common ways to search in texts, each taught with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` (Radio) and a `computer` version, each in `en` and `ta`.
const words = (en, ta) => ({ en, ta })

export const typesIntro = {
  title: 'Every search is a little different',
  text: words(
    'One person knows two words, another knows only half a word, and a third one types it wrongly. If a search is too strict, you find nothing. If it is too kind, you find too much. So there are different ways to search, to cut the words, and to keep the list. Real apps often use several of them together.',
    'Oruthar-ku rendu vaarthai theriyum, innoruthar-ku paadhi vaarthai thaan theriyum, moonavadhu aalu thappa type pannuranga. Search romba strict-a irundha onnume kidaikadhu. Romba easy-a vitta thevai illadhadhum varum. Adhanala theda, vaarthai-a vetta, list-a vechuka nu vera vera vazhi iruku. Unmaiyana app la perumbaalum pala vazhiya onna use pannuvanga.',
  ),
}

export const typeGroups = [
  {
    title: 'What counts as a match?',
    types: [
      {
        id: 'all', name: 'Every word must be there', tech: 'Match all words (AND)',
        good: {
          shop: words(
            'A listener writes “school night”. Two songs have a school, and three have a night. Anjali answers only with a number that stands behind both words. That is Song 2, and it is the right one. So the answers are short.',
            'Oruthar “school night” nu anuppuranga. Rendu paattula school, moonu paattula night. Rendu vaarthai-kum pakkathula irukura number-a mattum thaan Anjali badhil-a anuppuranga. Adhu Song 2, adhu thaan correct. So badhil chinnadha iruku.',
          ),
          computer: words(
            'A user searches for “school night”. Two documents have a school, and three have a night. The program takes only a number that is in both lines. That is Song 2, and it is the right one. So the list of results is short.',
            'Oru user “school night” nu thedranga. Rendu document la school, moonu document la night. Rendu line laiyum irukura number-a mattum program edukudhu. Adhu Song 2, adhu thaan correct. So result list chinnadha iruku.',
          ),
        },
        bad: {
          shop: words(
            'A listener looks for the mango song and writes “mango rain”. But there is no rain in it. No song has both words, so the listener gets nothing. One word was right, and it did not help. “Kite moon” goes the same way.',
            'Oruthar mango paattu-ku “mango rain” nu anuppuranga. Aana adhula rain-e illa. Rendu vaarthai-um irukura paattu edhuvum illa, so avangaluku badhil illa. Oru vaarthai correct, aanalum adhu udhavala. “Kite moon”-kum adhe kadhai thaan.',
          ),
          computer: words(
            'A user looks for the mango song and types “mango rain”. But there is no rain in it. No document has both words, so the user gets nothing. One word was right, and it did not help. “Kite moon” goes the same way.',
            'Oru user mango paattu-ku “mango rain” nu type pannuranga. Aana adhula rain-e illa. Rendu vaarthai-um irukura document edhuvum illa, so badhil illa. Oru vaarthai correct, aanalum adhu udhavala. “Kite moon”-kum adhe kadhai thaan.',
          ),
        },
        gain: {
          shop: words('Short answers. Each word that you add leaves fewer songs, or the same.', 'Chinna badhil. Vaarthai serka serka, paattu kammi aagum, illana adhe alavula irukum.'),
          computer: words('Few results, and each one has all your words.', 'Konja result thaan, ovvonnulaiyum nee sonna ella vaarthai-um irukum.'),
        },
        cost: {
          shop: words('One word that you remember wrongly is enough, and the right song is not found.', 'Oru vaarthai-a thappa nyabagam vechiruntha podhum, correct-ana paattu kidaikadhu.'),
          computer: words('One wrong word is enough, and the right document is not in the results.', 'Oru vaarthai thappa irundha podhum, correct-ana document result la varadhu.'),
        },
        when: {
          shop: words('People are sure of every word that they write.', 'Ezhudhura ovvoru vaarthai-um correct nu avangaluku nalla theriyum na.'),
          computer: words('There are very many documents, and users add words to get fewer results.', 'Romba adhiga document iruku, result-a kammi panna user vaarthai serkuranga na.'),
        },
        real: {
          shop: words('Asking a tailor for “a blue shirt with short sleeves”. You want both, not one of them.', 'Tailor kitta “blue color, half sleeve shirt” kekuradhu. Unaku rendum venum, edhavadhu onnu illa.'),
          computer: words('Searching your own mail for “train ticket”, when you want only the mails with both words.', 'Un mail la “train ticket” nu thedum bodhu, rendu vaarthai-um irukura mail mattum venum na.'),
        },
      },
      {
        id: 'any', name: 'One word is enough', tech: 'Match any word (OR)',
        good: {
          shop: words(
            'The same message, “mango rain”. Here one of the two words is enough. Only Song 8 has a mango, so this word counts the most, and Song 8 comes first. The four rain songs come behind it. The listener has the right one at the first try.',
            'Adhe message, “mango rain”. Inga rendula oru vaarthai irundha podhum. Mango Song 8 la mattum thaan iruku, so andha vaarthai-ku thaan adhiga mathippu, Song 8 mudhalla varudhu. Naalu rain paattum adhuku pinnadi. Mudhal thadavaye correct-ana paattu kidaichuduchu.',
          ),
          computer: words(
            'The same search, “mango rain”. Here one of the two words is enough. Only Song 8 has a mango, so this word counts the most, and Song 8 comes first. The four documents with rain come behind it. The user has the right one at the first try.',
            'Adhe search, “mango rain”. Inga rendula oru vaarthai irundha podhum. Mango Song 8 la mattum thaan iruku, so andha vaarthai-ku thaan adhiga mathippu, Song 8 mudhalla varudhu. Rain irukura naalu document-um adhuku pinnadi. User-ku mudhal thadavaye correct-anadhu kidaichuduchu.',
          ),
        },
        bad: {
          shop: words(
            'A listener writes “the kite”. Every song has “the”, so the answer has all eight songs, and only one of them has a kite. The right one is on top, but the other seven are of no use. And Anjali had to put all eight in order.',
            'Oruthar “the kite” nu anuppuranga. “The” ella paattulaiyum iruku, so badhil la ettu paattum varudhu, adhula onnula thaan kite iruku. Correct-anadhu mudhalla iruku, aana matha ezhum use illa. Anjali ettaiyum order podavum vendi irundhuchu.',
          ),
          computer: words(
            'A user searches for “the kite”. Every document has “the”, so there are eight results, and only one of them has a kite. The right one is on top, but the other seven are of no use. And the program had to put all eight in order.',
            'Oru user “the kite” nu thedranga. “The” ella document laiyum iruku, so ettu result varudhu, adhula onnula thaan kite iruku. Correct-anadhu mudhalla iruku, aana matha ezhum use illa. Program ettaiyum order podavum vendi irundhuchu.',
          ),
        },
        gain: {
          shop: words('A wrong word does not spoil everything. The right song can still come.', 'Oru thappana vaarthai ellathaiyum kedukaadhu. Correct-ana paattu appavum varalam.'),
          computer: words('One wrong word does not lead to an empty page.', 'Oru vaarthai thappa irundhaalum kaali page varaadhu.'),
        },
        cost: {
          shop: words('Long answers. Without a good order nobody finds the right song in them.', 'Badhil neelama irukum. Nalla order illana, adhula correct-ana paattu yaarukum kidaikadhu.'),
          computer: words('Many results, and more work to rank them. It is useful only together with a good ranking.', 'Neraya result, rank panna adhiga velai. Nalla ranking koodave irundha thaan idhu use aagum.'),
        },
        when: {
          shop: words('People are not sure of every word, and you put the best song first.', 'Ella vaarthai-um avangaluku correct-a theriyadhu, neeyum nalla paatta mudhalla podura na.'),
          computer: words('Users write whole sentences or guess. Elasticsearch does it this way when you do not choose.', 'User mulu sentence ezhudhuranga, illana guess pannuranga na. Nee edhuvum sollalana Elasticsearch idha thaan pannum.'),
        },
        real: {
          shop: words('You ask in a shop for “a red bag with a zip”. They show you the best one first, and then some others.', 'Kadai la “zip vecha red bag” kekura. Romba porundhuradha mudhalla kaatti, apram konjam vera bag-um kaatuvanga.'),
          computer: words('A recipe app. You type three things from your kitchen, and it also shows recipes with two of them.', 'Recipe app. Un kitchen la irukura moonu porul type pannura, rendu mattum irukura recipe-um varum.'),
        },
      },
      {
        id: 'phrase', name: 'The words side by side', tech: 'Phrase search',
        good: {
          shop: words(
            'A listener writes “night train”, and it must stand in the song just like that. Songs 2 and 7 have both words. But Anjali also wrote down the place of each word. In Song 2, night is word 2 and train is word 3, side by side. In Song 7 they are apart. So she answers only with Song 2.',
            'Oruthar “night train” nu anuppuranga, paattula appadiye irukanum. Song 2, Song 7 rendulaiyum rendu vaarthai-um iruku. Aana ovvoru vaarthai-um ethanaavadhu nu kooda Anjali ezhudhi vechurukanga. Song 2 la night rendavadhu, train moonavadhu, pakkathula pakkathula. Song 7 la adhu thalli thalli iruku. So Song 2 mattum thaan badhil.',
          ),
          computer: words(
            'A user searches for “night train”, and it must stand in the text just like that. Songs 2 and 7 have both words. But the index also keeps the place of each word. In Song 2, night is word 2 and train is word 3, side by side. In Song 7 they are apart. So the only result is Song 2.',
            'Oru user “night train” nu thedranga, text la appadiye irukanum. Song 2, Song 7 rendulaiyum rendu vaarthai-um iruku. Aana ovvoru vaarthai-um ethanaavadhu nu kooda index la iruku. Song 2 la night rendavadhu, train moonavadhu, pakkathula pakkathula. Song 7 la adhu thalli thalli iruku. So Song 2 mattum thaan result.',
          ),
        },
        bad: {
          shop: words(
            'This listener wants the same song but writes “train night”. No song has the words in this order, so the listener gets nothing. “Night river” goes wrong in the same way, because the song says “river night”.',
            'Ivangalukum adhe paattu thaan venum, aana “train night” nu anuppuranga. Indha order la endha paattulaiyum illa, so avangaluku badhil illa. “Night river”-um adhe maari thappa pogudhu, yaen na paattula “river night” nu thaan iruku.',
          ),
          computer: words(
            'This user wants the same document but types “train night”. No document has the words in this order, so the user gets nothing. “Night river” goes wrong in the same way, because the text says “river night”.',
            'Indha user-kum adhe document thaan venum, aana “train night” nu type pannuranga. Indha order la endha document laiyum illa, so badhil illa. “Night river”-um adhe maari thappa pogudhu, yaen na text la “river night” nu thaan iruku.',
          ),
        },
        gain: {
          shop: words('You find exactly these words together, and not songs where they stand far apart.', 'Indha vaarthai ellam onna irukura paattu mattum kidaikum, thalli thalli irukuradhu varaadhu.'),
          computer: words('Very exact. Names and fixed sayings are found as they are.', 'Romba correct-a irukum. Peru, pazhamozhi ellam appadiye kidaikum.'),
        },
        cost: {
          shop: words('You must know the order. And the place of each word must be in the book too.', 'Order correct-a theriyanum. Ovvoru vaarthai-um ethanaavadhu nu kooda book la ezhudhanum.'),
          computer: words('You must know the order. And the index gets bigger, because it keeps the place of each word.', 'Order correct-a theriyanum. Ovvoru vaarthai oda edamum vechukuradhala index-um perusa aagum.'),
        },
        when: {
          shop: words('Someone remembers a piece of a line, word for word.', 'Oru line oda oru thundu, vaarthai maaraama nyabagam iruku na.'),
          computer: words('Users look for a name, a saying or the text of an error, word for word.', 'User oru peru, pazhamozhi, illana varra error text-a appadiye thedranga na.'),
        },
        real: {
          shop: words('Telling an auto driver “Gandhi Nagar Second Street”. In another order it is another place, or none.', 'Auto driver kitta “Gandhi Nagar Second Street” solradhu. Order maarina vera edam, illana appadi oru edame illa.'),
          computer: words('Many search boxes do this when you put the words between two marks: “night train”.', 'Neraya search box la, vaarthai-a rendu quotes-kulla pota idhu nadakum: “night train”.'),
        },
      },
      {
        id: 'start', name: 'Only the beginning', tech: 'Prefix search',
        good: {
          shop: words(
            'A listener is not sure of the word and writes only its beginning: “mo…”. The book is in ABC order, so all words with this beginning stand one after the other: moon and mother. Anjali takes both lines. “Ri…” and “sch…” work in the same way.',
            'Oruthar-ku mulu vaarthai nyabagam illa, aarambam mattum anuppuranga: “mo…”. Book ABC order la iruku, so appadi aarambikura vaarthai ellam pakkathula pakkathula iruku: moon, mother. Anjali rendu line-aiyum edukuranga. “Ri…”, “sch…” ellam adhe maari thaan.',
          ),
          computer: words(
            'A user has typed only the beginning of a word: “mo”. The index is in ABC order, so all words with this beginning are one after the other: moon and mother. The program takes both lines. So results can come before the word is finished.',
            'Oru user vaarthai oda aarambam mattum type pannirukanga: “mo”. Index ABC order la iruku, so appadi aarambikura vaarthai ellam pakkathula pakkathula iruku: moon, mother. Program rendu line-aiyum edukudhu. So vaarthai-a mudikura munnadiye result vara mudiyum.',
          ),
        },
        bad: {
          shop: words(
            'This listener writes only one letter: “m…”. Mango, moon and mother all begin like this, and together they stand in half of the songs. Anjali cannot know which one is meant. The listener has to try four songs. With “r…” there are even six.',
            'Ivanga ore oru ezhuthu anuppuranga: “m…”. Mango, moon, mother ellame appadi thaan aarambikudhu, motham paadhi paattula adhu iruku. Edhu venum nu Anjali-ku eppadi theriyum? Avanga naalu paatta try panna vendi iruku. “R…” na innum adhigam, aaru paattu.',
          ),
          computer: words(
            'This user has typed only one letter: “m”. Mango, moon and mother all begin like this, and together they are in half of the documents. The program cannot know which one is meant. The user has to try four results. With “r” there are even six.',
            'Indha user ore oru ezhuthu type pannirukanga: “m”. Mango, moon, mother ellame appadi thaan aarambikudhu, motham paadhi document la adhu iruku. Edhu venum nu program-ku theriyadhu. User naalu result-a try panna vendi iruku. “R” na innum adhigam, aaru.',
          ),
        },
        gain: {
          shop: words('Half a word is enough, and the lines are found quickly.', 'Paadhi vaarthai podhum, line-um seekiram kidaikum.'),
          computer: words('It works with the same inverted index, and it can answer while the user still types.', 'Adhe inverted index podhum, user type pannum bodhe badhil tharalam.'),
        },
        cost: {
          shop: words('You must know how the word begins. And one or two letters bring too many songs.', 'Vaarthai eppadi aarambikudhu nu theriyanum. Onnu rendu ezhuthu na paattu romba adhigama varum.'),
          computer: words('It does not help with the middle or the end of a word. And one or two letters bring too many results.', 'Vaarthai oda naduvulayo kadaisiyo theriyum na udhavadhu. Onnu rendu ezhuthu na result romba adhigama varum.'),
        },
        when: {
          shop: words('People know how the word begins, and they know at least three letters or so.', 'Vaarthai eppadi aarambikudhu nu theriyum, oru moonu ezhuthaavadhu theriyum na.'),
          computer: words('You want to show results while the user types.', 'User type pannum bodhe result kaatanum na.'),
        },
        real: {
          shop: words('A dictionary. You know “mo”, open it there, and look at the words one after the other.', 'Dictionary. “Mo” theriyum, anga thirandhu, vaarthai-a onnu pinnadi onna paakura.'),
          computer: words('The contacts on your phone. You type “An”, and you see Anand and Anitha.', 'Un phone contacts. “An” nu type panna Anand, Anitha ellam varum.'),
        },
      },
      {
        id: 'close', name: 'Nearly the same is fine', tech: 'Fuzzy search',
        good: {
          shop: words(
            'Here Anjali always takes words that are one small step away too. A listener writes “scool”. One letter is missing, and she finds “school”. In “mnago” two letters changed places, and in “kyte” one letter is wrong. All of them get their song.',
            'Inga Anjali eppavum oru chinna step thalli irukura vaarthai-aiyum edukuranga. Oruthar “scool” nu anuppuranga. Oru ezhuthu miss, aanalum “school” kidaikudhu. “Mnago” la rendu ezhuthu idam maari iruku, “kyte” la oru ezhuthu thappu. Ellarukum avanga paattu kidaikudhu.',
          ),
          computer: words(
            'Here the program always takes words that are one small step away too. A user types “scool”. One letter is missing, and it finds “school”. In “mnago” two letters changed places, and in “kyte” one letter is wrong. All of them get their result.',
            'Inga program eppavum oru chinna step thalli irukura vaarthai-aiyum edukudhu. Oru user “scool” nu type pannuranga. Oru ezhuthu miss, aanalum “school” kidaikudhu. “Mnago” la rendu ezhuthu idam maari iruku, “kyte” la oru ezhuthu thappu. Ellarukum result kidaikudhu.',
          ),
        },
        bad: {
          shop: words(
            'This listener writes “rain”, and that is spelled right. But “train” is only one letter more, so Anjali takes this line too. So Song 7 is in the answer, and it has no rain at all. And Song 2 gets points for both words and jumps to the top. The right song, Song 6, is only second.',
            'Ivanga “rain” nu anuppuranga, spelling correct thaan. Aana “train”-ku ore oru ezhuthu thaan adhigam, so Anjali andha line-aiyum edukuranga. So badhil la Song 7-um varudhu, aana adhula rain-e illa. Song 2-ku rendu vaarthai-kum point kidaikudhu, so adhu mela poidudhu. Correct-ana paattu Song 6, adhu rendavadhu thaan.',
          ),
          computer: words(
            'This user types “rain”, and that is spelled right. But “train” is only one letter more, so the program takes this line too. So Song 7 is in the results, and it has no rain at all. And Song 2 gets points for both words and jumps to the top. The right document, Song 6, is only second.',
            'Indha user “rain” nu type pannuranga, spelling correct thaan. Aana “train”-ku ore oru ezhuthu thaan adhigam, so program andha line-aiyum edukudhu. So result la Song 7-um varudhu, aana adhula rain-e illa. Song 2-ku rendu vaarthai-kum point kidaikudhu, so adhu mela poidudhu. Correct-ana document Song 6, adhu rendavadhu thaan.',
          ),
        },
        gain: {
          shop: words('A small mistake in the message does not matter.', 'Message la chinna thappu irundhaalum paravala.'),
          computer: words('Users who type fast, or on a small screen, still find something.', 'Avasarama type pannaalum, chinna screen la type pannaalum, user-ku badhil kidaikum.'),
        },
        cost: {
          shop: words('It is more work, because Anjali must compare the word with others. And wrong words can slip in.', 'Matha vaarthai oda compare pannanum, so velai adhigam. Thappana vaarthai-um kooda varalam.'),
          computer: words('It is more work, because the word is compared with others. And wrong words can slip in, most of all when the word is short.', 'Matha vaarthai oda compare pannanum, so velai adhigam. Thappana vaarthai-um kooda varalam, vaarthai chinnadha irundha innum adhigama.'),
        },
        when: {
          shop: words('Many messages have mistakes. Best is to look for the exact word first, and then for one nearly the same.', 'Neraya message la thappu iruku na. Mudhalla correct-ana vaarthai-a thedi, illana mattum adhe maari irukuradha thedradhu nalladhu.'),
          computer: words('Users type names or products by hand. Allow no mistake in words of one or two letters.', 'User peru, product ellam kaiyaala type pannuranga na. Onnu rendu ezhuthu vaarthai la thappu allow pannaadha.'),
        },
        real: {
          shop: words('You say a street name a little wrongly, and the bus conductor still knows where you want to go.', 'Theru pera konjam thappa solra, aanalum enga poganum nu bus conductor-ku puriyudhu.'),
          computer: words('“Did you mean …?” in a search box, or a shopping app that understands “chargar”.', 'Search box la varra “Did you mean …?”, illana “chargar” nu type pannaalum purinjukura shopping app.'),
        },
      },
    ],
  },
  {
    title: 'Which words belong together?',
    types: [
      {
        id: 'stem', name: 'Cut off the ending', tech: 'Stemming',
        good: {
          shop: words(
            'The song says “dance”, but the listener writes “dancing”. Anjali has rules for endings, and both become the same word. So the message finds Song 6. “Kites” finds the kite, and “rivers” finds the river.',
            'Paattula “dance” nu iruku, aana avanga “dancing” nu anuppuranga. Vaarthai oda mudivuku Anjali kitta rule iruku, so rendum ore vaarthai aagidudhu. Song 6 kidaikudhu. “Kites” anuppina kite, “rivers” anuppina river kidaikum.',
          ),
          computer: words(
            'The document says “dance”, but the user types “dancing”. The program has rules for endings, and both become the same word. So the search finds Song 6. “Kites” finds the kite, and “rivers” finds the river.',
            'Document la “dance” nu iruku, aana user “dancing” nu type pannuranga. Vaarthai oda mudivuku program kitta rule iruku, so rendum ore vaarthai aagidudhu. Song 6 kidaikudhu. “Kites” type panna kite, “rivers” type panna river kidaikum.',
          ),
        },
        bad: {
          shop: words(
            'A listener writes “children”. The song says “child”. But no rule of Anjali fits, because she only knows endings such as “s” and “ing”. So “children” stays as it is, there is no such line, and the listener gets nothing.',
            'Oruthar “children” nu anuppuranga. Paattula “child” nu iruku. Aana Anjali-ku “s”, “ing” maari mudivu thaan theriyum, so endha rule-um porundhala. “Children” appadiye iruku, adhuku line illa, so avangaluku badhil illa.',
          ),
          computer: words(
            'A user types “children”. The document says “child”. But no rule fits, because the program only knows endings such as “s” and “ing”. So “children” stays as it is, there is no such line, and the user gets nothing.',
            'Oru user “children” nu type pannuranga. Document la “child” nu iruku. Aana program-ku “s”, “ing” maari mudivu thaan theriyum, so endha rule-um porundhala. “Children” appadiye iruku, adhuku line illa, so badhil illa.',
          ),
        },
        gain: {
          shop: words('People need not know the exact form of the word. And the book has fewer lines.', 'Vaarthai oda correct-ana vadivam theriya vendam. Book la line-um kammi aagum.'),
          computer: words('All simple forms of a word are found together, and the index has fewer lines.', 'Oru vaarthai oda simple-ana ella vadivamum onna kidaikum, index la line-um kammi aagum.'),
        },
        cost: {
          shop: words('Each language needs its own rules. Special words do not fit, and sometimes two different words become one.', 'Ovvoru mozhi-kum thani rule venum. Special-ana vaarthai porundhaadhu, sila neram rendu vera vera vaarthai onnaa aagidum.'),
          computer: words('Each language needs its own rules. For special words you need a word list, such as child and children.', 'Ovvoru mozhi-kum thani rule venum. Child, children maari special-ana vaarthai-ku oru vaarthai list venum.'),
        },
        when: {
          shop: words('The songs are in normal sentences, and people write “boat” or “boats” without thinking.', 'Paattu ellam normal sentence la iruku, makkal “boat”, “boats” nu eppadi venaalum ezhudhuvanga na.'),
          computer: words('The documents are in normal language, such as news or help pages. Not for names or codes.', 'News, help page maari normal mozhi la document iruku na. Peru, code-ku vendam.'),
        },
        real: {
          shop: words('A dictionary. You look for “dancing” under “dance”.', 'Dictionary. “Dancing”-a “dance” kitta thaan theduvom.'),
          computer: words('A news site. You search for “elections” and also find news with “election”.', 'News site. “Elections” nu thedina “election” irukura news-um varum.'),
        },
      },
      {
        id: 'pieces', name: 'Pieces of three letters', tech: 'Trigram index',
        good: {
          shop: words(
            'A listener knows only the end of the word: “…ango”. For this Anjali has another book. In it every word is cut into pieces of three letters, so mango becomes man, ang and ngo. She looks at ang and ngo. Both lead to Song 8. She opens only this one sheet to be sure.',
            'Oruthar-ku vaarthai oda kadaisi mattum thaan theriyum: “…ango”. Idhuku Anjali kitta innoru book iruku. Adhula ovvoru vaarthai-um moonu moonu ezhuthaa vetti iruku, so mango-ku man, ang, ngo. Ang, ngo rendaiyum paakuranga. Rendume Song 8-ku kootitu pogudhu. Correct thaana nu paaka andha oru sheet-a mattum thirakuranga.',
          ),
          computer: words(
            'A user knows only the end of the word: “ango”. This index is made of pieces. Every word is cut into pieces of three letters, so mango becomes man, ang and ngo. Such a piece is called a trigram. The program looks at ang and ngo. Both lead to Song 8. It reads only this one document to be sure.',
            'Oru user-ku vaarthai oda kadaisi mattum thaan theriyum: “ango”. Indha index thundu thundaa iruku. Ovvoru vaarthai-um moonu moonu ezhuthaa vetti iruku, so mango-ku man, ang, ngo. Andha thunduku peru trigram. Program ang, ngo rendaiyum paakudhu. Rendume Song 8-ku kootitu pogudhu. Correct thaana nu paaka andha oru document-a mattum padikudhu.',
          ),
        },
        bad: {
          shop: words(
            'This listener writes only two letters: “go”. But every piece in the book has three, so it does not help. Anjali reads all eight sheets, and the next message waits. And look how full the book is: 14 words have become 34 pieces.',
            'Ivanga rendu ezhuthu mattum anuppuranga: “go”. Aana book la ella thundu-um moonu ezhuthu, so adhu udhavala. Anjali ettu sheet-aiyum padikuranga, adutha message wait pannudhu. Book evlo niranju iruku nu paaru: 14 vaarthai, 34 thundaa aayiduchu.',
          ),
          computer: words(
            'This user types only two letters: “go”. But every piece in the index has three, so it does not help. The program reads all eight documents, and in our picture the next request waits. And look how full the index is: 14 words have become 34 pieces.',
            'Indha user rendu ezhuthu mattum type pannuranga: “go”. Aana index la ella thundu-um moonu ezhuthu, so adhu udhavala. Program ettu document-aiyum padikudhu, namma picture la adutha request wait pannudhu. Index evlo niranju iruku nu paaru: 14 vaarthai, 34 thundaa aayiduchu.',
          ),
        },
        gain: {
          shop: words('The beginning, the middle or the end of a word: each one can be found.', 'Vaarthai oda aarambam, naduvu, kadaisi, edhu theriyum naalum kandupidikalam.'),
          computer: words('It finds letters in the middle of a word too. Words with a mistake share many pieces, so it helps with those as well.', 'Vaarthai-ku naduvula irukura ezhuthu vechum thedum. Thappa type panna vaarthai laiyum neraya thundu ore maari irukum, so adhukum udhavum.'),
        },
        cost: {
          shop: words('The book gets much longer, and a new song means writing in many more lines.', 'Book romba perusa aagum, pudhu paattu vandha innum neraya line la ezhudhanum.'),
          computer: words('The index is much bigger, new documents take longer, and one or two letters are not enough.', 'Index romba perusa irukum, pudhu document-ku adhiga neram aagum, onnu rendu ezhuthu podhadhu.'),
        },
        when: {
          shop: words('People often know only a part from the middle of a word.', 'Makkaluku perumbaalum vaarthai-ku naduvula oru thundu thaan theriyum na.'),
          computer: words('Users look for parts of codes, file names or phone numbers. PostgreSQL has it in pg_trgm.', 'User code, file name, phone number oda oru part-a thedranga na. PostgreSQL la idhu pg_trgm la iruku.'),
        },
        real: {
          shop: words('You remember only a part of a car number, and you look for every car that has it.', 'Oru car number la oru part mattum nyabagam iruku, adhu irukura car ellathaiyum thedura.'),
          computer: words('Finding a file when you know only a part of its name.', 'File name la oru part mattum theriyum, adha vechu file-a kandupidikuradhu.'),
        },
      },
      {
        id: 'same', name: 'Words that mean the same', tech: 'Synonyms',
        good: {
          shop: words(
            'A listener writes “ship”, but no song has this word. Anjali has a small card beside the book: ship = boat, kid = child. So she looks under “boat” and finds Songs 3 and 7. “Kid” finds the song with the child.',
            'Oruthar “ship” nu anuppuranga, aana endha paattulaiyum andha vaarthai illa. Book pakkathula Anjali oru chinna card vechurukanga: ship = boat, kid = child. So “boat” line-a paakuranga, Song 3-um 7-um kidaikudhu. “Kid” nu anuppina child irukura paattu kidaikum.',
          ),
          computer: words(
            'A user searches for “ship”, but no document has this word. The program has a small list of pairs: ship = boat, kid = child. Such words are called synonyms. So it looks under “boat” and finds Songs 3 and 7. “Kid” finds the document with the child.',
            'Oru user “ship” nu thedranga, aana endha document laiyum andha vaarthai illa. Program kitta oru chinna jodi list iruku: ship = boat, kid = child. Andha maari vaarthai-ku peru synonym. So “boat” line-a paakudhu, Song 3-um 7-um kidaikudhu. “Kid” nu thedina child irukura document kidaikum.',
          ),
        },
        bad: {
          shop: words(
            'Today the card says: kite = bird, because there is also a bird called kite. But this listener means the paper kite. Song 8 has a bird but no kite, and still it comes first, because “bird” stands there twice. The right song, Song 5, is only second.',
            'Innaiku card la: kite = bird, yaen na kite nu oru paravaiyum iruku. Aana ivanga solradhu kaathaadi. Song 8 la bird iruku, aana kite illa. Aanalum adhu mudhalla varudhu, yaen na adhula “bird” rendu thadava iruku. Correct-ana paattu Song 5, adhu rendavadhu thaan.',
          ),
          computer: words(
            'Today the list says: kite = bird, because there is also a bird called kite. But this user means the paper kite. Song 8 has a bird but no kite, and still it comes first, because “bird” is there twice. The right document, Song 5, is only second.',
            'Innaiku list la: kite = bird, yaen na kite nu oru paravaiyum iruku. Aana indha user solradhu kaathaadi. Song 8 la bird iruku, aana kite illa. Aanalum adhu mudhalla varudhu, yaen na adhula “bird” rendu thadava iruku. Correct-ana document Song 5, adhu rendavadhu thaan.',
          ),
        },
        gain: {
          shop: words('People can use their own words, and still find the song.', 'Avanga avanga vaarthai la kettaalum paattu kidaikum.'),
          computer: words('Users find a document even when they use another word than the text.', 'Text la irukura vaarthai-a vittutu vera vaarthai type pannaalum document kidaikum.'),
        },
        cost: {
          shop: words('Somebody must write the card and keep it good. A pair that is not on the card does not help.', 'Card-a yaaravadhu ezhudhi, correct-a vechukanum. Card la illadha jodi udhavadhu.'),
          computer: words('Somebody must keep the list. A wrong pair brings wrong results to everyone.', 'List-a yaaravadhu paathukanum. Oru thappana jodi irundha, ellarukum thappana result varum.'),
        },
        when: {
          shop: words('You know which other words people use, and there are not too many of them.', 'Makkal vera enna vaarthai solluvanga nu theriyum, adhuvum romba adhigam illa na.'),
          computer: words('Users and texts use different words for the same thing, such as mobile and phone.', 'Ore vishayathuku user oru vaarthai, text innoru vaarthai use pannudhu na. Mobile, phone maari.'),
        },
        real: {
          shop: words('You ask for “aubergine” in the market, and the seller gives you brinjal.', 'Market la “aubergine” kekura, kadaikaarar kathirikai eduthu kudukuranga.'),
          computer: words('A shopping app that shows the same phones for “mobile” and for “cell phone”.', 'Shopping app la “mobile” nu thedinaalum, “cell phone” nu thedinaalum adhe phone thaan varum.'),
        },
      },
    ],
  },
  {
    title: 'Where is the list kept?',
    types: [
      {
        id: 'inside', name: 'One desk for everything', tech: 'Full-text search in the database',
        good: {
          shop: words(
            'Anjali keeps the sheets and the book of words herself. A new song comes. She puts its words into the book first, and only then its sheet goes on the shelf. Right after that comes the message “drum”, and it finds Song 9 at once. On this shelf there is never a song that the book does not know.',
            'Sheet-um vaarthai book-um rendaiyum Anjali-ye paathukuranga. Oru pudhu paattu varudhu. Mudhalla adhoda vaarthai-a book la ezhudhuranga, apram thaan sheet shelf-ku pogudhu. Udane “drum” nu message varudhu, Song 9 appove kidaikudhu. Book-ku theriyaadha paattu indha shelf la irukave irukaadhu.',
          ),
          computer: words(
            'The database keeps the documents and the list of words together. A new document comes. The database saves the document and its words in one go, so both can be seen from the same moment on. PostgreSQL works like this. Right after that comes the search “drum”, and it finds Song 9 at once. You need no second system.',
            'Document-um vaarthai list-um rendume database la onna iruku. Oru pudhu document varudhu. Database document-aiyum adhoda vaarthai-aiyum ore go la save pannudhu, so rendum ore nerathula theriya aarambikum. PostgreSQL ippadi thaan velai seiyudhu. Udane “drum” nu oru search varudhu, Song 9 appove kidaikudhu. Rendavadhu system vendam.',
          ),
        },
        bad: {
          shop: words(
            'Anjali has other work too. She writes down the ads that shop owners want to hear on the radio. Today many messages come, and in between she must write down ads. One person does all of it, one thing after the other. So messages and ads wait for each other, and some listeners give up.',
            'Anjali-ku vera velai-um iruku. Kadai vechurukavanga radio la poda solra ad-aiyum avanga thaan ezhudhikanum. Innaiku neraya message varudhu, naduvula ad-um ezhudhanum. Ellathaiyum ore aal, onnu pinnadi onna. So message-um ad-um onnukaaga onnu wait pannudhu. Sila peraala innum wait panna mudiyala, radio-va off pannidranga.',
          ),
          computer: words(
            'The database has other work too. It also saves the payments of the users. Today many searches come, and in between it must save payments. One database does all of it. In our picture it does one thing after the other. So searches and payments wait for each other, and some searches fail.',
            'Database-ku vera velai-um iruku. User pannura payment-aiyum adhu thaan save pannanum. Innaiku neraya search varudhu, naduvula payment-um save pannanum. Ellathaiyum ore database. Namma picture la adhu onnu pinnadi onna pannudhu. So search-um payment-um onnukaaga onnu wait pannudhu, sila search fail aagudhu.',
          ),
        },
        gain: {
          shop: words('One person and one place. The shelf and the book always fit together.', 'Ore aal, ore edam. Shelf-um book-um eppavum onnukonnu correct-a irukum.'),
          computer: words('One system to run, and the list always fits the data.', 'Oru system-a paathukitta podhum, list-um data-um eppavum onnukonnu correct-a irukum.'),
        },
        cost: {
          shop: words('Searching takes time away from the other work, and the other work makes the listeners wait.', 'Thedura velai matha velai-ku irukura neratha edukum, matha velai-aala radio kekuravanga wait pannanum.'),
          computer: words('Searches take power from the rest of the database. And it often has fewer tools for ranking and mistakes.', 'Search, database oda matha velai-ku irukura power-a edukum. Ranking, spelling mistake-ku ulla tool-um perumbaalum kammi.'),
        },
        when: {
          shop: words('There are not too many messages, and you want to keep it simple.', 'Message romba adhigam illa, simple-a vechuka virumbura na.'),
          computer: words('You already have a database, and a simple search is enough. Start with this one.', 'Yerkanave database iruku, simple-ana search podhum na. Idhula irundhu aarambi.'),
        },
        real: {
          shop: words('A small library. The same person puts away the books and finds them for you.', 'Oru chinna library. Book-a adukuravangale unaku thedi kudupanga.'),
          computer: words('The search in a small blog or in the notes of a school app.', 'Oru chinna blog illana school app oda notes la irukura search.'),
        },
      },
      {
        id: 'own', name: 'A second desk for searching', tech: 'Search engine',
        good: {
          shop: words(
            'As many messages come as at the one desk, and as many ads. But now there is a second desk. Vimal sits there with his own copy of the book of words, and he does nothing but search. Anjali writes down the ads. Nobody has to wait, and nobody gives up.',
            'Ore desk irundhappo vandha adhe alavu message, adhe alavu ad. Aana ippo rendavadhu desk iruku. Anga Vimal, vaarthai book oda oru copy vechukitu ukkaandhurukanga, thedura velai mattum thaan avangaluku. Anjali ad ezhudhuranga. Yaarum wait panna vendam, yaarum radio-va off pannala.',
          ),
          computer: words(
            'As many searches come as at the one database, and as many payments. But now there is a second system. The search engine has its own copy of the list of words, and it does nothing but search. The database saves the payments. No request has to wait, and none fails.',
            'Ore database irundhappo vandha adhe alavu search, adhe alavu payment. Aana ippo rendavadhu system iruku. Search engine kitta vaarthai list oda oru copy iruku, thedura velai mattum thaan adhuku. Database payment-a save pannudhu. Endha request-um wait pannala, edhuvum fail aagala.',
          ),
        },
        bad: {
          shop: words(
            'A singer takes Song 3 back, and Anjali removes its sheet from the shelf. But Vimal’s book does not know it yet, so “boat” still leads to Song 3. The listener who wants this song tries it, and it is gone, so this listener gets nothing. Later Anjali tells Vimal, and only then he corrects his lines.',
            'Oru singer Song 3-a thirumba vaangitu poidranga, Anjali adha shelf la irundhu eduthudranga. Aana Vimal book-ku adhu innum theriyadhu, so “boat” ippavum Song 3-a kaatudhu. Andha paattu venum-ngiravanga try pannuranga, adhu illa, so avangaluku badhil illa. Konjam apram thaan Anjali Vimal kitta solluranga, appo thaan avanga line-a maathuranga.',
          ),
          computer: words(
            'Song 3 is deleted from the database. But the search engine does not know it yet, so “boat” still leads to Song 3. The user who wants this song tries it, and it is gone, so this user gets nothing. Later the database sends the change, and only then the search engine corrects its lines.',
            'Song 3-a database la irundhu delete pannitanga. Aana search engine-ku adhu innum theriyadhu, so “boat” ippavum Song 3-a kaatudhu. Andha paattu venum-ngira user try pannuranga, adhu illa, so badhil illa. Konjam apram thaan database andha maatratha anuppudhu, appo thaan search engine line-a maathudhu.',
          ),
        },
        gain: {
          shop: words('Searching and the other work do not disturb each other. Vimal can learn every trick of searching.', 'Thedura velai-um matha velai-um onnukonnu thadaiya irukadhu. Theda theriyanum-ngira ella vazhiyum Vimal kathukalam.'),
          computer: words('Searches do not slow down the database. You get many tools for ranking, mistakes and languages, and you can add more machines.', 'Search-aala database slow aagadhu. Ranking, spelling mistake, mozhi ellathukum neraya tool iruku, machine-um adhigama serkalam.'),
        },
        cost: {
          shop: words('One more desk to pay for. And somebody must tell Vimal about every change.', 'Innoru desk-kum selavu. Ovvoru maatrathaiyum yaaravadhu Vimal kitta sollanum.'),
          computer: words('One more system to run. Every change must be copied to it, and for a moment both can say different things.', 'Innoru system-a paathukanum. Ovvoru maatrathaiyum adhuku copy pannanum, konja neram rendum vera vera solla vaaipu iruku.'),
        },
        when: {
          shop: words('Messages come all day long, and searching must be really good.', 'Naal full-a message varudhu, thedura velai-um romba nalla irukanum na.'),
          computer: words('Search is an important part of the app, there are many documents, or the database gets too slow.', 'App la search romba mukkiyam, document adhigam, illana database slow aagudhu na.'),
        },
        real: {
          shop: words('The enquiry counter at a big railway station. Tickets are sold at another counter.', 'Periya railway station la irukura enquiry counter. Ticket vera counter la kudupanga.'),
          computer: words('The search box of a big shopping app on a sale day. The orders are saved somewhere else.', 'Sale naal la periya shopping app oda search box. Order ellam vera edathula save aagum.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
