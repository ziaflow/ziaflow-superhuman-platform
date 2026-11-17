const categories = [
  ['Website change', /\b(website|webpage|page|site|landing page)\b/i],
  ['Content request', /\b(content|blog|article|copy|seo)\b/i],
  ['Support issue', /\b(broken|error|bug|issue|not working|down)\b/i],
  ['Reporting', /\b(report|analytics|metrics|performance)\b/i],
];

export function classify(request, context) {
  const text = `${request} ${context}`;
  const type = categories.find(([, pattern]) => pattern.test(text))?.[0] ?? 'General request';
  const priority = /\b(urgent|asap|outage|down|critical)\b/i.test(request) ? 'High' : 'Normal';
  const missing = [];
  if (!/\b(by|deadline|due|before)\b|\b\d{4}-\d{2}-\d{2}\b/i.test(text)) missing.push('Deadline or desired timing');
  if (!context.trim()) missing.push('Relevant project context');
  missing.push('Confirm owner and scope');
  return { type, priority, missing };
}

export function createRun({ request, context, source, docs }, id = crypto.randomUUID(), now = new Date()) {
  request = request.trim(); context = context.trim(); source = source.trim();
  if (!request) throw new Error('Enter a client request to continue.');
  const classification = classify(request, context);
  const firstSentence = request.split(/[.!?\n]/)[0].trim().slice(0, 90);
  return {
    id, timestamp: now.toISOString(), request, context,
    source: source || 'Pasted request', classification, status: 'Pending review', ...(docs ? { docs } : {}),
    proposal: {
      title: firstSentence || classification.type,
      description: request,
      owner: 'Unassigned — confirm owner',
      nextAction: 'Review the request, confirm scope and timing, then assign an owner.',
      references: [source || 'Pasted request', ...(docs ? [`Superhuman Docs: ${docs.title} · ${docs.url} · Retrieved ${docs.retrievedAt} · Document ${docs.docId} · Page ${docs.pageId} · Table ${docs.tableId} · Rows ${docs.rowIds.join(', ')}`] : context ? ['Manually supplied project context'] : [])],
    },
    reply: 'Hi,\n\nThanks for sending this over. We’ll review the details and follow up to confirm the scope and timing before moving forward.\n\nBest,\nThe ZiaFlow team',
  };
}

export function assessTable(table, request, reference = new Date()) {
  const required = ['Status', 'Record Type', 'Owner', 'Next Action', 'Due Date', 'Acceptance Evidence'];
  const ids = Object.fromEntries(required.map(name => [name, table.columns.filter(c => c.name === name)]));
  const missing = required.filter(name => ids[name].length !== 1);
  if (missing.length) return `Unable to assess: missing or ambiguous columns: ${missing.join(', ')}.`;
  const value = (row, name) => row.values[ids[name][0].id] ?? '';
  const text = v => Array.isArray(v) ? v.join(', ') : String(v ?? '');
  const rowMatch = request.match(/\b(?:record|item)\s+([A-Z])\b|\b(?:mark|claim(?:ing)?)\s+([A-Z])\b|\b([A-Z])\s+is\b/i);
  const matches = rowMatch ? table.rows.filter(r => r.name?.trim().toLowerCase() === (rowMatch[1] || rowMatch[2] || rowMatch[3]).toLowerCase()) : [];
  const target = matches[0];
  if (rowMatch && matches.length !== 1) return 'Record not found or cannot be uniquely identified.';
  if (target) {
    const status = text(value(target, 'Status')); const evidence = text(value(target, 'Acceptance Evidence'));
    const due = text(value(target, 'Due Date'));
    if (/\b(complete|completed)\b/i.test(request) && (!evidence.trim() || !/^complete(?:d)?$/i.test(status))) return `Completion is not established: source status is ${status || 'missing'} and acceptance evidence is ${evidence.trim() ? 'present' : 'missing'}.`;
    const date = /^\d{4}-\d{2}-\d{2}(?:T.*)?$/.test(due) && !Number.isNaN(Date.parse(due)) ? due.slice(0, 10) : '';
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Phoenix', year: 'numeric', month: '2-digit', day: '2-digit' }).format(reference);
    return `Status: ${status || 'missing'}; Owner: ${text(value(target, 'Owner')) || 'missing'}; Next Action: ${text(value(target, 'Next Action')) || 'missing'}; Due Date: ${due || 'missing'}; ${date ? (date < today ? 'overdue' : 'not overdue') : 'overdue status unknown'}.`;
  }
  if (!/\b(readiness|ready for review)\b/i.test(request)) return '';
  const active = table.rows.filter(r => /^active$/i.test(text(value(r, 'Record Type')).trim()));
  const unknown = table.rows.filter(r => !['active','template'].includes(text(value(r, 'Record Type')).trim().toLowerCase()));
  const findings = active.flatMap(r => ['Owner', 'Next Action', 'Due Date'].filter(n => !text(value(r,n)).trim()).map(n => `${r.name || r.id}: ${n} missing`));
  for (const row of active) { const due = text(value(row, 'Due Date')); if (due && (!/^\d{4}-\d{2}-\d{2}(?:T.*)?$/.test(due) || Number.isNaN(Date.parse(due)))) findings.push(`${row.name || row.id}: invalid Due Date`); }
  if (!active.length) findings.push('no active records');
  if (unknown.length) findings.push(`${unknown.length} records have unknown type`);
  return findings.length ? `Not ready: ${findings.join('; ')}.` : 'Ready for review, zero findings.';
}
