import { test, expect } from '@playwright/test'
import { home } from '../Pages/Homepage'

test.use({
    storageState: 'auth.json'
})

test('Validate homepage', async ({ page }) => {

    const Home = new home(page)

    await page.goto('https://login.salesforce.com')

    await expect(Home.welcomeText).toHaveText('Welcome')

})