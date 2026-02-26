class siginpage{
    constructor(page){
        this.emailsignintxt=page.locator("#txtusername")
        this.pwdsignintxt=page.locator("#txtpassword")
        this.loginbtn=page.getByRole("button",{name:"Login"})
    }
}
export default siginpage