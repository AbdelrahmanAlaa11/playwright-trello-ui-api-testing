import { test, expect, type Page } from '@playwright/test';
import { TrelloBoardApiClient } from '../API-Clients/TrelloBoardApiClient';
import { trelloData } from '../Test-Data/Trello-Data';
import { TrelloListApiClient } from '../API-Clients/TrelloListApiClient';
import { TrelloCardApiClient } from '../API-Clients/TrelloCardApiClient';
import { HomePage } from '../Pages/Home-Page';
import { BoardPage } from '../Pages/Board-Page';

let boardClient: TrelloBoardApiClient;
let listClient: TrelloListApiClient;
let cardClient: TrelloCardApiClient;
let homePage: HomePage;
let boardPage: BoardPage;



test.beforeEach(async ({ request, page }) => {
    boardClient = new TrelloBoardApiClient(request);
    listClient = new TrelloListApiClient(request);
    cardClient = new TrelloCardApiClient(request);
    homePage = new HomePage(page);
    boardPage = new BoardPage(page);

});


test.describe('Trello UI and API Integration', () => {

    test('Scenario-001: Verify a board created via API is displayed in the UI', async ({ page }) => {
        const res = await boardClient.createBoard(trelloData.board.name);
        expect(res.status()).toBe(200);
        const board = await res.json();
        const boardId = board.id;
        const boardUrl = board.url;

        try {

            await page.goto(boardUrl);
            await expect(boardPage.boardsHeader).toHaveText(trelloData.board.name);

        }
        finally {
            const delRes = await boardClient.deleteBoard(boardId);
            expect(delRes.status()).toBe(200);

        }


    });

    test('Scenario-002: Verify a list created via API is displayed on the board in the UI', async ({ page }) => {
        const res = await boardClient.createBoard(trelloData.board.name, { defaultLists: false });
        expect(res.status()).toBe(200);
        const board = await res.json();
        const boardId = board.id;
        const boardUrl = board.url;

        const listRes = await listClient.createList(trelloData.list.name, boardId);
        expect(listRes.status()).toBe(200);

        try {

            await page.goto(boardUrl);
            await expect(boardPage.verifyListName).toHaveText(trelloData.list.name);
        }
        finally {
            const delRes = await boardClient.deleteBoard(boardId);
            expect(delRes.status()).toBe(200);




        }

    });

    test('Scenario-003: Verify a card created via API is displayed in its list in the UI', async ({ page }) => {
        const res = await boardClient.createBoard(trelloData.board.name, { defaultLists: false });
        expect(res.status()).toBe(200);
        const board = await res.json();
        const boardId = board.id;
        const boardUrl = board.url;

        const listRes = await listClient.createList(trelloData.list.name, boardId);
        expect(listRes.status()).toBe(200);
        const listJson = await listRes.json();
        const listId = listJson.id;

        const cardRes = await cardClient.createCard(trelloData.card.name, listId);
        expect(cardRes.status()).toBe(200);

        try {

            await page.goto(boardUrl);
            await expect(page.getByText(trelloData.card.name)).toBeVisible();



        }

        finally {
            const delRes = await boardClient.deleteBoard(boardId);
            expect(delRes.status()).toBe(200);


        }


    });

    test('Scenario-004: Verify board, list and card renamed via API are reflected in the UI', async ({ page }) => {
        const res = await boardClient.createBoard(trelloData.board.name, { defaultLists: false });
        expect(res.status()).toBe(200);
        const board = await res.json();
        const boardId = board.id;
        const boardUrl = board.url;

        const updRes = await boardClient.updateBoard(boardId, { name: 'New Board Name' });
        expect(updRes.status()).toBe(200);

        const listRes = await listClient.createList(trelloData.list.name, boardId);
        expect(listRes.status()).toBe(200);
        const listJson = await listRes.json();
        const listId = listJson.id;

        const updList = await listClient.updateList(listId, "New List Name");
        expect(updList.status()).toBe(200);

        const cardRes = await cardClient.createCard(trelloData.card.name, listId);
        expect(cardRes.status()).toBe(200);
        const cardJson = await cardRes.json();
        const cardId = cardJson.id;

        const updCard = await cardClient.updateCard(cardId, { name: "New Card Name" });
        expect(updCard.status()).toBe(200);

        try {
            await page.goto(boardUrl);
            await expect(boardPage.boardsHeader).toHaveText('New Board Name');
            await expect(boardPage.verifyListName).toHaveText('New List Name');
            await expect(page.getByText('New Card Name')).toBeVisible();




        }
        finally {
            const delRes = await boardClient.deleteBoard(boardId);
            expect(delRes.status()).toBe(200);


        }








    });

    test('Scenario-005: Verify a list archived via API is no longer displayed in the UI', async ({ page }) => {
        const res = await boardClient.createBoard(trelloData.board.name, { defaultLists: false });
        expect(res.status()).toBe(200);
        const board = await res.json();
        const boardId = board.id;
        const boardUrl = board.url;

        const listRes = await listClient.createList(trelloData.list.name, boardId);
        expect(listRes.status()).toBe(200);
        const listJson = await listRes.json();
        const listId = listJson.id;

        const archListRes = await listClient.archiveList(listId)
        expect(archListRes.status()).toBe(200);

        try {
            await page.goto(boardUrl);
            await expect(boardPage.boardsHeader).toHaveText(trelloData.board.name);
            await expect(page.getByText(trelloData.list.name)).toBeHidden();


        }
        finally {
            const delRes = await boardClient.deleteBoard(boardId);
            expect(delRes.status()).toBe(200);

        }


    });

    test('Scenario-006: Verify a card deleted via API is removed from the UI', async ({ page }) => {
        const res = await boardClient.createBoard(trelloData.board.name, { defaultLists: false });
        expect(res.status()).toBe(200);
        const board = await res.json();
        const boardId = board.id;
        const boardUrl = board.url;

        const listRes = await listClient.createList(trelloData.list.name, boardId);
        expect(listRes.status()).toBe(200);
        const listJson = await listRes.json();
        const listId = listJson.id;

        const cardRes = await cardClient.createCard(trelloData.card.name, listId);
        expect(cardRes.status()).toBe(200);
        const cardJson = await cardRes.json();
        const cardId = cardJson.id

        const delCard = await cardClient.deleteCard(cardId);
        expect(delCard.status()).toBe(200);

        try {
            await page.goto(boardUrl);
            await expect(boardPage.verifyListName).toHaveText(trelloData.list.name);
            await expect(page.getByText(trelloData.card.name)).toBeHidden();

        }
        finally {
            const delRes = await boardClient.deleteBoard(boardId);
            expect(delRes.status()).toBe(200);





        }




    });

});