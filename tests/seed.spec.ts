import { test, expect } from '@playwright/test';

test('NetBox login seed @smoke', async ({ page }) => {
  await page.goto('https://demo.netbox.dev/login/?next=/');
  await expect(page.getByRole('heading', { name: 'Log In' })).toBeVisible();
});
