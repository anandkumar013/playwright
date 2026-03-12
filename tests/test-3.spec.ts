import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Community' }).click();
  await page.getByRole('heading', { name: 'AmbassadorsDirect link to' }).click();
  await page.getByRole('heading', { name: 'AmbassadorsDirect link to' }).dblclick();
  await page.getByText('Welcome Welcome to the').click();
  await expect(page.locator('#ambassadors')).toContainText('Ambassadors');
});