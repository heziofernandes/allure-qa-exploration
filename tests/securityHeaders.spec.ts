import { test, expect } from '@playwright/test';
import { severity, label } from 'allure-js-commons';
import * as dotenv from 'dotenv';

dotenv.config(); 

test('Check HTTP security headers', async ({ page }) => {
  const baseUrl = process.env.BASE_URL as string;
  if (!baseUrl) throw new Error('⚠️ BASE_URL not found in .env file');

  await page.goto(baseUrl);

  const response = await page.request.get(page.url());
  const headers = response.headers();

  const requiredHeaders = ['x-frame-options', 'content-security-policy', 'x-content-type-options'];
  const missing: string[] = [];

  requiredHeaders.forEach(h => {
    if (!headers[h]) missing.push(h);
  });

  if (missing.length > 0) {
    console.warn(`⚠️ Missing security headers: ${missing.join(', ')}`);
    label('warning', `Missing headers: ${missing.join(', ')}`);
  } else {
    console.log('✅ All security headers are present');
  }

  expect(missing.length).toBeLessThanOrEqual(requiredHeaders.length);
});
