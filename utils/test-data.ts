import checkoutJson from '../test-data/checkout.json';
import usersJson from '../test-data/users.json';

export const users = usersJson;

export const checkout = checkoutJson;

export type UserKey = keyof typeof usersJson;
