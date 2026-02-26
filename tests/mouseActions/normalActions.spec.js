import{test}from "@playwright/test"
test("mouseAction",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop?sublist=0")
    await page.locator("//div[text()='Drag Me']").hover()
    await page.mouse.down()
    await page.mouse.move(500,1000)
    await page.mouse.up()
})
test.only("drag",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
    await page.locator('//div[text()="Mobile Charger"]').hover()
    await page.mouse.down()
    await page.waitForTimeout(3000)
    let box=await page.locator('//div[text()="Mobile Accessories"]/parent::div').boundingBox()
    await page.mouse.move(box.x,box.y)
    await page.mouse.up()
})