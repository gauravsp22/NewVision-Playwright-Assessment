import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { ProductDetailsPage } from '../pages/product-details.page';

test('TC-003: Verify third highest product as problem_user', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const productDetails = new ProductDetailsPage(page);

  await login.goto();
  await login.login('problem_user', 'secret_sauce');
  await inventory.sortBy('hilo');

  const product = await inventory.getProductByIndex(2);
  await inventory.openProduct(product.name);

  const detail = await productDetails.getProductDetails();
  expect(detail.name).toBe(product.name);
  expect(detail.price).toBe(product.price);
});
