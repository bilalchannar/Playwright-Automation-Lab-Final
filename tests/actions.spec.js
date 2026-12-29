import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';
import { SitesPage } from '../pages/SitesPage.js';

const sessionFile = (browserName) => `playwright/.auth/actions-${browserName}.json`;

// These tests only read data, because the NetBox demo is shared with other people
test.describe('NetBox User Actions @regression', () => {

  test.use({ storageState: async ({ browserName }, use) => use(sessionFile(browserName)) });

  // Runs once per browser: one sign-in for all the tests below
  test.beforeAll(async ({ browser, browserName }) => {
    const page = await browser.newPage({ storageState: undefined });
    await new LoginPage(page).saveSession(process.env.NETBOX_USER, process.env.NETBOX_PASSWORD, sessionFile(browserName));
    await page.close();
  });

  test.beforeEach(async ({ page }) => {
    await new DashboardPage(page).open();
  });

  test('Hover shows a tooltip and click turns on dark mode', async ({ page }) => {
    const dashboardPage = new DashboardPage(page);

    await dashboardPage.darkModeButton.hover();
    await expect(dashboardPage.tooltip).toHaveText('Enable dark mode');

    await dashboardPage.darkModeButton.click();
    await expect(dashboardPage.lightModeButton).toBeVisible();
    await expect(dashboardPage.darkModeButton).toBeHidden();
  });

  test('Type a search and clear it with the keyboard', async ({ page }) => {
    const sitesPage = new SitesPage(page);
    await sitesPage.open();
    await expect(sitesPage.rowCheckboxes.first()).toBeVisible();

    const response = await sitesPage.search('no-such-site');
    expect(response.status()).toBe(200);
    await expect(sitesPage.rowCheckboxes).toHaveCount(0);

    await sitesPage.clearSearch();
    await expect(sitesPage.rowCheckboxes.first()).toBeVisible();
  });

  test('Check, uncheck and select all rows', async ({ page }) => {
    const sitesPage = new SitesPage(page);
    await sitesPage.open();

    const firstRow = sitesPage.rowCheckboxes.first();
    await firstRow.check();
    await expect(firstRow).toBeChecked();
    await firstRow.uncheck();
    await expect(firstRow).not.toBeChecked();

    await sitesPage.selectAll.check();
    for (const checkbox of await sitesPage.rowCheckboxes.all()) {
      await expect(checkbox).toBeChecked();
    }
  });

  test('Choose a status from the filter dropdown', async ({ page }) => {
    const sitesPage = new SitesPage(page);
    await sitesPage.open();

    await sitesPage.filterByStatus('Active');
    await page.waitForURL(/status=active/);
    await expect(sitesPage.rows.first()).toBeVisible();
    await expect(sitesPage.rows.filter({ hasNotText: 'Active' })).toHaveCount(0);
  });

});
