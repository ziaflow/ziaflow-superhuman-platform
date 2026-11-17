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
      references: [source || 'Pasted request', ...(docs ? [`Superhuman Docs: ${docs.title} · ${docs.url} · Retrieved ${docs.retrievedAt}`] : context ? ['Manually supplied project context'] : [])],
    },
    reply: 'Hi,\n\nThanks for sending this over. We’ll review the details and follow up to confirm the scope and timing before moving forward.\n\nBest,\nThe ZiaFlow team',
  };
}
