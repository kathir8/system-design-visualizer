// For each step and each type: a sentence from the text, and the proof that the picture shows it.
// `s` is the running simulation. `log` holds what happened in this round, with the time it happened.
const at = (s, what) => s.has(what)
const free = (s) => s.ropes.filter((r) => r?.state === 'free' && !r.next)
const line = (s, shop) => s.lines[shop].length
const happy = (s) => s.lost === 0 && s.people.every((p) => !s.sad(p))
// Everybody gets a big bangle exactly when the note is there, so the size is right.
const sized = (s, p) => p.got.every((g) => g === (p.wish ? 'big' : 'small'))
const noHand = (s) => s.hands.some((h) => !h.rope)
// The line in the seconds before `t` was shorter than the one now, watched over a longer time.
const between = (s, a, b) => s.log.filter((l) => l.at > a && l.at <= b)

export const claims = {
  steps: [
    [
      { says: 'For each customer a helper rings a bell.', test: (s) => at(s, 'tie').length >= at(s, 'slip').length && at(s, 'slip').every((x, i) => x.at - at(s, 'tie')[i].at >= 3.9) },
      { says: 'Only now a slip goes up in the basket', test: (s) => s.ropes.every((r) => !s.busy(r) || r.t >= 4) },
      { says: 'Then Raju pulls the rope up again.', test: (s) => s.up.length <= 1 && s.ropes.every((r) => !r || r.user || r.state === 'closing') && at(s, 'closed').length >= at(s, 'done').length - 1 },
      { says: 'The rope takes much longer than the bangles!', test: (s) => s.ropeTime >= s.workTime && (s.done === 0 || s.ropeTime > 1.7 * s.workTime) },
    ],
    [
      { says: 'Each one still gets a new rope.', test: (s) => new Set(at(s, 'slip').map((x) => x.id)).size === at(s, 'slip').length && s.tied >= at(s, 'slip').length },
      { says: 'But Raju has only six hooks for ropes.', test: (s) => s.ropes.length === 6 && s.ropes.filter(Boolean).length <= 6 },
      { says: 'some customers are sent away with nothing', test: (s) => at(s, 'full').length === s.lost && at(s, 'full').every((f) => f.taken === 6) && (s.clock < 9 || s.lost > 0) },
      { says: 'some customers are sent away with nothing', from: 15, test: (s) => s.lost / (s.lost + s.done) > 0.15 && s.lost / (s.lost + s.done) < 0.4 },
    ],
    [
      { says: 'Raju lets down three ropes, and they stay all day', test: (s) => s.up.length === 3 && s.tied === 3 },
      { says: 'The next helper uses the same rope.', test: (s) => s.clock < 9 || [0, 2, 4].every((h) => new Set(at(s, 'take').filter((x) => x.hook === h).map((x) => x.id)).size > 1) },
      { says: 'nobody is sent away', test: (s) => happy(s) && s.waiting <= 3 },
      { says: 'now three hooks are enough', test: (s) => s.ropes.filter(Boolean).length === 3 && (s.clock < 5 || s.done > 0) },
    ],
    [
      { says: 'All three ropes are busy.', test: (s) => s.waiting < 2 || s.lent === 3 || s.clock % 18 < 5.8 },
      { says: 'But nobody is sent away.', test: (s) => happy(s) },
      { says: 'The others wait in a line, and Kavitha gives each rope that comes back to the next one.', test: (s) => (s.clock % 18 < 6.4 || s.clock % 18 > 6.8 || line(s, 0) >= 3) && s.up.length === 3 },
      { says: 'so the line is soon gone', test: (s) => s.clock % 18 < 12 || line(s, 0) <= 1 },
    ],
    [
      { says: 'Kavitha tries six, and now six baskets want Raju at the same time.', test: (s) => (s.clock < 5.6 || s.clock > 21 || s.up.length === 6) && (s.clock < 8 || s.clock > 21 || s.moving >= 5) },
      { says: 'But Raju has only two hands.', test: (s) => s.hands.length === 2 && s.working <= 2 },
      { says: 'Each basket takes longer than before', test: (s) => s.clock < 10 || s.clock > 21 ? s.clock > 5 || s.trip < 3 : s.trip > 4 },
      { says: 'the line grows', test: (s) => { if (s.clock > 7 && !s.lineAt7) s.lineAt7 = [s.round, line(s, 0)]; if (s.clock < 7) s.lineAt7 = null; return s.clock < 20 || s.clock > 21 || line(s, 0) >= s.lineAt7[1] + 3 } },
      { says: 'Kavitha goes back to three ropes, and the line gets shorter', test: (s) => { if (s.clock > 25 && !s.lineAt25) s.lineAt25 = line(s, 0); if (s.clock < 25) s.lineAt25 = 0; return s.clock < 28 || (s.up.length === 3 && (s.clock < 39 || line(s, 0) <= s.lineAt25 - 3)) } },
    ],
    [
      { says: 'forgets the rope', test: (s) => s.rule || at(s, 'leak').length === at(s, 'bad').length },
      { says: 'Soon no rope is left.', test: (s) => s.clock < 9 || s.clock > 20 || (s.lostRopes === 3 && s.moving === 0) },
      { says: 'after some time people give up and leave', test: (s) => at(s, 'lost').every((l) => l.at > 9 && l.at < 20.5) && (s.clock < 19 || s.lost >= 3) },
      { says: 'whatever happens, first give the rope back', test: (s) => at(s, 'aside').every((a) => at(s, 'back').some((b) => b.id === a.id && Math.abs(b.at - a.at) < 0.02)) && at(s, 'leak').length <= 3 && (s.clock < 23 || s.lostRopes === 0) && (s.clock < 40 || at(s, 'aside').length >= 2) },
    ],
    [
      { says: 'Raju takes ropes that nobody uses off the hooks, and tells nobody.', test: (s) => s.ropes.every((r) => !r?.loose || at(s, 'loosen').some((l) => l.hook === r.hook)) && (s.clock < 2.7 || at(s, 'loosen').length >= 3) },
      { says: 'the whole rope falls down', test: (s) => at(s, 'fall').every((f) => f.loose) && at(s, 'fall').length <= at(s, 'loosen').length },
      { says: 'Some customers leave with nothing.', test: (s) => at(s, 'lost').length === at(s, 'fall').filter((f) => !f.testing).length && (s.clock < 9 || s.lost === 3) },
      { says: 'So now each helper pulls once before using a rope.', test: (s) => at(s, 'slip').every((x) => x.at < 18.6 || !x.loose) },
      { says: 'If it is loose, Raju ties a new one, and the customer only waits a little longer.', test: (s) => at(s, 'fall').filter((f) => f.testing).every((f) => s.clock < f.at + 7.5 || at(s, 'done').some((d) => d.at > f.at && d.at < f.at + 7.5)) && at(s, 'lost').every((l) => l.at < 18) },
    ],
    [
      { says: 'The first two shops get them, and now all six hooks are taken.', test: (s) => s.clock > 17 || (s.up.length === 6 && [0, 1].every((k) => s.up.filter((r) => r.shop === k).length === 3)) },
      { says: 'The third shop gets no rope, and its customers leave with nothing.', test: (s) => at(s, 'lost').every((l) => l.shop === 2 && l.at < 17.1) && (s.clock < 6 || s.lost > 0) && (s.clock > 17 || at(s, 'done').every((d) => d.shop !== 2)) },
      { says: 'gives two ropes to each', test: (s) => s.clock < 22 || [0, 1, 2].every((k) => s.up.filter((r) => r.shop === k).length === 2) },
      { says: 'rarely more than three of the six baskets move at the same time', test: (s) => s.moving <= 3 && s.ropes.filter(Boolean).length <= 6 && s.lines.every((l) => l.length <= 1) },
    ],
    [
      { says: 'all three shops are full', test: (s) => s.lines.every((l) => l.length >= 1) && s.people.length >= 9 },
      { says: 'there are four hands upstairs', test: (s) => s.hands.length === 4 && !s.running },
      { says: 'nobody leaves without bangles', test: (s) => happy(s) && s.waiting <= 12 },
      { says: 'the ropes are still the same six from the morning', test: (s) => s.tied === 6 && s.up.length === 6 },
    ],
  ],
  types: {
    own: {
      good: [
        { says: 'There is one shop, and its three ropes hang right beside the helpers.', test: (s) => s.lines.length === 1 && s.up.length === 3 && s.tied === 3 },
        { says: 'A helper takes a free one, and the slip is on its way at once.', test: (s) => happy(s) && at(s, 'slip').every((x, i) => Math.abs(x.at - at(s, 'take')[i].at) < 0.05) },
      ],
      bad: [
        { says: 'Shops 1 and 2 are quiet today, and their ropes hang still.', share: 0.75, because: 'now and then somebody comes to these shops too', test: (s) => s.ropes.slice(0, 4).every((r) => r.state === 'free' && !r.next) },
        { says: 'its helpers may use only their own two', test: (s) => at(s, 'take').every((t) => Math.floor(t.hook / 2) === t.shop) },
        { says: 'The line there grows', test: (s) => (s.clock > 3 || line(s, 2) <= 4) && (s.clock < 20 || line(s, 2) >= 5) },
        { says: 'some people give up and leave', test: (s) => at(s, 'lost').every((l) => l.shop === 2) && (s.clock < 40 || s.lost > 2) },
      ],
    },
    shared: {
      good: [
        { says: 'most of the slips that Shanthi gets are from shop 3', test: (s) => at(s, 'slip').filter((x) => x.shop === 2).length >= 0.6 * at(s, 'slip').length },
        { says: 'Three ropes are enough for all three shops, and nobody leaves.', test: (s) => s.up.length === 3 && s.tied === 3 && happy(s) && s.waiting <= 4 },
      ],
      bad: [
        { says: 'The ropes still hang there, and Raju is waiting upstairs.', test: (s) => s.up.length === 3 && (s.clock < 7 || (s.moving === 0 && s.hands.every((h) => !h.rope))) },
        { says: 'now no shop gets any bangles', test: (s) => at(s, 'take').every((t) => t.at < 5.1) && at(s, 'done').every((d) => d.at < 7.5) },
        { says: 'People wait, and then they give up and leave, in all three shops.', test: (s) => at(s, 'lost').every((l) => l.at > 5) && (s.clock < 17 || new Set(at(s, 'lost').map((l) => l.shop)).size === 3) },
      ],
    },
    session: {
      good: [
        { says: 'each customer holds the rope until the end', test: (s) => s.ropes.every((r) => !r?.user || r.user.phase === 'use') && at(s, 'take').length === new Set(at(s, 'take').map((t) => t.id)).size },
        { says: 'Raju ties a note to the rope', test: (s) => s.ropes.every((r) => !r?.tag || r.user?.wish || r.state === 'clear') && (s.clock < 4 || at(s, 'tag').length > 0) },
        { says: 'slip after slip goes up without a break, and all bangles come in the right size', test: (s) => s.people.every((p) => sized(s, p)) && s.ropes.every((r) => r?.stage !== 'think') },
        { says: 'When the customer leaves, Shanthi at the stand calls up, “Take the note off!”', test: (s) => s.ropes.every((r) => r?.state !== 'clear' || (!r.user && r.tag && s.said?.what === 'clear' && s.people.some((p) => p.phase === 'go' && p.rope === r.hook))) && at(s, 'clear').every((c) => at(s, 'back').some((b) => b.hook === c.hook && Math.abs(c.at - b.at - 1.1) < 0.05)) },
        { says: 'and then the next one gets the rope', test: (s) => happy(s) && at(s, 'clear').length >= at(s, 'tag').length - s.ropes.filter((r) => r?.tag).length },
      ],
      bad: [
        { says: 'hold the rope all the while', test: (s) => s.ropes.every((r) => r?.stage !== 'think' || r.user) && at(s, 'back').every((b) => at(s, 'slip').filter((x) => x.id === b.id).length === 3) },
        { says: 'Three ropes hang still in three hands, and Raju has nearly nothing to do.', from: 16, share: 0.9, because: 'when somebody leaves, the next one needs a moment to take the rope', test: (s) => s.lent === 3 },
        { says: 'Three ropes hang still in three hands, and Raju has nearly nothing to do.', from: 12, share: 0.6, because: 'now and then a slip goes up', test: (s) => s.moving <= 1 },
        { says: 'some give up and leave', test: (s) => s.ropes.every((r) => !r?.user || r.user.phase === 'use') && (s.clock < 32 || s.lost > 0) },
      ],
    },
    transaction: {
      good: [
        { says: 'now the rope goes back after each order', test: (s) => s.ropes.every((r) => !r?.user || r.user.state === 'rope') && s.people.every((p) => p.state !== 'think' || s.ropes.every((r) => r?.user !== p)) },
        { says: 'Both go up on the same rope, and then it is free.', test: (s) => at(s, 'back').every((b) => { const own = at(s, 'slip').filter((x) => x.id === b.id && x.at < b.at).slice(-2); return own.length === 2 && own.every((x) => x.hook === b.hook) }) },
        { says: 'Nobody waits long, and nobody leaves.', test: (s) => happy(s) && s.people.length === 9 && s.people.every((p) => !s.waits(p) || p.waited < 4) },
      ],
      bad: [
        { says: 'the rope goes back, with the note still on it', test: (s) => at(s, 'clear').length === 0 && (s.clock < 8 || s.ropes.some((r) => r?.tag)) },
        { says: 'Now others get size 2.6 and never asked for it.', test: (s) => at(s, 'wrong').every((w) => Boolean(w.tag) !== w.wish) && (s.clock < 22 || at(s, 'wrong').some((w) => w.tag && !w.wish)) },
        { says: 'the next order of the first customer goes up on another rope, without a note', test: (s) => s.clock < 38 || at(s, 'wrong').some((w) => !w.tag && w.wish) },
        { says: 'Again and again bangles come in the wrong size.', test: (s) => [20, 28, 36].every((t) => s.clock < t || at(s, 'wrong').some((w) => w.at > t - 9 && w.at <= t)) && (s.clock < 20 || s.right > 0) && s.lost === 0 },
      ],
    },
    statement: {
      good: [
        { says: 'One slip goes up, one answer comes down, and the rope is free at once.', test: (s) => new Set(at(s, 'slip').map((x) => x.id)).size === at(s, 'slip').length && at(s, 'back').length <= at(s, 'slip').length },
        { says: 'a long row of people gets its answers with only three ropes, and nobody leaves', test: (s) => line(s, 0) >= 4 && s.up.length === 3 && s.lost === 0 && (s.clock < 5 || s.done > 0) },
      ],
      bad: [
        { says: 'Shanthi at the stand does not take such orders at all', test: (s) => s.ropes.every((r) => !r?.user?.two && !r?.next?.two) },
        { says: 'These customers leave with nothing.', test: (s) => s.people.every((p) => p.phase !== 'lost' || p.two) && (s.clock < 5 || s.lost > 0) },
        { says: 'Only the small questions get through.', test: (s) => s.people.every((p) => p.phase !== 'go' || !p.two) && (s.clock < 5 || s.done > 0) },
      ],
    },
    fixed: {
      good: [
        { says: 'Three ropes hang there from morning to evening.', test: (s) => s.up.length === 3 && s.tied === 3 },
        { says: 'For a while nobody comes, and then suddenly many people come together.', test: (s) => (s.clock % 17 > 6 || s.here === 0) && (s.clock % 17 < 7.6 || s.clock % 17 > 7.8 || s.here >= 6) },
        { says: 'there are never more than three baskets for Raju', test: (s) => s.moving <= 3 && happy(s) },
      ],
      bad: [
        { says: 'Kavitha keeps exactly one', test: (s) => s.up.length === 1 && s.tied === 1 },
        { says: 'Upstairs five hooks are empty, and Raju has a hand free.', test: (s) => s.ropes.filter((r) => !r).length === 5 && noHand(s) },
        { says: 'The line grows, and some people give up and leave.', test: (s) => (s.clock > 2 || line(s, 0) <= 2) && (s.clock < 15 || line(s, 0) >= 6) && (s.clock < 20 || s.lost > 2) },
      ],
    },
    grow: {
      good: [
        { says: 'In the quiet morning only one rope hangs there.', test: (s) => s.clock > 8 || s.up.length === 1 },
        { says: 'When somebody has to wait, Raju lets down a second rope, and then a third, but never more than three.', test: (s) => at(s, 'tie').slice(1).every((t) => t.waiting > 0) && s.up.length <= 3 && (s.clock % 64 < 34 || s.clock % 64 > 42 || s.up.length === 3) },
        { says: 'In the evening it is quiet again, and Raju pulls two ropes up.', test: (s) => happy(s) && (s.clock % 64 < 58 || s.up.length === 1) },
      ],
      bad: [
        { says: 'It is quiet, and only one rope hangs there.', test: (s) => s.clock % 27 > 4 || s.up.length === 1 },
        { says: 'More ropes come, but each one must first be tied.', test: (s) => at(s, 'open').every((o) => at(s, 'tie').some((t) => t.hook === o.hook && Math.abs(o.at - t.at - 4) < 0.1)) && at(s, 'tie').slice(1).every((t) => t.waiting > 0) },
        { says: 'some people leave with nothing', test: (s) => at(s, 'lost').every((l) => at(s, 'horn').some((h) => Math.abs(h.at - l.at) < 0.05)) && at(s, 'horn').every((h) => between(s, h.at - 0.05, h.at + 0.05).filter((l) => l.what === 'lost').length >= 2) },
        { says: 'the ropes go up again, and with the next bus it is the same', test: (s) => (s.clock % 27 < 25 || s.up.length === 1) && at(s, 'horn').every((h) => between(s, h.at - 7, h.at + 4).some((l) => l.what === 'done') || s.clock < h.at + 4) },
      ],
    },
  },
  viewWords: {
    computer: /\b(servers?|requests?|databases?|apps?|connections?|pools?|cores?|websites?|proxy|transactions?|queries|query|log ?in|log ?out|password)\b/i,
    shop: /\b(ropes?|kayiru?|baskets?|koodai|Raju|Kavitha|Shanthi|bangles?|valayal|hooks?|slips?|kadai|bell|shops?|stand)\b/i,
  },
}
