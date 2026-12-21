# Playwright TypeScript Framework

End-to-end UI and API test automation framework built with Playwright + TypeScript, using the Page Object Model, by Srujana U.

## Why this exists
Production regression suites fail when locators and steps are copy-pasted across specs. This framework keeps page behaviour in page objects, tests readable as user journeys, and API checks alongside UI checks so failures point at the right layer.

## Structure
- `page-objects/` — page classes with locators and actions (e.g. `LoginPage`)
- `tests/ui/` — browser journeys against a public demo app (Sauce Demo)
- `tests/api/` — REST API checks with Playwright's request context (JSONPlaceholder)
- `.github/workflows/` — CI on every push/PR, HTML report uploaded as an artifact

## Run locally
```bash
npm install
npx playwright install chromium
npm test            # all tests
npm run test:ui     # UI only
npm run test:api    # API only
npm run report      # open HTML report
```

## Design choices
- Role/placeholder locators over brittle CSS/XPath
- Traces on first retry, screenshots on failure, for debuggable CI failures
- Retries only in CI, so local failures stay visible
- No secrets in code; base URL via `BASE_URL` env var

## Author
Srujana U — QA Automation Engineer, Bengaluru. Playwright automation in banking & insurance at TCS; 800+ test cases authored, ~40–50% manual regression effort cut through automation.
