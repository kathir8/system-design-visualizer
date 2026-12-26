// Zero to advanced. A topic with `path` is ready to open.
export const levels = [
  {
    name: 'Start from zero',
    about: 'What happens when you open a website.',
    topics: [{ name: 'What is a website', path: 'website' }, { name: 'Client and server', path: 'client-server' }, { name: 'IP address and DNS', path: 'ip-dns' }, { name: 'Request and response (HTTP)', path: 'http' }, { name: 'What is an API', path: 'api' }, { name: 'What is a database', path: 'database' }, { name: 'Frontend and backend', path: 'frontend-backend' }],
  },
  {
    name: 'Handle more people',
    about: 'Keep the website fast when a crowd comes.',
    topics: [{ name: 'Latency and throughput', path: 'latency' }, { name: 'Bigger machine or more machines', path: 'scaling' }, { name: 'Load balancer', path: 'load-balancer' }, { name: 'Stateless servers and sessions', path: 'sessions' }, { name: 'Cache', path: 'cache' }, { name: 'CDN', path: 'cdn' }, { name: 'Proxy and reverse proxy', path: 'proxy' }, 'Auto scaling'],
  },
  {
    name: 'Store data well',
    about: 'Save data safely and find it quickly.',
    topics: [{ name: 'SQL and NoSQL', path: 'sql-nosql' }, { name: 'Index', path: 'index' }, { name: 'Transactions (ACID)', path: 'transactions' }, { name: 'Replication', path: 'replication' }, { name: 'Sharding', path: 'sharding' }, { name: 'Consistent hashing', path: 'consistent-hashing' }, 'File and object storage', 'Connection pool'],
  },
  {
    name: 'Make systems talk',
    about: 'How one service gives work to another.',
    topics: [{ name: 'REST, GraphQL and gRPC', path: 'api-styles' }, { name: 'Polling and WebSockets', path: 'polling-websockets' }, { name: 'Webhooks', path: 'webhooks' }, { name: 'Message queue', path: 'message-queue' }, { name: 'Publish and subscribe', path: 'pub-sub' }, 'Event streaming', 'API gateway', 'Idempotency', 'Monolith and microservices', 'Service discovery'],
  },
  {
    name: 'Stay open when things break',
    about: 'Failures will happen. Plan for them.',
    topics: ['Rate limiting', 'Timeouts and retries', 'Circuit breaker', 'Heartbeat', 'Failover', 'Logs, metrics and tracing', 'Safe releases', 'Backup and disaster recovery'],
  },
  {
    name: 'Keep it safe',
    about: 'Let the right people in and keep others out.',
    topics: ['Login and permission', 'Sessions, tokens and OAuth', 'HTTPS and encryption', 'Storing passwords', 'DDoS protection'],
  },
  {
    name: 'Advanced ideas',
    about: 'When many machines must agree.',
    topics: ['Capacity estimation', 'CAP theorem', 'Strong and eventual consistency', 'Quorum', 'Leader election', 'Consensus (Raft)', 'Distributed locks', 'Saga', 'Event sourcing and CQRS', 'Logical clocks', 'Bloom filter', 'Gossip protocol', 'Many regions'],
  },
  {
    name: 'Design real apps',
    about: 'Join all the ideas together.',
    topics: ['URL shortener', 'Chat app', 'Photo feed', 'Video streaming', 'Cab booking', 'Food delivery', 'Ticket booking', 'Payments', 'Cloud file storage', 'Search suggestions', 'Notifications'],
  },
]

export const allTopics = levels.flatMap((l) => l.topics)
export const topicName = (t) => (typeof t === 'string' ? t : t.name)
