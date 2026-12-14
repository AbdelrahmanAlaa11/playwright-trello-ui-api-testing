import { test, expect, type Page } from '@playwright/test';
import { TrelloLoginPage } from '../Pages/Trello-LoginPage';
test.use({ storageState: { cookies: [], origins: [] } });

const URL = 'https://trello.com/login';

let trelloLoginPage: TrelloLoginPage;

test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    trelloLoginPage = new TrelloLoginPage(page);
});

test.describe('Trello Login Page', () => {


    test('login with valid credentials', async ({ page }) => {

        await trelloLoginPage.enterEmail(process.env.TRELLO_EMAIL!);
        await trelloLoginPage.clickContinueButton();
        await trelloLoginPage.enterPassword(process.env.TRELLO_PASSWORD!);
        await trelloLoginPage.clickLoginButton();
        await expect(page).toHaveURL(`https://trello.com/u/${process.env.TRELLO_USERNAME}/boards`);
    });






});

