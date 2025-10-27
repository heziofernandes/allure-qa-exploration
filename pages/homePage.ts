import { Locator, Page } from '@playwright/test';
import { BasePage } from './basePage';

export class HomePage extends BasePage {
  header: Locator;
  footer: Locator;
  navigationLinks: Locator;

  constructor(page: Page) {
    super(page);
    this.header = page.locator('header, nav, [role="banner"]');
    this.footer = page.locator('footer, [role="contentinfo"]');
    this.navigationLinks = page.locator('a');
  }

  async checkHeaderVisibility(): Promise<boolean> {
    try {
      const visible = await this.header.first().isVisible();
      console.log(`Header visible: ${visible}`);
      return visible;
    } catch (error) {
      console.warn('⚠️ Header not found:', error);
      return false;
    }
  }

  async checkFooterVisibility(): Promise<boolean> {
    try {
      const visible = await this.footer.first().isVisible();
      console.log(`Footer visible: ${visible}`);
      return visible;
    } catch (error) {
      console.warn('Footer not found:', error);
      return false;
    }
  }

  async getNavigationLinkTexts(): Promise<string[]> {
    return await this.navigationLinks.allTextContents();
  }

  async findNavigationLinkByText(text: string) {
    return this.page.locator(`a:has-text("${text}")`);
  }

  async isHeaderVisible(): Promise<boolean> {
    return this.checkHeaderVisibility();
  }

  async isFooterVisible(): Promise<boolean> {
    return this.checkFooterVisibility();
  }

  async getNavLinkTexts(): Promise<string[]> {
    return this.getNavigationLinkTexts();
  }

  async findNavLinkByText(text: string) {
    return this.findNavigationLinkByText(text);
  }
}
