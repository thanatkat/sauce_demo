import { test as base, expect, type Page, type Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly productCard: Locator;
  readonly checkOutBtn: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productCard = page.locator('[data-test="inventory-item"]');
    this.checkOutBtn = page.getByRole('button', { name: 'Checkout' });
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  async removeProduct(item: string){
      await this.productCard.filter({ hasText: item })
      .getByRole('button', { name: 'Remove' })
      .click();
  }

  async verifyProduct(items: string[]){
    const cards = await this.productCard.count();

    for (let i = cards - 1; i >= 0; i--) {
      const card = this.productCard.nth(i);
      const cardText = (await card.locator('[data-test="inventory-item-name"]').innerText());
      const isMatch = items.some(item => cardText.includes(item));
      
      if(!isMatch) {
        await card.getByRole('button', { name: 'Remove' }).click();
      }
    }
  }

  async clickCheckOutButton() {
    await this.checkOutBtn.click();
  }

  async clickCartIcon() {
    await this.cartLink.click();
  }

}
