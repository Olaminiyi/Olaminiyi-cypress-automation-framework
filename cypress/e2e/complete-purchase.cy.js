
//import { loginUser } from '../actions/loginActions';
import { selectProduct } from '../actions/productActions';
import { addToCart, viewCart } from '../actions/cartActions';
import { completeCheckout, finishOrder } from '../actions/checkoutActions';

describe('E-commerce purchase journey', () => {

    let user;
    let product;
    let delivery;

    before(() => {
        cy.fixture('users').then((data) => {
            user = data.customer;
            delivery = data.delivery;
        });

        cy.fixture('products').then((data) => {
            product = data.product;
        });
    });

    it('should allow a customer to log in and complete a purchase', () => {

        // Log in
        cy.login(user);

        // Select product
        selectProduct(product);

        // Add product to cart
        addToCart(product);
        viewCart();

        // Complete checkout
        completeCheckout(delivery);

        // Finish order
        finishOrder();

        // Verify order confirmation
        cy.contains('Thank you for your order!')
            .should('be.visible');

    });

});
