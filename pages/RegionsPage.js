class RegionsPage {
  constructor(page) {
    this.page = page;
    this.organizationButton = page.getByRole('button', { name: 'Organization' });
    this.regionsLink = page.getByRole('link', { name: 'Regions' });
  }

  async open() {
    await this.organizationButton.click();
    await this.regionsLink.click();
  }
}

module.exports = { RegionsPage };