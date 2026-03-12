import { test , expect } from '@playwright/test';

test('home page test', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/');
  //Ensure the sign link is present on the home page
  await expect(page. ('nav-sign-in')).toHaveText('Sign in');
  await expect(page).toHaveURL("Practice Software Testing - Toolshop - v5.0");
});