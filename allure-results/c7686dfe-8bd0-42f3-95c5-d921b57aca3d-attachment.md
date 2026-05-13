# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test.spec.ts >> has title
- Location: tests/test.spec.ts:8:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.innerText: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('[data-test="inventory-item"]').nth(3).locator('[data-test="inventory-item-name"]')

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
      - generic [ref=e16]: Your Cart
    - generic [ref=e18]:
      - generic [ref=e19]:
        - generic [ref=e20]: QTY
        - generic [ref=e21]: Description
        - generic [ref=e22]:
          - generic [ref=e23]: "1"
          - generic [ref=e24]:
            - link "Sauce Labs Backpack" [ref=e25] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e26]: Sauce Labs Backpack
            - generic [ref=e27]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
            - generic [ref=e28]:
              - generic [ref=e29]: $29.99
              - button "Remove" [ref=e30] [cursor=pointer]
        - generic [ref=e31]:
          - generic [ref=e32]: "1"
          - generic [ref=e33]:
            - link "Sauce Labs Bolt T-Shirt" [ref=e34] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e35]: Sauce Labs Bolt T-Shirt
            - generic [ref=e36]: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.
            - generic [ref=e37]:
              - generic [ref=e38]: $15.99
              - button "Remove" [ref=e39] [cursor=pointer]
        - generic [ref=e40]:
          - generic [ref=e41]: "1"
          - generic [ref=e42]:
            - link "Test.allTheThings() T-Shirt (Red)" [ref=e43] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e44]: Test.allTheThings() T-Shirt (Red)
            - generic [ref=e45]: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.
            - generic [ref=e46]:
              - generic [ref=e47]: $15.99
              - button "Remove" [ref=e48] [cursor=pointer]
      - generic [ref=e49]:
        - button "Go back Continue Shopping" [ref=e50] [cursor=pointer]:
          - img "Go back" [ref=e51]
          - text: Continue Shopping
        - button "Checkout" [ref=e52] [cursor=pointer]
  - contentinfo [ref=e53]:
    - list [ref=e54]:
      - listitem [ref=e55]:
        - link "Twitter" [ref=e56] [cursor=pointer]:
          - /url: https://twitter.com/saucelabs
      - listitem [ref=e57]:
        - link "Facebook" [ref=e58] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e59]:
        - link "LinkedIn" [ref=e60] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e61]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | import { test as base, expect, type Page, type Locator } from '@playwright/test';
  2  | 
  3  | export class CartPage {
  4  |   readonly page: Page;
  5  |   readonly productCard: Locator;
  6  |   readonly checkOutBtn: Locator;
  7  |   readonly cartLink: Locator;
  8  | 
  9  |   constructor(page: Page) {
  10 |     this.page = page;
  11 |     this.productCard = page.locator('[data-test="inventory-item"]');
  12 |     this.checkOutBtn = page.getByRole('button', { name: 'Checkout' });
  13 |     this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  14 |   }
  15 | 
  16 |   async removeProduct(items: string[]){
  17 |     const cards = await this.productCard.count();
  18 |     const itemsLower = items.map(item => item.toLowerCase());
  19 | 
  20 |     for (let i = cards-1; i >= 0; i--) {
  21 |       const card = this.productCard.nth(i);
> 22 |       const cardText = (await card.locator('[data-test="inventory-item-name"]').innerText()).toLowerCase();
     |                                                                                 ^ Error: locator.innerText: Test timeout of 30000ms exceeded.
  23 |       const isMatch = itemsLower.some(item => cardText.includes(item));
  24 | 
  25 |       if(isMatch){
  26 |         await card.getByRole('button', { name: 'Remove' }).click();
  27 |       }
  28 |     }
  29 |   }
  30 | 
  31 |   async verifyProduct(keywords: string[]){
  32 |     const cards = await this.productCard.count();
  33 |     const matches: number[] = [];
  34 | 
  35 |     for (let i = 0; i < cards; i++) {
  36 |       const card = this.productCard.nth(i);
  37 |       const name = await card.locator('[data-test="inventory-item-name"]').textContent();
  38 |       const nameLower = name?.toLowerCase();
  39 |       const isMatch = !keywords.some(keyword => nameLower?.includes(keyword.toLowerCase()));
  40 | 
  41 |       if(isMatch){
  42 |         matches.push(i)
  43 |       }
  44 |     }
  45 | 
  46 |     for (const i of matches.reverse()) {
  47 |       const card = this.productCard.nth(i);
  48 |       await card.getByRole('button', { name: 'Remove' }).click();
  49 |     }
  50 |   }
  51 | 
  52 |   async clickCheckOutButton() {
  53 |     await this.checkOutBtn.click();
  54 |   }
  55 | 
  56 |   async clickCartIcon() {
  57 |     await this.cartLink.click();
  58 |   }
  59 | 
  60 | }
  61 | 
```