import{test}from "@playwright/test"
test("webElementMethods",async({page})=>{
     await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
     let a=await page.locator("#name").innerText()
     console.log(a);
     
})