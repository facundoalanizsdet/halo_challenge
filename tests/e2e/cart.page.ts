import Page from '../shared/page';

/**
 * Cart Page Object
 * Handles interactions on the cart review page.
 */
class CartPage extends Page {
    public get btnCheckout() { return $('[data-test="checkout"]'); }

    /**
     * Starts checkout from the cart page.
     */
    public async proceedToCheckout(): Promise<void> {
        await this.btnCheckout.waitForDisplayed();
        await this.btnCheckout.click();
    }
}

export default new CartPage();
