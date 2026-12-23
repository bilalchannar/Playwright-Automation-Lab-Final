const { chromium, expect } = require('@playwright/test');
const { randomBytes } = require('node:crypto');

module.exports = async () => {
  if (process.env.NETBOX_USER && process.env.NETBOX_PASSWORD) return;
  if (process.env.NETBOX_USER || process.env.NETBOX_PASSWORD)
    throw new Error('Provide both NETBOX_USER and NETBOX_PASSWORD');
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const user = 'ast_' + randomBytes(6).toString('hex');
    const password = randomBytes(18).toString('hex');
    await page.goto('https://demo.netbox.dev/plugins/demo/login/', {waitUntil:'domcontentloaded'});
    await page.getByLabel('Username').fill(user);
    await page.getByLabel('Password').fill(password);
    await page.getByRole('button', {name:'Create & Sign In'}).click();
    await expect(page.locator('html')).toHaveAttribute('data-netbox-user-name', user, {timeout:20000});
    process.env.NETBOX_USER = user;
    process.env.NETBOX_PASSWORD = password;
  } finally {
    await browser.close();
  }
};
