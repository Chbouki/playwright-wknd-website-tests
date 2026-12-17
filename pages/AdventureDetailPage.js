import { Header } from './components/Header.js';

export class AdventureDetailPage {
  constructor(page) {
    this.page = page;
    this.header = new Header(page);
  }

  tab(name) {
    return this.page.locator('.cmp-tabs__tab', { hasText: new RegExp(`^${name}$`) });
  }
}
