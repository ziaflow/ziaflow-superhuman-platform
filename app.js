import { createRun } from './workflow.js';

const key = 'ziaflow-client-operations-v1';
const $ = id => document.getElementById(id);
let runs = [];
let currentId = null;
try { const saved = JSON.parse(localStorage.getItem(key) || '[]'); if (Array.isArray(saved)) runs = saved; }
catch { $('error').textContent = 'Saved history could not be read. New runs will not overwrite it until storage is available.'; }
let storageAvailable = !$('error').textContent;
function save() {
  if (!storageAvailable) return;
  try { localStorage.setItem(key, JSON.stringify(runs)); }
  catch { storageAvailable = false; $('error').textContent = 'Unable to save history in this browser. Current session changes may be lost.'; }
}
function history() {
  $('history').replaceChildren();
  if (!runs.length) { const p = document.createElement('p'); p.textContent = 'No runs yet'; $('history').append(p); return; }
  for (const run of runs) {
    const button = document.createElement('button'); button.className = 'history-item' + (run.id === currentId ? ' selected' : '');
    const title = document.createElement('strong'); title.textContent = run.proposal.title;
    const detail = document.createElement('small'); detail.textContent = `${run.classification.type} · ${run.status}`;
    button.append(title, detail); button.addEventListener('click', () => show(run.id)); $('history').append(button);
  }
}
function show(id) {
  const run = runs.find(item => item.id === id); if (!run) return;
  $('context-source').value = 'manual'; contextMode();
  currentId = id; $('empty').hidden = true; $('result').hidden = false;
  $('request').value = run.request; $('context').value = run.context; $('source').value = run.source === 'Pasted request' ? '' : run.source;
  for (const [element, value] of Object.entries({ type: run.classification.type, priority: run.classification.priority, title: run.proposal.title, description: run.proposal.description, owner: run.proposal.owner, 'next-action': run.proposal.nextAction, references: run.proposal.references.join(' · '), reply: run.reply, 'run-id': run.id, timestamp: new Date(run.timestamp).toLocaleString(), 'evidence-source': run.source, 'evidence-status': run.status, 'decision-time': run.decisionTimestamp ? new Date(run.decisionTimestamp).toLocaleString() : 'Not yet decided', 'review-status': run.status })) $(element).textContent = value;
  $('missing').replaceChildren(...run.classification.missing.map(text => { const li = document.createElement('li'); li.textContent = text; return li; }));
  $('approve').disabled = $('reject').disabled = run.status !== 'Pending review';
  history();
}
$('request-form').addEventListener('submit', event => {
  event.preventDefault();
  if ($('context-source').value !== 'manual') { $('error').textContent = 'Select Manual to continue; Superhuman Docs retrieval is unavailable.'; return; }
  try {
    const run = createRun({ request: $('request').value, context: $('context').value, source: $('source').value });
    runs.unshift(run); save(); show(run.id);
  } catch (error) { $('error').textContent = error.message; }
});
function decide(status) {
  const run = runs.find(item => item.id === currentId);
  if (!run || run.status !== 'Pending review') return;
  run.status = status; run.decisionTimestamp = new Date().toISOString(); save(); show(run.id);
}
$('approve').addEventListener('click', () => decide('Approved locally'));
$('reject').addEventListener('click', () => decide('Rejected locally'));
function contextMode() { const manual = $('context-source').value === 'manual'; $('manual-context').hidden = !manual; $('docs-context').hidden = manual; if (storageAvailable) $('error').textContent = ''; }
$('context-source').addEventListener('change', contextMode);
$('sample').addEventListener('click', () => { $('context-source').value = 'manual'; contextMode(); $('request').value = 'Please update our website contact page with the new office hours by Friday.'; $('context').value = 'Synthetic project note: The contact page is managed by the web team. Confirm the new hours before making changes.'; $('source').value = 'Synthetic client email'; $('request').focus(); });
$('new-run').addEventListener('click', () => { $('request-form').reset(); contextMode(); currentId = null; $('empty').hidden = false; $('result').hidden = true; $('review-status').textContent = 'Awaiting request'; history(); $('request').focus(); });
history();
