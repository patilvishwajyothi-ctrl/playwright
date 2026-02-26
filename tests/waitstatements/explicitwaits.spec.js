import{test}from "@playwright/test"
test("explicitwait",async({page})=>{
     await page.goto("https://www.amazon.in/")
    // await page.locator("//input[@id='twotabsearchtextbox']").fill("watches")
    // //await page.locator("//div[@role='row']",{hasText:' for woman'}).waitFor({state:'visible'})
    // await page.waitForSelector("//div[@role='row']")
    // let a=await page.locator("//div[@role='row']").allTextContents()
    // console.log(a);
    await Promise.all([
    page.waitForNavigation(),
    page.click("//input[@id='twotabsearchtextbox']")
    ])
})
test("wait for load state",async({page})=>{
     await page.goto("https://www.amazon.in/")
    await page.click("")
})