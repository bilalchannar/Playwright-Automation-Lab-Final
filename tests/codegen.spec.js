import { test, expect } from '@playwright/test';

test('Recorded login and Regions navigation', async ({ page }) => {
  await page.goto('https://demo.netbox.dev/login/?next=/');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.NETBOX_USER);
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.NETBOX_PASSWORD);
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: 'Organization' }).click();
  await page.getByRole('link', { name: 'Regions' }).click();
  await expect(page).toHaveURL(/regions/);
});
