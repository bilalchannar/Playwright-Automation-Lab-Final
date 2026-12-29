class DashboardPage {
  constructor(page) {
    this.page = page;
    this.welcomeText = page.getByText('Welcome!', { exact: true });
    // NetBox writes the signed-in user name on the <html> element
    this.htmlRoot = page.locator('html');
    this.darkModeButton = page.getByRole('button', { name: 'Enable dark mode' });
    this.lightModeButton = page.getByRole('button', { name: 'Enable light mode' });
    this.tooltip = page.getByRole('tooltip');
  }

  async open() {
    await this.page.goto('https://demo.netbox.dev/');
  }

  async verifyDashboard() {
    await this.welcomeText.waitFor();
  }
}

module.exports = { DashboardPage };
