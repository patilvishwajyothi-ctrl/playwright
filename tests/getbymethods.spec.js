import{test}from "@playwright/test"
test("getbymethods",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/electronics")
    //getbylabel
   //await  page.getByLabel("Email:").fill("abcd@gmail.com")
   //getbyplaceholder
   //await page.getByPlaceholder("Search store").fill("camera")
   //getbytext
    //await page.getByText("Apparel").click()
   //getByAltText
  // await page.getByAltText("Picture for category Shoes").click()
  //getBytitle
 // await page.getByTitle("Show products in category Clothing").first().click()
 //getByRole
 await page.getByRole("link",{name:' Camera & photo '}).first().click()
})