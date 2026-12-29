import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';
import { RegionsPage } from '../pages/RegionsPage.js';

// Saved cookies, one file per browser. Git ignores this folder.
const sessionFile = (browserName) => `playwright/.auth/session-${browserName}.json`;

// Every test in this file starts with the saved session
test.use({ storageState: async ({ browserName }, use) => use(sessionFile(browserName)) });

// Runs once per browser: sign in and save the session
test.beforeAll(async ({ browser, browserName }) => {
  const page = await browser.newPage({ storageState: undefined });
  await new LoginPage(page).saveSession(process.env.NETBOX_USER, process.env.NETBOX_PASSWORD, sessionFile(browserName));
  await page.close();
});

test('Verify authenticated session across pages', async ({ page }) => {
  const dashboardPage = new DashboardPage(page);
  const regionsPage = new RegionsPage(page);

  // No sign-in here: the saved session opens the dashboard directly
  await dashboardPage.open();
  await expect(page).toHaveURL('https://demo.netbox.dev/');
  await expect(dashboardPage.htmlRoot).toHaveAttribute('data-netbox-user-name', process.env.NETBOX_USER);

  // Navigate to Regions
  await regionsPage.open();
  await expect(page).toHaveURL(/regions/);

  // Verify session is still active
  await page.reload();
  await expect(dashboardPage.htmlRoot).toHaveAttribute('data-netbox-user-name', process.env.NETBOX_USER);
  await expect(page).toHaveURL(/regions/);
});
