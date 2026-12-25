// Where the concept is used, and which lines of each sample to look at.
// `line` is text from the sample file; the number badge appears on that line.
export const areas = [
  {
    id: 'frontend',
    name: 'Frontend',
    use: 'Small part',
    about: {
      en: 'Frontend code uses only names. The browser asks DNS by itself, and our code cannot even see it. If we want to know a number, our own server must look it up. That is what this code asks for.',
      ta: 'Frontend code la per mattum thaan use pannuvom. Browser adhuva DNS kitta kekkum, namma code-ku adhu theriyave theriyadhu. Oru number venum na, namma server thaan adha thedanum. Indha code adha thaan kekkudhu.',
    },
    samples: [
      {
        name: 'JavaScript', file: 'frontend.js', comment: '//',
        notes: [
          { line: 'await fetch(`/api/address', en: 'We send a name to our server, like the call to the desk in step 4.', ta: 'Oru per-a namma server-ku anuppurom, step 4 la desk-ku call pannadhu madhiri.' },
          { line: 'if (!response.ok)', en: 'The name has no number. Then we say so.', ta: 'Andha per-ku number illa. Appo adhaye solrom.' },
          { line: 'const { address }', en: 'The number comes back, such as 203.0.113.24.', ta: 'Number thirumba varudhu, 203.0.113.24 madhiri.' },
        ],
      },
      {
        name: 'Angular', file: 'frontend.angular.ts', comment: '//',
        notes: [
          { line: '(click)="find(name.value)"', en: 'You type a name and press the button.', ta: 'Nee oru per type panni, button-a press pannura.' },
          { line: "'/api/address', { params: { name } }", en: 'The same question to the same address. Angular writes the name into it safely.', ta: 'Adhe address-ku adhe kelvi. Angular andha per-a bathirama adhula ezhudhum.' },
          { line: 'problem.status === 404', en: '404 means that no number was found. Any other problem means that the server could not answer.', ta: '404 na, number kidaikala nu artham. Vera problem na, server-ala badhil solla mudiyala nu artham.' },
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    use: 'Important part',
    about: {
      en: 'A server looks up names too, each time it calls a database or another server by name. Usually this happens by itself. Here we do it by hand, so you can see it.',
      ta: 'Server-um per-a thedum, database-aiyo innoru server-aiyo per vechu koopidum bodhellam. Usual-a adhu thaanave nadakum. Inga unaku theriyanum nu naama kaiyala seiyurom.',
    },
    samples: [
      {
        name: 'Node.js', file: 'backend.mjs', comment: '//',
        notes: [
          { line: ".get('name')", en: 'The name that the frontend sent, such as example.com.', ta: 'Frontend anuppuna per, example.com madhiri.' },
          { line: 'await resolve4(name)', en: 'resolve4 asks DNS for the A records of this name. The 4 is for IPv4. There is also resolve6.', ta: 'resolve4 indha per-oda A record-a DNS kitta kekkum. 4 na IPv4. resolve6-um iruku.' },
          { line: 'address: addresses[0]', en: 'One name can have many numbers. We send back the first one.', ta: 'Ore per-ku niraya number irukalam. Naama mudhal number-a anuppurom.' },
        ],
      },
      {
        name: 'C#', file: 'backend.cs', comment: '//',
        notes: [
          { line: 'app.MapGet("/api/address"', en: 'When a name comes to this address, run this code.', ta: 'Indha address-ku oru per vandha, indha code-a run pannu.' },
          { line: 'await Dns.GetHostAddressesAsync(', en: 'This asks for the numbers of the name. InterNetwork means IPv4.', ta: 'Idhu andha per-oda number-ellam kekkum. InterNetwork na IPv4.' },
          { line: 'catch (Exception problem)', en: 'If there is no number or no answer, we say so. The server does not stop.', ta: 'Number illana, illana badhil varala na, adha solrom. Server nikkadhu.' },
        ],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    use: 'Mainly used here',
    about: {
      en: 'DevOps people keep the list of names. They choose the records and the TTL, and change them when a server moves.',
      ta: 'Per irukura list-a paathukuradhu DevOps la irukuravanga. Record, TTL ellam avanga thaan select pannuvanga, server maarina adha maathuvanga.',
    },
    samples: [
      {
        name: 'Terraform', file: 'devops.terraform.tf', comment: '#',
        notes: [
          { line: 'ttl     = 300', en: 'Others may keep this answer for 300 seconds, which is 5 minutes. Make it smaller before you move, as step 7 shows why.', ta: 'Indha badhil-a mathavanga 300 seconds, adhavadhu 5 nimisham vechukalam. Server maathura munnadi idha kammi pannu, yaen nu step 7 la paatha.' },
          { line: 'records = ["203.0.113.24"]', en: 'The number of the server. When the server moves, you change only this line.', ta: 'Server-oda number. Server maarina, indha line mattum maathina podhum.' },
          { line: 'type    = "CNAME"', en: 'www has no number of its own. It says “same as example.com”.', ta: 'www-ku sondha number illa. “example.com madhiriye” nu solludhu.' },
        ],
      },
      {
        name: 'Kubernetes', file: 'devops.kubernetes.yaml', comment: '#',
        notes: [
          { line: 'kind: Service', en: 'Copies of a server get dynamic addresses. A Service puts one steady address in front of them.', ta: 'Server copy ellathukum dynamic address. Service adhuku munnadi maaradha oru address-a vekkum.' },
          { line: 'name: address-server', en: 'This becomes a name in the DNS inside Kubernetes. Other programs there use the name, never a number.', ta: 'Idhu Kubernetes ulla irukura DNS la oru per aagidum. Anga irukura matha program per-a thaan use pannum, number-a illa.' },
          { line: 'targetPort: 3000', en: 'The name and the address bring you to the machine. The port, 3000, is the door of our program on it.', ta: 'Per-um address-um unna machine varaikum kootitu pogum. 3000 nu irukura port, adhula namma program-oda door.' },
        ],
      },
    ],
  },
]
