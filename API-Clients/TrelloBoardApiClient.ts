import { type APIRequestContext, type APIResponse } from '@playwright/test';


export type CreateBoardOptions = {
    defaultLabels?: boolean;
    defaultLists?: boolean;
    desc?: string;
    prefs_permissionLevel?: 'private' | 'public' | 'org';
    prefs_background?: 'blue' | 'orange' | 'green' | 'red' | 'purple';
    name?: string;

}

export class TrelloBoardApiClient {
    readonly request: APIRequestContext;
    private readonly auth: { key: string, token: string };

    constructor(request: APIRequestContext) {
        this.request = request;
        this.auth = {
            key: process.env.TRELLO_API_KEY!,
            token: process.env.TRELLO_API_TOKEN!
        };
    }

    async logResponse(res: APIResponse) {
        console.log('Status:', res.status());
        console.log('Body:', JSON.stringify(await res.json(), null, 2));
    }

    async createBoard(name: string, options: CreateBoardOptions = {}) {

        return this.request.post('boards/', {
            params: { ...this.auth, name, ...options },
        });
    }

    async deleteBoard(boardId: string) {
        return this.request.delete(`boards/${boardId}`, {
            params: this.auth,
        });
    }

    async updateBoard(boardId: string, options: CreateBoardOptions) {
        return this.request.put(`boards/${boardId}`, {
            params: { ...this.auth, ...options },
        });
    }

    async getBoard(boardId: string) {
        return this.request.get(`boards/${boardId}`, {
            params: this.auth,
        });

    }





}
export default TrelloBoardApiClient;
