import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';

test('Homepage: loading, title, performance and evidence', async ({ page }) => {
  const home = new HomePage(page);

  console.log('Accessing the homepage...');
  const start = Date.now();
  await home.gotoHome();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1500); 

  const loadTime = Date.now() - start;
  console.log(`⚡ Page load time: ${loadTime}ms`);

  expect(loadTime).toBeLessThan(8000);

  console.log('🔍 Checking page title...');
  await expect(page).toHaveTitle(/Online Brand Protection Services|Allure Security|Allure/i);

  console.log('Checking header and footer...');
  expect(await home.isHeaderVisible()).toBeTruthy();
  expect(await home.isFooterVisible()).toBeTruthy();

  console.log('Checking important links...');
  const importantLinks = ['Solutions', 'About', 'Blog', 'Contact'];
  const navTexts = await home.getNavLinkTexts();
  console.log('Links found:', navTexts);

  importantLinks.forEach(link =>
    expect(navTexts.join(' ')).toContain(link)
  );

  await page.screenshot({ path: 'report/homepage-final.png', fullPage: true });
  console.log('📸 Screenshot saved to report/homepage-final.png');
});
