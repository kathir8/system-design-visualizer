// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Important part',
    about: {
      en: 'The page asks the server only for a link. The photo itself goes from the page straight to the storage. So a big photo never makes the server slow.',
      ta: 'Page server kitta oru link mattum thaan kekkum. Photo page la irundhu neraa storage-ku pogum. So periya photo-naala server slow aagadhu.',
    },
    samples: [
      {
        name: 'JavaScript', file: 'frontend.js', comment: '//',
        notes: [
          { line: "await ask('/api/photos', {", en: 'First the page tells the server only the name. It gets a key and a signed link for saving.', ta: 'Mudhalla page server-ku peru mattum solludhu. Oru key-um, save panna oru signed link-um kidaikudhu.' },
          { line: "method: 'PUT'", en: 'The whole photo goes to the link. This is the only place where the big file travels.', ta: 'Muzhu photo-vum andha link-ku pogudhu. Periya file travel aagura ore edam idhu thaan.' },
          { line: 'img.onerror', en: 'A link works only for a short time. If the photo does not open, the page asks for one new link, like Ravi with the old slip.', ta: 'Oru link konja neram thaan vela seiyum. Photo open aagala na, page oru pudhu link kekkum, pazhaya slip-oda vandha Ravi maari.' },
        ],
      },
      {
        name: 'Angular', file: 'frontend.angular.ts', comment: '//',
        notes: [
          { line: 'switchMap(({ key, saveLink })', en: 'First comes the link, and then switchMap starts the second request, which saves the photo.', ta: 'Mudhalla link varudhu, apram switchMap rendaavadhu request-a aarambikudhu, adhu photo-va save pannum.' },
          { line: 'this.http.put(saveLink, file', en: 'The whole photo goes straight to the storage, not through the server of the app.', ta: 'Muzhu photo-vum neraa storage-ku pogudhu, app oda server vazhiya illa.' },
          { line: '(error)="again()"', en: 'When the photo does not open, the link may be too old. Then the component asks for one new link.', ta: 'Photo open aagala na, link pazhasa aagi irukalam. Appo component oru pudhu link kekkum.' },
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Mainly used here',
    about: {
      en: 'The server decides who may save and who may see a photo. It makes the key and the signed links, and the database keeps only one short line. For Amazon S3 or Azure Blob Storage, their own library makes these links for you.',
      ta: 'Yaaru photo save pannalam, yaaru paakalam nu server thaan mudivu pannum. Key-um signed link-um adhu thaan kudukkum, database la oru chinna line mattum irukum. Amazon S3, Azure Blob Storage use panna, avanga library-e indha link-a ready panni kudukkum.',
    },
    samples: [
      {
        name: 'Node.js', file: 'backend.mjs', comment: '//',
        notes: [
          { line: 'const storage = new Map()', en: 'This small box plays the storage, so that you can try the sample alone. Real storage, such as Amazon S3, checks its links in the same way.', ta: 'Sample-a thaniya try panna, indha chinna box storage maari nadikudhu. Amazon S3 maari unmaiyana storage-um link-a ippadi thaan check pannum.' },
          { line: '.update(`${method} ${key} ${until}`)', en: 'The sign is made from the action, the key and the end time. If somebody changes one of them, the sign does not fit any more.', ta: 'Enna seiyanum, endha key, evlo neram, idhu moonum serndhu thaan sign. Yaaravadhu onna maathina, sign set aagadhu.' },
          { line: '!isGood(method, second, searchParams)', en: 'Too old, or changed? Then the answer is 403, and nothing opens.', ta: 'Pazhasa, illana maathi irukaa? Appo badhil 403, edhuvum open aagadhu.' },
        ],
      },
      {
        name: 'C#', file: 'backend.cs', comment: '//',
        notes: [
          { line: 'var storage = new', en: 'This small box plays the storage, so that you can try the sample alone. In a real app the photos are in Amazon S3 or Azure Blob Storage.', ta: 'Sample-a thaniya try panna, indha chinna box storage maari nadikudhu. Unmaiyana app la photo ellam Amazon S3, illana Azure Blob Storage la irukum.' },
          { line: 'HMACSHA256.HashData(secret', en: 'The sign is made from the action, the key and the end time, together with a secret. Nobody can make it without the secret.', ta: 'Enna seiyanum, endha key, evlo neram, idhoda oru secret, ellam serndhu thaan sign. Secret illama yaaraalum idha uruvaaka mudiyadhu.' },
          { line: 'if (!IsGood("PUT", key, until, sign))', en: 'A link that is too old or was changed gets 403. A link for reading cannot save anything.', ta: 'Pazhaya link, illana maathina link-ku 403 thaan. Padika kudutha link-a vechu edhaiyum save panna mudiyadhu.' },
        ],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Important part',
    about: {
      en: 'Here you choose the kind of storage and its rules. The code of the app does not decide this.',
      ta: 'Endha vagai storage, adhuku enna rule nu inga thaan select pannuvom. App oda code idha mudivu pannadhu.',
    },
    samples: [
      {
        name: 'Terraform', comment: '#',
        variants: [
          {
            id: 'block', name: 'Small boxes in your own room', file: 'devops.terraform.block.tf',
            notes: [
              { line: 'availability_zone = data', en: 'The disk must be in the same zone as its server.', ta: 'Disk-um adhoda server-um ore zone la irukanum.' },
              { line: 'size              = 20', en: 'You say the size before, and you pay for all 20 GiB, also when it is empty.', ta: 'Size-a munnadiye sollanum. Kaaliya irundhaalum muzhu 20 GiB-kum kaasu kattanum.' },
              { line: 'instance_id = data', en: 'This connects the disk to one server. Only this server can use it.', ta: 'Idhu disk-a oru server oda connect pannudhu. Andha server mattum thaan adha use panna mudiyum.' },
            ],
          },
          {
            id: 'file', name: 'Drawers and folders for all', file: 'devops.terraform.file.tf',
            notes: [
              { line: 'resource "aws_efs_file_system"', en: 'One shared drive. There is no line for a size, because Amazon EFS grows by itself.', ta: 'Ore oru shared drive. Size-ku oru line kooda illa, yenna Amazon EFS thaanave valarum.' },
              { line: 'transition_to_ia', en: 'Files that nobody opened for 30 days move to a kind that costs less.', ta: '30 naal yaarum open pannadha file, selavu kammiyana vagaiku maarum.' },
              { line: 'for_each', en: 'One door in each network. So servers in every zone can open the same folders.', ta: 'Ovvoru network-kum oru vaasal. So endha zone la irukura server-um adhe folder-a open pannalam.' },
            ],
          },
          {
            id: 'object', name: 'Say the name, get it back', file: 'devops.terraform.object.tf',
            notes: [
              { line: 'bucket_prefix', en: 'Amazon S3 adds some letters after this, so that the name of the bucket is new.', ta: 'Bucket peru pudhusa irukanum nu, Amazon S3 idhuku apram konjam ezhuthu serkum.' },
              { line: 'status = "Enabled"', en: 'This turns on versioning. It is off by default. You also pay for the old photos that are kept.', ta: 'Idhu versioning-a on pannudhu. Default-a adhu off. Vechuruka pazhaya photo-kum kaasu kattanum.' },
              { line: 'block_public_policy', en: 'These four lines close the bucket for strangers. The signed links still work.', ta: 'Indha naalu line-um theriyaadhavangaluku bucket-a moodidum. Signed link ellam appavum vela seiyum.' },
            ],
          },
          {
            id: 'hot', name: 'On the front shelf', file: 'devops.terraform.hot.tf',
            notes: [
              { line: 'key           =', en: 'The name of the photo in the bucket.', ta: 'Bucket kulla andha photo oda peru.' },
              { line: 'source        =', en: 'The file on this computer that is sent there. It is sent as a whole.', ta: 'Indha computer la irukura file, idha thaan anga anuppurom. Muzhusa thaan pogum.' },
              { line: 'storage_class = "STANDARD"', en: 'Hot storage. You may leave this line out, because Amazon S3 takes this kind by default.', ta: 'Idhu hot storage. Indha line illanaalum paravala, Amazon S3 default-a indha vagai thaan eduthukum.' },
            ],
          },
          {
            id: 'cool', name: 'Low rent, a fee for each copy', file: 'devops.terraform.cool.tf',
            notes: [
              { line: 'key           =', en: 'The name stays the same in every kind of storage. The app does not need to change.', ta: 'Endha vagai storage-ku ponaalum peru adhe thaan. App-a maatha vendam.' },
              { line: 'source        =', en: 'One file with all photos of last year. It is read only now and then.', ta: 'Pona varusha photo ellam irukura oru file. Eppavaavadhu thaan padipanga.' },
              { line: 'storage_class = "STANDARD_IA"', en: 'IA means infrequent access, so it is not read often. It still comes at once, but each read has a fee.', ta: 'IA na infrequent access, adikadi padika maatanga nu artham. Udane varum, aana ovvoru thadava padikavum kaasu.' },
            ],
          },
          {
            id: 'cold', name: 'Deep in the cellar', file: 'devops.terraform.cold.tf',
            notes: [
              { line: 'key           =', en: 'You can still see the name in the bucket. But the file cannot be opened at once.', ta: 'Peru bucket la theriyum. Aana file-a udane open panna mudiyadhu.' },
              { line: 'source        =', en: 'Something that you must keep, and that nearly nobody will read.', ta: 'Kandippa vechirukanum, aana kitta thatta yaarum padika maatanga, andha maari oru file.' },
              { line: 'storage_class = "DEEP_ARCHIVE"', en: 'The cheapest kind. To read the file you first ask for it, and with the standard way it comes within 12 hours.', ta: 'Irukuradhulaye selavu kammiyana vagai. Padikanum na mudhalla kekanum, standard vazhi la 12 mani nerathukulla varum.' },
            ],
          },
          {
            id: 'rule', name: 'Old things move down by themselves', file: 'devops.terraform.rule.tf',
            notes: [
              { line: 'filter {}', en: 'The rule is for all photos in the bucket. But by default Amazon S3 does not move files smaller than 128 KB.', ta: 'Indha rule bucket la irukura ella photo-kum. Aana 128 KB-a vida chinna file-a Amazon S3 default-a maathadhu.' },
              { line: 'days          = 30', en: 'It counts the days since the photo was saved. It does not look at how often people open it.', ta: 'Photo save aagi ethana naal nu thaan ennum. Evlo adikadi open pannuranga nu paakadhu.' },
              { line: 'storage_class = "DEEP_ARCHIVE"', en: 'After one year the photo goes to the archive. From then on it takes hours to get it back.', ta: 'Oru varushathuku apram photo archive-ku poidum. Adhuku apram thirumba edukka sila mani neram aagum.' },
            ],
          },
        ],
      },
      {
        name: 'Kubernetes', file: 'devops.kubernetes.yaml', comment: '#',
        notes: [
          { line: '- ReadWriteOnce', en: 'Block storage. The disk can be connected to one node at a time, so to one machine.', ta: 'Idhu block storage. Indha disk-a oru nerathula oru node, adhavadhu oru machine oda mattum thaan connect panna mudiyum.' },
          { line: '- ReadWriteMany', en: 'File storage. Many machines can read and write here together. Your cluster needs a shared drive that can do this.', ta: 'Idhu file storage. Neraya machine onna padikalam, ezhudhalam. Adhuku etha oru shared drive un cluster la irukanum.' },
          { line: 'mountPath: /photos', en: 'The app sees a normal folder. Object storage is different: the app calls it over the network with a key.', ta: 'App-ku idhu saadharana folder maari theriyum. Object storage apdi illa: app adha network vazhiya oru key solli koopidum.' },
        ],
      },
    ],
  },
]
