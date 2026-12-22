import { test, expect } from '@playwright/test';

const devices = [
  { name: 'Desktop', width: 1280, height: 720 },
  { name: 'Tablet', width: 768, height: 1024 },
  { name: 'Mobile', width: 375, height: 812 }
];

for (const device of devices) {
  test(`NetBox Responsive Test - ${device.name}`, async ({ page }) => {
    await page.setViewportSize({
      width: device.width,
      height: device.height
    });

    await page.goto('https://demo.netbox.dev/login/?next=/');

    await expect(
      page.getByRole('heading', { name: 'Log In' })
    ).toBeVisible();

    await expect(page.locator('#id_username')).toBeVisible();
    await expect(page.locator('#id_password')).toBeVisible();
  });
}
