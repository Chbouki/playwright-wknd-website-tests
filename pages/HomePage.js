import { Header } from './components/Header.js';

export class HomePage {
  constructor(page) {
    this.page = page;
    this.header = new Header(page);
    this.url = '/us/en.html';
  }

  async open() {
    await this.page.goto('/');
  }
}
