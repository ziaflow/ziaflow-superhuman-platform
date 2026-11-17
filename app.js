import { createRun, assessTable } from './workflow.js';

const key = 'ziaflow-client-operations-v1';
const $ = id => document.getElementById(id);
let runs = [];
let currentId = null;
let docs = null;
let retrieval = 0;
try { const saved = JSON.parse(localStorage.getItem(key) || '[]'); if (Array.isArray(saved)) runs = saved; }
catch { $('error').textContent = 'Saved history could not be read. New runs will not overwrite it until storage is available.'; }
let storageAvailable = !$('error').textContent;
function save() {
  if (!storageAvailable) return;
  try { localStorage.setItem(key, JSON.stringify(runs.map(run => run.docs ? { ...run, context: '', assessment: '' } : run))); }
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
  retrieval++; docs = null; $('context-source').value = 'manual'; contextMode();
  currentId = id; $('empty').hidden = true; $('result').hidden = false;
  $('request').value = run.request; if (!run.docs) $('context').value = run.context; $('source').value = run.source === 'Pasted request' ? '' : run.source;
  for (const [element, value] of Object.entries({ type: run.classification.type, priority: run.classification.priority, title: run.proposal.title, description: run.proposal.description, owner: run.proposal.owner, 'next-action': run.proposal.nextAction, references: run.proposal.references.join(' · '), reply: run.reply, 'run-id': run.id, timestamp: new Date(run.timestamp).toLocaleString(), 'evidence-source': run.source, 'evidence-status': run.status, 'decision-time': run.decisionTimestamp ? new Date(run.decisionTimestamp).toLocaleString() : 'Not yet decided', 'review-status': run.status })) $(element).textContent = value;
  $('docs-assessment').textContent = run.assessment || (run.docs ? 'Retrieve the source again to reassess; table content is not saved in history.' : '');
  $('missing').replaceChildren(...run.classification.missing.map(text => { const li = document.createElement('li'); li.textContent = text; return li; }));
  $('approve').disabled = $('reject').disabled = run.status !== 'Pending review';
  history();
}
$('request-form').addEventListener('submit', event => {
  event.preventDefault();
  if ($('context-source').value === 'docs' && !docs) { $('error').textContent = 'Superhuman Docs is unavailable. Select Manual to continue.'; return; }
  try {
    const activeDocs = $('context-source').value === 'docs' ? docs : null;
    const run = createRun({ request: $('request').value, context: activeDocs ? activeDocs.content + '\n' + JSON.stringify(activeDocs.table.rows.map(row => row.values)) : $('context').value, source: $('source').value, docs: activeDocs ? { title: activeDocs.title, url: activeDocs.url, retrievedAt: activeDocs.retrievedAt, docId: activeDocs.docId, pageId: activeDocs.pageId, tableId: activeDocs.table.id, rowIds: activeDocs.table.rows.map(row => row.id) } : null });
    if (activeDocs) { run.assessment = assessTable(activeDocs.table, run.request); run.context = ''; }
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
async function loadDocs() {
  const id = ++retrieval; docs = null; $('docs-details').hidden = true; $('docs-status').textContent = 'Connecting to Superhuman Docs…';
  try {
    const response = await fetch('/api/docs'); const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Superhuman Docs retrieval failed.');
    if (typeof data.title !== 'string' || typeof data.url !== 'string' || typeof data.retrievedAt !== 'string' || typeof data.content !== 'string' || !data.table || !Array.isArray(data.table.columns) || !Array.isArray(data.table.rows)) throw new Error('Superhuman Docs returned malformed data.');
    if (id !== retrieval || $('context-source').value !== 'docs') return;
    docs = data; $('docs-title').textContent = data.title; $('docs-url').textContent = data.url; $('docs-time').textContent = `Retrieved: ${data.retrievedAt}`; $('docs-content').textContent = data.content + '\n\nTable: ' + data.table.name + '\n' + data.table.rows.map(row => `${row.name} (${row.id}): ` + data.table.columns.map(col => `${col.name}: ${JSON.stringify(row.values[col.id] ?? '')}`).join(' · ')).join('\n'); $('docs-details').hidden = false; $('docs-status').textContent = 'Retrieved from Superhuman Docs.';
  } catch (error) { if (id === retrieval) $('docs-status').textContent = error.message || 'Superhuman Docs retrieval failed.'; }
}
$('context-source').addEventListener('change', () => { contextMode(); if ($('context-source').value === 'docs') loadDocs(); else { retrieval++; docs = null; } });
$('sample').addEventListener('click', () => { retrieval++; docs = null; $('context-source').value = 'manual'; contextMode(); $('request').value = 'Please update our website contact page with the new office hours by Friday.'; $('context').value = 'Synthetic project note: The contact page is managed by the web team. Confirm the new hours before making changes.'; $('source').value = 'Synthetic client email'; $('request').focus(); });
$('new-run').addEventListener('click', () => { retrieval++; docs = null; $('request-form').reset(); contextMode(); currentId = null; $('empty').hidden = false; $('result').hidden = true; $('review-status').textContent = 'Awaiting request'; history(); $('request').focus(); });
history();
