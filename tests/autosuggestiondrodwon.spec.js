import{test}from "@playwright/test"
test("autosugg",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator('//input[@id="twotabsearchtextbox"]').fill("shoes")
    await page.waitForSelector('(//div[@class="s-suggestion-container"])[1]')
    let allsug=await page.locator('//div[@class="s-suggestion-container"]').all()
    for(let sugg of allsug){
        let text=await sugg.textContent()
        if(text.includes(" for men casual")){
           await  sugg.click()
           break;
        }
    }
})