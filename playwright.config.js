// @ts-check
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Get environment from command line
const env = process.env.TEST_ENV || 'QA';

// Load corresponding env file
dotenv.config({
  path: `.env_${env}`
});

console.log(`Running tests in ${env} environment`);
console.log(`Base URL: ${process.env.BASE_URL}`);

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',

  // Run tests in parallel
  fullyParallel: true,

  // Fail build if test.only exists in CI
  forbidOnly: !!process.env.CI,

  // Retry on CI only
  retries: process.env.CI ? 2 : 0,

  // Workers
  workers: process.env.CI ? 1 : undefined,

  // Reporter
  reporter: 'html',

  // Shared settings
  use: {
    // Base URL from env file
    baseURL: process.env.BASE_URL,

    headless: false,

    trace: 'on-first-retry',
  },

  // Browser projects
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});