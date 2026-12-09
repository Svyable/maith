// Run against the actual built comparison, not a development server.
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const require = createRequire(process.env.PLAYWRIGHT_PACKAGE_JSON);
const { chromium } = require('playwright');
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
const page = await context.newPage();
const errors = [];
const backendRequests = [];
page.on('pageerror', error => errors.push(error.message));
await context.route('**/*', route => {
  const url = new URL(route.request().url());
  if (url.hostname === '127.0.0.1' || url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') return route.continue();
  backendRequests.push(url.origin);
  return route.abort();
});
const origin = 'http://127.0.0.1:4173/maith/';
try {
  await page.goto(origin);
  await page.getByText('GitHub Pages comparison', { exact: false }).waitFor();
  await page.goto(origin + 'thinkers/asger-aaboe/');
  await page.getByRole('heading', { name: 'Asger Aaboe', exact: true }).waitFor();
  await page.reload();
  await page.getByRole('heading', { name: 'Asger Aaboe', exact: true }).waitFor();
  assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'noindex, nofollow');
  await page.getByRole('link', { name: 'Start Asger Aaboe challenge' }).click();
  await page.getByText(/What evidence was central|which fraction has a terminating expansion|after how many days do they next coincide/i).waitFor();
  assert.ok(page.url().includes('/maith/thinkers?thinker=asger-aaboe'));
  await page.goto(origin + 'auth/');
  await page.getByRole('heading', { name: 'Guest comparison' }).waitFor();
  assert.equal(await page.locator('input[type="password"]').count(), 0);
  assert.deepEqual(errors, []);
  assert.deepEqual(backendRequests, []);
  console.log('Mobile comparison smoke passed: home, deep-link refresh, guest quiz, auth isolation, noindex and no backend requests.');
} finally {
  await browser.close();
}
