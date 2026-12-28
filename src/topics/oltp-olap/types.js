// Every way to keep data for daily work and for reports, each with a good day and a bad day.
// `name` and `tech` are always English. The Builder adds `sim`. The plan is in stories/oltp-olap.md.

export const typesIntro = {
  title: 'Many ways to get ready for big questions',
  text: {
    en: 'Some jobs need one whole line, others need one thing from every line. One place should be neat, another should take everything. And some answers can wait until evening, while others cannot. No single way is good at all of this. So there are different types for how the data is kept, where the big questions go, and when the new data gets there.',
    ta: 'Oru velaiku oru muzhu line venum, innonnuku ella line la irundhum ore oru vishayam venum. Oru edam neat-a irukanum, innoru edam ellathaiyum vaangikanum. Sila badhil saayandhiram varaikum wait pannalam, silathuku mudiyadhu. Ore vazhi idhu ellathukum set aagadhu. So data-va epdi vekkuradhu, periya kelvi enga poganum, pudhu data eppo poganum, ovvonnukum thani thani types iruku.',
  },
}

export const typeGroups = [
  {
    title: 'How is the data kept?',
    types: [
      {
        id: 'rows', name: 'Line by line', tech: 'Row storage',
        good: {
          shop: {
            en: 'Children come one after the other. For a new ride, Sudha writes one line at the end. When a cycle comes back, she goes to that one line and adds the hours. Everything about a ride stands side by side, so the line at the counter stays short.',
            ta: 'Pasanga oruthar pinnadi oruthar varanga. Pudhu ride-ku Sudha kadaisila oru line ezhudhuranga. Cycle thirumbi vandha, andha oru line-ku poi hours serkuranga. Oru ride pathi ellame pakkathu pakkathula iruku, so counter la line chinnadhave iruku.',
          },
          computer: {
            en: 'Requests come one after the other. For a new ride, the database saves one row at the end. When a cycle comes back, it goes to that one row and adds the hours. All the values of a ride are saved side by side, so few requests have to wait.',
            ta: 'Request onnu pinnadi onna varudhu. Pudhu ride-ku database kadaisila oru row save pannudhu. Cycle thirumbi vandha, andha oru row-ku poi hours serkudhu. Oru ride oda ella value-um pakkathu pakkathula iruku, so konjam request thaan wait pannudhu.',
          },
        },
        bad: {
          shop: {
            en: 'The big book at home is kept line by line. Gopi wants to know which colour is out the most, and then which size. Each time he goes through all the lines, and most of what he reads is not needed: the day, the name and more. Each answer takes long.',
            ta: 'Veetla irukura big book-um line line-a thaan iruku. Endha colour romba neram veliya pogudhu, apram endha size nu Gopi-ku theriyanum. Ovvoru thadavaiyum ella line-aiyum padikuranga, adhula mukkalvaasi thevai illadhadhu: naal, peru ellam. Ovvoru badhilum romba neram edukudhu.',
          },
          computer: {
            en: 'This data warehouse saves row by row. A report wants to know which colour is out the most, and then which size. Each time it goes through all the rows, and most of what it reads is not needed: the day, the name and more. Each answer takes long.',
            ta: 'Indha data warehouse row row-a save pannudhu. Endha colour romba neram veliya pogudhu, apram endha size nu report-ku theriyanum. Ovvoru thadavaiyum ella row-aiyum padikudhu, adhula mukkalvaasi thevai illadhadhu: naal, peru ellam. Ovvoru badhilum romba neram edukudhu.',
          },
        },
        gain: {
          shop: { en: 'One look, and you have everything about one ride. A new ride is quickly written.', ta: 'Oru thadava paatha podhum, oru ride pathi ellame theriyum. Pudhu ride-a seekirama ezhudhidalam.' },
          computer: { en: 'One row has everything about one ride. Saving, changing or deleting one row is quick.', ta: 'Oru ride pathi ellame oru row la iruku. Oru row-a save panna, maatha, delete panna romba fast.' },
        },
        cost: {
          shop: { en: 'A question about one thing in all the lines still means reading whole lines.', ta: 'Ella line-layum ore oru vishayam venum nalum, muzhu line-aiyum padikanum.' },
          computer: { en: 'A question about one column of a very big table still reads the other columns too, unless an index has everything it needs.', ta: 'Romba periya table la oru column pathi mattum kettalum, matha column-aiyum padikanum. Kelviku venunguradhu ellam oru index la irundha mattum vendam.' },
        },
        when: {
          shop: { en: 'You mostly write, look up or change one line at a time.', ta: 'Mukkalvaasi oru nerathula oru line thaan ezhudhuva, thediva, maathuva na.' },
          computer: { en: 'Your app mostly saves, finds or changes a few rows at a time.', ta: 'Un app mukkalvaasi oru nerathula konjam row mattum thaan save pannum, thedum, maathum na.' },
        },
        real: {
          shop: { en: 'The register at a doctor’s front desk. One patient, one line, with the name, the age and the time.', ta: 'Doctor clinic reception la irukura register. Oru patient-ku oru line: peru, vayasu, neram.' },
          computer: { en: 'Booking a train ticket, or paying with your phone. PostgreSQL and MySQL normally save row by row.', ta: 'Train ticket booking, illana phone la payment. PostgreSQL, MySQL rendum normal-a row row-a thaan save pannum.' },
        },
      },
      {
        id: 'columns', name: 'One strip for each thing', tech: 'Column storage',
        good: {
          shop: {
            en: 'The big book now has one strip for each thing. Gopi asks for the colour, then for the size, then for the day. Each time he reads two strips, that one and the hours. The other three he does not touch, so one answer comes soon after the other.',
            ta: 'Ippo big book la ovvoru vishayathukum oru strip. Gopi mudhal-la colour pathi, apram size, apram naal pathi kekuranga. Ovvoru thadavaiyum rendu strip thaan padikuranga: adhu onnu, hours onnu. Matha moona thodave illa, so badhil onnu pinnadi onna seekiram varudhu.',
          },
          computer: {
            en: 'The data warehouse keeps each column in its own place. A report asks for the colour, then for the size, then for the day. Each time it reads two columns, that one and the hours. The other three are not touched, so one answer comes soon after the other.',
            ta: 'Data warehouse ovvoru column-aiyum thani edathula vechiruku. Report mudhal-la colour pathi, apram size, apram naal pathi kekudhu. Ovvoru thadavaiyum rendu column thaan padikudhu: adhu onnu, hours onnu. Matha moona thodave illa, so badhil onnu pinnadi onna seekiram varudhu.',
          },
        },
        bad: {
          shop: {
            en: 'Sudha likes the strips and uses them in the shop too. But now one new ride goes into one strip after the other. And when a cycle comes back, she must first look for the child in the strip of names. Each child takes longer, and the line grows.',
            ta: 'Sudha-ku strip pudichu poi, shop layum adhaiye use pannuranga. Aana ippo oru pudhu ride-a strip strip-a poi ezhudhanum. Cycle thirumbi vandha, mudhal-la peru strip la andha pera thedanum. Ovvoruthar-kum romba neram aagudhu, line perusa aagudhu.',
          },
          computer: {
            en: 'Now the database of the app uses column storage too. But one new row must go into one column after the other. And when a cycle comes back, it must first look for the name in one column and then go to another. Each request takes longer, and more and more of them wait.',
            ta: 'Ippo app oda database-um column storage use pannudhu. Aana oru pudhu row-a column column-a poi save pannanum. Cycle thirumbi vandha, mudhal-la oru column la pera thedi, apram innoru column-ku poganum. Ovvoru request-kum romba neram aagudhu, wait pannura request yeritte pogudhu.',
          },
        },
        gain: {
          shop: { en: 'A big question reads only the strips it needs. And things of the same kind stand side by side, so they can be written shorter: “pink, five times”.', ta: 'Periya kelviku thevaiyana strip mattum padicha podhum. Ore maari vishayam pakkathu pakkathula irukuradhala, surukamavum ezhudhalam: “pink, anju thadava”.' },
          computer: { en: 'A report reads only the columns it needs. Values of the same kind stand side by side, so they can be packed very small.', ta: 'Report thevaiyana column mattum padikum. Ore maari value pakkathu pakkathula irukuradhala, adha romba chinnadha pack pannalam.' },
        },
        cost: {
          shop: { en: 'Writing or changing one single ride means going to many strips.', ta: 'Oru ride-a ezhudhanum, maathanum na, niraya strip-ku poganum.' },
          computer: { en: 'Saving or changing one row at a time is slow. It works best when very many rows come together.', ta: 'Oru oru row-a save panna, maatha slow. Niraya row onna vandha thaan idhu nalla vela seiyum.' },
        },
        when: {
          shop: { en: 'You ask about one or two things, but about all the rides.', ta: 'Onnu rendu vishayam pathi thaan kekura, aana ella ride pathiyum kekura na.' },
          computer: { en: 'You ask about a few columns of very many rows, and the rows hardly change.', ta: 'Niraya row la konjam column pathi mattum kekura, row-um adhigama maaradhu na.' },
        },
        real: {
          shop: { en: 'A class teacher adds up only the maths marks. A separate list with just these marks makes that quick.', ta: 'Class teacher maths mark-a mattum kootanum. Andha mark mattum irukura oru thani list irundha, seekiram mudinjudum.' },
          computer: { en: 'A page that shows how many people watched each cricket match. ClickHouse, BigQuery and Amazon Redshift keep data in columns.', ta: 'Ovvoru cricket match-aiyum ethana per paathanga nu kaatura page. ClickHouse, BigQuery, Amazon Redshift ellam data-va column column-a vechukum.' },
        },
      },
      {
        id: 'summary', name: 'The answer on a card', tech: 'Materialized view',
        good: {
          shop: {
            en: 'In the evening Gopi writes in the new lines. Then he adds up the hours for each colour one time and writes the result on a card. The next morning the same question comes again and again. Each time he only looks at the card.',
            ta: 'Saayandhiram Gopi pudhu line-a ezhudhuranga. Apram ovvoru colour-kum hours-a ore oru thadava kooti, badhila oru card la ezhudhi vekuranga. Adutha naal kaalaila adhe kelvi thirumba thirumba varudhu. Ovvoru thadavaiyum card-a mattum paatha podhum.',
          },
          computer: {
            en: 'In the evening the warehouse gets the new rows. Then it adds up the hours for each colour one time and saves the result. A saved result like this is called a materialized view. The next morning the same question comes again and again, and each time only the saved result is read.',
            ta: 'Saayandhiram warehouse-ku pudhu row varudhu. Apram ovvoru colour-kum hours-a ore oru thadava kooti, badhila save pannudhu. Ippadi save panna badhiluku peru materialized view. Adutha naal kaalaila adhe kelvi thirumba thirumba varudhu, ovvoru thadavaiyum save panna badhil mattum thaan padikudhu.',
          },
        },
        bad: {
          shop: {
            en: 'First comes the usual question, and the card has the answer. But then somebody wants to know the colours of Day 1 only. The card has just one number for each colour and says nothing about days. So Gopi must read the strips again, three of them this time.',
            ta: 'Mudhal-la eppovum vara kelvi, badhil card laye iruku. Apram Day 1 oda colour mattum venum nu oru kelvi. Card la ovvoru colour-kum oru number thaan, naal pathi edhuvum illa. So Gopi marubadi strip padikanum, indha thadava moonu.',
          },
          computer: {
            en: 'First comes the usual question, and the saved result has the answer. But then a report wants the colours of Day 1 only. The saved result has just one number for each colour and says nothing about days. So the warehouse must read the columns again, three of them this time.',
            ta: 'Mudhal-la eppovum vara kelvi, badhil save panna edathulaye iruku. Apram Day 1 oda colour mattum venum nu oru report. Save panna badhil la ovvoru colour-kum oru number thaan, naal pathi edhuvum illa. So warehouse marubadi column padikanum, indha thadava moonu.',
          },
        },
        gain: {
          shop: { en: 'The hard work is done one time, and then the same question is easy all day.', ta: 'Kashtamana vela ore oru thadava thaan, apram naal muzhukka adhe kelviku badhil easy.' },
          computer: { en: 'The big sum is done one time. After that, the same report is ready at once for everybody.', ta: 'Periya koottal ore oru thadava thaan. Adhuku apram adhe report ellarukum udane ready.' },
        },
        cost: {
          shop: { en: 'The card answers only its own question, and it must be written again when new lines come.', ta: 'Card adhoda kelviku mattum thaan badhil sollum. Pudhu line vandha, card-a marubadi ezhudhanum.' },
          computer: { en: 'It answers only the questions it was made for. It needs space, and it must be refreshed when new rows come.', ta: 'Endha kelvikaaga senjomo, adhuku mattum thaan badhil. Adhuku edam venum, pudhu row vandha refresh-um pannanum.' },
        },
        when: {
          shop: { en: 'Many people ask the same question again and again.', ta: 'Niraya per adhe kelviya thirumba thirumba kekuranga na.' },
          computer: { en: 'Many people open the same report, and the numbers may be some hours old.', ta: 'Niraya per adhe report-a open pannuranga, number konja neram pazhasa irundhalum paravala na.' },
        },
        real: {
          shop: { en: 'The medal table at a school sports day. Nobody counts all the races again, they look at the board.', ta: 'School sports day la medal board. Yaarum ella race-aiyum marubadi enna maatanga, board-a paapanga.' },
          computer: { en: 'The points table of a cricket season in a sports app. PostgreSQL, Snowflake and Amazon Redshift have materialized views.', ta: 'Sports app la cricket season oda points table. PostgreSQL, Snowflake, Amazon Redshift moonulayum idha seiyalam.' },
        },
      },
    ],
  },
  {
    title: 'Where do the big questions go?',
    types: [
      {
        id: 'warehouse', name: 'One big, neat book', tech: 'Data warehouse',
        good: {
          shop: {
            en: 'In the shop, Sudha keeps only the page of today. All the older days are in the big book. Gopi asks about the days, the colours and the sizes, one after the other. Every answer covers all the days before today, and Sudha’s page stays small.',
            ta: 'Shop la Sudha inaiku page mattum thaan vechirukanga. Pazhaya naal ellam big book la iruku. Gopi naal pathi, colour pathi, size pathi onnu pinnadi onna kekuranga. Ovvoru badhil-layum nethu varaikum ella naalum iruku, Sudha page-um chinnadhave iruku.',
          },
          computer: {
            en: 'The database of the app keeps only the rows of today. All the older days are in the data warehouse. A report asks about the days, the colours and the sizes, one after the other. Every answer covers all the days before today, and the database stays small.',
            ta: 'App oda database la inaiku row mattum thaan iruku. Pazhaya naal ellam data warehouse la iruku. Report naal pathi, colour pathi, size pathi onnu pinnadi onna kekudhu. Ovvoru badhil-layum nethu varaikum ella naalum iruku, database-um chinnadhave iruku.',
          },
        },
        bad: {
          shop: {
            en: 'From today, Sudha also writes who took a helmet. But the big book has no strip for helmets. So that part of the sheet stays outside, and only the rest goes in. Later Gopi asks how many took a helmet, and he gets no answer.',
            ta: 'Inaiku irundhu yaar helmet eduthanga nu kooda Sudha ezhudhuranga. Aana big book la helmet-ku strip illa. So sheet la andha part veliyave nikkudhu, mathadhu mattum ulla pogudhu. Apram ethana per helmet eduthanga nu Gopi kekuranga, badhil kidaikala.',
          },
          computer: {
            en: 'From today, the app also saves who took a helmet. But the warehouse has no column for helmets. So that part stays outside, and only the rest is loaded. Later a report asks how many took a helmet, and it gets no answer.',
            ta: 'Inaiku irundhu yaar helmet eduthanga nu kooda app save pannudhu. Aana warehouse la helmet-ku column illa. So andha part veliyave nikkudhu, mathadhu mattum ulla pogudhu. Apram ethana per helmet eduthanga nu report kekudhu, badhil kidaikala.',
          },
        },
        gain: {
          shop: { en: 'All old days in one neat place, written in one way. Everybody asks the same book and gets the same answer.', ta: 'Pazhaya naal ellam ore neat-ana edathula, ore maari ezhudhi iruku. Ellarum adhe book-a paakuradhala, ore badhil thaan.' },
          computer: { en: 'Clean data from many apps and many years in one place. Everybody works with the same numbers.', ta: 'Niraya app, pala varusham oda clean data ore edathula. Ellarum ore number vechu vela seiyuranga.' },
        },
        cost: {
          shop: { en: 'Somebody must plan the strips first. A new kind of thing does not fit until there is a strip for it.', ta: 'Mudhal-la strip ellam plan pannanum. Pudhu vishayam vandha, adhuku strip podura varaikum ulla poga mudiyadhu.' },
          computer: { en: 'The columns must be planned first, and new data must be brought and cleaned all the time. For very much data, it costs more than plain files.', ta: 'Mudhal-la column ellam plan pannanum, pudhu data-va eppovum kondu vandhu clean pannanum. Romba niraya data na, saadharana file-a vida selavu adhigam.' },
        },
        when: {
          shop: { en: 'The same kind of questions come every week, and the answers must be right.', ta: 'Vaaram vaaram adhe maari kelvi varudhu, badhil correct-a irukanum na.' },
          computer: { en: 'You know which reports you need, and the data fits into tables.', ta: 'Enna report venum nu unaku theriyum, data-um table la podra maari iruku na.' },
        },
        real: {
          shop: { en: 'The yearly account book of a family shop. The daily slips are gone, but every month is in there.', ta: 'Oru family kadai oda varusha kanakku book. Dhinasari slip ellam ippo illa, aana ella maasamum adhula iruku.' },
          computer: { en: 'A supermarket chain compares the Diwali sales of the last five years.', ta: 'Niraya branch irukura supermarket, kadandha anju Deepavali sales-a compare pannudhu.' },
        },
      },
      {
        id: 'mart', name: 'A small book for one person', tech: 'Data mart',
        good: {
          shop: {
            en: 'Vasu repairs the cycles, and only wants to know which size is used the most. He gets a small book with two strips from the big book: size and hours. While Gopi asks one question after the other in the big book, Vasu reads his own. He does not have to wait for Gopi.',
            ta: 'Vasu thaan cycle repair pannuranga. Endha size adhigama use aagudhu nu mattum avangaluku theriyanum. So big book la irundhu rendu strip mattum irukura oru chinna book kidaikudhu: size, hours. Gopi big book la onnu pinnadi onna kelvi kekum bodhu, Vasu avanga book-a padikuranga. Gopi-kaaga wait panna vendam.',
          },
          computer: {
            en: 'The repair team only wants to know which size is used the most. It gets a small copy with two columns from the warehouse: size and hours. This is a data mart. While the owner’s report asks the warehouse one question after the other, the repair team asks its own data mart. It does not have to wait.',
            ta: 'Endha size adhigama use aagudhu nu mattum repair team-ku theriyanum. So warehouse la irundhu rendu column mattum irukura oru chinna copy kidaikudhu: size, hours. Idhu thaan data mart. Owner oda report warehouse kitta onnu pinnadi onna kekum bodhu, repair team adhoda data mart kitta kekudhu. Wait panna vendam.',
          },
        },
        bad: {
          shop: {
            en: 'Gopi finds a mistake in the big book: one ride was 1 hour, not 3. He corrects it there. But nobody tells Vasu, and his small book still has the 3. Now both ask which size is used the most. Gopi reads small, and Vasu reads large. Who is right?',
            ta: 'Big book la oru thappa Gopi kandupudikuranga: oru ride 1 hour thaan, 3 illa. Anga adha maathidranga. Aana Vasu kitta yaarum sollala, avanga chinna book la innum 3 thaan. Ippo rendu perum endha size adhigama use aagudhu nu paakuranga. Gopi-ku small, Vasu-ku large. Yaar sonnadhu correct?',
          },
          computer: {
            en: 'There is a mistake in the warehouse: one ride was 1 hour, not 3. It is corrected there. But the data mart is not updated, and still has the 3. Now both are asked which size is used the most. The warehouse says small, and the data mart says large. Who is right?',
            ta: 'Warehouse la oru thappu: oru ride 1 hour thaan, 3 illa. Anga adha maathiyachu. Aana data mart update aagala, adhula innum 3 thaan. Ippo rendu kittaiyum endha size adhigama use aagudhu nu kekuranga. Warehouse small nu solludhu, data mart large nu solludhu. Edhu correct?',
          },
        },
        gain: {
          shop: { en: 'A small book is quickly read, and nobody has to search for what they need.', ta: 'Chinna book-a seekirama padichidalam, venunguradha theda vendam.' },
          computer: { en: 'One team gets only the data it needs. It is small and quick, and easy to understand.', ta: 'Oru team-ku thevaiyana data mattum kidaikum. Chinnadhu, fast, puriyuradhum easy.' },
        },
        cost: {
          shop: { en: 'Every small book must be kept up to date too, or two people get two different answers.', ta: 'Ovvoru chinna book-aiyum update pannitte irukanum. Illana rendu perukku rendu vera vera badhil varum.' },
          computer: { en: 'Each data mart is one more copy to update. If that is forgotten, two teams see different numbers.', ta: 'Ovvoru data mart-um innoru copy, adhaiyum update pannanum. Marandhutta, rendu team-ku vera vera number theriyum.' },
        },
        when: {
          shop: { en: 'One group always asks about the same few things.', ta: 'Oru group eppovum adhe konjam vishayam pathi thaan kekuranga na.' },
          computer: { en: 'One team, such as sales or repairs, needs only a small part of the warehouse.', ta: 'Sales, repair maari oru team-ku warehouse la oru chinna part mattum podhum na.' },
        },
        real: {
          shop: { en: 'The cook at a wedding gets one page from the big wedding plan: only the meals and how many people eat.', ta: 'Periya kalyana plan la irundhu samaikuravangaluku oru page mattum: enna saapadu, ethana per. Avlo thaan.' },
          computer: { en: 'In a hospital, the medicine team sees only how much of each medicine is used.', ta: 'Hospital la medicine team-ku, endha marundhu evlo use aagudhu nu mattum theriyum.' },
        },
      },
      {
        id: 'lake', name: 'A big box for everything', tech: 'Data lake',
        good: {
          shop: {
            en: 'All kinds of things go into the box: photos, bills, drawings. Nobody plans anything first. One day Gopi asks something new: what breaks most often? Each thing has its day on it, and he can see which ones are bills. He opens only these. Two are for a chain, and one is for a brake.',
            ta: 'Photo, bill, drawing nu ellame box la pogudhu. Munnadiye edhuvum plan pannala. Oru naal Gopi pudhusa oru kelvi kekuranga: edhu adikadi odanjudhu? Ovvonnu melayum naal ezhudhi iruku, edhu bill nu kooda paatha theriyudhu. Adha mattum open pannuranga. Rendu chain-ku, onnu brake-ku.',
          },
          computer: {
            en: 'All kinds of files go into the data lake: photos, bills, drawings. Nobody plans columns first. One day a report asks something new: what breaks most often? Each file has its day and its kind on it, such as photo or bill, so only the bills are opened. Two are for a chain, and one is for a brake.',
            ta: 'Photo, bill, drawing nu ella file-um data lake la pogudhu. Munnadiye column edhuvum plan pannala. Oru naal oru report pudhusa kekudhu: edhu adikadi odanjudhu? Ovvoru file melayum endha naal, enna file nu iruku, so bill mattum open aagudhu. Rendu chain-ku, onnu brake-ku.',
          },
        },
        bad: {
          shop: {
            en: 'Nobody wrote anything on the things in this box. They are all grey parcels. To find the bills, Gopi must open one parcel after the other, all ten. And on one bill he cannot see what it was for. Everything is in there, but it hardly helps.',
            ta: 'Indha box la irukura porul mela yaarum edhuvum ezhudhala. Ellame grey colour parcel. Bill-a kandupudika Gopi onnu pinnadi onna pathu parcel-aiyum open pannanum. Adhulayum oru bill edhukku nu theriyala. Ellame anga thaan iruku, aana perusa use illa.',
          },
          computer: {
            en: 'Nobody saved what these files are. They all look the same from outside. To find the bills, one file after the other must be opened, all ten. And on one bill nobody can see what it was for. Everything is in there, but it hardly helps. People call this a data swamp.',
            ta: 'Indha file ellam enna nu yaarum save pannala. Veliya irundhu paatha ellame ore maari thaan. Bill-a kandupudika onnu pinnadi onna pathu file-aiyum open pannanum. Adhulayum oru bill edhukku nu theriyala. Ellame anga thaan iruku, aana perusa use illa. Idhuku peru data swamp.',
          },
        },
        gain: {
          shop: { en: 'Nothing is thrown away, and everything fits in. You can ask new questions later.', ta: 'Edhaiyum thooki poda vendam, ellame ulla pogum. Apram pudhu kelvi kooda kekalam.' },
          computer: { en: 'It takes tables, photos, sound and more, in their first form. Storing very much data there costs less than in a warehouse.', ta: 'Table, photo, sound nu ellame appadiye ulla pogum. Romba niraya data vekka, warehouse-a vida selavu kammi.' },
        },
        cost: {
          shop: { en: 'The box does not check or clean anything. Without a good note on each thing, nobody finds it again.', ta: 'Box edhaiyum check pannadhu, clean pannadhu. Ovvonnu melayum correct-a ezhudhala na, thirumba kandupudika mudiyadhu.' },
          computer: { en: 'The work comes later: each reader must clean and understand the files. Without a good list, called a catalog, it becomes a swamp.', ta: 'Vela ellam apram varum: padikuravanga thaan file-a clean panni purinjikanum. Nalla oru list illana, adhu swamp aagidum. Andha list-ku peru catalog.' },
        },
        when: {
          shop: { en: 'Very different things come in, and you do not know yet what you will ask.', ta: 'Vera vera maari porul varudhu, enna kelvi varum nu innum theriyadhu na.' },
          computer: { en: 'You have files of many kinds, or you want to keep the first form of everything, for example to train an AI.', ta: 'Niraya maari file iruku, illana ellathaiyum vandha maariye vechukanum na. Udharanathuku, AI train panna.' },
        },
        real: {
          shop: { en: 'The big drawer at home with photos, old bills and school papers. It is only useful if the envelopes have names.', ta: 'Veetla photo, pazhaya bill, school paper ellam irukura periya drawer. Cover mela peru irundha thaan use aagum.' },
          computer: { en: 'A weather service keeps pictures from space, numbers from many small stations and old reports. It keeps them all as files.', ta: 'Weather service, space la irundhu edutha photo, chinna station ellam anuppura number, pazhaya report ellathaiyum file-a vechukum.' },
        },
      },
      {
        id: 'lakehouse', name: 'A box with a good list', tech: 'Lakehouse',
        good: {
          shop: {
            en: 'The box has a list that names everything in it. The sheets with the rides are in the box too. Gopi asks which colour is out the most. The list leads him to the four sheets. Then he asks why Day 2 was quiet, and the same list leads him to the photo. One place is enough for both.',
            ta: 'Indha box-ku oru list iruku, ulla irukuradhu ellam adhula iruku. Ride ezhudhina sheet-um box laye iruku. Endha colour romba neram veliya pogudhu nu Gopi kekuranga. List andha naalu sheet-a kaatudhu. Apram Day 2 yen kammi nu kekuranga, adhe list photo-va kaatudhu. Rendukum ore edam podhum.',
          },
          computer: {
            en: 'This lake has a catalog, a list of all that is in it. Four of the files are the rides. The list keeps them together as one table, so a report can ask which colour is out the most. Then it asks why Day 2 was quiet, and the catalog also knows where the photos are. A lake that can be used like a warehouse is called a lakehouse.',
            ta: 'Indha lake-ku oru catalog iruku, adhavadhu ulla irukura ellathukum oru list. Naalu file la ride iruku. List adha ore table-a serthu vechiruku, so endha colour romba neram veliya pogudhu nu report kekalam. Apram Day 2 yen kammi nu kekudhu, photo enga iruku nu kooda catalog-ku theriyum. Warehouse maari use panna mudiyura lake-ku peru lakehouse.',
          },
        },
        bad: {
          shop: {
            en: 'Here every single ride came on its own small sheet. The list is long, and Gopi must open eleven sheets for one question. That takes long. Then he copies them together, so that there is one sheet for each day. The same question needs only three sheets now.',
            ta: 'Inga ovvoru ride-um oru thani chinna sheet la vandhiruku. List neelama iruku, oru kelviku Gopi padhinonnu sheet open pannanum. Adhuku romba neram aagudhu. Apram avanga adha onna serthu, oru naalaiku oru sheet nu ezhudhuranga. Ippo adhe kelviku moonu sheet podhum.',
          },
          computer: {
            en: 'Here every single ride came as its own small file. The list is long, and one question must open eleven files. That takes long. Then the files are joined, so that there is one file for each day. This is called compaction. The same question needs only three files now.',
            ta: 'Inga ovvoru ride-um oru thani chinna file-a vandhiruku. List neelama iruku, oru kelviku padhinonnu file open aaganum. Adhuku romba neram aagudhu. Apram file ellam onna serndhu, oru naalaiku oru file aagudhu. Idhuku peru compaction. Ippo adhe kelviku moonu file podhum.',
          },
        },
        gain: {
          shop: { en: 'One place for neat sheets and for all the other things. Nothing has to be copied from the box into a book.', ta: 'Neat-ana sheet-kum matha porulukum ore edam. Box la irundhu book-ku copy panna vendam.' },
          computer: { en: 'Tables for reports and loose files such as photos live in one place, on low-cost storage. A change in a table is there completely or not at all, as in a database.', ta: 'Report-ku venungura table-um, photo maari file-um ore edathula, kammi selavu storage la. Table la oru maatram database maari thaan: muzhusa nadakum, illana nadakave nadakadhu.' },
        },
        cost: {
          shop: { en: 'Somebody must keep the list right, and copy small sheets together now and then.', ta: 'List-a eppovum correct-a vechukanum, appo appo chinna sheet-a onna serkanum.' },
          computer: { en: 'You must look after the files yourself or pay a service for it: join small ones, and delete old ones.', ta: 'File ellam nee thaan paathukanum, illana oru service-ku pay pannanum: chinna file-a serkanum, pazhasa delete pannanum.' },
        },
        when: {
          shop: { en: 'You need sums over many sheets, and also the photos and bills beside them.', ta: 'Niraya sheet-a kootavum venum, pakkathulaye photo, bill-um venum na.' },
          computer: { en: 'You already have a data lake, and now you also want reports from it that you can trust.', ta: 'Unkitta munnadiye data lake iruku, ippo adhula irundhu nambikaiyana report-um venum na.' },
        },
        real: {
          shop: { en: 'A library with books, maps and old newspapers. One list at the door tells you where each thing is.', ta: 'Book, map, pazhaya newspaper ellam irukura library. Edhu enga iruku nu vaasal la irukura ore list sollum.' },
          computer: { en: 'A cricket app keeps the videos of all matches as files, and the scores as a table beside them. Delta Lake and Apache Iceberg are popular for making such tables out of files.', ta: 'Cricket app ella match oda video-vaiyum file-a vechukum, score-a pakkathulaye oru table-a vechukum. File la irundhu ippadi table seiya Delta Lake, Apache Iceberg rendum famous.' },
        },
      },
    ],
  },
  {
    title: 'How does the new data get there?',
    types: [
      {
        id: 'etl', name: 'Clean it first', tech: 'ETL (extract, transform, load)',
        good: {
          shop: {
            en: 'In the evening two sheets come, one with hours and one with minutes. First they go to the small desk, and there Vasu changes each 60 to 1. Only then the lines go into the big book. Gopi asks right after that, and the answer is right at the first try.',
            ta: 'Saayandhiram rendu sheet varudhu, onnula hours, innonnula minutes. Mudhal-la rendum chinna desk-ku pogudhu, anga Vasu ovvoru 60-aiyum 1 nu maathuranga. Apram thaan line ellam big book-ku pogudhu. Gopi udane kekuranga, mudhal thadavaiye badhil correct.',
          },
          computer: {
            en: 'In the evening rows come from two apps, one with hours and one with minutes. First they go through a small program, and it changes each 60 to 1. Only then the rows go into the warehouse. A report runs right after that, and the answer is right at the first try.',
            ta: 'Saayandhiram rendu app la irundhu row varudhu, onnula hours, innonnula minutes. Mudhal-la rendum oru chinna program vazhiya pogudhu, adhu ovvoru 60-aiyum 1 nu maathudhu. Apram thaan row ellam warehouse-ku pogudhu. Udane oru report odudhu, mudhal thadavaiye badhil correct.',
          },
        },
        bad: {
          shop: {
            en: 'At the small desk the names are crossed out, because nobody needed them. The sheets are thrown away after that. Then Gopi has a new question: how many different children came? The strip for the names is empty, and there is no sheet left to look at. Nobody can tell him.',
            ta: 'Chinna desk la peru ellam adichuduranga, yen na adhu yaarukum thevai padala. Apram sheet-a thooki pottuduranga. Ippo Gopi-ku oru pudhu kelvi: ethana vera vera pasanga vandhanga? Peru strip kaaliya iruku, thirumba paaka sheet-um illa. Yaaralaiyum badhil solla mudiyala.',
          },
          computer: {
            en: 'The small program leaves out the names, because no report needed them. The rows that came in are deleted after that. Then there is a new question: how many different users were there? The column for the names is empty, and the first rows are gone. The report gets no answer.',
            ta: 'Chinna program peru ellam vittududhu, yen na endha report-kum adhu thevai padala. Vandha row ellam apram delete aagudhu. Ippo oru pudhu kelvi: ethana vera vera user vandhanga? Peru column kaaliya iruku, vandha row-um ippo illa. Report-ku badhil kidaikala.',
          },
        },
        gain: {
          shop: { en: 'Only clean lines reach the big book. Things that nobody should see can stay out.', ta: 'Big book-ku clean-ana line mattum thaan pogum. Yaarum paaka koodadha vishayatha veliyave vechidalam.' },
          computer: { en: 'Only clean data reaches the warehouse. Private things, such as phone numbers, can stay out.', ta: 'Warehouse-ku clean data mattum thaan pogum. Phone number maari private vishayatha veliyave vechidalam.' },
        },
        cost: {
          shop: { en: 'You must know before what you will ask. What was left out may be gone.', ta: 'Enna kelvi varum nu munnadiye theriyanum. Vittadhu apram kidaikama pogalam.' },
          computer: { en: 'One more program to run. If the raw data is not kept, what was left out is gone.', ta: 'Innoru program-a paathukanum. Vandha data-va appadiye vechukala na, vittadhu ellam poidum.' },
        },
        when: {
          shop: { en: 'You know the questions, and the big book must always be clean.', ta: 'Enna kelvi nu theriyum, big book eppovum clean-a irukanum na.' },
          computer: { en: 'Rules say what may be stored, or the warehouse should not do the cleaning.', ta: 'Edha save pannalam nu rule iruku, illana clean pannura vela warehouse-ku vendam na.' },
        },
        real: {
          shop: { en: 'Vegetables are washed at the door, before they go into the kitchen.', ta: 'Kaai ellam samayal room-ku pogum munnadi, veliyave kazhuvuvanga.' },
          computer: { en: 'A bank takes the card numbers out before its payment data goes to the report team.', ta: 'Bank oda payment data report team-ku pogum munnadi, card number ellam eduthuduvanga.' },
        },
      },
      {
        id: 'elt', name: 'Bring it first, clean it later', tech: 'ELT (extract, load, transform)',
        good: {
          shop: {
            en: 'The sheets go up just as they are and stay there in a box. Gopi writes only what he needs into the big book, without the names. Then he has a new question: how many different children came? He takes the sheets out of the box again, fills the strip for the names, and gets his answer.',
            ta: 'Sheet ellam appadiye mela poi, anga oru box la irukum. Gopi thevaiyanadha mattum big book la ezhudhuranga, peru illama. Apram oru pudhu kelvi: ethana vera vera pasanga vandhanga? Box la irundha sheet-a marubadi eduthu, peru strip-a fill pannuranga, badhil kidaichuduchu.',
          },
          computer: {
            en: 'The raw data goes into the warehouse just as it is and stays there. The warehouse makes a clean table from it, without the names. Then there is a new question: how many different users were there? The warehouse goes back to the raw data, fills the column for the names, and gives the answer.',
            ta: 'Raw data appadiye warehouse-ku poi, angaye irukum. Warehouse adhula irundhu oru clean table seiyudhu, peru illama. Apram oru pudhu kelvi: ethana vera vera user vandhanga? Warehouse marubadi raw data-ku poi, peru column-a fill panni, badhil kudukudhu.',
          },
        },
        bad: {
          shop: {
            en: 'The sheets are at home, but Gopi must clean them there himself. He has just begun when the big question comes. He cannot do both at the same time. So the question waits until the last line is clean and written.',
            ta: 'Sheet ellam veetuku vandhachu, aana Gopi thaan adha clean pannanum. Ippo thaan aarambichanga, adhukulla periya kelvi varudhu. Rendaiyum ore nerathula seiya mudiyala. So kadaisi line clean panni ezhudhura varaikum kelvi wait pannudhu.',
          },
          computer: {
            en: 'The raw data is in the warehouse, but the warehouse must clean it there itself. It has just begun when a big report comes. In our picture it does one job at a time, so the report waits until the last row is clean. In a real one, both share the same power, and both can get slower.',
            ta: 'Raw data warehouse-ku vandhachu, aana warehouse thaan adha clean pannanum. Ippo thaan aarambichudhu, adhukulla periya report varudhu. Namma picture la adhu oru nerathula oru vela thaan seiyum, so kadaisi row clean aagura varaikum report wait pannudhu. Real-la rendum adhe power-a share pannum, rendume slow aagalam.',
          },
        },
        gain: {
          shop: { en: 'The first sheets are still there. For a new question, you can go back to them.', ta: 'Vandha sheet ellam appadiye iruku. Pudhu kelvi vandha, thirumba adha paakalam.' },
          computer: { en: 'The raw data stays, so you can clean it again in another way. No other machine is needed for the cleaning, because the warehouse does that work itself.', ta: 'Raw data appadiye irukum, so vera maari marubadi clean pannalam. Clean panna innoru machine vendam, andha velaiya warehouse-e seiyum.' },
        },
        cost: {
          shop: { en: 'The box needs space, and the cleaning takes time at home, where the questions are answered.', ta: 'Box-ku edam venum. Kelviku badhil solra adhe edathula thaan clean pannanum, adhuku neram aagum.' },
          computer: { en: 'The warehouse must be strong enough for the cleaning too. Private data also comes in as it is, so you must protect it well.', ta: 'Clean pannura velaikum serthu warehouse strong-a irukanum. Private data-um appadiye ulla varum, so adha nalla paathukaakanum.' },
        },
        when: {
          shop: { en: 'New questions come often, and you want to keep the first sheets.', ta: 'Pudhu pudhu kelvi varudhu, vandha sheet-aiyum vechukanum na.' },
          computer: { en: 'You have a strong cloud warehouse, much data, and questions that change.', ta: 'Strong-ana cloud warehouse iruku, data niraya, kelvi maaritte iruku na.' },
        },
        real: {
          shop: { en: 'You bring all the shopping home first, and sort it on the kitchen floor when you have time.', ta: 'Mudhal-la vaangina porul ellam veetuku kondu vandhu, neram kidaikum bodhu pirichu vekkura maari.' },
          computer: { en: 'A shopping app loads all clicks as they are. Each team then makes its own clean tables. Many people write these cleaning steps with a tool called dbt, and the warehouse runs them.', ta: 'Shopping app ella click-aiyum appadiye load pannum. Apram ovvoru team-um avangaluku venungura clean table seivanga. Indha clean pannura step-a niraya per dbt nu oru tool la ezhudhuvanga, warehouse adha run pannum.' },
        },
      },
      {
        id: 'batch', name: 'One sheet in the evening', tech: 'Batch loading',
        good: {
          shop: {
            en: 'All day Gopi can read his big book, and nothing disturbs him. In the evening one sheet comes with all the lines of the day. He writes all the days into their strip, then all the names, then all the colours. So each strip is needed only one time, not one time for every ride.',
            ta: 'Naal muzhukka Gopi big book-a thondharavu illama padikalam. Saayandhiram inaiku line ellam ore sheet la varudhu. Mudhal-la ella naalaiyum adhoda strip la ezhudhuranga, apram ella peru, apram ella colour. So ovvoru strip-kum oru thadava pona podhum, ovvoru ride-kum poga vendam.',
          },
          computer: {
            en: 'All day the warehouse can work on reports, and nothing disturbs it. In the evening one file comes with all the rows of the day. This is a batch. The warehouse saves all the days into their column, then all the names, then all the colours. So each column is needed only one time, not one time for every ride.',
            ta: 'Naal muzhukka warehouse thondharavu illama report velaiya paakalam. Saayandhiram inaiku row ellam ore file la varudhu. Idhu thaan batch. Mudhal-la ella naalaiyum adhoda column la save pannudhu, apram ella peru, apram ella colour. So ovvoru column-kum oru thadava pona podhum, ovvoru ride-kum poga vendam.',
          },
        },
        bad: {
          shop: {
            en: 'In the afternoon Gopi wants to know how today is going. He looks through the strip of days, but today is not there. He gets no answer and must wait. In the evening the sheet comes, and only then he can see it. For a decision in the afternoon, that is too late.',
            ta: 'Inaiku epdi pogudhu nu madhiyam Gopi-ku theriyanum. Naal strip-a paakuranga, aana inaiku adhula illa. Badhil kidaikala, wait pannanum. Saayandhiram sheet varudhu, appo thaan paaka mudiyudhu. Madhiyame edhavadhu mudivu pannanum na, adhu late.',
          },
          computer: {
            en: 'In the afternoon the owner wants a report on how today is going. The warehouse looks through the column of days, but today is not there. The report gets no answer and must wait. In the evening the batch comes, and only then it works. For a decision in the afternoon, that is too late.',
            ta: 'Inaiku epdi pogudhu nu madhiyam owner-ku oru report venum. Warehouse naal column-a paakudhu, aana inaiku adhula illa. Report-ku badhil kidaikala, wait pannanum. Saayandhiram batch varudhu, appo thaan report varudhu. Madhiyame edhavadhu mudivu pannanum na, adhu late.',
          },
        },
        gain: {
          shop: { en: 'One trip instead of many, and the work is done when nobody asks anything.', ta: 'Pala thadava poradhuku badhila ore thadava. Adhuvum yaarum kelvi kekaadha nerathula mudinjudum.' },
          computer: { en: 'Simple and cheap. Many rows together are saved quickly, at a time when few people need reports.', ta: 'Simple, selavum kammi. Niraya row onna vandha seekiram save aagum, adhuvum konjam per mattum report paakura nerathula.' },
        },
        cost: {
          shop: { en: 'Until the sheet comes, the big book does not know about today.', ta: 'Sheet vara varaikum, inaiku nadandhadhu big book-ku theriyadhu.' },
          computer: { en: 'Until the next batch comes, a report does not know about today. If the job fails one evening, the rows of a whole day are missing until it runs again.', ta: 'Adutha batch vara varaikum, inaiku nadandhadhu report-ku theriyadhu. Oru naal saayandhiram adhu fail aana, marubadi odura varaikum andha naal muzhukka vandha row irukadhu.' },
        },
        when: {
          shop: { en: 'It is enough to know tomorrow how today was.', ta: 'Inaiku epdi ponuchu nu naalaiku therinja podhum na.' },
          computer: { en: 'The reports are for weeks and months, and yesterday is new enough.', ta: 'Report vaaram, maasam pathi thaan, nethu varaikum irundha podhum na.' },
        },
        real: {
          shop: { en: 'The post box in your street. The letters lie there all day, and one person takes them all together.', ta: 'Un theruvula irukura post box. Naal muzhukka letter adhula irukum, oruthar vandhu ellathaiyum onna eduthutu povanga.' },
          computer: { en: 'A company with many branches loads the sales of all its branches in the night. In the morning the numbers of yesterday are ready.', ta: 'Niraya branch irukura oru company, ella branch sales-aiyum raathiri load pannum. Kaalaila nethu number ellam ready.' },
        },
      },
      {
        id: 'stream', name: 'Each line at once', tech: 'Streaming',
        good: {
          shop: {
            en: 'As soon as a cycle is back and the hours are written, that one line goes up. Gopi writes it into the big book at once. In the afternoon he asks which colour is out the most. He does not have to wait for the evening: today is in his book already, and the answer is pink.',
            ta: 'Cycle thirumbi vandhu hours ezhudhina udane, andha oru line mela pogum. Gopi udane adha big book la ezhudhuvanga. Madhiyam endha colour romba neram veliya ponuchu nu kekuranga. Saayandhiram varaikum wait panna vendam: inaiku nadandhadhu munnadiye book la iruku, badhil pink.',
          },
          computer: {
            en: 'As soon as a cycle is back and the hours are saved, that one row goes to the warehouse. In the afternoon a report asks which colour is out the most. It does not have to wait for the evening: today is in the warehouse already, and the answer is pink.',
            ta: 'Cycle thirumbi vandhu hours save aana udane, andha oru row warehouse-ku pogum. Madhiyam oru report endha colour romba neram veliya ponuchu nu kekudhu. Saayandhiram varaikum wait panna vendam: inaiku nadandhadhu munnadiye warehouse la iruku, badhil pink.',
          },
        },
        bad: {
          shop: {
            en: 'Many children bring their cycles back, and one line after the other goes up. Gopi is in the middle of a big question. For each line he must stop reading, write it into five strips, and then go on. So his answer takes much longer than on a quiet day.',
            ta: 'Niraya pasanga cycle-a thirumba kudukuranga, line onnu pinnadi onna mela pogudhu. Gopi oru periya kelvi naduvula irukanga. Ovvoru line-kum padikuradha niruthi, anju strip la ezhudhi, apram thodaranum. So badhil vara, summa irukura naala vida romba neram aagudhu.',
          },
          computer: {
            en: 'Many cycles come back, and one row after the other arrives. The warehouse is in the middle of a big report. In our picture it stops for each row, writes it into five columns, and then goes on. So the report takes much longer. In a real one, many tiny writes are extra work too.',
            ta: 'Niraya cycle thirumbi varudhu, row onnu pinnadi onna vandhutte iruku. Warehouse oru periya report naduvula iruku. Namma picture la adhu ovvoru row-kum ninnu, anju column la ezhudhi, apram thodarudhu. So report-ku romba neram aagudhu. Real-layum niraya chinna write vandha, adhu extra vela thaan.',
          },
        },
        gain: {
          shop: { en: 'The big book knows about today, only a little later than the shop.', ta: 'Inaiku nadandhadhu big book layum iruku, shop-a vida konjam late, avlo thaan.' },
          computer: { en: 'Reports are only some seconds or minutes old.', ta: 'Report sila second, illana sila nimisham thaan pazhasa irukum.' },
        },
        cost: {
          shop: { en: 'The work never stops all day, and each line makes its own trip.', ta: 'Naal muzhukka vela irundhutte irukum, ovvoru line-um thani thaniya poganum.' },
          computer: { en: 'It must run all the time, and it is harder to build and to watch than one copy in the evening.', ta: 'Eppovum odite irukanum. Saayandhiram oru copy pannuradha vida, idha seiyuradhum paathukuradhum kashtam.' },
        },
        when: {
          shop: { en: 'You must act on it the same hour, not tomorrow.', ta: 'Naalaiku illa, udane edhavadhu seiyanum na.' },
          computer: { en: 'An old answer is of little use, for example when you watch for false payments.', ta: 'Pazhaya badhil-aala perusa use illa na. Udharanathuku, thappana payment-a kandupudika.' },
        },
        real: {
          shop: { en: 'The score board at a match. It changes with every ball, not at the end of the day.', ta: 'Match la irukura score board. Ovvoru ball-kum maarum, naal mudiya varaikum wait pannadhu.' },
          computer: { en: 'A food app that shows the owner of a restaurant the orders of the last few minutes. Such rows often come through Apache Kafka.', ta: 'Kadandha sila nimishathula vandha order-a hotel owner-ku kaatura food app. Indha maari row adikadi Apache Kafka vazhiya varum.' },
        },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
