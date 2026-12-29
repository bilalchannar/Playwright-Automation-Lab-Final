# NetBox AST lab

Run from this folder in PowerShell with Node.js 22 or later.

    npm ci
    npx playwright install
    npx playwright test --update-snapshots=none
    npx playwright show-report

The default setup creates one temporary public NetBox demo user per run. The demo resets nightly. To reuse a demo account, set both NETBOX_USER and NETBOX_PASSWORD in the environment. Use disposable demo credentials only. Traces and recordings may capture form values.

## Visual regression

    $env:NETBOX_DEMO='0'
    npx playwright test visual-regression --update-snapshots=none
    Remove-Item Env:NETBOX_DEMO

Each Windows browser compares the full login page to its own PNG under tests/visual-regression.spec.js-snapshots. Review expected, actual and diff images in the HTML report. Only after confirming an intentional UI change, run the following for the affected browser and inspect the PNG before committing.

    npx playwright test visual-regression --project=firefox --update-snapshots=changed

GitHub Actions uses Windows to match the baseline platform. Local fonts and OS versions may still cause differences. The workflow will run on pushes and pull requests to main, or by manual dispatch. Include both new PNGs when committing.

## Page objects and saved session

The login, data-driven, responsive, auth-session and actions specs take their selectors from the classes in pages. pom.spec.js uses all five classes in one journey. LoginPage uses a CSS selector for the username and XPath for the password.

auth-session.spec.js and actions.spec.js sign in once per browser in beforeAll and save the cookies under playwright/.auth. Their tests then start signed in. Git ignores that folder.

actions.spec.js covers hover, keyboard input, checkboxes and a dropdown filter on the Sites page and top bar. It only reads data because the demo is shared.

## AI workflow

Playwright CLI generated the three Codex agent definitions under .codex/agents and prompt templates under .codex/prompts. Each uses the Playwright test MCP server. The separate .mcp.json provides general browser automation for compatible clients. The local test MCP server returned planner, generator and test debugging tools and listed this suite through test_list.

| Role | Reproducible task | Evidence |
| --- | --- | --- |
| Planner | Start with tests/seed.spec.ts and design independent login cases | specs/login.md |
| Generator | Implement the rejection scenario using LoginPage | tests/ai-login.spec.js |
| Healer | Reproduce and narrow the ambiguous validation locator, then rerun all engines | Diagnosis below |

Codex performed these steps directly. The named agent definitions can be invoked separately in a compatible Codex session.

## Manual and AI-generated test comparison

| Aspect | Existing manual test in data-driven.spec.js | Codex test in ai-login.spec.js |
| --- | --- | --- |
| Coverage | Valid and invalid input rows | Detailed invalid-login recovery checks |
| Selectors | Inline CSS at first, now the shared LoginPage fields and error locator | Reusable LoginPage fields and a scoped error locator |
| Original weakness | Login URL could match before submission completed | Generic error text matched both the inline error and toast |
| Repair | Wait for the visible rejection before checking the URL | Filter list items by credential error text |
| Maintenance | Easy to extend with another input row | Shared form selectors simplify UI updates |

The original AI assertion used getByText(/please enter a correct username and password/i). Chromium reported a strict mode violation because a list item and toast both matched. The corrected test targets the list item and checks that the password clears, username stays editable and submission remains enabled. The corrected scenario and visual comparison passed together on Chromium, Firefox and WebKit with snapshot updates disabled.

## Focused runs

    npx playwright test --grep @smoke
    npx playwright test --grep @regression
    npx playwright test --grep @api
    npx playwright test --grep @ai
    npx playwright test pom.spec
    npx playwright test actions.spec

API tests use JSONPlaceholder. The network mock intercepts a NetBox status request. The two starter examples target playwright.dev. All other browser scenarios use demo.netbox.dev.

## Final lab report

[PDF report](docs/NetBox_AST_Final_Report.pdf) | [Editable Word report](docs/NetBox_AST_Final_Report.docx)
