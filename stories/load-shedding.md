State: unfinished
Round: 1

# Load shedding and backpressure

Folder: `src/topics/load-shedding/` (does not exist yet). The Writer was paused by the owner. The story, the types, the numbers and the sizes are decided. **No word of `content.js` or `types.js` is written yet.** See "Still to do".

## The story

Basha makes kothu parotta at a small night stall, his wife Fathima takes the orders and hangs each one as a slip on a rail, and across the road is a hospital.
One evening a crowd comes and Fathima says yes to everybody, so all wait longer and longer, people go home, and Basha goes on cooking for slips whose people have left, until nobody gets anything any more.
So she keeps only three hooks and says a quick "Sorry, full!" to the others, keeps a blue hook for nurses, turns the board to "Only plain", and learns from Iqbal, who packs, to raise a hand and say "Wait!" when his table is full.

View button and headings: **Shop**, "In the shop". It is a stall, but Shop fits.

Why it differs from the nearest topics: "Rate limiting" counts for each caller, and its step 8 ends where this story starts (nobody is over a limit, and still it is too much). "Auto scaling" gets more hands, and its step 4 says that they need time; here step 8 shows what to do until then. "Message queue" lets work wait because nobody stands there; here people stand there, so a long line is bad. "Load balancer" shares, "Latency" measures.
"When the cache fails" has the type `few` (only three may go), only to save the database. "Connection pool" step 5 says that more ropes are not faster. Only pointed to: Timeouts and retries, Circuit breaker.

## People and things

| In the shop | In the computer | Notes |
|---|---|---|
| Fathima at the counter | "Entry" | says yes or no |
| Rail with hooks and slips with a number, "Orders" | "Queue", requests with a number | |
| Blue hook, "Nurses" | "Payment" | from step 4 on, only for them, and their slip is taken first |
| Basha at the pan | "Server" | one plate at a time |
| Nazeer, his brother, second pan | "Server 2" | only step 8, from 14.2 s on |
| Iqbal, who packs | "Database" that must save each answer | only where people want parcels: steps 6, 7, `stop`, `ask`, "Try it yourself" |
| Table with two places | buffer with room for two | full: Basha must stop, or it falls down |
| Salim, who writes the board | "Screen" that shows how many wait | only `latest` good |
| Person with the number of the slip | the phone of a user | leaves after 12 s without food (red face) |
| Nurse, blue dress | a payment | the others are people who only look at a page |
| Kothu parotta, 2 s | full page with pictures and tips | |
| Plain parotta, 1 s | short page | |
| Board "Kothu parotta" / "Only plain" | "Full page" / "Short page" | from step 5 on |
| Box "Cold: 8" | "Unused: 8" | food that is ready when nobody is there any more |

Fathima's bubbles: "Sorry, full!" / "503: busy", "Sorry, only plain" / "Only short pages", "Sorry, too late!" / "503: too late", "Nazeer, come!" / "Start Server 2", "Sorry, slip is gone" / "Request dropped". Basha: "Gas is empty" / "Stopped", "My arm hurts" / "Slow now". Iqbal: "Wait!" in both views, "Hard knots" / "Slow now".

## Steps

| Step | The one new idea | What moves, and what is true all the time | Calculated |
|---|---|---|---|
| 1 | Yes to everybody makes everybody slower | Calm, then a crowd. The rail gets fuller, each one waits longer than the one before. Nobody leaves | 13 served, wait 2.6 s, at last 9.8 s |
| 2 | Work that nobody waits for any more | The crowd stays. The last one served is at 12.9 s. From 13.8 s on people leave, their slips stay, and from 14 s every plate is for somebody who left. Basha works all the time | 6 served, 14 leave, 8 cold |
| 3 | **Load shedding**: only three hooks, and a quick no (503) | Whoever got a yes gets food. The pan is never idle, no cold plate. More are served than in step 2 | 11 served, 5 hear a no, wait at most 7.8 s |
| 4 | **Priority** | A nurse hears a no at 9.4 s. At 14 s the blue hook comes, and later nurses (23.8 and 32.2 s) get a yes and are next | 16 served, 9 no |
| 5 | **Graceful degradation**: something smaller for everybody | Calm, then the crowd of step 3. At 11.6 s the board turns to "Only plain", at 25 s back. A slip keeps the dish of the moment of the order. Nobody hears a no | 19 served, 0 no, wait at most 4.2 s |
| 6 | The next one is slower | All want parcels, still only plain. The table with two places is full, and what finds no place falls down. That person goes home with nothing | 11 served, 4 fall down |
| 7 | **Backpressure**: "Wait!" goes back step by step | The same crowd. Hand up when the table has two, down when it is empty. Basha stops, the rail gets full, Fathima says no. Nothing falls down | 14 served, 4 no, 0 fallen |
| 8 | Not the same as rate limiting or auto scaling | Nobody packs today, people eat here. Each one orders only one plate, so a limit for each person does not help. Fathima calls Nazeer, but he is still on the road, and until 14.2 s some hear a no. After that nobody | 37 served, 4 no, all before he is there |
| 9 | You use this every day | All together: calm, big crowd, the board turns (9.9 s), some hear a no, two nurses (18.6 and 25.3 s) come in, calm again (31 s) | 27 served, 7 no, nobody leaves after a yes |

Real life in Computer view: cricket final (the video goes on, likes and comments stop), exam results day, the waiting page of a ticket sale. Name no company.

## Types

Group 1 "Too many orders: what do you leave out?", group 2 "The next one is slow: how does it say wait?".

