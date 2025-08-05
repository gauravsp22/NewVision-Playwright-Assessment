import { Page, expect } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  async enterInfo(first: string, last: string, postal: string) {
    await this.page.fill('[data-test="firstName"]', first);
    await this.page.fill('[data-test="lastName"]', last);
    await this.page.fill('[data-test="postalCode"]', postal);
    await this.page.click('[data-test="continue"]');
  }

  async verifyOverview(expectedItems: { name: string; price: number }[]) {
    for (const item of expectedItems) {
      const name = await this.page.locator('.inventory_item_name', { hasText: item.name }).textContent();
      const price = parseFloat(await this.page.locator('.inventory_item_price', { hasText: `$${item.price}` }).textContent() ?? '0');
      expect(name?.trim()).toBe(item.name);
      expect(price).toBeCloseTo(item.price);
    }

    const itemTotal = await this.page.locator('.summary_subtotal_label').textContent();
    const tax = await this.page.locator('.summary_tax_label').textContent();
    const total = await this.page.locator('.summary_total_label').textContent();

    expect(itemTotal).toContain('Item total');
    expect(tax).toContain('Tax');
    expect(total).toContain('Total');
  }

  async finish() {
    await this.page.click('[data-test="finish"]');
    const confirmation = await this.page.locator('.complete-header').textContent();
    expect(confirmation?.trim()).toContain('THANK YOU FOR YOUR ORDER');
  }
}
