import { test as base, expect, type Page, type Locator } from '@playwright/test';

export class CheckoutCompletePage {
  readonly page: Page;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.completeHeader = page.locator('[data-test="complete-header"]');
  }

  async verifyHeader() {
    const text = await this.completeHeader.innerText();
    await expect(text).toBe('Thank you for your order!');
  }

}
