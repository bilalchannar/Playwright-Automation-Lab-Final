import { test as base } from '@playwright/test';

export const test = base.extend({
  netboxUrl: async ({}, use) => {
    await use('https://demo.netbox.dev/login/?next=/');
  }
});

export { expect } from '@playwright/test';
