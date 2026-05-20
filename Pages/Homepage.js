class home{
    constructor(page)
    {
        this.page= page
        this.welcomeText = page.locator('[title="Welcome"]')
    }


   async getWelcomeText() {
        return await this.welcomeText.textContent();
    }
}
module.exports = {home}