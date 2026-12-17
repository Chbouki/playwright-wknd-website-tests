import { test, expect } from '../fixtures.js';

const language = 'en-US';

test('Visitor selects the language on the homepage', async ({
  page,
  homePage,
}) => {
  await test.step('Given I open the WKND homepage', async () => {
    await homePage.open();
  });

  await test.step('Then the language selector is visible', async () => {
    await expect(homePage.header.languageSelector).toBeVisible();
  });

  await test.step(`When I select the language "${language}"`, async () => {
    await homePage.header.selectLanguage(language);
  });

  await test.step('Then the en-US homepage opens with the WKND logo', async () => {
    await expect(page).toHaveURL(homePage.url);
    await expect(homePage.header.logo).toBeVisible();
  });

  await test.step('And the "Adventures" menu item is visible', async () => {
    await expect(homePage.header.menuItem('Adventures')).toBeVisible();
  });
});
