export async function readDocs({ token, docId, pageId, tableId, fetcher = fetch, timeoutMs = 10000 }) {
  if (!token) throw new Error('Superhuman Docs token is not configured.');
  if (!/^[\w-]+$/.test(docId || '') || !/^[\w-]+$/.test(pageId || '') || !/^[\w-]+$/.test(tableId || '')) throw new Error('Configure valid document, page and table IDs.');
  const base = `https://coda.io/apis/v1/docs/${docId}/pages/${pageId}`;
  const signal = AbortSignal.timeout(timeoutMs);
  async function get(url) {
    let response;
    try { response = await fetcher(url, { headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' }, signal, redirect: 'error' }); }
    catch (error) { throw new Error(signal.aborted || error.name === 'TimeoutError' || error.name === 'AbortError' ? 'Superhuman Docs request timed out.' : 'Superhuman Docs could not be reached.'); }
    if (response.status === 401) throw new Error('Superhuman Docs authentication failed.');
    if (response.status === 403) throw new Error('Superhuman Docs access is forbidden.');
    if (response.status === 404) throw new Error('Superhuman Docs document or page was not found.');
    if (!response.ok) throw new Error('Superhuman Docs request failed.');
    try { return await response.json(); } catch { throw new Error('Superhuman Docs returned malformed data.'); }
  }
  const metadata = await get(base);
  if (!metadata || typeof metadata.name !== 'string' || !metadata.name.trim() || typeof metadata.browserLink !== 'string') throw new Error('Superhuman Docs returned malformed data.');
  let link; try { link = new URL(metadata.browserLink); } catch { throw new Error('Superhuman Docs returned malformed data.'); }
  if (link.protocol !== 'https:' || !['coda.io', 'docs.superhuman.com'].includes(link.hostname) || link.username || link.password || link.search || link.hash) throw new Error('Superhuman Docs returned malformed data.');
  const parts = []; let cursor;
  for (let i = 0; i < 10; i++) {
    const url = new URL(base + '/content');
    if (cursor) url.searchParams.set('pageToken', cursor);
    const data = await get(url.toString());
    if (!data || !Array.isArray(data.items) || (data.nextPageToken != null && typeof data.nextPageToken !== 'string')) throw new Error('Superhuman Docs returned malformed data.');
    for (const item of data.items) {
      if (!item || item.type !== 'line' || item.itemContent?.format !== 'plainText' || typeof item.itemContent.content !== 'string') throw new Error('This page contains unsupported content; use Manual context.');
      parts.push(item.itemContent.content);
    }
    if (parts.join('\n').length > 100000) throw new Error('Superhuman Docs page exceeds the size limit.');
    cursor = data.nextPageToken;
    if (!cursor) break;
    if (i === 9) throw new Error('Superhuman Docs page exceeds the retrieval limit.');
  }
  const tableBase = `https://coda.io/apis/v1/docs/${docId}/tables/${tableId}`;
  const table = await get(tableBase);
  if (!table || table.id !== tableId || typeof table.name !== 'string' || table.parent?.id !== pageId) throw new Error('Superhuman Docs table metadata is invalid or does not belong to the configured page.');
  async function list(path, params = {}) {
    const all = []; let token;
    for (let i = 0; i < 10; i++) {
      const url = new URL(tableBase + path);
      for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
      if (token) url.searchParams.set('pageToken', token);
      const data = await get(url.toString());
      if (!data || !Array.isArray(data.items) || (data.nextPageToken != null && typeof data.nextPageToken !== 'string')) throw new Error('Superhuman Docs returned malformed table data.');
      all.push(...data.items);
      if (all.length > 1000) throw new Error('Superhuman Docs table exceeds the retrieval limit.');
      token = data.nextPageToken;
      if (!token) return all;
    }
    throw new Error('Superhuman Docs table exceeds the retrieval limit.');
  }
  const columns = await list('/columns');
  if (columns.some(c => !c || typeof c.id !== 'string' || typeof c.name !== 'string') || new Set(columns.map(c => c.id)).size !== columns.length) throw new Error('Superhuman Docs returned malformed columns.');
  const rows = await list('/rows', { valueFormat: 'simpleWithArrays' });
  if (rows.some(r => !r || typeof r.id !== 'string' || !r.values || typeof r.values !== 'object' || Array.isArray(r.values) || Object.values(r.values).some(v => v !== null && !['string','number','boolean'].includes(typeof v) && !(Array.isArray(v) && v.every(x => x === null || ['string','number','boolean'].includes(typeof x)))))) throw new Error('Superhuman Docs returned malformed rows.');
  return { title: metadata.name, url: link.toString(), retrievedAt: new Date().toISOString(), docId, pageId, table: { id: tableId, name: table.name, columns: columns.map(({id,name,format}) => ({id,name,format})), rows: rows.map(({id,name,values}) => ({id,name,values})) }, content: parts.join('\n') };
}

