// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Important part',
    about: {
      en: 'Only here can you measure what a person really waits: the network, the line and the work together. If you send many together, the browser may hold some back, often after six to one server. So the clock also counts that wait.',
      ta: 'Oruthar nejama evlo neram wait pannuranga nu inga mattum thaan alaka mudiyum: network, line, velai ellam serthu. Neraya request onna anuppina, browser silatha pudichu vekkum, usual-a oru server-ku aaru thaan pogum. Andha wait-um clock la serum.',
    },
    samples: [
      {
        name: 'JavaScript', file: 'frontend.js', comment: '//',
        notes: [
          { line: 'return performance.now() - start', en: 'This is the latency of one request, from asking until the answer is here.', ta: 'Idhu thaan oru request oda latency. Kekkuradhula irundhu badhil varadhu varaikum.' },
          { line: 'const p95 =', en: 'Sort the times, and take the one at place 95 of 100. This is p95 from step 6.', ta: 'Neratha ellam varisaiya vechu, 100 la 95-aavadhu edathula irukuradha edu. Step 6 la vandha p95 idhu thaan.' },
          { line: 'count / seconds', en: 'This is the throughput: how many are ready, divided by the seconds.', ta: 'Idhu throughput: ethana mudinjudho, adha second-aala vaguthuko.' },
        ],
      },
      {
        name: 'Angular', file: 'frontend.angular.ts', comment: '//',
        notes: [
          { line: 'HttpInterceptorFn = ', en: 'An interceptor sees every request of the app. So you write the stopwatch only once.', ta: 'App oda ella request-um interceptor vazhiya thaan pogum. So stopwatch-a oru thadava ezhudhina podhum.' },
          { line: 'tap({ complete: stop, error: stop })', en: 'The clock stops when the answer is here, also if something went wrong.', ta: 'Badhil vandha udane clock ninnudum, edhavadhu thappa ponaalum ninnudum.' },
          { line: 'count / seconds', en: 'forkJoin waits for all of them, and then this is the throughput. If one fails, it stops and shows the problem.', ta: 'Ellam mudiyura varaikum forkJoin wait pannum, apram idhu thaan throughput. Onnu fail aana, ninnu prachanaiya kaatum.' },
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Mainly used here',
    about: {
      en: 'Most of the waiting and the work happens here. Both samples have four workers, and each request needs 100 ms. So 40 requests in one second is the most they can do. If more come, a line grows. The page /metrics shows the numbers.',
      ta: 'Wait pannuradhum velaiyum mukkavaasi inga thaan nadakudhu. Rendu sample la-yum naalu worker, ovvoru request-kum 100 ms. So oru second-ku 40 request thaan max. Adhuku mela vandha line valarum. /metrics page la number ellam theriyum.',
    },
    samples: [
      {
        name: 'Node.js', file: 'backend.mjs', comment: '//',
        notes: [
          { line: 'line.push(myTurn)', en: 'All workers are busy, so this request waits in line. This is the waiting time.', ta: 'Ella worker-um busy, so indha request line la nikkudhu. Idhu thaan wait pannura neram.' },
          { line: 'const limits = ', en: 'It is enough to count. The server does not have to keep the time of every request.', ta: 'Ennina podhum. Ovvoru request oda neratha-yum server vechuka vendam.' },
          { line: 'await iron();', en: 'The clock runs over the line and the work. The server cannot see the time on the network.', ta: 'Line, velai rendukum serthu clock odudhu. Network la aagura neram server-ku theriyadhu.' },
        ],
      },
      {
        name: 'C#', file: 'backend.cs', comment: '//',
        notes: [
          { line: 'new SemaphoreSlim(4)', en: 'A semaphore lets four go on, and the others wait. This is the number of workers.', ta: 'Semaphore naalu pera mattum ulla vidum, mathavanga wait pannanum. Idhu thaan worker count.' },
          { line: 'await workers.WaitAsync()', en: 'Here a request waits until a worker is free.', ta: 'Oru worker free aagura varaikum request inga wait pannum.' },
          { line: 'Numbers.Measure(', en: 'The time of the line and the work together. The time on the network is not in it.', ta: 'Line-um velaiyum serthu aana neram. Network la aana neram idhula illa.' },
        ],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Important part',
    about: {
      en: 'Here you watch both numbers day and night, and you test them before a big day. Prometheus reads the page /metrics and warns you. k6 sends many requests, like a Monday morning that you can start yourself.',
      ta: 'Rendu number-aiyum raathiri pagal-a inga thaan paathukurom, periya naal-ku munnadiye test-um pannurom. Prometheus /metrics page-a padichu, prachanai na sollum. k6 neraya request anuppum, neeye start pannura Monday kaalai maari.',
    },
    samples: [
      {
        name: 'Prometheus', file: 'devops.prometheus.yml', comment: '#',
        notes: [
          { line: 'rate(iron_seconds_count[1m])', en: 'Throughput: how fast the count of finished requests goes up, for each second.', ta: 'Throughput: mudinja request oda count ovvoru second-um evlo yerudhu nu solludhu.' },
          { line: 'histogram_quantile(0.95', en: 'It works out p95 from the counts of the server. It is close, but not exact.', ta: 'Server oda count-a vechu p95 kanakku pannum. Kitta thatta correct-a irukum, aana exact illa.' },
          { line: 'for: 2m', en: 'It must be slow for two minutes. So one short slow moment wakes nobody up at night.', ta: 'Rendu nimisham slow-a irundha thaan sollum. So konja neram slow aana raathiri yaaraiyum ezhuppadhu.' },
        ],
      },
      {
        name: 'k6', file: 'devops.k6.js', comment: '//',
        notes: [
          { line: "executor: 'constant-arrival-rate'", en: 'Shirts keep coming, also when the pile is high. Real people do that too.', ta: 'Kuviyal perusa irundhalum sattai vandhutte irukum. Nejathulaiyum per apdi thaan varuvanga.' },
          { line: 'http_req_duration:', en: 'The limit for the latency. If it is slower, the test fails.', ta: 'Latency-ku oru limit. Adha vida slow aana test fail.' },
          { line: 'http_reqs:', en: 'The limit for the throughput. If fewer are done, the test fails.', ta: 'Throughput-ku oru limit. Adha vida kammiya mudinja test fail.' },
        ],
      },
    ],
  },
]
