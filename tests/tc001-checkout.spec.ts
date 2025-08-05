import { test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';

test('TC-001: Complete checkout flow and verify pricing', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await login.goto();
  await login.login('standard_user', 'secret_sauce');

  const [prodA, prodB, prodC] = await inventory.getLeastExpensiveProducts(3);
  await inventory.addToCart(prodA.name);
  await inventory.addToCart(prodB.name);
  await inventory.addToCart(prodC.name);
  await inventory.goToCart();

  await cart.verifyItems([prodA, prodB, prodC]);
  await cart.removeItem(prodB.name);
  await cart.verifyItems([prodA, prodC]);
  await cart.checkout();

  await checkout.enterInfo('John', 'Doe', '12345');
  await checkout.verifyOverview([prodA, prodC]);
  await checkout.finish();
});
