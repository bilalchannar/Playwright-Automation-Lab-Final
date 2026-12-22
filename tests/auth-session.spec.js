import { test, expect } from '@playwright/test';

test('Verify authenticated session across pages', async ({ page }) => {

  await page.goto('https://demo.netbox.dev/login/?next=/');

  await page.locator('#id_username').fill('bilal_tariq');
  await page.locator('#id_password').fill('bilal_tariq');
  await page.getByRole('button', { name: 'Sign In' }).click();

  await expect(page).toHaveURL('https://demo.netbox.dev/');

  // Navigate to Regions
  await page.getByRole('button', { name: 'Organization' }).click();
  await page.getByRole('link', { name: 'Regions' }).click();

  await expect(page).toHaveURL(/regions/);

  // Verify session is still active
  await page.reload();
  await expect(page).toHaveURL(/regions/);
});
