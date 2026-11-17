// Requires playwright-core and a local Chromium executable; see README.
const { chromium } = require(process.env.PLAYWRIGHT_CORE_PATH || 'playwright-core');
const assert = require('node:assert/strict');
(async () => {
  const options = { headless: true };
  if (process.env.CHROMIUM_PATH) options.executablePath = process.env.CHROMIUM_PATH;
  const browser = await chromium.launch(options);
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(process.env.TEST_BASE_URL || 'http://127.0.0.1:4173');
    await page.locator('#context').fill('Synthetic manually supplied context');
    await page.locator('#context-source').selectOption('docs');
    await page.getByRole('status').filter({ hasText: /not configured/i }).waitFor();
    await page.locator('#request').fill('Synthetic request');
    await page.getByRole('button', { name: 'Generate proposal' }).click();
    assert.match(await page.locator('#error').textContent(), /Select Manual/);
    assert.equal(await page.locator('.history-item').count(), 0);
    await page.locator('#context-source').selectOption('manual');
    assert.equal(await page.locator('#context').inputValue(), 'Synthetic manually supplied context');
    await page.route('**/api/docs', route => route.fulfill({ json: { title: 'Synthetic page', url: 'https://docs.superhuman.com/d/_dsynthetic', retrievedAt: '2026-11-17T18:00:00Z', docId: 'doc123', pageId: 'section-123', table: {id:'grid-123', name:'Synthetic table', columns:[], rows:[]}, content: 'Synthetic report notes' } }));
    await page.locator('#context-source').selectOption('docs');
    await page.getByText('Retrieved from Superhuman Docs.').waitFor();
    await page.getByRole('button', { name: 'Generate proposal' }).click();
    assert.equal(await page.locator('#type').textContent(), 'Reporting');
    assert.match(await page.locator('#references').textContent(), /Synthetic page/);
    assert.equal(await page.locator('#context').inputValue(), 'Synthetic manually supplied context');
    assert.ok(!(await page.evaluate(() => localStorage.getItem('ziaflow-client-operations-v1'))).includes('Synthetic report notes'));
    await page.getByRole('button', { name: 'New request' }).click();
    await page.getByRole('button', { name: 'Use sample request' }).click();
    await page.getByRole('button', { name: 'Generate proposal' }).click();
    assert.equal(await page.locator('#type').textContent(), 'Website change');
    assert.equal(await page.locator('#review-status').textContent(), 'Pending review');
    await page.getByRole('button', { name: 'Approve locally' }).click();
    assert.equal(await page.locator('#review-status').textContent(), 'Approved locally');
    await page.reload();
    await page.locator('.history-item').first().click();
    assert.equal(await page.locator('#review-status').textContent(), 'Approved locally');
    assert.match(await page.locator('#request').inputValue(), /contact page/);
    await page.getByRole('button', { name: 'New request' }).click();
    await page.locator('#request').fill('Please help with a report.');
    await page.getByRole('button', { name: 'Generate proposal' }).click();
    await page.getByRole('button', { name: 'Reject', exact: true }).click();
    assert.equal(await page.locator('#review-status').textContent(), 'Rejected locally');
    assert.equal(await page.locator('.history-item').count(), 3);
    await page.setViewportSize({ width: 390, height: 844 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    console.log('Browser workflow passed: generation, approval, reload, history, rejection, mobile width.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
