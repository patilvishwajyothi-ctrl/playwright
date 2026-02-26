import{test}from "@playwright/test"
test("browser controls" ,async({page})=>{
     await page.goto("https://www.amazon.in/")
    const size= await page.viewportSize()
    console.log(size);
    await page.setViewportSize({width:1000,height:500})
  const title = await page.title()
     console.log(title);
     console.log(await page.url());
     
      
})