import { test, expect } from '@playwright/test';

test.beforeEach( async ({ page }) => {
  await page.goto('https:thinking-tester-contact-list.herokuapp.com');

})

test.skip('login with valid credentials', async ({ page }) => {

  await page.getByRole('textbox', { name: 'Username' }).fill('validUser');
  await page.getByRole('textbox', { name: 'Password' }).fill('validPassword');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/contactList');
})

test.skip('login with invalid credentials', async ({ page }) => {

  await page.getByRole('textbox', { name: 'Username' }).fill('invalidUser');
  await page.getByRole('textbox', { name: 'Password' }).fill('invalidPassword');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('paragraph', { name: 'Error Message' })).toHaveText('Invalid username or password');
})

test.skip('login with empty credentials', async ({ page }) => {

  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('paragraph', { name: 'Error Message' })).toHaveText('Please enter username and password');
})

test.skip('login with empty username', async ({ page }) => {

  await page.getByRole('textbox', { name: 'Password' }).fill('validPassword');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('paragraph', { name: 'Error Message' })).toHaveText('Please enter username');
})

test.skip('login with empty password', async ({ page }) => {

  await page.getByRole('textbox', { name: 'Username' }).fill('validUser');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('paragraph', { name: 'Error Message' })).toHaveText('Please enter password');
})