import { test as setup, expect } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');
const authFile2 = path.join(__dirname, '../playwright/.auth/user2.json');

setup('authenticate', async ({ page }) => {
  // Perform authentication steps. Replace these actions with your own.
  await page.goto('/');
  await page.getByRole('link', {name: 'Sign in'}).click()
  await page.getByRole('textbox', {name:'email'}).fill(process.env.LOGIN_USER!)
  await page.getByRole('textbox' , {name:'password'}).fill(process.env.LOGIN_PASSWORD!)
  await page.getByRole('button', { name: 'Sign in' }).click()


  await expect(page.getByRole('link', { name: 'New Article' })).toBeVisible();

  // End of authentication steps.

  await page.context().storageState({ path: authFile });
});

setup('authenticate second user', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', {name: 'Sign in'}).click()
  await page.getByRole('textbox', {name:'email'}).fill(process.env.LOGIN_USER_2!)
  await page.getByRole('textbox' , {name:'password'}).fill(process.env.LOGIN_PASSWORD_2!)
  await page.getByRole('button', { name: 'Sign in' }).click()

  await expect(page.getByRole('link', { name: 'New Article' })).toBeVisible();

  await page.context().storageState({ path: authFile2 });
});