# Ideas for topics that are not written yet

The owner chose these on 28 December 2026. This is the list for the Writer, not a story. Teach each idea through the story, as a step or a type,
and never as a list of words. If an idea does not fit the story or makes it too long, leave it out and say so.

## New topics

The story ideas are only a start. A better story is welcome.

| Topic | Story idea | What it must teach |
|---|---|---|
| TCP and UDP | registered post, or shouting across the road | sure and in order, or fast with some loss; ports |
| When the cache fails | everyone runs to the office together | stampede, avalanche, penetration, hot key |
| Text search | find a book when you remember only one word | inverted index, cutting text into words, spelling mistakes, best answer first |
| Unique IDs | many counters, but no token number twice | one counter, UUID, Snowflake |
| Daily work and big reports | the yearly count stops the billing counter | OLTP and OLAP, data warehouse, data lake |
| Pages of a long list | a new item comes, and you see one twice | offset and cursor pagination |
| Outbox and CDC | the sale is written, but the message is lost | two writes that must agree, outbox, inbox, change data capture |
| Load shedding and backpressure | a biryani shop on Sunday with more orders than it can cook | load shedding, backpressure, graceful degradation, priority; how it differs from rate limiting and auto scaling |
| Containers and Kubernetes | the same lunch box works in every kitchen | image and container, virtual machine, pods and nodes, self-healing |
| Common web attacks | a trick written on an order slip | SQL injection, XSS, CSRF, and what CORS does and does not do |
| Search by meaning | ask for "something for a cold", get pepper rasam | embeddings, vector search, hybrid search |
| How to start a design | ask what the customer needs before you build | functional and non-functional needs, trade-offs, high-level design |
| Video call | a family talks across two countries, and a late word is of no use | live sound and picture with little delay, losing a little instead of waiting, a server in the middle for many people |
| Maps and directions | the delivery boy asks for the best road, and one road is blocked | places and roads as a graph, shortest path, cutting the map into small pieces, traffic that changes |
| Online shopping sale | 1,000 people want the last 10 phones | cart, stock that must never go below zero, holding an item for some minutes, a waiting line |
| Web search | a helper visits every shop in the city and writes down what it sells | crawler, index, best answer first; it builds on Text search |
| Live leaderboard | the score board of the school games | top 10 while scores change, sorted set, many readers |
| Task scheduler | the helper who gives each medicine at its time | do a job at the right time, not twice, and also when a worker is away |
| Stock exchange | the vegetable auction in the morning | buyers and sellers matched in the correct order, one line for each item, nothing lost |
| AI assistant | a helper who reads the book before answering | RAG: cutting documents, finding, answering, and wrong answers |

## Ideas that go inside other topics

| Topic | Ideas |
|---|---|
| Timeouts and retries | backoff, jitter, retry storms |
| Circuit breaker | bulkhead, fallback |
| Failover | active-passive, active-active, split-brain, uptime in "nines" |
| Logs, metrics and tracing | SLI, SLO, SLA, error budget, alerts, correlation IDs |
| Safe releases | blue-green, canary, rolling, feature flags |
| Backup and disaster recovery | RTO, RPO |
| Saga | two-phase commit, orchestration, choreography |
| CAP theorem | PACELC |
| Strong and eventual consistency | read-your-writes, causal |
| Monolith and microservices | modular monolith, database per service, strangler fig |
| API gateway | backend for frontend (BFF) |
| Service discovery | sidecar, service mesh |
| Login and permission | MFA, RBAC, ABAC |
| Sessions, tokens and OAuth | SSO, OpenID Connect, refresh tokens |

## Not in this course

Low-level design (SOLID, UML, design patterns), most of frontend engineering, and most of AI engineering. They could be other courses.
