import Page from '../shared/page';

/**
 * Checkout Page Object
 * Encapsulates the checkout flow from form to confirmation.
 */
class CheckoutPage extends Page {
    public get inputFirstName() { return $('[data-test="firstName"]'); }
    public get inputLastName() { return $('[data-test="lastName"]'); }
    public get inputPostalCode() { return $('[data-test="postalCode"]'); }
    public get btnContinue() { return $('[data-test="continue"]'); }
    public get btnFinish() { return $('[data-test="finish"]'); }
    public get completeHeader() { return $('.complete-header'); }
    public get errorMessage() { return $('[data-test="error"]'); }

    /**
     * Returns the validation message shown on the checkout form.
     */
    public async getErrorMessage(): Promise<string> {
        await this.errorMessage.waitForDisplayed();
        return this.errorMessage.getText();
    }

    /**
     * Completes the checkout information form and submits it.
     */
    public async fillInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
        await this.inputFirstName.waitForDisplayed();
        await this.inputFirstName.setValue(firstName);
        await this.inputLastName.setValue(lastName);
        await this.inputPostalCode.setValue(postalCode);
        await this.btnContinue.click();
    }

    /**
     * Confirms the order on the overview step.
     */
    public async finishCheckout(): Promise<void> {
        await this.btnFinish.waitForDisplayed();
        await this.btnFinish.click();
    }

    /**
     * Returns the final confirmation header after checkout.
     */
    public async getConfirmationMessage(): Promise<string> {
        await this.completeHeader.waitForDisplayed();
        return this.completeHeader.getText();
    }
}

export default new CheckoutPage();
