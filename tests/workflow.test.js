import test from 'node:test';
import assert from 'node:assert/strict';
import { classify, createRun } from '../workflow.js';

test('classifies urgent request and identifies missing information', () => {
  const result = classify('The site is down, urgent!', '');
  assert.equal(result.type, 'Website change');
  assert.equal(result.priority, 'High');
  assert.ok(result.missing.includes('Relevant project context'));
  assert.ok(result.missing.includes('Deadline or desired timing'));
});
test('generates a traceable draft without assuming an owner', () => {
  const run = createRun({request: 'Update the website by Friday.', context: 'Synthetic notes', source: 'Synthetic email'}, 'run-1', new Date('2026-11-17T18:00:00Z'));
  assert.equal(run.id, 'run-1');
  assert.equal(run.timestamp, '2026-11-17T18:00:00.000Z');
  assert.equal(run.status, 'Pending review');
  assert.equal(run.proposal.owner, 'Unassigned — confirm owner');
  assert.deepEqual(run.proposal.references, ['Synthetic email', 'Manually supplied project context']);
  assert.ok(!run.classification.missing.includes('Relevant project context'));
  assert.match(run.reply, /confirm the scope and timing/);
});
test('rejects blank requests and does not fabricate specific classification', () => {
  assert.throws(() => createRun({request:'  ',context:'',source:''}, 'id', new Date()), /Enter a client request/);
  assert.equal(classify('Please help', '').type, 'General request');
});
