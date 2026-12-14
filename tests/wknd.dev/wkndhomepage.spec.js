
import { test, expect } from '@playwright/test';

test('Verify WKND homepage', async ({ page }) => {

  // 1. Open the homepage
  await page.goto('https://www.wknd.site/us/en.html');

  // 2. Verify the page URL
  await expect(page).toHaveURL('https://wknd.site/us/en.html');

  // 3. Verify the main heading
  await expect(
    page.getByRole('heading', { name: 'WKND Adventures' })
  ).toBeVisible();

  // 4. Verify the Adventures navigation link
  await expect(
    page.getByRole('link', { name: 'Adventures' }).first()
  ).toBeVisible();

});