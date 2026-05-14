Feature: E-commerce Critical Flows on SauceDemo

  Scenario: Standard complete checkout flow
    Given I am on the login page
    And I login with "standard_user" and "secret_sauce"
    When I add the "Sauce Labs Backpack" to the cart
    And I go to the cart and proceed to checkout
    And I fill the checkout form with "John", "Doe" and "12345"
    And I finish the checkout process
    Then I should see the successful order confirmation message

  Scenario: Complex complete checkout flow with sorting and removal
    Given I am on the login page
    And I login with "standard_user" and "secret_sauce"
    When I sort products by "Price (low to high)"
    And I add the "Sauce Labs Onesie" to the cart
    And I add the "Sauce Labs Bike Light" to the cart
    And I remove the "Sauce Labs Bike Light" from the inventory page
    And I go to the cart and proceed to checkout
    And I fill the checkout form with "Jane", "Doe" and "54321"
    And I finish the checkout process
    Then I should see the successful order confirmation message