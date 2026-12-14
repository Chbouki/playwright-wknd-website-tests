class HomePage {

  constructor(page) {
    this.page = page;

    // Locators
    this.logo = page.locator('header')
      .getByRole('img', { name: 'WKND Logo' });

    this.adventuresLink = page
      .getByRole('link', { name: 'Adventures' })
      .first();

  }

  // Actions
  async open() {
    await this.page.goto('https://wknd.site/us/en.html');
  }

}

export default HomePage;