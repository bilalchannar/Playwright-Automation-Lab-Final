
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  globalSetup: process.env.NETBOX_DEMO === '0' ? undefined : './fixtures/demo-setup.js',
  testDir: './tests',

  // Overall test and assertion timeouts (tuned for external demo server)
  timeout: 120_000,
  expect: {
    timeout: 20_000,
  },

  // Run tests sequentially within a file to avoid overwhelming demo.netbox.dev
  fullyParallel: false,

  // Fail the build if test.only is used in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests to handle transient network/demo-server slowness
  retries: process.env.CI ? 2 : 1,

  // Limit concurrent workers so demo.netbox.dev doesn't throttle parallel logins
  workers: process.env.CI ? 1 : 2,

  // HTML Test Reporter
  reporter: 'html',

  // Shared settings
  use: {
    actionTimeout: 30000,
    navigationTimeout: 45_000,
    trace: 'on-first-retry',
    screenshot: 'on',
    video: 'on',
  },

  // Cross-browser testing
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

});
