// node tests/places.test.mjs  (runs api/places.js against a fake Foursquare)
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const handler = createRequire(import.meta.url)('../api/places.js');
const call = async (query, headers = {}) => { let status = 200, body; await handler({ query, headers }, { status(s) { status = s; return this; }, json(b) { body = b; }, setHeader() { } }); return { status, body }; };

assert.equal((await call({ q: 'a' })).status, 400, 'short query refused');
assert.equal((await call({ q: 'lulu mall' }, { 'sec-fetch-site': 'cross-site' })).status, 403, 'other sites refused');
assert.equal((await call({ q: 'lulu mall' })).status, 503, 'no key set');
process.env.FSQ_KEY = 'test';
const seen = [];
globalThis.fetch = async (url, o) => { seen.push(url); return url.includes('places-api')
  ? { ok: true, status: 200, json: async () => ({ results: [{ name: 'Lulu Mall', latitude: 10.027, longitude: 76.308, location: { formatted_address: 'NH 66, Kochi', country: 'IN' } }, { name: 'no coords' }] }) }
  : { ok: false, status: 500 }; };
let r = await call({ q: 'lulu mall', lat: '10.02', lon: '76.30' }, { 'sec-fetch-site': 'same-origin' });
assert.deepEqual(r.body, [{ name: 'Lulu Mall', address: 'NH 66, Kochi, IN', lat: 10.027, lon: 76.308 }]);
assert.match(seen[0], /ll=10.02,76.3&radius/);
// old key style: the new API rejects it, the v3 one answers
globalThis.fetch = async (url) => url.includes('places-api') ? { ok: false, status: 401 }
  : { ok: true, status: 200, json: async () => ({ results: [{ name: 'Old Style', geocodes: { main: { latitude: 1, longitude: 2 } }, location: { formatted_address: 'X' } }] }) };
r = await call({ q: 'old style' });
assert.equal(r.body[0].name, 'Old Style');
globalThis.fetch = async () => { throw new Error('down'); };
assert.equal((await call({ q: 'lulu' })).status, 502);
console.log('places: all passed');
