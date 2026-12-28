// The common ways to send a long list in parts, each taught with a good day and a bad day.
// `name` and `tech` are always English. Code for this topic lives in notes.js, not here.
// Every explanation has a `shop` (Home) and a `computer` version, each in `en` and `ta`.
const words = (en, ta) => ({ en, ta })

export const typesIntro = {
  title: 'Every list is a little different',
  text: words(
    'One list never changes, and another gets something new every second. So there are different ways to find the place where the next part begins. That is the first group. The second group is about something else: does the next part come when you ask, or by itself? Each of these two still needs a way from the first group to find the place. So you choose one from each group.',
    'Oru list maarave maaradhu, innonnu la ovvoru second-um pudhusu varum. So adutha paguthi enga aarambikudhu nu kandupudika vera vera vazhi iruku. Adhu mudhal group. Rendavadhu group vera vishayam: adutha paguthi nee ketta varuma, illa thaanave varuma? Indha rendukum edatha kandupudika mudhal group la irundhu oru vazhi kandippa venum. So ovvoru group la irundhum onna choose pannuva.',
  ),
}

export const typeGroups = [
  {
    title: 'How do you find the place?',
    types: [
      {
        id: 'offset', name: 'Count and skip', tech: 'Offset pagination, page numbers',
        good: {
          shop: words(
            'Twelve cards hang there, and today nobody brings or takes one. Four cards are one round. Teacher wants round 3 first, so Surya counts eight cards and reads the last four. Then she asks for round 1, and then for round 2. She can jump as she likes, and each card comes only once.',
            'Pannendu card thonguthu, inaiku yaarum pudhusu kondu varala, edukavum illa. Naalu card oru round. Teacher-ku mudhalla round 3 venum, so Surya ettu card enni, kadaisi naala padikuranga. Apram round 1, apram round 2 kekkuranga. Avanga ishtathuku thaavalam, ovvoru card-um ore oru thadava thaan varudhu.'),
          computer: words(
            'The list has twelve posts, and today it does not change. The user taps page 3 first. The database skips eight posts and sends the last four. Then the user taps page 1, and then page 2. Any page can be reached with one tap, and each post comes only once.',
            'List la pannendu post iruku, inaiku adhu maaradhu. User mudhalla page 3 tap pannuranga. Database ettu post-a thaandi, kadaisi naala anuppudhu. Apram page 1, apram page 2 tap pannuranga. Oru tap la endha page-kum pogalam, ovvoru post-um ore oru thadava thaan varudhu.'),
        },
        bad: {
          shop: words(
            'Now 24 cards hang there, and Teacher wants the oldest four. Surya counts twenty cards first. That takes much longer than the reading, and Teacher sits and waits. For the four cards before them, Diya counts from the door again.',
            'Ippo 24 card thonguthu, Teacher-ku romba pazhaya naalu card venum. Surya mudhalla irubadhu card ennuranga. Padikuradha vida idhuku romba neram aagudhu, Teacher summa wait pannuranga. Adhuku munnadi irukura naaluku, Diya marubadi vaasal la irundhu ennuranga.'),
          computer: words(
            'Now the list has 24 posts, and the user wants the last page. The database goes past twenty posts and throws them away. That takes much longer than sending four. For the page before, it does nearly the same work again. In a real list it can be lakhs of posts.',
            'Ippo list la 24 post iruku, user-ku kadaisi page venum. Database irubadhu post-a thaandi, adha ellam thooki podudhu. Naalu post anuppuradha vida idhuku romba neram aagudhu. Adhuku munnadi page kettalum, kitta thatta adhe vela marubadiyum. Unmaiyana list la adhu latcha kanakula irukalam.'),
        },
        gain: {
          shop: words('Very easy to understand, and you can jump to any round.', 'Puriyuradhu romba easy, endha round-kum nera thaavalam.'),
          computer: words('Easy to build. Users see page numbers and can jump to any page.', 'Build pannuradhu easy. User-ku page number theriyum, endha page-kum nera thaavalam.'),
        },
        cost: {
          shop: words('Far back there is much to count. If a card comes or goes, one is heard twice or missed.', 'Romba thalli irundha neraya ennanum. Oru card vandhaalo ponaalo, onnu rendu thadava varum, illana miss aagum.'),
          computer: words('Pages far back are slow. When posts are added or deleted meanwhile, the user can see one twice or miss one.', 'Romba thalli irukura page slow. Naduvula post vandhaalo delete aanaalo, user onna rendu thadava paakalam, illana miss pannalam.'),
        },
        when: {
          shop: words('There are only a few cards, they hardly change, and you want to jump.', 'Card kammi, adhigam maaradhu, thaavi poganum na.'),
          computer: words('The list is short and quiet, and people want page numbers, for example in an office tool.', 'List chinnadhu, adhigam maaradhu, page number venum na. Udharanam, office la use pannura tool.'),
        },
        real: {
          shop: words('A school book. “Open page 45!” The pages never move, so everybody finds the same one.', 'School book. “Page 45 thira!” Page edhuvum nagaradhu, so ellarukum adhe page thaan kidaikum.'),
          computer: words('Results of a search with the numbers 1, 2, 3 at the bottom of the screen.', 'Thedina badhil-ku keezha 1, 2, 3 nu number varum la, adhu thaan.'),
        },
      },
      {
        id: 'keyset', name: 'After the last card', tech: 'Cursor pagination, also called keyset or seek',
        good: {
          shop: words(
            'Teacher has heard four cards, down to 17. Then somebody takes just this card 17 away, and a new card comes. “After 17,” says Teacher. Diya looks for the first number under 17. That is 16, and she reads on from there. Nothing comes twice, and nothing is skipped.',
            'Teacher naalu card kettutanga, kadaisiya 17. Appo yaaro andha card 17-aye eduthutu poranga, oru pudhu card-um varudhu. “17-ku apram” nu Teacher solluranga. 17-ku keezha irukura mudhal number-a Diya theduranga. Adhu 16, anga irundhu padikuranga. Edhuvum rendu thadava varala, edhuvum vidupadala.'),
          computer: words(
            'This is the cursor of step 6. The phone has four posts, down to 17. Then just this post 17 is deleted, and a new post comes. The phone asks: after 17. The database looks for the first ID under 17. That is 16, and it goes on from there. Nothing comes twice, and nothing is skipped.',
            'Idhu thaan step 6 la paatha cursor. Phone kitta naalu post iruku, kadaisi 17. Appo andha post 17-e delete aagudhu, oru pudhu post-um varudhu. Phone kekkudhu: 17-ku apram. 17-ku keezha irukura mudhal ID-a database thedudhu. Adhu 16, anga irundhu thodarudhu. Edhuvum rendu thadava varala, edhuvum vidupadala.'),
        },
        bad: {
          shop: words(
            'Teacher wants only round 4. But cards come and go so often that nobody here counts any more. Each reader only goes on after a card, and nobody knows which card comes before round 4. So the children read round 1, round 2 and round 3 first. She does not want these twelve cards, and waits for the four that she likes.',
            'Teacher-ku round 4 mattum venum. Aana card adikadi varudhu pogudhu, so inga yaarum ippo ennuradhu illa. Oru card-ku apram thodara mattum thaan padikuravangaluku theriyum. Round 4-ku munnadi endha card nu yaarukum theriyadhu. So pasanga mudhalla round 1, round 2, round 3 padikuranga. Andha pannendu card avangaluku vendam, pudicha naalu card-ku wait pannuranga.'),
          computer: words(
            'The user wants to go straight to page 4. But this server does not count, it only goes on after a post. For that, the phone needs the last ID of page 3, and it does not have it. So it loads page 1, page 2 and page 3 first. The user does not need these twelve posts, and waits for the right four.',
            'User-ku nera page 4 venum. Aana indha server ennadhu, oru post-ku apram thodara mattum thaan seiyum. Adhuku page 3 oda kadaisi ID venum, adhu phone kitta illa. So mudhalla page 1, page 2, page 3 load pannudhu. Andha pannendu post user-ku vendam, correct-ana naaluku wait pannuranga.'),
        },
        gain: {
          shop: words('Nobody counts. Cards may come and go, and the place is still right.', 'Yaarum enna vendam. Card varalam, pogalam, edam correct-a thaan irukum.'),
          computer: words('With an index, a far page is about as quick as the first one. New and deleted posts do no harm.', 'Index irundha, romba thalli irukura page-um mudhal page maari seekiram varum. Pudhu post, delete aana post, edhunaalayum prachana illa.'),
        },
        cost: {
          shop: words('You can only go on from the last card, not jump. And the cards must stay in order.', 'Kadaisi card la irundhu thodara mattum thaan mudiyum, thaava mudiyadhu. Card order-um maara koodadhu.'),
          computer: words('No jump to any page. The order must have no two posts the same. If likes change while you scroll, a post can still come twice or be missed.', 'Virumbura page-ku thaava mudiyadhu. Order la rendu post onna maari iruka koodadhu. Nee scroll pannum bodhu like maarina, appavum oru post rendu thadava varalam, illana miss aagalam.'),
        },
        when: {
          shop: words('New cards keep coming, and Teacher only wants to go on.', 'Pudhu card vandhute iruku, Teacher-ku thodarndha podhum na.'),
          computer: words('The list is long and changes often, and people only go on or back, such as in a feed.', 'List neelam, adikadi maarum, user munnadi pinnadi mattum thaan povanga na, feed maari.'),
        },
        real: {
          shop: words('A story at bedtime. “Yesterday we stopped where the tiger comes.” Nobody counts pages.', 'Thoongum bodhu sollura kadhai. “Nethu puli varra edathula niruthinom.” Yaarum page ennuradhu illa.'),
          computer: words('A chat. You scroll up, and the messages before the oldest one on the screen come.', 'Chat app. Mela scroll panna, screen la irukura pazhaya message-ku munnadi vandhadhu ellam varum.'),
        },
      },
      {
        id: 'token', name: 'A closed slip', tech: 'Page token, an opaque cursor',
        good: {
          shop: words(
            'Today the cards with the most flowers hang in front. After four cards the reader writes the place on a slip, closes it and gives it to Teacher. She does not open it. She only gives it to the next reader, who finds the right place at once. After the last card there is no slip.',
            'Inaiku adhiga poo irukura card munnadi thonguthu. Naalu card padichadhum, padikuravanga edatha oru chit la ezhudhi, moodi, Teacher kitta kudukuranga. Teacher adha thirakala. Adutha aalu kitta appadiye kudukuranga, avanga udane correct-ana edathuku poranga. Kadaisi card-ku apram chit illa.'),
          computer: words(
            'Today the posts with the most likes come first. With each page the server sends a short text that says nothing to the phone. It is called a page token: a cursor in a closed form. The phone only sends it back, and the server finds the right place. After the last page there is no token.',
            'Inaiku adhiga like vaangina post mudhalla varudhu. Ovvoru page koodavum server oru chinna text anuppudhu, adhu phone-ku puriyadhu. Adhuku peru page token, moodi vecha oru cursor maari. Phone adha appadiye thiruppi anuppudhu, server correct-ana edatha kandupudikudhu. Kadaisi page-ku apram token illa.'),
        },
        bad: {
          shop: words(
            'This slip is good only for one hour. Teacher falls asleep with it in her hand. When she gives it to Diya, it is too old. So Diya starts from the door, and Teacher hears the same four cards again.',
            'Indha chit oru mani neram thaan sellum. Adha kaila vechukitte Teacher thoongidranga. Apram Diya kitta kudukum bodhu, adhu romba pazhasu. So Diya vaasal la irundhu aarambikuranga, Teacher adhe naalu card-a marubadi kekkuranga.'),
          computer: words(
            'This token is good only for one hour. The user puts the phone away and comes back later. The server says that the token is too old. So the app starts from the top, and the user sees the same four posts again.',
            'Indha token oru mani neram thaan sellum. User phone-a vechitu, romba neram kazhichu varanga. Token romba pazhasu nu server solludhu. So app mela irundhu aarambikudhu, user adhe naalu post-a marubadi paakuranga.'),
        },
        gain: {
          shop: words('Teacher does not have to remember anything. The readers can change how they find the place, and she does not notice.', 'Teacher edhuvum nyabagam vechika vendam. Padikuravanga edam kandupudikura vidhatha maathalam, avangaluku adhu theriyave theriyadhu.'),
          computer: words('The server can change how it finds the place, and no app has to change.', 'Server edatha kandupudikura vidhatha maathalam, endha app-um maara vendam.'),
        },
        cost: {
          shop: words('Nobody can jump or read the slip. It fits only to this order of the cards, and some slips get too old.', 'Thaavavum mudiyadhu, chit-a padikavum mudiyadhu. Indha card order-ku mattum thaan adhu porundhum, sila chit romba pazhasu aagidum.'),
          computer: words('It cannot jump, and it fits only to the same search and order. Some tokens stop working after a while.', 'Thaava mudiyadhu. Adhe search, adhe order-ku mattum thaan porundhum. Sila token konja neram kazhichu vela seiyadhu.'),
        },
        when: {
          shop: words('Many different people read, and only they should know how the place is found.', 'Neraya per maathi maathi padikuranga, edam kandupudikura vidham avangaluku mattum therinja podhum na.'),
          computer: words('You make an API for others, and want to change the inside later without breaking their apps.', 'Mathavangaluku API panra, apram ulla maathinaalum avanga app odaiya koodadhu na.'),
        },
        real: {
          shop: words('The shoe stand at a temple. You get a token and give it back. You do not need to know the place of your shoes.', 'Kovil la cheruppu vidura edam. Token vaanguva, thiruppi kudupa. Un cheruppu enga iruku nu unaku theriya vendam.'),
          computer: words('An API that sends a “next page” text with every answer, and leaves it out at the end.', 'Ovvoru badhil koodavum “next page” text anuppura API. Kadaisi la andha text varadhu.'),
        },
      },
      {
        id: 'held', name: 'A reader who stays', tech: 'Database cursor',
        good: {
          shop: words(
            'Only Teacher listens today, and Surya has time. In step 6 she remembered the place, and now he does it for her. He does not go out, and he waits beside his last card. New cards come, and the string moves one place. Surya moves with his card. “Go on,” says Teacher, and he reads the next one at once.',
            'Inaiku Teacher mattum thaan kekkuranga, Surya-ku neram iruku. Step 6 la Teacher edatha nyabagam vechikitanga, ippo Surya adha pannuranga. Avanga veliya pogala, kadaisi card pakkathulaye wait pannuranga. Pudhu card varudhu, kayiru oru edam nagarudhu. Surya-um avanga card kooda nagaruranga. “Thodarndhu padi” nu Teacher sonnadhum, udane aduthadha padikuranga.'),
          computer: words(
            'This has the same name as the cursor of step 6, but it is another thing. There the phone remembers the place, and here the database does. One program reads the whole list at night, four posts at a time. The database keeps the place open and waits beside the last post. New posts come at the top, and the open place still belongs to the same post. “Go on,” says the program, and the next four come at once.',
            'Peru step 6 la irukura cursor maari thaan, aana idhu vera. Anga phone edatha nyabagam vechikudhu, inga database. Oru program raathiri la mulu list-aiyum naalu naala padikudhu. Database andha edatha open-a vechu, kadaisi post pakkathulaye wait pannudhu. Pudhu post mela varudhu, aanalum open-a irukura edam adhe post kitta thaan iruku. “Thodaru” nu program sonnadhum, adutha naalu udane varudhu.'),
        },
        bad: {
          shop: words(
            'Three guests want to hear cards too. Surya, Diya and Kavin, another grandson, each read four cards to one guest, and then wait beside the string. But the guests go to drink tea and do not come back. Now Teacher wants to hear cards, and nobody is free.',
            'Moonu guest-um card kekka aasai padranga. Surya, Diya, apram innoru peran Kavin, aalukoru guest-ku naalu card padichutu, kayiru pakkathula wait pannuranga. Aana guest ellam tea kudika poi, thirumbi varave illa. Ippo Teacher-ku card kekkanum, aana yaarum free-a illa.'),
          computer: words(
            'Three phones each get four posts, and for each of them the database keeps a place open. But the users put their phones away and do not come back. In our picture the database can keep only three places open. Now a fourth phone asks, and it gets no answer.',
            'Moonu phone-kum naalu naalu post varudhu, ovvonnukum database oru edatha open-a vechikudhu. Aana user ellam phone-a vechitu, thirumbi varave illa. Namma picture la database-aala moonu edam thaan open-a vechika mudiyum. Ippo naalavadhu phone kekkudhu, adhuku badhil varala.'),
        },
        gain: {
          shop: words('No counting and no searching. The reader is already at the right card.', 'Enna vendam, theda vendam. Padikuravanga correct-ana card kitta thaan irukanga.'),
          computer: words('No new search for each part. In PostgreSQL the program even sees the list as it was at the start.', 'Ovvoru paguthi-kum pudhusa theda vendam. PostgreSQL la, aarambathula irundha maariye list theriyum, naduvula maarinaalum.'),
        },
        cost: {
          shop: words('One child must stand there for each listener, also when nobody listens.', 'Ovvoru kekkuravangalukum oru aalu nikkanum, yaarum kekkalana kooda.'),
          computer: words('Each open place needs memory and usually its own connection to the database, also when nobody asks.', 'Open-a irukura ovvoru edathukum memory venum, perumbaalum database-ku thani connection-um venum, yaarum kekkalana kooda.'),
        },
        when: {
          shop: words('There is one listener who hears everything to the end.', 'Oruthar mattum, kadaisi varaikum kekkuranga na.'),
          computer: words('One program goes through a big table once, for example for a report. It does not fit thousands of phones.', 'Oru program periya table-a oru thadava mulusa padikudhu na, udharanam oru report-ku. Aayiram kanakula phone-ku idhu porundhadhu.'),
        },
        real: {
          shop: words('A helper at a cloth shop who takes out one saree after the other only for you, as long as you sit there.', 'Thuni kadai la, nee ukkandhu irukura varaikum, unaku mattum oru oru saree-ya eduthu kaaturavanga.'),
          computer: words('A program at a bank that goes through all accounts at night, a few thousand at a time.', 'Bank la raathiri ella account-aiyum, sila aayiram sila aayirama paakura program.'),
        },
      },
      {
        id: 'day', name: 'One day at a time', tech: 'Time-based pagination',
        good: {
          shop: words(
            'Each card shows the day when it came. “Tuesday, please,” says Teacher. Surya goes straight to the Tuesday cards and reads all three. Then she wants Thursday, and then Wednesday. She can jump to any day, and nobody counts.',
            'Ovvoru card laiyum adhu vandha kizhamai iruku. “Tuesday padi” nu Teacher solluranga. Surya nera Tuesday card kitta poi, moonaiyum padikuranga. Apram Thursday kekkuranga, apram Wednesday. Endha naalukum thaavalam, yaarum enna vendam.'),
          computer: words(
            'Each post has the day when it was written. The user taps Tuesday. The database goes straight to the Tuesday posts and sends all three. Then the user taps Thursday, and then Wednesday. Any day is one tap away, and nothing is skipped by counting.',
            'Ovvoru post laiyum adhu ezhudhina kizhamai iruku. User Tuesday tap pannuranga. Database nera Tuesday post kitta poi, moonaiyum anuppudhu. Apram Thursday, apram Wednesday tap pannuranga. Endha naalum oru tap la varum, enni thaanda vendam.'),
        },
        bad: {
          shop: words(
            'On Sunday no card came. Teacher asks for Sunday, and Diya finds nothing. Then Teacher asks for Monday. Eleven cards came that day, and Surya reads them all without a break. After six cards she is asleep again.',
            'Sunday oru card-um varala. Teacher Sunday kekkuranga, Diya-ku onnume kidaikala. Apram Monday kekkuranga. Andha naal padhinoru card vandhuchu, Surya niruthaama ellathaiyum padikuranga. Aaru card mudinjadhum Teacher marubadiyum thoongidranga.'),
          computer: words(
            'On Sunday nobody wrote a post. The user taps Sunday and gets an empty page. Then the user taps Monday. Eleven posts came that day, and the server sends them all in one page. The user looks at six and puts the phone away. The rest is for nothing.',
            'Sunday yaarum post podala. User Sunday tap panna, kaali page varudhu. Apram Monday tap pannuranga. Andha naal padhinoru post vandhuchu, server ellathaiyum ore page la anuppudhu. User aaru post paathutu phone-a vechiduranga. Meedhi waste.'),
        },
        gain: {
          shop: words('You go straight to the day that you want. New cards never change an old day.', 'Venungura naaluku nera pogalam. Pudhu card pazhaya naala maathadhu.'),
          computer: words('People think in days and months, so it is easy to use. Old pages do not move when new posts come.', 'Naal, maasam nu thaan ellarum yosipanga, so use pannuradhu easy. Pudhu post vandhaalum pazhaya page nagaradhu.'),
        },
        cost: {
          shop: words('One day has nothing, and another day has far too much.', 'Oru naal onnume irukadhu, innoru naal romba adhigama irukum.'),
          computer: words('The pages are not the same size. A very full day needs pages again inside that day.', 'Page ellam ore alavu illa. Romba adhigama irukura naaluku, adhukulla marubadiyum page venum.'),
        },
        when: {
          shop: words('You remember the day, and about the same number of cards comes each day.', 'Kizhamai nyabagam iruku, ovvoru naalum kitta thatta ore alavu card varudhu na.'),
          computer: words('People look for a date, such as in payments, bookings or log files.', 'User date vechu theduranga na. Payment, booking, log file maari.'),
        },
        real: {
          shop: words('A diary. You open the day, and some days are empty.', 'Diary. Andha naala thirakura, sila naal kaaliya irukum.'),
          computer: words('The account page of a bank app. You choose a month and see all its payments.', 'Bank app la account page. Maasatha choose panna, andha maasa payment ellam varum.'),
        },
      },
    ],
  },
  {
    title: 'What brings the next part?',
    types: [
      {
        id: 'more', name: 'Ring for more', tech: '“Load more” button',
        good: {
          shop: words(
            'Teacher has a small bell. She hears four cards, rings once, and hears four more. The bell only calls the next reader, who still goes on after the last card. Then she has heard enough and does not ring. Nobody comes, and nobody reads for nothing. The bell stays beside her for later.',
            'Teacher kitta oru chinna bell iruku. Naalu card kettutu, oru thadava adikuranga, innum naalu kekkuranga. Bell adutha aala koopida mattum thaan. Avanga eppavum pola kadaisi card-ku apram thaan padikuranga. Apram podhum nu thonudhu, so bell adikala. Yaarum varala, yaarum summa padikala. Apram venumna, bell pakkathulaye iruku.'),
          computer: words(
            'Under the posts there is a button: “Load more”. The user sees four posts, taps once, and gets four more. The button only asks. Behind it, the server still finds the place with a cursor or an offset. Then the user has seen enough and does not tap. No request is sent, and nothing is loaded for nothing. The button stays there for later.',
            'Post ellathukum keezha oru button: “Load more”. User naalu post paathutu, oru thadava tap pannuranga, innum naalu varudhu. Button kekka mattum thaan. Pinnadi server cursor illana offset vechu thaan edatha kandupudikudhu. Apram podhum nu thonudhu, so tap pannala. Request pogadhu, summa edhuvum load aagadhu. Apram venumna button angaye iruku.'),
        },
        bad: {
          shop: words(
            'Teacher looks for one old card. It is number 5, far back. She hears the first four cards, and it is not there. She rings for four more, and rings again, and again. After every four cards there is a gap, and only in the fourth round card 5 comes.',
            'Teacher oru pazhaya card-a theduranga. Adhu number 5, romba thalli iruku. Mudhal naalu card kekkuranga, adhu illa. Innum naaluku bell adikuranga, marubadiyum, marubadiyum. Ovvoru naalu card-kum apram oru idaiveli, naalavadhu round la thaan card 5 varudhu.'),
          computer: words(
            'The user looks for one old post. It is number 5, far down. The first four posts come, and it is not there. The user taps “Load more”, and again, and again. After every four posts there is a wait, and only on the fourth page post 5 comes.',
            'User oru pazhaya post-a theduranga. Adhu number 5, romba keezha iruku. Mudhal naalu post varudhu, adhu illa. “Load more” tap pannuranga, marubadiyum, marubadiyum. Ovvoru naalu post-kum apram wait, naalavadhu page la thaan post 5 varudhu.'),
        },
        gain: {
          shop: words('Teacher decides when more comes, and there is always a moment to stop.', 'Eppo innum venum nu Teacher thaan mudivu pannuranga, niruthavum eppovum neram iruku.'),
          computer: words('The user decides. The bottom of the screen can be reached, and nothing comes that nobody asked for.', 'User thaan mudivu pannuranga. Screen oda keezh paguthi varaikum pogalam, kekkadha edhuvum varadhu.'),
        },
        cost: {
          shop: words('Ringing again and again is tiring, and each time there is a short wait.', 'Thirumba thirumba bell adikuradhu kashtam, ovvoru thadavaiyum konjam wait pannanum.'),
          computer: words('Many taps for a long way, and a short wait after each one.', 'Romba dhooram poga neraya tap, ovvonnukum apram konja wait.'),
        },
        when: {
          shop: words('Teacher usually wants only a few cards, and sometimes a few more.', 'Teacher-ku perumbaalum konja card podhum, sila neram innum konjam venum na.'),
          computer: words('Most people need only the first page, and something important stands below the list.', 'Mukkalvaasi per-ku mudhal page podhum, list-ku keezha mukkiyamana edhavadhu iruku na.'),
        },
        real: {
          shop: words('Dosa at home. You eat two, and only when you call, one more comes.', 'Veetla dosa. Rendu saapdura, nee kooptaa thaan innonnu varum.'),
          computer: words('Comments under a news story. You see a few, and a button brings more.', 'News-ku keezha varra comment. Konjam theriyum, button tap panna innum varum.'),
        },
      },
      {
        id: 'endless', name: 'Reading without a stop', tech: 'Infinite scroll',
        good: {
          shop: words(
            'Teacher is wide awake today and wants to hear every card. While Surya reads the last cards of his four, Diya already stands at the card after them. So the reading never stops, and Teacher asks for nothing. After twenty cards: “That was all.”',
            'Inaiku Teacher nalla muzhichu irukanga, ella card-um kekkanum. Surya avanga naalu card-a mudikurathukulla, Diya adhuku apram irukura card kitta vandhu ninnuduranga. So padikuradhu nikkave illa, Teacher edhuvum kekka vendam. Irubadhu card mudinjadhum: “Avlo thaan.”'),
          computer: words(
            'The user has time and only scrolls. Before the last posts of a page pass by, the app already asks for the next page. So there is no wait and no button. The server still finds the place with a cursor or an offset. After twenty posts: “No more posts.” This is called infinite scroll.',
            'User-ku neram iruku, summa scroll pannuranga. Oru page oda kadaisi post poradhukulla, app adutha page-a kettududhu. So wait illa, button-um illa. Edatha server cursor illana offset vechu thaan kandupudikudhu. Irubadhu post mudinjadhum: “No more posts.” Idhuku peru infinite scroll.'),
        },
        bad: {
          shop: words(
            'Teacher would like her tea. It comes when the reading stops. Four cards are nearly over, and the tea is on its way to her. But the next child already reads on, so the tea goes back. This happens again and again, and there is never a good moment to stop.',
            'Teacher-ku tea venum. Padikuradhu ninna thaan adhu varum. Naalu card mudiya poguthu, tea avanga kitta vandhute iruku. Aana adutha aalu padika aarambichidranga, so tea thirumbi poidudhu. Idhu thirumba thirumba nadakudhu, niruthuradhuku nalla neram kidaikave illa.'),
          computer: words(
            'The user needs the help link at the bottom of the page. The end is near, and the link comes into the picture. But the app already loads four more posts, and they push the link down again. This happens again and again, and the user never reaches it.',
            'User-ku page oda keezha irukura help link venum. Kadaisi varapogudhu, link theriya aarambikudhu. Aana app innum naalu post load pannudhu, adhu link-a marubadi keezha thalludhu. Idhu thirumba thirumba nadakudhu, user-aala link-a thodave mudiyala.'),
        },
        gain: {
          shop: words('No bell, no gap. It is nice when you just want to listen.', 'Bell illa, idaiveli illa. Summa kettute irukanum na nalla irukum.'),
          computer: words('No button and hardly any wait. It feels easy on a phone.', 'Button illa, wait-um romba kammi. Phone la use panna easy.'),
        },
        cost: {
          shop: words('There is no good place to stop, and it is hard to find an old card again.', 'Niruthuradhuku nalla edam illa, pazhaya card-a marubadi kandupudikuradhum kashtam.'),
          computer: words('What stands below the list is hard to reach. It is easy to lose your place, and more is loaded than people meant to see.', 'List-ku keezha irukuradha thoda kashtam. Vitta edatha marandhuduvom, paaka nenachadha vida adhigama load aagum.'),
        },
        when: {
          shop: words('Teacher only wants to enjoy the cards and looks for nothing special.', 'Teacher card-a rasikanum, kurippa edhuvum thedala na.'),
          computer: words('People look around without a goal, and nothing important stands at the bottom.', 'User summa paathutu irukanga, keezha mukkiyamana edhuvum illa na.'),
        },
        real: {
          shop: words('A wedding meal on a banana leaf. Before the rice is finished, somebody already gives you more.', 'Vaazha ilai la kalyana saapadu. Saadham mudiyuradhuku munnadiye, innum vechiduvanga.'),
          computer: words('A video app with short films. You swipe, and the next one is already there.', 'Short video app. Swipe panna, adutha video already ready-a iruku.'),
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
