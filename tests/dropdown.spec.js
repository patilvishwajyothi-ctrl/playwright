import{test}from "@playwright/test"
test("dropdown",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown")
    await page.waitForTimeout(3000)
    await page.locator("#country_code").selectOption({value:'+92'})
})
//---------multi select------
test("multidrpdown",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1")
    await page.waitForTimeout(3000)
    await page.locator('#select-multiple-native').selectOption([{label:'Mens Casual Premium ...'},{label:'Mens Cotton Jacket...'}])
    await page.locator('//button[text()="Add"]').click()
    await page.waitForTimeout(3000)
})
//-----cusatom dropdowns----
test.only("customdrop",async({page})=>{
await page.goto("https://www.amazon.in/s?k=shoes&crid=2YKGIA6NOY95G&sprefix=shoes%2Caps%2C868&ref=nb_sb_noss_2")
await page.waitForTimeout(3000)
await page.locator('#s-result-sort-select').click({force:true})
await page.locator('//a[@class="a-dropdown-link"]').first().waitFor()
let options=await page.locator('//a[@class="a-dropdown-link"]').all()
// for(let option of options){
//     let text=await option.textContent()
//     if(text.includes('Newest Arrivals')){
//        await  option.click()
//     }
// }
// await page.waitForTimeout(3000)
let text="Newest Arrivals"
await page.locator(`//a[@class="a-dropdown-link" and text()="${text}"]`).click()
})