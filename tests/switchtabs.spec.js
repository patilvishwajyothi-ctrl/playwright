import{test}from "@playwright/test"
test("tab",async({browser})=>{
    let context=await browser.newContext()
    let page=await context.newPage()
    await page.goto("https://www.flipkart.com/search?q=shoes&as=on&as-show=on&otracker=AS_Query_HistoryAutoSuggest_1_4_na_na_na&otracker1=AS_Query_HistoryAutoSuggest_1_4_na_na_na&as-pos=1&as-type=HISTORY&suggestionId=shoes&requestId=9abbf91f-35d8-4b03-8310-1a0e7efe0a39&as-searchtext=shoe")
     let [page1]=await Promise.all([
        page.waitForEvent('popup'),
        page.click('//img[@class="MZeksS"][1]')
    ])
    await page.waitForTimeout(3000)
    console.log(await page1.url());
    
})
test.only("redbus",async({browser})=>{
    let context=await browser.newContext()
    let page=await context.newPage()
    await page.goto("https://www.redbus.in/")
   await Promise.all([
         page.waitForEvent('popup'),
        page.click('//a[@href="https://www.redbus.in/info/contactus"]')
    ])
     await page.click('//span[text()="Account"]')
     await page.waitForTimeout(1000)
})