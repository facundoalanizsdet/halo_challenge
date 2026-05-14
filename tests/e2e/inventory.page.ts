import Page from '../shared/page';

/**
 * Inventory Page Object
 * Covers interactions on the product listing screen.
 */
class InventoryPage extends Page {
    public get title() { return $('.title'); }
    public get inventoryList() { return $('.inventory_list'); }
    public get cartIcon() { return $('.shopping_cart_link'); }
    public get sortDropdown() { return $('.product_sort_container'); }
    public get firstProductName() { return $('.inventory_item_name'); }
    public get cartBadge() { return $('.shopping_cart_badge'); }

    /**
     * Selects a sorting option from the dropdown.
     */
    public async sortBy(option: string): Promise<void> {
        await this.sortDropdown.waitForDisplayed();
        await this.sortDropdown.selectByVisibleText(option);
    }

    /**
     * Returns the first product name currently displayed.
     */
    public async getFirstProductName(): Promise<string> {
        await this.firstProductName.waitForDisplayed();
        return this.firstProductName.getText();
    }

    /**
     * Removes a specific product from the inventory page.
     */
    public async removeFromCart(productName: string): Promise<void> {
        const formattedName = productName.toLowerCase().replace(/ /g, '-');
        const removeBtn = $(`[data-test="remove-${formattedName}"]`);
        await removeBtn.waitForDisplayed();
        await removeBtn.click();
    }

    /**
     * Returns true when the cart badge is not present.
     */
    public async isCartEmpty(): Promise<boolean> {
        return !(await this.cartBadge.isExisting());
    }

    /**
     * Adds a product using its data-test naming convention.
     */
    public async addToCart(productName: string): Promise<void> {
        await this.inventoryList.waitForDisplayed();
        const formattedName = productName.toLowerCase().replace(/ /g, '-');
        const addToCartBtn = $(`[data-test="add-to-cart-${formattedName}"]`);
        await addToCartBtn.waitForDisplayed();
        await addToCartBtn.click();
    }

    /**
     * Navigates to the cart page.
     */
    public async goToCart(): Promise<void> {
        await this.cartIcon.waitForDisplayed();
        await this.cartIcon.click();
    }
}

export default new InventoryPage();
