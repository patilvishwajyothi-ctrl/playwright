class loginpage{
    constructor(page){
      this.usernametxt=page.locator("input#username")
     this.passwordtext= page.locator("input#password")
     this.sunmitbtn=page.getByRole("button",{name:"Submit"})
    }
}
export default loginpage