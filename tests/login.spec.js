
import { test, expect } from '@playwright/test';

test.describe('NetBox Authentication Tests', () => {

    // Runs before every test
    test.beforeEach(async ({ page }) => {

        await page.goto('https://demo.netbox.dev/login/?next=/');

        await expect(
            page.getByRole('heading', { name: 'Log In' })
        ).toBeVisible();

        const username = page.locator('#id_username');
        const password = page.locator('//input[@id="id_password"]');
        const signInButton = page.locator('button[type="submit"]');

        await username.fill(process.env.NETBOX_USER);
        await password.fill(process.env.NETBOX_PASSWORD);

        await expect(username).toHaveValue(process.env.NETBOX_USER);
        await expect(password).toHaveValue(process.env.NETBOX_PASSWORD);

        await signInButton.click();

        await expect(page).toHaveURL('https://demo.netbox.dev/');

        await expect(
            page.getByText('Welcome!', { exact: true })
        ).toBeVisible();

        await expect(
            page.getByRole('heading', { name: 'Log In' })
        ).toBeHidden();

    });

    test('Verify NetBox Dashboard @smoke', async ({ page }) => {

        await expect(
            page.getByText('Welcome!', { exact: true })
        ).toBeVisible();

    });

    test('Verify Dashboard User Name @regression', async ({ page }) => {

        await expect(page.locator('html'))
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
