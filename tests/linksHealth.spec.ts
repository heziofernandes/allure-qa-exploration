import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { headRequest } from '../helpers/httpHelper';

test('Health check of internal links', async ({ page }) => {
  const home = new HomePage(page);
  await home.gotoHome();

  const hrefs = await page.$$eval('a[href]', els => els.map(a => (a as HTMLAnchorElement).href));
  const internal = Array.from(new Set(hrefs)).filter(h => h.startsWith('https://www.alluresecurity.com'));

  const broken: string[] = [];
  for (const link of internal) {
    const res = await headRequest(link);
    if (!res.ok || (res.status >= 400)) broken.push(`${link} -> ${res.status}`);
  }

  expect(broken.length, `Broken links:\n${broken.join('\n')}`).toBe(0);

});
