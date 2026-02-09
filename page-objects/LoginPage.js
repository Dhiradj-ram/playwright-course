export class LoginPage{
    constructor(page) {
        this.page = page

        this.MoveToSignupButton = page.locator('[data-qa="go-to-signup-button"]')
 }

 moveToSignup = async () =>{
    await this.MoveToSignupButton.waitFor()
    await this.MoveToSignupButton.click()
    this.page.waitForURL(/\/signup/, {timeout: 3000})

 }
}