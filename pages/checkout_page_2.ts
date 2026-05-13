import { test as base, expect, type Page, type Locator } from '@playwright/test';

export class CheckoutStep2Page {
  readonly page: Page;
  readonly productCard: Locator;
  readonly totalPrice: Locator;
  readonly priceTax: Locator;
  readonly finishBtn: Locator;
  prices:number[] = [];

  constructor(page: Page) {
    this.page = page;
    this.productCard = page.locator('[data-test="inventory-item"]');
    this.totalPrice = page.locator('[data-test="subtotal-label"]');
    this.priceTax = page.locator('[data-test="total-label"]');
    this.finishBtn = page.getByRole('button', { name: 'Finish' });
  }

  async verifyProduct(items: string[]) {
    const cards = await this.productCard.count();
    const itemsLower = items.map(item => item.toLowerCase());

    for (let i = 0; i < cards; i++) {
      const card = this.productCard.nth(i);
      const cardText = (await card.locator('[data-test="inventory-item-name"]').innerText()).toLowerCase();
      const isMatch = itemsLower.some(item => cardText.includes(item));
      
      expect(isMatch).toBe(true);
    }
  };

  async getProductsPrice() {
    const cards = await this.productCard.count();
    
    for (let i = 0; i < cards; i++) {
      const card = this.productCard.nth(i);
      const price = await card.locator('[data-test="inventory-item-price"]').innerText();
      const priceNum = parseFloat(price.replace("$", "")); 
      this.prices.push(priceNum)
    }
  };


  async calTotalPrice() {
    const total = this.prices.reduce((sum, price) => sum + price, 0);
    return parseFloat(total.toFixed(2));
  };

  async getTotalPrice() {
    const price = await this.totalPrice.innerText();
    const total = parseFloat(price.replace("Item total: $", ""));
    return parseFloat(total.toFixed(2));
  };

  async equalPrice() {
    const calprice = await this.calTotalPrice();
    const totalPrice = await this.getTotalPrice();
    await expect(calprice).toEqual(totalPrice);
  };

  async getPriceWithTax() {
    const priceTax = await this.priceTax.innerText();
    const priceTaxNum = parseFloat(priceTax.replace("Total: $", ""));
    return parseFloat(priceTaxNum.toFixed(2));
  };

  async calPriceTax() {
    const calprice = await this.calTotalPrice();
    const tax = calprice * 0.08;
    return parseFloat((calprice + tax).toFixed(2));
  };

  async equalPriceTax() {
    const calPriceTax = await this.calPriceTax();
    const totalPriceTax = await this.getPriceWithTax();
    await expect(calPriceTax).toEqual(totalPriceTax);
  };
  

  async clickFinishBtn() {
    await this.finishBtn.click();
  };

}