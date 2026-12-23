import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';
import { RegionsPage } from '../pages/RegionsPage.js';

import { SitesPage } from '../pages/SitesPage.js';
import { DevicesPage } from '../pages/DevicesPage.js';

test('NetBox POM Test', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const regionsPage = new RegionsPage(page);

  await page.goto('https://demo.netbox.dev/login/?next=/');

  await loginPage.login(process.env.NETBOX_USER, process.env.NETBOX_PASSWORD);

  await expect(page).toHaveURL('https://demo.netbox.dev/');
  await dashboardPage.verifyDashboard();

  await regionsPage.open();
  await expect(page).toHaveURL(/regions/);
  for (const [section, title, path] of [
    [new SitesPage(page), 'Sites', /\/dcim\/sites\//],
    [new DevicesPage(page), 'Devices', /\/dcim\/devices\//],
  ]) {
    await page.goto('https://demo.netbox.dev/');
    await section.open();
    await page.waitForURL(path);
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
  }
});
