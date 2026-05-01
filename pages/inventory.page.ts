import type { Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly cartLink: Locator;
  readonly menuButton: Locator;
  readonly inventoryList: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('.title');
    this.cartLink = page.locator('.shopping_cart_link');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.inventoryList = page.locator('.inventory_list');
  }

  async expectLoaded() {
    await this.pageTitle.filter({ hasText: 'Products' }).waitFor();
    await this.inventoryList.waitFor();
  }
}
