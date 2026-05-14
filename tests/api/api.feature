Feature: JSONPlaceholder API Testing

  Scenario: [Positive] Fetch user details successfully
    Given I want to fetch details for user 2
    When I send a GET request for the user
    Then I should receive a 200 OK status
    And the response should contain the user details for user 2

  Scenario: [Negative] Fetch non-existent user
    Given I want to fetch details for user 23
    When I send a GET request for the user
    Then I should receive a 404 Not Found status