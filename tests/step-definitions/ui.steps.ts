import { Given, Then, When } from '@wdio/cucumber-framework';
import { expect } from '@wdio/glo1bals';
import CartPage from '../e2e/cart.page';
import CheckoutPage from '../e2e/checkout.page';
import InventoryPage from '../e2e/inventory.page';
import LoginPage from '../login/login.page';

/**
 * UI step definitions coordinate cross-page user journeys while keeping
 * assertions close to business-facing outcomes.
 */

/**
 * Authentication steps.
 */
Given(/^I am on the login page$/, async () => {
    await LoginPage.open();
});

When(/^I login with "([^"]*)" and "([^"]*)"$/, async (username, password) => {
    await LoginPage.login(username, password);
});

Then(/^I should see the inventory page$/, async () => {
    await InventoryPage.title.waitForDisplayed();
    const titleText = await InventoryPage.title.getText();
    expect(titleText.toLowerCase()).toEqual('products');
});

/**
 * Inventory interaction steps.
 */
When(/^I sort products by "([^"]*)"$/, async (sortOption) => {
    await InventoryPage.sortBy(sortOption);
});

Then(/^the first product should be "([^"]*)"$/, async (expectedProductName) => {
    const actualProductName = await InventoryPage.getFirstProductName();
    expect(actualProductName).toEqual(expectedProductName);
});

When(/^I add the "([^"]*)" to the cart$/, async (productName) => {
    await InventoryPage.addToCart(productName);
});

When(/^I remove the "([^"]*)" from the inventory page$/, async (productName) => {
    await InventoryPage.removeFromCart(productName);
});

Then(/^the shopping cart should be empty$/, async () => {
    expect(await InventoryPage.isCartEmpty()).toBe(true);
});

/**
 * Cart and checkout progression steps.
 */
When(/^I go to the cart and proceed to checkout$/, async () => {
    await InventoryPage.goToCart();
    await CartPage.proceedToCheckout();
});

When(/^I fill the checkout form with "([^"]*)", "([^"]*)" and "([^"]*)"$/, async (firstName, lastName, zipCode) => {
    await CheckoutPage.fillInformation(firstName, lastName, zipCode);
});

When(/^I finish the checkout process$/, async () => {
    await CheckoutPage.finishCheckout();
});

Then(/^I should see the successful order confirmation message$/, async () => {
    expect(await CheckoutPage.getConfirmationMessage()).toEqual('Thank you for your order!');
});

/**
 * Negative-path assertion steps.
 */
Then(/^I should see the login error message "([^"]*)"$/, async (expectedMessage) => {
    expect(await LoginPage.getErrorMessage()).toEqual(expectedMessage);
});

Then(/^I should see the checkout error message "([^"]*)"$/, async (expectedMessage) => {
    expect(await CheckoutPage.getErrorMessage()).toEqual(expectedMessage);
});
