# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test.spec.ts >> has title
- Location: tests/test.spec.ts:6:5

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "/", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { LoginPage } from '../page/login_page';
  3  | import { ProductPage }  from '../page/product_page';
  4  | import userData from '../data/uat/userData.json';
  5  | 
  6  | test('has title', async ({ page }) => {
  7  |   const loginPage = new LoginPage(page);
  8  |   const productPage = new ProductPage(page);
  9  | 
  10 |   await test.step('login', async () => {
> 11 |     await page.goto('/');
     |                ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  12 |     await loginPage.fillUsername(userData.login.username);
  13 |     await loginPage.fillPassword(userData.login.password);
  14 |     await loginPage.clickLoginBtn();
  15 |   });
  16 |     
  17 |   await test.step('add product to card', async () => {
  18 |     await productPage.addToCart2(userData.products.productAdd); 
  19 |   });
  20 | 
  21 | });
```