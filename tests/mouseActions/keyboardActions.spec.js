import{test}from "@playwright/test"
test("keyboard",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui")
    await page.locator('#name').click()
    await page.waitForTimeout(3000)
    await page.keyboard.insertText('vishu')
})