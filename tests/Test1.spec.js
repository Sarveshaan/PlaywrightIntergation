import {test, expect} from '@playwright/test'
import { configDotenv } from 'dotenv'
import {login} from '../Pages/loginpage'
import {home} from '../Pages/Homepage'

test("@WIP Login to salseforce application with valid cred", async ({page})=>{
    const USERNAME =  "ansarvesh21.5f2be4db642e@agentforce.com"
    const PASSWORD="saruY1@@"
    const Login = new login(page)
    const Home = new home(page)
    await Login.navigateToLoginpage()
    await Login.fillusercred(USERNAME,PASSWORD)
    page.pause()

 const context = await browser.newContext({
  storageState: 'auth.json'
});
    await expect(Home.welcomeText).toHaveText('Welcome');

})