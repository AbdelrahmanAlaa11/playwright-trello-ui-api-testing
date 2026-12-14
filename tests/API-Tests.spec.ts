import { test, expect } from '@playwright/test';
import { TrelloBoardApiClient } from '../API-Clients/TrelloBoardApiClient';
import { trelloData } from '../Test-Data/Trello-Data';
import { TrelloListApiClient } from '../API-Clients/TrelloListApiClient';
import { TrelloCardApiClient } from '../API-Clients/TrelloCardApiClient';


let boardClient: TrelloBoardApiClient;
let listClient: TrelloListApiClient;
let cardClient: TrelloCardApiClient;


test.beforeEach(async ({ request }) => {
    boardClient = new TrelloBoardApiClient(request);
    listClient = new TrelloListApiClient(request);
    cardClient = new TrelloCardApiClient(request);

});


test.describe('Boards API', () => {


    test('Scenario-001: Verify a board is deleted', async () => {
        const res = await boardClient.createBoard(trelloData.board.name);
        expect(res.status()).toBe(200);
        const board = await res.json();
        const boardId = board.id;
        expect(board.name).toBe(trelloData.board.name);

        const delRes = await boardClient.deleteBoard(boardId);
        expect(delRes.status()).toBe(200);

        const getBoard = await boardClient.getBoard(boardId)
        expect(getBoard.status()).toBe(404);
    });



    test('Scenario-002: Verify a board is created with optional fields', async () => {
        const res = await boardClient.createBoard(trelloData.board.name, { defaultLabels: true, defaultLists: true, desc: 'Welcome to API Testing', prefs_permissionLevel: 'private', prefs_background: 'orange' });
        expect(res.status()).toBe(200);
        const board = await res.json();
        const boardId = board.id;
        expect(board.name).toBe(trelloData.board.name);
        expect(board.prefs.permissionLevel).toBe("private");
        expect(board.desc).toBe("Welcome to API Testing");

        const delBoard = await boardClient.deleteBoard(boardId);
        expect(delBoard.status()).toBe(200);
    });

    test('Scenario-003:Verify a board name and description are updated', async () => {
        const res = await boardClient.createBoard(trelloData.board.name);
        expect(res.status()).toBe(200);
        const board = await res.json();
        const boardId = board.id;
        expect(board.name).toBe(trelloData.board.name);

        const updateBoard = await boardClient.updateBoard(boardId, { name: "new board name", desc: "new board description created" });
        expect(updateBoard.status()).toBe(200);
        const updateBoardJson = await updateBoard.json();
        expect(updateBoardJson.name).toBe("new board name");
        expect(updateBoardJson.desc).toBe("new board description created");

        const getBoard = await boardClient.getBoard(boardId);
        expect(getBoard.status()).toBe(200);
        const getBoardJson = await getBoard.json();
        expect(getBoardJson.name).toBe("new board name");

        const delBoard = await boardClient.deleteBoard(boardId);
        expect(delBoard.status()).toBe(200);
    });


});



test.describe('Lists API', () => {

    test('Scenario-001: Verify a list is created on a new board', async () => {
        const res = await boardClient.createBoard(trelloData.board.name);
        expect(res.status()).toBe(200);
        const board = await res.json();
        const boardId = board.id;

        const listRes = await listClient.createList(trelloData.list.name, boardId);
        expect(listRes.status()).toBe(200);
        const listResJson = await listRes.json();
        const listId = listResJson.id;

        const getRes = await listClient.getList(listId);
        expect(getRes.status()).toBe(200);
        const getResJson = await getRes.json();
        expect(getResJson.name).toBe(trelloData.list.name);
        expect(getResJson.id).toBe(listId);

        const delBoard = await boardClient.deleteBoard(boardId);
        expect(delBoard.status()).toBe(200);
    });

    test('Scenario-002: Verify a list is renamed', async () => {
        const res = await boardClient.createBoard(trelloData.board.name);
        expect(res.status()).toBe(200);
        const board = await res.json();
        const boardId = board.id;

        const listRes = await listClient.createList(trelloData.list.name, boardId);
        expect(listRes.status()).toBe(200);
        const listResJson = await listRes.json();
        const listId = listResJson.id;

        const updateRes = await listClient.updateList(listId, "New List Name");
        expect(updateRes.status()).toBe(200);

        const getRes = await listClient.getList(listId);
        expect(getRes.status()).toBe(200);
        const getResJson = await getRes.json();
        expect(getResJson.name).toBe("New List Name");
        expect(getResJson.id).toBe(listId);

        const delBoard = await boardClient.deleteBoard(boardId);
        expect(delBoard.status()).toBe(200);

    });
    test('Scenario-003: Verify a list is archived', async () => {
        const res = await boardClient.createBoard(trelloData.board.name);
        expect(res.status()).toBe(200);
        const board = await res.json();
        const boardId = board.id;

        const listRes = await listClient.createList(trelloData.list.name, boardId);
        expect(listRes.status()).toBe(200);
        const listResJson = await listRes.json();
        const listId = listResJson.id;

        const archRes = await listClient.archiveList(listId);
        expect(archRes.status()).toBe(200);

        const getRes = await listClient.getList(listId);
        expect(getRes.status()).toBe(200);
        const getResJson = await getRes.json();
        expect(getResJson.closed).toBe(true);

        const delBoard = await boardClient.deleteBoard(boardId);
        expect(delBoard.status()).toBe(200);

    });
});





