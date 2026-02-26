import{test}from "@playwright/test"
test("condiions",async({browser})=>{
let context=await browser.newContext()
let page =await context.newPage()
console.log(await context.cookies());
await page.goto("https://www.google.com/")
//await page.screenshot({path:"Screenshot/ss.png"})
let time =new Date().getTime()
await page.screenshot({path:`screenshot/-page-${time}.png`})

})