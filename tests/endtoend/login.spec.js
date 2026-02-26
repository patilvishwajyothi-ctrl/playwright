import{test}from "@playwright/test"
import loginpage from "../../PageObjectModel/loginpage.page.js"
test("loginpa",async({page})=>{
    let lgnpage=new loginpage(page)
    //launch url
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    //enter username
    await lgnpage.usernametxt.fill("student")
    //enter password
    await lgnpage.passwordtext.fill("Password123")
    //click on submit button
    await lgnpage.sunmitbtn.click()
})