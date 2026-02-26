import{test}from "@playwright/test"
import path from "path"
import fs from "fs"
test("upload",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/",{waitUntil:"load"})
    console.log(__dirname);
    await page.locator("#singleFileInput").setInputFiles(path.join(__dirname,"../tests/uploadfiles/resume.txt"))
    //await page.locator("#singleFileInput").setInputFiles("C:/Users/Harsha/Desktop/playwright/tests/uploadfiles/resume.txt")
    // await page.waitForTimeout(2000)
    // 
})
test.only("download",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0",{waitUntil:"load"})
    await page.getByRole("textbox",{name:"Enter text here"}).fill("im downloading a file")
   let [downloadfile]=await Promise.all([ page.waitForEvent("download"),
    page.getByRole("button",{name:"Download"}).click()])
    //console.log(__dirname);
    let downloadpath="C:/Users/Harsha/Desktop/playwright/download"
    let filename=downloadfile.suggestedFilename()
    let fullpath=path.join(downloadpath,filename)
    await downloadfile.saveAs(path.join(downloadpath,filename))
   // console.log(await downloadfile.path());
   if(fs.existsSync(fullpath)){
    console.log(`file exists:${fullpath}`);
    
   }else{
    console.log(`no such path`);
    
   }
    })
    
    