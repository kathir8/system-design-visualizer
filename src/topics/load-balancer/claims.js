// What the words of each scene say, and the proof that the picture shows it.
// `says` is copied from the English text. `test` must be true from `from` seconds until the end.
// A claim that is not true all the time has a `share` and says why in `because`.
const line = (s, i) => s.servers[i].queue.length
const longest = (s) => Math.max(...s.servers.map((x) => x.queue.length))
const sent = (s) => s.servers.map((x) => x.sent)
const equal = (s) => Math.max(...sent(s)) - Math.min(...sent(s)) <= 1
const calm = (s) => s.lost === 0 && longest(s) <= 4
const grows = 'the line moves up by one when somebody is served'

export const claims = {
  steps: [
    [{ says: 'Each person pays and leaves quickly.', test: (s) => s.lost === 0 && line(s, 0) <= 1 }],
    [
      { says: 'The line grows.', from: 8, share: 0.98, because: grows, test: (s) => line(s, 0) >= 4 },
      { says: 'Some people give up and leave.', from: 15, test: (s) => s.lost > 0 },
    ],
    [
      { says: 'Everyone still stands at Counter 1, and some give up and leave.', from: 20, share: 0.98, because: grows, test: (s) => line(s, 0) >= 4 && s.lost > 0 },
      { says: 'The other two stay empty.', test: (s) => [1, 2].every((i) => !line(s, i) && !s.servers[i].busy) },
    ],
    [
      { says: 'the line moves fast', test: (s) => s.lost === 0 && s.waiting <= 4 },
      { says: 'Every counter gets equal work', test: equal },
    ],
    [{ says: 'Only that line grows', from: 20, share: 0.98, because: grows, test: (s) => line(s, 1) >= 4 && line(s, 0) <= 2 && line(s, 2) <= 2 }],
    [
      { says: 'Nobody waits too long.', test: (s) => s.lost === 0 && line(s, 1) <= 2 },
      { says: 'it gets fewer people', from: 10, test: (s) => s.servers[1].sent < s.servers[0].sent && s.servers[1].sent < s.servers[2].sent },
    ],
    [
      { says: 'Counter 2 closes without warning.', share: 0.65, because: 'it opens again later, as the text says', test: (s) => !s.servers[1].up },
      { says: 'the people sent there lose their turn', from: 5, test: (s) => s.lost > 0 },
      { says: 'stops sending people there', share: 0.9, because: 'somebody can already be on the way', test: (s) => s.servers[1].knownUp || !s.requests.some((r) => r.phase === 'in2' && r.server === 1) },
      { says: 'When it opens again, people go there again.', share: 0.12, because: 'it is open only for a part of each round', test: (s) => s.servers[1].up && s.time > 10 && s.requests.some((r) => r.server === 1) },
    ],
    [
      { says: 'people are turned back at the door', from: 20, test: (s) => s.lost > 0 },
      { says: 'When the first one is away, the second one soon starts work.', share: 0.45, because: 'the first one comes back later, as the text says', test: (s) => !s.lbUp && s.activeLb === 1 && s.requests.some((r) => r.lb === 1 && r.server >= 0) },
    ],
    [{ says: 'nobody is sent away', from: 10, test: (s) => s.lost === 0 && s.requests.length >= 10 && s.servers.every((x) => x.sent > 0) }],
  ],
  types: {
    turn: {
      good: [{ says: 'It is simple and fair.', test: (s) => calm(s) && equal(s) }],
      bad: [{ says: 'That line grows until some people give up and leave.', from: 20, share: 0.95, because: grows, test: (s) => line(s, 1) >= 4 && line(s, 0) <= 2 && line(s, 2) <= 2 }],
    },
    shortest: {
      good: [{ says: 'Nobody is stuck.', test: calm }],
      bad: [
        { says: 'sends people away', from: 5, share: 0.95, because: 'there is a short gap between two people', test: (s) => s.servers[1].broken && s.recentLost.length > 0 && line(s, 1) <= 1 },
        { says: 'sends even more people there', from: 15, test: (s) => s.servers[1].sent > s.servers[0].sent && s.servers[1].sent > s.servers[2].sent },
      ],
    },
    weighted: {
      good: [{ says: 'it is twice as fast', test: (s) => calm(s) && s.servers[0].speed === 2 * s.servers[1].speed && [1, 2].every((i) => Math.abs(s.servers[0].sent - 2 * s.servers[i].sent) <= 2) }],
      bad: [{ says: 'That line grows until some people leave.', from: 15, share: 0.95, because: grows, test: (s) => line(s, 0) >= 4 && line(s, 1) <= 2 && line(s, 2) <= 2 }],
    },
    same: {
      good: [{ says: 'everyone in pink always goes to Counter 1', test: (s) => calm(s) && s.requests.every((r) => r.look !== 0 || r.server <= 0) }],
      bad: [{ says: 'All of them go to one counter, and some leave', from: 20, share: 0.95, because: grows, test: (s) => line(s, 0) >= 3 && line(s, 1) <= 1 && line(s, 2) <= 1 && s.servers[0].queue.filter((r) => r.look === 0).length > line(s, 0) / 2 }],
    },
    l4: {
      good: [{ says: 'nobody stops at the door', test: (s) => calm(s) && s.reading.length === 0 }],
      bad: [{ says: 'many people reach the wrong counter', from: 5, share: 0.9, because: 'there is a short gap between two people', test: (s) => s.recentLost.length > 0 && s.requests.filter((r) => r.phase === 'lost').every((r) => s.servers[r.server].only !== r.kind) }],
    },
    l7: {
      good: [{ says: 'Nobody reaches the wrong place.', test: (s) => calm(s) && s.requests.every((r) => r.server < 0 || s.servers[r.server].only === r.kind) }],
      bad: [{ says: 'now the line is at the helper', from: 15, share: 0.95, because: grows, test: (s) => s.reading.length >= 3 }, { says: 'some people give up', from: 20, test: (s) => s.lost > 0 }],
    },
  },
  viewWords: {
    computer: /\b(servers?|requests?|load balancer|apps?|websites?|IP)\b/i,
    shop: /\b(counters?|helper|customers?|owner|bill|kadai)\b/i,
  },
}
