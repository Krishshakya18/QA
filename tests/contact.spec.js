import {test} from '@playwright/test';
import {LoginPage} from '../pageobject/login.po';
import {ContactPage} from '../pageobject/contact.po';
const loginData = require('../fixtures/loginFixtures.json');
const contactTestData = require('../fixtures/contactFixtures.json');
const { authenticateUser, createEntity , getEntity , validateEntity } = require('../utils/helper.spec.js');
let accessToken;

test.beforeEach(async ({page}) => {
    const login = new LoginPage(page);
    await page.goto('/');
    await login.login(loginData.validUser.username, loginData.validUser.password);
    await login.verifyValidationLogin();
});

test.describe('Contact Tests', () => {
        test('Contact ', async ({page,request}) => {
            await page.goto('https://thinking-tester-contact-list.herokuapp.com/contactList');
            const contactPage = new ContactPage(page);
            await contactPage.contactAdd(contactTestData.contactCreation.firstName, contactTestData.contactCreation.lastName, contactTestData.contactCreation.birthdate, contactTestData.contactCreation.email, contactTestData.contactCreation.phone, contactTestData.contactCreation.street, contactTestData.contactCreation.city, contactTestData.contactCreation.stateProvince, contactTestData.contactCreation.postalCode, contactTestData.contactCreation.country);
            await contactPage.validateContactCreated(contactTestData.contactCreation.firstName, contactTestData.contactCreation.lastName, contactTestData.contactCreation.birthdate, contactTestData.contactCreation.email, contactTestData.contactCreation.phone, contactTestData.contactCreation.street, contactTestData.contactCreation.city, contactTestData.contactCreation.stateProvince, contactTestData.contactCreation.postalCode, contactTestData.contactCreation.country);
            accessToken = await authenticateUser(loginData.validUser.username, loginData.validUser.password, {request});
            const id = await getEntity(accessToken, '/contacts','200', {request});
            await deleteEntity(accessToken, `/contacts/${id}`, {request});
            await validateEntity(accessToken, `/contacts/${id}`,'404', {request});
    });
        test('Contact Edit test', async ({page , request}) => {
            const data = {
                "firstName": "John",
                "lastName": "Doe",
                "birthdate": "1990-06-30",
                "email": "johndoe@gmail.com",
                "street": "Address1",
                "city": "City1",
                "stateProvince": "State1",
                "postalCode": "12345",
                "country": "Nepal"
            };
            const contact = new ContactPage(page);
            accessToken = await authenticateUser(loginData.validUser.username, loginData.validUser.password, {request});
            await createEntity(data, accessToken, '/contacts',{request});
            await page.reload();
            await contact.viewContact(data.firstName, data.lastName);
            await contact.contactEdit(contactTestData.contactEdit.firstName);
            await contact.validateContactCreated(contactTestData.contactEdit.firstName, contactTestData.contactEdit.lastName, contactTestData.contactEdit.birthdate, contactTestData.contactEdit.email, contactTestData.contactEdit.phone, contactTestData.contactEdit.street, contactTestData.contactEdit.city, contactTestData.contactEdit.stateProvince, contactTestData.contactEdit.postalCode, contactTestData.contactEdit.country);
            
        })
        test('Contact Delete test',async ({page, request}) => {
                const data = {
                    "firstName": "John",
                    "lastName": "Doe",
                    "birthdate": "1990-06-30",
                    "email": "johndoe@gmail.com",
                    "street": "Address1",
                    "city": "City1",
                    "stateProvince": "State1",
                    "postalCode": "12345",
                    "country": "Nepal"
                };
                const contact = new ContactPage(page);
                accessToken = await authenticateUser(loginData.validUser.username, loginData.validUser.password, {request});
                await createEntity(data, accessToken, '/contacts',{request});
                page.reload();
                await contact.viewContact(data.firstName, data.lastName);
                const id = await getEntity(accessToken, '/contacts','200', {request});
                
                await contact.deleteContact();
                await validateEntity(accessToken, `/contacts/${id}`,'404', {request});

            })
        })
