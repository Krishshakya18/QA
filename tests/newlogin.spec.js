import {test } from '@playwright/test';
import { LoginPage } from '../pageobject/login.po';
const loginData = require('../fixtures/loginFixtures.json');

test.beforeEach(async ({ page }) => {
    await page.goto('/');

})

test.describe('valid Login Tests', () => {
    test.skip('login with valid credentials', async ({ page }) => {
        const login = new LoginPage(page);
        await login.login(loginData.validUser.username, loginData.validUser.password);
        await login.verifyValidationLogin();
    });
})

test.describe('Invalid Login Tests', () => {
    test.skip('login with invalid username and invalid password', async ({ page }) => {
        const login = new LoginPage(page);
        await login.login(loginData.invalidUser.username, loginData.invalidUser.password);
        await login.verifyInvalidLogin();
    });

    test.skip('login with invalid username and valid password', async ({ page }) => {
        const login = new LoginPage(page);
        await login.login(loginData.invalidUser.username, loginData.validUser.password);
        await login.verifyInvalidLogin();
    });

    test.skip('login with valid username and invalid password', async ({ page }) => {
        const login = new LoginPage(page);
        await login.login(loginData.validUser.username, loginData.invalidUser.password);
        await login.verifyInvalidLogin();
    });

    test.skip('login with empty username and empty password', async ({ page }) => {
        const login = new LoginPage(page);
        await login.login("", "");
        await login.verifyInvalidLogin();
    });
});


