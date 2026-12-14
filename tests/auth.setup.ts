import { test as setup } from '@playwright/test';
import TrelloLoginPage from '../Pages/Trello-LoginPage';

const authFile = 'playwright/.auth/user.json';

setup('login to Trello', async ({ page }) => {
  const loginPage = new TrelloLoginPage(page);
  await page.goto('https://trello.com/login');
  await loginPage.enterEmail(process.env.TRELLO_EMAIL!);
  await loginPage.clickContinueButton();
  await loginPage.enterPassword(process.env.TRELLO_PASSWORD!);
  await loginPage.clickLoginButton();
  await page.waitForURL('**/boards**'); // wait until login has finished
  await page.context().storageState({ path: authFile });
});