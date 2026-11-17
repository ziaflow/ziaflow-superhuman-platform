import test from 'node:test';
import assert from 'node:assert/strict';
import { readDocs } from '../docs.js';
const config = { token: 'synthetic', docId: 'doc123', pageId: 'canvas-123' };
const meta = { name: 'Synthetic page', browserLink: 'https://docs.superhuman.com/d/_ddoc123/page_su123' };
const ok = body => ({ ok: true, status: 200, json: async () => body });
test('reads authenticated page content and follows bounded pagination', async () => {
  const calls = [];
  const fetcher = async (url, options) => { calls.push({ url, options }); return ok(calls.length === 1 ? meta : calls.length === 2 ? { items: [{ type: 'line', itemContent: { format: 'plainText', content: 'Synthetic note' } }], nextPageToken: 'next' } : { items: [{ type: 'line', itemContent: { format: 'plainText', content: 'Second note' } }] }); };
  const result = await readDocs({ ...config, fetcher });
  assert.equal(result.content, 'Synthetic note\nSecond note'); assert.equal(result.title, meta.name); assert.equal(calls.length, 3); assert.match(calls[2].url, /pageToken=next/); assert.equal(calls[0].options.headers.Authorization, 'Bearer synthetic'); assert.ok(!JSON.stringify(result).includes('Bearer synthetic'));
});
test('reports missing credential, auth failures, missing page and malformed data', async () => {
  await assert.rejects(readDocs({ ...config, token: '' }), /token is not configured/);
  for (const [status, pattern] of [[401,/authentication failed/],[403,/forbidden/],[404,/not found/]]) await assert.rejects(readDocs({ ...config, fetcher: async () => ({ ok: false, status }) }), pattern);
  await assert.rejects(readDocs({ ...config, fetcher: async () => ok({}) }), /malformed/);
  let n = 0; await assert.rejects(readDocs({ ...config, fetcher: async () => ok(++n === 1 ? meta : { items: [{}] }) }), /unsupported/);
});
test('reports timeout', async () => {
  const fetcher = async (_url, { signal }) => new Promise((_, reject) => signal.addEventListener('abort', () => reject(signal.reason)));
  await assert.rejects(readDocs({ ...config, fetcher, timeoutMs: 5 }), /timed out/);
});

