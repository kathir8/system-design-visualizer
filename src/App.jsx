import { useEffect, useState } from 'react'
import { useLang } from './i18n.jsx'
import { Roadmap } from './Roadmap.jsx'
import { allTopics } from './roadmap.js'
import { Website } from './topics/website/Website.jsx'
import { ClientServer } from './topics/client-server/ClientServer.jsx'
import { IpDns } from './topics/ip-dns/IpDns.jsx'
import { Http } from './topics/http/Http.jsx'
import { Api } from './topics/api/Api.jsx'
import { Database } from './topics/database/Database.jsx'
import { FrontendBackend } from './topics/frontend-backend/FrontendBackend.jsx'
import { ApiStyles } from './topics/api-styles/ApiStyles.jsx'
import { PollingWebSockets } from './topics/polling-websockets/PollingWebSockets.jsx'
import { Webhooks } from './topics/webhooks/Webhooks.jsx'
import { MessageQueue } from './topics/message-queue/MessageQueue.jsx'
import { PubSub } from './topics/pub-sub/PubSub.jsx'
import { Latency } from './topics/latency/Latency.jsx'
import { Scaling } from './topics/scaling/Scaling.jsx'
import { Sessions } from './topics/sessions/Sessions.jsx'
import { Cache } from './topics/cache/Cache.jsx'
import { Cdn } from './topics/cdn/Cdn.jsx'
import { Proxy } from './topics/proxy/Proxy.jsx'
import { AutoScaling } from './topics/auto-scaling/AutoScaling.jsx'
import { SqlNosql } from './topics/sql-nosql/SqlNosql.jsx'
import { Index } from './topics/index/Index.jsx'
import { Transactions } from './topics/transactions/Transactions.jsx'
import { Replication } from './topics/replication/Replication.jsx'
import { Sharding } from './topics/sharding/Sharding.jsx'
import { ObjectStorage } from './topics/object-storage/ObjectStorage.jsx'
import { ConnectionPool } from './topics/connection-pool/ConnectionPool.jsx'
import { ConsistentHashing } from './topics/consistent-hashing/ConsistentHashing.jsx'
import { LoadBalancer } from './topics/load-balancer/LoadBalancer.jsx'

// One line for each finished topic. The key is its `path` in roadmap.js.
const pages = {
  'website': Website,
  'client-server': ClientServer,
  'ip-dns': IpDns,
  'http': Http,
  'api': Api,
  'database': Database,
  'frontend-backend': FrontendBackend,
  'api-styles': ApiStyles,
  'polling-websockets': PollingWebSockets,
  'webhooks': Webhooks,
  'message-queue': MessageQueue,
  'pub-sub': PubSub,
  'latency': Latency,
  'scaling': Scaling,
  'sessions': Sessions,
  'cache': Cache,
  'cdn': Cdn,
  'proxy': Proxy,
  'auto-scaling': AutoScaling,
  'sql-nosql': SqlNosql,
  'index': Index,
  'transactions': Transactions,
  'replication': Replication,
  'sharding': Sharding,
  'object-storage': ObjectStorage,
  'connection-pool': ConnectionPool,
  'consistent-hashing': ConsistentHashing,
  'load-balancer': LoadBalancer,
}

const useRoute = () => {
  const read = () => location.hash.replace(/^#\/?/, '')
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const on = () => { setRoute(read()); window.scrollTo(0, 0) }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  return route
}

export function App() {
  const route = useRoute()
  const { lang, setLang } = useLang()
  const topic = allTopics.find((t) => t.path && t.path === route)
  const Page = topic ? pages[topic.path] : Roadmap
  useEffect(() => {
    document.title = topic ? `${topic.name}: System design in pictures` : 'System design in pictures'
  }, [topic])
  return (
    <>
      <header className="bar">
        <a className="brand" href="#/">System design <span>in pictures</span></a>
        {topic && <div className="seg" role="group" aria-label="Explanation language">
          <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>English</button>
          <button aria-pressed={lang === 'ta'} onClick={() => setLang('ta')}>Tanglish</button>
        </div>}
      </header>
      <Page />
    </>
  )
}
