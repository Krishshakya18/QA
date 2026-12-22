# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: contact.spec.js >> Contact Tests >> Contact Edit test
- Location: tests/contact.spec.js:27:14

# Error details

```
TypeError: this.waitForTimeout is not a function
```

# Page snapshot

```yaml
- generic [active] [ref=f4e1]:
  - generic [ref=f4e2]:
    - banner [ref=f4e3]:
      - heading "Edit Contact" [level=1] [ref=f4e4]
      - button "Logout" [ref=f4e5]
    - generic [ref=f4e6]:
      - paragraph [ref=f4e7]:
        - text: "First Name:"
        - textbox "First Name:" [ref=f4e8]
      - paragraph [ref=f4e9]:
        - text: "Last Name:"
        - textbox "Last Name:" [ref=f4e10]
      - paragraph [ref=f4e11]:
        - text: "Date of Birth:"
        - textbox "Date of Birth:" [ref=f4e12]
      - paragraph [ref=f4e13]:
        - text: "Email:"
        - textbox "Email:" [ref=f4e14]
      - paragraph [ref=f4e15]:
        - text: "Phone:"
        - textbox "Phone:" [ref=f4e16]
      - paragraph [ref=f4e17]:
        - text: "Street Address 1:"
        - textbox "Street Address 1:" [ref=f4e18]
      - paragraph [ref=f4e19]:
        - text: "Street Address 2:"
        - textbox "Street Address 2:" [ref=f4e20]
      - paragraph [ref=f4e21]:
        - text: "City:"
        - textbox "City:" [ref=f4e22]
      - paragraph [ref=f4e23]:
        - text: "State or Province:"
        - textbox "State or Province:" [ref=f4e24]
      - paragraph [ref=f4e25]:
        - text: "Postal Code:"
        - textbox "Postal Code:" [ref=f4e26]
      - paragraph [ref=f4e27]:
        - text: "Country:"
        - textbox "Country:" [ref=f4e28]
    - paragraph [ref=f4e29]:
      - button "Submit" [ref=f4e30]
      - button "Cancel" [ref=f4e31]
  - contentinfo [ref=f4e32]:
    - paragraph [ref=f4e33]: Created by Kristin Jackvony, Copyright 2021
```

# Test source

