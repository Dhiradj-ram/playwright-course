import {expect} from "@playwright/test"

export class PaymentPage {
    constructor(page) {
        this.page = page

        this.discountCode = page.frameLocator('[data-qa="active-discount-container"]').locator('[data-qa="discount-code"]')
        this.discountInput = page.getByPlaceholder("Discount code")
        this.activateDiscountButton = page.locator('[data-qa="submit-discount-button"]')
        this.totalValue = page.locator('[data-qa="total-value"]')
        this.discountedValue = page.locator('[data-qa="total-with-discount-value"]')
        this.discountActiveMessage = page.locator('[data-qa="discount-active-message"]')
        this.creditCardOwnerInput = page.getByPlaceholder ('Credit card owner')
        this.creditCardNumberInput = page.getByPlaceholder ('Credit card number')
        this.creditCardValidUntilInput = page.getByPlaceholder ('Valid until')
        this.creditCardCvcInput = page.getByPlaceholder ('Credit card CVC')
        this.payButton = page.locator('[data-qa="pay-button"]')

}

    activateDiscount = async () => {
        const code = await this.discountCode.innerText()
        await this.discountInput.fill(code)
        await expect(this.discountInput).toHaveValue(code)
        expect (await this.discountedValue.isVisible()).toBe(false)
        expect (await this.discountActiveMessage.isVisible()).toBe(false)
        await this.activateDiscountButton.click()
        const discountValueText = await this.discountedValue.innerText()
        const discountValueOnlyStringNumber = discountValueText.replace("$", "")
        const discountValueNumber = parseInt(discountValueOnlyStringNumber, 10)
        const totalValueText = await this.totalValue.innerText()
        const totalValueOnlyStringNumber = totalValueText.replace("$", "")
        const totalValueNumber = parseInt(totalValueOnlyStringNumber, 10)
        expect(discountValueNumber).toBeLessThan(totalValueNumber)
    }

    fillPaymentDetails = async (paymentDetails) => {
        await this.creditCardOwnerInput.waitFor()
        await this.creditCardOwnerInput.fill(paymentDetails.owner)
        await this.creditCardNumberInput.fill(paymentDetails.number)
        await this.creditCardValidUntilInput.fill(paymentDetails.validUntil)
        await this.creditCardCvcInput.fill(paymentDetails.cvc)

    }

    completePayment = async () => {
        await this.payButton.waitFor()
        await this.payButton.click()
        await this.page.waitForURL(/\/thank-you/, {timeout: 3000})

 }
    
}
