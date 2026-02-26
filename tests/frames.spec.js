import{test}from "@playwright/test"
test("switch",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    let frames=await page.frames()
    console.log(frames.length);
    
})