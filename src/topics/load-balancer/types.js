// Every type of load balancing, taught with a good day and a bad day.
// `name`, `tech` and `setting` are always English. The rest has `en` and `ta`.
const CROWD = { servers: 3, lb: true }

export const typesIntro = {
  title: 'One helper, many ways to share',
  text: {
    en: 'Every shop is different. In one shop all counters are equal. In another, one counter is fast, or one customer must always go back to the same person. No single way is best every day. That is why there are different types. Pick one, and see its good day and its bad day.',
    ta: 'Ella kadai-um onnu illa. Oru kadai la ella counter-um samam. Innonnula oru counter mattum fast, illana oru customer adhe aal kitta thaan thirumba poganum. Ore oru vazhi ella naalum set aagadhu. Adhanala thaan ivlo types iruku. Onna select panni, adhoda nalla naal, ketta naal rendaiyum paaru.',
  },
}

export const typeGroups = [
  {
    title: 'How does the helper choose a counter?',
    types: [
      {
        id: 'turn', name: 'Turn by turn', tech: 'Round robin',
        setting: '# nothing to add: this is the default',
        good: {
          sim: { ...CROWD, rate: 2.4 },
          en: 'All three counters are equally fast, and every customer buys only one or two things. 1, 2, 3, then 1 again. It is simple and fair.',
          ta: 'Moonu counter-um ore speed. Ella customer-um onnu rendu porul thaan vaanguranga. 1, 2, 3, apram marubadiyum 1. Simple, ellarukum samam.',
        },
        bad: {
          sim: { ...CROWD, rate: 2.3, slow: [1] },
          en: 'Counter 2 is slow today. The helper does not look, and still sends every third person there. That line keeps growing.',
          ta: 'Counter 2 innaiku slow. Helper adha paakama, moonu per la oruthara anga anuppitte iruku. Andha line perusa aagitte pogudhu.',
        },
        gain: { en: 'Very simple. The helper has nothing to count or remember.', ta: 'Romba simple. Helper edhaiyum enna vendam, nyabagam vechika vendam.' },
        cost: { en: 'It cannot see a slow or busy counter.', ta: 'Oru counter slow-a, busy-a nu adhuku theriyadhu.' },
        when: { en: 'All servers are the same size, and every request is small and similar.', ta: 'Ella server-um ore size, ella request-um chinnadha ore madhiri irundha.' },
        real: { en: 'Exam results day. Lakhs of students open the same small page, so every request needs the same work.', ta: 'Exam results varum naal. Latcha kanakula students adhe chinna page-a open pannuvanga. Ella request-kum ore alavu vela.' },
      },
      {
        id: 'shortest', name: 'Shortest line', tech: 'Least connections',
        setting: 'least_conn;',
        good: {
          sim: { ...CROWD, rate: 2.3, slow: [1], algo: 'shortest' },
          en: 'Counter 2 is slow again. This helper looks at the lines first and sends each person to the shortest one. Nobody is stuck.',
          ta: 'Marubadiyum Counter 2 slow. Aana indha helper mudhalla line-a paakum, apram chinna line-ku anuppum. Yaarum maattika maatanga.',
        },
        bad: {
          sim: { ...CROWD, rate: 2.4, broken: [1], algo: 'shortest' },
          en: 'The machine at Counter 2 is broken. It says “Sorry, no” at once and sends people away. So its line is always short, and the helper sends even more people there!',
          ta: 'Counter 2 la machine repair. Vandha udane “Sorry, mudiyadhu” nu anuppidum. So anga line eppovum chinnadha iruku. Helper adha nambi innum niraya pera anga anuppudhu!',
        },
        gain: { en: 'A slow or busy counter gets fewer people, without anyone telling the helper.', ta: 'Slow illana busy-ana counter-ku thaanave kammi per poranga. Yaarum sollave vendam.' },
        cost: { en: 'The helper must count all the time. A broken server that fails fast can look free, so good health checks are important.', ta: 'Helper eppovum ennitte irukanum. Udane fail aagura server free-a irukura madhiri theriyum. So nalla health check mukkiyam.' },
        when: { en: 'Some requests take a second and some take many minutes.', ta: 'Sila request oru second, sila request pala nimisham edukum na.' },
        real: { en: 'A chat app. One person stays connected for two hours, another for one minute. Counting open connections keeps the servers even.', ta: 'Chat app. Oruthar rendu mani neram connect-la irupanga, innoruthar oru nimisham. Evlo connection open-a iruku nu enni pirikuradhu nalladhu.' },
      },
      {
        id: 'weighted', name: 'Strong counter gets more', tech: 'Weighted round robin',
        setting: 'server 10.0.0.11:3000 weight=2;',
        good: {
          sim: { ...CROWD, rate: 3.4, strong: [0], algo: 'weighted' },
          en: 'Counter 1 has two people working, so it is twice as fast. The owner tells the helper: “Send two people to Counter 1 for every one you send to the others.”',
          ta: 'Counter 1 la rendu per vela seiyuranga, so double speed. Owner helper kitta solliduvanga: “Matha counter-ku oruthar anuppuna, Counter 1 ku rendu per anuppu.”',
        },
        bad: {
          sim: { ...CROWD, rate: 2.4, strong: [0], algo: 'weighted', events: [{ at: 2, slow: 0 }, { at: 15, normal: 0 }], loop: 22 },
          en: 'Today Counter 1 becomes slow. But the rule on the paper still says “send two”. The helper follows the old rule, and that line grows.',
          ta: 'Innaiku Counter 1 slow aagiduchu. Aana paper la innum “rendu per anuppu” nu thaan iruku. Helper pazhaya rule-a follow pannudhu, line perusa aagudhu.',
        },
        gain: { en: 'You can use big and small servers together, and each gets work that fits it.', ta: 'Periya server, chinna server rendaiyum onna use pannalam. Adhadhuku yetha vela pogum.' },
        cost: { en: 'A person must set the numbers, and must change them when things change.', ta: 'Number-a oru aal set pannanum. Nilamai maarina, adhaiyum maathanum.' },
        when: { en: 'Your servers have different power, or you want to send only a few people somewhere.', ta: 'Server ellam vera vera power, illana konjam pera mattum oru edathuku anuppanum na.' },
        real: { en: 'Trying a new version of an app. 95 of 100 people get the old one and 5 get the new one. If the new one has a problem, only a few people see it.', ta: 'App oda pudhu version try panna. 100 la 95 perukku pazhasu, 5 perukku pudhusu. Pudhusula problem irundhalum konjam per thaan paapanga.' },
      },
      {
        id: 'same', name: 'Same person, same counter', tech: 'IP hash, sticky session',
        setting: 'ip_hash;',
        good: {
          sim: { ...CROWD, rate: 1.8, algo: 'same' },
          en: 'Counter 1 is keeping a half-finished bill for the customer in pink. So that customer always goes back to Counter 1. Follow one colour and see.',
          ta: 'Pink dress customer oda paadhi bill Counter 1 la iruku. So avanga eppovum Counter 1 ku thaan poganum. Oru colour-a mattum follow panni paaru.',
        },
        bad: {
          sim: { ...CROWD, rate: 2.2, algo: 'same', regular: 0 },
          en: 'One big office sends many people today, all in the same colour. All of them go to one counter. The others are almost free, but the helper cannot use them.',
          ta: 'Oru periya office la irundhu niraya per varanga, ellarum ore colour. Ellarum ore counter-ku poranga. Matha counter kitta thatta free, aana helper anga anuppa mudiyadhu.',
        },
        gain: { en: 'The server already knows you, so you do not start again.', ta: 'Server-ku unna munnadiye theriyum. Mudhalla irundhu aarambika vendam.' },
        cost: { en: 'The work can become uneven. If that server stops, what it remembered is lost.', ta: 'Vela samama piriyadhu. Andha server ninna, adhu nyabagam vechadhu ellam poidum.' },
        when: { en: 'A server keeps something about the user in its own memory.', ta: 'Server user pathi edhavadhu than memory la vechirundha.' },
        real: { en: 'An older shopping site that keeps your cart inside one server. If you go to another server, your cart looks empty.', ta: 'Pazhaya shopping site. Un cart ore oru server la thaan irukum. Vera server-ku pona, cart kaali-a theriyum.' },
      },
    ],
  },
  {
    title: 'How much does the helper look at?',
    types: [
      {
        id: 'l4', name: 'Only points the way', tech: 'Layer 4 (network)',
        setting: 'stream { ... }',
        good: {
          sim: { ...CROWD, rate: 2.8 },
          en: 'This helper asks no questions. It does not look inside your bag. It only points to a counter, so nobody stops at the door.',
          ta: 'Indha helper kelvi-e kekkadhu. Un bag-a thorandhu paakadhu. Counter-a mattum kaattum, so vaasal la yaarum nikka vendam.',
        },
        bad: {
          sim: { ...CROWD, rate: 1.8, only: [0, 0, 1] },
          en: 'Now Counter 3 takes only returns. People with a red box want to return something. The helper never looks, so many people reach the wrong counter.',
          ta: 'Ippo Counter 3 la return mattum thaan. Red box vechirukuravanga return panna vandhavanga. Helper adha paakadhu, so niraya per thappana counter-ku poranga.',
        },
        gain: { en: 'Very fast. It works for anything, not only websites.', ta: 'Romba fast. Website mattum illa, edhuku venalum use aagum.' },
        cost: { en: 'It cannot choose by what you want. Every server must be able to do every job.', ta: 'Unaku enna venum nu paathu anuppa mudiyadhu. Ella server-um ella velaiyum seiyanum.' },
        when: { en: 'Speed matters most, and all servers do the same job.', ta: 'Speed thaan mukkiyam, ella server-um ore vela seiyudhu na.' },
        real: { en: 'Online games and live calls. Many tiny messages come every second, and each one must pass quickly. AWS Network Load Balancer is this type.', ta: 'Online game, live call. Oru second-ku niraya kutti message varum, ellam fast-a poganum. AWS Network Load Balancer indha type thaan.' },
      },
      {
        id: 'l7', name: 'Asks what you need', tech: 'Layer 7 (application)',
        setting: 'location /photos/ { ... }',
        good: {
          sim: { ...CROWD, rate: 1.8, only: [0, 0, 1], algo: 'kind' },
          en: 'This helper asks, “What do you need?” People with a red box go to the returns counter. Everyone else goes to billing. Nobody reaches the wrong place.',
          ta: 'Indha helper “unaku enna venum?” nu kekkum. Red box vechirukuravanga return counter-ku. Matha ellarum billing-ku. Yaarum thappana edathuku poga maatanga.',
        },
        bad: {
          sim: { ...CROWD, rate: 2.4, only: [0, 0, 1], algo: 'kind', read: 0.6 },
          en: 'A very big crowd comes. Asking each person takes time, so now the line is at the helper. We slowed this down so you can see it. In real life it takes far less than a second.',
          ta: 'Romba periya koottam. Ovvoruthar kittaiyum kekka neram aagudhu, so ippo helper kittaye line. Unaku puriya slow-a kaaturom. Real-la idhu oru second-a vida romba kammi neram thaan.',
        },
        gain: { en: 'It can send each request to the server made for that job.', ta: 'Ovvoru request-aiyum andha velaikaana server-ku correct-a anuppum.' },
        cost: { en: 'Reading every request needs more work and more computer power.', ta: 'Ella request-aiyum padikka adhiga vela, adhiga computer power venum.' },
        when: { en: 'Different servers do different jobs, as in most websites and apps.', ta: 'Vera vera server vera vera vela seiyudhu na. Mukkalvaasi website, app ellam ippadi thaan.' },
        real: { en: 'A shopping app. Photos come from one group of servers and payments go to another. AWS Application Load Balancer is this type.', ta: 'Shopping app. Photo ellam oru server group la irundhu varum, payment innoru group-ku pogum. AWS Application Load Balancer indha type thaan.' },
      },
    ],
  },
]

export const allTypes = typeGroups.flatMap((g) => g.types)
