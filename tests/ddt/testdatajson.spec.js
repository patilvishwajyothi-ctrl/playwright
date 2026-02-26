import{test}from "@playwright/test"
import fs from "fs"
import data from "../../testdata/muldata.json"
test("get data",async({page})=>{
    for(let d of data.valid){
    await page.goto(d.url)
    await page.locator("#username").fill(d.username)
    await page.locator("#password").fill(d.password)
    await page.getByRole("button",{name:"Submit"}).click()
    let title=await page.title()
    if(title=="Logged In Successfully | Practice Test Automation"){
        console.log("valid cred");
        }else{
            console.log("invalid cred");
            
        }}
        for(let d of data.invalid){
            await page.goto(d.url)
    await page.locator("#username").fill(d.username)
    await page.locator("#password").fill(d.password)
    await page.getByRole("button",{name:"Submit"}).click()
    let title=await page.title()
    if(title=="Logged In Successfully | Practice Test Automation"){
        console.log("valid cred");
        }else{
            console.log("invalid cred");
            
        }

        }
    })
    test.only(" ",async({page})=>{
        for(let key in data){
            console.log(key);
            for(let d of data[key]){
                 await page.goto(d.url,{waitUntil:"load"})
    await page.locator("#username").fill(d.username)
    await page.locator("#password").fill(d.password)
    await page.getByRole("button",{name:"Submit"}).click()
    let title=await page.title()
    if(title=="Logged In Successfully | Practice Test Automation"){
        console.log("valid cred");
        }else{
            console.log("invalid cred");
            
        }

            }
            
        }
    })