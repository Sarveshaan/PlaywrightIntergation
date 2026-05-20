import { test } from '@playwright/test'
import { login } from '../Pages/loginpage'

test('Login and save auth session', async ({ page }) => {

    const USERNAME = "your_username"
    const PASSWORD = "your_password"

    const Login = new login(page)

    await Login.navigateToLoginpage()

    await Login.fillusercred(USERNAME, PASSWORD)

    // Complete OTP manually first time
    await page.pause()

    // Save authentication/session
    await page.context().storageState({
        path: 'auth.json'
    })

})

test(' TC02 Login', async ({ page }) => {

    const USERNAME = "your_username"
    const PASSWORD = "your_password"

    const Login = new login(page)

    await Login.navigateToLoginpage()

    await Login.fillusercred(USERNAME, PASSWORD)

    // Complete OTP manually first time
    await page.pause()

    // Save authentication/session
    await page.context().storageState({
        path: 'auth.json'
    })
})