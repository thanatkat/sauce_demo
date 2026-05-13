import { test as base, expect, type Page, type Locator } from '@playwright/test';
export class ProductPage {
  readonly page: Page;
  readonly productList: Locator;
  readonly productCard: Locator;
  readonly productName: Locator;
  readonly addToCartBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productList = page.locator('[data-test="inventory-list"]');
    this.productCard = page.locator('[data-test="inventory-item"]');
    this.productName = page.locator('data-test="inventory-item-name"');
    this.addToCartBtn = page.getByRole('button', { name: 'Add to cart' });
  }

  async addToCart(item: string){
    const isMatch = this.productCard
    .filter({ hasText: item })
    const count = await isMatch.count();

    for (let i = 0; i < count; i++) {
      await isMatch.nth(i).getByRole('button', { name: 'Add to cart' }).click();
    }
  };

  

  async addToCart2(items: string[]) {
    const cards = await this.productCard.count();
    const itemsLower = items.map(item => item.toLowerCase());

    for(let i = 0; i < cards; i++){
      const card = this.productCard.nth(i);
      const cardText = (await card.locator('[data-test="inventory-item-name"]').innerText()).toLowerCase();
      let isMatch = itemsLower.some(item => cardText.includes(item));

      if(isMatch) {
        await card.getByRole('button', { name: 'Add to cart' }).click();
      }
    }
  };

  async getMaxPrices() {
    const cards = await this.productCard.count();
    const maxNum:number[] = [];

    for (let i = 0; i < cards; i++) {
      const card = this.productCard.nth(i);
      const price = await card.locator('[data-test="inventory-item-price"]').innerText();
      const priceNum = parseFloat(price.replace("$",""));
      maxNum.push(priceNum);
    }

    const priceMax = Math.max(...maxNum);
    
    for (let i = 0; i < cards; i++) {
      const card = this.productCard.nth(i);
      const price = await card.locator('[data-test="inventory-item-price"]').innerText();
      const priceNum = parseFloat(price.replace("$",""));
      const name = await card.locator('[data-test="inventory-item-name"]').innerText();
      if(priceNum == priceMax) {
        console.log(name);
      }
    }
  }



}