```ts
  1   | const {expect} = require('@playwright/test');
  2   | 
  3   | exports.ContactPage = class ContactPage {
  4   |     constructor(page) {
  5   |         this.page = page;
  6   |         this.addContact = '//button[@id="add-contact"]';
  7   |         this.firstName = '#firstName';
  8   |         this.lastName = '#lastName';
  9   |         this.dob = '//input[@placeholder="yyyy-MM-dd"]';
  10  |         this.email = '//input[@id="email"]';
  11  |         this.phone = '//input[@id="phone"]';
  12  |         this.address = '//input[@placeholder="Address 1"]';
  13  |         this.city = '//input[@placeholder="City"]';
  14  |         this.state = '//input[@placeholder="State or Province"]';
  15  |         this.postal = '//input[@placeholder="Postal Code"]';
  16  |         this.country = '//input[@placeholder="Country"]';
  17  |         this.Save = '//button[@id="submit"]';
  18  |         this.savedFirstName = '//span[@id="firstname"]';
  19  |         this.savedLastName = '//span[@id="lastname"]';
  20  |         this.savedDOB = '//span[@id="birthdate"]';
  21  |         this.savedEmail = '//span[@id="email"]';
  22  |         this.savedPhone = '//span[@id="phone"]';
  23  |         this.savedAddress = '//span[@id="street"]';
  24  |         this.savedCity = '//span[@id="city"]';
  25  |         this.savedState = '//span[@id="stateprovince"]';
  26  |         this.savedPostal = '//span[@id="postalCode"]';
  27  |         this.savedCountry = '//span[@id="country"]';
  28  |         this.viewCreatedContact ='//th[contains(text(),"Name")]//following::td[1]';
  29  |         this.editContact = '//button[@id="edit-contact"]';
  30  |         this.deleteContactButton = '//button[@id="delete"]';
  31  |     }
  32  | 
  33  |     async contactAdd(firstname, lastname, dateOfBirth, email, phone, address, city, state, postal, country) {
  34  |         await this.page.locator(this.addContact).click();
  35  |         await this.page.locator(this.firstName).fill(firstname);
  36  |         await this.page.locator(this.lastName).fill(lastname);
  37  |         await this.page.locator(this.dob).fill(dateOfBirth);
  38  |         await this.page.locator(this.email).fill(email);
  39  |         await this.page.locator(this.phone).fill(phone);
  40  |         await this.page.locator(this.address).fill(address);
  41  |         await this.page.locator(this.city).fill(city);
  42  |         await this.page.locator(this.state).fill(state);
  43  |         await this.page.locator(this.postal).fill(postal);
  44  |         await this.page.locator(this.country).fill(country);
  45  |         await this.page.waitForTimeout(3000);
  46  |         await this.page.locator(this.Save).click();
  47  |     }
  48  | 
  49  |     async validateContactCreated(firstname, lastname, dateOfBirth, email, phone, address, city, state, postal, country) {
  50  |         const fNameValidation = await this.page.locator(this.savedFirstName);
  51  |         const lNameValidation = await this.page.locator(this.savedLastName);
  52  |         const dobValidation = await this.page.locator(this.savedDOB);
  53  |         const emailValidation = await this.page.locator(this.savedEmail);
  54  |         const phoneValidation = await this.page.locator(this.savedPhone);
  55  |         const addressValidation = await this.page.locator(this.savedAddress);
  56  |         const cityValidation = await this.page.locator(this.savedCity);
  57  |         const stateValidation = await this.page.locator(this.savedState);
  58  |         const postalValidation = await this.page.locator(this.savedPostal);
  59  |         const countryValidation = await this.page.locator(this.savedCountry);
  60  |         await expect(fNameValidation).toHaveText(firstname);
  61  |         await expect(lNameValidation).toHaveText(lastname);
  62  |         await expect(dobValidation).toHaveText(dateOfBirth);
  63  |         await expect(emailValidation).toHaveText(email);
  64  |         await expect(phoneValidation).toHaveText(phone);
  65  |         await expect(addressValidation).toHaveText(address);
  66  |         await expect(cityValidation).toHaveText(city);
  67  |         await expect(stateValidation).toHaveText(state);
  68  |         await expect(postalValidation).toHaveText(postal);
  69  |         await expect(countryValidation).toHaveText(country);
  70  |     }
  71  | 
  72  | 
  73  | async viewContact(firstName, lastName) {
  74  |     const contact = this.page.locator(
  75  |         `//td[contains(text(),"${firstName} ${lastName}")]`
  76  |     );
  77  | 
  78  |     await expect(contact).toBeVisible();
  79  |     await contact.click();
  80  | }
  81  |     
  82  | 
  83  |     async contactEdit(firstName) {
  84  |         await this.page.locator(this.editContact).click();
> 85  |         await this.waitForTimeout(3000);
      |                    ^ TypeError: this.waitForTimeout is not a function
  86  |         await this.page.locator(this.firstName).clear();
  87  |         await this.page.locator(this.firstName).fill(firstName);
  88  |         await this.page.waitForTimeout(3000);
  89  |         await this.page.locator(this.Save).click();
  90  | 
  91  |     }
  92  | 
  93  |     async deleteContact() {
  94  |         await this.page.waitForTimeout(2000);
  95  |         this.page.once('dialog', async dialog => {
  96  |             console.log(`Dialog message:b ${dialog.message()}`);
  97  |             await dialog.accept();//use dialog.dismiss()if you want to cancel instead
  98  |             
  99  |         });
  100 |         await this.page.locator(this.deleteContactButton).click();
  101 |     
  102 |     }
  103 | }
```