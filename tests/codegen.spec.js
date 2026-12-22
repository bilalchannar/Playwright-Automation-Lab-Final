import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demo.netbox.dev/login/?next=/');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).press('ControlOrMeta+V');
  await page.getByRole('textbox', { name: 'Username' }).fill('bilal_tariq');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).press('ControlOrMeta+V');
  await page.getByRole('textbox', { name: 'Password' }).fill('bilal_tariq');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: 'Organization' }).click();
  await page.getByRole('link', { name: 'Regions' }).click();
  await page.goto('https://demo.netbox.dev/');
});