State: review problems
Round: 2

# File and object storage

Folder: `src/topics/object-storage/`. Words: `content.js` and `types.js`. The Builder adds every `sim:`, `labels` and `moods`.

## The story

Leela has a small art shop: children bring their paintings, she keeps them safe, and families come for a colour copy.
First she glues every painting into her register, which gets as thick as a table, and then each of her two rooms has its own cupboard, so the other room does not find the painting.
A shared cabinet with folders helps until it is full, and then the big storehouse across the road keeps every painting under a name, and the register keeps only a short line with that name.

Why it differs from the nearest topics: in "What is a database" and "SQL and NoSQL" the question is how small facts are written down. Here the thing is big and is kept as a whole. In
"Sharding" the question is which counter has the bag. Here all paintings lie in one place, and the question is what kind of place it is. "Replication" is only one step here (step 8), without lines or a main copy.
"CDN" is about copies near the people. Here there is one storehouse, and nobody keeps an old copy.

## People and places

| In the shop | In the computer | Notes |
|---|---|---|
| Room 1 and Room 2, each with one helper (Leela works in Room 1) | Server 1 and Server 2 | In step 1 there is only one room (one server). From step 2 on there are two. A sign at the door sends each person to the room that is free. In Computer view this is a small load balancer |
| The register on a stand, reached from both rooms | the database | Steps 1 to 9, and in the types where it is used. In step 1 with glued paintings, later with short lines |
| A painting: a small coloured picture that is easy to know (boat, elephant, kite, fish, peacock, flower) | a photo | The same picture in both views. In Computer view as a photo with a thin white edge. Never a grey box |
| A child with a painting in the hand | a request that saves a photo | The painting leaves the hand when it is given |
| A person with an empty hand, later with a copy | a request, later with its photo | **The painting always stays. The person gets a copy**, with a "copy" mark or a lighter edge. This is true in every scene |
| Cupboard in a room | the disk of one server | |
| Cabinet between the rooms, with drawers and folders | shared drive, file storage | |
| The storehouse across the road, with windows, shelves and workers | object storage | No drawers and no folders in the picture. In step 8 three buildings stand behind the windows, before that one wide house |
| A slip with a name, a time and a stamp | a presigned URL | |
| Coins (types group 2) | the bill | |

## Steps

