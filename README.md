# Trello Test Automation: UI and API with Playwright

![API Tests](https://github.com/AbdelrahmanAlaa11/playwright-trello-ui-api-testing/actions/workflows/playwright.yml/badge.svg)

End-to-end test automation for [Trello](https://trello.com), covering the web UI, the REST API, and the two working together. Built with **Playwright** and **TypeScript**.

**22 automated test cases** across UI, API and hybrid UI + API suites. See the full list in [Test Scenarios](Test-Scenarios/Test-Scenarios.md).

---

## Highlights

- **Page Object Model** for the UI: each page is a class with its locators and actions, so tests read like user steps.
- **API client model** for the REST API: one client class per resource (boards, lists, cards), the same idea as page objects but for HTTP requests.
- **Hybrid UI + API tests:** test data is created through the API (fast and stable), the result is checked in the browser, and everything is cleaned up through the API, even when a test fails.
- **Login once:** a setup project logs in a single time and saves the session (`storageState`), and all UI tests reuse it.
- **Independent tests:** every test creates and deletes its own data, so tests run in parallel and in any order.
- **Network-aware UI steps:** UI actions wait for Trello's server to confirm each save (`waitForResponse`), not just for the element to appear. This removed a race condition that made card creation flaky.
- **Continuous integration:** API tests run on every push and pull request with GitHub Actions.

## Tech Stack

| Area | Tools |
|---|---|
| Test framework | Playwright Test |
| Language | TypeScript (Node.js) |
| UI testing | Playwright browser automation (Chromium, Firefox, WebKit) |
| API testing | Playwright `APIRequestContext` |
| Configuration | dotenv (credentials in environment variables) |
| CI | GitHub Actions |
| Reporting | Playwright HTML report, traces, screenshots on failure |

## Test Coverage

| Suite | File | Type | Tests |
|---|---|---|---|
| Login | `tests/Login_Page.spec.ts` | UI | 1 |
| Boards, Lists and Cards | `tests/UI-Tests.spec.ts` | UI | 6 |
| Boards, Lists and Cards API | `tests/API-Tests.spec.ts` | API | 9 |
| UI and API Integration | `tests/UI-API-Tests.spec.ts` | UI + API | 6 |

Each scenario and its expected result is listed in [Test-Scenarios/Test-Scenarios.md](Test-Scenarios/Test-Scenarios.md).

## Project Structure

```
├── API-Clients/              # API client classes, one per Trello resource
│   ├── TrelloBoardApiClient.ts
│   ├── TrelloListApiClient.ts
│   └── TrelloCardApiClient.ts
├── Pages/                    # Page Object Model classes
│   ├── Trello-LoginPage.ts
│   ├── Home-Page.ts
│   └── Board-Page.ts
├── Test-Data/                # Shared test data with unique names per run
│   └── Trello-Data.ts
├── Test-Scenarios/           # Documentation of all covered test scenarios
├── tests/
│   ├── auth.setup.ts         # Logs in once and saves the session
│   ├── Login_Page.spec.ts    # UI login test
│   ├── UI-Tests.spec.ts      # UI tests for boards, lists and cards
│   ├── API-Tests.spec.ts     # REST API tests for boards, lists and cards
│   └── UI-API-Tests.spec.ts  # Hybrid tests: API setup, UI verification
├── .github/workflows/        # GitHub Actions pipeline (API tests)
└── playwright.config.ts      # Projects: setup, chromium, firefox, webkit, api
```

## How a Hybrid Test Works

```ts
// 1. Arrange: create the data through the API
const board = await (await boardClient.createBoard(boardName)).json();

try {
    // 2. Act and assert: check the result in the browser
    await page.goto(board.url);
    await expect(boardPage.boardsHeader).toHaveText(boardName);
} finally {
    // 3. Clean up through the API, even if the test failed
    await boardClient.deleteBoard(board.id);
}
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) (a current LTS version)
- A Trello account, with an API key and token from the [Trello Power-Up admin page](https://trello.com/power-ups/admin)

### Installation

```bash
git clone https://github.com/AbdelrahmanAlaa11/playwright-trello-ui-api-testing.git
cd playwright-trello-ui-api-testing
npm install
npx playwright install
```

### Configuration

Create a `.env` file in the project root. It is listed in `.gitignore` and is never committed.

```env
TRELLO_EMAIL=your-trello-email
TRELLO_PASSWORD=your-trello-password
TRELLO_USERNAME=your-trello-username
TRELLO_API_KEY=your-api-key
TRELLO_API_TOKEN=your-api-token
```

The API key and token must belong to the same Trello account as the login, so the UI can see the data the API creates.

### Running the Tests

```bash
# API tests only (no browser needed)
npx playwright test tests/API-Tests.spec.ts --project=api

# UI tests in Chromium
npx playwright test tests/UI-Tests.spec.ts --project=chromium

# Hybrid UI + API tests
npx playwright test tests/UI-API-Tests.spec.ts --project=chromium

# Watch the browser while tests run
npx playwright test tests/UI-Tests.spec.ts --project=chromium --headed

# Open the HTML report after a run
npx playwright show-report
```

## Continuous Integration

The workflow in `.github/workflows/playwright.yml` runs the API tests on every push and pull request to `main`, and it can also be started manually from the **Actions** tab.

It needs two repository secrets, set under **Settings → Secrets and variables → Actions**:

| Secret | Value |
|---|---|
| `TRELLO_API_KEY` | Your Trello API key |
| `TRELLO_API_TOKEN` | Your Trello API token |

The HTML report is intentionally not uploaded as a build artifact, because its traces contain the API credentials.

## Notes

- **Two-step verification:** the UI login (`auth.setup.ts`) needs a Trello account without email two-step verification. With it enabled, Atlassian asks for a code that automation cannot enter. The API tests are not affected, which is why they are the ones that run in CI.
- **Live service:** the tests run against the real Trello website and API, so an occasional failure can come from Trello itself (UI changes, rate limits). Every test cleans up the boards it creates.

## Author

**Abdelrahman Alaaeldin Saad Mohamed**
