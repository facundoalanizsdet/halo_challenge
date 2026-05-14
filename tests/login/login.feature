Feature: Login Functionality

  Scenario: Successful login
    Given I am on the login page
    When I login with "standard_user" and "secret_sauce"
    Then I should see the inventory page

  Scenario: [Negative] Locked out user cannot log in
    Given I am on the login page
    When I login with "locked_out_user" and "secret_sauce"
    Then I should see the login error message "Epic sadface: Sorry, this user has been locked out."
