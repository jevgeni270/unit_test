const { test, expect } = require('@playwright/test');

const TODO_URL = 'https://demo.playwright.dev/todomvc/';

test.beforeEach(async ({ page }) => {
  await page.goto(TODO_URL);
});

// TEST 1 – NÄIDIS: kasutaja saab ülesande lisada.
test('kasutaja saab lisada ülesande', async ({ page }) => {
  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill('Õpi UI testimist');
  await input.press('Enter');

  await expect(page.getByText('Õpi UI testimist')).toBeVisible();
});

// TEST 2 – ÕPILANE: kasutaja saab ülesande lõpetatuks märkida.
test('kasutaja saab ülesande lõpetatuks märkida', async ({ page }) => {
  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill('Esimene test');
  await input.press('Enter');

  const task = page.locator('.todo-list li').filter({ hasText: 'Esimene test' });
  const checkbox = task.getByRole('checkbox');
  await checkbox.check();

  await expect(checkbox).toBeChecked();
});

// TEST 3 – ÕPILANE: kasutaja saab ülesande kustutada.
test('kasutaja saab ülesande kustutada', async ({ page }) => {
  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill('Kustutatav ülesanne');
  await input.press('Enter');

  const task = page.locator('.todo-list li').filter({ hasText: 'Kustutatav ülesanne' });
  await task.hover();
  await task.locator('button.destroy').click();

  await expect(page.getByText('Kustutatav ülesanne')).toHaveCount(0);
});

// LISAÜLESANNE: kasutaja saab lisada mitu ülesannet.
test('kasutaja saab lisada kaks ülesannet', async ({ page }) => {
  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill('Esimene ülesanne');
  await input.press('Enter');

  await input.fill('Teine ülesanne');
  await input.press('Enter');

  await expect(page.locator('.todo-list li')).toHaveCount(2);
});