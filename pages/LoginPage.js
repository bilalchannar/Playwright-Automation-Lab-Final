class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.locator('#id_username');
    this.password = page.locator('#id_password');
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.signInButton.click();
  }
}

module.exports = { LoginPage };