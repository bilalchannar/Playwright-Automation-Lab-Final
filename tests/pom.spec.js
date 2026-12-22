import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';
import { RegionsPage } from '../pages/RegionsPage.js';

test('NetBox POM Test', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const regionsPage = new RegionsPage(page);

  await page.goto('https://demo.netbox.dev/login/?next=/');

  await loginPage.login('bilal_tariq', 'bilal_tariq');

  await expect(page).toHaveURL('https://demo.netbox.dev/');
  await dashboardPage.verifyDashboard();

  await regionsPage.open();
  await expect(page).toHaveURL(/regions/);
});