import { type Page, Locator } from '@playwright/test';

export class BoardPage {
    readonly page: Page;
    readonly boardsHeader: Locator;
    readonly boardsList: Locator;
    readonly listNameInput: Locator;
    readonly addListButton: Locator;
    readonly boardsCards: Locator;
    readonly cardTitleInput: Locator;
    readonly addCardButton: Locator;
    readonly listOfActionsButtonsOnList: Locator;
    readonly archiveListButton: Locator;
    readonly archiveListConfirmationButton: Locator;
    readonly showMenuButton: Locator;
    readonly closeBoardButton: Locator;
    readonly closeBoardConfirmButton: Locator;
    readonly PermanentlyDeleteBoardButton: Locator;
    readonly deleteBoardConfirmationButton: Locator;
    readonly dismissButton: Locator;
    readonly verifyListName: Locator;

    constructor(page: Page) {
        this.page = page;
        this.boardsHeader = page.getByTestId('board-name-display');
        this.boardsList = page.getByRole('button', { name: 'Add a list', exact: true });
        this.listNameInput = page.getByPlaceholder('Enter list name…');
        this.addListButton = page.getByRole('button', { name: 'Add list', exact: true });
        this.boardsCards = page.getByTestId('list-add-card-button');
        this.cardTitleInput = page.getByLabel('Enter a title or paste a link');
        this.addCardButton = page.getByTestId('list-card-composer-add-card-button');
        this.listOfActionsButtonsOnList = page.getByRole('button', { name: 'More actions on' });
        this.archiveListButton = page.getByRole('button', { name: 'Archive this list' });
        this.archiveListConfirmationButton = page.getByRole('button', { name: 'Archive list', exact: true });
        this.showMenuButton = page.getByRole('button', { name: 'Show menu' });
        this.closeBoardButton = page.getByRole('button', { name: 'Close board', exact: true });
        this.closeBoardConfirmButton = page.getByRole('button', { name: 'Close', exact: true });
        this.PermanentlyDeleteBoardButton = page.getByRole('button', { name: 'Permanently delete board', exact: true });
        this.deleteBoardConfirmationButton = page.getByRole('button', { name: 'Delete', exact: true });
        this.dismissButton = page.getByRole('button', { name: 'Dismiss', exact: true });
        this.verifyListName = page.getByTestId('list-name');
    }

    async clickDismissButton() {
        await this.dismissButton.click();
    }

    async changeNameOfBoard(newName: string) {
        await this.boardsHeader.click();
        await this.boardsHeader.fill(newName);
        await this.boardsHeader.press('Enter');
    }

    async addNewList(listName: string) {
        await this.listNameInput.fill(listName);
        const listSaved = this.page.waitForResponse(
            (res) => res.url().split('?')[0].endsWith('/1/lists') && res.request().method() === 'POST',
        );
        await this.addListButton.click();
        await listSaved;

    }

    async addNewCard(cardTitle: string) {
        if (!(await this.cardTitleInput.isVisible())) {
            await this.boardsCards.click();
        }
        await this.cardTitleInput.fill(cardTitle);
        const cardSaved = this.page.waitForResponse(
            (res) => res.url().split('?')[0].endsWith('/1/cards') && res.request().method() === 'POST',
        );
        await this.addCardButton.click();
        await cardSaved;

    }

    async archiveList() {
        await this.listOfActionsButtonsOnList.click();
        await this.archiveListButton.click();
        await this.archiveListConfirmationButton.click();
    }

    async deleteBoard() {
        await this.showMenuButton.click();
        await this.closeBoardButton.click();
        await this.closeBoardConfirmButton.click();
        await this.showMenuButton.click();
        await this.PermanentlyDeleteBoardButton.click();
        await this.deleteBoardConfirmationButton.click();
    }







}
export default BoardPage;