| Step | The one new idea | In the shop, what moves | In the computer | True all the time |
|---|---|---|---|---|
| 1 | Big things make a small book heavy | One room. Children come one after another with a painting. The helper glues it in (slow), and the register on the stand gets thicker each time, until it is about as high as a person. A new week starts then: fade, and the loop begins again. Between them somebody wants a copy (slow). Grandpa comes with a small question ("Did Mala bring a painting?") and stands behind a painting. His answer takes only a moment ("Yes") | One server with one database. The database box grows. The small request waits behind a big photo | The register never gets thinner inside one loop. Each small question waits longer than its own answer takes. Nobody leaves, and never more than about 3 or 4 people wait: the thick register is the picture, not the line |
| 2 | A thing on one server is not on the other | The register is thin again: name and line. A painting is given in Room 1 and flies into the cupboard of Room 1. The next person for it comes to Room 2. The helper reads the register ("boat: yes"), opens the own cupboard, and it is not there | Two servers, each with its own disk. "Not found" | A painting is only ever in one cupboard. A person gets a copy only if the painting is in the cupboard of that room. In each 15 seconds some get a copy and some go home with nothing (about half and half). Nobody goes to the other room, because the helper looks only in the own cupboard. No line |
| 3 | One shared place with folders | The cabinet stands between the rooms. A helper opens a drawer (Class 3), a folder (Mala), and the painting is there. The path lights up piece by piece | One shared drive for both servers. The path `class3/mala/boat.jpg` is written while the folders open | Everybody gets the copy, in both rooms. A painting is only in the cabinet, never in a room |
| 4 | One cabinet has an end | It starts with only 2 or 3 empty places. They are filled, and the next children leave with the painting in the hand. After some seconds a bigger cabinet comes, and the helpers carry every painting into it. It is filled again, and again children leave. Then the loop starts again | "Full" on the drive, new photos fail, a bigger drive, moving, full again | No child finds a place while it is full. Children leave only while it is full. While the paintings are moved, people wait and nobody leaves. No painting is lost in the move. The full time is about half of the loop |
| 5 | Name in, name out: object storage | The helper crosses the road with a painting that has a name on it, gives it at a window, and a worker puts it on **any** free place and writes one line in the list of the storehouse ("boat-17: shelf 3"). When a name is said, that line lights up first and then the place. Three times in the loop a new shelf is added just before the last place is taken. A person asks in a room, the helper looks in the register, says "boat-17" at the window, and brings a copy | The server sends the photo with its key, the storage puts it anywhere and adds a line to its own list. A bucket is a frame with the name of the app | There is always at least one free place. Nobody leaves with nothing. No folder and no drawer is seen. The place of a painting has nothing to do with its name (boat-18 may stand far from boat-17). The register has one line for each painting, with the name and no place. The list of the storehouse has one line for each painting, with its place. No worker searches the shelves |
| 6 | An object is replaced as a whole | Mala's boat stands in front. Mala gets a copy, a sun is painted on it, and the helper carries the **whole** painting across again, name boat-17. It takes the front place, and the old one moves behind it and is still seen at the edge. Then two or three people ask for boat-17, one after another, and get the one with the sun. Then the loop starts again. Nothing else is added | The app changes its copy and sends the whole photo with the same key. Small marks "version 1" and "version 2" | Everybody who asks gets the newest one, the one in front at that moment. Nobody paints in the storehouse. The old one never goes away until the loop starts again. A whole painting is carried, never only a sun |
| 7 | A signed slip: people go straight there | First 8 to 10 seconds as in step 5: the helpers run across the road and back, and two or three people wait. Then "Slips" starts: the helper writes (short), the person walks across alone. The helpers stay in their rooms. Once in each loop a child gets a slip for a **new** painting, walks across with it and the painting, and a worker puts it on a free place. Once in each loop Ravi comes with a grey slip, the window shows "too old", he goes back, gets a new one, and then his copy | First the photos go through the server, then only the small link does. One phone also saves a new photo with such a link. Ravi's phone gets "refused" and asks again | Nobody at a window without a slip after the slips started. No old slip gets a copy. Each helper has a free hand after the change. Ravi always gets his copy in the end. Nobody leaves with nothing. The loop is short enough that the second part is at least two thirds of it |
| 8 | Many copies inside, so a loss is no loss | Three buildings. A painting comes in, three copies go to the three buildings, and only then "Done" is shown. Then mice run into Building 2 and its shelves get empty. People still come and get copies from 1 or 3. After some seconds the paintings come back from the other two. New paintings are brought only while all three buildings are whole (by day, before the mice and after the repair) | Three data centres. "Saved" only after the third one. The disks in Data centre 2 turn red | "Done" is never shown before all three buildings have the copy. Every person gets a copy, also while Building 2 is empty. No copy comes from Building 2 while it is empty. No new painting comes in while Building 2 is empty or is being filled |
| 9 | Where you meet it | Children's Day: many people, short slips, four or more windows, a stream across the road. New paintings come in, the shelves grow. The register gets only thin lines | Many phones with a link, big files (photo, PDF, video) straight from the storage | Nobody leaves. Nobody waits longer than a few seconds. No painting goes into a room any more, only a slip comes out. Always a free place |

The parts fit together: steps 5 and 6 are with helpers who carry, step 7 says why that ends, and step 9 uses the slips. New paintings also go across with a slip in step 9, as step 7 shows and says.
In step 6 the helper carries, because the slips come later.
In step 4 the cabinet is one piece of furniture of Leela (one file server of the team). The types section says that some shared drives in the cloud grow by themselves.

## Types

Group 1, "How do you want to use it?". Group 2, "How often do you need it?".
Left out on purpose: how many buildings keep the copies (one zone, three zones, another region), because that is the topic "Replication", and step 8 shows the usual case. Azure also has a "cold" tier
between cool and archive. It is the same idea as cool, with a lower rent and a higher fee.

