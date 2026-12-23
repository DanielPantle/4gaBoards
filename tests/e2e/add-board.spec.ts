import { test, expect } from '@playwright/test';

test.describe('add board', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
    await expect(page.getByRole('heading', { name: 'Log in' })).toBeVisible();

    // login
    await page.locator('input[name="emailOrUsername"]').fill("demo");
    await page.locator('input[name="password"]').fill("demo");
    await page.getByRole('button', { name: /log in/i }).click();

    // wait for dashboard
    await expect(page).toHaveURL("http://localhost:3000");
    await expect(page.locator('div[title="Dashboard"]')).toBeVisible();

    // open "Add board" dialog
    await page.getByRole("button", { name: "Add Board" }).click();
  });

  test('adding board successfully', async ({ page }) => {
    const boardName = 'Test board';

    await page.getByRole('textbox', { name: 'Enter board name...' }).fill(boardName);
    await page.getByRole('button', { name: 'Open dropdown' }).first().click();

    // select project
    await page.getByPlaceholder('Select project').click();
    await page.getByPlaceholder('Select project').fill("Getting started");
    await page.keyboard.press('Enter');

    await page.getByRole('dialog').getByRole('button', { name: 'Add Board' }).click();

    await expect(page).toHaveURL(/http:\/\/localhost:3000\/boards\/*/);
    await expect(page).toHaveTitle(`${boardName} · Getting started | 4ga Boards`);
  })

  test('adding board fails with missing name', async ({ page }) => {
    await page.getByRole('button', { name: 'Open dropdown' }).first().click();

    // select project
    await page.getByPlaceholder('Select project').click();
    await page.getByPlaceholder('Select project').fill("Getting started");
    await page.keyboard.press('Enter');

    await page.getByRole('dialog').getByRole('button', { name: 'Add Board' }).click();

    await expect(page).toHaveURL(/http:\/\/localhost:3000/);
    await expect(page.getByRole('textbox', { name: 'Enter board name...' })).toBeFocused();
  })

  test('importing board from 4ga boards', async ({ page }) => {
    const boardName = 'board';

    const fileChooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Import' }).click();
    await page.getByRole('button', { name: 'From 4ga Boards' }).click();
    (await fileChooserPromise).setFiles('tests/e2e/data/board.tgz');

    // select project
    await page.getByPlaceholder('Select project').click();
    await page.getByPlaceholder('Select project').fill("Getting started");
    await page.keyboard.press('Enter');

    await page.getByRole('button', { name: 'Import Board' }).click();

    await expect(page).toHaveURL(/http:\/\/localhost:3000\/boards\/*/);
    await expect(page).toHaveTitle(`${boardName} · Getting started | 4ga Boards`);
  })
})
