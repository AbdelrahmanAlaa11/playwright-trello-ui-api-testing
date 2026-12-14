import { type APIRequestContext, type APIResponse } from '@playwright/test';


export type CreateCardOptions = {

    desc?: string;
    pos?: 'top' | 'bottom' | number;
    name?: string;

}

export class TrelloCardApiClient {

    readonly request: APIRequestContext;
    private readonly auth: { key: string, token: string };

    constructor(request: APIRequestContext) {
        this.request = request;
        this.auth = { key: process.env.TRELLO_API_KEY!, token: process.env.TRELLO_API_TOKEN! }

    }

    async logResponse(res: APIResponse) {
        console.log('Status:', res.status());
        console.log('Body:', JSON.stringify(await res.json(), null, 2));
    }

    async createCard(name: string, idList: string, options: CreateCardOptions = {}) {
        return this.request.post('cards/', {
            params: { ...this.auth, name, idList, ...options },


        });
    }

    async deleteCard(cardId: string) {
        return this.request.delete(`cards/${cardId}`, {
            params: this.auth,

        });

    }

    async updateCard(cardId: string, options: CreateCardOptions = {}) {
        return this.request.put(`cards/${cardId}`, {

            params: { ...this.auth, ...options },

        });
    }

    async getCard(cardId: string) {
        return this.request.get(`cards/${cardId}`, {
            params: this.auth,
        });


    }








}

export default TrelloCardApiClient;