| Type and day | The one idea | What moves (in the computer: the same with servers and photos) | True all the time |
|---|---|---|---|
| `block` good | One small part is changed, in the own room | Room 1, a cupboard with about 16 small boxes with numbers, each with one page. Notes come one after another ("change line 40"), one box opens, the page is changed, it closes. No walk | Never more than one box is open. All other boxes stay shut. No wait of more than about 1 second. Nobody leaves |
| `block` bad | The disk belongs to one server, so that one does the work for both | People come to both rooms in turn. There is a wall between Room 2 and the boxes. For each question in Room 2 the helper asks at Room 1, that helper opens a box and answers, and the answer goes back. Too many people come for one helper with the boxes | No box is ever opened from Room 2. People in both rooms do get answers. After the start the helper of Room 1 never rests, both lines grow, and some leave from both |
| `file` good | Shared, and changed right there | The folder "Show" with one list. Helper 1 opens it, one line is added, back. Helper 2 opens it and sees the line (it lights up). Then the other way round | The list is only in one hand at a time. Each helper sees all lines that were written before. The list grows only by one line at a time. Nobody leaves |
| `file` bad | Deep folders and only one cabinet | Many people. For each copy three things open one after another: drawer, folder, small folder. Both helpers want the one cabinet | After the start the cabinet is never free. For every copy three things are opened. The line is long and some leave |
| `object` good | Any number, one look | Many children and many people, about four windows. New shelves appear. A name is said, one place lights up, a copy comes | Always a free place. Nobody leaves. One look for each copy |
| `object` bad | No small change | One very long picture (as wide as the storehouse). A dot waits, a copy of the whole picture comes out, gets one dot, and the whole picture goes in again and takes the place of the old one. New dots come faster | For each dot a whole picture moves out and in. The picture in the storehouse is always there, never an empty place. The number of waiting dots grows during the whole loop. Before there is no more room for them, the loop starts again. Nobody leaves |
| `hot` good | High rent, copies for no extra fee | A front shelf with this week's paintings, a stream of people. Coins for the rent come at the end of each "month" (a calendar page turns). One small coin with the mark "paper" ("data out") for each copy | Everybody gets a copy at once. A copy costs only the paper, never a fee |
| `hot` bad | Rent for nothing | The same shelf with old, dusty paintings. The calendar turns, the coins go, nobody comes | No person is seen at any time. The coins grow with each page |
| `cool` good | Low rent, small fee | A shelf further back. The calendar turns, few coins. Now and then one person, a copy at once, some coins for the fee. Beside it a thin mark "front shelf would cost" that is always higher | Each copy comes at once. The coins are always fewer than the mark, after the first month |
| `cool` bad | A crowd makes the fee big | The same shelf and one old painting with a prize ribbon. A crowd, each copy costs. The coins climb over the mark "front shelf would cost" | Everybody gets a copy at once, nobody leaves. After about 10 seconds the coins are over the mark and stay there |
| `cold` good | Kept, not used | A cellar with closed boxes under the storehouse. The calendar turns by year, nearly no coins | Nobody comes, no box moves. The coins stay far below the mark of the front shelf |
| `cold` bad | It needs hours | Children with a sign "Competition today". A worker goes down, and comes up only after the child has gone. "Come tomorrow" | No child gets a painting. Every box comes up too late. |
| `rule` good | Age moves things | Three levels: front shelf, low rent, cellar. New paintings arrive on the front, the calendar turns, each one slides down when it is old enough. Leela sits and drinks tea | A painting only goes down, never up. New ones are always in front. The coins of each month stay about the same, although there are more and more paintings. Nobody touches it from outside |
| `rule` bad | The rule does not know the feast | The same levels. Many grandparents want paintings that are two years old. These are in the cellar. Two or three people want a new one and get it | Nobody gets a painting from the cellar. Everybody who wants a new one gets it. More than half go home with nothing |

Coins for the pictures (only the order must be right, never call them real prices): front shelf 3 for each painting and month, no fee. Low rent 1 for each painting and month, and a fee of 2 for each copy. Cellar 1 for ten paintings and month.
On every shelf each copy also costs 1 for the paper (the data that goes out). The mark "front shelf would cost" counts the same paper, so the comparison is fair.
`cool` bad in months: with more than one copy of each painting in a month the fee is more than the saved rent. That is also about right for the real prices.
In group 2 no register and no rooms are needed. Only the storehouse with its shelf, the calendar, the coins and the people.

## Try it yourself

Scene: Leela's shop with two rooms, the register, and the place that the learner chooses. It starts with the cupboards (disks).

