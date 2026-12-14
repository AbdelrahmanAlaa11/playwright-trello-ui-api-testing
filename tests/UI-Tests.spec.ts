import { test, expect, type Page } from '@playwright/test';
import { HomePage } from '../Pages/Home-Page';
import { trelloData } from '../Test-Data/Trello-Data';
import { BoardPage } from '../Pages/Board-Page';
const URL = 'https://trello.com/';
let homePage: HomePage;
let boardPage: BoardPage;

test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    homePage = new HomePage(page);
});

test.afterEach(async () => {
    await boardPage.deleteBoard();
});

async function openBoardsPage(page: Page) {
    await homePage.clickCreateBoardSubmitButton();
    boardPage = new BoardPage(page);
}

test.describe('Trello Home Page, Boards, Lists and Cards', () => {

    test('create a new board', async ({ page }) => {
        await homePage.clickDismissButton();
        await homePage.clickCreateBoardLabel();
        await homePage.clickCreateBoardButton();
        await homePage.enterBoardTitle(trelloData.board.name);
        await openBoardsPage(page);
        await expect(boardPage.boardsHeader).toHaveText(trelloData.board.name);
        await expect(page).toHaveTitle(`${trelloData.board.name} | Trello`);
    });

    test('create a new list', async ({ page }) => {
        await homePage.clickDismissButton();
        await homePage.clickCreateBoardLabel();
        await homePage.clickCreateBoardButton();
        await homePage.enterBoardTitle(trelloData.board.name);
        await openBoardsPage(page);
        await boardPage.addNewList(trelloData.list.name);
        await expect(page.getByTestId('list-name')).toHaveText(trelloData.list.name);
    });

    test('create a new card', async ({ page }) => {
        await homePage.clickDismissButton();
        await homePage.clickCreateBoardLabel();
        await homePage.clickCreateBoardButton();
        await homePage.enterBoardTitle(trelloData.board.name);
        await openBoardsPage(page);
        await boardPage.addNewList(trelloData.list.name);
        await boardPage.addNewCard(trelloData.card.name);
        await expect(page.getByTestId("card-name")).toHaveText(trelloData.card.name);
    });

    test('Create several cards in the same list', async ({ page }) => {
        await homePage.clickDismissButton();
        await homePage.clickCreateBoardLabel();
        await homePage.clickCreateBoardButton();
        await homePage.enterBoardTitle(trelloData.board.name);
        await openBoardsPage(page);
        await boardPage.addNewList(trelloData.list.name);
        await boardPage.addNewCard('Card 1');
        await boardPage.addNewCard('Card 2');
        await boardPage.addNewCard('Card 3');
        await expect(page.getByText('Card 1')).toBeVisible();
        await expect(page.getByText('Card 2')).toBeVisible();
        await expect(page.getByText('Card 3')).toBeVisible();

    });

    test('archive a list', async ({ page }) => {
        await homePage.clickDismissButton();
        await homePage.clickCreateBoardLabel();
        await homePage.clickCreateBoardButton();
        await homePage.enterBoardTitle(trelloData.board.name);
        await openBoardsPage(page);
        await boardPage.addNewList(trelloData.list.name);
        await boardPage.archiveList();
        await expect(page.getByTestId('list-name-textarea')).not.toBeVisible();

    });


    test('archive a list that have cards', async ({ page }) => {
        await homePage.clickDismissButton();
        await homePage.clickCreateBoardLabel();
        await homePage.clickCreateBoardButton();
        await homePage.enterBoardTitle(trelloData.board.name);
        await openBoardsPage(page);
        await boardPage.addNewList(trelloData.list.name);
        await boardPage.addNewCard(trelloData.card.name);
        await boardPage.archiveList();
        await expect(page.getByTestId('list-name-textarea')).not.toBeVisible();

    });


});