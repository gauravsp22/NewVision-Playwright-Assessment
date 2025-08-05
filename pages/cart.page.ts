import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async verifyItems(expected: { name: string; price: number }[]) {
    const items = await this.page.$$('.cart_item');
    const actualNames = await Promise.all(items.map(item =>
      item.$eval('.inventory_item_name', el => el.textContent?.trim())
    ));
    const actualPrices = await Promise.all(items.map(item =>
      item.$eval('.inventory_item_price', el => parseFloat(el.textContent?.replace('$', '') || '0'))
    ));

    expected.forEach(({ name, price }) => {
      expect(actualNames).toContain(name);
      expect(actualPrices).toContain(price);
    });
  }

  async removeItem(name: string) {
    await this.page.locator('.cart_item').filter({ hasText: name }).getByRole('button', { name: 'REMOVE' }).click();
  }

  async checkout() {
    await this.page.click('[data-test="checkout"]');
  }
}