| The learner can | What breaks | How to fix it |
|---|---|---|
| Three buttons: cupboard in each room, one cabinet, storehouse (server disks, shared drive, object storage) | Cupboards: about half of the people do not find the painting. Cabinet: with many people a line, and it gets full | Storehouse |
| Slider: people (requests) in 10 seconds | Cabinet: the line grows, some leave. Storehouse without slips: the helpers run and a line grows in the rooms | Storehouse with slips |
| Slider: new paintings (new photos) in 10 seconds | Cupboards and cabinet get full, children leave with their painting | Storehouse, it adds shelves |
| Switch, only for the storehouse: slips (signed links) on or off | Off, with many people: the helpers are busy with carrying | On |
| Button: let the mice in (break a disk) | Cupboards: everything in Room 1 is gone. Cabinet: everything is gone. Storehouse: Building 2 is empty for a moment and nothing is lost | Storehouse. The lost paintings do not come back. New ones come in, and a button "Start again" is good |

Live messages that are needed: all good; some do not find it, because it is in the other room; it is full; the line at the cabinet; the helpers are carrying all day (try slips); the mice ate the cupboard of Room 1 / the cabinet;
the mice are in Building 2, but nothing is lost; the lost paintings do not come back. The block type is shown as the cupboard in each room, the other two are `file` and `object`.
If the switch for the slips is hidden, no message may ask for it.

## Ideas for the code (the Builder decides)

- Backend ("Mainly used here"): `POST /photos` makes a key and answers with the key and a signed link for saving, `GET /photos/:key` answers with a signed link for reading. The database (a Map in the sample) keeps only key, name and type.
  Without packages: a signed link of its own, made with HMAC and an end time (`node:crypto`, `System.Security.Cryptography`), and the first note says that Amazon S3 and Azure do the same with their own SDK.
- Frontend ("Important part"): ask the server for the link, then `fetch(uploadUrl, { method: 'PUT', body: file })` straight to the storage, then show the image from the link. When the link is too old (403), ask for a new one.
- DevOps ("Important part"): Terraform (a bucket with versioning, public access blocked, and a lifecycle rule) and Kubernetes (a PersistentVolumeClaim `ReadWriteOnce` for a disk, `ReadWriteMany` for a shared drive).
  "Which type?" fits here: block, file, object, hot, cool, cold, rule.

## Facts

Read on the official page.

| Fact | Page |
|---|---|
| Storage has three main categories: block (a disk that is attached), file (NFS or SMB), object (HTTP API). Block storage divides data into blocks of equal size. | https://docs.aws.amazon.com/decision-guides/latest/storage-on-aws-how-to-choose/choosing-aws-storage-service.html |
| Large blobs in a relational database are named as a wrong match, and much unrelated data in one store causes contention and slow answers. | https://learn.microsoft.com/en-us/azure/architecture/antipatterns/monolithic-persistence/ |
| An object is a file and the metadata that describes it. A bucket is a container for objects. The key is the unique name of the object in the bucket. Any number of objects. | https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html |
| General purpose buckets are flat. Folders in the console are only a shared beginning of names. (Directory buckets are the exception, so the text says "no real folders" for this usual kind.) | https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-folders.html |
| Blob Storage: flat namespace, simple REST API, tiers. | https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/data-store-overview |
| S3 never adds partial objects, and the whole object must be sent again, even for a change of its metadata. | https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutObject.html |
| Exceptions: one can append in directory buckets, and Azure has append blobs and page blobs. So the text says "normally" and "a normal object". | https://docs.aws.amazon.com/AmazonS3/latest/userguide/directory-buckets-objects-append.html and https://learn.microsoft.com/en-us/rest/api/storageservices/understanding-block-blobs--append-blobs--and-page-blobs |
| After a successful save, every read gets the new object (strong consistency). | https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html |
| Versioning is off by default. With it, an overwrite makes a new version and the old one can be brought back. | https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html |
| A presigned URL works for a limited time, for reading or saving, and whoever has it can use it. | https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html |
| Direct access to the storage with a limited token takes the transfer away from the application. | https://learn.microsoft.com/en-us/azure/architecture/patterns/valet-key |
| S3 Standard keeps data on several devices in at least three Availability Zones, finds a lost copy and repairs it. | https://docs.aws.amazon.com/AmazonS3/latest/userguide/DataDurability.html |
| Zone-redundant storage: the write is successful only after all replicas in the three zones have it. If a zone is away, after all zones that are there. | https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy |
| A block volume is attached to a server and used like a local drive. | https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html |
| Some block volumes can be attached to several servers, but that needs special software (a cluster manager). So the text says "normally". | https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes-multi.html and https://learn.microsoft.com/en-us/azure/virtual-machines/disks-shared |
| `ReadWriteOnce` and `ReadWriteMany` in Kubernetes. | https://kubernetes.io/docs/concepts/storage/persistent-volumes/ |
| A shared file system can be mounted by many servers, and existing programs work without code changes. | https://learn.microsoft.com/en-us/azure/storage/files/storage-files-introduction |
| Amazon EFS grows and shrinks by itself. | https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html |
| Each file operation on EFS has a small extra delay over the network. | https://docs.aws.amazon.com/efs/latest/ug/performance-tips.html |
| Standard has no retrieval fee. Infrequent access: milliseconds, retrieval fee, at least 30 days, for data read about once a month. Archive: retrieval fee, 90 or 180 days, minutes to hours. Glacier Instant Retrieval answers at once. Standard is the default. | https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html |
| Each GB that goes out of the storage (to the internet or to another region) is charged, in every tier. Each read is a small charged operation too. | https://learn.microsoft.com/en-us/azure/storage/common/storage-plan-manage-costs and https://docs.aws.amazon.com/AmazonS3/latest/userguide/aws-usage-report-understand.html |
| Hot has the highest storage cost and the lowest access cost, cool the other way, archive is offline and can take up to 15 hours. Hot is the default of a new account. | https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview |
| Standard retrieval from the archive: 3 to 5 hours, or within 12 hours for Deep Archive. | https://docs.aws.amazon.com/AmazonS3/latest/userguide/restoring-objects-retrieval-options.html |
| Lifecycle rules move objects to cheaper classes some days after they were made, or delete them. | https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html |
| Rules can also look at the last access (Azure), and Intelligent-Tiering moves by use, for a small monitoring fee. | https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview and https://docs.aws.amazon.com/AmazonS3/latest/userguide/intelligent-tiering-overview.html |
| Not seen on an official page, because the price pages are blocked here: "keeping one photo on a shared drive usually costs more than in object storage", and that the fee of cool storage is more than the saved rent when each file is read more than about once a month. | general knowledge |

