import { expect, test } from '@playwright/test';
import { CheckoutStepOnePage } from '../pages/checkout-step-one.page';
import { CHECKOUT_ERROR_MESSAGE, ERROR_BANNER } from '../utils/constants';
import { goToCheckout } from '../utils/helpers';
import { checkout } from '../utils/test-data';

test.describe('Checkout form (step one)', () => {
  test('submits valid shipping info and advances to step two', async ({ page }) => {
    const checkoutOne = new CheckoutStepOnePage(page);
    const ship = checkout.validShipping;

    await goToCheckout(page);

    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await checkoutOne.fillShippingInfo(ship.firstName, ship.lastName, ship.postalCode);

    // Confirm item state carries into checkout overview.
    await expect(page.locator('.cart_item').first()).toBeVisible();
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(page.locator('.title')).toHaveText('Checkout: Overview');
  });

  test('blocks continue when all required fields are empty', async ({ page }) => {
    const checkoutOne = new CheckoutStepOnePage(page);

    await goToCheckout(page, 'bikeLight');

    // Validate that submission is blocked when required fields are missing.
    await checkoutOne.continueButton.click();
    await expect(page.locator(ERROR_BANNER)).toHaveText(
      CHECKOUT_ERROR_MESSAGE.firstName
    );
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });

  test('blocks continue when only first name is filled (partial form)', async ({ page }) => {
    const checkoutOne = new CheckoutStepOnePage(page);

    await goToCheckout(page);

    // Validate field-level erroring for a partial form submission.
    await checkoutOne.firstName.fill(checkout.validShipping.firstName);
    await checkoutOne.continueButton.click();

    await expect(page.locator(ERROR_BANNER)).toHaveText(
      CHECKOUT_ERROR_MESSAGE.lastName
    );
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });
});
