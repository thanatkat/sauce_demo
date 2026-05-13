import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login_page';
import { ProductPage }  from '../pages/product_page';
import { CartPage }  from '../pages/cart_page';
import { CheckoutPage } from '../pages/checkout_page';
import { CheckoutStep2Page } from '../pages/checkout_page_2';
import { CheckoutCompletePage } from '../pages/checkout_complete_page';
import userData from '../data/uat/userData.json';

test.describe('@sauce E2E test', () => {
  
  test('Add product and complete purchase successfully ', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const checkoutStep2Page = new CheckoutStep2Page(page);
    const checkoutCompletePage = new CheckoutCompletePage(page);

    await test.step('login', async () => {
      await page.goto('/');
      await loginPage.fillUsername(userData.login.username);
      await loginPage.fillPassword(userData.login.password);
      await loginPage.clickLoginBtn();
    });
    
    await test.step('add product to card', async () => {
      await productPage.addToCart(userData.products.productBackpack);
      await productPage.addToCart(userData.products.productFlashlight);
      await productPage.addToCart(userData.products.productTshirt);
      await cartPage.clickCartIcon();
    });
    
    await test.step('remove backpack and recheck product', async () => {
      await cartPage.removeProduct(userData.products.productRemove);
      await cartPage.verifyProduct(userData.products.productFinal);
      await cartPage.clickCheckOutButton();
    });
    
    await test.step('fill firstname, lastname and postcode', async () => {
      await checkoutPage.fillFirstName(userData.checkout.firstname);
      await checkoutPage.fillLastName(userData.checkout.lastname);
      await checkoutPage.fillPostalCode(userData.checkout.postalcode);
      await checkoutPage.clickContinueBtn();
    });
    
    await test.step('verify price', async () => {
      await checkoutStep2Page.verifyProduct(userData.products.productFinal);
      await checkoutStep2Page.getProductsPrice();
      await checkoutStep2Page.equalPrice();
      await checkoutStep2Page.equalPriceTax();
      await checkoutStep2Page.clickFinishBtn();
    });
    

    await test.step('verify comfirmation page', async () => {
      await checkoutCompletePage.verifyHeader();
    });
    
  });
});