| Type (name, tech) | Good day | Bad day |
|---|---|---|
| `full` "The rail is full", Queue limit | Four people at once, three times. Nobody hears a no (12 served, wait at most 6.2 s) | Basha's arm hurts, 4 s for each plate. Three hooks are too many now: 3 served, 16 no, 5 leave, 5 cold, and after about 15 s nobody gets anything |
| `old` "The slip is too old", Deadline (drop old requests) | The gas is empty from 2 to 16.8 s. Two people leave, their two slips are thrown away, no cold plate (9 served) | A crowd and no hooks. 7 people hear "Sorry, too late!" only after 10 s of waiting. A no at the door is kinder |
| `vip` "Important ones first", Priority shedding | Four nurses, all get in and are next. 8 others hear a no | Everybody says "I am from the hospital", all slips are blue, and all three real nurses hear a no |
| `feel` "Fewer hooks when it gets slow", Adaptive limit | The arm hurts more and more: three hooks, then two, then one, and up again. Nobody leaves after a yes (15 served, 13 no) | Two big family plates (5 s each). Fathima thinks that he is slow and takes hooks away: 3 no, with three hooks only 1 |
| `simple` "Only the small dish", Graceful degradation | The crowd of step 3, and nobody hears a no (19 served, wait 1.6 s) | Every third person, in orange, wants only kothu, and goes away although the rail has room (13 served, 7 go) |
| `stop` "Hand up, hand down", Stop and go (pause and resume) | Iqbal has hard knots from 10.1 to 21.1 s. The hand goes up and down, nothing falls (21 served, 3 no) | Every second person, in green, eats here and needs no packing. But their slip hangs behind a parcel, so they wait too: for 6.3 s the pan is empty while such a slip hangs |
| `ask` "Only when an empty plate comes back", Pull (request n) | Two plates. Basha cooks only on an empty plate that Iqbal sends back (14 served, 3 no, nothing falls) | Only one plate, and it is washed on the way ("Slow way"). Both have empty hands often: 8 served, 3 no. With two plates and a quick way nobody hears a no with the same people |
| `latest` "Only the newest counts", Drop the older ones | Salim writes on the board by the road how many wait (2 s each). Only the newest note waits for him, older ones are thrown away. The board may be a little late, but it catches up | The same with orders: a new slip throws the old one off the only hook. 10 served, 10 go home after a yes |

Left out, one sentence in the intro or the plan: newest first (LIFO), by luck (a share in percent).

## Try it yourself

Starts with: big crowd, 6 hooks, kothu, no parcels, three people already there (age 3, 1.8 and 0.6 s).

| The learner can | Values |
|---|---|
| Crowd | small (one each 2.6 s), big (1.2 s), very big (0.75 s) |
| Hooks | 3 or 6. Going from 6 to 3, old slips stay on their hooks until they are taken |
| Board | kothu or only plain |
| Everybody wants parcels | on, off |
| Iqbal raises his hand | on, off, only seen while parcels are on |

What it shows: big crowd, kothu, 6 hooks: after a while **0.0** served in 10 s. With 3 hooks 5.0, with plain 8.3. All 36 combinations were calculated for 90 s. Nobody overlaps on either layout.
In 10 s, with a big crowd and plain and parcels: with the hand and 3 hooks 5.8 served and 2.3 no; without the hand 5.8 served and 2.5 fall down.
Very big crowd: plain without parcels 10.0 served and 3.3 no.

Live messages (words not written yet). Only `good` is green. After each change the message is chosen again at once, otherwise it stays at least 4 s. A trouble counts for 10 s, and a change forgets it. The first one in this order wins:

| Message | When | What it may ask |
|---|---|---|
| `fell` / `fell0` | a parotta fell down | hand off: turn the hand on. Hand on: nothing |
| `hungry` / `hungry0` | somebody left before the food was ready | 6 hooks: take 3. 3 hooks: nothing |
| `noKothu`, `noPack`, `noCrowd`, `no0` | somebody heard a no, because the rail was full (past tense, without "just") | plain; no parcels or a smaller crowd; a smaller crowd; nothing |
| `overPack` / `overTable` / `overCook` | orders come faster than Iqbal can pack / Basha can cook (true from the settings alone) | |
| `good` | no trouble for 2 s, at most one slip, table at most one, no red face, nobody waits longer than 5 s, no food for somebody who left, all slips have the dish of the board, more than 1 s after a change | |
| `clear` | all other moments when the work is faster than the orders | "Now the work goes faster than new orders come" |

6,000 random games with all these rules: no overlap of people, `good` was never beside a red face or a new trouble, never more than 11 places, 3 plates on the shelf, 6 slips. Whether each finished sentence is true must be checked again when the words are written.

## Rules of the simulation

- It moves in fixed small steps of 0.02 s inside, else the times drift. The script at the end has all rules.
- Order at the time T, the slip hangs at T + 0.6. A yes needs a free hook. A person gives up 12 s after T, if the food is not ready.
- Basha takes the first slip, a blue one before all others. The slip leaves the hook when he starts. Packing takes 1.7 s.
- People come in from the left edge to Fathima, go down at x 30, along lane 2, up into the first free place from the left. Called or giving up: up into lane 1, right to the pickup place, out over the right edge. A no goes down and out over the left edge.
- Into lane 1 only when it is free there (script: `move`). Nobody runs into the one ahead.
- `feel`: a plate of at most 2.3 s means three hooks, at most 3 s two, else one. Down at once, up one hook at a time.

## Sizes

All words size 14, weight 600, measured in Chrome with the fonts of the site. Phone 380 x 460, wide 860 x 480. Corner free on the phone from x 282, y 0 to 121.

| Thing | Phone |
|---|---|
| Label of the rail | y 6 to 20 |
| Slips 26 x 22 | from x 8, each 30, y 26 to 48. Second row y 52 to 74 (steps without the board) |
| Blue hook | x 248 to 274, its label ends at x 278, y 52 to 66 |
| Board | 8 to 118, 52 to 74 |
| Bubbles | y 82 to 104. Fathima from x 8, Basha around x 190. "Wait!" 237 to 281, 126 to 148 |
| Middle of Fathima, Nazeer, Basha, Iqbal | x 32, 120, 190, 314. Bodies y 126 to 176, pans y 176 to 200, names y 203 to 219 |
| Table | two places, x 236 and 260, 22 wide |
| Shelf | plates at y 226 to 250, pickup x 356, 332, 308, 284. Cold box x 60 to 146 |
| People 24 x 54, number on the body | feet: lane 1 y 310, places y 368, lane 2 y 426. Eleven places from x 64, each 29. Speed 220 |

The wide sizes and all paths of the plates are in the script `geo` at the end. **The check of these sizes ran once and found overlaps, not fixed yet** (people alone were checked: no overlap in any scene). Its output (`x` means lies on):

```
phone [
  'Nazeer plate x name n',
  'empty plate x staff q',
  'empty plate x pan n'
]
wide [
  'to table x staff b',
  'table to packer x staff q',
  'empty plate x staff q'
]

```

Some are only the script comparing things that are never in the same scene, or a thing that ends at its own person. Look at each one.

## Still to do

