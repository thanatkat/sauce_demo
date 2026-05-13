# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test-1.spec.ts >> @sauce E2E test >> should load the coffee menu page
- Location: tests/test-1.spec.ts:12:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('[data-test="inventory-list"]').filter({ hasText: 'Backpack' }).getByRole('button', { name: 'Add to cart' }).nth(3)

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
        - generic [ref=e14]: "3"
      - generic [ref=e15]:
        - generic [ref=e16]: Products
        - generic [ref=e18] [cursor=pointer]:
          - generic [ref=e19]: Name (A to Z)
          - combobox [ref=e20]:
            - option "Name (A to Z)" [selected]
            - option "Name (Z to A)"
            - option "Price (low to high)"
            - option "Price (high to low)"
    - generic [ref=e24]:
      - generic [ref=e25]:
        - link "Sauce Labs Backpack" [ref=e27] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Backpack" [ref=e28]
        - generic [ref=e29]:
          - generic [ref=e30]:
            - link "Sauce Labs Backpack" [ref=e31] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e32]: Sauce Labs Backpack
            - generic [ref=e33]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
          - generic [ref=e34]:
            - generic [ref=e35]: $29.99
            - button "Remove" [ref=e36] [cursor=pointer]
      - generic [ref=e37]:
        - link "Sauce Labs Bike Light" [ref=e39] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Bike Light" [ref=e40]
        - generic [ref=e41]:
          - generic [ref=e42]:
            - link "Sauce Labs Bike Light" [ref=e43] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e44]: Sauce Labs Bike Light
            - generic [ref=e45]: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.
          - generic [ref=e46]:
            - generic [ref=e47]: $9.99
            - button "Add to cart" [ref=e48] [cursor=pointer]
      - generic [ref=e49]:
        - link "Sauce Labs Bolt T-Shirt" [ref=e51] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Bolt T-Shirt" [ref=e52]
        - generic [ref=e53]:
          - generic [ref=e54]:
            - link "Sauce Labs Bolt T-Shirt" [ref=e55] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e56]: Sauce Labs Bolt T-Shirt
            - generic [ref=e57]: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.
          - generic [ref=e58]:
            - generic [ref=e59]: $15.99
            - button "Remove" [ref=e60] [cursor=pointer]
      - generic [ref=e61]:
        - link "Sauce Labs Fleece Jacket" [ref=e63] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Fleece Jacket" [ref=e64]
        - generic [ref=e65]:
          - generic [ref=e66]:
            - link "Sauce Labs Fleece Jacket" [ref=e67] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e68]: Sauce Labs Fleece Jacket
            - generic [ref=e69]: It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.
          - generic [ref=e70]:
            - generic [ref=e71]: $49.99
            - button "Add to cart" [ref=e72] [cursor=pointer]
      - generic [ref=e73]:
        - link "Sauce Labs Onesie" [ref=e75] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Onesie" [ref=e76]
        - generic [ref=e77]:
          - generic [ref=e78]:
            - link "Sauce Labs Onesie" [ref=e79] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e80]: Sauce Labs Onesie
            - generic [ref=e81]: Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.
          - generic [ref=e82]:
            - generic [ref=e83]: $7.99
            - button "Remove" [ref=e84] [cursor=pointer]
      - generic [ref=e85]:
        - link "Test.allTheThings() T-Shirt (Red)" [ref=e87] [cursor=pointer]:
          - /url: "#"
          - img "Test.allTheThings() T-Shirt (Red)" [ref=e88]
        - generic [ref=e89]:
          - generic [ref=e90]:
            - link "Test.allTheThings() T-Shirt (Red)" [ref=e91] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e92]: Test.allTheThings() T-Shirt (Red)
            - generic [ref=e93]: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.
          - generic [ref=e94]:
            - generic [ref=e95]: $15.99
            - button "Add to cart" [ref=e96] [cursor=pointer]
  - contentinfo [ref=e97]:
    - list [ref=e98]:
      - listitem [ref=e99]:
        - link "Twitter" [ref=e100] [cursor=pointer]:
          - /url: https://twitter.com/saucelabs
      - listitem [ref=e101]:
        - link "Facebook" [ref=e102] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e103]:
        - link "LinkedIn" [ref=e104] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e105]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | import { test as base, expect, type Page, type Locator } from '@playwright/test';
  2  | export class ProductPage {
  3  |   readonly page: Page;
  4  |   readonly productList: Locator;
  5  |   readonly productCard: Locator;
  6  |   readonly productName: Locator;
  7  |   readonly addToCartBtn: Locator;
  8  | 
  9  |   constructor(page: Page) {
  10 |     this.page = page;
  11 |     this.productList = page.locator('[data-test="inventory-list"]');
  12 |     this.productCard = page.locator('[data-test="inventory-item"]');
  13 |     this.productName = page.locator('data-test="inventory-item-name"');
  14 |     this.addToCartBtn = page.getByRole('button', { name: 'Add to cart' });
  15 |   }
  16 | 
  17 |   async addToCart(item: string){
  18 |     const isMatch = await this.productList
  19 |     .filter({ hasText: item })
  20 |     .getByRole('button', { name: 'Add to cart' });
  21 |     const count = await isMatch.count();
  22 | 
  23 |     for (let i = 0; i < count; i++) {
> 24 |     await isMatch.nth(i).click();
     |                          ^ Error: locator.click: Test timeout of 30000ms exceeded.
  25 |     }
  26 |   };
  27 | 
  28 |   async addToCart2(items: string[]) {
  29 |     const cards = await this.productCard.count();
  30 |     const itemsLower = items.map(item => item.toLowerCase());
  31 | 
  32 |     for(let i = 0; i < cards; i++){
  33 |       const card = this.productCard.nth(i);
  34 |       const cardText = (await card.locator('[data-test="inventory-item-name"]').innerText()).toLowerCase();
  35 |       let isMatch = itemsLower.some(item => cardText.includes(item));
  36 | 
  37 |       if(isMatch) {
  38 |         await card.getByRole('button', { name: 'Add to cart' }).click();
  39 |       }
  40 |     }
  41 |   };
  42 | 
  43 |   async getMaxPrices() {
  44 |     const cards = await this.productCard.count();
  45 |     const maxNum:number[] = [];
  46 | 
  47 |     for (let i = 0; i < cards; i++) {
  48 |       const card = this.productCard.nth(i);
  49 |       const price = await card.locator('[data-test="inventory-item-price"]').innerText();
  50 |       const priceNum = parseFloat(price.replace("$",""));
  51 |       maxNum.push(priceNum);
  52 |     }
  53 | 
  54 |     const priceMax = Math.max(...maxNum);
  55 |     
  56 |     for (let i = 0; i < cards; i++) {
  57 |       const card = this.productCard.nth(i);
  58 |       const price = await card.locator('[data-test="inventory-item-price"]').innerText();
  59 |       const priceNum = parseFloat(price.replace("$",""));
  60 |       const name = await card.locator('[data-test="inventory-item-name"]').innerText();
  61 |       if(priceNum == priceMax) {
  62 |         console.log(name);
  63 |       }
  64 |     }
  65 |   }
  66 | 
  67 | 
  68 | 
  69 | }
  70 | 
```