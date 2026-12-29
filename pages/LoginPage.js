class LoginPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Log In' });
    this.username = page.locator('#id_username'); // CSS selector
    this.password = page.locator('//input[@id="id_password"]'); // XPath
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
    this.credentialError = page.getByRole('listitem').filter({ hasText: /correct username and password/i });
  }

  async open() {
    await this.page.goto('https://demo.netbox.dev/login/?next=/');
  }

  async fillCredentials(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
  }

  async login(username, password) {
    await this.fillCredentials(username, password);
    await this.signInButton.click();
  }

  // Signs in once and saves the cookies, so later tests can start signed in
  async saveSession(username, password, file) {
    await this.open();
    await this.login(username, password);
    await this.page.waitForURL('https://demo.netbox.dev/');
    await this.page.context().storageState({ path: file });
  }
}

module.exports = { LoginPage };
