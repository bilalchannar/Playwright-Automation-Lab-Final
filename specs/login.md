# NetBox login test plan

Seed file is tests/seed.spec.ts. Start each scenario in a clean browser context.

1. Rejected credentials (tests/ai-login.spec.js). Open the login page, enter invalid_lab_user and a synthetic invalid password, then submit. Check the credential error, login URL, empty password, editable username and enabled submit button.
2. Successful login (tests/login.spec.js). Sign in with the demo account. Verify the dashboard URL, welcome text and signed-in identity.
3. Session continuity (tests/auth-session.spec.js). Open Regions while signed in and reload. Verify the URL and signed-in identity remain unchanged.
