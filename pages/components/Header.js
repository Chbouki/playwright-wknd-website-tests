export class Header {
  constructor(page) {
    this.page = page;
    this.logo = page.getByRole('banner').getByRole('img', { name: 'WKND Logo' });
    this.languageSelector = page.locator('#langNavToggleHeader');
  }

  async selectLanguage(language) {
    await this.languageSelector.click();
    await this.page.locator(`.cmp-languagenavigation__item-link[lang="${language}"]`).click();
  }

  menuItem(name) {
    return this.page.getByRole('banner').getByRole('link', { name, exact: true });
  }

  async clickMenuItem(name) {
    await this.menuItem(name).click();
  }
}
