import { test, expect } from '@playwright/test';

test.describe('login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/login');
  });

  test('page title', async ({ page }) => {
    await expect(page).toHaveTitle(/Login/);
  })

  test('login successful', async ({ page }) => {
    // todo: why is this not working?
    // await page.getByRole('textbox', { name: "emailOrUsername" }).fill("demo");

    await page.locator('input[name="emailOrUsername"]').fill("demo");
    await page.locator('input[name="password"]').fill("demo");

    await page.getByRole('button', { name: /log in/i }).click();

    await expect(page).toHaveURL("http://localhost:3000");
  })

  test('login fails', async ({ page }) => {
    await page.locator('input[name="emailOrUsername"]').fill("demo");
    await page.locator('input[name="password"]').fill("demo123");

    await page.getByRole('button', { name: /log in/i }).click();

    await expect(page).toHaveURL("http://localhost:3000/login");
    await expect(page.getByText('Invalid username or password')).toBeVisible();
  })

  test('missing username', async ({ page }) => {
    await page.locator('input[name="password"]').fill("demo");
    await page.getByRole('button', { name: /log in/i }).click();

    await expect(page).toHaveURL("http://localhost:3000/login");
    await expect(page.locator('input[name="emailOrUsername"]')).toHaveClass(/inputError/)
    await expect(page.locator('input[name="emailOrUsername"]')).toBeFocused();
  })

  test('missing password', async ({ page }) => {
    await page.locator('input[name="emailOrUsername"]').fill("demo");
    await page.getByRole('button', { name: /log in/i }).click();

    await expect(page).toHaveURL("http://localhost:3000/login");
    await expect(page.locator('input[name="password"]')).toHaveClass(/inputError/)
    await expect(page.locator('input[name="password"]')).toBeFocused();
  })
})
