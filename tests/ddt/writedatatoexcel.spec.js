import{test}from "@playwright/test"
import excel from "exceljs"
import path from "path"
test("write",async({page})=>{
    let book=new excel.Workbook()
   await book.xlsx.readFile(path.join(__dirname,"../../testdata/exceldata.xlsx"))
    let sheet=book.getWorksheet("Sheet3")
    if(!sheet){
        sheet=book.addWorksheet("Sheet3")
    }
    sheet.getRow(1).getCell(1).value="heyy"
    await book.xlsx.writeFile(path.join(__dirname,"../../testdata/exceldata.xlsx"))
})
test.only("real",async({page})=>{
    let book=new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../../testdata/exceldata.xlsx"))
    let sheet=book.getWorksheet("Sheet5")
    if(!sheet){
        sheet=book.addWorksheet("Sheet5")
    }
    await page.goto("https://www.amazon.in/")
    await page.locator('//input[@id="twotabsearchtextbox"]').fill("shoes")
    await page.waitForSelector('(//div[@class="s-suggestion-container"])[1]')
    let allsug=await page.locator('//div[@class="s-suggestion-container"]').allTextContents()
    console.log(allsug);
    for(let text of allsug)
    {
         let i=allsug.indexOf(text)
        sheet.getRow(i+1).getCell(1).value=text
    }
    await book.xlsx.writeFile(path.join(__dirname,"../../testdata/exceldata.xlsx"))

})