test.describe('Cards API', () => {

    test('Scenario-001: Verify a card is created on a new board', async () => {
        const res = await boardClient.createBoard(trelloData.board.name);
        expect(res.status()).toBe(200);
        const board = await res.json();
        const boardId = board.id;

        const listRes = await listClient.createList(trelloData.list.name, boardId);
        expect(listRes.status()).toBe(200);
        const listResJson = await listRes.json();
        const listId = listResJson.id;

        const cardRes = await cardClient.createCard(trelloData.card.name, listId);
        expect(cardRes.status()).toBe(200);
        const cardResJson = await cardRes.json();
        const cardId = cardResJson.id;

        const getRes = await cardClient.getCard(cardId);
        expect(getRes.status()).toBe(200);
        const getResJson = await getRes.json();
        expect(getResJson.name).toBe(trelloData.card.name);
        expect(getResJson.id).toBe(cardId);
        expect(getResJson.idList).toBe(listId);
        expect(getResJson.idBoard).toBe(boardId);

        const delBoard = await boardClient.deleteBoard(boardId);
        expect(delBoard.status()).toBe(200);
    });

    test('Scenario-002: Verify a card is renamed', async () => {
        const res = await boardClient.createBoard(trelloData.board.name);
        expect(res.status()).toBe(200);
        const board = await res.json();
        const boardId = board.id;

        const listRes = await listClient.createList(trelloData.list.name, boardId);
        expect(listRes.status()).toBe(200);
        const listResJson = await listRes.json();
        const listId = listResJson.id;

        const cardRes = await cardClient.createCard(trelloData.card.name, listId);
        expect(cardRes.status()).toBe(200);
        const cardResJson = await cardRes.json();
        const cardId = cardResJson.id;

        const updateRes = await cardClient.updateCard(cardId, { name: 'New Card Name' });
        expect(updateRes.status()).toBe(200);

        const getRes = await cardClient.getCard(cardId);
        expect(getRes.status()).toBe(200);
        const getResJson = await getRes.json();
        expect(getResJson.name).toBe('New Card Name');
        expect(getResJson.id).toBe(cardId);

        const delBoard = await boardClient.deleteBoard(boardId);
        expect(delBoard.status()).toBe(200);
    });

    test('Scenario-003: Verify a card is deleted', async () => {
        const res = await boardClient.createBoard(trelloData.board.name);
        expect(res.status()).toBe(200);
        const board = await res.json();
        const boardId = board.id;

        const listRes = await listClient.createList(trelloData.list.name, boardId);
        expect(listRes.status()).toBe(200);
        const listResJson = await listRes.json();
        const listId = listResJson.id;

        const cardRes = await cardClient.createCard(trelloData.card.name, listId);
        expect(cardRes.status()).toBe(200);
        const cardResJson = await cardRes.json();
        const cardId = cardResJson.id;

        const delCard = await cardClient.deleteCard(cardId);
        expect(delCard.status()).toBe(200);

        const getRes = await cardClient.getCard(cardId);
        expect(getRes.status()).toBe(404);

        const delBoard = await boardClient.deleteBoard(boardId);
        expect(delBoard.status()).toBe(200);
    });

});












