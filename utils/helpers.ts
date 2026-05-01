import type { Page } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { checkout, users, type UserKey } from './test-data';

export async function gotoLoginAndSignIn(
  page: Page,
  creds: { username: string; password: string }
) {
  const login = new LoginPage(page);
  await login.goto();
  await login.loginAs(creds.username, creds.password);
}

export async function signInAs(page: Page, userKey: UserKey) {
  await gotoLoginAndSignIn(page, users[userKey]);
}

export function addToCartLocator(page: Page, productKey: keyof typeof checkout.products) {
  const dataTest = checkout.products[productKey];
  return page.locator(`[data-test="${dataTest}"]`);
}

export async function goToCheckout(
  page: Page,
  productKey: keyof typeof checkout.products = 'backpack'
) {
  await signInAs(page, 'standard');
  await addToCartLocator(page, productKey).click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();
}
