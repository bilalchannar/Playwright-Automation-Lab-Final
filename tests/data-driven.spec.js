import { test, expect } from '@playwright/test';

const testData = [
  { username: 'bilal_tariq', password: 'bilal_tariq', expected: 'success' },
  { username: 'wrong_user', password: 'wrong_pass', expected: 'failure' }
];

for (const data of testData) {
  test(`Login test: ${data.expected}`, async ({ page }) => {
    await page.goto('https://demo.netbox.dev/login/?next=/');

    await page.locator('#id_username').fill(data.username);
    await page.locator('#id_password').fill(data.password);
    await page.getByRole('button', { name: 'Sign In' }).click();

    if (data.expected === 'success') {
      await expect(page).toHaveURL('https://demo.netbox.dev/');
    } else {
      await expect(page).toHaveURL(/login/);
    }
  });
}
