

class DevicesPage {
  constructor(page) {
    this.page = page;
    this.devicesLink = page.getByRole('link', { name: 'Devices', exact: true });
  }

  async open() {
    await this.page.getByRole('button', { name: 'Devices', exact: true }).click();
    await this.devicesLink.click();
  }
}

module.exports = { DevicesPage };
