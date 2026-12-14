import { type Page, type Locator } from '@playwright/test';

export class TrelloLoginPage {
    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly continueButton: Locator;
    constructor(page: Page) {
        this.page = page
        this.emailInput = page.getByRole('textbox', { name: 'Email' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Log in', exact: true });
        this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });
    }



    async enterEmail(email: string) {
        await this.emailInput.fill(email);
    }


    async enterPassword(password: string) {
        await this.passwordInput.fill(password);
    }


    async clickLoginButton() {
        await this.loginButton.click();
    }

    async clickContinueButton() {
        await this.continueButton.click();
    }
    
}
export default TrelloLoginPage;