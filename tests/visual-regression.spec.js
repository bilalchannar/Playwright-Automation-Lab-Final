import { test, expect } from '@playwright/test';

test('NetBox Login Page Visual Test', async ({ page }) => {
  await page.goto('https://demo.netbox.dev/login/?next=/');

  await expect(page.getByRole('heading', { name: 'Log In' })).toBeVisible();

  await expect(page).toHaveScreenshot('netbox-login.png', {
    fullPage: true
  });
});
