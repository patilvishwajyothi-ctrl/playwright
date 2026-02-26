import{test,expect}from "@playwright/test"
test("dailog",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    // await page.getByRole("button",{name:'Simple Alert'}).click()
    // await page.waitForTimeout(2000)
    // await page.getByRole("button",{name:'Confirmation Alert'}).click()
    // await expect(page.locator('#demo')).toContainText('Cancel')
    //  await page.waitForTimeout(2000) 
    // await page.getByRole("button",{name:'Prompt Alert'}).click()
    // await expect(page.locator('#demo')).toContainText('cancelled ')
    // await page.waitForTimeout(2000 )
    //page.on("dailog",(dailog)=>{dailog.accept("fgtry")})
    page.on("dialog",async(dialog)=>{if(dialog.type()=='alert'){
        console.log(await dialog.message());
        await dialog.dismiss()
    }else if(dialog.type()=='confirm'){
        await dialog.accept()
    }else if(dialog.type()=='prompt'){
        console.log(await dialog.defaultValue());
         await dialog.accept("harry")
    }
 })
     await page.getByRole("button",{name:'Simple Alert'}).click()
    await page.getByRole("button",{name:'Confirmation Alert'}).click()
    await page.getByRole("button",{name:'Prompt Alert'}).click()
    await page.waitForTimeout(2000)
})