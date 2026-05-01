import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { ERROR_BANNER, LOGIN_ERROR_MESSAGE } from '../utils/constants';
import { gotoLoginAndSignIn } from '../utils/helpers';
import { users } from '../utils/test-data';

test.describe('Login', () => {
  test('logs in with valid credentials and lands on inventory', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await gotoLoginAndSignIn(page, users.standard);

    await expect(page).toHaveURL(/inventory\.html/);
    await inventory.expectLoaded();
  });

  test('rejects invalid credentials with the expected error message', async ({ page }) => {
    await gotoLoginAndSignIn(page, users.invalidPassword);

    await expect(page.locator(ERROR_BANNER)).toHaveText(
      LOGIN_ERROR_MESSAGE.credentialsMismatch
    );
    await expect(page).toHaveURL(/\/$/);
  });

  test('rejects locked out user with correct error message', async ({ page }) => {
    await gotoLoginAndSignIn(page, users.lockedOut);

    await expect(page.locator(ERROR_BANNER)).toHaveText(
      LOGIN_ERROR_MESSAGE.lockedOut
    );
    await expect(page).toHaveURL(/\/$/);
  });

  test('rejects submit when username is empty', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.username.fill('');
    await login.password.fill('secret_sauce');
    await login.loginButton.click();

    await expect(page.locator(ERROR_BANNER)).toHaveText(
      LOGIN_ERROR_MESSAGE.usernameRequired
    );
    await expect(page).toHaveURL(/\/$/);
  });

  test('rejects submit when password is empty', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.username.fill('standard_user');
    await login.password.fill('');
    await login.loginButton.click();

    await expect(page.locator(ERROR_BANNER)).toHaveText(
      LOGIN_ERROR_MESSAGE.passwordRequired
    );
    await expect(page).toHaveURL(/\/$/);
  });
});
