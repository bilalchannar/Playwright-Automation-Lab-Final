class DashboardPage {
  constructor(page) {
    this.page = page;
    this.welcomeText = page.getByText('Welcome!', { exact: true });
  }

  async verifyDashboard() {
    await this.welcomeText.waitFor();
  }
}

module.exports = { DashboardPage };