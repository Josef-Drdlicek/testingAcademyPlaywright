// tests/coworkers.spec.js
const { test, expect } = require('@playwright/test');

test.describe('coworkers.ai - základní testy', () => {
  test('Homepage se načte a obsahuje správný titulek', async ({ page }) => {
    await page.goto('https://www.coworkers.ai/');
    await expect(page).toHaveTitle(/coworkers\.ai/i);
  });

  test('Headline na homepage je viditelný a obsahuje správný text', async ({ page }) => {
    await page.goto('https://www.coworkers.ai/');
    const headline = page.locator('h1');
    await expect(headline).toBeVisible();
    await expect(headline).toContainText(/AI asistenti pro zákaznickou komunikaci/i);
  });

  test('Tlačítko Demo zdarma funguje a otevře formulář', async ({ page }) => {
    await page.goto('https://www.coworkers.ai/');
    const demoBtn = page.locator('a', { hasText: /Demo zdarma/i });
    await expect(demoBtn).toBeVisible();
    await demoBtn.click();
    await expect(page).toHaveURL(/.*demo-contact.*/i);
    const emailInput = page.locator('input[type="email"]');
    await expect(emailInput).toBeVisible();
  });
});
