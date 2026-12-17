import { test, expect } from '../fixtures.js';

const adventure = 'Bali Surf Camp';
const tabs = ['Overview', 'Itinerary', 'What to Bring'];
const yellow = 'rgb(255, 234, 0)';

test('Visitor opens the Bali Surf Camp adventure from the Adventures page', async ({
  page,
  homePage,
  adventuresPage,
  adventureDetailPage,
}) => {
  await test.step('Given I open the WKND homepage', async () => {
    await homePage.open();
  });

  await test.step('When I click the "Adventures" menu item', async () => {
    await homePage.header.clickMenuItem('Adventures');
  });

  await test.step('Then the "Adventures" menu item is highlighted in yellow', async () => {
    await expect(page).toHaveURL(adventuresPage.url);
    await expect(adventuresPage.header.menuItem('Adventures')).toHaveCSS('background-color', yellow);
  });

  await test.step(`And the "${adventure}" card is visible`, async () => {
    await expect(adventuresPage.card(adventure)).toBeVisible();
  });

  await test.step(`When I open the "${adventure}" card`, async () => {
    await adventuresPage.openCard(adventure);
  });

  await test.step('Then I see the tabs Overview, Itinerary and What to Bring', async () => {
    await expect(page).toHaveTitle(adventure);
    for (const tab of tabs) {
      await expect(adventureDetailPage.tab(tab)).toBeVisible();
    }
  });
});
