class registrationpg{
    constructor(page){
        this.nametxt=page.locator("#name")
        this.emailtxt=page.locator("#email")
         this.passwordtxt=page.locator("#password")
          this.reentertxt=page.locator("#cpassword")
          this.contact=page.locator("#txtpassword")
          this.mailradio=page.locator('//input[@value="m"]')
          this.femaleradio=page.locator('//input[@type="radio" and value="f"]')
          this.submitbtn= page.getByRole("button",{name:"submit"})
    }
}
export default registrationpg