import { type APIRequestContext, type APIResponse } from '@playwright/test';


export class TrelloListApiClient {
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

    async createList(name: string, idBoard: string) {
        return this.request.post('lists', {
            params: { ...this.auth, name, idBoard }
        });
    }


    async archiveList(idList: string, value: boolean = true) {
        return this.request.put(`lists/${idList}/closed`, {
            params: { ...this.auth, value },
        });
    }

    async getList(idList: string) {
        return this.request.get(`lists/${idList}`, {
            params: this.auth,

        });
    }

    async updateList(idList: string, name: string) {
        return this.request.put(`lists/${idList}`, {
            params: { ...this.auth, name }

        });
    }






}
export default TrelloListApiClient;
