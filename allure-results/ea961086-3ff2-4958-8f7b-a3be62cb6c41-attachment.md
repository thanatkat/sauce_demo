# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test-1.spec.ts >> @sauce E2E test >> should load the coffee menu page
- Location: tests/test-1.spec.ts:12:7

# Error details

```
TypeError: expect(sauce labs bolt t-shirt).toContain(flashlight,t-shirt) // indexOf

Matcher error: expected value must be a string if received value is a string

Expected has type:  array
Expected has value: ["flashlight", "t-shirt"]
Received has type:  string
Received has value: "sauce labs bolt t-shirt"
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e11]: Swag Labs
        - generic [ref=e14]: "2"
      - generic [ref=e16]: "Checkout: Overview"
    - generic [ref=e18]:
      - generic [ref=e19]:
        - generic [ref=e20]: QTY
        - generic [ref=e21]: Description
        - generic [ref=e22]:
          - generic [ref=e23]: "1"
          - generic [ref=e24]:
            - link "Sauce Labs Bolt T-Shirt" [ref=e25] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e26]: Sauce Labs Bolt T-Shirt
            - generic [ref=e27]: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.
            - generic [ref=e29]: $15.99
        - generic [ref=e30]:
          - generic [ref=e31]: "1"
          - generic [ref=e32]:
            - link "Test.allTheThings() T-Shirt (Red)" [ref=e33] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e34]: Test.allTheThings() T-Shirt (Red)
            - generic [ref=e35]: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.
            - generic [ref=e37]: $15.99
      - generic [ref=e38]:
        - generic [ref=e39]: "Payment Information:"
        - generic [ref=e40]: "SauceCard #31337"
        - generic [ref=e41]: "Shipping Information:"
        - generic [ref=e42]: Free Pony Express Delivery!
        - generic [ref=e43]: Price Total
        - generic [ref=e44]: "Item total: $31.98"
        - generic [ref=e45]: "Tax: $2.56"
        - generic [ref=e46]: "Total: $34.54"
        - generic [ref=e47]:
          - button "Go back Cancel" [ref=e48] [cursor=pointer]:
            - img "Go back" [ref=e49]
            - text: Cancel
          - button "Finish" [ref=e50] [cursor=pointer]
  - contentinfo [ref=e51]:
    - list [ref=e52]:
      - listitem [ref=e53]:
        - link "Twitter" [ref=e54] [cursor=pointer]:
          - /url: https://twitter.com/saucelabs
      - listitem [ref=e55]:
        - link "Facebook" [ref=e56] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e57]:
        - link "LinkedIn" [ref=e58] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e59]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | import { test as base, expect, type Page, type Locator } from '@playwright/test';
  2  | 
  3  | export class CheckoutStep2Page {
  4  |   readonly page: Page;
  5  |   readonly productCard: Locator;
  6  |   readonly totalPrice: Locator;
  7  |   readonly priceTax: Locator;
  8  |   readonly finishBtn: Locator;
  9  |   prices:number[] = [];
  10 | 
  11 |   constructor(page: Page) {
  12 |     this.page = page;
  13 |     this.productCard = page.locator('[data-test="inventory-item"]');
  14 |     this.totalPrice = page.locator('[data-test="subtotal-label"]');
  15 |     this.priceTax = page.locator('[data-test="total-label"]');
  16 |     this.finishBtn = page.getByRole('button', { name: 'Finish' });
  17 |   }
  18 | 
  19 |   async verifyProduct(items: string[]) {
  20 |     const cards = await this.productCard.count();
  21 |     const itemsLower = items.map(item => item.toLowerCase());
  22 | 
  23 |     for (let i = 0; i < cards; i++) {
  24 |       const card = this.productCard.nth(i);
  25 |       const name = (await card.locator('[data-test="inventory-item-name"]').innerText()).toLowerCase();
  26 |       const nameLower = name.toLowerCase();
> 27 |       expect(nameLower).toContain(itemsLower);
     |                         ^ TypeError: expect(sauce labs bolt t-shirt).toContain(flashlight,t-shirt) // indexOf
  28 |     }
  29 |   };
  30 | 
  31 |   async getProductsPrice() {
  32 |     const cards = await this.productCard.count();
  33 |     
  34 |     for (let i = 0; i < cards; i++) {
  35 |       const card = this.productCard.nth(i);
  36 |       const price = await card.locator('[data-test="inventory-item-price"]').innerText();
  37 |       const priceNum = parseFloat(price.replace("$", "")); 
  38 |       this.prices.push(priceNum)
  39 |     }
  40 |   };
  41 | 
  42 | 
  43 |   async calTotalPrice() {
  44 |     const total = this.prices.reduce((sum, price) => sum + price, 0);
  45 |     return parseFloat(total.toFixed(2));
  46 |   };
  47 | 
  48 |   async getTotalPrice() {
  49 |     const price = await this.totalPrice.innerText();
  50 |     const total = parseFloat(price.replace("Item total: $", ""));
  51 |     return parseFloat(total.toFixed(2));
  52 |   };
  53 | 
  54 |   async equalPrice() {
  55 |     const calprice = await this.calTotalPrice();
  56 |     const totalPrice = await this.getTotalPrice();
  57 |     await expect(calprice).toEqual(totalPrice);
  58 |   };
  59 | 
  60 |   async getPriceWithTax() {
  61 |     const priceTax = await this.priceTax.innerText();
  62 |     const priceTaxNum = parseFloat(priceTax.replace("Total: $", ""));
  63 |     return parseFloat(priceTaxNum.toFixed(2));
  64 |   };
  65 | 
  66 |   async calPriceTax() {
  67 |     const calprice = await this.calTotalPrice();
  68 |     const tax = calprice * 0.08;
  69 |     return parseFloat((calprice + tax).toFixed(2));
  70 |   };
  71 | 
  72 |   async equalPriceTax() {
  73 |     const calPriceTax = await this.calPriceTax();
  74 |     const totalPriceTax = await this.getPriceWithTax();
  75 |     await expect(calPriceTax).toEqual(totalPriceTax);
  76 |   };
  77 |   
  78 | 
  79 |   async clickFinishBtn() {
  80 |     await this.finishBtn.click();
  81 |   };
  82 | 
  83 | }
```