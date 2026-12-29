class SitesPage {
  constructor(page) {
    this.page = page;
    this.sitesLink = page.getByRole('link', { name: 'Sites', exact: true });
    this.quickSearch = page.getByPlaceholder('Quick search');
    this.selectAll = page.getByRole('checkbox', { name: 'Toggle all' });
    this.rowCheckboxes = page.getByRole('checkbox', { name: /^Select / });
    this.rows = page.getByRole('row').filter({ has: this.rowCheckboxes });
    this.filtersTab = page.getByRole('tab', { name: 'Filters' });
    this.statusDropdown = page.locator('#id_status-ts-control');
    this.statusOptions = page.locator('#id_status-ts-dropdown');
    this.applyFiltersButton = page.locator('#filters-form').getByRole('button', { name: 'Search' });
  }

  async open() {
    await this.page.getByRole('button', { name: 'Organization', exact: true }).click();
    await this.sitesLink.click();
  }

  // Types key by key and returns the response that carries the filtered list
  async search(text) {
    const response = this.page.waitForResponse((r) => r.url().includes('/dcim/sites/') && r.url().includes(`q=${text}`));
    await this.quickSearch.pressSequentially(text);
    return response;
  }

  async clearSearch() {
    await this.quickSearch.press('ControlOrMeta+A');
    await this.quickSearch.press('Backspace');
  }

  async filterByStatus(status) {
    await this.filtersTab.click();
    await this.statusDropdown.click();
    await this.statusOptions.getByRole('option', { name: status, exact: true }).click();
    await this.applyFiltersButton.click();
  }
}

module.exports = { SitesPage };
