class SitesPage {
  constructor(page) {
    this.page = page;
    this.sitesLink = page.getByRole('link', { name: 'Sites' });
  }

  async open() {
    await this.sitesLink.click();
  }
}

module.exports = { SitesPage };