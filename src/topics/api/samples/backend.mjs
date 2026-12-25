import { createServer } from 'node:http';

const parcels = []; // hidden inside: no app can touch this list

function save({ address, pin }) {
  const parcel = { no: parcels.length + 1, address, pin, place: 'Salem' };
  parcels.push(parcel);
  return [201, { no: parcel.no, place: parcel.place }];
}
const missing = (what) => [400, { message: `The ${what} is missing` }];

// The board: these lines are the API.
const api = {
  'POST /api/v1/parcels': ({ body }) => (body.address ? save(body) : missing('address')),
  'POST /api/v2/parcels': ({ body }) => {
    if (!body.address) return missing('address');
    return body.pin ? save(body) : missing('PIN code');
  },
  'GET /api/parcels': ({ no }) => {
    const parcel = parcels[no - 1];
    if (!parcel) return [404, { message: 'No parcel has this number' }];
    return [200, { no: parcel.no, place: parcel.place }];
  },
  'GET /api/price': ({ query }) => {
    const kg = Number(query.get('kg'));
    return kg > 0 ? [200, { price: 30 + 15 * kg }] : missing('weight');
  },
  // One trip for everything: ask two APIs at the same time, and send one answer.
  'GET /api/all': async ({ query }) => {
    const [id, kg] = [Number(query.get('no')), Number(query.get('kg'))];
    if (!id || !kg) return missing('number or the weight');
    const paths = [`/parcels/${id}`, `/price?kg=${kg}`];
    const [parcel, cost] = await Promise.all(
      paths.map(async (path) => (await fetch(`http://localhost:3000/api${path}`)).json()),
    );
    return [200, { parcel, cost }];
  },
};

createServer(async (request, response) => {
  let text = '';
  for await (const part of request) text += part;

  let status = 404;
  let answer = { message: 'This is not on the board' };
  try {
    const url = new URL(`http://localhost${request.url}`);
    const [, path, no] = url.pathname.match(/^(.*?)(?:\/(\d+))?$/);
    const line = api[`${request.method} ${path}`];
    const body = JSON.parse(text || '{}') ?? {};
    if (line) [status, answer] = await line({ body, query: url.searchParams, no });
  } catch {
    [status, answer] = [400, { message: 'I cannot read this' }];
  }
  response.writeHead(status, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(answer));
}).listen(3000);
