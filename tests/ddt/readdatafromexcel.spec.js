import{test}from "@playwright/test"
import excel from "exceljs"
import path from "path"
test("read",async({page})=>{
 let book=new excel.Workbook()
 await book.xlsx.readFile(path.join(__dirname,"../../testdata/exceldata.xlsx"))
 let sheet=await book.getWorksheet("Sheet2")
  for(let row=1;row<=sheet.actualRowCount;row++){
    for(let c=1;c<=sheet.actualColumnCount;c++){
        let data=sheet.getRow(row).getCell(c).toString()
        console.log(data);
        //http://49.249.28.218:8081/
    }
 }

 
})
test.only("dataa",async({page})=>{
    let book=new excel.Workbook()
 await book.xlsx.readFile(path.join(__dirname,"../../testdata/exceldata.xlsx"))
 let sheet=await book.getWorksheet("Sheet2")
 let alldata=[]
 for(let row=1;row<=sheet.actualRowCount;row++){
    let r=sheet.getRow(row)
    let url=r.getCell(1).toString()
    let usn=r.getCell(2).toString()
    let pwd=r.getCell(3).toString()
    alldata.push({url:url,usn:usn,pwd:pwd})
 }
 console.log(alldata);
 for(let d of alldata){
    await page.goto(d.url)
    let p2=page.waitForEvent("popup")
    await page.getByRole("link",{name:"Small CRM"}).click()
    let page2=await p2
    // await page.getByRole("link",{name:"User Signup"}).click()
    // await page.locator("#name").fill("xyz")
    // await page.locator("#email").fill("xyz@gmail.com")
    // await page.locator("#password").fill("xy@123")
    // await page.locator("#cpassword").fill("xy@123")
    // await page.locator("#txtpassword").fill("2233389763")
    await page2.getByRole("link",{name:"Admin"}).click()
    await page2.locator("#txtusername").fill(d.usn)
    await page2.locator("#txtpassword").fill(d.pwd)
    await page2.getByRole("button",{name:"Login"}).click()
 }

})