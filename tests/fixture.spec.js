import { test, expect } from '../fixtures/test-fixtures.js';

test('Verify NetBox URL using custom fixture', async ({ page, netboxUrl }) => {
  await page.goto(netboxUrl);

  await expect(page.getByRole('heading', { name: 'Log In' })).toBeVisible();
});
