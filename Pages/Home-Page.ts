import { type Page, Locator } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly createBoardLabel: Locator;
    readonly createBoardButton: Locator;
    readonly boardTitleInput: Locator;
    readonly createBoardSubmitButton: Locator;
    readonly dismissButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.createBoardLabel = page.getByTestId('create-board-tile');
        this.createBoardButton = page.getByRole('button', { name: 'Create board', exact: true });
        this.boardTitleInput = page.getByRole('textbox', { name: 'Board title*' });
        this.createBoardSubmitButton = page.getByRole('button', { name: 'Create', exact: true });
        this.dismissButton = page.getByRole('button', { name: 'Dismiss', exact: true });


    }

    async clickCreateBoardLabel() {
        await this.createBoardLabel.click();
    }

    async clickCreateBoardButton() {
        await this.createBoardButton.click();
    }

    async enterBoardTitle(title: string) {
        await this.boardTitleInput.fill(title);
    }

    async clickCreateBoardSubmitButton() {
        await this.createBoardSubmitButton.click();
    }

    async clickDismissButton() {
        await this.dismissButton.click();
    }

}
export default HomePage;