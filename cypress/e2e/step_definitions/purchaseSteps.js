
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

import { loginUser } from '../../actions/loginActions';
import { selectProduct } from '../../actions/productActions';
import { addToCart, viewCart } from '../../actions/cartActions';
import {
    startCheckout,
    enterDeliveryDetails,
    finishOrder
} from '../../actions/checkoutActions';

Given('I am logged in as a standard customer', () => {
    cy.fixture('users').then((data) => {
        loginUser(data.customer);
    });
});

When('I select the Sauce Labs Backpack', () => {
    cy.fixture('products').then((data) => {
        selectProduct(data.product);
    });
});

When('I add the product to my cart', () => {
    cy.fixture('products').then((data) => {
        addToCart(data.product);
    });
});

When('I proceed to checkout', () => {
    viewCart();
    startCheckout();
});

When('I enter my delivery details', () => {
    cy.fixture('users').then((data) => {
        enterDeliveryDetails(data.delivery);
    });
});

When('I complete the order', () => {
    finishOrder();
});

Then('I should see the order confirmation', () => {
    cy.contains('Thank you for your order!')
        .should('be.visible');
});
