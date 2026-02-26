import{test}from "@playwright/test"
import fs from "fs"
let datafile=fs.readFileSync("C:/Users/Harsha/Desktop/playwright/testdata/singledata.json")
let data=JSON.parse(datafile)
test("get data",async({page})=>{
    await page.goto(data.url)
    await page.locator("#username").fill(data.username)
    await page.locator("#password").fill(data.password)
    await page.getByRole("button",{name:"Submit"}).click()
    let title=await page.title()
    console.log(title);
    if(title=="Logged In Successfully | Practice Test Automation"){
        console.log("valid cred");
        }else{
            console.log("invalid cred");
            
        }
    
})
test.only("multipledata",async({page})=>{
    for(let testdata of data){
        let url=testdata.url
        let usn=testdata.username
        let pwd=testdata.password
        await page.goto(url)
        await page.locator("#username").fill(usn)
    await page.locator("#password").fill(pwd)
    await page.getByRole("button",{name:"Submit"}).click()
    let title=await page.title()
    console.log(title);
    if(title=="Logged In Successfully | Practice Test Automation"){
        console.log("valid cred");
        }else{
            console.log("invalid cred");
            
        }

    }
})