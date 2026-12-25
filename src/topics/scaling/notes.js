// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
const note = (line, en, ta) => ({ line, en, ta })

export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Small part',
    about: {
      en: 'The page does not see how many servers there are, or how big they are. It asks one address, and it should be ready for a short break.',
      ta: 'Ethana server iruku, evlo perusu nu page-ku theriyadhu. Adhu ore oru address-a thaan kekkum. Aana konja neram badhil varalanaalum samalikka ready-a irukanum.',
    },
    samples: [
      {
        name: 'JavaScript', file: 'frontend.js', comment: '//',
        notes: [
          note('await fetch(', 'One address, and no server number. So you can add a server and never change the page.', 'Ore oru address, server number edhuvum illa. So page-a maathaamale innoru server serkalam.'),
          note('=== 409', '409 means that the coupon is already used. Every server says the same, because they share one store.', '409 na coupon munnadiye use aayiduchu nu artham. Ella server-um adhaiye thaan sollum, yen na store ellarukum pothu.'),
          note("'Please try again", 'A server can stop while it gets bigger. Then fetch fails, and .catch lets us tell the user in simple words.', 'Perusu aagumbodhu server konja neram nikalam. Apo fetch fail aagum, .catch irukuradhaala user kitta simple-a sollalam.'),
        ],
      },
      {
        name: 'Angular', file: 'frontend.angular.ts', comment: '//',
        notes: [
          note('this.http.post(', 'The same idea as in JavaScript: one address for all servers.', 'JavaScript la paatha adhe idea: ella server-kum ore address.'),
          note('next: () =>', 'This runs when the answer is good. It does not matter which server sent it.', 'Badhil nalladha vandha idhu odum. Endha server anuppuchu nu kavalai illa.'),
          note('problem.status === 409', 'Two kinds of trouble: the coupon is already used, or no server could help now.', 'Rendu maari prachana: coupon munnadiye use aayiduchu, illana ippo endha server-aalayum mudiyala.'),
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Important part',
    about: {
      en: 'The code decides if growing helps at all. It must use all cores of a bigger machine. And it must not keep things only for itself when there are more machines.',
      ta: 'Valaradhu udhavuma nu code thaan mudivu pannum. Periya machine oda ella core-aiyum adhu use pannanum. Neraya machine irundha, edhaiyum than kitta mattum vechuka koodadhu.',
    },
    samples: [
      {
        name: 'Node.js', file: 'backend.mjs', comment: '//',
        notes: [
          note('cluster.fork()', 'One Node.js program runs its JavaScript on one core. So we start one copy for each core, or a bigger machine will not help much.', 'Oru Node.js program adhoda JavaScript-a oru core la thaan odum. So ovvoru core-kum oru copy start pannurom, illana periya machine perusa udhavaadhu.'),
          note('await fetch(', 'This is the one book from step 8. The server asks the shared store and remembers nothing itself.', 'Step 8 la vandha ore book idhu thaan. Server shared store-a kekkum, than kitta edhaiyum vechukaadhu.'),
          note("'If-None-Match': '*'", 'Two servers may ask at the same moment. The store writes only the first one, and tells the second one 412.', 'Rendu server ore nerathula kekkalam. Store mudhal onna mattum ezhudhum, rendavadhuku 412 nu sollum.'),
        ],
      },
      {
        name: 'C#', file: 'backend.cs', comment: '//',
        notes: [
          note('uses all cores by itself', 'A C# web program works on many requests at once and uses all cores. On a bigger machine it simply does more.', 'C# web program ore nerathula neraya request seiyum, ella core-aiyum use pannum. Periya machine na thaanave innum neraya seiyum.'),
          note('new HttpRequestMessage(', 'The coupon is written in the shared store, and not in a list inside this program.', 'Coupon-a shared store la ezhudhurom, indha program kulla oru list la illa.'),
          note('"If-None-Match"', 'The store writes it only if it is not there yet. So nobody can use the coupon twice, also with fifty servers.', 'Innum illana mattum thaan store ezhudhum. So ambadhu server irundhaalum yaarum rendu thadava use panna mudiyadhu.'),
        ],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Mainly used here',
    about: {
      en: 'Here you decide how big and how many. With these tools it is often one word or one number in a file. In front of many servers there must also be a load balancer.',
      ta: 'Evlo perusu, ethana venum nu inga thaan mudivu pannuvanga. Indha tools la adhu file la oru vaarthai, illana oru number thaan. Neraya server irundha, munnadi oru load balancer-um venum.',
    },
    samples: [
      {
        name: 'Kubernetes', comment: '#',
        variants: [
          {
            id: 'up', name: 'A bigger tank', file: 'devops.kubernetes.up.yaml',
            notes: [
              note('replicas: 1', 'Only one copy of the app runs. If it breaks, nobody gets an answer until a new one has started.', 'App oda ore oru copy thaan odudhu. Adhu odanja, pudhusu start aagura varaikum yaarukum badhil illa.'),
              note('requests: { cpu: "4"', 'The copy asks for 4 cores and 8 GB of memory. For a bigger copy, write bigger numbers. One machine in the group must have that much free.', 'Indha copy 4 core, 8 GB memory kekkudhu. Perusu aakanum na, periya number ezhudhu. Group la oru machine la avlo free irukanum.'),
              note('limits: { cpu: "4"', 'It can never use more than this, also when the machine has more. So change both lines together.', 'Machine la innum irundhaalum, idha vida jaasthi use panna mudiyadhu. So rendu line-aiyum onna maathu.'),
            ],
          },
          {
            id: 'out', name: 'More tanks', file: 'devops.kubernetes.out.yaml',
            notes: [
              note('replicas: 4', 'Four equal copies run. Change this number to grow. If one stops, Kubernetes starts a new one.', 'Naalu ore maari copy odudhu. Valaranum na indha number-a maathu. Onnu ninna, Kubernetes pudhusu start pannum.'),
              note('value: "http://store"', 'All copies get the same address of the store. This is the one book for all.', 'Ella copy-kum store oda adhe address. Ellarukum ore book idhu thaan.'),
              note('kind: Service', 'The Service is one address for all copies. It shares the requests among them.', 'Service na ella copy-kum ore address. Request-a avangalukulla pirichu anuppum.'),
            ],
          },
          {
            id: 'both', name: 'Bigger and more', file: 'devops.kubernetes.both.yaml',
            notes: [
              note('replicas: 2', 'Two copies, so one may break.', 'Rendu copy, so onnu odanjaalum paravailla.'),
              note('requests: { cpu: "4"', 'And each copy is strong, with 4 cores. Both numbers can grow.', 'Ovvoru copy-um strong, 4 core oda. Rendu number-um valaralam.'),
              note('kind: Service', 'The Service shares the requests among the two copies.', 'Service request-a rendu copy-kum pirichu anuppum.'),
            ],
          },
          {
            id: 'job', name: 'A tank for each job', file: 'devops.kubernetes.job.yaml',
            notes: [
              note('replicas: 3', 'Three small copies answer the small and quick questions.', 'Moonu chinna copy, chinna vegamana kelvi-ku badhil sollum.'),
              note('name: reports', 'Two strong copies make only the slow reports. They have their own size and their own number.', 'Rendu strong-aana copy, slow-aana report mattum seiyum. Adhuku thani size, thani number.'),
              note('path: /api/reports', 'The address of the request decides which group gets it.', 'Request oda address paathu, endha group ku ponum nu mudivu aagum.'),
            ],
          },
          {
            id: 'street', name: 'A tank for each street', file: 'devops.kubernetes.street.yaml',
            notes: [
              note('kind: StatefulSet', 'Its copies are not equal. They have fixed names: users-0, users-1 and users-2.', 'Idhoda copy ellam onnu illa. Ovvonnukum maaradha per: users-0, users-1, users-2.'),
              note('replicas: 3', 'Three databases for three groups. Kubernetes does not split the data. Your app must pick the right one for each user.', 'Moonu group-ku moonu database. Kubernetes data-va pirikkadhu. Ovvoru user-kum sariyaana database-a un app thaan eduka vendum.'),
              note('volumeClaimTemplates:', 'Each database gets its own disk, so each one keeps only its own data.', 'Ovvoru database-kum thani disk, so ovvonnum than data-va mattum vechirukum.'),
            ],
          },
        ],
      },
      {
        name: 'Terraform', comment: '#',
        variants: [
          {
            id: 'up', name: 'A bigger tank', file: 'devops.terraform.up.tf',
            notes: [
              note('variable "image"', 'The machine starts from a saved image that already has our app.', 'Namma app munnadiye irukura oru image la irundhu machine start aagum.'),
              note('resource "aws_instance" "shop"', 'This is one server at Amazon, and there is only one.', 'Idhu Amazon la oru server, adhuvum ore onnu thaan.'),
              note('instance_type', 'The type is the size. Change this word, and Terraform stops the server, changes it and starts it again.', 'Type thaan size. Indha vaarthai-a maathina, Terraform server-a niruthi, maathi, marubadiyum start pannum.'),
            ],
          },
          {
            id: 'out', name: 'More tanks', file: 'devops.terraform.out.tf',
            notes: [
              note('default = 4', 'The number of servers. Write 6, and Terraform adds two and leaves the others alone.', 'Server oda number. 6 nu ezhudhina, Terraform rendu serkum, mathadha thodaadhu.'),
              note('count ', 'count makes that many equal servers from one block.', 'count, oru block la irundhu avlo ore maari server create pannum.'),
              note('instance_type', 'All of them have the same normal size. A load balancer must stand in front of them.', 'Ellam ore saadharana size. Idhuku munnadi oru load balancer nikkanum.'),
            ],
          },
          {
            id: 'both', name: 'Bigger and more', file: 'devops.terraform.both.tf',
            notes: [
              note('resource "aws_instance" "shop"', 'One block describes all servers.', 'Ella server-aiyum ore block solludhu.'),
              note('count ', 'Two servers, so one may break.', 'Rendu server, so onnu odanjaalum paravailla.'),
              note('instance_type', 'And each of them is a strong one, with 8 virtual cores.', 'Ovvonnum strong-aana server, 8 virtual core oda.'),
            ],
          },
          {
            id: 'job', name: 'A tank for each job', file: 'devops.terraform.job.tf',
            notes: [
              note('resource "aws_instance" "shop"', 'The first group is for the small and quick work.', 'Mudhal group, chinna vegamana velai-ku.'),
              note('resource "aws_instance" "reports"', 'The second group is only for the slow reports.', 'Rendavadhu group, slow-aana report-ku mattum.'),
              note('"m7i.2xlarge"', 'This group gets a bigger size, and the first group stays small and cheap.', 'Indha group-ku periya size, mudhal group chinnadha, kammi selavula irukum.'),
            ],
          },
          {
            id: 'street', name: 'A tank for each street', file: 'devops.terraform.street.tf',
            notes: [
              note('default = ["group-1"', 'The list of groups. Each user belongs to one of them.', 'Group oda list. Ovvoru user-um adhula onnula iruppanga.'),
              note('for_each', 'One server for each name in the list, not just a number of equal ones.', 'List la irukura ovvoru per-kum oru server. Summa ore maari server illa.'),
              note('tags ', 'The server gets the name of its group. The app must send each user to the right one.', 'Server-ku adhoda group per kidaikum. Ovvoru user-aiyum sariyaana server ku app thaan anuppanum.'),
            ],
          },
        ],
      },
    ],
  },
]
