// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Small part',
    about: {
      en: 'The browser does not start any server. But in the first moment of a big crowd it can get the answer 503, which means “too busy now”. A good app then waits a little and asks again.',
      ta: 'Browser endha server-aiyum start pannadhu. Aana periya kootam vandha mudhal nerathula adhuku 503 nu badhil varalam, “ippo romba busy” nu artham. Nalla app na, konja neram wait pannitu marubadiyum kekkum.',
    },
    samples: [
      {
        name: 'JavaScript', file: 'frontend.js', comment: '//',
        notes: [
          { line: 'for (let tries = 1', en: 'It asks at most four times. After that it stops, because an app that never stops asking makes the crowd even bigger.', ta: 'Maximum naalu thadava thaan kekkum. Apram niruthidum. Nikkama kettutte irundha kootam innum perusa aagum.' },
          { line: 'answer.status !== 503', en: 'It asks again only for 503. Another mistake, such as a wrong address, will not get better by waiting.', ta: '503 vandha mattum thaan marubadiyum kekkum. Thappaana address maari vera prachana na, wait pannaalum sari aagadhu.' },
          { line: 'await wait(2 **', en: 'Each wait is longer than the one before. The random part spreads the users, so they do not all come back in the same second.', ta: 'Ovvoru thadavaiyum innum konjam adhiga neram wait pannum. Random part irukuradhaala, ellarum ore second la thirumbi vara maatanga.' },
        ],
      },
      {
        name: 'Angular', file: 'frontend.angular.ts', comment: '//',
        notes: [
          { line: 'const waitLonger', en: 'RxJS calls this function after each error and tells it how many tries there were.', ta: 'Ovvoru error-ku apramum RxJS indha function-a koopidum, idhu ethanaavadhu thadava nu sollum.' },
          { line: ': throwError(', en: 'If it is not 503, the error goes on, and nobody tries again.', ta: '503 illa na, error appadiye pogum, marubadiyum try pannadhu.' },
          { line: '.pipe(retry(', en: 'At most three more tries after the first one. The waiting time comes from the function above.', ta: 'Mudhal thadava-ku apram innum moonu thadava thaan. Evlo neram wait pannanum nu mela irukura function sollum.' },
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Important part',
    about: {
      en: 'A server that comes and goes must do two things well: say when it is ready, and finish its work before it stops. Then nobody gets half an answer.',
      ta: 'Vandhu pora server rendu velaiya nalla seiyanum: ready aana odane sollanum, nikkuradhuku munnadi velaiya mudikanum. Appo yaarukum paadhi badhil varadhu.',
    },
    samples: [
      {
        name: 'Node.js', file: 'backend.mjs', comment: '//',
        notes: [
          { line: 'response.statusCode = ready ? 200 : 503', en: 'While the server is still starting, the answer is 503. The load balancer sends no work here until it says 200.', ta: 'Server innum start aagitu irundha badhil 503. 200 nu sollura varaikum load balancer inga velai anuppadhu.' },
          { line: "process.on('SIGTERM'", en: 'SIGTERM is the message “please stop now”. Kubernetes and other tools send it before they stop a server.', ta: '“Ippo nillu” nu solra message thaan SIGTERM. Server-a niruthuradhuku munnadi Kubernetes maari tools idha anuppum.' },
          { line: 'server.close(', en: 'This is the draining from step 5. The server takes no new connection, finishes the open requests, and only then it ends.', ta: 'Step 5 la paatha draining idhu thaan. Pudhu connection edhuvum edukaadhu, irukura request-a mudikum, apram thaan nikkum.' },
        ],
      },
      {
        name: 'C#', file: 'backend.cs', comment: '//',
        notes: [
          { line: 'options.ShutdownTimeout', en: 'ASP.NET Core does the draining by itself when it gets SIGTERM. Here you only say how long it may take.', ta: 'SIGTERM vandha, ASP.NET Core thaanave draining pannum. Adhuku evlo neram kudukalam nu mattum inga sollurom.' },
          { line: 'app.MapGet("/ready"', en: 'The answer is 503 until the app is loaded. Then it is 200, and the load balancer may send work.', ta: 'App load aagura varaikum badhil 503. Apram 200, ippo load balancer velai anuppalam.' },
          { line: 'await app.WaitForShutdownAsync()', en: 'The program stays here and serves requests, until somebody stops it.', ta: 'Yaaraavadhu niruthura varaikum program inga irundhu request-ku badhil sollum.' },
        ],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Mainly used here',
    about: {
      en: 'The rule itself lives here. You write what to look at, the lowest number and the highest number, and the tool does the rest. Names such as “shop” and the numbers are examples.',
      ta: 'Rule inga thaan iruku. Edha paakanum, kammiyaana number, maximum number, idha mattum nee ezhudhuva, meedhi ellam tool paathukum. “shop” maari per-um number-um example thaan.',
    },
    samples: [
      {
        name: 'Terraform', comment: '#',
        // One file for each type. The ids match types.js.
        variants: [
          {
            id: 'target', name: 'Keep the line the same', file: 'devops.terraform.target.tf',
            notes: [
              { line: 'policy_type', en: 'This is the type: hold one number, and find out how many servers that needs.', ta: 'Idhu thaan type: oru number-a appadiye vechukanum, adhuku ethana server venum nu adhuve kandupidikum.' },
              { line: 'target_value = 60', en: 'The number to hold. When the servers are busier than 60 percent, more start. When they are less busy, some stop later.', ta: 'Vechuka vendiya number. Server ellam 60 percent-ku mela busy aana, innum start aagum. Kammi aana, konjam neram kazhichu sila server nikkum.' },
              { line: 'ASGAverageCPUUtilization', en: 'What to look at: how busy the servers are on average. In the story Rani looked at the line. Many teams begin with this number.', ta: 'Edha paakanum: server ellam average-a evlo busy. Kadhai la Rani line-a paathaanga. Neraya team indha number la thaan aarambipaanga.' },
            ],
          },
          {
            id: 'steps', name: 'A longer line, more at once', file: 'devops.terraform.steps.tf',
            notes: [
              { line: 'metric_interval_upper_bound = 6', en: 'The bounds are counted from the threshold 3. So this step is for 4 to 8 waiting orders.', ta: 'Indha number ellam threshold 3 la irundhu kanakku. So indha step, 4 la irundhu 8 order wait pannum bodhu.' },
              { line: 'scaling_adjustment          = 3', en: 'For 9 or more waiting orders, three servers start at once.', ta: '9 illana adhuku mela order wait pannaa, moonu server onna start aagum.' },
              { line: 'threshold           = 3', en: 'The alarm begins when more than 3 orders wait, and it calls the list above.', ta: '3 order-ku mela wait pannaa alarm aarambikum, adhu mela irukura list-a koopidum.' },
            ],
          },
          {
            id: 'clock', name: 'By the clock', file: 'devops.terraform.clock.tf',
            notes: [
              { line: 'recurrence             = "50 19 * * *"', en: 'Minute 50, hour 19, every day: that is 7:50 in the evening, ten minutes before the crowd.', ta: 'Minute 50, hour 19, dhinamum: adhaavadhu rathiri 7:50, kootam varradhuku pathu nimisham munnadi.' },
              { line: 'desired_capacity       = 4', en: 'Now four servers shall run, also when nobody is there yet.', ta: 'Ippo naalu server odanum, innum yaarum varalanaalum.' },
              { line: 'recurrence             = "0 21 * * *"', en: 'At 9 in the evening the group goes back to one server.', ta: 'Rathiri 9 maniku marubadiyum ore oru server.' },
            ],
          },
          {
            id: 'predict', name: 'Look at the last weeks', file: 'devops.terraform.predict.tf',
            notes: [
              { line: 'mode                   = "ForecastAndScale"', en: 'Guess and act. With “ForecastOnly” it only shows its guess. That is a good way to try it first.', ta: 'Guess pannitu, velaiyaiyum seiyum. “ForecastOnly” na guess mattum kaatum. Mudhalla adhula try pannuradhu nalladhu.' },
              { line: 'scheduling_buffer_time = 300', en: 'Start 300 seconds before the crowd, so that the servers are ready in time.', ta: 'Kootam varradhuku 300 second munnadiye start pannu, appo thaan server neram-ku ready aagum.' },
              { line: 'ASGCPUUtilization', en: 'It learns from this number of the last days. This policy only adds servers, so use it together with “Keep the line the same”.', ta: 'Pona naal-oda indha number la irundhu adhu kathukum. Indha policy server-a serkum mattum thaan, kuraikaadhu. So “Keep the line the same” kooda serthu use pannu.' },
            ],
          },
          {
            id: 'zero', name: 'Open only when somebody comes', file: 'devops.terraform.zero.tf',
            notes: [
              { line: 'google_cloud_run_v2_service', en: 'AWS groups are for servers that stay. For this type we use Google Cloud Run, which starts a copy when a request comes.', ta: 'AWS group nikkama odura server-ku. Indha type-ku Google Cloud Run use pannurom, request vandha thaan adhu oru copy-a start pannum.' },
              { line: 'min_instance_count = 0', en: 'Zero copies when nobody comes. With 1 there is no cold start, but you pay for it all day.', ta: 'Yaarum varala na zero copy. 1 nu vechaa cold start irukadhu, aana naal muzhukka kaasu kattanum.' },
              { line: 'max_instance_count = 1', en: 'Never more than one copy here, as in the picture.', ta: 'Picture la maariye, inga oru copy-ku mela varadhu.' },
            ],
          },
          {
            id: 'out', name: 'More tables', file: 'devops.terraform.out.tf',
            notes: [
              { line: 'image_id', en: 'Every new server is made from the same image, a ready copy of the whole machine with your app inside. This id is only an example.', ta: 'Ella pudhu server-um ore image la irundhu varum. Un app-oda serndha muzhu machine-oda copy thaan image. Indha id example thaan.' },
              { line: 'min_size            = 1', en: 'The two numbers from step 7. Never fewer than 1 server, and never more than 5.', ta: 'Step 7 la paatha rendu number. 1 server-ku kammiya pogadhu, 5-ku mela pogadhu.' },
              { line: 'launch_template {', en: 'The group makes servers from the template above. When to grow is written in the rules of the other types.', ta: 'Mela irukura template-a vechu group server-a create pannum. Eppo valaranum nu matha type-oda rule sollum.' },
            ],
          },
          {
            id: 'up', name: 'A bigger table', file: 'devops.terraform.up.tf',
            notes: [
              { line: 'manage_master_user_password', en: 'AWS makes the password and keeps it safe. So no password stands in this file.', ta: 'Password-a AWS-e create panni pathirama vechukum. So indha file la password edhuvum illa.' },
              { line: 'min_capacity = 0.5', en: 'The same server becomes smaller and bigger between these two numbers. A bigger number means more memory and more computing power.', ta: 'Adhe server indha rendu number-ku naduvula chinnadhu, perusu aagum. Number perusa aana, memory-um computing power-um adhigam.' },
              { line: 'instance_class     = "db.serverless"', en: 'This makes the size flexible. This database does it while it runs, without the stop that you saw in the picture.', ta: 'Idhu thaan size-a maatha vidudhu. Indha database odum bodhe maathum, picture la paatha maari nikkadhu.' },
            ],
          },
          {
            id: 'room', name: 'One more room', file: 'devops.terraform.room.tf',
            notes: [
              { line: 'min_node_count = 1', en: 'A node is one machine. At least one is always there.', ta: 'Oru machine thaan node. Kammiyadhu onnu eppavum irukum.' },
              { line: 'max_node_count = 3', en: 'When a copy of the app finds no space, one more machine starts, up to three.', ta: 'App-oda oru copy-ku edam illa na, innoru machine start aagum, maximum moonu varaikum.' },
              { line: 'machine_type = "e2-medium"', en: 'How big each machine is. A bigger one has space for more copies.', ta: 'Ovvoru machine-um evlo perusu. Perusa irundha innum neraya copy-ku edam irukum.' },
            ],
          },
        ],
      },
      {
        name: 'Kubernetes', file: 'devops.kubernetes.yaml', comment: '#',
        notes: [
          { line: 'path: /ready', en: 'Kubernetes asks this address of the backend. A new copy gets work only after it says yes.', ta: 'Backend la irukura indha address-a Kubernetes kekkum. “Ready” nu sonna apram thaan pudhu copy-ku velai varum.' },
          { line: 'averageUtilization: 60', en: 'The rule: the copies shall be about 60 percent busy, counted from the 500m of CPU that each one asked for. 500m is half a core.', ta: 'Rule idhu: ovvoru copy-um ketta 500m CPU la, kitta thatta 60 percent busy-a irukanum. 500m na paadhi core.' },
          { line: 'stabilizationWindowSeconds: 300', en: 'The sand timer of step 6. It looks back at the last 300 seconds and takes the highest number, so copies do not stop in a short break.', ta: 'Step 6 la paatha sand timer. Pona 300 second-a paathu, adhula periya number-a eduthukum. So chinna gap la copy nikkadhu.' },
        ],
      },
    ],
  },
]
