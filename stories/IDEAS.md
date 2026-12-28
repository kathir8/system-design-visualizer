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
| How to start a design | ask what the customer needs before you build | functional and non-functional needs, trade-offs, high-level design |
| Video call | a family talks across two countries, and a late word is of no use | live sound and picture with little delay, losing a little instead of waiting, a server in the middle for many people |
| Maps and directions | the delivery boy asks for the best road, and one road is blocked | places and roads as a graph, shortest path, cutting the map into small pieces, traffic that changes |
| Online shopping sale | 1,000 people want the last 10 phones | cart, stock that must never go below zero, holding an item for some minutes, a waiting line |
| Web search | a helper visits every shop in the city and writes down what it sells | crawler, index, best answer first; it builds on Text search |
| Live leaderboard | the score board of the school games | top 10 while scores change, sorted set, many readers |
| Task scheduler | the helper who gives each medicine at its time | do a job at the right time, not twice, and also when a worker is away |
| Stock exchange | the vegetable auction in the morning | buyers and sellers matched in the correct order, one line for each item, nothing lost |

## The level "Build with AI"

Teach ideas that stay, not tool names, because the tools change fast. Check every fact in the official documentation on the day of writing.
How to train a model is not part of this course.

| Topic | Story idea | What it must teach |
|---|---|---|
| How an AI answers | a friend who guesses the next word | tokens, context window, why the same question can get another answer, why it can be wrong and sound sure |
| Search by meaning | ask for "something for a cold", get pepper rasam | embeddings, vector database, nearest neighbours, hybrid search |
| AI memory | a tailor who remembers your size | short-term and long-term memory, what to keep when the context window is full |
| AI that uses tools | a helper who can phone, check and book | tool calling, the loop of an agent, MCP, asking a person before something big |
| Many agents, one job | a wedding team with one manager | when one agent is enough, orchestration, handing over work, mistakes that travel |
| Fast and low-cost AI | easy questions to the junior, hard ones to the expert | model routing, fallback, prompt caching, semantic caching, streaming, cost for each token |
| Keep AI safe | a stranger tricks the helper with a note | prompt injection, guardrails, private data, only the rights that are needed |
| Is the AI answer good? | taste the food before you serve it | test questions, evaluation by people and by a model, monitoring real use |
| Build your own AI helper | a helper who opens the right page before answering | the last topic, it joins the others: RAG, cutting documents, keeping them fresh, re-ranking, showing the source, saying "I do not know" |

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
