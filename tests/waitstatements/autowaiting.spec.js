import{test}from "@playwright/test"
//test.use({actionTimeout:4000})
test("autowait",async({page})=>{
    //page.setDefaultTimeout(3000)
    await page.goto("https://www.amazon.in/")
   // await page.locator("//div[@id='nav-cart-count-containe']").click({timeout:1000})
   //hard coded wait
   await page.waitForTimeout(1000)
    await page.locator("//div[@id='nav-cart-count-container']").click()
    await page.waitForTimeout(1000)
})