class createticketpage{
    constructor(page){
        this.subtext=page.locator("#subject")
        this.taskdd=page.locator('//select[@name="tasktype"]')
        this.prioritydd=page.locator('//select[@name="priority"]')
        this.discriptiontxt=page.locator("#description")
        this.sendbtn=page.locator('//input[@type="submit" and @value="Send"]')
    }
}
export default createticketpage