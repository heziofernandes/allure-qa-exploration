import { Page } from '@playwright/test';

export class BasePage {
  readonly page: Page;
  readonly baseUrl = 'https://www.alluresecurity.com';

  constructor(page: Page) {
    this.page = page;
  }

  async gotoHome() {
    await this.page.goto(this.baseUrl, { waitUntil: 'load' });
  }
}
