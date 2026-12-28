// Zero to advanced. A topic with `path` is ready to open.
export const levels = [
  {
    name: 'Start from zero',
    about: 'What happens when you open a website.',
    topics: [{ name: 'What is a website', path: 'website' }, { name: 'Client and server', path: 'client-server' }, { name: 'IP address and DNS', path: 'ip-dns' }, 'TCP and UDP', { name: 'Request and response (HTTP)', path: 'http' }, { name: 'What is an API', path: 'api' }, { name: 'What is a database', path: 'database' }, { name: 'Frontend and backend', path: 'frontend-backend' }],
  },
  {
    name: 'Handle more people',
    about: 'Keep the website fast when a crowd comes.',
    topics: [{ name: 'Latency and throughput', path: 'latency' }, { name: 'Bigger machine or more machines', path: 'scaling' }, { name: 'Load balancer', path: 'load-balancer' }, { name: 'Stateless servers and sessions', path: 'sessions' }, { name: 'Cache', path: 'cache' }, 'When the cache fails', { name: 'CDN', path: 'cdn' }, { name: 'Proxy and reverse proxy', path: 'proxy' }, { name: 'Auto scaling', path: 'auto-scaling' }],
  },
  {
    name: 'Store data well',
    about: 'Save data safely and find it quickly.',
    topics: [{ name: 'SQL and NoSQL', path: 'sql-nosql' }, { name: 'Index', path: 'index' }, 'Text search', { name: 'Transactions (ACID)', path: 'transactions' }, { name: 'Replication', path: 'replication' }, { name: 'Sharding', path: 'sharding' }, 'Unique IDs', { name: 'Consistent hashing', path: 'consistent-hashing' }, { name: 'File and object storage', path: 'object-storage' }, { name: 'Connection pool', path: 'connection-pool' }, 'Daily work and big reports'],
  },
  {
    name: 'Make systems talk',
    about: 'How one service gives work to another.',
    topics: [{ name: 'REST, GraphQL and gRPC', path: 'api-styles' }, 'Pages of a long list', { name: 'Polling and WebSockets', path: 'polling-websockets' }, { name: 'Webhooks', path: 'webhooks' }, { name: 'Message queue', path: 'message-queue' }, { name: 'Publish and subscribe', path: 'pub-sub' }, 'Event streaming', 'Outbox and CDC', 'API gateway', 'Idempotency', 'Monolith and microservices', 'Service discovery'],
  },
  {
    name: 'Stay open when things break',
    about: 'Failures will happen. Plan for them.',
    topics: ['Rate limiting', 'Load shedding and backpressure', 'Timeouts and retries', 'Circuit breaker', 'Heartbeat', 'Containers and Kubernetes', 'Failover', 'Logs, metrics and tracing', 'Safe releases', 'Backup and disaster recovery'],
  },
  {
    name: 'Keep it safe',
    about: 'Let the right people in and keep others out.',
    topics: ['Login and permission', 'Sessions, tokens and OAuth', 'HTTPS and encryption', 'Storing passwords', 'Common web attacks', 'DDoS protection'],
  },
  {
    name: 'Advanced ideas',
    about: 'When many machines must agree.',
    topics: ['Capacity estimation', 'CAP theorem', 'Strong and eventual consistency', 'Quorum', 'Leader election', 'Consensus (Raft)', 'Distributed locks', 'Saga', 'Event sourcing and CQRS', 'Logical clocks', 'Bloom filter', 'Gossip protocol', 'Many regions'],
  },
  {
    name: 'Design real apps',
    about: 'Join all the ideas together.',
    topics: ['How to start a design', 'URL shortener', 'Chat app', 'Photo feed', 'Video streaming', 'Video call', 'Cab booking', 'Maps and directions', 'Food delivery', 'Ticket booking', 'Online shopping sale', 'Payments', 'Cloud file storage', 'Search suggestions', 'Web search', 'Notifications', 'Live leaderboard', 'Task scheduler', 'Stock exchange'],
  },
  {
    name: 'Build with AI',
    about: 'Make an app that can answer, remember and help.',
    topics: ['How an AI answers', 'Search by meaning', 'AI memory', 'AI that uses tools', 'Many agents, one job', 'Fast and low-cost AI', 'Keep AI safe', 'Is the AI answer good?', 'Build your own AI helper'],
  },
]

export const allTopics = levels.flatMap((l) => l.topics)
export const topicName = (t) => (typeof t === 'string' ? t : t.name)
