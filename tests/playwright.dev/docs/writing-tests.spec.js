// open playwright.dev 
//click on docs 
//Check getting started list exist 
const {test, expect} = require ('@playwright/test') 
test('test', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Docs' }).click();
  await expect(page.getByRole('button', { name: 'Getting Started' })).toBeVisible();
  await expect(page.locator('h1')).toContainText('Installation');
  await expect(page.getByRole('article')).toContainText('Playwright Test is an end-to-end test framework for modern web apps. It bundles test runner, assertions, isolation, parallelization and rich tooling. Playwright supports Chromium, WebKit and Firefox on Windows, Linux and macOS, locally or in CI, headless or headed, with native mobile emulation for Chrome (Android) and Mobile Safari.');
});