import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

const testData = [
  { username: process.env.NETBOX_USER, password: process.env.NETBOX_PASSWORD, expected: 'success' },
  { username: 'wrong_user', password: 'wrong_pass', expected: 'failure' }
];

for (const data of testData) {
  test(`Login test: ${data.expected}`, async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(data.username, data.password);

    if (data.expected === 'success') {
      await expect(page).toHaveURL('https://demo.netbox.dev/');
    } else {
      await expect(loginPage.credentialError).toBeVisible();
      await expect(page).toHaveURL(/login/);
    }
  });
}