1. Fix the overlaps that `geo` lists under "Sizes", run it again, and look at plates that meet on the shelf, above all in step 8 (4 plates there).
2. Play the random games again when the words of the messages are written.
3. Print the live numbers for each scene with their times into this plan. Decide when "No" and "Gone" are red.
4. Check the facts in the official documentation. Nothing was checked yet. Wanted: 503 and `Retry-After` (RFC 9110), load shedding and overload (Google SRE book, AWS Builders' Library), Node.js streams (`highWaterMark`, `drain`), Reactive Streams `request(n)`, TCP window, Envoy overload manager and adaptive concurrency, NGINX `limit_conn`, Kubernetes API Priority and Fairness, ASP.NET Core concurrency limiter.
5. Write `content.js` (steps, tryIt, recap, quiz) and `types.js` in English and Tanglish, and the words of the live messages in both views.
6. Ideas for the code, and "simpler than in real life" (a real server does many requests at once; a full buffer often means more memory until the program stops).
7. Go through "Is the story good?" in `AGENTS.md`.

## The scripts, as they are

### sim.mjs
```js
// parotta shop. one tick = dt. All rules of the plan are here.
export const G = {
 phone:{ W:380,H:460, spot:30, col:30, slot0:64, pitch:29, slots:11, lane1:310, row:368, lane2:426, pick:352, v:220, pw:24, ph:54 },
 wide:{ W:860,H:480, spot:60, col:60, slot0:130, pitch:62, slots:11, lane1:328, row:392, lane2:456, pick:800, v:460, pw:34, ph:62 },
}
export class Sim {
  constructor(c,{dt=0.05,g='phone'}={}){
    this.c=c;this.dt=dt;this.g=G[g];this.t=0;this.n=0
    this.people=[];this.slips=[];this.cooks=[];this.table=[];this.packing=null;this.shelf=[]
    this.served=0;this.no=0;this.gone=0;this.cold=0;this.fallen=0;this.late=0;this.lost=0
    this.hooks=c.hooks??Infinity;this.blue=!!c.blue;this.menu=c.menu??'kothu';this.slow=c.slow??1
    this.nCooks=c.cooks??1;this.pack=!!c.pack;this.hand=!!c.hand;this.credits=c.credits??null;this.flying=[]
    this.patience=c.patience??12;this.log=[];this.waits=[];this.arr=(c.arr||[]).map((a,i)=>({...a,i}));this.ev=(c.events||[]).slice()
    this.pause=false;this.old=c.old;this.feel=c.feel;this.packSlow=1;this.lastWait=null;this.plates=c.credits??0;this.cookSince=[];this.okRow=0
    for(const a of c.start||[]) this.enter(a,true)
    for(const [i,cn] of (c.cooking||[]).entries()) {}
  }
  L(s){this.log.push([+this.t.toFixed(2),s])}
  freeSlot(){const used=new Set(this.people.filter(p=>p.slot!=null&&p.slotHeld).map(p=>p.slot));for(let i=0;i<this.g.slots;i++)if(!used.has(i))return i;this.overflow=true;return this.g.slots}
  slotX(i){return this.g.slot0+i*this.g.pitch}
  spawn(a){const g=this.g;const p={kind:'n',...a,x:-g.pw,y:g.lane1,st:'in',face:'ok',path:[[g.spot,g.lane1]]};this.people.push(p);return p}
  enter(a,start){ // start: already waiting in a place, ordered a.age ago
    const p=this.spawn(a);p.T=this.t-(a.age||0);p.no=++this.n;p.slot=this.freeSlot();p.slotHeld=true;p.x=this.slotX(p.slot);p.y=this.g.row;p.path=[];p.st='wait';p.saidYes=true;p.dish=this.menu
    this.slips.push({p,at:-1})}
  hooksUsed(blue){return this.slips.filter(s=>!!s.onBlue===blue).length}
  order(p){const c=this.c;p.T=this.t;p.no=++this.n;p.st='ordered';p.leaveSpot=this.t+0.3;const g=this.g
    let yes=false,onBlue=false
    const isB=p.kind==='nurse'||p.claim
    if(c.newest){yes=true;if(this.slips.length){const old=this.slips.shift();this.lost++;old.p.lostSlip=true;this.quit(old.p,'thrown')}}
    else if(isB&&this.blue){ if(this.hooksUsed(true)<(c.blueHooks??1)){yes=true;onBlue=true} else if(c.blueAlso!==false&&this.hooksUsed(false)<this.hooks) yes=true }
    else if(this.hooksUsed(false)<this.hooks) yes=true
    if(p.want==='kothu'&&this.menu==='plain') {yes=false;p.mismatch=true}
    if(yes){p.saidYes=true;p.dish=this.menu;p.slot=this.freeSlot();p.slotHeld=true;this.slips.push({p,at:this.t+0.6,onBlue,first:onBlue||(isB&&this.blue)});this.L(`${p.kind==='nurse'?'nurse ':p.claim?'claims ':''}${p.no} yes${onBlue?' (blue)':''}`)}
    else {this.no++;p.st='no';p.face='bad';this.L(`${p.kind==='nurse'?'nurse ':p.claim?'claims ':''}${p.no} NO${p.mismatch?' (wants kothu)':''}`)}
  }
  quit(p,why){p.st='quit';p.face='bad';p.why=why;this.gone++;p.goUp=true;this.L(`${p.no} leaves (${why}) after ${(this.t-p.T).toFixed(1)}`)}
  cookTime(p){return (p.dish==='plain'?1:2)*this.slow}
  next(){ // which slip
    const hang=this.slips.filter(s=>s.at<=this.t+1e-9);if(!hang.length)return null
    const c=this.c
    if(this.old){ for(const s of hang){ if(this.t-s.p.T>this.old||s.p.st==='quit'){this.slips.splice(this.slips.indexOf(s),1);this.late++;this.L(`slip ${s.p.no} thrown, age ${(this.t-s.p.T).toFixed(1)}`);if(s.p.st!=='quit')this.quit(s.p,'too late')} else return s } return null }
    const f=hang.find(s=>s.first);return f||hang[0]
  }
  step(){const dt=this.dt,g=this.g,c=this.c;this.t+=dt;const t=this.t
    while(this.ev.length&&this.ev[0].at<=t+1e-9){const e=this.ev.shift();this.L('event '+JSON.stringify(e));Object.assign(this,e.set)}
    // arrivals: a.t is the moment of the order
    const lead=(g.spot+g.pw)/g.v
    while(this.arr.length&&this.arr[0].t-lead<=t+1e-9){this.spawn(this.arr.shift())}
    for(const p of this.people) if(p.st==='in'&&!p.path.length) this.order(p)
    // give up
    for(const p of this.people) if((p.st==='wait'||p.st==='ordered')&&t-p.T>=this.patience-1e-9&&!p.called) this.quit(p,'gave up')
    // empty plates that fly back
    for(const f of [...this.flying]) if(f.at<=t+1e-9){this.flying.splice(this.flying.indexOf(f),1);this.plates++}
    // cooks
    for(let i=0;i<Math.max(this.nCooks,this.cooks.length);i++){let k=this.cooks[i]
      if(k&&k.end<=t+1e-9){this.cooks[i]=null;this.done(k);k=null}
      if(!k&&i<this.nCooks&&!this.pause){
        const s=this.peek();if(!s)continue
        const parcel=this.pack&&!s.p.eat
        const room=!this.handUp
        if(parcel&&this.hand&&!room){this.waiting=true;continue}
        if(c.credits!=null&&this.plates<=0){this.waiting=true;continue}
        this.waiting=false
        const s2=this.next();if(!s2)continue
        if(c.credits!=null)this.plates--
        this.slips.splice(this.slips.indexOf(s2),1)
        const d=(s2.p.long?s2.p.long:this.cookTime(s2.p));this.cooks[i]={p:s2.p,start:t,end:t+d,parcel:this.pack&&!s2.p.eat,dish:s2.p.dish,forNobody:s2.p.st==='quit'}
        s2.p.wasThere=s2.p.st!=='quit'
      }}
    // Iqbal
    if(this.packing&&this.packing.end<=t+1e-9){const p=this.packing.p;this.packing=null;this.ready(p);}
    if(!this.packing&&this.table.length&&(this.pack||this.table.length)&&!this.iqbalAway){const p=this.table.shift();this.packing={p,end:t+(c.packTime??1.7)*(this.packSlow??1)};if(c.credits!=null)this.flying.push({at:t+(c.fly??0.6)})}
    if(this.hand){const was=this.handUp;if(this.table.length>=(c.table??2))this.handUp=true;if(this.table.length===0)this.handUp=false;if(was!==this.handUp)(this.handLog??=[]).push([+t.toFixed(2),this.handUp])}
    this.boy();
    this.move()
  }
  peek(){if(this.old)return this.next();const hang=this.slips.filter(s=>s.at<=this.t+1e-9);return hang.find(s=>s.first)||hang[0]}
  done(k){const p=k.p;this.cookedN=(this.cookedN||0)+1;if(this.feel)this.onCooked(this.t-k.start)
    if(k.parcel){ if(this.table.length<(this.c.table??2))this.table.push(p);else{this.fallen++;this.L(`${p.no} falls down`);if(p.st!=='quit')this.quit(p,'fell')} }
    else this.ready(p)}
  ready(p){if(p.st==='quit'){this.cold++;this.L(`${p.no} ready, nobody there`);return}
    p.called=true;p.goUp=true;p.readyAt=this.t;p.wait=this.t-p.T;this.lastWait=p.wait;this.waits.push(p.wait);this.shelf.push(p);this.L(`${p.no} ready after ${p.wait.toFixed(1)}`)}
  // adaptive: hooks from the time of the last plate
  onCooked(d){const goal=d<=2.3?3:d<=3?2:1;if(goal<this.hooks){this.hooks=goal;this.okRow=0;this.L(`hooks ${goal}`)}else if(goal>this.hooks){this.okRow++;if(this.okRow>=this.feel){this.hooks++;this.okRow=0;this.L(`hooks ${this.hooks}`)}}}
  boy(){if(!this.c.board)return;const w=this.waitingN();if(this.lastN!==w){this.lastN=w;if(this.note!=null)this.thrownNotes=(this.thrownNotes||0)+1;this.note=w}
    if(this.writing&&this.writing.end<=this.t+1e-9){this.boardN=this.writing.n;this.writing=null;this.err=Math.max(this.err||0,0);this.L(`board ${this.boardN} (now ${w})`)}
    if(!this.writing&&this.note!=null){this.writing={n:this.note,end:this.t+2};this.note=null}}
  move(){const g=this.g,dt=this.dt,d=g.v*dt
    for(const p of this.people){
      if(p.st==='ordered'&&p.leaveSpot<=this.t&&!p.pathSet){p.pathSet=true;p.path=[[g.col,g.lane2],[this.slotX(p.slot),g.lane2],[this.slotX(p.slot),g.row]]}
      if(p.st==='no'&&p.leaveSpot<=this.t&&!p.pathSet){p.pathSet=true;p.path=[[g.col,g.lane2],[-g.pw*2,g.lane2]]}
      if(p.goUp&&!p.path.length&&!p.up){p.up=true;p.path=[[p.x,g.lane1],[g.pick,g.lane1]]}
      if(p.st==='ordered'&&p.pathSet&&!p.path.length)p.st='wait'
      if(p.up&&!p.path.length&&!p.out){ if(p.called&&!p.took){p.took=this.t+0.2;this.served++;this.shelf.splice(this.shelf.indexOf(p),1);p.face='happy'} if(!p.called||p.took<=this.t){p.out=true;p.path=[[g.W+g.pw*2,g.lane1]]} }
    }
    // walking, whoever is further in the lane first
    const L1=p=>p.up
    for(const p of [...this.people].sort((a,b)=>(b.up?1:0)-(a.up?1:0)||(Math.abs(b.y-g.lane1)<1?1:0)-(Math.abs(a.y-g.lane1)<1?1:0)||b.x-a.x)){
      let left=d
      while(left>1e-9&&p.path.length){const [tx,ty]=p.path[0];const dx=tx-p.x,dy=ty-p.y,len=Math.abs(dx)+Math.abs(dy);if(len<1e-9){p.path.shift();continue}
        const m=Math.min(left,len),nx=p.x+Math.sign(dx)*Math.min(m,Math.abs(dx)),ny=p.y+Math.sign(dy)*Math.min(m,Math.abs(dy))
        // the way up into lane 1 starts only when it is free there, also for the time of the step. In the lane nobody runs into the one ahead
        if(p.up){let stop=false
          if(p.y===g.row&&ny!==p.y)stop=this.people.some(q=>q!==p&&q.up&&q.y<g.row-0.01&&q.x>p.x-(g.row-g.lane1)-g.pw-6&&q.x<p.x+g.pw+3)
          else if(p.y===g.lane1)stop=this.people.some(q=>q!==p&&q.up&&q.y<g.row-0.01&&q.x>p.x&&q.x-nx<g.pw+3)
          if(stop){p.held=(p.held||0)+dt;break}}
        p.x=nx;p.y=ny;left-=m;if(p.up&&p.y!==g.row)p.slotHeld=p.y>g.lane1+0.5?p.slotHeld:false
        if(Math.abs(p.x-tx)+Math.abs(p.y-ty)<1e-6){p.x=tx;p.y=ty;p.path.shift()}
      }}
    this.people=this.people.filter(p=>!((p.out||p.st==='no')&&!p.path.length))
  }
  waitingN(){return this.people.filter(p=>(p.st==='wait'||p.st==='ordered')&&!p.called).length}
  nums(){return {served:this.served,waiting:this.waitingN(),no:this.no,gone:this.gone,cold:this.cold,fallen:this.fallen,last:this.lastWait}}
}
export function overlaps(s){const g=s.g,out=[];const P=s.people;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j];if(Math.abs(a.x-b.x)<g.pw-0.01&&Math.abs(a.y-b.y)<g.ph-0.01)out.push([a.no??'?',b.no??'?',a.st,b.st,a.x|0,a.y|0,b.x|0,b.y|0].join(' '))}return out}
export const every=(from,gap,n,more={})=>Array.from({length:n},(_,i)=>({t:+(from+i*gap).toFixed(3),...more}))
```

### try.mjs
```js
import {Sim,overlaps} from './sim.mjs'
export class Try extends Sim{
 constructor(o={}){super({hooks:6,start:[{age:3},{age:1.8},{age:.6}],...o.c},{dt:o.dt||.02,g:o.g||'phone'});this.crowd='big';this.lastT=1-1.2;this.nextT=1;this.changedAt=-9;this.evs={};this.msg=null;this.msgAt=0;this.msgLog=[]}
 gap(){return {small:2.6,big:1.2,huge:.75}[this.crowd]}
 set(k,v){const lead=(this.g.spot+this.g.pw)/this.g.v
  if(k==='crowd'){this.crowd=v;this.nextT=Math.max(this.lastT+this.gap(),this.t+lead+.05)}
  if(k==='hooks')this.hooks=v
  if(k==='menu')this.menu=v
  if(k==='pack')this.pack=v
  if(k==='hand'){this.hand=v;this.handUp=v&&this.table.length>=2}
  this.evs={};this.changedAt=this.t;this.pick(true)}
 step(){const lead=(this.g.spot+this.g.pw)/this.g.v
  if(this.nextT-lead<=this.t+this.dt){this.arr.push({t:this.nextT});this.lastT=this.nextT;this.nextT+=this.gap()}
  const b=[this.no,this.gone,this.fallen,this.cold];super.step()
  if(!this.pack&&!this.table.length)this.handUp=false
  if([this.no,this.gone,this.fallen,this.cold].some((x,i)=>x>b[i]))this.trouble=this.t
  const f=this.fallen>b[2];if(f)this.evs.fell=this.t;else if(this.gone>b[1])this.evs.hungry=this.t
  if(this.no>b[0])this.evs.no=this.t
  this.pick()}
 over(){const g=this.gap(),cook=this.menu==='plain'?1:2;if(this.pack&&cook<1.7){return g<1.7?'pack':null}return g<cook?'cook':null}
 want(){const T=this.t,in_=(k)=>this.evs[k]!=null&&T-this.evs[k]<10
  if(in_('fell'))return this.pack&&!this.hand?'fell':'fell0'
  if(in_('hungry'))return this.hooks===6?'hungry':'hungry0'
  if(in_('no')){const o=this.over();return o==='pack'?'noPack':o==='cook'?(this.menu==='kothu'&&!this.pack?'noKothu':'noCrowd'):'no0'}
  const o=this.over();if(o==='pack')return this.hand?'overPack':'overTable';if(o==='cook')return 'overCook'
  const ok=!(this.t-(this.trouble??-9)<2)&&this.slips.length<=1&&this.table.length<=1&&!this.people.some(p=>p.face==='bad')&&!this.slips.some(s=>s.p.st==='quit')&&!this.slips.some(s=>s.p.st==='quit')&&!this.table.some(p=>p.st==="quit")&&!this.cooks.some(k=>k&&k.p.st==='quit')&&!(this.packing&&this.packing.p.st==='quit')&&this.cooks.every(k=>!k||k.p.dish===this.menu)&&this.slips.every(s=>s.p.dish===this.menu)&&this.t-this.changedAt>1&&!this.people.some(p=>(p.st==='wait'||p.st==='ordered')&&!p.called&&this.t-p.T>5)
  return ok?'good':(this.msg==='good'&&this.t>this.changedAt+1?'good':'clear')}
 pick(force){const w=this.want();if(w===this.msg)return;if(this.msg&&!force&&this.t-this.msgAt<4)return;this.msgLog.push([this.t,w]);this.msg=w;this.msgAt=this.t}
}
if(process.argv[1].endsWith('try.mjs')){
const opts={crowd:['small','big','huge'],hooks:[3,6],menu:['kothu','plain'],mode:['eat','hand','nohand']}
for(const crowd of opts.crowd)for(const hooks of opts.hooks)for(const menu of opts.menu)for(const mode of opts.mode){
 const s=new Try();s.set('crowd',crowd);s.set('hooks',hooks);s.set('menu',menu);s.pack=mode!=='eat';s.hand=mode==='hand';s.pick(true);let mp=0,ms=0,sh=0;const cnt={};let ov=0;let c30;
 while(s.t<90){s.step();if(s.t>30&&!c30){c30=s.nums();s.w30=s.waits.length}mp=Math.max(mp,s.people.filter(p=>p.slotHeld).length);ms=Math.max(ms,s.slips.length);sh=Math.max(sh,s.shelf.length);cnt[s.msg]=(cnt[s.msg]||0)+s.dt;if(overlaps(s).length)ov++}
 const n=s.nums(),d=k=>((n[k]-c30[k])/6).toFixed(1);const w=s.waits.slice(s.w30)
 console.log([crowd,hooks,menu,mode].join(' ').padEnd(24),`in 10 s: served ${d('served')} no ${d('no')} gone ${d('gone')} cold ${d('cold')} fell ${d('fallen')} wait ${w.length?Math.min(...w).toFixed(1)+'-'+Math.max(...w).toFixed(1):'-'} | slots ${mp} slips ${ms} shelf ${sh} ov ${ov}${s.overflow?' OVERFLOW':''} | ${Object.entries(cnt).map(([k,v])=>k+' '+v.toFixed(0)).join(', ')} changes ${s.msgLog.length}`)}
}
```

### All scenes

`arr` is the time of each order, `start` the age of slips that hang there at the start.
```json
{"scene":"1","loop":34,"arr":[1,4,7,10,11.2,12.4,13.6,14.8,16,17.2,18.4,19.6,20.8]}
{"scene":"2","loop":30,"start":[{"age":5.4},{"age":4.2},{"age":3},{"age":1.8},{"age":0.6}],"arr":[0.6,1.8,3,4.2,5.4,6.6,7.8,9,10.2,11.4,12.6,13.8,15,16.2,17.4,18.6,19.8,21,22.2,23.4,24.6,25.8,27,28.2]}
{"scene":"3","loop":26,"hooks":3,"arr":[1,2.2,3.4,4.6,5.8,7,8.2,9.4,10.6,11.8,13,14.2,15.4,16.6,17.8,19,20.2,21.4,22.6,23.8]}
{"scene":"4","loop":37,"hooks":3,"arr":[1,2.2,3.4,4.6,5.8,7,8.2,{"t":9.4,"kind":"nurse"},10.6,11.8,13,14.2,15.4,16.6,17.8,19,20.2,21.4,22.6,{"t":23.8,"kind":"nurse"},25,26.2,27.4,28.6,29.8,31,{"t":32.2,"kind":"nurse"},33.4,34.6,35.8],"events":[{"at":14,"set":{"blue":true}}]}
{"scene":"5","loop":36,"hooks":3,"blue":true,"arr":[1,3.6,6.2,8.8,10,11.2,12.4,13.6,14.8,16,17.2,18.4,19.6,20.8,22,23.2,26,28.6,31.2],"events":[{"at":11.6,"set":{"menu":"plain"}},{"at":25,"set":{"menu":"kothu"}}]}
{"scene":"6","loop":24,"hooks":3,"blue":true,"menu":"plain","pack":true,"hand":false,"arr":[1.1,2.25,3.4,4.55,5.7,6.85,8,9.15,10.3,11.45,12.6,13.75,14.9,16.05,17.2,18.35,19.5,20.65,21.8,22.95]}
{"scene":"7","loop":28,"hooks":3,"blue":true,"menu":"plain","pack":true,"hand":true,"arr":[1.1,2.25,3.4,4.55,5.7,6.85,8,9.15,10.3,11.45,12.6,13.75,14.9,16.05,17.2,18.35,19.5,20.65,21.8,22.95,24.1,25.25,26.4]}
{"scene":"8","loop":32,"hooks":3,"blue":true,"menu":"plain","start":[{"age":2.1},{"age":1.35},{"age":0.6}],"arr":[1.15,1.9,2.65,3.4,4.15,4.9,5.65,6.4,7.15,7.9,8.65,9.4,10.15,10.9,11.65,12.4,13.15,13.9,14.65,15.4,16.15,16.9,17.65,18.4,19.15,19.9,20.65,21.4,22.15,22.9,23.65,24.4,25.15,25.9,26.65,27.4,28.15,28.9,29.65,30.4,31.15],"events":[{"at":14.2,"set":{"nCooks":2}}]}
{"scene":"9","loop":44,"hooks":3,"blue":true,"arr":[1,3.6,6.2,8.8,9.55,10.3,11.05,11.8,12.55,13.3,14.05,14.8,15.55,16.3,17.05,17.8,{"t":18.55,"kind":"nurse"},19.3,20.05,20.8,21.55,22.3,23.05,23.8,24.55,{"t":25.3,"kind":"nurse"},26.05,26.8,27.55,28.3,32,34.6,37.2,39.8],"events":[{"at":9.9,"set":{"menu":"plain"}},{"at":31,"set":{"menu":"kothu"}}]}
{"scene":"fullG","loop":33,"hooks":3,"arr":[1,1.8,2.6,3.4,11,11.8,12.6,13.4,21,21.8,22.6,23.4]}
{"scene":"fullB","loop":34,"hooks":3,"slow":2,"arr":[1,2.2,3.4,4.6,5.8,7,8.2,9.4,10.6,11.8,13,14.2,15.4,16.6,17.8,19,20.2,21.4,22.6,23.8,25,26.2,27.4,28.6,29.8,31,32.2]}
{"scene":"oldG","loop":36,"old":10,"arr":[1,2.8,4.2,7.4,10,13,16,19,22,25,28,31],"events":[{"at":2,"set":{"pause":true}},{"at":16.8,"set":{"pause":false}}]}
{"scene":"oldB","loop":34,"old":10,"arr":[0.6,1.8,3,4.2,5.4,6.6,7.8,9,10.2,11.4,12.6,13.8,15,16.2,17.4,18.6,19.8,21,22.2,23.4,24.6,25.8,27,28.2,29.4,30.6,31.8,33],"start":[{"age":5.4},{"age":4.2},{"age":3},{"age":1.8},{"age":0.6}]}
{"scene":"vipG","loop":34,"hooks":3,"blue":true,"arr":[1,2.2,3.4,4.6,{"t":5.8,"kind":"nurse"},7,8.2,9.4,10.6,11.8,13,14.2,{"t":15.4,"kind":"nurse"},16.6,17.8,19,20.2,21.4,22.6,{"t":23.8,"kind":"nurse"},25,26.2,27.4,28.6,{"t":29.8,"kind":"nurse"},31,32.2]}
{"scene":"vipB","loop":34,"hooks":3,"blue":true,"arr":[{"t":1,"claim":true},{"t":2.2,"claim":true},{"t":3.4,"claim":true},{"t":4.6,"claim":true},{"t":5.8,"claim":true},{"t":7,"claim":true},{"t":8.2,"claim":true},{"t":9.4,"claim":true},{"t":10.6,"claim":true},{"t":11.8,"claim":true},{"t":13,"kind":"nurse"},{"t":14.2,"claim":true},{"t":15.4,"claim":true},{"t":16.6,"claim":true},{"t":17.8,"claim":true},{"t":19,"kind":"nurse"},{"t":20.2,"claim":true},{"t":21.4,"claim":true},{"t":22.6,"claim":true},{"t":23.8,"claim":true},{"t":25,"claim":true},{"t":26.2,"claim":true},{"t":27.4,"kind":"nurse"},{"t":28.6,"claim":true},{"t":29.8,"claim":true},{"t":31,"claim":true},{"t":32.2,"claim":true}]}
{"scene":"feelG","loop":40,"hooks":3,"feel":1,"arr":[1.45,2.65,3.85,5.05,6.25,7.45,8.65,9.85,11.05,12.25,13.45,14.65,15.85,17.05,18.25,19.45,20.65,21.85,23.05,24.25,25.45,26.65,27.85,29.05,30.25,31.45,32.65,33.85,35.05,36.25,37.45,38.65],"events":[{"at":12,"set":{"slow":1.35}},{"at":18,"set":{"slow":1.7}},{"at":28,"set":{"slow":1}}]}
{"scene":"feelB","loop":36,"hooks":3,"feel":2,"arr":[1.35,3.4,{"t":5.45,"long":5},7.5,9.55,11.6,13.65,15.7,17.75,{"t":19.8,"long":5},21.85,23.9,25.95,28,30.05,32.1,34.15]}
{"scene":"feelBx","loop":36,"hooks":3,"arr":[1.35,3.4,{"t":5.45,"long":5},7.5,9.55,11.6,13.65,15.7,17.75,{"t":19.8,"long":5},21.85,23.9,25.95,28,30.05,32.1,34.15]}
{"scene":"simpleG","loop":26,"hooks":3,"menu":"plain","arr":[1,2.2,3.4,4.6,5.8,7,8.2,9.4,10.6,11.8,13,14.2,15.4,16.6,17.8,19,20.2,21.4,22.6,23.8,25]}
{"scene":"simpleB","loop":26,"hooks":3,"menu":"plain","arr":[1,2.2,{"t":3.4,"want":"kothu"},4.6,5.8,{"t":7,"want":"kothu"},8.2,9.4,{"t":10.6,"want":"kothu"},11.8,13,{"t":14.2,"want":"kothu"},15.4,16.6,{"t":17.8,"want":"kothu"},19,20.2,{"t":21.4,"want":"kothu"},22.6,23.8,{"t":25,"want":"kothu"}]}
{"scene":"stopG","loop":36,"hooks":3,"menu":"plain","pack":true,"hand":true,"packTime":0.8,"arr":[1,2.3,3.6,4.9,6.2,7.5,8.8,10.1,11.4,12.7,14,15.3,16.6,17.9,19.2,20.5,21.8,23.1,24.4,25.7,27,28.3,29.6,30.9,32.2,33.5,34.8],"events":[{"at":10.1,"set":{"packSlow":3.75}},{"at":21.1,"set":{"packSlow":1}}]}
{"scene":"stopB","loop":32,"hooks":3,"menu":"plain","pack":true,"hand":true,"packTime":3,"arr":[1,{"t":2.1,"eat":true},3.2,{"t":4.3,"eat":true},5.4,{"t":6.5,"eat":true},7.6,{"t":8.7,"eat":true},9.8,{"t":10.9,"eat":true},12,{"t":13.1,"eat":true},14.2,{"t":15.3,"eat":true},16.4,{"t":17.5,"eat":true},18.6,{"t":19.7,"eat":true},20.8,{"t":21.9,"eat":true},23,{"t":24.1,"eat":true},25.2,{"t":26.3,"eat":true},27.4,{"t":28.5,"eat":true},29.6,{"t":30.7,"eat":true}]}
{"scene":"askG","loop":28,"hooks":3,"menu":"plain","pack":true,"credits":2,"fly":0.5,"arr":[1,2.2,3.4,4.6,5.8,7,8.2,9.4,10.6,11.8,13,14.2,15.4,16.6,17.8,19,20.2,21.4,22.6,23.8,25,26.2]}
{"scene":"askB","loop":28,"hooks":3,"menu":"plain","pack":true,"credits":1,"fly":1.8,"arr":[1,2.8,4.6,6.4,8.2,10,11.8,13.6,15.4,17.2,19,20.8,22.6,24.4,26.2]}
{"scene":"latestG","loop":30,"hooks":3,"board":true,"arr":[1,3.6,6.2,8.8,10,11.2,12.4,13.6,14.8,16,20.6,23.2,25.8,28.4]}
{"scene":"latestB","loop":28,"newest":true,"arr":[1,2.2,3.4,4.6,5.8,7,8.2,9.4,10.6,11.8,13,14.2,15.4,16.6,17.8,19,20.2,21.4,22.6,23.8,25,26.2]}
{"scene":"askBx","loop":28,"hooks":3,"menu":"plain","pack":true,"credits":2,"fly":0.5,"arr":[1,2.8,4.6,6.4,8.2,10,11.8,13.6,15.4,17.2,19,20.8,22.6,24.4,26.2]}
```

### geo.mjs
```js
import {Sim} from './sim.mjs';import {S} from './scenes.mjs';import fs from 'fs'
const W=JSON.parse(fs.readFileSync('w.json'));const mx=(...ks)=>Math.max(...ks)
export const P={
 phone:{W:380,H:460,corner:[282,0,380,121],pitch:30,rail0:8,sw:26,sh:22,railY:26,row2:52,blueX:248,labY:[6,20],blueLab:[278,52,66],menu:[8,52,118,74],bub:[82,104],
  f:32,n:120,b:190,q:314,staffW:32,staff:[126,176],pan:[176,200],panW:44,name:[203,219],table:[236,260],tw:22,colN:152,colB:221,colC:158,colQ:360,shelfY:238,pick:[356,332,308,284],cold:[60,226,146,250],fall:[236,226,282,250],pl:22,wait:[237,126,281,148],credY:114,basin:[222,104,258,124],holder:[206,104,222,124],board:[224,126,288,172]},
 wide:{W:860,H:480,corner:[762,0,860,121],pitch:40,rail0:30,sw:32,sh:24,railY:28,row2:60,blueX:400,labY:[8,22],blueLab:[440,60,74],menu:[30,60,150,84],bub:[92,114],
  f:60,n:270,b:430,q:700,staffW:38,staff:[138,190],pan:[190,216],panW:54,name:[219,235],table:[540,580],tw:28,colN:330,colB:480,colC:380,colQ:760,shelfY:252,pick:[800,766,732,698],cold:[180,240,290,264],fall:[536,240,612,264],pl:24,wait:[540,138,600,160],credY:124,basin:[510,112,556,134],holder:[560,112,580,134],board:[590,138,664,186]}}
const hit=(a,b)=>a[0]<b[2]-.01&&b[0]<a[2]-.01&&a[1]<b[3]-.01&&b[1]<a[3]-.01
for(const k of ['phone','wide']){const g=P[k];const R={}
 const c=(x,w,y)=>[x-w/2,y[0],x+w/2,y[1]]
 R.railLabel=[g.rail0,g.labY[0],g.rail0+42,g.labY[1]]
 for(let i=0;i<8;i++)R['hook'+i]=[g.rail0+i*g.pitch,g.railY-4,g.rail0+i*g.pitch+g.sw,g.railY+g.sh]
 R.blue=[g.blueX,g.railY-4,g.blueX+g.sw,g.railY+g.sh];R.blueLab=[g.blueLab[0]-54,g.blueLab[1],g.blueLab[0],g.blueLab[2]];R.menu=g.menu
 R.fb=[g.rail0,g.bub[0],g.rail0+121,g.bub[1]];R.bb=c(g.b,96,g.bub)
 for(const s of ['f','n','b','q'])R['staff '+s]=c(g[s],g.staffW,g.staff)
 for(const s of ['n','b'])R['pan '+s]=c(g[s],g.panW,g.pan)
 R['pack']=c(g.q,24,g.pan)
 g.table.forEach((x,i)=>R['table'+i]=[x,g.pan[0],x+g.tw,g.pan[0]+g.tw])
 R['name f']=c(g.f,50,g.name);R['name n']=c(g.n,51,g.name);R['name b']=c(g.b,40,g.name);R['name q']=c(g.q,57,g.name)
 R.wait=g.wait;const base=Object.entries(R);const bad=[]
 for(let i=0;i<base.length;i++){const [n,r]=base[i];if(r[0]<0||r[1]<0||r[2]>g.W||r[3]>g.H)bad.push('out '+n);if(hit(r,g.corner))bad.push('corner '+n);for(let j=i+1;j<base.length;j++)if(hit(r,base[j][1]))bad.push(n+' x '+base[j][0])}
 const rest=(o,ex=[])=>base.filter(([n])=>!ex.includes(n)).filter(([n,r])=>hit(o,r)).map(z=>z[0])
 // special things, each with what is there in its scene
 for(const [n,ex] of [['basin',[]],['holder',[]],['board',['table0','table1','wait']],['cold',[]],['fall',[]]])for(const h of rest(g[n],ex))bad.push(n+' x '+h)
 // paths
 const path=(n,pts,w,h,ex)=>{for(let i=0;i+1<pts.length;i++){const [a,b]=[pts[i],pts[i+1]];for(let u=0;u<=1.0001;u+=.02){const x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u,r=[x-w/2,y-h/2,x+w/2,y+h/2];if(r[2]>g.W||r[3]>g.H||r[0]<0||r[1]<0)bad.push(n+' out');if(hit(r,g.corner))bad.push(n+' corner');for(const h2 of rest(r,ex))bad.push(n+' x '+h2);if(n!=='N'&&n!=='B'&&n!=='C'&&0)1;if(hit(r,[0,(k==='phone'?256:266),g.W,g.H]))bad.push(n+' in lane 1')}}}
 const py=g.pan[0]+g.pl/2
 path('Nazeer plate',[[g.n,py],[g.colN,py],[g.colN,g.shelfY],[g.pick[0],g.shelfY]],g.pl,g.pl,['pan n'])
 path('Basha plate',[[g.b,py],[g.colB,py],[g.colB,g.shelfY],[g.pick[0],g.shelfY]],g.pl,g.pl,['pan b'])
 path('cold plate',[[g.b,py],[g.colC,py],[g.colC,g.shelfY],[g.cold[2]-11,g.shelfY]],g.pl,g.pl,['pan b'])
 path('to table',[[g.b,py],[g.table[1]+g.tw/2,py]],g.tw,g.tw,['pan b','table0','table1'])
 path('table to packer',[[g.table[0]+g.tw/2,py],[g.q,py]],g.tw,g.tw,['table0','table1','pack'])
 path('parcel',[[g.q,py],[g.colQ,py],[g.colQ,g.shelfY],[g.pick[0],g.shelfY]],g.pl,g.pl,['pack'])
 path('falls',[[g.table[1]+g.tw/2+0,py],[g.table[1]+g.tw/2,g.shelfY]],g.tw,g.tw,['table0','table1'])
 const e=g.credY;path('empty plate',[[g.q-24,g.staff[0]+40],[g.table[1]+3,g.staff[0]+24],[g.table[1]+3,e],[g.b-40,e],[g.b-40,g.pan[0]+6]],20,8,k==='phone'?['wait']:['wait'])
 path('note',[[g.f+18,e],[g.holder[0]+8,e]],16,18,[])
 console.log(k,bad.length?[...new Set(bad)]:'nothing overlaps')
}
```

Measured widths (`w.json`):
{"names":{"Fathima":50,"Basha":36,"Nazeer":43,"Iqbal":30,"Salim":34,"Entry":33,"Server":40,"Server 2":51,"Database":57,"Screen":41},"rail":{"Orders":42,"Queue":40,"Nurses":42,"Payment":54},"menu":{"Kothu parotta":86,"Only plain":62,"Full page":55,"Short page":68},"fathima":{"Sorry, full!":63,"503: busy":59,"Sorry, only plain":100,"Only short pages":105,"Sorry, too late!":91,"503: too late":78,"Nazeer, come!":85,"Start Server 2":86,"Sorry, slip is gone":109,"Request dropped":104},"basha":{"Gas is empty":79,"Stopped":51,"My arm hurts":84,"Slow now":59},"iqbal":{"Wait!":32,"Full, wait!":58,"Hard knots":67,"Slow now":59},"cold":{"Cold: 8":42,"Unused: 8":61,"Cold: 28":49,"Unused: 28":68},"board":{"12":13,"Waiting":48},"num":{"28":16,"108":22},"wash":{"Washing":52,"Slow way":58}}
