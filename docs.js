export async function readDocs({ token, docId, pageId, fetcher = fetch, timeoutMs = 10000 }) {
  if (!token) throw new Error('Superhuman Docs token is not configured.');
  if (!/^[\w-]+$/.test(docId || '') || !/^[\w-]+$/.test(pageId || '')) throw new Error('Configure valid document and page IDs.');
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
    if (!cursor) return { title: metadata.name, url: link.toString(), retrievedAt: new Date().toISOString(), content: parts.join('\n') };
  }
  throw new Error('Superhuman Docs page exceeds the retrieval limit.');
}

