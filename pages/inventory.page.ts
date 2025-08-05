import { Page } from '@playwright/test';
import { Product } from '../utils/helpers';

export class InventoryPage {
  constructor(private page: Page) {}

  async sortBy(option: 'lohi' | 'hilo') {
    await this.page.selectOption('.product_sort_container', option);
  }

  async getAllProducts() {
    const items = await this.page.$$('.inventory_item');
    const products: Product[] = [];

    for (const item of items) {
      const name = await item.$eval('.inventory_item_name', el => el.textContent?.trim() || '');
      const price = await item.$eval('.inventory_item_price', el => parseFloat(el.textContent?.replace('$', '') || '0'));
      products.push({ name, price });
    }
    return products;
  }

  async getLeastExpensiveProducts(count: number) {
    await this.sortBy('lohi');
    const products = await this.getAllProducts();
    return products.slice(0, count);
  }

  async getProductByIndex(index: number) {
    await this.sortBy('hilo');
    const products = await this.getAllProducts();
    return products[index];
  }

  async addToCart(productName: string) {
    await this.page.locator('.inventory_item').filter({ hasText: productName }).getByRole('button').click();
  }

  async goToCart() {
    await this.page.click('.shopping_cart_link');
  }

  async openProduct(productName: string) {
    await this.page.locator('.inventory_item').filter({ hasText: productName }).locator('.inventory_item_name').click();
  }
}