Things that are simpler than in real life, on purpose:
- A database does not always read a big photo to answer a small question. It is slow because both share the same disk, memory and network. So the small request waits **behind** a big one in the picture, it does not read through the photos.
- Real object storage often keeps parts of a file with extra check parts, not three full copies. The result is the same: one building can be lost.
- A database also writes a small note in its log for each change, not only the block with the row.
- Very big files are sent in several parts, but the object is still made as a whole.

## For the Builder

The Story checker said PASS in round 2 (11 problems in round 1, one wrong phrase in round 2, all fixed).
- Not confirmed on an official page, because the price pages are blocked here: a shared drive usually costs more per photo than object storage, when exactly cool storage becomes dearer than hot, and the extra fee for looking at the last use.

## Problems of the Final checker, round 1

: object-storage, round 1, version 75cb8ce535.
The review is in `/home/user/system-design-visualizer/reviews/object-storage.md`. Its WRONG rows are step 2, 3, 5, 6, 7, file bad and try it.

**Must fix**
1. **The register loses lines** (`Register` in `/home/user/system-design-visualizer/src/topics/object-storage/Stage.jsx`, `sim.lines.slice(-rows * cols)`). A phone draws only the last 4 lines and a laptop the last 8, with no sign that more exist. The words say there is a line for each painting. Seen at 320 and 360, in both views:
   - Step 2: "Ravi: kite" disappears when the fifth painting comes, but the kite is still in the cupboard.
   - Step 3: kite and fish have no line. 2 of 7 look-ups find no line to turn yellow.
   - Step 5: somebody gets boat-17 at about 19 s, but boat-17 is no longer in the register.
   - Step 7: 1 of 4 look-ups has no line.
   - File bad: elephant and kite are always missing. 4 of 12 look-ups have no line.
   - Steps 4, 8 and 9 also drop lines, but no look-up fails there. A laptop drops lines in steps 4, 5 and 9. The storehouse list drops its oldest names late in the loop. Fix all of these together.
