import { Page } from '@playwright/test';

export class ProductDetailsPage {
  constructor(private page: Page) {}

  async getProductDetails() {
    const name = await this.page.locator('.inventory_details_name').textContent();
    const price = parseFloat(await this.page.locator('.inventory_details_price').textContent() ?? '0');
    return {
      name: name?.trim() || '',
      price,
    };
  }
}
