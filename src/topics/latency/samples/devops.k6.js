// Run it with: k6 run devops.k6.js
import http from 'k6/http';

export const options = {
  scenarios: {
    monday: {
      executor: 'constant-arrival-rate', // new requests come, even if the old ones are not done
      rate: 30, // 30 in one second. The server can do 40 at most. Try 50, and look at p95
      timeUnit: '1s',
      duration: '30s',
      preAllocatedVUs: 500, // how many can be waiting at the same time
    },
  },
  thresholds: {
    http_req_duration: ['p(95)<300'], // latency: 95 of 100 are ready in 300 ms
    http_reqs: ['rate>28'], // throughput: at least 28 in one second
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  http.post('http://localhost:3000/api/iron');
}