2. **Step 6, Shop view, 320 and 360:** the name "Mala" is fully behind her wish bubble the whole time she waits (13 of 44 s). `Name` moves up only for kind `copy`, but Mala is kind `edit`.
3. **Try it, One cabinet, 1 person, mice:** for about 20 of the next 60 s the message says "it lies in the cupboard of the other room. Try one cabinet for both." This is false: the cabinet is already chosen and the mice ate the painting. The two cupboards also show it after the mice. `sim.js` returns `other` without checking the place or whether the painting is gone.
4. **Try it, Cupboard in each room, 1 to 3 people, 0 new paintings:** a green "So far everybody was sent to the right room" stands above "Went home with nothing 1". The number reaches 8 in a longer run.
5. **Try it, cabinet full, then new paintings set to 0:** a green message says "bring more paintings" while Free places is 0 and the "Full" sign is still in the picture.

**Small, fix with the others**
- Step 6, Computer view: the frame of the old picture cuts the bottom of the label "version 1".

**Judged fine**
- The flying copy passes over other paintings for less than a second and hides nothing the learner needs.
- All other steps and type days match their words. I found no mistake in the English, Tanglish, facts or code.

**How I looked:** all 26 check pictures were opened. The live page was scanned by script at 320, 360 and 1366 in both views, 44 s for each step and type day. I viewed samples of those screenshots, not every one. Try it was simulated with 144 settings, and problems 3, 4 and 5 were then seen on the live page at 1366 in Shop view.

**Last line of `npm run check -- object-storage`:** "NOT DONE. Fix everything above and run this again." Only the review row is NOT OK.

**Samples not run:** Angular, C#, Terraform and Kubernetes. They were read line by line against the official documentation. Node.js and JavaScript ran together as localhost copies and behaved as the notes say.

No server of mine is still running, and I changed no other project file.

## Problems of the Final checker, round 2

: object-storage, round 2, version 771b74f2f1.
All 6 problems of round 1 are fixed. Two smaller ones remain, both in "Try it yourself". They were probably there in round 1 and I missed them. All other rows of `/home/user/system-design-visualizer/reviews/object-storage.md` are OK.

**Must fix**
1. **Try it, One cabinet, full, at 320 and 360, both views:** the sign "Full" lies on the folder name "Devi" (`devi/`). Only "vi" can be read, for as long as the cabinet is full. At 1366 the name is free. The place is `Cabinet` in `/home/user/system-design-visualizer/src/topics/object-storage/Stage.jsx`, the line `{full && <Say ... y={title}`. `npm run check` does not look at this state. In step 4 the sign stands above the cabinet and hides nothing.
2. **Try it, Storehouse with slips, after "Let the mice in", Shop view:** the message `miceStore` says "The mice are in Building 2", but the mice leave the picture after 5 s and the paintings come back. The message stays 1.6 to 11 s longer, more with more paintings. I saw it live at 360 and 1366. Either change the words (for example "The mice ate everything in Building 2, but nothing is lost") or end the message when the mice leave. The Computer words "broke" stay true.

**Small, not a reason to fail**
- When the cabinet gets its last painting, "The cabinet is full" stands beside "Free places 1" for a moment, while the helper still carries that painting.

**Round 1 fixes, checked at 320, 360 and 1366 in both views**
- **Register and list:** steps 2, 3, 5, 6, 7, 8 and file bad show every line. Steps 4 and 9 say "+ N more", and so does the storehouse list when it is full. It is readable, and nothing lies on the words. By the code, a line that is looked up is always kept in view, and I saw such lines turn yellow.
- **Step 6:** "Mala" and "Grandma" stand above the bubble. "old" and "version 1" are free.
- **Messages:** `other` comes only with the two cupboards. "So far everybody was sent to the right room" never stands after somebody left with nothing. "Bring more paintings" never comes while the cabinet is full. The words of `other`, `fullRoom`, `gone`, `good`, `left` and `again` are right in both languages and views.

**How I looked**
- I opened all check pictures again except the two whole-page ones.
- A script scanned every step and type day live, 44 s each, at all three sizes in both views. I viewed samples of those screenshots.
- "Try it yourself" ran in 700 simulated runs with changes in the middle, and live at all three sizes in both views, with no browser errors.

**Last line of `npm run check -- object-storage`:** "NOT DONE. Fix everything above and run this again." Only the review row "try it" is NOT OK.

**Samples not run:** Angular, C#, Terraform and Kubernetes. They were only compared with the documentation. The samples and notes did not change since round 1, when Node.js and JavaScript ran on localhost, so I did not run those again.

I changed only the review file, and no server of mine is running.
