// @ts-check
import { test, expect } from '@playwright/test';

test('test form submission', async ({ page }) => {
  await page.goto('https://test.netlify.app/');
  await page.locator('#name').fill('Afik');
  await page.locator('#email').fill('afik@test.com');
  await page.locator('#phone').fill('0555555555');
  await page.locator('#company').fill('Test Company');
  await page.locator('#website').fill('https://test.com');
  await page.locator('select[name="number_of_employees"]').selectOption('51-500');
  await page.screenshot({'path':'screenshots/form-filled.png'});
  await page.getByRole('button',{name:'Request a call back'}).click();
  await page.waitForURL('https://test.netlify.app/thank-you.html*');
  console.log('Successfully reached the thank you page.');
});

