/** Default when `BASE_URL` is not set (e.g. reviewers cloning without `.env`). */
export const DEFAULT_BASE_URL = 'https://www.saucedemo.com';

export const NAVIGATION_TIMEOUT_MS = 15_000;
export const ERROR_BANNER = '[data-test="error"]';
export const LOGOUT_LINK = '#logout_sidebar_link';
export const LOGIN_BUTTON = '#login-button';

/** Sauce Demo login `[data-test="error"]` copy (includes Epic sadface prefix). */
export const LOGIN_ERROR_MESSAGE = {
  credentialsMismatch:
    /Epic sadface: Username and password do not match any user in this service/i,
  lockedOut: /Epic sadface: Sorry, this user has been locked out\./i,
  usernameRequired: /Epic sadface: Username is required/i,
  passwordRequired: /Epic sadface: Password is required/i,
} as const;

/** Sauce Demo checkout step one `[data-test="error"]` copy. */
export const CHECKOUT_ERROR_MESSAGE = {
  firstName: /Error: First Name is required/i,
  lastName: /Error: Last Name is required/i,
} as const;
