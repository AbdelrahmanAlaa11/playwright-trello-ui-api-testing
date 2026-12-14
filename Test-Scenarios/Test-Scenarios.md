# Test Scenarios

This page lists the test scenarios covered in this project. The tests check [Trello](https://trello.com) through its web UI, its REST API, and both together.

**22 test cases across 4 suites**

| Suite | File | Type | Tests |
|---|---|---|---|
| Login | `tests/Login_Page.spec.ts` | UI | 1 |
| Boards, Lists and Cards | `tests/UI-Tests.spec.ts` | UI | 6 |
| Boards, Lists and Cards API | `tests/API-Tests.spec.ts` | API | 9 |
| UI and API Integration | `tests/UI-API-Tests.spec.ts` | UI + API | 6 |

---

## 1. Login (UI)

| # | Scenario | Expected result |
|---|---|---|
| 1 | Log in with valid credentials | The user lands on their boards page |

## 2. Boards, Lists and Cards (UI)

Each test creates its own board through the UI and deletes it afterwards.

| # | Scenario | Expected result |
|---|---|---|
| 1 | Create a new board | The board header and the page title show the board name |
| 2 | Create a new list | The list appears on the board with the given name |
| 3 | Create a new card | The card appears in the list with the given name |
| 4 | Create several cards in the same list | All three cards are visible in the list |
| 5 | Archive a list | The list is no longer shown on the board |
| 6 | Archive a list that has cards | The list and its cards are no longer shown on the board |

## 3. Boards, Lists and Cards (API)

Each test creates its own data and checks both the status code and the response body.

**Boards**

| # | Scenario | Expected result |
|---|---|---|
| 1 | Delete a board | Delete returns 200, and getting the board afterwards returns 404 |
| 2 | Create a board with optional fields | The name, description and permission level match the request |
| 3 | Update a board's name and description | The update response and a fresh GET both show the new values |

**Lists**

| # | Scenario | Expected result |
|---|---|---|
| 1 | Create a list on a new board | A GET on the list returns the same name and id |
| 2 | Rename a list | A GET on the list returns the new name |
| 3 | Archive a list | A GET on the list returns `closed: true` |

**Cards**

| # | Scenario | Expected result |
|---|---|---|
| 1 | Create a card on a new board | A GET on the card returns the right name, list and board |
| 2 | Rename a card | A GET on the card returns the new name |
| 3 | Delete a card | Delete returns 200, and getting the card afterwards returns 404 |

## 4. UI and API Integration

These tests prepare the data through the API, then check the result in the browser. Setup through the API is faster and more reliable than clicking through the UI. Every board is deleted through the API at the end, even when the test fails.

| # | Scenario | Expected result in the UI |
|---|---|---|
| 1 | Board created via API | The board opens and shows its name |
| 2 | List created via API | The list is shown on the board |
| 3 | Card created via API | The card is shown in its list |
| 4 | Board, list and card renamed via API | All three new names are shown |
| 5 | List archived via API | The list is no longer shown |
| 6 | Card deleted via API | The list is still shown, but the card is gone |

---

## How the tests are built

- **Page Object Model** for the UI: [`Pages/`](../Pages) holds one class per page.
- **API client model** for the API: [`API-Clients/`](../API-Clients) holds one class per resource (boards, lists, cards). The tests call methods such as `createBoard()` instead of building requests by hand.
- **Login once:** a setup step logs in and saves the session, and the UI tests reuse it.
- **Independent tests:** every test creates and cleans up its own data, so tests can run in parallel and in any order.
