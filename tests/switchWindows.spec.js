import{test,expect}from "@playwright/test"
test("window",async({browser})=>{
    let context= await browser.newContext()
    let page =await context.newPage()
    await page.goto("https://demoapps.qspiders.com/ui/browser/multipleWindow?sublist=2")
    let [win2]=await  Promise.all([
        page.waitForEvent('popup'),
        page.click('//button[text()="Shop Now"]')
    ])
    let title1=await page.title()
    await expect(await win2.title()).not.toBe(title1)
})