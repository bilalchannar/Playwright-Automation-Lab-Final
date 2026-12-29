import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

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

    const loginPage = new LoginPage(page);
    await loginPage.open();

    await expect(loginPage.heading).toBeVisible();

    await expect(loginPage.username).toBeVisible();
    await expect(loginPage.password).toBeVisible();
  });
}
