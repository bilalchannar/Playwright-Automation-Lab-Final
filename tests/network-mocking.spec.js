import { test, expect } from '@playwright/test';

test('Mock API response', async ({ page }) => {

  await page.route('**/api/status/', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        status: 'success',
        message: 'Mock API response'
      })
    });
  });

  await page.goto('https://demo.netbox.dev/login/?next=/');

  const response = await page.evaluate(async () => {
    const res = await fetch('/api/status/');
    return await res.json();
  });

  expect(response.status).toBe('success');
  expect(response.message).toBe('Mock API response');
});
