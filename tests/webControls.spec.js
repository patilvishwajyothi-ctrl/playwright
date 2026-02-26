import{test}from "@playwright/test"
test("controls",async({page})=>{
    await page.goto("https://www.amazon.in/")
   //let a= await page.locator("//a[@data-csa-c-slot-id='nav_cs_3']").innerText()
//    let a= await page.locator("//a[@data-csa-c-slot-id='nav_cs_3']").textContent()
//    console.log(a);
//   await page.locator("//div[@class='nav-right']").first().waitFor()
//    let a=await page.locator("//div[@class='nav-right']").allInnerTexts()
//    console.log(a);
//   let a= await page.locator("//a[@data-csa-c-slot-id='nav_cs_3']").getAttribute("href")
//    console.log(a);
//    await page.locator("//div[@class='nav-right']").first().waitFor()
//    let a=await page.locator("//div[@class='nav-right']").all()
//    console.log(a);
  await page.locator("//input[@id='twotabsearchtextbox']").waitFor({state:'attached'})
 let a=await page.locator("//input[@id='twotabsearchtextbox']").isVisible()
 await page.locator("//input[@id='twotabsearchtextbox']").fill("watches")
   console.log(a);
   
   
})