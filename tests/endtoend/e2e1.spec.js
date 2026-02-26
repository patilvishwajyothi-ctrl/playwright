import{test}from "@playwright/test"
import ladin from "../../PageObjectModel/landingpage.page.js"
import registrationpg from "../../PageObjectModel/registrationpage.page.js"
import siginpage from "../../PageObjectModel/signinpage.page.js"
import createticketpage from "../../PageObjectModel/createticketpage.page.js"
import welcomepage from "../../PageObjectModel/welcomepage.page.js"
test("crm",async({page})=>{
    page.on("dialog",async(dialog)=>{
        console.log(await dialog.message());
        await dialog.accept()
    })
   let lnpage=new ladin(page)
   let regpage=new registrationpg(page)
  let sigpage= new siginpage(page)
  let cpage=new createticketpage(page)
  let wpage =new welcomepage(page)
    //launch url
    await page.goto("http://49.249.28.218:8081/TestServer/Build/Small_CRM/",{waitUntil:"load"})
    await  lnpage.signuplink.click()
    //pass name to nametxt
    await regpage.nametxt.fill("xyz")
    //pass email 
    await regpage.emailtxt.fill("xy@gmail.com")
    //pass password 
    await regpage.passwordtxt.fill("xy@123")
    //reenter the password
    await regpage.reentertxt.fill("xy@123")
    //enter contact details
    await regpage.contact.fill("3456789023")
    //gender radio button
    await regpage.mailradio.click()
    //submit button
    await regpage.submitbtn.click()
    //alert popup-get msg
    //enter email
    await sigpage.emailsignintxt.fill("xy@gmail.com")
    //enter password
    await sigpage.pwdsignintxt.fill("xy@123")
    //click on login
    await sigpage.loginbtn.click()
    //click on create ticket
    await wpage.createticketlink.click()
    //add subjec
    await cpage.subtext.fill("logo font")
    //slect a option from tasktype dd
    await cpage.taskdd.selectOption({value:"ot1"})
    //slect priority dropdown
    await cpage.prioritydd.selectOption({value:"urgent(functional problem)"})
    //des text
    await cpage.discriptiontxt.fill("font and clour in logo is not as per requirement")
    //click on send button
    await cpage.sendbtn.click()
    //alert accpet
    //go to view ticket and take screenshot
    await wpage.viewticketlink.click()
    await page.screenshot({path:"/Screenshot/ticket.png"})
})