class SitesPage {
  constructor(page) {
    this.page = page;
    this.sitesLink = page.getByRole('link', { name: 'Sites', exact: true });
  }

  async open() {
    await this.page.getByRole('button', { name: 'Organization', exact: true }).click();
    await this.sitesLink.click();
  }
}

module.exports = { SitesPage };
