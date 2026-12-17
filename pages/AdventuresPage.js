import { Header } from './components/Header.js';

export class AdventuresPage {
  constructor(page) {
    this.page = page;
    this.header = new Header(page);
    this.url = '/us/en/adventures.html';
  }

  card(name) {
    return this.page.locator('.cmp-tabs__tabpanel--active .cmp-image-list__item', { hasText: name });
  }

  async openCard(name) {
    await this.card(name).locator('.cmp-image-list__item-title-link').click();
  }
}
