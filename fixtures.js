import { test as base, expect } from '@playwright/test';
import { HomePage } from './pages/HomePage.js';
import { AdventuresPage } from './pages/AdventuresPage.js';
import { AdventureDetailPage } from './pages/AdventureDetailPage.js';

export const test = base.extend({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  adventuresPage: async ({ page }, use) => {
    await use(new AdventuresPage(page));
  },
  adventureDetailPage: async ({ page }, use) => {
    await use(new AdventureDetailPage(page));
  },
});

export { expect };
