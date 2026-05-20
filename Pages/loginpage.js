class login {
    constructor(page) {
        this.page = page
        this.usernameinput = page.locator('[name="username"]')
        this.passwordinput = page.locator('#password')
        this.Loginbutton = page.locator('[name="Login"]')
    }

    async navigateToLoginpage() {
        await this.page.goto("https://login.salesforce.com/")
    }

    async fillusercred(USERNAME,PASSWORD) {
        try {
            await this.usernameinput.fill(USERNAME)
            await this.passwordinput.fill(PASSWORD)
            await this.Loginbutton.click()
            await page.pause()

        } catch (error) {
            console.error(`Error clicking login button: ${error}`)
            throw error
        }
    }
}

module.exports = {login}