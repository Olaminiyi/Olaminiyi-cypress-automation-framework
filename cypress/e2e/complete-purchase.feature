
Feature: E-commerce purchase journey

  As a customer
  I want to purchase a product
  So that I can complete an online order

  Scenario: Successfully purchase a product
    Given I am logged in as a standard customer
    When I select the Sauce Labs Backpack
    And I add the product to my cart
    And I proceed to checkout
    And I enter my delivery details
    And I complete the order
    Then I should see the order confirmation
