import { expect, test } from '@playwright/test';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import { LOGIN_BUTTON, LOGOUT_LINK } from '../utils/constants';
import { addToCartLocator, signInAs } from '../utils/helpers';

test.describe('Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await signInAs(page, 'standard');
  });

  test('moves between inventory and cart via UI chrome', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);

    await inventory.expectLoaded();
    await expect(inventory.cartLink).toBeVisible();

    await addToCartLocator(page, 'backpack').click();
    await inventory.cartLink.click();

    await expect(cart.title).toHaveText('Your Cart');
    await expect(page).toHaveURL(/cart\.html/);

    await cart.continueShopping.click();
    await expect(page).toHaveURL(/inventory\.html/);
    await inventory.expectLoaded();
  });

  test('opens the side menu and exposes navigation actions', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.expectLoaded();
    await inventory.menuButton.click();

    const logout = page.locator(LOGOUT_LINK);
    await expect(logout).toBeVisible();
    await logout.click();

    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator(LOGIN_BUTTON)).toBeVisible();
  });
});
