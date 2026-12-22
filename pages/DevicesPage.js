

class DevicesPage {
  constructor(page) {
    this.page = page;
    this.devicesLink = page.getByRole('link', { name: 'Devices' });
  }

  async open() {
    await this.devicesLink.click();
  }
}

module.exports = { DevicesPage };