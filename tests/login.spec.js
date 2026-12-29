
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';

test.describe('NetBox Authentication Tests', () => {

    let loginPage;
    let dashboardPage;

    // Runs before every test
    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);

        await loginPage.open();

        await expect(loginPage.heading).toBeVisible();

        await loginPage.fillCredentials(process.env.NETBOX_USER, process.env.NETBOX_PASSWORD);

        await expect(loginPage.username).toHaveValue(process.env.NETBOX_USER);
        await expect(loginPage.password).toHaveValue(process.env.NETBOX_PASSWORD);

        await loginPage.signInButton.click();

        await expect(page).toHaveURL('https://demo.netbox.dev/');

        await expect(dashboardPage.welcomeText).toBeVisible();

        await expect(loginPage.heading).toBeHidden();

    });

    test('Verify NetBox Dashboard @smoke', async () => {

        await expect(dashboardPage.welcomeText).toBeVisible();

    });

    test('Verify Dashboard User Name @regression', async () => {

        await expect(dashboardPage.htmlRoot)
            .toHaveAttribute('data-netbox-user-name', process.env.NETBOX_USER);

    });

    test('Verify Dashboard URL @regression', async ({ page }) => {

        await expect(page)
            .toHaveURL('https://demo.netbox.dev/');

    });

    // Runs after every test
    test.afterEach(async ({ page }) => {

        console.log('Test completed:', page.url());

    });

});
